import { test, expect } from 'bun:test';
import { createAdminToken } from '../supabase/functions/_shared/adminCredential';
import { isAdminRequest } from '../supabase/functions/_shared/authGuard';
import { isHomeyReadAction, isHeatPumpReadRequest } from '../supabase/functions/_shared/deviceAccess';
import { invitationUsable, normalizeInviteEmail, isUuid } from '../supabase/functions/_shared/adminInvites';

const now = Date.parse('2026-12-31T08:00:00Z');
const future = '2027-01-05T08:00:00Z';

test('viewers may read device state but never control devices', () => {
  for (const a of ['getDevices', 'getFloorHeatingDevices', 'getHomeys', 'getConnectedHomeys']) expect(isHomeyReadAction(a)).toBe(true);
  for (const a of ['setCapability', 'setDeviceSettings', 'bulkSetSettings', 'removeHomey', 'logout', 'addHomey', undefined, '']) expect(isHomeyReadAction(a)).toBe(false);
  expect(isHeatPumpReadRequest('GET', null)).toBe(true);
  expect(isHeatPumpReadRequest('POST', 'getHistory')).toBe(true);
  expect(isHeatPumpReadRequest('POST', null)).toBe(false);
});

test('a viewer session is refused where a full admin session is required', async () => {
  Deno_env({ ADMIN_PASSWORD: 'admin-secret-for-test', VIEWER_PASSWORD: 'viewer-secret-for-test' });
  const viewer = await createAdminToken('viewer');
  const admin = await createAdminToken('admin');
  const req = (t: string | null) => new Request('https://x.test', { method: 'POST', headers: t ? { 'x-admin-password': t } : {} });
  expect(await isAdminRequest(req(viewer), {}, { allowViewer: false })).toBe(false);
  expect(await isAdminRequest(req(null), {}, { allowViewer: false })).toBe(false);
  expect(await isAdminRequest(req('made-up'), {}, { allowViewer: false })).toBe(false);
  expect(await isAdminRequest(req(admin), {}, { allowViewer: false })).toBe(true);
  expect(await isAdminRequest(req(viewer), {}, { allowViewer: true })).toBe(true);
});

test('an invitation stops working when its issuer loses the right to invite', () => {
  const inv = { invited_by: 'u1', used_at: null, expires_at: future };
  expect(invitationUsable(inv, 'super_admin', now)).toBe(true);
  expect(invitationUsable(inv, 'admin', now)).toBe(false);
  expect(invitationUsable(inv, null, now)).toBe(false);
  expect(invitationUsable({ ...inv, invited_by: null }, null, now)).toBe(true);
  expect(invitationUsable({ ...inv, invited_by: null, used_at: future }, null, now)).toBe(false);
  expect(invitationUsable({ ...inv, invited_by: null, expires_at: '2026-12-30T08:00:00Z' }, null, now)).toBe(false);
  expect(invitationUsable(null, 'super_admin', now)).toBe(false);
});

test('invite input is validated', () => {
  expect(normalizeInviteEmail(' Sami@Example.com ')).toBe('sami@example.com');
  expect(normalizeInviteEmail('<script>@x.fi')).toBeNull();
  expect(normalizeInviteEmail('nope')).toBeNull();
  expect(normalizeInviteEmail(42)).toBeNull();
  expect(isUuid('3f2b8c1e-1a2b-4c3d-8e9f-0123456789ab')).toBe(true);
  expect(isUuid('')).toBe(false);
});

function Deno_env(values: Record<string, string>) {
  (globalThis as any).Deno = { env: { get: (k: string) => values[k] ?? process.env[k] } };
}
