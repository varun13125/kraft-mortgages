# ElevenLabs options for Kraft Mortgages

Reviewed 2026-11-08. Research and recommendation only; no agent, routing, account, subscription, credential or production application change. Existing integration facts below come from source and October21 receipts, not a new live systems audit. FEAT-071 tracks a proposed pilot; FEAT-072/073 track distinct future capabilities.

## Recommendation

**Owner correction, November8:** there is no actual usage from any channel. The owner prefers ElevenLabs' newer voice realism and multilingual capability. Treat this as a fresh implementation decision, not a migration of an active audience or a cost-saving exercise against established traffic.

Recommend ElevenLabs as the target platform for the next Julia build. Keep the existing Twilio number and Twenty CRM on the VPS. Build and verify website message intake and phone routing before launch; a prolonged comparative Thinkrr pilot is unnecessary with no current usage. Keep team-based language, AI/recording disclosure and human-controlled follow-up. No transfers, autonomous bookings, public-form callbacks or round-robin assignment.

Choose the self-serve developer route for the initial build. The enterprise route is relevant only if contractual support, residency, scale or procurement requirements justify it. The owner's voice-quality preference is a valid selection criterion; connection and delivery checks remain launch acceptance tests, not a reason to delay platform selection. Current official model documentation lists Eleven v4 Turbo for real-time speech with90+ languages including English, Hindi and Punjabi; select an available agent-compatible real-time model and validate actual caller capture. [Current models](https://elevenlabs.io/docs/overview/models).

Source page: [the actual destination of the owner's Google share link](https://join.elevenlabs.io/agents/v6). Its two routes are self-serve development and vendor-supported enterprise implementation. Quick agent setup is not a completed CRM/notification integration.

## Existing architecture to preserve

- Julia takes short messages for the Kraft Mortgages team. A team member follows up; she does not promise Varun or another named responder.
- Twenty on the VPS is the brokerage CRM. Existing notifications are owner WhatsApp, Discord and provider email; Telegram is not the recorded destination.
- October21 controlled phone test reached Twenty and provider email at info@kraftmortgages.ca. A WhatsApp owner alert failed63016 outside its session window; a voice-specific template was submitted. Its approval/delivery status has **not been rechecked on November8**.
- BUG-083 covers actual VPS voice receiver authentication, deduplication and durable delivery. BUG-085 covers website receiver authentication. These backend defects must be repaired independently of the voice vendor.
- The website Thinkrr integration currently wraps vendor DOM, observes its rendered toggle, adds keyboard behavior, parks the widget and clicks vendor controls to stop sessions. An SDK-controlled interface is an opportunity to reduce this dependence; this is a source-based inference, not an ElevenLabs reliability benchmark.

## Possibilities ranked for us

| Opportunity | Practical customer or team benefit | Recommended timing |
| --- | --- | --- |
| Julia message concierge | Calm, brief message intake on website/phone, clear end state, preferred contact method | Pilot first; same role as today |
| Structured message record | Extract name, callback details, intent, province, preferred response window/time zone, language and message; validate before CRM writes | Include in pilot, optional questions only |
| Owner-controlled team queue | A person selects/acknowledges a callback task in Twenty; owner sees unassigned, pending and completed work | High-value separate workflow, FEAT-072 |
| Multilingual intake | Evaluate English first, then Punjabi/Hindi using real names, digits and mixed-language mortgage terms | Controlled language trials, linked to FEAT-051 |
| Branded voice/text website panel | One existing guidance launcher, restrained gold/ink UI, readable transcript, clear start/mute/end states and permission failure recovery | Pilot interface |
| Voice explanation of calculators | Explain a saved payment, renewal or MLI scenario using exact engine inputs/results | Later, FEAT-073; expands message-only role |
| Renewal follow-up programme | Consented maturity reminders linked to our renewal comparison and human follow-up | Later, FEAT-023; no automatic calling implied |
| Internal staff assistant | Authenticated retrieval of approved lender criteria/process notes to prepare human follow-up | Later, separate access controls and source freshness |
| WhatsApp voice notes | Receive a voice note and respond in text or voice, with the same message context | Separate feasibility/migration decision |

ElevenLabs supports structured post-conversation extraction, custom website interfaces, telephony and agent testing. The team queue, Twenty adapter, reliable notification delivery and calculator tools are **our integrations to build**, not bundled outcomes. Extraction is model-generated and may omit or mishear details; store unknown values and confirm important contact information with the caller. [Extraction](https://elevenlabs.io/docs/eleven-agents/customization/agent-analysis/data-collection), [widget/SDK customization](https://elevenlabs.io/docs/eleven-agents/customization/widget).

## Proposed flow

Website visitor or phone caller → Julia takes the message → authenticated VPS receiver durably records it → validated Twenty message/task → existing owner alerts → owner or authorized team member chooses and completes follow-up.

The owner can manage the queue from any time zone. Ask the caller's preferred contact window/time zone only when useful; do not reveal internal staff locations or promise an unconfirmed appointment. A team member can say: “Hello, this is [first name] calling from Kraft Mortgages about the message you left with us.”

Use the vendor conversation ID for replay protection; do not use the telephone number alone as a dedupe key. Persist before acknowledging a webhook, queue downstream writes, record separate sink receipts and retry failed destinations independently. Keep client information out of WhatsApp alert previews when a CRM link will suffice. A provider callback returning200 is not proof of a CRM write or delivered notification.

ElevenLabs documents HMAC-signed post-call events, structured analysis and optional retries. These provide useful primitives; they do not substitute for our receiver/outbox. [Post-call events](https://elevenlabs.io/docs/eleven-agents/workflows/post-call-webhooks), [retry behavior](https://elevenlabs.io/docs/eleven-api/resources/webhooks).

## Number and WhatsApp migration boundaries

Our +1(604)359-5993 number can remain at Twilio. ElevenLabs supports connecting existing purchased Twilio numbers; this is not a requirement to replace the public number. Before cutover, compare voice, fallback, SMS and WhatsApp configuration with a saved baseline and choose the narrowest suitable voice integration. A second runtime cannot be assumed to handle the same inbound phone route concurrently. [Native Twilio integration](https://elevenlabs.io/docs/eleven-agents/phone-numbers/twilio-integration/native-integration/), [server-controlled call registration](https://elevenlabs.io/docs/eleven-agents/phone-numbers/twilio-integration/register-call).

Treat native ElevenLabs WhatsApp as a separate project. Current documentation says a number registered through another WhatsApp provider cannot simply be imported alongside that provider; native human handoff is also listed as unavailable/coming soon. This may disrupt our existing Twilio and Discord staff-reply arrangement if migrated carelessly. Documentation mentions SIP as a possible voice-only path when an existing provider exposes it; that is not proof that our current setup offers it. Do not import the production WhatsApp number as a trial. [WhatsApp capabilities/limits](https://elevenlabs.io/docs/eleven-agents/whatsapp), [multi-provider FAQ](https://elevenlabs.io/docs/eleven-agents/whatsapp/troubleshooting).

Switching vendors does not remove Meta's template, session-window or calling-permission requirements. WhatsApp voice-note support is interesting, but it does not resolve the recorded owner-alert failure automatically.

## Voice quality, language and premium design

Prioritize clear pronunciation, short replies, comfortable pacing, interruptions, caller name/contact readback and calm failure handling. Use a professional brand voice; a clone of the owner is unnecessary for generic team representation. Keep the existing single help launcher and accessible start/end controls. Avoid a second floating widget, animated sales avatar or decorative voice orb that competes with calculators.

Punjabi and Hindi are candidates, not verified end-to-end capabilities for Kraft. Speech model support is not equivalent to accurate recognition, code-switching, agent configuration or reliable phone audio. The marketing page advertises automatic language switching, while the language guide contains both detection configuration and a statement about fixed language selection. Test the exact model/channel/configuration instead of promising seamless switching. [Model language list](https://elevenlabs.io/docs/overview/models), [language configuration](https://elevenlabs.io/docs/eleven-agents/customization/voice/customization/language).

For future financial explanations, call the existing engines in apps/web/lib/calc and the maintained dated rate service. The language model should explain returned results, never invent an annuity calculation, eligible rate, approval or rate hold. MLI estimates must retain commercial assumptions, separate base proceeds/premiums and state exclusions. This is a deliberate future expansion of Julia's role, not part of the message-intake pilot.

## Cost and procurement

Monthly public pricing reviewed November8: Free15minutes; Starter$6/75minutes; Creator$22/275minutes; Pro$99/1,238minutes. First-month promotions are not recurring prices. Published additional call usage is$0.08/minute; exceeding concurrency can invoke higher burst pricing. LLM charges and external Twilio charges are separate, as are applicable taxes and WhatsApp/Meta charges. Verify checkout currency, plan and current terms before purchase. [Live pricing](https://elevenlabs.io/pricing/agents).

Owner reports zero usage. The earlier100calls ×2minutes =200minute example is hypothetical capacity planning, not observed traffic or a volume forecast. There is no traffic-based reason to buy a larger plan now. Use a small allowance for controlled setup checks; upgrade when actual usage warrants it. Future total cost includes browser voice, LLM usage, telephony, overages, tools and maintenance. No subscription purchased in this review.

Data/privacy terms may matter more than the small-plan price. Published default storage is in the US; isolated EU/India/Singapore residency is Enterprise. No Canadian isolated region was established in the reviewed documentation. Selected storage region does not necessarily constrain all processing/subprocessors. Review recording disclosures, retention/deletion, DPA, model providers and least-privilege CRM access before real borrower use. Keep intake minimal; no SIN, banking credentials or document upload in the pilot. [Residency documentation](https://elevenlabs.io/docs/overview/administration/data-residency).

## Pilot and decision gates

1. Build a private website preview using synthetic scenarios and controlled contacts. Keep existing public routing. Use a separate agent/configuration, no production CRM write access and mocked downstream systems initially.
2. Verify team wording, optional contact fields and concise completion; test English and then chosen languages, interruptions, silence, noisy calls, spelled email/phone numbers, microphone denial, network loss and closing during connection.
3. Test signed/replayed events, duplicate events, CRM timeout, invalid extraction, notification rejection and recovery. Confirm no false saved/delivered claims. Use HMAC timestamp validation, a durable local record and independent sink retries.
4. Repeat simulations to measure consistency; run controlled real browser/phone checks for audio and transport. Simulations do not certify microphone, carrier or end-to-end delivery. Measure message accuracy, connection failures, latency, interruptions and delivery success. No existing traffic baseline or comparative vendor bake-off is required; owner confirms zero usage.
5. Only after owner selection and passing gates, plan a reversible voice-only Twilio cutover. Retain working voicemail fallback, verify SMS/WhatsApp unchanged and test rollback. No transfer/booking/outbound tools should be attached.

Suggested pilot acceptance targets (engineering targets, not vendor promises): zero prohibited transfers/bookings/financial promises across the regression set; all controlled messages persisted once with traceable identifiers; every downstream failure visible and recoverable; contact details confirmed or explicitly unknown; close/end terminates the session; actual tested target devices/languages work; measured operating cost acceptable. [Testing framework](https://elevenlabs.io/docs/eleven-agents/customization/agent-testing), [versioning](https://elevenlabs.io/docs/eleven-agents/operate/versioning).

Proceed with the pilot only as a separately authorized implementation. This review does not authorize live routing migration, new notification recipients, automated callbacks, credential sharing or subscription purchase. Current Thinkrr configuration and external services were not modified or retested.
