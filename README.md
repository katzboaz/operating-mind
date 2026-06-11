# Operating Mind — The Organizational Intelligence OS

A full SaaS offering concept enabling mid-market and enterprise companies to move from hierarchical (org-chart) coordination to intelligence-layer coordination. Built on ideas from Block's *From Hierarchy to Intelligence* and Boaz Katz's world-model essays (*From World Model to Domain Intelligence*, *The Intelligence You Bring to Work*, *Where Intelligence Collaborates*).

## What's here

| Path | What it is |
|---|---|
| `site/index.html` | Marketing website — positioning, 2,000-year hierarchy timeline, 4-layer architecture, 6 modules, migration path, pricing, FAQ |
| `app/index.html` (+ `styles.css`, `app.js`) | Working product demo — simulated company "Northwind Robotics" (850 employees) |
| `architecture/index.html` | Interactive reference architecture — 5 planes, 20 clickable components, animated 12-step signal trace |
| `deck/OperatingMind-Seed-Deck.pptx` | 14-slide seed investor deck (PDF alongside; rebuild via `NODE_PATH=$(npm root -g) node deck/build.js`) |
| `PROJECT_STATE.md` | Build state, source synthesis, and resume instructions |

## Running it

Zero build. Either open the files directly (`open site/index.html`) or serve the folder:

```
python3 -m http.server 8741
# → http://localhost:8741/site/index.html
# → http://localhost:8741/app/index.html
```

## The demo storyline (the wow path)

1. **Tuesday Morning** — your Personal Intelligence has pre-synthesized the week: 11 of 14 items resolved overnight, 3 need human judgment. Six of nine meetings dissolved.
2. **Deliberation** — watch the four Domain Models (Revenue, Customers, Product, People) detect a pipeline anomaly, challenge each other's hypotheses live, and revise: it's an onboarding defect, not a sales problem. Constitutional tension crosses 0.72.
3. **Mixed Table convenes itself** — 3 humans, 4 models, one question that survived the pre-meeting. Open your personalized Context Package, make the judgment call.
4. **Propagation** — the models execute your decision across forecast, roadmap, renewals, and staffing. No status meeting required.

Also explore: **Domain Models** (live signals per chamber) and **Operating Mind** (the company constitution, conflict ledger, Hierarchy→Intelligence maturity score).

## Concept → product mapping

- Block's Capabilities / World Models / Intelligence Layer / Interfaces → the L1–L4 architecture on the site
- Katz's Domain Models + Inter-Model Deliberation → Domain Models view + Deliberation Engine
- Katz's Operating Mind (constitutional layer) → Constitution, conflict thresholds, escalation
- Katz's Personal Intelligence → Dana Mor's portable PI, Tuesday Morning briefing
- Katz's Pre-Meeting / Context Packages / Mixed Table → the Mixed Table view
