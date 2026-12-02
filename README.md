# Velo — the single window for everything about your vehicle

A mobile-first PWA prototype based on the CIIE "Imagining the Future" proposal and the Vehicle Lifecycle Landscaping Grid. Cross-OEM, multi-vehicle, OBD-II compatible.

## The six capability layers
| Layer | What's in the app |
|---|---|
| 01 Health | Live OBD-II gauges (RPM, speed, coolant, load, voltage), DTC decoder in plain language. Built-in drive simulator, plus real **Bluetooth ELM327** support via Web Bluetooth (Chrome/Edge). |
| 02 Documents | Document center with expiry tracking, service log with part-SKU authenticity flag, multi-vehicle garage, consent controls, data export. |
| 03 Stats | Mileage (full-tank method), EV km/kWh, cost/km, fuel/charge logging, trips, driving score benchmarked to nearby drivers. |
| 04 Intelligence | Manual-aware suggestions from your odometer and records, "ask your manual", nearby EV charger status (sample data). |
| 05 Social | **Strava-style community**: record a drive with GPS (or import GPX), see the route drawn as a map, attach photos, post to a feed with kudos, comments and hashtags. Plus route guides and reviews. |
| 06 Future / Lifecycle | Resale estimate with verified-history premium, transfer checklist, TCO calculator, scrappage note. |

The **Landscape** page renders the six lifecycle stages and India/global market pools from the grid, mapped to the Velo feature serving each stage, plus the 3-stage course roadmap.

## Carpooling (BlaBlaCar-style)
Offer seats on an intercity trip ("I'm going to Mumbai on Friday") or find a ride. Built around trust:
- Driver profiles with a 0-100 trust score, verification badges (ID, phone, email, vehicle RC, insurance), response rate and member-since.
- RC and insurance are verified automatically from the driver's Velo documents; expired insurance blocks posting a ride.
- Fare transparency: carpooling is cost-sharing, so the max per seat is (fuel/charging + tolls) / (driver + passengers). Rides above it are flagged and can't be posted.
- Honest timings: estimated duration and arrival, including break time, shown up front.
- Two-way reviews after a completed ride with tags (Punctual, Fair fare, Matched the listing...). Join requests with accept/decline, safety checklist and trip sharing.

## More features
Expenses & tolls with charts, car discovery with compare + EMI, workshop directory with booking, parts authenticity checker, full vehicle timeline, roadside SOS, 30+ plain-language fault codes.

## Run
```bash
npm install
npm run dev     # http://localhost:5173
npm test
npm run build
```

## Using a real OBD-II adapter
Plug a BLE ELM327 adapter into the car, open Velo in Chrome (Android/desktop), go to Health → Connect adapter. Reads are read-only (Mode 01 PIDs). iOS Safari does not support Web Bluetooth; wrap in Capacitor for native BLE.

## Honest limitations
- Data is stored locally (localStorage); there is no backend or accounts yet.
- Charger status, nearby-driver benchmark, battery SoH and community content are sample data. Production needs OCPI/OCPP feeds, fleet data and a backend.
- Resale and TCO figures are transparent heuristics, not market quotes.
- Fault-code database covers only a handful of common codes.

## Roadmap
Backend + auth, VAHAN/DigiLocker document import, OEM API integrations (Smartcar-style), native app via Capacitor, real charger feeds, insurer/workshop marketplace.
