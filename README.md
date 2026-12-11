# booking-demo

A freelance portfolio piece: a single-page site for **Tomlin's**, a fictional
chophouse, with a real multi-step table reservation flow. Built to demonstrate
React + Tailwind CSS + Motion (Framer Motion) with a working booking flow
backed by Firestore — not a static mockup.

## What's here

- Hero, menu highlights, and footer sections for the restaurant
- A four-step reservation flow (party size → date & time → contact details →
  confirm) with client-side validation and animated step transitions
- On confirm, the reservation is written to a Firestore `reservations`
  collection and a real confirmation screen (with a confirmation ID) is shown

## Stack

TypeScript, React 19, Vite, Tailwind CSS v4, Motion, React Router, Firebase
(Firestore client SDK, no auth/Cloud Functions). Tooling — Yarn 4, ESLint v9,
Prettier, Vitest + React Testing Library, Playwright — matches the other
repos in this portfolio.

## Running it locally

```sh
yarn install
yarn dev          # http://localhost:3160
```

### Firebase setup (for real persistence)

The reservation form writes to Firestore. The live demo uses the
`booking-demo-craigmcn` Firebase project (`.firebaserc`), with its database in
`northamerica-northeast1` (Montréal). To use your own project:

1. Create a Firebase project at <https://console.firebase.google.com>, create a
   Firestore database, and register a web app.
2. Deploy the security rules:
   `npx firebase-tools deploy --only firestore:rules --project <your-project-id>`
   (`.firebaserc` defaults to the live demo's project, which you can't deploy to).
   `firestore.rules` only lets the browser create well-formed bookings; nothing
   can be read, changed or deleted from the client. Don't use Firestore's "test
   mode", which leaves the whole database open.
3. Copy `.env.example` to `.env` and fill in the `VITE_FIREBASE_*` values from
   your web app's config (`npx firebase-tools apps:sdkconfig WEB`).
4. Run `yarn dev`. Submitted reservations land in the `reservations`
   collection.

For the deployed site, set the same six `VITE_FIREBASE_*` variables in the
Netlify site's environment variables; Vite bakes them into the build.

The Firebase API key ships in the browser bundle, which is expected: it
identifies the project and isn't a secret. Firestore doesn't check it, so
`firestore.rules` is what protects the data. Restricting the key to your sites
(Google Cloud's **APIs & Services → Credentials**, using whole origins such as
`https://example.com/*` and `http://localhost:3160/*`) only limits its other
Firebase APIs. To stop other sites writing to Firestore, add App Check.

**Without a `.env`**, the app still runs — reservation submission just no-ops
against a real backend and will throw a clear error if you actually try to
submit. Set `VITE_USE_RESERVATION_STUB=true` in `.env` (or leave it as set by
`playwright.config.ts` for e2e runs) to simulate a successful booking without
any Firebase project at all, which is how this repo's CI runs the Playwright
test — no real Firebase credentials are configured in that environment.

## Commands

```sh
yarn dev            # dev server
yarn build           # production build → dist/
yarn build:netlify   # dual build → netlify/ (root) + netlify/booking-demo/ (craigmcn.com/booking-demo/)
yarn test --run      # unit/component tests (Vitest)
yarn test:coverage   # unit tests with coverage
yarn test:e2e        # Playwright e2e (starts its own dev server, stubbed Firestore)
yarn lint            # ESLint
yarn format          # Prettier — write
yarn format:check    # Prettier — check
yarn typecheck        # tsc -b
```

## Notes

- `Tomlin's`, its menu, hours, and address are all fictional.
- The reservation flow's validation (party size limits, opening hours, date/
  time/contact checks) lives in `src/lib/validation.ts` and is covered by
  Vitest unit tests; `src/components/reservation/ReservationFlow.test.tsx`
  covers the step-by-step UI flow; `e2e/reservation.spec.ts` covers the
  browser happy path end to end.
