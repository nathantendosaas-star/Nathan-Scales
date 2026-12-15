function config() {
  const url = (process.env.NSM_ENQUIRIES_SUPABASE_URL || "").trim().replace(/\/+$/, "");
  const key = (process.env.NSM_ENQUIRIES_SUPABASE_SECRET_KEY || process.env.NSM_ENQUIRIES_SUPABASE_SERVICE_ROLE_KEY || "").trim();
  if (!url || !key) throw new Error("Enquiry storage is not configured. Add the NSM_ENQUIRIES_SUPABASE_URL and NSM_ENQUIRIES_SUPABASE_SECRET_KEY server environment variables.");
  const parsed = new URL(url);
  if (parsed.protocol !== "https:") throw new Error("The enquiries database URL must use HTTPS.");
  return { url, key };
}

export async function enquiriesDbRequest(path: string, options: { method?: string; body?: unknown; prefer?: string } = {}): Promise<any> {
  const { url, key } = config();
  const headers: Record<string, string> = { apikey: key, Accept: "application/json" };
  if (!key.startsWith("sb_secret_")) headers.Authorization = "Bearer " + key;
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (options.prefer) headers.Prefer = options.prefer;
  const response = await fetch(url + "/rest/v1/" + path, {
    method: options.method || "GET",
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    signal: AbortSignal.timeout(15000),
  });
  const text = await response.text();
  if (!response.ok) throw new Error("Enquiries database request failed (" + response.status + "). " + text.slice(0, 300));
  if (!text) return null;
  try { return JSON.parse(text); } catch { return text; }
}
