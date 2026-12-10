# Drop Network Architecture

Current application version: `0.0.181`

### Docker build context (0.0.181)

`.dockerignore` excludes every `.env*` file. The `dev` and `build` stages run
`COPY . .`, so any env file left in the app root (such as a server-side
`.env.pre-*` backup) would otherwise sit in their image layers. Nothing reads env
files at build time; Compose passes runtime settings from the host `.env`.

### Site-wide design pass (0.0.180)

The homepage adds a three-step "How drop. works" section (`.home-steps` in
`home.css`) between the hero and recent requests, and its blood groups use the
shared `BLOOD_GROUPS` order. Shared fixes live at the end of `site-shell.css`:
cards (`.surface`, community rows, profile/admin panels) get a visible border on
the web shell only (`.site-shell-tabbed`), secondary buttons regain the outline
`website.css` strips, the donor-search start screen is a centered 760px column
(`.directory-workspace-start`), heading asides are capped at 380px, and info pages
keep a 72ch line length with swipeable contents chips below 960px. The footer no
longer repeats "Join as a donor"; Administration stays in the footer only. Donor
result actions are single-line ("Copy number") with padded rows.

### Leaner donor search (0.0.178–0.0.179)

The donor-search wizard shows one question per step with no helper sentence.
After step 1 a `.search-group-chip` ("B+ · Change") replaces the old eyebrow and
link. Since 0.0.179 there is no step tracker (screen readers hear "Step N of 4" in
each question) and the card is capped at 760px. `RequesterRolePicker` options are
one line each with distinct icons. The page heading is just "Find blood donors"
and the privacy note is one line. The district picker sheet closes from an X in
its title row (no bottom button) and grows to the full height on screens under
561px tall, so more districts show above the keyboard.

### On-screen keyboard (0.0.177)

`index.html` sets `interactive-widget=resizes-content`, so Android browsers shrink
the page above the keyboard. `src/lib/useKeyboardViewport.ts` (used by `Layout`
outside the embedded app) keeps `--visual-viewport-height` current and, on phones,
scrolls a focused suggestion field (`input[role=combobox]`, or a long `Select`
trigger) to the top of the visible area. While such a field is focused and
expanded, `site-shell.css` tucks the header and slides sticky form actions away,
and the facility and reason lists cap their height to the visible area. The
`Select` popup positions against `visualViewport`.

### Node runtime (0.0.176)

The `Dockerfile` build and production stages use `node:22.23.4-bookworm-slim`,
matching the security update production has run since 2026-10-23.

### Simplified homepage hero (0.0.175)

The hero is the mascot, a two-line headline, one supporting line, and the search
card (blood group, district, Find donors, one privacy note). The eyebrow, trust
badges and search-card kicker/description were removed, and their dead legacy
rules (`.home-confidence`, `.home-intro-links`, `.home-actions`,
`.home-directory-count`, `.home-search-copy`, `.home-search-kicker`) were deleted
from `website.css`. `home.css` holds the hero in one block: the mascot sits beside
the headline above 1199px and above it below that; the hero stacks below 800px.

### Mobile look and motion (0.0.174)

Motion lives in CSS. `site-shell.css` owns shell and shared page motion,
`home.css` the homepage. The tab bar floats above the safe area; a
`.site-tab-indicator` slides to the active tab using `--tab-index`, which
`Layout.tsx` derives from the path (`/request/:id` counts as Requests; profile and
auth routes count as the account tab). `Layout` also tucks the header
(`.site-header-tucked`) on downward scroll past 140px below 981px. The drawer and
desktop More menu use `@starting-style`. Cards reveal through
`animation-timeline: view()` inside `@supports`. Wizard steps (`.search-stage-fields > *`,
`.guided-form-page`) slide in when shown. Entry animations use `backwards` fill and
the route wrapper animates opacity only, so fixed sheets keep the viewport as their
containing block. Every animation has a `prefers-reduced-motion: reduce` override.

### Web-first mobile website (0.0.173)

The website is the primary experience on phones, tablets and desktops.
`MobileAppCover` and its user-agent gate were removed, so every route renders the
full site in mobile browsers, and `CallOutcomeGate` now runs on every device.
`/delete-account` no longer shows Android-only instructions. The APK route and
`android_download_url` public config stay for existing native clients, but the
website no longer links to them; earlier sections that mention the app cover
describe past releases.

`Layout.tsx` renders a `site-tabbar` (Home, Donors, Requests, Community,
Sign in/Account with an unread dot) below 981px, except inside the embedded
Android shell. `site-shell.css` reserves its height plus the bottom safe area,
lifts sticky `.search-step-navigation` / `.profile-editor-actions` above it, and
slides it away while a text field has focus (`:has(...:focus)`). The header gains
a scrolled shadow and a compact Join action below 701px; `Footer.tsx` uses
`<details>` groups below 701px. `home.css` compacts the hero below 561px so all
eight blood groups show on the first phone screen, and `LandingPage` scrolls the
district field into view after a group is chosen. `index.html` adds
`viewport-fit=cover` and a white theme color; `sw.js` uses cache `drop-shell-v4`.

### Play reviewer sign-in (0.0.171)

`server/phone.ts` keeps ordinary Bangladesh phone normalization strict and offers
one fixed non-routable identifier only to password sign-in and its start endpoint.
The account must be provisioned privately with a bcrypt password and ordinary
member permissions. OTP, registration and recovery retain strict validation;
SMS providers and public donor search/partition writes reject the identifier.
The Android client must use its corresponding sign-in-only validation support.

### Website presentation (0.0.170)

`Layout.tsx` shares a horizontal desktop header and keyboard-operable narrow-screen
navigation across existing website routes. Secondary navigation and help/legal
links remain in the More menu and footer. `LandingPage.tsx` selects a blood group
and district, preserves unrelated request-draft answers, clears incompatible
location fields when the district changes, and continues at the upazila question.
`src/styles/site-shell.css` and `src/styles/home.css` follow `website.css` in the
components layer. The native Android UI and mobile app-cover routing are preserved.

### Administration and donor invitations (0.0.169)

Dedicated `common_admin_accounts` and `common_admin_sessions` hold administrator
password hashes and hashed session tokens. Admin sign-in uses a separate cookie
and `/admin/login`; member sessions cannot authorize administration APIs. The
MODERATOR, ADMIN and SUPERADMIN capabilities still determine available actions.

`common_profile_invitations`, `common_invitation_campaigns` and
`common_contribution_batches` persist invitation attempts, campaign schedules and
manual review. Member-created single profiles stay private pending owner proof.
Reviewed donor lists can be published by an authorized administrator. Paste and
attachments share a 50 MB budget; attachments live below the existing private
media volume and require authenticated owner/administrator download access.

Campaigns select a stable random set of never-invited eligible records. Immediate
dispatch is capped at 20, with adjustable ramped dispatch for larger batches.
Provider delivery and profile responses are tracked separately; a sent message
is never treated as delivered without a receipt. Resends retain attempt history.
All SMS purposes use one Messavo route, whose connected device is fixed to SIM 2.
The admin connection list returns safe routing-source metadata, including the
environment connection when no managed connection is enabled. Creating or enabling
a second managed connection is rejected before any configuration is changed.

Confirmed registration SMS outages return a pending result instead of an error.
Existing device-bound temporary blood-help access permits requests and protected
donor contact; it never verifies a phone or creates an account session. Password
resets and imported-profile ownership still require their own proof.

### Website palette (0.0.168, deployed)

Shared theme tokens in `src/index.css` define white/neutral surfaces, cherry red
actions and blush, mint, sky and lilac accents. Website treatments consume those
tokens without changing layout, routes or behavior. Large cream/yellow decorative
surfaces are replaced; semantic warning colors remain. Field boundaries meet
3:1 against their fill; checked text/action color pairs exceed 4.5:1. Local visual
checks used captured public homepage/sign-in markup with the candidate CSS, not
a rebuilt React app. Subsequent hosted type checking, 181 tests, isolated
account/request integration, production build and live palette/count checks passed.

### Public domain connection (0.0.167 source metadata)

On 19 October 2026, `findadrop.org` and `www.findadrop.org` were attached to the
existing Drop site, datastore and loopback service. DNS is hosted in Cloudflare
with direct records; Let's Encrypt covers both addresses and the legacy system
host. The apex is canonical and www redirects preserve paths and queries.
`APP_URL=https://findadrop.org`; CORS allows the apex and legacy system origin.
Only the Drop rootless service was recreated to apply configuration. Live code
remains clean `0.0.164`; the 0.0.165–0.0.167 source changes remain unpublished.
Android 1.0.44 uses the apex and retains legacy-host App Links. Public APK and
Play publication remain on hold.

### Selected-group location counts (0.0.166)

Donor-search clients pass `blood_group` to district/upazila metadata endpoints.
Counts combine eligible registered donors and searchable unclaimed directory
listings for that exact group, using one projected imported-table read. District
names remain backward compatible with an added `donor_counts` map; upazila rows
carry filtered `donor_count` values. Missing datastore counts are omitted/null so
clients never substitute all-group or partial totals. No-group metadata behavior
is unchanged. Verification alone does not exclude a registered or imported donor
from default search or public counts; privacy, opt-in, eligibility and contact
suspension rules still apply. Legacy radius search and available-donor totals use
the same registered-donor status boundary. Explicit verified-only search remains
available. The shared request-reason list includes `DENGUE` with no inferred blood
component. Search panels use white surfaces and visible input outlines.
This candidate remains unreleased.

### Invitation and donor experience candidate (0.0.165)

This source candidate remains unpublished. The domain connection above uses the
existing production code. Private acceptance uses a separate rootless Compose
project, disposable fixtures and a local fake SMS provider; it mounts no
production datastore or provider credentials.

Canonical invitation links encode the nine digits after a normalized `+8801`
prefix in base36. Decoding restores leading zeroes to nine digits. Existing
opaque claim identifiers remain supported without a directory-wide rewrite.
The reversible link is an identifier and never an authorization token. Initial
claim responses contain the phone and masked name/address; purpose-bound proof
for the listed phone unlocks the full profile for review. Existing accounts
require their own password-authenticated session before account mutation.

The mobile browser admits invitations and their related enrollment/authentication
continuations while ordinary product routes retain the Android download cover.
The shared canvas is white; deliberate pastel illustration accents remain.
Homepage totals describe eligible directory records. Donor preferences and
explicit availability/readiness govern helpful request recommendations and
donor search ranking; private health notes are excluded from public projections.
Support ticket validation requires a valid phone on both clients and server.
Isolated rootless typecheck, 48 focused server tests, experience and moderation
integration, and the production frontend bundle passed. Browser checks covered
proof-gated details, existing-account claim completion, mobile claim/removal
access, donor preferences, relevant home requests, comment replies, community
images and missing-phone rejection. Android focused checks and a private debug
build passed; no production deployment or signed release was made.

### Password authentication and launch privacy (0.0.163)

Account login uses phone and password. `REGISTER` challenges verify a new
registration or the same phone on an authenticated, unverified legacy account;
the latter consumes its proof at `POST /auth/verify-phone`. `RESET_PASSWORD`
challenges reset a password and revoke all sessions. `SIGN_IN` challenges are
rejected, and the retired OTP session endpoint returns 410. The compatibility
`POST /auth/start` always returns `PASSWORD` without disclosing account existence.

The public `/delete-account` page remains reachable through the mobile app
cover and provides both a settings route and a privacy-ticket path. Account
deletion removes private birth date, account location and phone verification
fields, authored comment text, push-device/delivery rows and notification inbox
entries in addition to the existing donor, patient/contact and community cleanup.
Retained coordination and audit history is described in the Privacy Policy.

Community publication requires both publication consent and explicit Terms and
conduct acceptance. Public post projections include an opaque author ID for
blocking; authenticated feeds, post detail and request comments respect bilateral
blocks. Authenticated community responses are private and not cacheable.

Theme tokens remain in `src/index.css`; the shared website stylesheet applies
the warm palette, rounded Nunito type and open illustrated scenes. Each home
blood drop navigates directly to donor search with its group; there is no
persistent selected state or extra Find button. The wordmark is `drop.` with a
red full stop. Android remains native and mobile product routes keep their app
download cover.

### Desktop website redesign (0.0.162)

`Layout` provides persistent desktop navigation and a compact top bar across
public, member and administration routes. A collapsible navigation supports
narrow desktop windows; mobile product routes still use `MobileAppCover`.
The native client continues to use the same API independently.

`src/index.css` defines theme tokens and imports workflow component styles and
the single desktop presentation stylesheet in the CSS components layer. The
older home, doodle and card-free theme overrides have been removed. Tailwind
utilities now have predictable precedence over shared component defaults.

Donor search retains the existing draft, URL parameters, privacy and validation
flow, with visible step progress and contained form actions. Shared selects
use the browser popover top layer with viewport-aware positioning, preserving
their native form proxy, labels and keyboard behavior without being clipped by
scroll containers or obscured by later controls.

Guided forms preserve related fieldsets as a single question group, start new
sections on a fresh step, and retain stable element keys and mounted values.

### Desktop homepage correction (0.0.161)

The homepage uses the shared Drop header, a size-limited two-line heading and
top-aligned donor-search panel. The trailing legacy homepage rules were removed
because they overrode the desktop width, header height and control sizes. Donor
search URLs, guest ownership, administration and the mobile app cover are unchanged.

### Desktop website, native mobile and operations (0.0.160)

- The existing Express API remains the functional browser/native backend.
  `MobileAppCover` gates mobile browser product routes while desktop website
  routes remain available. Privacy, terms, safety, support and listing removal
  are device-independent. Native API clients are unaffected.
- `GET /downloads/drop-android.apk` serves the signed artifact configured by
  `ANDROID_APK_PATH`. Compose mounts `data/releases` read-only. Public config
  exposes a download only when an artifact exists or a real HTTPS
  `ANDROID_APP_URL` is configured; APK binaries remain outside Git.
- `/admin?section=...` keeps operations navigation in the URL. Accounts and
  donor profiles can be edited, suspended, deactivated and restored under the
  existing staff hierarchy. Requests, posts and comments support administrative
  editing, removal and restoration. Revoked sessions remain revoked on restore.
- Audit projections include readable summaries/categories and member/visitor,
  target, time and activity filters. Core authentication and SMS outcomes never
  record codes, passwords, tokens or message bodies. Saved before/after state
  supports permitted undo with conflict detection; audit records remain append-only.
- `common_sms_providers` stores ranked, enabled Messavo endpoints and encrypted
  credentials. `SETTINGS_ENCRYPTION_KEY` protects them with authenticated
  encryption; it must remain stable with private datastore backups. Provider
  projections never contain credentials. SMS configuration requires an admin
  or superadmin capability.
  Fallback proceeds only after definitive rejection, with provider-bound receipt
  and cancellation handling. Environment-configured transport remains the
  compatibility fallback when no managed provider is active.

## Overview

Drop Network is a single Node.js application for urgent blood donation matching. It combines:

- A React 19 single-page frontend in `src/`.
- An Express API in `server/server.ts`.
- A LanceDB data store mounted at `/data/lancedb` inside Docker, bind-mounted
  from `./data/` on the host so the datastore is a directory you can back up,
  copy, or inspect directly.
- A separate `/data/media/community` bind mount for processed donation-story
  images; development and production use different host directories.
- Vite middleware in development and static `dist/` serving in production.
- Docker targets for development, build, and production runtime.

The app is currently self-contained. There is no external auth provider or
hosted database integration. `server/sms.ts` can call Messavo's scoped
automation API or a provider-neutral HTTP SMS gateway. Missing or incomplete
delivery configuration fails closed in every environment, and codes are never
written to application logs.

The product has separate browser and native Flutter clients over one backend.
The established `/api/*` routes remain available and the fully native Android
client uses the equivalent versioned `/api/v1/*` entry point. The versioned
prefix is resolved before rate limiting and route handling, so both paths share
the same validation, authorization, privacy, and data behavior. The backend and
browser frontend remain a same-origin monorepo deployment; physical frontend
extraction is an optional later scaling step rather than a client-parity gate.

## Runtime Flow

1. The server starts from `server/server.ts`.
2. `initDbData()` loads complete account-backed tables without a fixed row
   ceiling, indexes sessions by opaque token, and migrates legacy operational
   roles to the staff hierarchy. High-growth call reports and audit events are
   queried only when their protected interfaces request them.
3. The first imported-directory access ensures the filterable columns exist
   (`public_id`, `claim_slug`, `publication_state`, `upazila`, `row_version`), deletes any imported row without a
   phone number, and non-destructively backfills the remaining legacy rows in
   batches, preserving row identity and claim state. On a store that predates
   these columns this rewrites every row; progress is logged, `/ready` reports
   503 until it finishes, and an interrupted run resumes where it stopped rather
   than starting over. Each pass re-scans for rows still on an older
   `row_version`, so the batch size sets how many full scans a migration costs -
   it is 10,000, which is why a 129k-row store takes about a dozen passes rather
   than a hundred and thirty. A column whose correct value for every existing
   row is a constant, like `listing_state`, is filled by the column default and
   needs no pass at all.
4. Request lifecycle v2 migration runs once per stored request without reviving
   closed or already expired rows. Open legacy guest rows retain their date-based
   public lifetime, but old fingerprints never become management credentials.
   Expired guest posts are removed from active
   storage; owned posts become `EXPIRED` private history. Reads and mutations
   independently enforce expiry; a minute-level maintenance pass removes stale rows.
5. No data is seeded; the datastore starts empty and is populated only by real
   user activity.
6. In development, Express mounts Vite middleware for the React app.
7. In production, Express serves the built frontend from `dist/`.
8. Published community article requests receive server-injected canonical,
   social, and `BlogPosting` metadata before the React app hydrates.
9. The frontend talks to the backend through relative `/api` routes.

## Frontend

### Guest-first ownership and deadlines

#### SMS-outage blood-help access (0.0.159)

`common_guest_devices` now retains an opaque guest actor ID and optional
`blood_help` grant (challenge, issued-at, expiry). OTP documents privately bind
their initiating guest-token hash and confirmed outage evidence. Old documents
without these fields remain ordinary guests. These JSON additions need no table
schema migration; guest and OTP writes use merge/upsert rather than delete/add.

`GET /guest/session` returns `blood_help_access` with `active`, `expires_at`, and
`has_activity`. OTP request/error/status payloads optionally return
`blood_help_eligible`; they never issue a verification token for an outage.
`POST /guest/emergency-access` redeems the device-bound challenge within ten
minutes of its first outage evidence. Redemption is serialized and persisted,
idempotent for that challenge, and never extends an existing active pass. A new
failure is required to renew expired access. All routes also accept `/api/v1`.

The SMS adapter preserves provider error reasons. Transport failures, 5xx,
provider credential/configuration problems and explicit sender/SIM failures can
qualify. Recipient errors, generic failure/cancellation, rate limits, wrong codes,
and client connectivity cannot. Queued or sent status alone is not evidence.
Send requests have a 25-second bound, longer than Messavo's 15-second presence
probe; Android allows 45 seconds for the OTP request. Delivery polling reads
sender failure reasons without treating the code as verified.

The separate blood-help actor authorizes only owned-request posting and donor
coordination. No fabricated `User`, login session or verified phone is created.
Search matching, consent, global limits and one pending call across owned
requests still apply. Contact/feedback/follow-up routes use request ownership,
and request details expose server-calculated `reveal` and `contact_history`
permissions. Expired passes cannot reveal a new donor or bypass guest posting
limits; existing contacts and pending feedback remain available until the
request's normal deadline. New contacts require a verified account or live pass.

Invitations and follow-ups retain the private guest actor as requester. Real
sign-in adopts the owned requests and associated indexed call reports,
invitations and follow-ups. Explicit `actor_verified: false` is preserved even
after adoption and corrections, and is excluded from verified warning counts
and automatic donor suspension. Account recovery, phone changes, listing claims,
donor-side identity proof and staff capabilities remain separate.

Web and Android restore the server's pass state and offer “Continue finding
blood” without completing the account form. A recovery form retains its code
requirement and offers a separate path to donor search. Losing the device secret
loses this guest access; an account phone or challenge ID alone cannot restore it.

Focused provider/pass tests and `scripts/emergencyAccess.integration.ts` cover
the new boundaries. The integration script requires `DROP_ISOLATED_QA=1` in a
network-isolated Compose container, seeds only disposable records, and runs a
fake SMS provider on loopback. Local backend/browser validation remains pending
under the Docker Desktop policy; Android's 19 focused tests passed. This release
has not been deployed.

`POST /guest/session` issues a server-generated random device secret. Only its
SHA-256 hash is stored in `common_guest_devices` and the guest request grant.
The website uses an HttpOnly/Secure/SameSite cookie; Flutter stores the secret
securely and sends `X-Drop-Guest`. Fingerprints do not authorize requests.
Each guest grant expires at its request deadline independently of the credential.
`GET /guest/requests` and the request detail permitted-actions projection support
same-device management. All successful session-issuing login paths adopt all
unexpired matching guest requests and call history, then mark the identity claimed.
Devices may publish three requests total, including closed posts, and reveal
three distinct donors per request. Further access returns 428 ACCOUNT_REQUIRED
and clients continue guided account questions without losing their answers.
Unclaimed identities expire after 15 inactive days; passive pending-call polling
does not extend activity. Guest requests, related reports and comments are removed
from active storage. Request deadlines still apply independently.
Serialized request writes prevent adoption/expiry mutation races.

`needed_date` is a Bangladesh calendar date from today through day 15 inclusive.
`needed_by` is the next midnight; `expires_at` is that deadline for guests or
30 days later for account ownership. Legacy timing inputs are converted on the
server. Public responses are allowlisted and never contain account phone, DOB,
credential hashes or private ownership IDs. Explicit closure reasons remove
posts from the public feed without manufacturing donation confirmation.

`POST /auth/start` is retained for compatibility and returns only the generic
password next step. `/api` and `/api/v1` use the same handlers and privacy checks.

`Select`, `DateInput`, `StepFlow`, `GuidedForm` and `QuestionPages` provide custom
keyboard-accessible controls and one-to-three-field pages. Browser request and
short-lived account drafts preserve answers without saving OTPs or passwords.
Flutter has independent widgets and encrypted drafts, not an embedded website.
Its operations route is also native: capability-filtered records and explicit
three-input staff reviews call the existing `/api/v1/admin/*` endpoints. The
server retains hierarchy checks and audit logging; operations data is not cached
to device storage. The Android test APK contains a QA-only TalkBack focus probe
that preserves the real accessibility service and is absent from release builds.

Entry points:

- `src/main.tsx` mounts React into `#root`.
- `src/App.tsx` owns application auth state and wires the route tree.
- `src/pages/` contains route-level screens, including `DonorSearchPage` (the
  combined donor search and blood request flow) and `AdminPage` for role-aware
  operations.
- `CommunityPage`, `CommunityPostPage`, and `CommunityEditorPage` provide the
  public feed, public article, and authenticated publishing flow.
- `src/components/community/` renders semantic post cards and Markdown through
  `react-markdown` and GFM without raw HTML or Markdown-provided images.
- `src/components/search/` holds the guided criteria form, combined district
  and upazila step, searchable facility combobox, shared requester-role picker,
  donor result card, and `RequestGate`. The gate reuses completed draft answers,
  keeps the current search in an open editable context row, and presents role,
  patient identity, reason, blood requirement, public contact, date, and review
  in short steps before account verification. Even a patient requesting for
  themselves explicitly enters and approves the public contact; the account
  phone is never substituted. The patient-side number is not independently verified.
  Role-aware guidance identifies whose information belongs in every field, and
  review keeps the patient, private request owner, and public call contact separate.
  Choosing the relative role is sufficient; the flow does not ask for a more
  specific family relationship.
  Patient details use two short stages: explicit gender, age, and full name,
  followed by a broad public reason, the hospital-requested blood component,
  and a 1-10 bag dropdown. The reason offers a conservative component suggestion
  that the requester can change; broad indications default to Not sure so the
  hospital remains the clinical authority. Common components appear first,
  followed by specialist options and a doctor-specified fallback. The searchable
  reason list is shared with server validation, ranked by reported Bangladesh
  transfusion patterns, and keeps Other last with an optional bounded broad
  description; it does not collect a detailed diagnosis. Request stages use a
  compact mobile layout with side-by-side actions, while the reason menu overlays the form instead of
  pushing its actions below the viewport.
- `src/components/DonorPreferencesFields.tsx` manages bounded preferred areas,
  facilities, travel willingness, and recurring Asia/Dhaka windows. The
  facility picker uses the same generated DGHS snapshot as request search.
- `src/pages/profile/` contains the shared member-area layout plus account,
  donor, request, donation-history, security, and settings screens.
- `src/components/DonationExperienceFields.tsx` and `src/lib/donation.ts` share
  the exact/approximate/never-donated form model between registration and donor
  profile editing. The server remains authoritative for dates and validation.
- `src/components/CallOutcomeGate.tsx` is mounted once in the authenticated app
  shell. It checks for the account's oldest unanswered reveal on initial load,
  navigation, focus, visibility changes, and a bounded polling interval. While
  one exists, its portal renders a non-dismissible dialog and marks `#root`
  inert so pointer, keyboard, and assistive-technology interaction cannot reach
  the page behind it. The contact and required report form therefore follow the
  member across routes and reloads rather than living on a separate page.
- `src/components/` also contains shared layout, authentication shell,
  error-boundary, metadata, and status UI. `src/components/ui.tsx` supplies the
  reusable page heading, surface, status, notice, metric, and empty-state
  primitives used to keep public, member, and staff screens visually aligned.
  `ModalPortal.tsx` renders dialogs at the document root above the sticky site
  header, locks background scrolling, and centralizes Escape handling.
  `BloodBagDoodle.tsx` provides the reusable inline SVG line illustration used
  by the landing and authentication surfaces. Optimized transparent WebP
  doodles under `public/images/doodles/` support the landing sections and the
  shared footer without entering application or API data flow.
- The shared layout supplies the site header and institutional footer. Primary
  navigation is limited to Live requests, Community, and About; donor search,
  account, authentication, and staff tools remain contextual actions. The
  footer links product, company, legal, and safety routes.
- `src/lib/urgency.ts` and `src/lib/utils.ts` contain shared frontend
  utilities. `src/lib/collectionFacilities.ts` loads the selected district's
  generated DGHS facility file from `public/collection-facilities/`, merges
  duplicate registry rows by canonical name and locality, and retains every
  source code as an alias. Branches in different localities remain separate.
- `src/lib/api.ts` wraps all fetch calls to `/api`.
- `src/lib/searchDraft.ts` keeps the in-progress request in `localStorage`. The
  inline sign-in does not navigate, so this is not about surviving a route
  change: it is about the tab being killed while the requester is in their SMS
  app reading a code. Passwords and codes are never written to it.
- `src/lib/blood.ts`, `src/lib/locations.ts`, and `src/lib/upazilas.ts` are thin
  re-exports of `server/blood.ts`, `server/locations.ts`, and
  `server/upazilas.ts`. The data lives on the server side because the production
  image ships only `server/` and `dist/`, and the server has to validate against
  it; re-exporting means the API and the interface cannot disagree about blood
  compatibility or place names. `src/lib/blood.ts` still owns the frontend-only
  helpers: urgency derivation and the donor eligibility calculation.
- `server/requestReasons.ts` owns the bounded, searchable transfusion-indication
  taxonomy used by both request validation and the frontend picker. Male patients
  cannot select CHILDBIRTH; changing gender clears that saved selection.
  Collection facility is optional and reused from search without another field.
- `src/index.css` defines the responsive, card-free doodle system: a warm paper
  canvas, open sections separated by ruled lines and whitespace, lightweight
  decorative marks, editorial illustrations, a shared 92rem content rail,
  deep-red actions, semantic success/availability color, focus and
  reduced-motion behavior, admin workspace layout, shared controls, and
  Tailwind CSS usage. Dialogs and form controls retain bounded surfaces where
  their interaction state must remain unambiguous.

Routes:

- `/` uses a pink search card, B+ default selection, four shortcuts and two
  recent live requests, with Home/Requests/Donors/Profile mobile navigation.
  It is the task-first entry to donor search and asks only for the blood group.
  Submitting that choice opens `/directory` at the location question, with the
  selected group and saved draft preserved so the route change continues rather
  than restarts the flow. Requests and donor-profile actions remain compact
  secondary links.
- `/requests` uses a compact divided list of 20-request public pages. Blood
  group, district, urgency, and page filters remain persisted in the URL. A
  signed-in donor's blood group and district become defaults only when the URL
  has no explicit filter state. The shared filter button opens an accessible
  mobile bottom sheet or desktop dialog. When fewer than ten exact matches
  exist, a quieter “Other emergency blood” section fills the page with active
  requests ranked by shared blood group, district, urgency, then age.
- `/request/:id` shows one request, its collection facility and address, donor
  matches, patient/contact details, and comments. Owners can correct the
  collection location while a request is active.
- Member pages use a desktop side rail and an accessible mobile section sheet.
  The Android application renders its corresponding member journeys as native
  Flutter screens and authenticates through bearer sessions on `/api/v1`.
- `/login` logs in an existing user by phone and password. Legacy accounts
  without a password must first use the separate forgotten-password flow.
- `/register` verifies a Bangladesh mobile by OTP before creating an account.
- `/request/new` no longer exists and redirects to `/directory`. Posting a blood
  request is not a separate form any more: searching for donors is how a request
  is created (see below).
- `/directory` is the combined search and request flow. A home-page handoff starts
  at district and upazila for the selected blood group; a direct visit starts at
  blood group. Collection facility and requester role follow in the same guided
  sequence, with nothing pre-selected - a wrong default silently searches the wrong
  place. No stage label or progress indicator surrounds those questions. After
  a search, the page continues with a compact summary of the carried
  criteria and an in-place refine panel instead of repeating the initial hero.
  A shared URL without request context opens that panel automatically before a
  contact can be requested. Results show the masked phone directly beneath
  each donor's name; the full number still requires the recorded reveal flow. The imported-
  listing claim option is shown only to guests, because signed-in members
  already have a donor profile. An eligible signed-in member's own donor
  profile is identified with “Your profile” and “Phone verified” labels; its
  action opens profile management rather than revealing the member's own
  number. Asking for another donor's number opens the patient-details gate.
  Previously completed search, role,
  patient, and contact answers are summarized rather than requested again and
  remain editable. Separate patient identity, blood requirement, contact, and
  review stages carry explicit publication consent before inline requester verification.
  Existing accounts use a password, with separate password reset by SMS when
  needed. New verified phones continue through private DOB/location, optional
  donor enrollment and conditional donation/availability details, then password.
  Only the chosen call contact is published, while the request owner remains private.
  Copy number performs an explicit recorded reveal and copies the number.
  Guests receive three distinct numbers per request before guided authentication.
  Rank the selected upazila first; below 30 local matches, append other upazilas
  in the same district. Priority is availability (missing means available),
  registration, preferred facility, name, and optional profile completeness.
  Clinical deferrals remain enforced. The optional facility is collected once.
  Timing accepts ASAP, TODAY, THIS_WEEK (next seven days), or SPECIFIC_DATE.
  The keyboard-operable
  facility combobox preloads and searches only the selected district. The
  generated snapshot includes every DGHS registry function except the two
  `Administration` values, `Administrative`, and `Knowledge Management
  (Medical Library)`, consolidates duplicate codes for the same facility and
  locality, orders the selected upazila first, and retains manual
  entry when no suggestion matches. Registry inclusion is not proof of current
  service availability.
- Revealing a donor from `/directory` opens the global call-outcome dialog over
  the current page with copy and `tel:` controls. The page behind it is inert,
  the dialog cannot be dismissed, and navigation, reload, focus, or another
  open tab restores the same pending report until it is saved. The server also
  refuses another reveal while any live request owned by the account has an
  unanswered one. `/directory/call/:requestId/:donorRef` is now only a private
  compatibility route that redirects old links to `/directory`.
- `/profile/donor-requests` is the donor's side: open requests their blood group
  can answer in their upazila, with the requester's number masked until they
  respond that they can help.
- `/profile` redirects authenticated members to `/profile/donor`.
- `/profile/account` edits the member name and phone and shows joined and
  verification information.
- `/profile/donor` manages blood group, district, upazila, availability,
  eligibility, recent availability history, and a self-reported donation
  summary: exact date, approximate days/months/years ago, or never donated,
  together with a lifetime count. Self-declared age, weight, and an optional
  private medical-condition or current-sickness note deliberately do not affect
  eligibility. That health note is not published in donor search; the
  collection facility makes the final decision. Without an upazila a donor
  does not appear in upazila search, and the form says so.
- `/profile/requests` filters and updates requests owned by the member.
- `/profile/responses` presents invitations and the persisted two-party
  donation follow-up timeline. `/profile/invitations` remains a compatible
  alias.
- `/follow-up` opens fragment-token reminder links without sending the token to
  the server during initial navigation. A `DONATION_FOLLOW_UP` OTP proves that
  the recipient controls the donor phone but never creates an account session;
  registered donors then sign in with their password. Imported donors verify
  the listed number and continue through the claim/create-account flow.
- `/profile/contact-reports` is the donor's private remediation inbox. It shows
  aggregate categories without reporter identities or notes, supports current-
  phone Messavo reverification, links to corrective profile actions, and accepts
  private disputes for staff review.
- `/profile/history` adds, edits, and deletes validated donation records.
- `/profile/security` changes the password and manages signed-in devices.
- `/profile/settings` stores device-local preferences, downloads the complete
  server-side account export, and starts confirmed account anonymization.
- `/forgot-password` resets a password after registered-phone OTP verification.
- `/directory/imported` redirects to search; there is no browsable donor
  directory.
- `/c/:slug` is the short, masked, no-index owner claim flow. The owner may
  change the phone before OTP; a matching phone claims the imported stub while
  a different unique phone may create a separate password-protected account and
  donor profile and leave the stub unclaimed. Updating a profile attached to an
  existing account never establishes a session; the member signs in with the
  existing password afterward. `/directory/imported/:id` and
  `/directory/:id` redirect old opaque-ID links to the short route.
- `/contribute` accepts a private donor suggestion from any visitor and returns
  a 30-day claim link. It sends no SMS and the entry remains unsearchable until
  its phone owner verifies, reviews every field, and consents.
- `/community` lists bounded pages of published donation stories and health
  suggestions. `/community/:slug` is a stable public article URL.
- `/community/new` lets an authenticated member publish a Markdown donation
  story with at most one image, or a text-only health suggestion. A donor can
  start from `/profile/history`; Drop creates a private `DONATION_STORY` draft
  containing only the date, organization, lifetime total, original text, and
  optional image the donor explicitly selects before review and publication.
- `/about` explains the service mission, matching model, and limitations.
- `/contact` submits validated support, privacy, safety, and partnership
  tickets to the protected operations queue.
- `/admin` is a capability-aware operations workspace. Visible sections cover
  overview, members, requests, reports, support, partners, imported claims,
  audit history, and safe system context according to staff role.
- `/partners` lists verified hospitals, blood banks, NGOs, and current donation
  campaigns and accepts verified-member organization applications.
- `/privacy` documents current data collection, visibility, storage, cookies,
  local ownership fingerprints, and verification limitations.
- `/terms` sets the acceptable-use and service-disclaimer draft.
- `/safety` gives clinical-setting, anti-payment, screening, and aftercare
  guidance.
- `*` shows a not-found view.

Client state:

- The session lives in an httpOnly `drop_session` cookie set by the server;
  JavaScript never sees the token, and same-origin fetches send it
  automatically.
- A legacy `drop_fingerprint` remains only for old comment attribution.
  Guest ownership uses the server-issued device secret, never a fingerprint.
- Auth state is derived from whether `GET /api/me` succeeds.
- Donor search masks every phone number, for guests and signed-in members
  alike. A number is unmasked only by an explicit, recorded reveal against a
  published request, and only for a donor still in that request's own results.
  The revealed contact is held in the global call-outcome dialog, not a route.
  Legacy call URLs remain `noindex` while they redirect to search.
- Account and donor-match UI shows phone verification state. Registration,
  recovery, request ownership, and listing removal display safe Messavo delivery
  progress and a resend action after failed or cancelled jobs. Client polling
  stops once Messavo hands the SMS to the mobile network.
- A React error boundary displays a fallback if a route render fails.
- The interface uses consistent English production copy; no translation
  provider or unfinished language control is exposed.
- `RouteMetadata` updates route titles, descriptions, canonical URLs, and Open
  Graph fields. The public manifest and service worker provide an installable,
  cache-first fallback shell without caching API responses.

## Backend

`server/server.ts` owns the API, an in-memory write-through runtime cache,
session issuance, request validation, capability enforcement, and static
serving. `server/sms.ts` resolves either Messavo automatic delivery or the
configured provider-neutral HTTP transport and never silently downgrades an
explicitly incomplete provider.

Security middleware:

- `helmet` sets security headers; a strict CSP (`default-src 'self'`,
  inline styles allowed for Tailwind) is applied in production and disabled in
  development so Vite HMR works.
- `express-rate-limit` applies a general `/api` limiter (300 requests / 15 min
  per IP) and a strict limiter on login and register (10 / 15 min per IP).
  `trust proxy` is set to 1 for deployment behind a reverse proxy.
- `DailySearchBudget` additionally limits donor discovery by both authenticated
  account and IP address to three districts, three blood groups, and nine unique
  blood-group/district/upazila searches per Dhaka day. Its fingerprint excludes
  `page`, so every page of an unchanged search is a continuation. This budget
  is in memory and per process; the general API limiter still applies to every
  page request.
- Passwords are hashed with bcrypt (10 rounds). Legacy plaintext records are
  transparently re-hashed on the next successful login.
- Sessions are opaque UUID tokens indexed by token with a 7-day TTL. Browsers
  receive them in an httpOnly, `SameSite=Lax` cookie (`Secure` in production),
  and every cookie-authenticated mutation must carry an `Origin` matching
  `APP_URL` or an explicitly allowed CORS origin. Native clients may send the
  same revocable token as an `Authorization: Bearer` credential; bearer
  authentication takes precedence when both transports are present and does
  not use browser-origin CSRF checks.
- API responses never include the `password` field (`sanitizeUser`).
- Admin actions are capability-checked by `staff_role`. Member suspension,
  staff assignment, and session revocation enforce hierarchy and self/last-
  superadmin protections, require reasons, and write before/after audit context.

Main data types:

- `User`
- `DonorProfile`, including a structured last-donation declaration, a
  `donations_before_history + donation_history.length` lifetime total, private
  detailed records with optional owner note and confirmed-request link,
  availability history,
  preferred areas/facilities, travel willingness, recurring windows, and a
  private coordination note
- `RecipientProfile`
- `BloodRequest`
- `Comment`
- `ContactDetail`
- `AuthSession`
- `DonorResponse`, `DonationFollowUp`, `FollowUpDelivery`,
  `ContactedDonorSummary`, and `AppNotification`
- `ModerationReport`, `SupportTicket`, and `AuditEvent`
- `Organization`, including verification state and public campaigns
- `CommunityPost`, stored as a draft, published, hidden, or deleted document
  with an immutable public slug after first publication

API routes below are available through the existing `/api/*` paths and the
native-facing `/api/v1/*` compatibility prefix. Versioned responses include
`X-Drop-API-Version: 1`.

- `POST /api/auth/login` authenticates by phone and password, sets the
  `drop_session` cookie, and returns the sanitized user.
- `POST /api/auth/otp/request` and `/api/auth/otp/verify` create purpose-bound,
  expiring phone-verification tokens for `REGISTER`, `RESET_PASSWORD`,
  `CHANGE_PHONE`, `REMOVE_LISTING`, `CLAIM_PROFILE`, and `DONATION_FOLLOW_UP`. The request response includes
  the challenge ID, delivery state, and expiry. `GET /api/auth/otp/:challengeId/status`
  polls an enumeration-safe state without returning the phone, purpose, code, or
  message. This read-only status route uses the global API budget rather than
  consuming the smaller authentication-attempt budget. Failed, cancelled, and
  expired deliveries invalidate the challenge;
  replaced and expired queued Messavo jobs are cancelled when possible.
  A resend inside the one-minute cooldown returns `429` with the remaining
  cooldown. Wrong codes return a validation error for the first five attempts;
  the sixth and later wrong attempts on that challenge return `429`. A newly
  issued challenge starts with a fresh wrong-code count.
- `SIGN_IN` is no longer supported. OTP verification returns only the scoped
  verification token, never account-existence or profile information.
- `POST /api/auth/otp/login` returns 410 and does not issue a session.
- `POST /api/auth/register` consumes a registration token and requires an
  eight-character or longer password in every registration context. Standard
  donor registration creates a verified user with a donor profile and requires
  blood group, an explicit available/not-available choice, and either the
  browser's legacy location object or a canonical `district` name that the
  backend resolves to its trusted district-centre coordinates. The
  request workflow sends `registration_context: REQUEST` after OTP verification
  to create a minimal password-protected member account without a donor profile; the
  new member may add a donor profile later.
- `POST /api/auth/logout` revokes the current session and clears the cookie.
- `POST /api/auth/reset-password` consumes a verified recovery challenge,
  changes the password, and revokes every existing session.
- `GET /api/search/donors?blood_group&district&upazila&page&sort&exact_group&phone_verified_only&order_seed`
  is the search behind the
  blood request flow. It is open to everyone and **masked for everyone**,
  including signed-in members. It returns `{ query, registered, directory,
  totals, pagination, contact_access: 'masked' }` in pages of 24: registered
  members who opted in, then attributed imported listings. Compatible blood
  groups are included. Priority is deterministic: phone-verified
  registered profiles, exact group, area/facility/current-time preference fit,
  recent availability confirmation, then fewer active contact issues. Donors
  tied on every active priority field use the returned opaque `order_seed`, so
  the shuffled order remains stable across pagination. Explicit name sorting
  stays alphabetical. Alternative sorts retain the verified-member tier. Optional collection
  facility context adds a safe match reason without returning raw preferences.
  Flat result rows show the masked phone beneath the donor name and keep separate
  “View profile” and “Call donor” actions. The search-scoped profile summary shows the masked number, safe
  donation summary, match reasons, attribution, and active contact summary
  without creating a browsable donor-profile route. Guests also see the short
  claim route for unclaimed imports; signed-in members do not. Authenticated searches include
  the requester's own profile when it is available, eligible, blood-compatible,
  and matched to the searched area. That row is pinned first and cannot start
  a self-contact reveal.
- `POST /api/search/requests` creates and publishes in one step, because the
  flow has a single submit. It requires explicit consent, resolves the district
  server-side rather than trusting client coordinates. The public patient or
  relative contact must always be explicitly supplied and consented, even for
  patient-self requests; private account phone is never substituted. A repeat for the same group and upazila
  within six hours returns the request already in flight rather than a 409:
  re-searching after a dead-end call is not a mistake to error at.
- `POST /api/requests/:id/reveals` unmasks one donor's number. It requires a
  verified session or active device blood-help pass, ownership of an active request, and - the check that matters
  - that the donor is still in that request's freshly recomputed results.
  Without that, one published request would be a bulk lookup oracle for the
  whole imported directory. It also refuses while any earlier reveal by the
  account, across all of its live requests, has no reported outcome. This closes the
  separate-request loophole in "answer before calling someone else". The route
  is rate-limited separately at 60 per 15 minutes.
- `GET /api/me/reveals/pending` returns the oldest unanswered reveal across all
  live requests owned by the authenticated account. Closed, expired, and deleted
  requests do not block new calls; their call history is preserved. `CallOutcomeGate` uses it to
  restore the blocking dialog after navigation, reload, focus, and cross-tab
  changes without putting the revealed phone number into the URL.
- `POST /api/requests/:id/call-reports` records what happened on the call.
  Corrections pass `supersedes_report_id` for the latest report on that reveal.
  The server rejects stale revisions, retains history, and excludes superseded
  feedback from contact-warning counts. Contacted-donor summaries include the
  latest reveal/report references and masked profile details for native actions.
  A single report never changes a donor's own record. Public summaries count a
  verified requester once per donor/category and begin at one; owner/staff
  resolutions make older evidence stale without deleting it. Three distinct
  wrong-number or unreachable reporters within 90 days temporarily suppress a
  donor from search.
- `POST /api/me/contact-reports/confirm-phone` lets an authenticated member
  confirm that the phone already attached to the active session is still
  current, clearing stale wrong-number and unreachable warnings without another
  credential or OTP prompt. The older `reverify-phone` path remains a compatible
  alias.
- `GET /api/me/donor-requests` and `POST /api/requests/:id/donor-reports` are
  the donor's half: requests their group can answer in their upazila, with the
  requester's number masked until they say they can help. A donor's report about
  themselves *may* update their own record, because it is self-declared.
- `GET /api/admin/call-reports` exposes the full reveal/outcome trail, aggregate
  patterns, disputes, and suspension state to staff with `MODERATE_CONTENT`.
- `GET /api/donors/search?blood_group&lat&lng&area_name` is the older radius
  search, still used by request publication and invitations. It returns
  `{ donors, total, contact_access, query }` and caps results at 50.
- `GET /api/me` returns the authenticated user.
- `PATCH /api/me` validates and updates the authenticated user's name and
  phone, rejects duplicate phone numbers, and refreshes donor partitions.
- `POST /api/me/change-password` uses the authenticated session and stores a
  bcrypt hash of the new password (minimum 8 characters) without asking for
  the current phone or password again.
- `GET/DELETE /api/me/sessions` and `POST /api/me/logout-all` expose and revoke
  device sessions without disclosing opaque tokens.
- `GET /api/me/export` returns the member's account, requests, responses,
  notifications, reports, and authored community posts. `DELETE /api/me`
  requires the authenticated session and an interface confirmation, removes donor/private patient data and
  authored post content/images, cancels active requests, revokes sessions, and
  anonymizes records retained for coordination and safety auditing.
- `GET /api/me/requests` returns requests owned by the current user.
- `POST /api/me/donor-profile` updates donor profile and donation-history data,
  validates exact/approximate/never declarations and lifetime counts, derives a
  canonical eligibility date on the server, stores an optional private reason
  for non-available states, records availability changes, and refreshes donor
  partitions. It also validates up to 10 canonical preferred areas, 8 facility
  codes against the generated DGHS registry, 3 recurring Asia/Dhaka windows,
  travel willingness, and a 500-character private coordination note.
- `POST /api/requests` creates a complete private draft for a verified owner;
  `POST /api/requests/:id/publish` records consent and activates it.
- Both request-creation paths deduplicate open requests by normalized
  patient-side phone, blood group, district, and upazila. Owners receive their
  existing request; another account receives only `DUPLICATE_ACTIVE_REQUEST`.
- `POST /api/requests/:id/invitations` privately invites a currently eligible
  matched donor without disclosing either party's phone.
- `GET /api/me/invitations`, `PATCH /api/responses/:id`, and
  `POST /api/responses/:id/confirm-donation` remain compatibility interfaces
  for acceptance, arrival, and mutual confirmation.
- `GET /api/requests/:id/contacted-donors` returns the owner's masked contact
  ledger. `POST /api/donation-follow-ups/open`, `/verify`, and
  `/:id/outcome` handle fragment tokens, purpose-bound OTP, and independent
  donor/requester outcomes. Follow-up verification may bind the verified donor
  to the record, but it never creates an existing-account session. The donor
  must already have the matching authenticated session or sign in by password.
- `POST /api/me/donations/:id/share-draft` creates or refreshes the private,
  deterministic story draft for an owned donation record. It ignores private
  notes and request data, and never publishes. `GET /api/me/community/:id`
  reopens that owner-only draft for explicit review, image choice, and consent.
- `GET /api/me/notifications` and its read endpoint provide persisted in-app
  delivery. Consented donation follow-ups use transactional SMS; push and email
  remain future provider work.
- `POST /api/reports`, `POST /api/me/blocks/:userId`, and
  `POST /api/support/tickets` provide member safety and public support entry
  points. Admin routes under `/api/admin` expose capability-gated overview,
  users, status/staff updates, session revocation, request/report/ticket/
  organization/claim queues, immutable audit history, and secret-safe system
  information.
- Public `GET /api/community` and `GET /api/community/:slug` expose only
  published post projections. Authenticated create, image, publish, owner-list,
  and delete routes keep drafts private; staff moderation can hide or restore a
  post. `/media/community/:key` is public only while a published post references
  it; the author can preview an attached draft image through their own session.
- Public and protected `/api/organizations` routes support directory listing,
  applications, operator review, role assignment, and campaign publication.
- `GET /api/stats` returns public network counts, including registered and
  imported donor totals. Unreadable imported totals remain null.
- `GET /api/requests` lists active, non-expired public blood requests without
  requester phone or contact details. Results are oldest first and returned in
  20-request pages by default; `sort=recent` selects newest-first order for the
  home page before pagination. Sparse filtered pages separate proximity-ranked fallbacks
  into `other_items`; pagination includes `exact_total` for the primary count.
- `GET /api/requests/:id` publishes the chosen coordination contacts while a
  request is active or partially fulfilled, then removes them from public
  responses after fulfilment, cancellation, or expiry. Patient identity and
  internal references remain purpose-limited. Request owners receive a preview
  from the same registered-plus-imported upazila matcher used by donor search;
  public viewers are not shown a fabricated zero-match section.
- `PATCH /api/requests/:id/details` lets the request owner update patient, requester, date, and contacts.
- `POST /api/requests/:id/comments` adds a comment with anonymous rate limits.
- `DELETE /api/requests/:id/comments/:commentId` lets the request owner delete comments.
- `PATCH /api/requests/:id/status` lets the request owner update request status.
- `GET /api/directory` and `GET /api/directory/sources` return 404 so imported
  records cannot be enumerated outside scoped donor search.
  `GET /api/directory/:id` addresses one record by opaque `public_id` and always
  masks its phone. Claimed or pending records are readable only by the claimant
  or active staff.
- `GET /api/claims/:slug` returns one masked claim stub and
  `POST /api/claims/:slug/complete` accepts only a `CLAIM_PROFILE` verification
  token for the submitted phone. A new account also requires and stores an
  eight-character or longer password. A claim for an existing account may save
  the ownership/profile result but creates no session and returns
  `sign_in_required`; the member must use password login. Knowing the slug is
  never authorization.
- `POST /api/contributions` stores an owner-unverified suggestion privately,
  collapses duplicate phones, and returns the same neutral response shape.
  Honeypot, IP, browser-fingerprint, and phone controls limit intake; it never
  sends an unsolicited message.
- `GET /api/me/contact-reports` returns only the owner's active aggregate
  categories and suspension state. Phone reverification and dispute endpoints
  append protected evidence; donor-profile corrections append category-specific
  resolutions automatically.
- `GET /api/admin/call-reports` returns paged operational evidence and
  aggregations to staff. The contact-report action endpoint supports audited
  suspension, restoration, and dispute resolution without deleting evidence.
- The legacy authenticated `POST /api/directory/:id/claim` and staff claim
  review routes remain compatible for one release.

## Data Storage

`server/db.ts` wraps LanceDB access.

Tables:

- `common_users` stores user documents.
- `common_requests` stores blood request documents.
- `common_sessions` stores opaque auth session documents.
- `common_otps` stores expiring hashed verification challenges.
- `common_responses` stores private donor invitations and response state.
- `common_notifications` stores per-user in-app notifications.
- `common_reports` and `common_support_tickets` store moderation operations.
  `common_audit_events` is append-only and queried on demand by the protected
  staff audit interface rather than loaded at startup.
- `common_organizations` stores partner applications, verification state, and
  campaign records.
- `community_posts` stores posts on demand with real filter columns for ID,
  slug, author, type, status, publish/update times, and image key; it is never
  loaded into the boot-time cache. A private `source_donation_id` in the JSON
  document makes donation-story draft creation idempotent and is never exposed
  by a public projection.
- `donors_<district>_<blood_group>` stores searchable donor partitions.
- `imported_donors` stores claimable donor stubs imported from other
  organisations' public listings. Unlike every other table it is never loaded
  into the runtime cache, because it is orders of magnitude larger than the
  account tables. Its filter columns (`public_id`, `claim_slug`,
  `publication_state`, `contact_state`, `contribution_expires_at`, `blood_group`, `district`,
  `upazila`, `phone`, `claim_status`, `source_id`, `search_text`) are stored as real
  columns so LanceDB can push predicates down; the full record still travels in
  `doc`. Internal row IDs are never exposed through the API. Every row carries a
  phone number; rows imported before that rule are deleted when the table is
  first opened. Existing tables receive new filter columns through schema
  evolution and a batched, non-destructive backfill that preserves row identity
  and claim state. Stable claim slugs are collision-checked across the table.
  The backfill tracks the rows it has rewritten, because a
  value can legitimately stay empty afterwards (a source that publishes no
  upazila) and would otherwise be re-selected forever.
- `common_call_reports` records every revealed contact and every reported call
  outcome. Like `imported_donors` it is queried on demand and never boot-loaded:
  one search can show fifty donors and each reveal is expected to produce an
  outcome. Filter columns are `kind`, `request_id`, `actor_id`, and `donor_ref`.
  It is append-only; there is no update path.

Records are stored as JSON strings in a `doc` field. LanceDB vectors use
`[lng, lat]` for donor/request location searching; community posts use
publication epoch days to return the newest public articles without boot-loading
the table.

Important helpers:

- `getDb()` opens the `.lancedb` connection.
- `ensureTable()` creates a table with a temporary schema row if missing.
- `getPartitionName()` builds donor partition table names.
- `syncDonorToPartition()` inserts or replaces an available donor in the correct
  partition while omitting password, private medical/coordination fields, raw
  preferred areas/facilities, and contact windows from the search copy;
  `common_users` remains the authoritative account record.
- `server/donorPreferences.ts` validates canonical areas, facility registry
  membership, schedule bounds, travel willingness, and private note length.
  `server/donorSearch.ts` owns preference-aware place eligibility, safe match
  reasons, deterministic priority fields, and the stable seeded tie-breaker.
- `removeDonorFromAllPartitions()` clears stale donor rows before profile resync.
- `getAllFromTable()` loads saved JSON documents.
- `saveToTable()` replaces a document by `id` using escaped ID filters.
- `ensureImportedDonorTable()`, `addImportedDonors()`, public/storage-specific
  deletion helpers, `queryImportedDonors()`, `queryImportedDonorsForRequest()`,
  `countImportedDonors()`, `getImportedDonor()`, and `replaceImportedDonor()`
  serve scoped search, ownership, removal, and moderation without loading the
  imported collection into memory.
- `ensureCallReportTable()`, `addCallReports()`, `queryCallReports()`, and
  `countCallReports()` do the same for reveal and call-outcome records.
- `buildImportedFilter()` and `buildCallReportFilter()` are exported so the
  predicate strings, including quote escaping, can be unit-tested directly.

### Upazila reference data

`server/upazilas.ts` is generated by `scripts/generate-upazilas.ts` from the
scraped Bangladesh Scouts register and committed, because `data/` is gitignored.
It lives in `server/` rather than `src/lib/` because the production image
contains only `server/` and `dist/`; `src/lib/upazilas.ts` re-exports it into the
browser bundle, so there is one copy of the data. The module deliberately has no
imports.

Each entry carries a `value`, a `label`, and a `variants` list. The `value` is
byte-identical to the spelling stored on imported donor records, because that
string is the join key for a district and upazila search - changing it would
orphan the listings it is meant to find. The `label` is the English display
name; 35 entries that the source register wrote in Bengali script have a
reviewed transliteration, which is what makes Barguna and Jhalokati usable at
all, since they have no Latin spellings in the source. `variants` lists every
stored spelling of one place, so `getUpazilaVariants()` can build an `IN (...)`
filter that reaches rows written under either spelling. Upazilas have no
coordinates, so matching is string equality and there is no distance fallback.

Regenerate with:

```
docker compose --profile development run --rm app-dev npm run generate-upazilas
```

## Imported Donor Records

Several Bangladesh organisations publish open donor listings. `scripts/scrape/`
reads those listings and `scripts/import-donors.ts` loads them into
`imported_donors`. Both are standalone scripts run through Docker Compose; the
server never scrapes anything at runtime.

- `server/importedDonors.ts` holds the shared registry (`IMPORT_SOURCES`), the
  record shape, dedupe keys, opaque SHA-256 public/storage identities, stable
  collision-checked 12-character claim slugs, publication state, phone masking,
  and claim decision logic. Public IDs and claim slugs contain neither raw nor
  URI-encoded phone or source keys. The helpers are unit-tested.
- `scripts/scrape/sources/*.ts` implement one listing each and stream
  `ScrapedDonor` records; `scripts/scrape/index.ts` writes NDJSON per source to
  `data/scraped/`. Adding a source means adding a descriptor to
  `IMPORT_SOURCES` and a module that yields records.
- `scripts/import-donors.ts` normalizes, dedupes, and writes the NDJSON into
  LanceDB. A valid Bangladesh mobile number is mandatory: a listing nobody can
  call is not a usable donor, and the number is the dedupe key, so rows without
  one are rejected. Unrecognised blood groups and districts are blanked rather
  than guessed, which turns them into fields a claimant has to complete.
  A dry run reads existing rows and reports preserved claims, withdrawals, and
  private contributions without writing. A real import merges all ownership,
  removal, publication, and contribution fields by stable public ID before
  replacing rows, so refreshes do not undo owner actions.

These people never registered here, so an imported record is a stub, not an
account:

- Phone numbers are served masked (`+88017••••••78`) everywhere except the
  phone-reveal route, which `toRevealedImportedDonor()` exists solely to serve.
  There is no browsable donor directory; records are returned only by scoped
  search or an opaque ownership link.
- That reveal is the one place a scraped number is served in full, and it is
  narrow on purpose: verified or temporary blood-help access, an active request the caller owns, a
  donor still in that request's own district and upazila, no unreported previous
  call, and a per-route rate limit. Each reveal is written to
  `common_call_reports`; the first one on a request also writes a
  `REQUEST_CONTACTS_REVEALED` audit event. Deliberately **one** audit row per
  request rather than per reveal so the moderation trail stays useful without
  multiplying routine contact events.
- These people did not sign up here, which is a real asymmetry and not one the
  code can resolve on its own. What the code does do: label every imported
  result with the organisation that published it, say plainly in the call-outcome
  dialog that the person is not expecting the call, never show an invented
  availability status, and require an outcome for each call so wrong and dead
  numbers get found.
- Active wrong-number, unreachable, declined, recently-donated, distance, and
  health-related counts appear from the first distinct verified requester.
  Notes and identities stay in protected staff evidence. Three independent
  connection failures in 90 days set `contact_state = 'SUSPENDED'`; search and
  reveal exclude the row, while its owner claim link remains available.
- **Anyone listed can remove themselves at `/directory/remove`, with no
  account.** Requiring one would mean signing up in order to leave. Control of
  the number is proved by SMS code (`REMOVE_LISTING`), and
  `POST /api/directory/removals/request` answers identically whether or not the
  number appears, so it cannot be used to test membership of the directory.
  Confirming withdraws every listing carrying that number.
- A withdrawn row is marked `listing_state = 'REMOVED'`, not deleted. Deleting
  would leave no evidence the request was honoured and would let the next
  re-import restore the person; `findRemovedListings()` is what
  `scripts/import-donors.ts` uses to carry a withdrawal across a re-scrape.
  Every read path excludes removed rows by default - `buildImportedFilter()`
  adds the clause unless a caller explicitly passes `includeRemoved`, and
  `getImportedDonor()` reports a withdrawn listing as missing, so search, the
  detail page, the claim flow, and the phone reveal all stop finding it.
- Imported records never enter the donor match partitions and are never
  invited to a request.
- A record becomes a real donor profile through `/c/:slug`. The claimant first
  chooses and verifies a phone through Messavo, then confirms name, blood group,
  district, upazila, availability, and explicit consent with no guessed default.
  If the number matches the imported phone the stub is claimed automatically.
  If it differs, Drop creates a password-protected account and profile for a new
  verified number, or updates the existing number's profile without creating a
  session, and leaves the original stub unclaimed.
- `/contribute` writes a `PRIVATE_PENDING` stub with a 30-day expiry. It never
  enters search and never triggers SMS at intake. Only the phone owner's
  verified claim and availability consent create a searchable registered donor.
- The legacy 21-account datastore is deliberately not mounted or migrated; it
  remains restricted recovery evidence and cannot enter current search.

Commands:

```
docker compose --profile development run --rm app-dev npm run scrape -- --source=all
docker compose --profile development run --rm app-dev npm run import-donors -- --in=data/scraped
```

## Matching Logic

Public donor discovery and request matching share authoritative user safety
state. Public `/directory` discovery returns only eligible, opted-in,
`AVAILABLE` registered donors; the optional session controls whether the phone
field is present. Registered results can include the donor's bounded
self-reported last-donation summary and lifetime count; detailed records and
organization names are never projected into search. Request matching is
compatibility-aware: a request for group
G searches every donor group medically compatible with G (e.g. an A+ request
also searches A-, O+, and O- donors). Both flows:

1. Look up the compatible donor groups for the requested `blood_group`
   (`COMPATIBLE_DONORS` in `server/server.ts`, mirrored in `src/lib/blood.ts`).
2. Read current donor safety and availability state from authoritative user
   records, allowing nearby cross-district matching.
3. Exclude deferred donors, incomplete donation intervals, and stale
   availability confirmations.
4. Remove the requester/self match using the authenticated user ID or anonymous fingerprint.
5. Keep only `AVAILABLE` donors.
6. Calculate display distance with the Haversine formula.
7. Keep donors inside the configured radius and sort nearest first.

## Deployment

Docker is the supported runtime path. Agents and developers should not run
Node, npm, Vite, or TSX directly on the host for this project; package scripts
are run inside Docker Compose services.

Files:

- `Dockerfile` defines `dev`, `build`, and `production` stages.
- `compose.yml` defines the default `app` service and optional `app-dev` profile.
- `README.md` gives the shortest run instructions.
- `docs/Deploy-windows.md` and `docs/Deploy-ubuntu.md` document platform-specific Docker setup.

Ports:

- Production-style app: container `3000`, host `${PORT:-3000}`.
- Development profile: container `3000`, host `${DEV_PORT:-3001}`.

Environment:

- `CORS_ORIGIN` optionally lists allowed cross-origin browser origins.
- `APP_URL` sets the canonical public origin for generated public URLs and
  defaults to the current hosted HTTPS address for the production Compose
  service. Domain replacement is configuration-only.
- `LANCEDB_PATH` sets the datastore directory inside the container. Docker
  Compose sets it to `/data/lancedb`.
- `COMMUNITY_MEDIA_PATH` sets the processed story-image directory. Compose sets
  it to `/data/media/community`.
- `ADMIN_PHONE` bootstraps the first verified administrator by normalized
  Bangladesh phone as `SUPERADMIN`; further staff changes require the
  `MANAGE_STAFF` capability.
- `METRICS_TOKEN` is a minimum 32-character bearer secret for the detailed
  production `/metrics` endpoint. `/api/stats` remains public and coarse.
- `SMS_PROVIDER` selects `messavo` or the legacy provider-neutral `http`.
  `woven` remains a compatibility alias for `messavo`; blank, incomplete, unknown,
  and `console` values fail closed.
- `SMS_API_BASE_URL` and `SMS_API_TOKEN` are both required when
  `SMS_PROVIDER=messavo`. The adapter appends `/api/v1/messages`, sends Messavo's
  `{to, message}` contract with a stable idempotency key, and requires a `202`
  queued response. An unexpected manual `pending_approval` result is rejected.
  The private key requires `messages:send`, `messages:read`, and
  `messages:cancel`; status and cancellation use the existing job routes. The
  canonical hosted API base URL is `https://messavo.cloud`.
- `SMS_HTTP_ENDPOINT` and `SMS_HTTP_TOKEN` are both required when
  `SMS_PROVIDER=http`; an incomplete explicit configuration fails closed.
- `common_app_settings` persists the superadmin-controlled OTP bypass switch.
  Bypass mode creates short-lived, purpose-bound bypass challenges without
  sending or accepting a code; registration, password reset, phone changes,
  imported-listing removal, profile claims, and donation follow-ups can then
  proceed for controlled tests. A bypass challenge never creates an
  existing-account session; password login remains required.
  Bypass challenges become unusable as soon as the switch is disabled and do
  not revive after a later re-enable. The public config and every rendered page
  expose the active warning state, and each switch change is reason-gated and
  audited. Only the `MANAGE_SYSTEM` capability, held by superadmins, can change
  it. Production startup disables any persisted bypass and refuses attempts to
  turn it back on.

Persistent storage:

- `./data/lancedb` is bind-mounted at `/data/lancedb` for the production
  service.
- `./data/lancedb-dev` is bind-mounted at `/data/lancedb` for the development
  service, so experiments never touch production data.
- `./data/media/community` and `./data/media-dev/community` persist processed
  story images separately for production and development.
- `./data/scraped` holds the NDJSON produced by `npm run scrape`.
- `drop_node_modules` is the one remaining named volume; it holds development
  dependencies and must stay a volume so it does not shadow the host
  `node_modules`.

`./data/` is git-ignored: it is large and holds personal data.

The production process runs as the unprivileged `node` user and owns
`/data/lancedb` and `/data/media/community`. The dependency tree remains
root-owned and read-only; the image build does not recursively rewrite
ownership for files the process never needs to modify. Package metadata,
server source, and the compiled `dist` tree are assigned to `node` as they are
copied. Static directories are normalized to mode `755` and files to `644`, so
restrictive source-archive modes cannot prevent the runtime from serving them.

Operational endpoints and jobs:

- `/health` and `/ready` read the critical production shell, service worker,
  manifest, icon, doodles, and hashed JavaScript/CSS files before reporting
  healthy. Production startup fails when that asset set is missing, empty, or
  unreadable, and the Compose health check calls `/health`. `/ready` also
  requires completed datastore initialization, configured OTP and follow-up
  SMS credentials, a dedicated follow-up link secret, disabled OTP bypass, and
  a protected metrics token. `/metrics` exposes low-cardinality
  Prometheus gauges only to a valid bearer token in production.
- A five-minute background job expires overdue requests, automatically pauses
  stale donor availability, and resumes persisted follow-up delivery after a
  restart. Follow-ups run outside 9 PM-8 AM Asia/Dhaka quiet hours, retry at
  most three times, and permit one donor-selected next-day reminder.
- `.github/workflows/ci.yml` runs Docker-based type checking, tests, bundle
  creation, dependency audit, and secret scanning.
- `/robots.txt` and `/sitemap.xml` are generated from the deployed request
  origin. The sitemap includes each currently published community slug and its
  last-modified date; hidden and deleted posts are omitted.

## Current Constraints

- Production SMS requires one enabled managed Messavo connection, or the complete
  environment configuration (`SMS_PROVIDER=messavo`, `SMS_API_BASE_URL`, and a
  privately stored scoped `SMS_API_TOKEN`). Multiple enabled connections pause
  sending rather than choosing another device or SIM.
- Production follow-ups use that same sender and additionally require a separate
  32+ character `FOLLOW_UP_LINK_SECRET`.
- OTP bypass is an explicit persisted non-production test setting, not an
  automatic fallback.
  It deliberately removes phone-ownership proof across all OTP-protected
  activities and must remain disabled outside controlled testing.
- Notification choices are currently device-local preferences; there is no
  push or email delivery provider.
- New anonymous comments use the server-issued guest identity.
  It does not authorize request access or account adoption. Guest device access
  is bearer-secret access: clearing local storage loses management rights, and
  a stolen device secret grants management of its unexpired guest posts and any still-active blood-help pass. It does not grant account access.
- General API, password-login, guest-session, and anonymous-comment limits are
  in memory, per process, and reset on restart. OTP resends and wrong-code
  attempts use the persisted challenge timestamps and counters described above.
- User and request data are held in a server-memory write-through cache that
  mirrors LanceDB; the cache is per-process and rebuilt from the datastore on
  startup, so this still assumes a single instance.
- The app terminates no TLS itself; production deployment must sit behind an
  HTTPS reverse proxy (the session cookie is `Secure` in production).
- Frontend route modules still use broad `any` types and do not yet have
  focused component tests.

## Change Rules

When changing behavior or structure:

1. Read this file first.
2. Update this file if the architecture, routes, data model, deployment, or constraints change.
3. Update other affected documentation.
4. Bump the app version everywhere it appears.
5. Add a new changelog file in `changelog/` named `v<old-version>-<new-version>-changelog.md`.

Call reports accept DECLINED without a reason; supplied structured reasons retain their existing detail validation. Native pending-contact recovery reuses the authorized reveal endpoint before reporting and then continues the selected donor action.

## Request updates and Android push (0.0.158)

Request detail responses explicitly project public comments for every authorized viewer;
public feeds retain counts only. Comment creation accepts optional `parent_id` and
`client_id`, flattens replies to one level, and deduplicates retries per actor/request.
Deleted or moderated comments retain a public placeholder, with internal actor metadata
excluded. Existing comments need no migration. Existing deletion authorization is preserved.

`PATCH /api/me/notifications/read-all` updates only the current account. Android registers
FCM devices through `POST /api/me/push/devices` (`token`, `enabled`); `DELETE` removes
registrations for the current session. `GET /api/me/push` reports server configuration.
All endpoints also use the existing `/api/v1` prefix. Registrations and delivery records
use additive `common_push_devices` and `common_push_deliveries` LanceDB tables.

The persisted inbox supplies a 30-second push worker. Unread notifications created after
registration, within the last day, are delivered only to active user sessions. Retries
are bounded to five attempts; invalid tokens are disabled. Notification IDs deduplicate
records and Android display tags. A network failure after FCM acceptance may retry the
same tag; exactly-once network delivery is not promised. Lock-screen content is generic.

Configure `FIREBASE_SERVICE_ACCOUNT_FILE=/run/drop-push/service-account.json` only after
placing the private Firebase messaging sender credential in `data/push/service-account.json`.
Compose mounts this directory read-only. Keep the setting blank to leave push disabled.
No private configuration, credentials or FCM tokens may enter Git or public artifacts.
Firebase uses project `drop-network-bbd35` and a dedicated Cloud Messaging API sender.
Back up affected tables before a later authorized deployment. Android opt-in, revoked
permission, background/cold-start delivery and account switching require device acceptance.

Setup validation on 2026-09-09: the dedicated sender authenticated successfully and FCM
accepted a `validate_only` request (HTTP 200); no notification was delivered. The sender
credential is stored locally in ignored `data/push/service-account.json` with restricted
Windows access. Production environment configuration was not changed. This verifies
Firebase setup only, not the backend worker or Android delivery.
