import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { corsFor, readJsonBody, isAdminRequest, unauthorized } from "../_shared/authGuard.ts";
import { invitationUsable, isUuid, normalizeInviteEmail } from "../_shared/adminInvites.ts";

// Authority model:
// - Managing admins and invitations requires the full admin session (never the
//   read-only viewer session). Request-supplied user IDs are never proof of role.
// - Activating an invitation / reading a role acts only for the signed-in
//   account proven by its own verified sign-in token.

serve(async (req) => {
  const corsHeaders = corsFor(req);
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const body = await readJsonBody(req);
    const action = typeof body.action === 'string' ? body.action : '';

    // The signed-in account behind this request, verified with the auth server.
    const verifiedUser = async () => {
      const header = req.headers.get('authorization') ?? '';
      const token = header.replace(/^Bearer\s+/i, '');
      if (!token) return null;
      const { data, error } = await supabase.auth.getUser(token);
      if (error || !data?.user) return null;
      return data.user;
    };

    if (action === 'check_and_activate' || action === 'get_role') {
      const user = await verifiedUser();
      if (!user) return unauthorized(req);

      const { data: existingRole, error: existingRoleError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .maybeSingle();
      if (existingRoleError) console.error('Error checking existing role:', existingRoleError.message);

      if (action === 'get_role') {
        return json({ success: true, role: existingRole?.role || null });
      }
      if (existingRole?.role) {
        return json({ success: true, role: existingRole.role, isNew: false });
      }

      // Only a confirmed address proves the invitee owns the invited mailbox.
      const email = normalizeInviteEmail(user.email);
      if (!email || !user.email_confirmed_at) {
        return json({ success: false, error: 'Ei voimassa olevaa kutsua' }, 403);
      }

      const { data: invitation, error: invitationError } = await supabase
        .from('admin_invitations')
        .select('id, invited_by, used_at, expires_at')
        .eq('email', email)
        .is('used_at', null)
        .maybeSingle();
      if (invitationError) console.error('Error checking invitation:', invitationError.message);

      let inviterRole: string | null = null;
      if (invitation?.invited_by) {
        const { data: inviter } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', invitation.invited_by)
          .maybeSingle();
        inviterRole = inviter?.role ?? null;
      }

      if (!invitationUsable(invitation, inviterRole)) {
        return json({ success: false, error: 'Ei voimassa olevaa kutsua' }, 403);
      }

      // Claim the invitation first so it can be used only once.
      const { data: claimed, error: claimError } = await supabase
        .from('admin_invitations')
        .update({ used_at: new Date().toISOString() })
        .eq('id', invitation!.id)
        .is('used_at', null)
        .select('id');
      if (claimError || !claimed?.length) {
        return json({ success: false, error: 'Ei voimassa olevaa kutsua' }, 403);
      }

      const { error: roleError } = await supabase
        .from('user_roles')
        .insert({ user_id: user.id, role: 'admin' });
      if (roleError) {
        console.error('Error creating role:', roleError.message);
        await supabase.from('admin_invitations').update({ used_at: null }).eq('id', invitation!.id);
        return json({ success: false, error: 'Roolin luonti epäonnistui' }, 500);
      }

      return json({ success: true, role: 'admin', isNew: true });
    }

    // Everything below manages who has access: full admin session only.
    if (!await isAdminRequest(req, body, { allowViewer: false })) {
      return unauthorized(req);
    }

    switch (action) {
      case 'list_admins': {
        const { data: roles, error } = await supabase
          .from('user_roles')
          .select('*')
          .order('created_at', { ascending: true });

        if (error) {
          console.error('Error listing admins:', error.message);
          return json({ success: false, error: 'Virhe haettaessa admineja' }, 500);
        }

        const adminsWithEmail = [];
        for (const role of roles || []) {
          const { data: userData } = await supabase.auth.admin.getUserById(role.user_id);
          adminsWithEmail.push({ ...role, email: userData?.user?.email || 'Tuntematon' });
        }
        return json({ success: true, admins: adminsWithEmail });
      }

      case 'list_invitations': {
        const { data: invitations, error } = await supabase
          .from('admin_invitations')
          .select('*')
          .is('used_at', null)
          .gt('expires_at', new Date().toISOString())
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Error listing invitations:', error.message);
          return json({ success: false, error: 'Virhe haettaessa kutsuja' }, 500);
        }
        return json({ success: true, invitations: invitations || [] });
      }

      case 'create_invitation': {
        const email = normalizeInviteEmail(body.email);
        if (!email) return json({ success: false, error: 'Virheellinen sähköpostiosoite' }, 400);

        const { data: existingInvitation } = await supabase
          .from('admin_invitations')
          .select('id')
          .eq('email', email)
          .is('used_at', null)
          .maybeSingle();
        if (existingInvitation) {
          return json({ success: false, error: 'Kutsu on jo lähetetty tälle sähköpostille' }, 400);
        }

        const { data: invitation, error } = await supabase
          .from('admin_invitations')
          .insert({
            email,
            invited_by: null,
            expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          })
          .select()
          .single();
        if (error) {
          console.error('Error creating invitation:', error.message);
          return json({ success: false, error: 'Kutsun luonti epäonnistui' }, 500);
        }
        return json({ success: true, invitation });
      }

      case 'revoke_access': {
        const targetUserId = body.targetUserId;
        if (!isUuid(targetUserId)) return json({ success: false, error: 'Virheellinen käyttäjä' }, 400);

        const { error } = await supabase
          .from('user_roles')
          .delete()
          .eq('user_id', targetUserId);
        if (error) {
          console.error('Error revoking access:', error.message);
          return json({ success: false, error: 'Käyttöoikeuden poisto epäonnistui' }, 500);
        }

        // Invitations this person issued must not outlive their access.
        const { error: inviteCleanupError } = await supabase
          .from('admin_invitations')
          .delete()
          .eq('invited_by', targetUserId)
          .is('used_at', null);
        if (inviteCleanupError) console.error('Error removing issued invitations:', inviteCleanupError.message);

        return json({ success: true });
      }

      case 'delete_invitation': {
        const email = normalizeInviteEmail(body.email);
        if (!email) return json({ success: false, error: 'Virheellinen sähköpostiosoite' }, 400);

        const { error } = await supabase
          .from('admin_invitations')
          .delete()
          .eq('email', email);
        if (error) {
          console.error('Error deleting invitation:', error.message);
          return json({ success: false, error: 'Kutsun poisto epäonnistui' }, 500);
        }
        return json({ success: true });
      }

      default:
        return json({ success: false, error: 'Unknown action' }, 400);
    }
  } catch (error) {
    console.error('Error in admin-auth:', error instanceof Error ? error.message : 'unknown');
    return json({ success: false, error: 'Internal server error' }, 500);
  }
});
