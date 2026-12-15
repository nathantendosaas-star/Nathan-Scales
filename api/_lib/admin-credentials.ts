import { createHmac, pbkdf2Sync, timingSafeEqual, randomBytes } from "node:crypto";

const SUPABASE_URL = (process.env.NSM_ENQUIRIES_SUPABASE_URL || "https://iqkkofxozpbkhtnnmtfz.supabase.co").replace(/\/+$/, "");
function secretKey() {
  const key = (process.env.NSM_ENQUIRIES_SUPABASE_SECRET_KEY || process.env.NSM_ENQUIRIES_SUPABASE_SERVICE_ROLE_KEY || "").trim();
  if (!key) throw new Error("Private admin storage is not configured.");
  return key;
}
async function db(path: string, init: RequestInit = {}) {
  const key = secretKey();
  const headers = new Headers(init.headers);
  headers.set("apikey", key);
  headers.set("Accept", "application/json");
  if (!key.startsWith("sb_secret_")) headers.set("Authorization", "Bearer " + key);
  const response = await fetch(SUPABASE_URL + "/rest/v1/" + path, { ...init, headers, signal: AbortSignal.timeout(12000) });
  const body = await response.text();
  if (!response.ok) throw new Error("Private admin storage request failed (" + response.status + ").");
  return body ? JSON.parse(body) : null;
}
export type AdminCredentials = { password_hash: string; totp_secret: string };
export async function getAdminCredentials(): Promise<AdminCredentials> {
  const rows = await db("admin_credentials?select=password_hash,totp_secret&id=eq.true");
  if (Array.isArray(rows) && rows[0]) return rows[0] as AdminCredentials;
  // One-time migration from the existing server-only Vercel values.
  const password_hash = process.env.ADMIN_PASSWORD_HASH || "";
  const totp_secret = process.env.ADMIN_TOTP_SECRET || "";
  if (!password_hash || !totp_secret) throw new Error("Admin credentials have not been initialized.");
  await db("admin_credentials", { method: "POST", headers: { "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify({ id: true, password_hash, totp_secret }) });
  return { password_hash, totp_secret };
}
export async function saveAdminPassword(password_hash: string) {
  await getAdminCredentials();
  await db("admin_credentials?id=eq.true", { method: "PATCH", headers: { "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify({ password_hash }) });
}
export function hashAdminPassword(password: string): string {
  const salt = randomBytes(16);
  const derived = pbkdf2Sync(password, salt, 310000, 32, "sha256");
  return "pbkdf2$310000$" + salt.toString("base64url") + "$" + derived.toString("base64url");
}
export function verifyAdminPassword(password: string, encoded: string): boolean {
  const parts = encoded.split("$");
  if (parts.length !== 4 || parts[0] !== "pbkdf2") return false;
  const rounds = Number(parts[1]);
  if (!Number.isInteger(rounds) || rounds < 200000 || rounds > 1000000) return false;
  const salt = Buffer.from(parts[2], "base64url");
  const expected = Buffer.from(parts[3], "base64url");
  if (salt.length < 16 || expected.length !== 32) return false;
  const actual = pbkdf2Sync(password, salt, rounds, expected.length, "sha256");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
export function verifyAdminTotp(secret: string, code: string): boolean {
  if (!/^\d{6}$/.test(code)) return false;
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const clean = secret.toUpperCase().replace(/=+$/g, "");
  let bits = "";
  for (const char of clean) {
    const value = alphabet.indexOf(char);
    if (value < 0) return false;
    bits += value.toString(2).padStart(5, "0");
  }
  const bytes: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8), 2));
  const key = Buffer.from(bytes);
  const now = Math.floor(Date.now() / 30000);
  for (let offset = -1; offset <= 1; offset++) {
    const message = Buffer.alloc(8);
    message.writeBigUInt64BE(BigInt(now + offset));
    const digest = createHmac("sha1", key).update(message).digest();
    const pos = digest[digest.length - 1] & 15;
    const value = ((digest[pos] & 127) << 24) | ((digest[pos + 1] & 255) << 16) | ((digest[pos + 2] & 255) << 8) | (digest[pos + 3] & 255);
    const expected = Buffer.from(String(value % 1000000).padStart(6, "0"));
    const supplied = Buffer.from(code);
    if (expected.length === supplied.length && timingSafeEqual(expected, supplied)) return true;
  }
  return false;
}

export function generateTotpSecret(): string {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const bytes = randomBytes(20);
  let bits = "";
  for (const byte of bytes) bits += byte.toString(2).padStart(8, "0");
  let result = "";
  for (let i = 0; i < bits.length; i += 5) result += alphabet[parseInt(bits.slice(i, i + 5).padEnd(5, "0"), 2)];
  return result;
}
export async function setPendingTotpSecret(secret: string) {
  await getAdminCredentials();
  await db("admin_credentials?id=eq.true", { method: "PATCH", headers: { "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify({ pending_totp_secret: secret }) });
}
export async function getPendingTotpSecret(): Promise<string> {
  const rows = await db("admin_credentials?select=pending_totp_secret&id=eq.true");
  return Array.isArray(rows) && typeof rows[0]?.pending_totp_secret === "string" ? rows[0].pending_totp_secret : "";
}
export async function activatePendingTotpSecret(secret: string) {
  await db("admin_credentials?id=eq.true", { method: "PATCH", headers: { "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify({ totp_secret: secret, pending_totp_secret: null }) });
}
