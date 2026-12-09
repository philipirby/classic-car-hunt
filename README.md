# classic-car-hunt (Vehicle Hunt)

Private vehicle tracker. `public/searches.json` lists what to hunt for; a daily search agent finds listings that fit and commits them to `public/listings.json`; the site at **cars.irby.org** shows them, each linked to the original posting. Same pattern as gs-tracker: one Cloudflare Worker, static assets, every request checked for a Cloudflare Access token.

## How it works

| Piece | What it does |
|---|---|
| Daily agent (Claude scheduled task, 6:45 AM Pacific) | Follows `AGENT.md`: for each active entry in `searches.json`, sweeps the listing sites, grades condition, scores against market comps, appends new matches to `public/listings.json`, runs `npm run check`, commits to `main`. |
| Deploy | Cloudflare Workers Builds redeploys on every push to `main`, so a new commit is live in about a minute. |
| Site | `public/index.html`: cards with price, headroom under the ceiling, condition grade, red flags, and a link to the original listing. Filters by search, standouts only, and sold/gone. |
| Privacy | The Worker refuses any request without a valid Access JWT (`src/access.ts`, shared with gs-tracker). |

## Adding and removing vehicles

Everything the agent hunts lives in `public/searches.json`. The site builds its filter chips and ceilings from the same file, so one edit changes both.

- **Add**: a new entry with `id`, `label`, `make`, `model`, `ceiling`, `active: true`, and optionally `years`, `condition` (overrides the default), `notes`, `must_have`, `exclude`, and `sources` (extra sites to sweep for that vehicle). Any vehicle works: trucks, motorcycles, boats.
- **Pause**: `active: false`. Its past finds stay on the site, marked paused.
- **Remove**: delete the entry. Its past finds move under "Other".

The easy way: ask Claude in the project ("add a 1972 Ford Bronco under $55k", "drop the Dart"). It edits the file, runs `npm run check`, and commits.

`AGENT.md` holds the daily agent's instructions. `alerts.md` covers Bring a Trailer and Hemmings, which block automated reading and come in through saved-search alert emails instead.

## listings.json

```json
{
  "updated": "2026-12-09T14:52:00Z",
  "listings": [{
    "found": "2026-12-09", "search": "corvette-69", "year": 1969,
    "title": "1969 Chevrolet Corvette Coupe 350/4-Speed",
    "price": 36900, "price_type": "asking | current bid | sold",
    "source": "ClassicCars.com", "location": "Cadillac, MI",
    "grade": "Restored driver | Older restoration", "score": "MATCH | STANDOUT",
    "notes": "one line on why it fits", "red_flags": "", "ends": "auction end date, if any",
    "status": "active | sold | gone", "url": "https://..."
  }]
}
```

`search` is the `id` of the entry in `searches.json` it matched. `npm run check` validates both files.

## First deploy (one time)

```sh
npm install
npx wrangler login
npx wrangler deploy            # creates cars.irby.org and its certificate
```

Then in the Cloudflare dashboard:

1. **Make it private.** Zero Trust → Access → Applications → Add → Self-hosted. Domain `cars.irby.org`, policy "Allow" with your email. Copy the Application Audience (AUD) tag into `ACCESS_AUD` in `wrangler.toml` and deploy again. Until the Access app exists the site answers 403 by design.
2. **Auto-deploy on push.** Workers & Pages → `classic-car-hunt` → Settings → Build → Connect to Git → `philipirby/classic-car-hunt`, branch `main`, deploy command `npx wrangler deploy`.

## Local

```sh
npx wrangler dev --var REQUIRE_ACCESS:false   # skips the Access check locally
```
