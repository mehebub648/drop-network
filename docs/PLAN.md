# Drop Network - Working Plan

This file is the live backlog for the project. Agents must read it before
starting work, remove items once they are completed, and append any new finding
that deserves tracking. See the "Plan File" section in `AGENTS.md` for the rules.

Status snapshot taken at version `0.0.180`. Items are grouped by how they can be
delivered.

---

## Bucket 1 - Fixable in-repo (no credentials, no external service)

### Code quality / polish

- [ ] Verify the 0.0.173–0.0.180 web-first mobile website on
  `https://findadrop.org/` with a real phone browser: no app cover, floating tabs
  and sliding indicator (`src/components/Layout.tsx`), tab bar hiding while typing,
  header tuck on scroll, donor-search sticky Continue above the tabs, footer
  `<details>`, call-outcome prompt on mobile, simplified hero, keyboard handling
  for the hospital, reason and long-Select search fields, reduced-motion behavior, and
  desktop unchanged. 0.0.180 is deployed; its typecheck and 194 unit tests passed
  in an isolated container on the host, and the public pages passed a hosted browser
  check at 390 and 1280px. Still check signed-in pages (profile, editor, admin)
  now that cards and secondary buttons have visible outlines.

- [ ] `.dockerignore` lists `.env.local` but not `.env`, so `COPY . .` puts the
  production `.env` into the `build`/`dev` stage layers on the host (the shipped
  `production` stage copies only `dist`/`server`). Add `.env` to `.dockerignore`.

- [ ] Complete Google Play account/declarations/reviewer access and testing gates
  before publication. A free `drop.` record now exists in the Personal account;
  restrict all public/test availability to Bangladesh. The signed Android
  1.0.45+46 bundle passed current analysis,
  27 focused tests, signing and 16 KB alignment checks. Google explicitly includes
  blood donation in its health declaration and requires Organization publishers
  for health apps; the current Personal account cannot bypass this by choosing
  Social. New Personal accounts need 12 closed testers for 14 days before applying
  for production access/open testing. Final physical-device inspection remains.

- [ ] Confirm real Messavo invitation receipt and response history with a
  consented isolated recipient before starting a bulk campaign. Version 0.0.169
  isolated role, file/50 MB, delivery, pacing/resend and OTP-outage checks pass.

- [ ] Finish physical-device password recovery inside request/account continuation
  for Android 1.0.43. Purpose-bound reset and preserved-answer regressions pass;
  physical white-form, Dengue and exact-group location-count checks pass. Use
  isolated accounts and fake SMS before the release is authorized.

- [ ] Diagnose the Android home rendering assertion observed once after a
  locked-screen launch: `sliver_multi_box_adaptor.dart:277`. Cold restart cleared
  it; paused/async completion/landscape-to-portrait widget reproductions did not
  fail. Live device tracing found separate home-refresh/notification-resume
  `setState` Future-return errors, now fixed in Android 1.0.41 with regressions.
  Capture the sliver stack if it recurs; do not treat that assertion as fixed
  before release.

- [ ] Finish physical-device invitation deep-link acceptance for Android 1.0.41.
  Browser claims, proof/account API checks and native fixture tests passed;
  automatic approval review blocked launching the test URL through ADB.

- [ ] Finish Android physical-device notification acceptance: FCM foreground/background/cold-start, token refresh, logout/account switching and denied permissions. The private sender is active as of 0.0.160; authentication and validation-only FCM passed without delivery. Emulator installation/cold launch and canonical desktop/mobile/admin acceptance passed; see `design-qa.md`.

- [ ] Complete real-device SMS provider failover acceptance and Play Store publication for Android 1.0.39+40. Messavo registration verification and password-reset SMS delivery passed with consented isolated data on 19 October 2026; outage/failover and final Play review remain.


- [ ] Release backend 0.0.157 with Android 1.0.35 and verify optional decline reasons on the hosted API. Android analysis, 26 focused tests, native layout captures, and release APK build passed; backend checks were skipped under the local Docker policy. Physical keyboard/dialer checks need a connected device.

- [ ] Verify v0.0.156 home/request changes in the supported web runtime and
  hosted browser when a release is authorized; web build/typecheck and the
  recent-feed regression test were skipped under the local Docker policy.
  Android 1.0.32 fixture tests pass; physical-device/release checks remain.

- [ ] Verify v0.0.155 / Android 1.0.31 donor actions on a signed-in device.
  Isolated API and Flutter fixture checks pass; no device was connected.
- [ ] Repair Panelavo file backups for container-owned LanceDB files.
  A private stopped-table backup was verified before deploying v0.0.155.
  Panelavo still fails on container-owned files, but an approved site-scoped
  rootless fallback captured all private runtime data on 19 October 2026 and
  passed archive integrity, file-count, and full scratch-restore checks.

- [ ] **Approved experience restoration:** shared accessible controls and all-form
  wizards; guest publication and expiring device ownership; phone-first guided
  enrollment; date-only deadlines and 30-day owned lifetime; web/native parity;
  isolated lifecycle/security tests, emulator/browser checks, and scoped release.
  Fresh verified code/history and private production runtime backups were made
  on 2026-09-04 before implementation. Do not deploy until the release gates pass.
  Backup, shared controls, backend lifecycle/auth, and web/native journey changes
  are implemented, including native staff operations. Isolated typecheck, 150 unit
  tests, fake-SMS authentication/adoption/privacy/staff integration and web bundle
  passed. Flutter analysis and 46 tests passed; the guest emulator journey and
  narrow-browser publication/management/closure and Back checks passed. Account
  controls passed automated label, touch-target and contrast checks at 200% text.
  Real emulator TalkBack announced picker labels, field roles and missing-phone
  validation; focus/activation and picker Back actions passed. The signed APK was
  rebuilt, signature-verified, installed and launched. The corrected scoped release
  is live and healthy with unchanged donor totals/private files; canonical browser
  validation, selector focus and asset checks passed. All six delivery chunks are
  implemented and released. See `docs/RELEASE-0.0.152.md` for exact coverage.
  Remaining verification: obtain a successful dependency audit when its registry
  service recovers, and extend spoken/authenticated UI coverage beyond the focused
  fixtures before making a blanket production-readiness claim.

- [ ] **Extract the browser frontend from the backend runtime.** Preserve public
  SEO and social metadata, proxy browser `/api` calls through the web origin,
  and remove Vite/static delivery from the API only after independent build and
  production checks exist.

- [ ] **Post-implementation accessibility validation.** UX-001 through UX-016
  from the 1.0.11 Android-first audit are implemented. Re-capture the affected
  journeys after release and run the remaining keyboard, browser 200% text,
  contrast, and low-bandwidth checks. At the user's direction, real TalkBack was
  checked on the emulator instead of requiring a physical-device human pass;
  speech output was inspected, not heard through physical audio. See the checks
  recorded in `artifacts/ux-research/drop-ux-audit-v1.0.11-2026-09-03.html`.

- [ ] **Pervasive `any` and limited focused tests.** Blood-domain and privacy
  helper coverage now exists; add direct donor-search/admin API integration and
  focused component/browser coverage as workflows expand.
- [ ] **Seven truncated upazila/blood-group combinations.** The Bangladesh
  Scouts register caps every search at 500 rows. The 0.0.44 full run hit that
  cap in exactly seven places: Rajshahi/Bagmara (A+, B+, O+),
  Rajshahi/Godagari (B+), Rajshahi/Tanore (B+), and Kurigram/Ulipur (A+, B+).
  Roughly 1-3k donors sit behind those caps. Needs a narrower public filter
  than upazila+group, which the form does not currently expose.
- [ ] **Registered donors created before 0.0.52 have no upazila** and so never
  appear in upazila search. `/profile/donor` now asks for one, but nothing
  prompts existing donors to fill it in. Notify them once, rather than letting
  them quietly drop out of results.
- [ ] **Quantum donors are mostly unreachable.** Their API reports 58k+ regular
  donors but ignores every paging parameter, so only the ends of each rank list
  can be read (587 records captured). Revisit if they expose paging.
- [ ] **More donor listings.** `sandhani.org` and the medical-college unit sites
  (e.g. `sbmcu.com`) were unreachable while 0.0.44 was built; Badhan's directory
  is behind a login. Revisit and add sources to `IMPORT_SOURCES` when they are
  reachable and genuinely public.
- [ ] **Imported search paging is offset-by-overfetch.** `queryImportedDonors()` in
  `server/db.ts` fetches `offset + limit` rows and slices, because LanceDB has
  no OFFSET. Fine for shallow paging; revisit if deep paging is needed.
- [ ] **`GET /api/donors/search` is now legacy.** The upazila search at
  `/api/search/donors` replaced it for users; the radius version survives only
  because `findDonorMatches()` still backs request publication and invitations.
  Retire the route once those two call sites are migrated.
- [ ] **In-memory rate limits / runtime cache reset on restart** and are
  per-process; move to a shared store (Redis or the datastore) once a real
  multi-instance deployment exists. Covers the auth/API limiters added in
  0.0.31, the anonymous comment limiter, and the per-account/per-IP daily
  search budget added in 0.0.79.

---

## Bucket 2 - Requires API keys / credentials / infra / a developer's hand

These cannot be finished by editing code alone.

- [ ] **Geocoding / maps** - Google Maps / Mapbox / OSM-Nominatim key to convert
  districts and GPS into real coordinates and render a map.
- [ ] **Browser geolocation** - HTTPS origin + permission flow wired into search.
- [ ] **Hosted, persistent database** - managed datastore + connection string;
  the host-bound `./data/lancedb` directory survives ordinary container
  recreation, but the in-memory cache and local datastore are not suitable for
  multi-instance hosting.
- [ ] **Push / email notification delivery** - persisted in-app notifications,
  invitations, and consented Messavo donation follow-ups with delivery receipts
  exist; Android FCM is implemented in 0.0.158 with live acceptance pending. APNs and email remain future channels.
- [ ] **Partner operating agreements and clinical confirmation.** Organization
  applications, verification, directory listing, roles, and campaigns exist;
  real partners still need contracts, reviewer ownership, and a process for
  hospitals to confirm completed donations. The generated DGHS district
  suggestions also need a periodic registry refresh and facility-level
  confirmation before any current-service guarantee can be shown.
- [ ] **21 donor accounts stranded in the previous datastore.** `data/lancedb`
  (the live store, started 2026-07-17) holds 1 user; `data/lancedb-legacy-prod`
  still holds 21 users, all with donor profiles, plus 11 `donors_*` partitions.
  Nothing mounts, migrates, or documents that directory. Migrating needs a
  decision first: those people registered under the earlier deployment, so
  re-listing them without notice is a consent question, not just a copy.
- [ ] **CAPTCHA / advanced fraud scoring** - reports, blocking, phone
  verification, moderation roles, and an audit trail now exist, but production
  needs a shared risk provider and operational review procedures.

---

## Bucket 3 - Test-only, must be removed or gated before production

No open items.

---

## Suggested order

1. Provision Bucket 2 long-poles in parallel (SMS, hosted DB, hosting/TLS).
2. Add focused tests and type cleanup around touched areas.
