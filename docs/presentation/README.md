# Presentation Guide — Proposal Discussion (Sprint 0)

> **Update (1 Dec 2026, Project Team Leader):** the Proposal phase is completed: the Proposal Document, the Presentation and the 10% PoC were submitted and the Proposal Discussion was passed. This page is kept as the record of that phase; its status lines are the dated 25–27 Oct snapshot. The current phase is SRS & SDD ([PROJECT_STATUS.md](../../PROJECT_STATUS.md)).

Deliverable 2 of 3 ([../SPRINT_0.md](../SPRINT_0.md)). Jira: `CQP-17` … `CQP-21`.

> **Status (25 Oct 2026):** not started. No slide exists yet. The slide titles and order below are the university's prescribed structure as summarized by the project owner from the official instructions; the university material itself is private and not in this repository.

## 1. Fixed rules

- **Exactly 15 slides**, in the prescribed order and with the prescribed titles.
- Everything is in **English**: slides, speaker notes, the demo explanation, rehearsal and answers to the committee.
- The **live demo (PoC)** follows **Slide 15** as a separate component ([../poc/POC_KICKOFF.md](../poc/POC_KICKOFF.md)).
- **Formal attire** is mandatory for every presenter.
- Every number, study and claim on a slide must come from the finished Proposal Document and its real evidence. ClearQuery has **no results**: Slide 13 presents *planned* evaluation only.
- Slide 12 uses the approved [System Overview v6](../../assets/System-Overview-3840x2160-v6.png) **unchanged**. A separate detailed flow figure is allowed; the v6 image itself is never edited.

## 2. Slide structure and ownership

| # | Official slide title | Content source | Owner | Jira |
|---|---|---|---|---|
| 1 | Title Slide | Official title, team, supervisor, MIU | George | `CQP-20` |
| 2 | Motivation & Context | Introduction (`CQP-15`) | Sayed | `CQP-18` |
| 3 | Problem Statement | Silent semantic errors; Introduction and Section VI-A | Amr | `CQP-17` |
| 4 | Objectives | RQ and objectives baseline (`CQP-2`) | Amr | `CQP-17` |
| 5 | Research Questions | RQ1–RQ5 (`CQP-2`) | Sayed | `CQP-18` |
| 6 | Research Data Extraction & Synthesis | Protocol, PRISMA, Table I, Tables II–III (`CQP-12`, `CQP-13`, `CQP-14`) | Abdelrahman | `CQP-19` |
| 7 | State of the Art (RQ1) | Section III-A (`CQP-7`) | Sayed | `CQP-18` |
| 8 | Methods and Tools (RQ2) | Section III-B (`CQP-8`) | Abdelrahman | `CQP-19` |
| 9 | Market & Tools Overview (RQ3) | Section III-C (`CQP-9`) | George | `CQP-20` |
| 10 | Identified Gaps & Biases (RQ4) | Section III-D (`CQP-10`) | Abdallah | `CQP-21` |
| 11 | Conceptual Framework & Future Opportunities — Proposed Directions (RQ5) | Short RQ5 answer and VI-B inputs (`CQP-11`), Discussion (`CQP-15`) | Abdallah | `CQP-21` |
| 12 | Proposed Solution Overview Diagram | v6 diagram; Section VI (`CQP-16`) | Amr | `CQP-17` |
| 13 | Evaluation & Metrics | Planned P2 vs P4 evaluation and metrics ([../SPECIFICATION.md](../SPECIFICATION.md) §15) | Abdelrahman | `CQP-19` |
| 14 | Positioning & Expected Contributions | Section VI-D/E (`CQP-16`) | Amr | `CQP-17` |
| 15 | Conclusion | Conclusion (`CQP-15`) | Sayed | `CQP-18` |
| — | Live demo / Proof of Concept | `CQP-22` … `CQP-26` | Amr (integration) + all | `CQP-22` |

Per-task summary:

- **`CQP-17` Amr:** Slides 3, 4, 12, 14.
- **`CQP-18` Sayed:** Slides 2, 5, 7, 15.
- **`CQP-19` Abdelrahman:** Slides 6, 8, 13.
- **`CQP-20` George:** Slides 1, 9 and integration of the full 15-slide deck (blocked by `CQP-17`, `CQP-18`, `CQP-19`, `CQP-21`).
- **`CQP-21` Abdallah:** Slides 10, 11 and discussion preparation (Q&A bank, readiness checklist, 9 Nov rehearsal).

## 3. How the deck is produced

1. **Master deck** lives in the University Drive (`04-Presentation`), not in this repository. George sets up the master early so owners draft directly in it.
2. Each owner drafts their slides **after** the matching document section has real content, and writes **English speaker notes** for each slide.
3. Slide 13 must use the P2 and P4 definitions exactly as written in [../SPECIFICATION.md](../SPECIFICATION.md) §15.1, labelled as planned evaluation. No numbers that look like results.
4. George integrates the deck (`CQP-20`) and checks titles, order, terminology, figure consistency and that the slide count is exactly 15.
5. Abdallah (`CQP-21`) runs the Q&A bank and readiness checklist, including the formal-attire confirmation.
6. **9 Nov rehearsal:** full English run-through with timing, live demo on the presentation laptop, venue network check and the contingency plan.

## 4. Review checklist (before 8 Nov)

- [ ] Exactly 15 slides with the official titles in the official order.
- [ ] All text and notes in English.
- [ ] Every study, number and tool claim traces to the Proposal Document and its sources.
- [ ] No ClearQuery result is presented as achieved; Slide 13 says "planned".
- [ ] v6 diagram used unchanged on Slide 12.
- [ ] Demo transition after Slide 15 rehearsed, with the typed-input fallback.
- [ ] Formal attire confirmed for all presenters.

These boxes are completed by the humans who did the check, not by an AI agent.
