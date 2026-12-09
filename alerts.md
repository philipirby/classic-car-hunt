# Email alerts (Bring a Trailer, Hemmings)

Bring a Trailer and Hemmings refuse automated readers, so the daily sweep never sees their listings directly. Both sites email account holders when a new listing matches a saved search. The sweep reads those emails through a mail connector and treats each one as a lead.

## Saved searches to create

One per active search in `public/searches.json`. Keep them in step when a search is added or dropped.

| Search id | Bring a Trailer keyword alert | Hemmings saved search |
|---|---|---|
| mustang-69 | 1969 Ford Mustang | Ford Mustang, 1969 to 1969, max $65,000 |
| camaro-69 | 1969 Chevrolet Camaro | Chevrolet Camaro, 1969 to 1969, max $65,000 |
| charger-69 | 1969 Dodge Charger | Dodge Charger, 1969 to 1969, max $65,000 |
| corvette-69 | 1969 Chevrolet Corvette | Chevrolet Corvette, 1969 to 1969, max $40,000 |
| challenger-70 | 1970 Dodge Challenger | Dodge Challenger, 1970 to 1970, max $40,000 |
| gto-69 | 1969 Pontiac GTO | Pontiac GTO, 1969 to 1969, max $40,000 |
| dart-69 | 1969 Dodge Dart | Dodge Dart, 1969 to 1969, max $40,000 |
| golf-cart-6 | (skip: BaT rarely lists carts) | (skip) |

BaT auctions open with a low bid, so a price cap on the alert would hide everything. The sweep applies the ceiling against expected finish instead (see AGENT.md).

## Mail filter

Send the alerts to a label so the sweep reads only them:

- Gmail: filter `from:(bringatrailer.com OR hemmings.com)`, apply label `car-alerts`, never send to spam.
- Other mail: same idea, a folder named `car-alerts`.

## Connector

The scheduled task "Vehicle hunt daily sweep" needs the mail connector attached to it. Without one, the sweep reports "Email alerts: no mail connector" and carries on.
