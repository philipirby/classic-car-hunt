# Email alerts (Bring a Trailer, Hemmings, eBay, CLASSIC.com)

Bring a Trailer and Hemmings refuse automated readers, so the daily sweep never sees their listings directly. Both sites email account holders about new listings. The sweep reads those emails in Philip's Gmail (Gmail connector) and treats each one as a lead. See AGENT.md step 2b.

## Bring a Trailer (account exists)

Daily emails from updates@bringatrailer.com, managed at bringatrailer.com/account/profile/notifications/:

| Subscription | Covers | Status |
|---|---|---|
| 1960s era: "New Listings from the 1960s on BaT" | every 1969 search (Mustang, Camaro, Charger, Corvette, GTO, Dart) | active |
| Daily "Yesterday's Results on BaT" | sold prices, used to mark finds sold and refresh comps | active |
| Model pages: Dodge Challenger (1970-1974), Dodge Charger, Dodge Dart, Ford Mustang 1969-1973 | per-listing emails for those models (Challenger added 2026-12-09) | active |

BaT emails carry titles and links, not prices. Auctions open low, so the sweep judges each car on expected finish from comps.md, not the opening bid.

When a search is added for a car outside the 1960s, subscribe to that model (or its era) on BaT.

## Hemmings (account exists)

Saved searches with daily email alerts to philip@irby.org, created 2026-12-09, one per active car search (names like "1969 Ford Mustang under $65k"):

| Search id | Hemmings saved search |
|---|---|
| mustang-69 | Ford Mustang, 1969 to 1969, max $65,000 |
| camaro-69 | Chevrolet Camaro, 1969 to 1969, max $65,000 |
| charger-69 | Dodge Charger, 1969 to 1969, max $65,000 |
| corvette-69 | Chevrolet Corvette, 1969 to 1969, max $40,000 |
| challenger-70 | Dodge Challenger, 1970 to 1970, max $40,000 |
| gto-69 | Pontiac GTO, 1969 to 1969, max $40,000 |
| dart-69 | Dodge Dart, 1969 to 1969, max $40,000 |

## eBay Motors (account exists)

Saved searches with email alerts, created 2026-12-11, in Cars & Trucks (category 6001), US sellers only, max price = ceiling: "1969 ford mustang" ($65k), "1969 chevrolet camaro" ($65k), "1969 dodge charger" ($65k), "1969 chevrolet corvette" ($40k), "1970 dodge challenger" ($40k), "1969 pontiac gto" ($40k), "1969 dodge dart" ($40k). Manage at ebay.com/mye/myebay/saved?tab=searches.

## CLASSIC.com (account exists)

CLASSIC.com has no saved searches; it alerts on followed markets. Followed 2026-12-11, market email notifications switched on (classic.com/account/notifications):

| Search id | Markets followed |
|---|---|
| mustang-69 | Mustang 1st Gen 1969-70: Custom, Mach 1, Fastback, Hardtop |
| camaro-69 | Camaro 1st Gen 1967-69: Standard, Custom, SS, Z/28 |
| charger-69 | Charger 2nd Gen 1968-70: Standard, R/T, Custom, 500 |
| corvette-69 | Corvette C3: Standard, C3 (all), L88 |
| challenger-70 | Challenger 1st Gen: R/T, Standard, T/A |
| gto-69 | GTO 2nd Gen 1968-72: Standard, Judge |
| dart-69 | Dart 4th Gen: Standard, GTS, GT |

Markets cover several years, so the sweep filters by year. CLASSIC.com also lists BaT, Cars & Bids and dealer cars, so expect duplicates; the sweep dedupes by original URL.

The golf cart search skips all four sites.
