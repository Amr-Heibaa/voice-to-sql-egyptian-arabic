# SRS & SDD Diagrams

Working diagrams for the SRS & SDD technical document (Chapter 3). They are drawn from [SPECIFICATION.md](../SPECIFICATION.md) and are **planning artifacts, not evidence of implementation**. If a diagram and the specification disagree, the specification wins; report the difference instead of silently changing either.

| File | What it is |
|---|---|
| [use-case/ClearQuery_UseCase.drawio](use-case/ClearQuery_UseCase.drawio) | Editable source of the system use case diagram (open in draw.io: File → Open from → Device) |
| [use-case/ClearQuery_UseCase.png](use-case/ClearQuery_UseCase.png) | Exported image of the same diagram |
| [SEQUENCE_DIAGRAM_GUIDE.md](SEQUENCE_DIAGRAM_GUIDE.md) | Starting notes for whoever draws the sequence diagrams: what the use case leaves out on purpose and what each sequence diagram should show |

## Use case diagram: how it was made

- **One diagram for the whole system**, as 10 of the 11 GP 2025/26 Software samples did, with one colour per area (Access, Ask Data and refinement, Saved reports, Schema Design, Live Database Management, Administration) and a legend, like SWE01.
- **Actors:** User, Designer and Admin (each includes the level below, drawn as generalization, FR-20); Speech model and Language model as external «system» actors.
- **35 use cases, 21 «include»/«extend» relations.** «include» = always happens (arrow from the base to the part). «extend» = happens only if the condition in brackets holds (arrow from the extension to the base).
- **Merged and trimmed like the samples:** internal steps (translation, guards, audit, context loading, the Live Database second confirmation and rollback) are not separate ovals; they belong in the sequence diagrams and the FR tables. See [SEQUENCE_DIAGRAM_GUIDE.md](SEQUENCE_DIAGRAM_GUIDE.md) §3.
- **Voice input:** one *Speak input* use case extends every typed entry point. This follows **D-49** (voice input everywhere), which is in pull request #15 and **not merged yet**; if D-49 is not accepted, the voice branches to Schema Design and Live Database Management must be removed.

### Deliberately not in the use case (team decisions, 7–8 Dec 2026)

| Item | Spec source | Why it is not drawn |
|---|---|---|
| Benchmark runner (FR-12, M8) | §15, Q08.11 | A research CLI run by the team, not a hub function |
| CSV/XLSX import by the operator (FR-13, M1) | §10.1 | The team decided to leave it out of the use case; FR-13 stays in the specification |
| Report templates (FR-21) | §12.4 | Deferred beyond the MVP (D-42) |
| Metadata governance (catalog change requests) | §12.1 ("proposed") | No functional requirement |
| Run/QA view | §18.1 screen 5 | A team-only screen, not a user goal |

### Status

Drafted with AI assistance on 7–8 Dec 2026 from the specification through D-48 plus the proposed D-49. It still needs the team's review before it goes into the technical document.

Architecture diagrams (D-50: academic Figure 4.1 and the ten detailed views) are in [../architecture/diagrams/](../architecture/diagrams/); this folder keeps the use-case and sequence diagram work.
