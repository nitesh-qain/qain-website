# Competitor Research Report — 2026-12-07

Third full monthly audit (second run under the weekly-fire/first-Monday-only schedule). Procedure followed per [COMPETITOR-RUNBOOK.md](../COMPETITOR-RUNBOOK.md).

## Environment note

Direct `WebFetch` to every peer domain (bugraptors.com, indium.tech, impactqa.com, thinksys.com, kiwiqa.com.au, crestechglobal.com) was blocked again this round by this session's network policy. All peer research below was done via `WebSearch` (which does live-fetch and summarize pages server-side) plus third-party aggregators (Clutch, GoodFirms, G2, Crunchbase, ZoomInfo, casestudies.com) — reliable for headline changes and page *existence*, but not a full manual page-by-page crawl. Flagging again, as in the 2026-11-02 report, for a future run with working `WebFetch`.

## Peer list changes

No peer dropped below the India-run / real-US-presence bar this round — all 5 active peers (BugRaptors, Indium, ImpactQA, ThinkSys, KiwiQA) are still live. But drift continued or worsened on three of them:

- **Indium** — acquired a majority stake in **Experion Technologies** (Oct 2024, a product-engineering firm, ~$150M revenue target, headcount toward ~5,000), pushing further into automotive/insurance/mining/transportation product engineering and further diluting the QA-led identity already flagged in October. Also: no ISO certification evidence found for Indium the services company (search results for "Indium ISO" return an unrelated materials company) — a real certification gap versus BugRaptors/ThinkSys. Content is fragmented across indium.tech, the legacy indiumsoftware.com, and third-party casestudies.com.
- **ImpactQA** — their own contacts page (impactqa.com/contacts/) now lists only New York, Houston, and London under "Our Presence" — **no India office listed at all** in that first-party list. This is the strongest India-drift signal of any of the 5 peers; leadership is still India-based per third-party profiles, so it stays a positioning flag, not a disqualifying one. Also notable: **impactqa.com/llms.txt exists and is live** — the first confirmed `llms.txt` found among the 5 peers — pointing to two named proprietary AI platforms ("FALCON" test automation, "NeX-AI" AI-driven test-data/insight tooling). QAInfinity already has an equivalent named-product signal (Loopsy), and `/llms.txt` is already a planned (low-priority) item in `PLAN.md`'s backlog — no new idea needed here, just confirmation the pattern is worth eventually doing.
- **KiwiQA** — third-party HQ listings now actively *conflict* rather than just lean toward Sydney: Clutch lists HQ as Bella Vista, Sydney NSW; BuiltIn and Bitscale list Ahmedabad, India as HQ. Founder Niranjan Limbachiya is still cited everywhere as founder/CEO (no leadership change). The Buffalo, NY US address couldn't be reconfirmed via search this round — **flagged as unconfirmed, not confirmed-gone.**
- **ThinkSys** — structurally unchanged (still Sunnyvale-HQ-framed, Noida delivery). However, the previously-assumed `/faqs/` page and "QA ROI Calculator" could not be reconfirmed this round — **flagged as unconfirmed, not confirmed-gone**; treat as "may have been removed or restructured" until a direct check. New finding: a `/success-stories/` hub with named clients and specific headline metrics (Autofluencer, DentScribe, Rise Pay, StackSports, etc.) is more extensive than previously documented.
- **BugRaptors** — no structural change. One unconfirmed third-party leadership mention (a "Yashu Kapila" cited as CEO by one directory) — not independently confirmed, not actionable, noted for awareness only.

**Cigniti-replacement search:** re-checked **CresTech Global Business Solutions** a third time — third-party sources (ZoomInfo) still show only India addresses/phone numbers; no US office or entity surfaced. Exclusion stands. A new, not-yet-vetted candidate surfaced incidentally: **Aspire Systems** (Chennai-origin, claimed San Jose, CA office, per third-party "Top Testing Companies in USA" listicles) — flagged for a full vetting pass next audit, not promoted to the verified list yet. List stays at 5 verified peers.

## New ideas proposed this run

| # | Idea | Priority | Fit | Impact | Effort |
|---|---|---|---|---|---|
| 13 | "QA Process Maturity Assessment" as a second, earlier-funnel self-assessment tool (BugRaptors runs `/qa-process-maturity-assessment`) — distinct from the existing Release Readiness Assessment (one release) and the pricing estimator (cost); targets a visitor asking "is our QA process any good," who has nowhere to land on qainfinity.com today. Reuses the Release Readiness Assessment's quiz/scoring pattern, so it's cheap to build. | 10 | 5 | 4 | M |

Just the one — nothing else surfaced this round that QAInfinity doesn't already have, already has planned, or would require inventing a capability/claim it doesn't hold (e.g., ImpactQA's and ThinkSys's named-client case-study pattern is already matched by QAInfinity's own named clients — MPL, Angara, QualityLabs, Creatiosoft — so that's not a gap).

## Still awaiting your call

From **2026-10-05**, two rows are past their parked review date and should get a look:
- **#6** (Clutch/GoodFirms review-platform presence) — parked until 2026-11-30, now past due.
- **#9** (video testimonials from named clients) — parked until 2026-11-30, now past due.

From **2026-11-02**, three rows remain `Proposed`:
- **#10** "How to evaluate a QA outsourcing partner" buyer's-guide post
- **#11** Downloadable gated PDF lead-magnet guide
- **#12** Formal ISO 27001-style certification badge (blocked on a Prerequisite — no certification exists yet)

**Worth flagging on #10 specifically:** the daily SEO agent's W6 Mon task (PR #30, merged 2026-12-04) shipped `/faq/` *plus* a post, "How to Choose a QA Outsourcing Company: A Buyer's Checklist" (`blog/how-to-evaluate-offshore-qa-partner-buyers-checklist.html`), which covers substantially the same ground idea #10 proposed — an honest buyer's evaluation checklist, not a self-ranking listicle. This wasn't routed through the `Approved` → task flow (it was bundled into the FAQ task per the Phase 6 plan), so row #10's `Status` cell is left as `Proposed` rather than changed here — that disposition call belongs to you — but it's flagged clearly so it doesn't sit stale: you may want to mark it `Turned into task` pointing at PR #30, or `Skip` as already covered, whichever better reflects what you want tracked.

Everything else from the first and second audits has already been dispositioned (Approved/Skip/Merged/Turned into task/Parked — see the change log). No rows are silently aging without a decision beyond the ones listed above.

## This run's new rows

- **#13** — `Proposed`, awaiting your call.
