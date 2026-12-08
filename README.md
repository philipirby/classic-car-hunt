# classic-car-hunt

Private tracker for restored, drivable 1969 muscle cars (plus the 1970 Challenger). A daily search agent finds listings and commits them to `public/listings.json`; the site at **cars.irby.org** shows them, each linked to the original posting. Same pattern as gs-tracker: one Cloudflare Worker, static assets, every request checked for a Cloudflare Access token.

## How it works

| Piece | What it does |
|---|---|
| Daily agent (Claude scheduled task, 6:45 AM Pacific) | Sweeps BaT, Cars & Bids, Hemmings, ClassicCars.com, eBay Motors, CLASSIC.com, Hagerty, Mecum and Barrett-Jackson. Grades condition, scores against comps, appends new matches to `public/listings.json`, runs `npm run check`, commits to `main`. |
| Deploy | Cloudflare Workers Builds redeploys on every push to `main`, so a new commit is live in about a minute. |
| Site | `public/index.html`: cards with price, headroom under the ceiling, condition grade, red flags, and a link to the original listing. Filters by car, standouts only, and sold/gone. |
| Privacy | The Worker refuses any request without a valid Access JWT (`src/access.ts`, shared with gs-tracker). |

## Buy box

| Car | Ceiling |
|---|---|
| 1969 Mustang Mach 1, Camaro, Charger | $65,000 |
| 1969 Corvette Stingray, Dart, GTO; 1970 Challenger | $40,000 |

Restored and drivable. Trim does not matter; looks and condition do. Ceilings live in `public/index.html` (`CEILING`) and in the agent spec.

## listings.json

```json
{
  "updated": "2026-12-09T14:52:00Z",
  "listings": [{
    "found": "2026-12-09", "year": 1969, "car": "Corvette Stingray",
    "title": "1969 Chevrolet Corvette Coupe 350/4-Speed",
    "price": 36900, "price_type": "asking | current bid | sold",
    "source": "ClassicCars.com", "location": "Cadillac, MI",
    "grade": "Restored driver | Older restoration", "score": "MATCH | STANDOUT",
    "notes": "one line on why it fits", "red_flags": "", "ends": "auction end date, if any",
    "status": "active | sold | gone", "url": "https://..."
  }]
}
```

`car` is one of: Mustang Mach 1, Corvette Stingray, Charger, GTO, Dart, Camaro, Challenger. `npm run check` validates the file.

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
