// Verifies the Cloudflare Access JWT so the site stays private even if the Access
// application is missing or misconfigured. A header that merely exists is not enough.
import { Env } from "./types";

let certCache: { at: number; keys: JsonWebKey[] } | null = null;

async function getKeys(team: string): Promise<JsonWebKey[]> {
  if (certCache && Date.now() - certCache.at < 3600_000) return certCache.keys;
  const res = await fetch(`https://${team}/cdn-cgi/access/certs`);
  if (!res.ok) throw new Error(`access certs ${res.status}`);
  const { keys } = (await res.json()) as { keys: JsonWebKey[] };
  certCache = { at: Date.now(), keys };
  return keys;
}

const b64url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

/** True when the request carries a valid Access token for this team (and audience, if set). */
export async function accessAllowed(req: Request, env: Env): Promise<boolean> {
  if (env.REQUIRE_ACCESS === "false") return true;
  const team = env.ACCESS_TEAM_DOMAIN; // e.g. irby.cloudflareaccess.com
  const token = req.headers.get("cf-access-jwt-assertion");
  if (!team || !token) return false;

  const [h, p, sig] = token.split(".");
  if (!h || !p || !sig) return false;
  try {
    const header = JSON.parse(new TextDecoder().decode(b64url(h))) as { kid: string; alg: string };
    const payload = JSON.parse(new TextDecoder().decode(b64url(p))) as { iss: string; aud: string | string[]; exp: number };
    if (header.alg !== "RS256") return false;
    if (payload.iss !== `https://${team}`) return false;
    if (payload.exp * 1000 < Date.now()) return false;
    if (env.ACCESS_AUD) {
      const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
      if (!aud.includes(env.ACCESS_AUD)) return false;
    }
    const jwk = (await getKeys(team)).find((k) => (k as { kid?: string }).kid === header.kid);
    if (!jwk) return false;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    return crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64url(sig), new TextEncoder().encode(`${h}.${p}`));
  } catch (e) {
    console.warn("access check failed", String(e));
    return false;
  }
}
