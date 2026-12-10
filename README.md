<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

Current version: `0.0.181`

The public child safety standard is at `/safety#child-safety`. It explicitly
prohibits child sexual abuse and exploitation, points to the in-app safety
reporting route, and describes content removal, account restriction, limited
evidence preservation and lawful authority reporting.

Google Play reviewer access supports a privately provisioned password account
with one non-routable identifier, without a SIM or SMS. It has ordinary member
access, cannot receive SMS, and never appears in public donor search. Review
credentials are private and must not be committed.

The live website and API are at `https://findadrop.org`. Version 0.0.168 includes
the white website palette, claim flow and selected-group donor counts.
The legacy hosting address remains available for older Android clients, and
`www.findadrop.org` redirects to the apex. Google Play publication remains on hold.

The website is Drop's main experience on every device. It uses a shared
horizontal navigation header and consistent workspace across donor search,
requests, community, accounts and administration. Since 0.0.173 phones and
tablets get the full website (no app-download cover) with an app-style bottom
tab bar (Home, Donors, Requests, Community, Sign in/Account) that hides while
typing, a compact Join action, collapsible footer groups and a phone-first
homepage search. Version 0.0.174 adds the mobile look and motion layer: a
floating tab bar with a sliding highlight, a header that tucks away on scroll,
an animated homepage and wizard steps, and scroll reveals. All of it respects
reduced-motion settings. Version 0.0.175 simplifies the homepage hero to a headline,
one supporting line and the blood-group search card with a single privacy note.
Version 0.0.177 keeps fields with suggestions usable while the phone keyboard
is open. Version 0.0.178 trims the donor search to one short question per step
and gives the district picker an X close button and more room for results.
Version 0.0.179 removes the donor-search step tracker. Version 0.0.180 is a
site-wide design pass: a "How drop. works" homepage section, one blood-group
order everywhere, visible cards and secondary buttons, a centered donor search,
one-line result actions, tidier menus and footer, and better info and 404 pages.
Version 0.0.181 keeps every `.env*` file out of Docker build images.
Website theme styles live in `src/styles/`.

Version 0.0.170 applies the selected community homepage redesign, with blood group
and district selection continuing into the existing donor-search flow. Shared web
controls and panels use consistent symmetric corners. The native
Android design is unchanged. The signed Android 1.0.45+46 bundle remains prepared
but unsubmitted to Google Play. The Personal account, mandatory blood-donation
health-feature declaration, testing eligibility, reviewer access and legal
agreements must be resolved in Play Console before publication; no new paid
services are required by this website release.

The website palette uses white and cool neutral surfaces, cherry red
actions and small blush, mint, sky and lilac accents. Form controls keep visible
borders and a red keyboard-focus outline. The 0.0.168 release passed hosted
type checking, 181 tests, isolated account/request integration and production
build checks. The live donor total remains 134,588; available-donor totals now
honor expired availability confirmations.

Version 0.0.169 adds separate admin sign-in at `/admin/login`, reviewed donor-list uploads
(50 MB aggregate), immediate member invitations, paced admin campaigns, delivery
and response tracking, and graceful registration deferral during confirmed SMS
outages. Drop SMS uses the single Messavo route; the connected relay is fixed to
SIM 2. Public donor and admin identities remain separate. Hosted isolated type
checking, 190 unit tests, experience/outage/admin/invitation integration and the
production bundle passed. Real recipient campaign acceptance remains a separate
check; no bulk SMS was sent during validation.

The native Android app is optional; the website never asks visitors to install
it. For existing app users, a signed APK in `data/releases/drop-android.apk` is
still served at `/downloads/drop-android.apk`, and public config still reports it
(or `ANDROID_APP_URL`), but the website does not link to or promote it.

Account sign-in uses a phone number and password. Registration verifies the
phone through Messavo SMS; forgotten-password recovery verifies a separate,
purpose-bound code and revokes existing sessions. The web and Android clients
share this policy. The website uses a white canvas, outlined controls and
existing doodle illustrations across its shared layouts.

Invitation links use `/c/<base36>`: the nine decimal digits after `+8801` are
encoded in base36. This is a reversible identifier, not ownership proof. The
invitation shows the listed phone with masked name/address; a matching claim
verification unlocks full details. Existing opaque invitation URLs remain valid.
Claiming, verified removal, a number change and unrelated new registration have
separate choices. Existing accounts still require password sign-in.

Home counts describe eligible directory records, rather than claiming that every
record is a verified or currently available donor. Donor recommendations and
search order use location/travel preferences and explicit availability; health
notes stay private. Support requests require a valid phone number.

Verification alone never excludes a donor from directory totals, location counts
or default search. The optional verified-only search filter remains available.
Blood requests include Dengue as a reason without assuming a blood component.

The public `/delete-account` page explains in-app deletion and accepts privacy
requests when a member cannot sign in. Deletion clears private profile fields,
push registrations, notification inbox entries and authored request comments,
and removes the donor profile and authored community posts. Community publishing
requires explicit Terms and conduct acceptance; members can report content and
block an author.

The operations workspace at `/admin` includes account and donor-profile editing,
suspension, reversible administrative deletion, request/post/comment moderation,
member and visitor activity history, and ranked Messavo providers. Privileged
changes require a reason. Audit history stays immutable; eligible changes can be
undone only while their saved state still matches. SMS messages already sent and
revoked sign-in sessions cannot be recalled.

Set a stable, private `SETTINGS_ENCRYPTION_KEY` of at least 32 random characters
before adding Messavo API credentials in operations. Credentials are encrypted
in persistent storage and omitted from admin responses and audit history. Lower
priority numbers are attempted first; fallback follows definitive provider
rejections and preserves the actual sending provider for receipts/cancellation.

During a confirmed SMS-service or sending-phone outage, the affected browser or
Android installation can receive 24 hours of blood-help access. It can publish
requests and contact matching donors using the existing consent and call-feedback
flow. This does not create an account or verify a phone. Password recovery, OTP
login, phone changes and listing claims retain their normal verification.

Access is stored against the existing private device credential. Repeated polling
does not extend it; renewal requires a new confirmed outage. Existing requests and
contact history retain their normal ownership/deadlines after the pass expires.
Later sign-in adopts this activity while preserving its unverified feedback status.

View your app in AI Studio: https://ai.studio/apps/a785fd25-9203-4a0a-badf-b124c492f4ee

## Documentation

- Architecture: [ARCHITECTURE.md](./docs/ARCHITECTURE.md)
- Deployment: [Windows](./docs/Deploy-windows.md) · [Ubuntu](./docs/Deploy-ubuntu.md)
- Agent instructions: [AGENTS.md](./AGENTS.md)
- Plan / backlog: [PLAN.md](./docs/PLAN.md)

## Client separation

Drop has separate browser and native Android clients backed by one server-side
contract. Browser clients continue to use `/api/*`; native clients use the
equivalent versioned `/api/v1/*` contract. Both prefixes reach the same
server-side validation, permissions, privacy gates, and datastore. The Android
client is fully native and contains no embedded website renderer. The backend
and browser frontend remain one production monorepo and one same-origin
deployment; they can be extracted later without changing the native contract.

Shared location discovery is available at `/api/v1/meta/districts`,
`/api/v1/meta/upazilas?district=...`, and
`/api/v1/meta/facilities?district=...`. Browser and native clients should use
these endpoints instead of reading frontend asset files directly.
Donor search adds `blood_group` to district/upazila metadata calls to display
searchable counts for that exact group. District responses retain their name list
and add `donor_counts`; upazila rows use filtered `donor_count` values. Unavailable
counts remain unlabeled rather than falling back to all-group totals.
- Changelogs: [changelog/](./changelog/)

## Run With Docker

**Prerequisites:** Docker

1. Copy `.env.example` to `.env` and adjust values if needed.
2. Build and run the production-style container:
   `docker compose up --build`

The frontend is built from source inside Docker during the image build. Local
`node_modules/` and `dist/` are not required.

For live development:

`docker compose --profile development up --build app-dev`

The default app runs on `http://localhost:3000`; the dev profile runs on
`http://localhost:3001` unless you override `PORT` or `DEV_PORT`.

Refresh the district facility files from the public DGHS registry with:

`docker compose --profile development run --rm app-dev npm run generate-collection-facilities`

## Runtime Configuration

- `PORT` controls the Docker production host port.
- `DEV_PORT` controls the Docker development host port.
- `APP_URL` is the canonical public origin, currently `https://findadrop.org`.
  Future domain changes require configuration only.
- `CORS_ORIGIN` can list allowed cross-origin browser origins; same-origin
  production requests do not need it.
- `METRICS_TOKEN` must contain at least 32 random characters in production.
  Monitoring reads `/metrics` with that bearer token; public network counts
  remain available from `/api/stats`.
- `LANCEDB_PATH` is set inside Docker Compose to `/data/lancedb`, bind-mounted
  from `./data/lancedb` (production) or `./data/lancedb-dev` (development) on
  the host. The datastore is a plain directory you can back up or copy; it is
  git-ignored because it holds personal data.
- `COMMUNITY_MEDIA_PATH` is `/data/media/community` in both Compose services,
  bind-mounted from separate production and development host directories.
  Story uploads are normalized to metadata-free, bounded WebP files there.
- Registration requires a verified Bangladesh mobile and fails closed when no
  delivery provider is configured. Set `SMS_PROVIDER=messavo`, configure
  `SMS_API_BASE_URL`, and supply a private server-side `SMS_API_TOKEN` with
  `messages:send`, `messages:read`, and `messages:cancel` permissions. The
  canonical API base URL is `https://messavo.cloud`.
  Drop assigns every challenge a stable idempotency key, records the Messavo
  job ID, polls a safe delivery status without spending the authentication-
  attempt budget, stops polling after mobile-network handoff, and cancels unsent
  replaced or expired jobs. The former `woven` provider name is accepted as a
  compatibility alias; public responses consistently say `messavo`.
- Donation follow-ups use the same single Messavo connection as invitations and
  OTP, plus a separate 32+ character `FOLLOW_UP_LINK_SECRET`. Legacy follow-up
  provider credentials do not select another sender. A requester records the donor's SMS consent after
  the call; without consent the same follow-up remains in-app. Reminder links
  carry the private token only in the URL fragment and message text contains no
  patient, blood-group, hospital, or request details.
- The production origin publishes Android App Link ownership at
  `/.well-known/assetlinks.json` for the signed
  `com.mehebub.drop_network` release.
- A superadmin can turn on the persisted **OTP bypass test mode** outside
  production from
  **Operations → System**. While active, every phone-protected activity skips
  code delivery and verification, the whole site shows a warning banner, and
  enabling or disabling the mode requires a reason and creates an audit event.
  Production automatically disables a persisted bypass and refuses attempts to
  enable it. `/ready` also stays unavailable until SMS and metrics protection
  are configured.
- Home uses illustrated blood drops that open donor search immediately on tap,
  action shortcuts, and the two most recently published active requests. No group
  is preselected and no extra Find button is needed. The visible wordmark is
  `drop.` with a red full stop. Male patients
  cannot select pregnancy/childbirth; facility is entered only in search and
  remains optional through publication.
- Donor search starts on `/` with blood group only, then continues on
  `/directory` with district, upazila, optional collection facility, and requester role.
  The selected blood group and saved draft carry across that route handoff, so
  the interface shows each question once without restarting the flow.
  Phone-verified, opted-in donors are ranked first and explicitly labelled before
  attributed public listings. Requesters can sort by recommendation, recent
  confirmation, location fit, donation total, contact reliability, or name,
  and can limit results to the exact group or phone-verified profiles. Donors
  tied on every active priority field are shuffled using an opaque stable
  `order_seed`, avoiding repeated or missing results across pages; explicit
  name sorting remains alphabetical. Flat result rows show the masked phone
  directly beneath the donor's name while full contact remains behind the
  recorded request-and-reveal flow. Rows also explain area, facility, or
  current-time preference matches without exposing
  a donor's stored schedule. The browser interface uses open, ruled sections,
  restrained doodle artwork, and whitespace instead of card-based page layouts.
  Every result stays masked until the protected
  request and one-at-a-time reveal workflow opens a contact. Opening a contact
  displays a non-dismissible call-outcome dialog over the current page; the
  rest of Drop remains unavailable across navigation and reloads until that
  outcome is saved. Requesters can refine the same answers without leaving the
  result page. Results are paged in groups of 24. Each account and IP may use
  at most three districts, three blood groups, and nine unique searches per
  Dhaka day; paging an unchanged search does not consume another unique search,
  while the standard API rate limit still applies.
- Public and member pages use consistent desktop layouts; task routes omit the
  promotional footer. Mobile browser product routes show the Android download
  cover. Privacy, support, safety, terms and listing removal remain accessible
  without a pending-call dialog. The Android app uses native Flutter workflows
  and the shared backend security gates, without WebViews.
- Registered donors can self-report an exact last-donation date, an approximate
  number of days, months, or years ago, or that they have never donated, plus a
  lifetime donation count. Search cards show that bounded summary when present;
  detailed records and collection-organization names remain private.
- The redesigned member profile groups identity, activity, and preferences in
  one responsive workspace. Donors can keep an optional private note about a
  medical condition or current sickness; it is excluded from donor search and
  never treated as medical clearance.
- Donors can optionally add 10 preferred areas, 8 DGHS-registered collection
  facilities, home/preferred/district-wide travel willingness, and 3 recurring
  Asia/Dhaka contact or donation windows. A bounded coordination note stays in
  the account record only. These settings prioritize scoped search results and
  create concise match reasons; raw preferences, windows, and the private note
  are never included in public result cards or donor partition copies.
- Guided registration verifies the private account phone, then collects private
  DOB/location and optional donor enrollment (initially selected). Donors make an
  explicit availability choice; saving a profile never implies medical eligibility.
- A guest can publish patient/transfusion details and an explicitly consented
  patient-side contact before signing in. Account phone is never substituted.
  Dates are today through 15 days ahead in Bangladesh time. Guest posts expire
  at the end of that date; owned posts remain live for 30 more days unless closed.
  Guests can publish three requests and copy three distinct donor numbers per
  request before guided account continuation. Unclaimed activity is deleted
  after 15 inactive days. Timing supports urgent, today, next seven days or
  a specific date; the optional facility is collected once in search.
  The searchable facility picker loads only the selected district from a
  33,799-entry DGHS registry snapshot. Duplicate registry codes with the same
  canonical facility name and locality are consolidated for display while all
  source codes remain valid aliases and different branches stay separate. The snapshot excludes the two
  `Administration` functions plus `Administrative` and `Knowledge Management
  (Medical Library)`, while manual entry remains available. Registry inclusion
  is not proof that transfusion is currently available; requesters must confirm
  collection, screening, and transfusion arrangements directly.
- Active request pages publish the chosen patient-side contact so donors can
  call immediately, while donor search numbers remain masked and purpose-bound.
  Donors can accept, decline, and report arrival or donation. Every agreed donor receives one persisted follow-up timeline.
  Donor and requester report independently; matching donation answers confirm
  the record, conflicts become disputed, and requester-only answers never
  change another person's profile. The request owner sees masked contacted
  donors and next actions on the request page.
- Set `ADMIN_PHONE` to a verified member's normalized Bangladesh phone to
  bootstrap the first superadmin. `/admin` is a capability-aware workspace for
  member status and staff roles, request/report/support/partner/claim queues,
  audit history, safe system context, and session revocation. Hierarchy-sensitive
  actions require a reason and are audited.
- Members can recover passwords by verified SMS, inspect and revoke signed-in
  devices, download a server-side data export, and anonymize their account.
- Public requests use profile-aware server-side filters and 20-request pages
  with URL-based filter state. Sparse exact results are followed by a quieter,
  proximity-ranked emergency section. `/health` and `/ready` verify the critical static files plus the
  hashed JavaScript/CSS referenced by the production shell, while
  bearer-protected Prometheus-format `/metrics` supports monitoring.
- The desktop interface uses a warm neutral canvas, white surfaces, restrained
  rose actions, clear typography and consistent spacing. Shared cards, controls,
  focus states and reduced-motion support connect search, requests, accounts,
  community, information and administration. The native app uses the same visual
  direction with mobile navigation, accessible fields and scrollable layouts.
- Verified hospitals, blood banks, and NGOs can be reviewed by operators,
  listed in the public partner directory, and publish donation campaigns.
- `/community` publishes member donation stories and Markdown-formatted health
  suggestions. A story may carry one processed image; health suggestions are
  text-only. Every published post has a stable URL, safe Markdown rendering,
  article metadata, social share actions, and sitemap entry, while drafts and
  hidden posts are not indexed. Donation history uses a preserved pre-history
  baseline plus the number of detailed private records; an owner can prepare a
  reviewable story draft from one record without copying its private note,
  linked request, patient details, or contacts.

The datastore starts empty in every environment; no demo data is generated.

## Imported Donor Records

Donor listings published openly by other Bangladesh organisations can be
imported as claimable stubs. Scraping and importing are two separate scripts,
both run through Docker Compose:

```
docker compose --profile development run --rm app-dev npm run scrape -- --source=all
docker compose --profile development run --rm app-dev npm run import-donors -- --in=data/scraped
```

`npm run scrape` writes NDJSON per source into `data/scraped/` (ignored by git);
`npm run import-donors` normalizes and loads it. Add `--dry-run` to see the
counts without writing, `--source=<id>` to run one listing, and `--limit=<n>` to
cap a run.

A valid Bangladesh mobile number is mandatory for an imported listing. Records
without one are rejected by the importer, and any stored before that rule are
deleted the first time the directory table is opened.

Imported people never registered here, so Drop provides no browsable donor
directory. Their masked records can appear only inside a blood-group, district,
and upazila search. The only way a listing's number is served in full is the
one-at-a-time reveal behind a published blood request in that person's own
upazila, which is recorded and refuses to open another number until the last
call is reported. Each record has a collision-checked 12-character owner link
at `/c/:slug`; older `/directory/imported/:id` and `/directory/:id` links
redirect to it. The owner can change the phone before requesting a purpose-
bound Messavo code, then must confirm name, blood group, district, upazila,
availability, and consent with no preselected defaults. A matching phone claims
the stub. A different unique phone can create a password-protected account and
profile after the claimant sets at least an eight-character password, leaving
the original listing unclaimed. A verified claim for an existing account never
creates a session; the member signs in with the account password afterward.
Search results show the imported-listing claim option only to guests; signed-in
members use their existing donor profile instead.
When a signed-in member's verified, available profile matches the searched
blood group and upazila, it appears first with a “Your profile” label. Its
action opens profile management instead of revealing or calling the member's
own phone number.

Anyone can use `/contribute` to create a private donor suggestion. It remains
unsearchable, sends no unsolicited SMS, and expires after 30 days unless the
phone owner opens the returned claim link, verifies, and consents. Intake uses
honeypot, IP, browser-fingerprint, and phone duplicate controls with neutral
responses. Import dry runs report preserved ownership state; real imports keep
claim links, claims, withdrawals, and contribution state by stable public ID.

Anyone listed can take their own number off at `/directory/remove` **without
creating an account** — the alternative would be signing up in order to leave.
The number is verified by SMS so only its owner can remove it, and the request
step answers identically whether or not the number is listed, so the page cannot
be used to test which numbers are in the directory. A withdrawn row is kept
rather than deleted: re-importing the same source carries the withdrawal
forward, so the removal is not undone by the next scrape. See
[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for the claim rules and how to
add a source.

After every recorded phone reveal, the requester reports whether the donor will
donate, asked for a later call, did not answer, was unreachable, had the wrong
number, declined with an optional structured reason, or was not called. Search cards show
non-accusatory counts from distinct verified requesters beginning with the first
report; notes and identities remain private. Three distinct wrong-number or
unreachable reports in 90 days temporarily suppress that donor from search.
Registered donors manage these warnings at `/profile/contact-reports`: phone
reverification and relevant profile corrections make older evidence stale,
while disputes enter the protected staff review queue. Evidence remains append-
only and staff suspension/restoration actions are audited.

## Validation

- Type check: `docker compose --profile development run --rm app-dev npm run lint`
- Unit tests: `docker compose --profile development run --rm app-dev npm test`
- Bundle: `docker compose --profile development run --rm app-dev npm run build`

Android push is optional and remains disabled until a private Firebase sender file is
configured. See `docs/ARCHITECTURE.md` for setup; `data/push` must remain private.
This version also improves donor controls, home loading, threaded comments and notification actions.
