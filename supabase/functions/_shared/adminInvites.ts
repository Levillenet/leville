// Rules for admin invitations, kept pure so they can be tested.

export interface InvitationRow {
  invited_by: string | null;
  used_at: string | null;
  expires_at: string | null;
}

/**
 * An invitation can be activated only while it is unused, unexpired and its
 * issuer still has the right to invite. `invited_by === null` means it was
 * issued from the password-protected admin session (the owner).
 */
export function invitationUsable(
  invitation: InvitationRow | null | undefined,
  inviterRole: string | null | undefined,
  now: number = Date.now(),
): boolean {
  if (!invitation || invitation.used_at) return false;
  if (!invitation.expires_at || Date.parse(invitation.expires_at) <= now) return false;
  if (invitation.invited_by === null) return true;
  return inviterRole === "super_admin";
}

const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/;

export function normalizeInviteEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  return email.length <= 254 && EMAIL_RE.test(email) ? email : null;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function isUuid(value: unknown): value is string {
  return typeof value === "string" && UUID_RE.test(value);
}
