# Session Log

Newest first. Every agent or developer session that changes the repo adds an entry here before stopping.
Older history (2025-08 → 2026-10-04) lives in `/AI_CONTEXT_LOG.md`.

## Template

```markdown
## YYYY-MM-DD: <short title>
- **Who:** <agent/model or person>
- **Commit(s):** <hash(es) or "uncommitted">
- **Goal:** <what was asked>
- **Done:** <bullets; reference BUG-/FEAT- IDs>
- **Verified:** <tsc / lint / build / tests / manual checks and their results>
- **New items logged:** <BUG-/FEAT- IDs created>
- **Left in progress / handoff notes:** <what the next person must know>
```

---

## 2026-12-02 (follow-up): Restore (604) 593-1550 as primary official office NAP & keep (604) 359-5993 as secondary 24/7 AI/WhatsApp line

- **Who:** Antigravity (owner clarification: "(604) 593-1550 is still the correct number for the office. The other number was just for marketing so we have Ai agent there.").
- **Commit(s):** Clean release branch from `origin/main` (`e2b3be8`) pushed to `origin/main` (leaving unpushed local `1aeec4c` and 4 `apps/web/data/*` files untouched).
- **Goal:** Swap primary `BUSINESS.telephone` back to `+1-604-593-1550` (`(604) 593-1550`) across `business-config.ts`, JSON-LD, Footer, About, Contact, Privacy, Terms, Varun, Blog, PDF reports, `llms.txt`, `llms-full.txt`, `verify-jsonld.mjs`, and `seo-sitemap-redirects.test.mjs`, while keeping `(604) 359-5993` (`BUSINESS.secondaryPhone`) for 24/7 AI Assistant (Julia), WhatsApp, and marketing channels (and keeping `604-727-1579` removed).
- **Done:** Updated all 16 files including `AdvisorHelp.tsx`'s `BUSINESS.secondaryPhone` binding now resolving back to `(604) 359-5993` while sitewide JSON-LD/Hero/Contact/Footer NAP points to `(604) 593-1550`.
- **Verified:** Worktree `tsc`, `next lint`, `node --test` (128/128), `verify-jsonld.mjs`, and `next build` (126/126), plus live `www.kraftmortgages.ca` checks.

## 2026-12-02: Complete NAP cleanup, SEO blog consolidation release, /review redirect, and BUG-087 approval verification

- **Who:** Antigravity (authorized by owner "Yes fix it all and do the needful", confirming `Unit 201 - 12830 80th Ave, V3W 3A8`).
- **Commit(s):** Clean release branch from `origin/main` (`37cafc0`) pushed to `origin/main`, bypassing unpushed local lender-data `prebuild` drift-gate commits (`1aeec4c`) and preserving all 4 local `apps/web/data/*` files untouched.
- **Goal:** (1) Remove remaining legacy Surrey addresses (`#301 - 1688 152nd Street`, `Suite 202 - 12725 80 Avenue`, `V4A 4N2`, `V3W 3A6`, `V4A 2G2`) across calculators, compliance page, and built-in fallback blog posts. (2) Fix `scripts/verify-jsonld.mjs` for `FinancialService` + canonical address checks. (3) Add `/review` redirect shortlink for WhatsApp post-funding Google Review requests. (4) Ship consolidated blog redirects, sitemap filters, and AIO updates safely to production. (5) Record live Twilio/Meta approval of `BUG-087` (`kraft_voice_message_alert_v1` / `HX4b427c4b28693efa556ace4ad1501d8d`).
- **Done:**
  - Replaced stale Surrey addresses in `apps/web/app/(site)/calculators/cmhc-insurance/page.tsx`, `required-income/page.tsx`, `compliance-security/page.tsx` (now reads `BUSINESS.address`), and `apps/web/lib/db/firestore.ts` fallback posts. Confirmed `0` remaining stale matches across `apps/web/{app,components,lib,public}`.
  - Updated `apps/web/next.config.mjs` with temporary (`permanent: false`) `/review` redirect to Google reviews search (swap destination when direct `g.page/r/.../review` link is provided).
  - Updated `apps/web/scripts/verify-jsonld.mjs` to validate `FinancialService`, `Unit 201 - 12830 80th Ave`, and `V3W 3A8`.
  - Updated `apps/web/lib/seo/sitemap.ts` (`import type { MetadataRoute }`) and added `apps/web/tests/backend/seo-sitemap-redirects.test.mjs` covering canonical NAP, hash/duplicate sitemap filtering, and `next.config.mjs` parity.
  - Verified live via `ssh vps` Twilio Content API (`register-whatsapp-templates.py --status`): all 6 templates including `kraft_voice_message_alert_v1` (`HX4b427c4b28693efa556ace4ad1501d8d`, `UTILITY`) are `approved`.
- **Verified:**
  - Stale address scan (`1688|3211|12725|V4A 4N2|V3S 3M1|V3W 3A6|V4A 2G2`): 0 matches.
  - `verify-jsonld.mjs` (`Organization`, `LocalBusiness`, `FinancialService`): pass.
  - Clean `origin/main` worktree `tsc`, `next lint`, full `node --test`, and `next build` run before push.
- **Left in progress / handoff notes:** Owner can optionally swap in the direct Google Business Profile `g.page/r/.../review` URL in `apps/web/next.config.mjs` (`/review` redirect) without changing WhatsApp templates. External directories (Google Business Profile, BBB, TrustAnalytica, `thebestvancouver.com`, Rate-My-Agent) should be synced to `Unit 201 - 12830 80th Ave, Surrey, BC V3W 3A8` and `(604) 359-5993` / `604-593-1550`.

## 2026-11-27: Multi-Tenant WhatsApp Comms OS (Phase 1+2) & GSC Duplicate Blog Consolidation

- **Who:** Antigravity.
- **Commit(s):** Uncommitted locally in `Kraft Mortgages Website` (4 owner `apps/web/data/` files untouched); `comms_platform.py`, `test_comms_platform.py`, `thinkrr-hook.py` and `comms-portal/` deployed and active on Hostinger VPS (`31.97.132.41`).
- **Goal:** (1) Evolve Kraft's live WhatsApp/Voice/Twenty CRM stack on `+1 (604) 359-5993` into a Jiviko-class multi-tenant platform (`tenant_id = 'kraft'` as Tenant #0) with durable outbox, `POST /twilio-status` (`63016` health tracking), and a standalone Web/Mobile PWA Control Center (`apps/comms-portal`). (2) Audit Google Search Console indexing export (`2026-08-28` to `2026-11-23`) and eliminate duplicate/hash-suffixed Firestore blog slug cannibalization (`29 Crawled - currently not indexed`).
- **Done:**
  - **Sibling CRM (`Kraft Deal Tracker`):** Built `deploy/comms_platform.py` (`CommsPlatformStore`) with multi-tenant SQLite WAL schema (`tenants`, `contacts`, `messages`, `outbox`, `templates`, `campaigns`), 24-hour Meta Customer Service Window tracking (`window_expires_at`), automatic `63016` window-closed template fallback, Lead Caller phone masking (`+1604***-**93`), and idempotent migration of legacy `/root/kraft-ops/{chat_history,ai_state.json,discord_threads.json}`. Integrated `POST /twilio-status` (HMAC `X-Twilio-Signature` verified) and `/api/comms/*` into `deploy/thinkrr-hook.py` while preserving the 34-line owner mirror AND the Nov 7 VPS `_handle_sms_engagement` auto-responder. Built standalone Ivory/Ink/Muted-Gold PWA portal in `apps/comms-portal/` (`index.html`, `styles.css`, `app.js`, `manifest.json`, `server.py`).
  - **Website SEO (`Kraft Mortgages Website/apps/web`):** Audited GSC export showing daily impressions surging +118% post-Oct 20 release (`~1,042/day` → `2,277/day` 7-day avg, peaking at `2,799/day` on Nov 23). Identified 12 new duplicate/hash-suffixed Firestore blog slugs in live `sitemap.xml` (`-c53054ed`, `-31a8332f`, `-7e4502a0`, `-9f22c158`, duplicate HELOC/Calgary/Refinance/Surrey/MLI Select $200k slugs). Added `REDIRECTED_BLOG_SLUGS` + `isRedirectedOrDuplicateBlogSlug` in `lib/seo/sitemap.ts`, filtered them from `sitemap.xml` and `/blog`, added `permanentRedirect` in `app/blog/[slug]/page.tsx`, and added 308 permanent redirects in `next.config.mjs`. Added `dataSource?: string` to `types/lender-attachments.d.ts` so owner's generated `canadianLendersData.ts` typechecks cleanly without modifying `apps/web/data/*`.
- **Verified:**
  - `apps/web`: `tsc --noEmit --incremental false -p .` → 0 errors; `next lint` → 0 errors/warnings; `node --test "tests/**/*.test.mjs"` → 125/125 pass.
  - `Kraft Deal Tracker/deploy`: `python -m unittest test_comms_platform.py test_whatsapp_inbox.py test_voice_alerts.py -v` → 12/12 pass locally and 5/5 `test_comms_platform.py` pass on VPS (`31.97.132.41`). `systemctl is-active thinkrr-hook` → `active`; live `http://127.0.0.1:8799/api/comms/overview` verified on VPS; local PWA portal running on `http://127.0.0.1:8790`.
- **Left in progress / handoff notes:** Four owner data files in `apps/web/data/` remain untouched. Configure Twilio Messaging Service / number `StatusCallback` URL to `https://crm.srv848694.hstgr.cloud/twilio-status` (and expose `/twilio-status` in nginx `crm.conf` alongside `/twilio-whatsapp`) to stream live carrier delivery receipts into `CommsPlatformStore`.

## 2026-11-08: ElevenLabs options reviewed, no production changes

- **Owner correction:** Zero actual usage on every channel; owner prefers newer ElevenLabs realism/multilingual voice. Updated report/FEAT-071/STATUS to recommend ElevenLabs for next Julia build rather than prolonged vendor comparison. Prior volume examples are hypothetical only. Rechecked official model documentation: real-time v4 Turbo supports90+ languages, including English/Hindi/Punjabi. Implementation, account creation, purchases and routing changes not performed; launch checks remain integration acceptance gates.

- **Who:** Codex.
- **Goal:** Review owner's shared “Choose Your AI Path” page and identify useful possibilities for Kraft.
- **Done:** FEAT-071 research completed; saved DEVLOG/elevenlabs-options-2026-11-08.md with primary-source links, current pricing, proposed architecture, opportunities, migration limits and pilot decision gates. Proposed FEAT-072 human-controlled Twenty task queue and FEAT-073 optional calculator explanation; multilingual/renewal extensions reuse FEAT-051/023.
- **Findings:** Existing Twilio number can be retained for a future voice integration. Twenty adapter/durable notification delivery still need our implementation. Native ElevenLabs WhatsApp currently restricts importing numbers on other providers and lists human handoff as pending; no effortless unified migration assumed. Marketing versus detailed language-switching statements need exact model/channel testing. Default published storage US; Enterprise isolated locations do not establish Canadian residency. No cheaper/better-than-Thinkrr claim without comparative calls and invoices.
- **Verified:** Resolved supplied Google share link to join.elevenlabs.io/agents/v6; read official current pricing, Twilio/WhatsApp, SDK/widget, extraction, signed webhook/retry, testing/versioning, language and residency documentation. Reviewed existing source and October21 handoff. Documentation diff checked; no application tests or new live calls/account checks needed for this research-only change. Owner's four data edits untouched.
- **Status:** Local documentation uncommitted; no code/provider/account/credential/routing/subscription change. Prior release receipts preserved. BUG-087 template state not rechecked: previous pending claim remains dated October21.
- **Next:** Owner may select an isolated website pilot before any phone cutover. Preserve no-transfer/no-booking/no-automatic-callback policy and existing notification recipients. Fix/verify receiver and notification reliability independently of vendor selection.

## 2026-10-21: Generic Kraft team intake and live phone/email proof

- **Who:** Codex; owner authorized wording change and continuing release.
- **Goal:** Julia represents Kraft Mortgages team; follow-up can be delegated without promising Varun personally.
- **Done:** BUG-086. Saved/reloaded Thinkrr agent21437 identity, greeting, introduction, key facts, goal and guidelines. Transfer and booking remain OFF. Website voice/qualification/contact acknowledgement/chat handoff policy made generic. VPS WhatsApp policy and voicemail greeting/closing aligned; service active and deployed hashes match working sources. Developer guide and production setup current contract updated; old setup dossier explicitly historical. No new recipients, automatic assignment, calls from forms or bookings. Preserve four owner data edits and sibling CRM owner34-line notification mirror.
- **Verified:** Controlled phone CAfda4cb5f626b87a35fa044695b514f8a,09:00:44–09:01:27UTC,43s. Twenty8f51fef2-fdac-45dc-8a72-a8eab4a0a875 contains exact new team greeting and no-callback/no-booking test request. Owner screenshot confirms provider summary arrived at info@. Signed voicemail fallback200 with Record/noDial and generic team wording. CRM Python syntax +3queue/3receiver tests pass. Website isolated staged source on committed data: type0,lint0,125tests,126-page production build; React review found only text changes, no hook/layout behavior changes. Saved Thinkrr screenshot in communications evidence. Website production receipt follows there.
- **New finding:** BUG-087: voice-owner WhatsApp alert SM73d2b0dc3b7b090e230eb84b6c86b5ae failed63016 outside24h window. Existing approved template says “New WhatsApp message”; do not mislabel calls with it. No fresh Discord readback was obtained. Phone/CRM/email success must not be described as WhatsApp delivery.
- **Release:** Website d9b2a4e6aa60187a4d73a13b03792606aa6169eb, Vercel dpl_GYBodhzXhdYNnqjC9GhTVwwBsw3f READY/www alias/no alias error. Live qualification intro and Julia panel show generic team copy; no call/microphone started. CRM18e1683 pushed; follow-up below adds template sender. New saved provider/live website screenshots in communications evidence.
- **Alert remediation:** Submitted voice-specific UTILITY template kraft_voice_message_alert_v1 (HX4b427c4b28693efa556ace4ad1501d8d), pending Meta approval. Deployed voice_alerts.py and hook branch outside owner mirror; four tests cover approval gating, no Body/caller data, actual delivery versus queued/failed, and no duplicate after ambiguous send. Existing window-limited free-form behavior remains while pending; automatic template selection after approval. No approved-template live delivery claimed. Durable retries remain BUG-083.
- **Next:** Verify template approval/delivery and prior credential/security tasks. Human callback introduction documented: “Hello, this is [first name] calling from Kraft Mortgages about the message you left with us.”
- **Wording polish:** Ordinary live chat question initially caused the model to recite internal assignment/timing restrictions. Website/WhatsApp policies now apply these silently and use a short team reply. VPS policy deployed, syntax/service active; no transfer/routing/recipient changes. New source validation/release recorded in team-intake evidence.
- **Final functional receipt:** 84b79a4e6646e6f092bb60226f2ac46e4271b3db, dpl_tTJ5CS8u5fHnGhRV3ZLvLsYFw7vx READY/www alias/no alias error. Live chat now returns one natural sentence about a Kraft team member following up. Final template approval recheck pending; BUG-087 remains partly fixed. CRM1424f25 pushed. Receipt-only documentation follow-up has identical application code.

## 2026-10-21: Existing Twilio-to-Thinkrr connection reverified

- **Who:** Codex.
- **Goal:** Latest owner instruction explicitly approved connecting the existing Twilio number to Thinkrr, superseding the delayed "keep routing unchanged" response.
- **Done:** Reverified BUG-075/079 without reopening fixed items. Number +1(604)359-5993 already routed to Thinkrr's inbound service and exactly the backend agent used by the successful Julia phone test on October20. Message-only voicemail fallback remains configured. No duplicate import, routing change, credential transfer, SMS/WhatsApp change or new call was needed.
- **Verification:** Live authenticated Twilio API read; matching agent identifier, POST voice route, in-use number and existing signed voicemail-only fallback. Prior successful phone/CRM/owner-notification receipts remain in communications-evidence/verification.md; no new end-to-end call claimed today. Chrome browser connection unavailable; verification used the live Twilio API rather than relying on a stale portal view.
- **Files/commit:** Documentation-only local handoff update; no application code or deployment change. Owner's four existing data modifications preserved.
- **Next:** Connection request satisfied. Existing credential rotation/webhook hardening/other verification follow-ups remain as documented.

## 2026-10-20: Communications repair, message-only Julia and verified owner notification

- **Who:** Codex. Owner explicitly authorized controlled tests, commits, push and live release.
- **Commits:** Website869edd7,5e3eebe,db6624b,f6ac582; CRM4863cf1/8b4dede. Final functional release f6ac582 is READY on www; receipt-only follow-up preserves identical app code. See communications-evidence/production-release.json.
- **Scope:** BUG-073..079/082/084, BUG-026 scraping removal, partial BUG-002 fallback removal and FEAT-002 shared receipt delivery. New open follow-ups: BUG-080 token rotation,081 SMS history/carrier,083 VPS Thinkrr auth/dedupe,085 direct website-receiver authentication. New BUG-080 Twilio token rotation required after plaintext diagnostic exposure; SMS/history/outbox limitations recorded in the communications audit.
- **Done:** Customer/operator WhatsApp routing; durable fast signed intake; website AI fallback for VPS 401; concise safely formatted dated/regional chat; shared rates loader; new Thinkrr inbound Julia agent 21437 and existing Twilio-number assignment; no transfer/booking, signed voicemail-only fallback, automated public-form callbacks disabled. Native /varun form and Twenty business funding replace retired GHL. Manpreet Principal Broker/info@ public contact corrected.
- **Verified:** Controlled phone call completed after asynchronous provisioning, correct message-only conversation in Thinkrr, 632-character transcript in Twenty and delivered owner WhatsApp notification. Signed WhatsApp acknowledgement/dedupe and delivered response. Signed SMS intake, SMTP accepted info@ test; mailbox arrival not claimed. 125 website tests, 3 receiver tests and 3 queue tests pass; isolated staged-tree type/lint/126-page build and 12/12 browser suite passed. Implementation 869edd7 deployed READY; three live inquiry types verified in Twenty. Production env still held the rejected embed; corrected it and cleared unverified Hindi. Final environment rebuild/control check follows. See communications-evidence/verification.md for final release state.
- **Preserved:** Four owner website data edits and CRM owner's pre-existing 34-line notification mirror remain separate. No client called. No credentials placed in new source/report.
- **Final live proof:** Both controlled phone and synthetic browser-audio voice sessions saved transcripts in Twenty and delivered owner WhatsApp notifications. Vercel public embed override corrected/rebuilt. Fresh WhatsApp answer delivered in50 words with dated/plain formatting. Three website inquiry types read back from Twenty with no-call consent. BUG-082 province synchronized; BUG-084 keyboard/quiet styling verified with a mocked SDK regression AND actual published tab focus/muted-gold/no-shadow controls. Final isolated build/lint clean and browser suite13/13. Icon contrast specificity follow-up preserves the same behavior. Credential rotation/auth/outbox limitations remain explicit.
- **Handoff:** [Communications audit](audit-2026-10/communications-audit-2026-10-20.md), mandatory DEVELOPER_GUIDE. Twilio/OpenRouter rotation, Thinkrr webhook authentication/event dedupe, full durable outbox, caller linking/summary/SMS history, mailbox and real Facebook delivery remain explicit follow-ups.

## 2026-10-20: Production release verified and handoff completed

- **Who:** Codex.
- **Commits:** d42ea97337f54f193c3768251d1e846b3263c824 (audit + premium calculator implementation), followed by the release-receipt/CMHC reference correction commit. Both authorized by the owner; main → origin/main → Vercel production.
- **Released:** BUG-061…071; FEAT-019/060 and renewal/early-break scope of FEAT-062. FEAT-061 partly delivered in three shared-shell tools; FEAT-069/070 explicitly remain open. All new engineering/aesthetic rules are in mandatory DEVELOPER_GUIDE.md.
- **Production verified:** Vercel dpl_6yqURBnT5Km64v8GtqW3Nd1aPUj5 READY for exact implementation SHA, www.kraftmortgages.ca alias, no alias error. All 53 live calculator routes HTTP200 with correct canonical/H1; home/directory/rates/sitemap checked. Safe live browser suite 12/12 pass, including actual PDF downloads and 1440/390/320px layout/axe checks. Full local 119/119 tests, clean tsc/lint and isolated 126-page production build recorded in the prior entry. Live evidence: audit-2026-10/premium-release-evidence/live-release.md.
- **Release follow-up:** BUG-072 corrected a draft external CMHC premium link returning 404. UI/guide now point to the official premium PDF linked by the CMHC MLI Select page, HTTP200 verified. No calculator model/input/output changed. This receipt commit is itself deployed by the normal main-branch pipeline; confirm its final SHA via git/Vercel when continuing.
- **Preserved:** Four pre-existing apps/web/data changes remain unstaged, untouched and excluded from deployment. No real leads, calls, WhatsApp messages or paid integration requests were sent by the checks.
- **Next:** Maintain the design contract; future FEAT-069 body migrations and FEAT-070 financed-cost/cash-out expansion must preserve the verified models. Existing owner security/legal/env/real-voice checks remain open in STATUS; this release does not certify them.
## 2026-10-20: Premium calculator system, integrated decision tools and release preparation

- **Who:** Codex.
- **Commit(s):** Release commit pending; base main 006c93a. Owner explicitly authorized committing, pushing and going live. Four existing apps/web/data changes excluded, preserved and not deployed.
- **Goal:** Implement the approved restrained design, simpler mobile experience, one help control, integrated renewal offers and MLI sizing; leave durable aesthetic/engineering instructions.
- **Done:** FEAT-060: scoped premium theme across calculator routes, searchable complete 53-tool directory; shared ivory/ink CalculatorShell for Payment, Renewal and new MLI Deal Sizer; mobile result summary/anchor. One AdvisorHelpDock replaces three launchers; preserves voice stop/park lifecycle, disclosure and explicit start. Added chat close button, focus restoration, voice modal Tab containment and accessible control sizes. FEAT-062: at-renewal quote vs two offers, early-break mode with actual payout penalty, cash fees/retained cashback/clawbacks, shortest locked horizon, interest-based net costs and ending balances. FEAT-019: points → tier → amortization/leverage → premium-inclusive DCR sizing, cash required and rate/NOI sensitivity, standard rental only. Local ungated current-state PDFs in all three shared-shell tools. FEAT-061 partly complete for those tools; contract documented for future migrations. Developer guide is mandatory via AGENTS.md/README; PDF binary Git attributes protect xref offsets.
- **Numeric examples:** $450k/22y lender renewal quote 5.49% vs 4.49%, $1,800 fees/$1,000 retained cashback/$500 clawback, 60 months: payment $2,923.69 vs $2,675.50; true net saving $20,077.18; ending debt $388,939.44 vs $382,453.48. Same-rate amortization extension lowers payment but increases interest and debt, so cannot win on payment alone. New standard rental $20M eligible cost, $1.2M NOI, 100 units/25 affordable for 10 years, 25% NECB improvement, 15% accessible/all visitable/barrier-free commons, 4.5%/50y/1.10x: points capped at 100; base $19M, financed premium $1,097,250, total debt $20,097,250, cash $1,050,000, monthly debt service ~$83,714, DCR ~1.19x. Earlier separate tools did not combine these constraints; the new model includes financed premiums in DCR.
- **Sources:** Official CMHC MLI Select and multi-unit premiums; OSFI uninsured straight-switch guidance checked 2026-10-20. Links in guide/UI. No regulatory table was changed in this implementation phase.
- **Verified:** 119/119 automated tests (2,160 independent payment/inverse/ledger combinations + 75 MLI band/rate/NOI/tier cases); local tsc/lint clean. Isolated archive build with all four data files matching HEAD after Git normalization: 126/126 pages, 86 runtime source files matched to release. Built app 53/53 HTTP200/H1/unique matching canonicals, sitemap includes new tool. Final merged 53-route browser scan: no page errors/axe violations/mobile overflow; five contrast regressions corrected and rechecked. Original 24/24 checks; built-app premium 12/12 including search, economic comparisons, invalid/fractional unit counts, help open/close/focus and voice disclosure without starting a call, current-state PDF bytes/results, axe and 1440/390/320px layout. Additional 136 numeric drafts/bounds plus three toggle cases on the new tools: no non-finite output or browser error.
- **New items:** FEAT-069 (remaining 50 legacy bodies/full result contract), FEAT-070 (cash-out/capitalized transaction costs in integrated renewal). Existing FEAT-058 covers special MLI purposes/surcharges. FEAT-006 browser CI still open.
- **Handoff:** Shared styling applies to all calculators; only three bodies are fully migrated to CalculatorShell. Renewal assumes same principal and cash-paid costs; no cash-out. MLI supports standard rental/NECB unit-based commitments, not other-shelter/non-residential/RHFAC/NBC paths. Taxes on premiums, application fees, construction carry/reserves must be included separately. No real leads/calls/messages, production traffic stress, live backend certification or full manual accessibility certification. Local Firebase is unconfigured and uses existing mock blog fallback. Final live receipt will be added after Vercel confirms the pushed SHA.
## 2026-10-20: All-calculator audit, correctness fixes and premium design specification

- **Who:** Codex.
- **Commit(s):** Uncommitted on main, base HEAD 006c93a. No push/deployment. Owner changes in four apps/web/data files preserved.
- **Goal:** Test every calculator, stress the math and inputs, fix demonstrated defects, and deliver complete premium design/product recommendations.
- **Done:** BUG-061…071 fixed; BUG-038/057 partly repaired for calculator pages; Toronto Closing Costs portion of FEAT-021 delivered. Shared finite input validation/accessibility, stable annuities/final payment, economic refinance recovery, user rate persistence, conventional renewal pricing, purchase/MLI eligibility, GDS/TDS sizing, safe scenario storage and construction surplus. Type augmentation leaves generated lender data intact. Added reusable browser audit scripts, a 52-route report, evidence and an interactive design concept using a compiled copy of the shared engine. Bounded accelerated-payment simulation to prevent non-UI runaway calls; softened an unjustified B-vs-equity best-option verdict.
- **Numeric before/after:** Commercial $400k at 5.75%/22y → 4.79%/25y, costs $13,870: recovery 37 → 48 months; five-year payment-based $8,863 → true net interest savings $3,167.70. MLI default 15% target margin: ~$1,388 rent/13.04% achieved → ~$1,419/15%. Home-equity example $120k income, $450 monthly housing costs, no debts, 4.69%/25y: capacity $579,703.75 → $506,323.53. HELOC monthly room $1,500 TDS-only → $1,200 with GDS ($10k income, $2,300 mortgage, $400 housing, $200 debt). Toronto first-time $700k: net LTT $6,475 provincial-only → $12,475 combined. Final-payment example $1k/12%/$175 monthly: interest $33.9768 → $34.0474. Construction $500k budget/$550k funding: remaining −$50k → $0 and separate $50k surplus.
- **Rule sources:** CMHC mortgage insurance and purchase/amortization guidance, CMHC MLI Select and premium grid; OSFI MQR; City of Toronto MLTT. Links and assumptions are in the report. No regulatory tax/premium table was changed in this pass.
- **Verified:** 109/109 tests, including 2,160 independent-ledger combinations; final 52/52 local routes HTTP 200, zero page errors, zero final axe violation nodes and no measured horizontal overflow at 390px; 24/24 targeted assertions/visual captures; lint 0 warnings/errors; final explicit type check 0 errors; final production build exit 0 (125 pages). Built-app smoke: 52/52 routes 200 with matching unique canonicals/H1s and 6/6 focused browser regressions.
- **New items logged:** BUG-061…071; FEAT-060…068. FEAT-006 now includes local scripts/stress coverage; browser CI is still open. Full report: audit-2026-10/calculator-premium-audit-2026-10-20.md.
- **Handoff:** Local fixes only; no production traffic stress or real submissions/calls. Remaining model limits and owner-dependent integrations/security/legal tasks are explicit in the report. Design system/new calculators are recommendations, not shipped capabilities. The initial sweep ran while fixes were under way; use final merged evidence for final accessibility status, not a percentage improvement against a pristine baseline.

## 2026-10-13/14: Round 2 — fix everything fixable, clean-up, ship to production

- **Who:** Claude Code (Opus 5.5) as orchestrator + 5 parallel agents (ai-voice, backend, frontend-seo, calc-res, calc-specialty).
- **Commit(s):** `a2030ab` (round-1 checkpoint), then the round-2 commit and data-refresh commit on branch `audit/2026-10-fixes`, fast-forwarded to `main` and pushed (production deploy). See `git log`.
- **Owner decisions this session:** ship straight to production; AI auto-call ONLY when the person ticks the consent box; delete unused code, retire the MLI microsite, untrack secret files. The owner offered a Vercel token in chat — it was **not used** (credentials pasted into chat aren't used; owner told to revoke it). The Vercel connector lacks env-var permission (403), so env vars remain an owner task.
- **Done:** see FINDINGS §0 (statuses for BUG-001…060) and FEATURES status table. Highlights:
  - Dependencies: Next 14.2.35, jsPDF 4.2.1, sanitize-html; removed 13 unused deps + 3 old AI SDKs; pnpm-only deploy; `package-lock.json` removed.
  - Compliance: consent boxes on all forms, consent-gated AI calls with stored evidence, recipient-local CRTC calling window, privacy policy disclosures (legal review pending).
  - Security: blog HTML sanitized end-to-end, BDM contacts redacted, CSP Report-Only, CRM webhook secret header, Facebook dedupe, Firestore rules file.
  - Data: live feed fixes (mislabelled private seconds, serial dates); found the root cause of the `isDormant` build break in `Hermes Agent/enrich_appraisal_legal_all_lenders.py` and fixed its template (backup kept).
  - Calculators: live-rate defaults everywhere, BUG-053 gaps, constants verified against primary sources, PDF/lead capture on commercial + MLI tools.
  - SEO: 13 hub calculators + MLI pages get their own canonicals; sitemap complete; WebP blog images.
  - Clean-up: ~60 dead files deleted (import-graph verified), microsite retired, strays removed/moved.
- **Verified:** `tsc` 0 errors; `next lint` 0 errors / 0 warnings; `pnpm test` 98/98; `next build` OK (125 pages); local `next start` smoke test of 31 routes (all expected codes: 200s, 308 redirects, 404 for removed pages, `/admin` 503 until its env vars are set); browser check of homepage, payment calculator (correct $3,793/mo on $700k @ 4.29% / 25y), footer licences. Production deploy `dpl_3FZQxeb6DyPsUXmz2fLjUFtTEbYo` (commit `6fa4639`) live ~150 s after push and verified on www.kraftmortgages.ca (routes, headers, rates API). Apex redirect still 307 (owner, Vercel Domains).
- **New items logged:** BUG-054…060; FEATURES status table.
- **Left in progress / handoff notes:**
  - Owner checklist in STATUS.md (env vars, key rotation, Firestore rules, FB consent question, apex redirect, legal review).
  - Test a real Thinkrr call (close button relies on Thinkrr internals).
  - Next engineering: FEAT-003 (durable rate limits), FEAT-002 (unified lead ingestion), FEAT-009 (tool calling), FEAT-018 remainder, BUG-038 remainder, Playwright smoke tests.

## 2026-10-12: Full codebase audit, fixes, and developer log

- **Who:** Claude Code (Opus 5.5), acting as orchestrator, plus 7 parallel area agents: calc-res-a, calc-res-b, calc-specialty, ai-voice, backend, frontend-seo, platform.
- **Commit(s):** uncommitted (base `891d870`). The owner's data refresh in `apps/web/data/` was already uncommitted before the session.
- **Goal:** The owner asked for:
  - an audit of the entire codebase
  - a list of new features to add
  - a find-and-fix pass on all flaws and mistakes, "including the calculators"
  - a developer log that lets any future agent pick up where this one left off
- **Done:**
  - Created `DEVLOG/` (README protocol, STATUS, FINDINGS, FEATURES, SESSIONS) and 7 detailed audit reports in `DEVLOG/audit-2026-10/`.
  - About **200 fixes**, summarised in FINDINGS.md §3:
    - ~93 calculator fixes. Major ones: required-income % ÷ 12; down payment and CMHC rules; BC first-time PTT exemption; refinance break-even; negative interest in 3 calculators; refi-vs-HELOC; rent-vs-buy; port-vs-break IRD; commercial refinance; MLI Select tiers and premium grid; HELOC; debt consolidation; alternative income; construction draws; Canadian semi-annual compounding everywhere; new `lib/calc/landTransferTax.ts`. The AI chat calculators now match the web calculators.
    - Security:
      - Twilio toll-fraud endpoint.
      - Unsigned Twilio callback (SSRF).
      - Unauthenticated pipeline/cron/admin routes.
      - `mli-proxy` path traversal.
      - Public `/admin` lead data.
      - Admin list leak.
      - Contact-form abuse.
      - Facebook webhook fail-open.
      - Rate limits on paid AI endpoints.
      - Security headers.
    - Reliability: silent lead loss; three conflicting Firebase initialisers; the AI content pipeline could never complete; chat lender resolver hijacking ordinary questions.
    - SEO/compliance: homepage canonical inherited by ~25 pages; robots/sitemap/JSON-LD fixes; licence footer on ~100 pages; AI disclosure and recording notices; unsubstantiated "lowest rate / guarantee" wording; stale $1M down-payment rule in city FAQs.
    - Platform: complete `.env.example` (72 vars), CI that actually type-checks, lint 172 errors → 0 (CI lint now blocking).
  - Orchestrator integration pass:
    - `isDormant` added to the interface (approved by the owner mid-session).
    - Fixed a `rate-tools.ts` compareRates crash plus compounding.
    - Dead links in the AI navigation tool and the blog ingest pillar map.
    - Metadata for `/calculators` (server page + `CalculatorsHub.tsx` client component), `/qualify`, `/mli` and all MLI pages.
    - Removed duplicate nav on 5 MLI pages.
    - Footer on all calculators, MLI pages and service hubs.
    - Service-hub JSON-LD and og:image fixes.
    - Escaped 171 JSX entities.
  - Feature backlog: 59 items (FEAT-001…059) prioritised P0–P2.
- **Verified:**
  - `tsc` 0 errors.
  - `next lint` 0 errors (2 warnings).
  - `next build` succeeded (135 static pages).
  - All calculator verification suites re-run against the final combined code and passing. They are throwaway scripts in the session scratchpad, not in the repo; FEAT-006 ports them.
  - **No browser/visual verification was done.**
- **New items logged:**
  - BUG-001…053 (open items; IDs 001–006, 014, 015, 027, 028 and 036 need the owner).
  - FEAT-001…059.
- **Left in progress / handoff notes:**
  - Nothing is committed. Keep the audit work and the owner's data refresh in separate commits. Read BUG-028 before committing the data file.
  - **Deploying will change behaviour** (see STATUS.md "Behaviour changes"). In particular, `/admin` returns 503 until `ADMIN_BASIC_AUTH_*` is set, and the Twilio callbacks need `TWILIO_AUTH_TOKEN`.
  - The most urgent owner items are key rotation (BUG-001/002) and env vars (BUG-006).
  - The most valuable next engineering steps are a visual QA pass, then FEAT-006 (tests), FEAT-007 (live-rate defaults), FEAT-003 (durable rate limits) and FEAT-002 (unified lead ingestion).
  - `CLAUDE.md`'s status sections are stale. A pointer to this DEVLOG was added at its top; `AGENTS.md` was created for non-Claude agents.
