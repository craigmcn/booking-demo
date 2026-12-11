# booking-demo — CLAUDE.md

## What this is

Portfolio demo: a single-page fictional restaurant site ("Tomlin's") with a working
multi-step reservation flow that writes to Firestore. See README.md for setup/commands.

## Architecture

- `src/data/restaurant.ts` — restaurant copy, hours, menu (edit here to reskin the demo)
- `src/lib/validation.ts` — pure, unit-tested validation functions (party size, date/time
  against opening hours, contact fields); no framework dependency
- `src/lib/reservations.ts` — `submitReservation()`; writes to the Firestore `reservations`
  collection, or simulates success when `VITE_USE_RESERVATION_STUB=true` (used by e2e/CI,
  since no live Firebase project is provisioned there)
- `src/lib/firebase.ts` — lazy, guarded Firebase init from `VITE_FIREBASE_*` env vars
- `src/components/reservation/` — the four-step flow (`ReservationFlow.tsx` owns state and
  step validation; `PartySizeStep`/`DateTimeStep`/`ContactStep`/`ReviewStep` are the steps;
  `ConfirmationSuccess` is the post-submit screen), animated with Motion

## Key decisions

- **Firestore stub flag** rather than a Firebase emulator: keeps CI/local-demo setup to one
  env var, no emulator process to manage. Real writes are exercised manually against a real
  Firebase project by whoever populates `.env`.
- **Firebase project `booking-demo-craigmcn`**, database in `northamerica-northeast1`
  (Canadian data for a Victoria-area pitch). Netlify holds the six `VITE_FIREBASE_*` vars.
- **`firestore.rules` is the only guard** on browser writes: create-only, exact field set,
  bounds matching the form, no reads. Form limits live in `src/data/reservationLimits.ts`;
  `src/firestoreRules.test.ts` fails if the rules' field list, party size or length caps
  drift from it, `maxPartySize` or `types.ts`. Deploy with
  `npx firebase-tools deploy --only firestore:rules` (the global `firebase` CLI crashes on
  Node 26). Clean up test bookings with `npx firebase-tools firestore:delete reservations/<id> --force`.
- **The API key restriction doesn't protect Firestore.** The browser key is
  referrer-restricted (`www.craigmcn.com`, the Netlify site and its previews,
  `localhost:3160`), but Firestore never checks the key: requests with no key or a fake
  one get the same rules response. The restriction only limits the key's other Firebase
  APIs. Limiting Firestore writes to this site would need App Check (reCAPTCHA).
- **Dual build output** (`build:netlify`): root build for the Netlify site, `/booking-demo/`-based
  build for `https://www.craigmcn.com/booking-demo/` (status-200 proxy in craigmcnaughton's
  `netlify.toml`), matching every other repo in this portfolio. No GitHub Pages.
- **Tailwind instead of albertcss** (intentional exception to the standard stack): the
  freelance portfolio plan picks Tailwind because marketplace clients recognise it.
- **Strict CSP** in `netlify.toml`: the inline redirect script in `index.html` is allowed by
  hash (`src/securityHeaders.test.ts` catches drift); Google Fonts and Firestore are the
  only cross-origin allowances.
