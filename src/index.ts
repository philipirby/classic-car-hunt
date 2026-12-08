// classic-car-hunt Worker: gate every request on a valid Cloudflare Access token, then serve /public.
// The listings live in public/listings.json, which the daily search agent commits to this repo.
import { Env } from "./types";
import { accessAllowed } from "./access";

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    if (!(await accessAllowed(req, env))) {
      return new Response("Forbidden: sign in through Cloudflare Access.", { status: 403 });
    }
    const res = await env.ASSETS.fetch(req);
    // Never let a browser or edge cache hold a stale copy of the data files.
    if (["/listings.json", "/searches.json"].includes(new URL(req.url).pathname)) {
      const out = new Response(res.body, res);
      out.headers.set("cache-control", "no-store");
      return out;
    }
    return res;
  },
} satisfies ExportedHandler<Env>;
