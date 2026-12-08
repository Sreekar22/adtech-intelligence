# 03 - Implementation Approach, Timeline, Risks, Open Decisions

> Estimates assume **2 engineers** (one backend/ML, one full-stack) working in parallel and a **GPU of 8-12 GB VRAM** (Tier B in the research doc).
> With 1 engineer, plan for roughly 12 weeks. With CPU-only hardware, add about 1 week for slower batch enrichment and tuning.
> These are planning estimates, not commitments. They should be re-baselined after Phase 0.

## 1. Approach

Build **thin vertical slices**, not layers. Each phase ends with something demonstrable end to end, and the evaluation harness is built in week 1 so accuracy is tracked from the first slice instead of discovered at the end.

Order of work follows risk, not the feature list:

1. Highest risk first: data realism (simulator), safety accuracy, local-LLM reliability.
2. Lowest risk last: dashboard polish.

## 2. Phases

| Phase | Weeks | Goal | Exit criteria |
|---|---|---|---|
| **0. Foundations** | 1 | Repo, Docker Compose (db, ollama, api, web), CI lint/test, schema + migrations, IAB taxonomy loader, **ontology loader (`docs/ontology` -> `facet_definitions`) and analysis-contract JSON Schema + golden test against the TED-Ed example**, model-init, `make eval` skeleton, gold-set labeling guide | `docker compose up` brings the whole stack up; Ollama answers; taxonomy loaded into `iab_nodes` with embeddings |
| **1. Content intelligence** | 2-3 | Import dataset (5-10K videos), language ID, chunking, embeddings, IAB classification, keywords, sentiment; **T1 facet packs P0-P3 (perspective, format, purpose, funnel, freshness, claims/CTA), status/coverage tracking**; content explorer UI with facet filters and Content DNA panel | IAB top-3 hit rate and macro-F1 measured on first ~150 gold videos; explorer shows classification with evidence |
| **2. Brand safety and suitability** | 4-5 | Lexicon, zero-shot, guard signal, LangGraph adjudicator, evidence verification, brand profiles, suitability score and verdicts; **risk sub-labels and `risk_events`, competitor/exclusivity conflicts (P4), reliability state (P5), expanded review queue** | Per-category recall/precision reported; Floor+High recall target met on gold set; UI shows risk heat-map and "why" |
| **3. Matching, simulator, optimization** | 5-6 | Hybrid retrieval (pgvector + FTS), relevance formula, campaign simulator, bandits, constraints, explanation payload | Recommendations beat random and category-only baselines in simulated uplift; explanation returned for every item |
| **4. Analytics dashboard** | 6-7 | KPI endpoints, overview, performance breakdowns, campaign workspace | All required KPIs visible with filters; synthetic-data badge shown; page loads under 2 s on seeded data |
| **5. AI assistant** | 7 | LangGraph router, analytics tools, explanation and optimization tools, faithfulness check, streaming chat UI | Golden-question set: tool-selection and numeric faithfulness thresholds met; answers show tools used |
| **6. Hardening and demo** | 8 | Full eval report, performance tuning, docs, seed script, demo script, bug-bash | Fresh-machine setup in under 30 minutes from README; demo script runs cleanly; evaluation report published |

Phases 3 and 4 overlap: the front-end engineer builds the dashboard against stubbed endpoints while the backend engineer builds the optimizer. Phase 2 labeling work (gold sets) runs from week 1 in the background.

### Gantt-style view

| Week | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 0 Foundations | X | | | | | | | |
| 1 Content intelligence | | X | X | | | | | |
| 2 Safety and suitability | | | | X | X | | | |
| 3 Matching + optimization | | | | | X | X | | |
| 4 Dashboard | | | | | | X | X | |
| 5 Assistant | | | | | | | X | |
| 6 Hardening + demo | | | | | | | | X |
| Gold-set labeling (continuous) | X | X | X | X | | | | |

## 3. Definition of done for the POC

A reviewer can, on a clean machine with Docker:

1. Start the stack with one command.
2. Browse imported videos and see IAB categories, sentiment, language, and per-category risk with timestamped evidence.
3. Pick a brand profile, change tolerances, and watch suitability scores and verdicts update.
4. Create a campaign from a brief and objective and get ranked placements with a visible score breakdown.
5. See KPI dashboards (impressions, clicks, CTR, engagement, spend, suitability scores), clearly labeled as simulated.
6. Ask the assistant "Why is campaign X underperforming?" or "Where should I move budget?" and receive a grounded answer with tools used and numbers that match the dashboard.
7. Read an evaluation report with measured accuracy numbers.

## 4. Quality bar (targets to confirm after first measurements)

These are initial targets to be revised once baselines are measured. They are goals, not claims.

| Area | Metric | Initial target |
|---|---|---|
| IAB classification | Top-3 hit rate on gold set | >= 85% |
| IAB classification | Macro-F1 (tier 1-2) | >= 0.70 |
| Facets (ontology) | Perspective, format and purpose accuracy on a 100-video gold subset (the IPL-style "topic != perspective" cases included) | >= 80% each; report per label |
| Facets (ontology) | Output-contract conformance (generated analysis JSON validates against the ontology template, incl. `not_assessed` on metadata-only runs) | 100% |
| Reliability | Share of Floor/High findings routed to review when evidence is weak | report; no silent auto-pass |
| Safety | Recall on Floor + High | >= 90% |
| Safety | Precision on Floor + High | >= 70% (tolerate false alarms; they go to `review`) |
| Safety | Evidence quote verified as substring | 100% |
| Recommendation | Simulated CTR uplift vs random | >= 20% |
| Recommendation | Simulated CTR uplift vs category-only | positive and statistically distinguishable over seeds |
| Assistant | Correct tool selected | >= 90% on golden set |
| Assistant | Numeric faithfulness (numbers present in tool output) | >= 98% |
| Performance | Enrichment throughput (Tier B) | report videos/min; target to be set after first measurement |
| Performance | Dashboard API p95 | < 500 ms on seeded data |

## 5. Risks and mitigations

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| 1 | No public data joins content to ad performance | Certain | High | Simulator with hidden affinity ground truth; label as synthetic everywhere; design the data model so real logs can replace simulator output with no schema change |
| 2 | Small local LLM produces invalid JSON or hallucinated evidence | High | High | Schema-constrained output, one retry, substring verification of quotes, LLM only on ambiguous cases |
| 3 | Safety classifiers disagree and none map cleanly to IAB categories | High | High | Ensemble with mapping table; LLM adjudicator using IAB treatment definitions; measure per category on gold set; report weak categories openly |
| 4 | Brand suitability is subjective; annotators disagree | Medium | Medium | Double-annotate 20%; report agreement; keep tolerance profiles configurable |
| 5 | LLM latency on limited hardware | Medium | Medium | Embedding-first pipeline, cache by content hash, model tag in config, smaller model tier, batch off-hours enrichment |
| 6 | Multilingual accuracy drops | Medium | Medium | bge-m3 and multilingual zero-shot; measure per language; scope POC to English plus 1-2 languages until measured |
| 7 | License problems (Llama community license, CC BY-NC datasets, YouTube ToS) | Medium | High | License register in research doc; guard model optional; non-commercial datasets evaluation-only; use rights-cleared datasets, not scraping |
| 8 | Prompt injection through transcript text | Medium | High | Treat transcripts as untrusted data, never instructions; schema-validated outputs; read-only DB role for assistant |
| 9 | Assistant gives wrong numbers | Medium | High | Tool-only data access, numeric faithfulness check, template fallback |
| 10 | Bandit overfits to simulator quirks | Medium | Medium | Multiple seeds, report variance; compare to baselines; keep simulator assumptions documented |
| 11 | Scope creep (the brief lists seven capability areas) | High | Medium | Phase gates; "must / should / later" list below |
| 12 | Model and taxonomy versions drift | Low | Medium | Store versions on every row; pin Docker image tags, taxonomy commit and **ontology version** |
| 13 | Ontology is very wide (42 modules); trying to score all of it blows scope and cost | High | High | Tiering (T1 text-first / T2 multimodal / T3 platform-supplied / Deferred), facet packs instead of per-module prompts, `not_assessed` is a valid and visible state; only gate on what is measured |
| 14 | Facet quality is hard to measure beyond IAB and safety (no public gold sets for perspective, funnel, etc.) | High | Medium | Small in-house gold set (100 videos), double annotation on 20%, report per-facet accuracy and keep unproven facets as soft match features, never gates |
| 15 | Over-inference on sensitive dimensions (stance, cultural representation, audience) | Medium | High | Rules in `04-ontology-integration.md` section 11: no person-level sensitive inference, module 30 deferred to human review, audiences are labelled estimates only |

## 6. Scope control

**Must (POC fails without these):** content classification with evidence, safety assessment with evidence, brand suitability score, contextual recommendations with explanation, KPI dashboard, assistant answering KPI and recommendation questions, Docker one-command start, evaluation report.

**Should:** hybrid retrieval, bandit learning from simulated feedback, brand tolerance editor, streaming chat, multilingual (2-3 languages), **T1 facets (perspective, format, purpose, funnel, freshness) as match features and filters, reliability state and coverage chip**.

**Later (explicitly out of POC):** frame-level visual analysis and all **T2 ontology modules** (visual style, production, cinematography, audio events, diarization, visual PII; available behind the `deep-multimodal-gpu` profile but not required), **module 30 automated cultural-representation scoring**, extension risk categories as automatic gates, external fact-checking, audio sentiment, real ad-server integration, authentication and multi-tenant roles, real-time streaming ingestion, fine-tuning custom classifiers, LP-based budget optimization.

## 7. Decisions needed from you

These change the plan. Defaults are in bold and will be used if there is no answer.

1. **Hardware for running the POC**: GPU with VRAM size, or CPU only. Default: **8-12 GB GPU (Tier B)**.
2. **Content source**: **rights-cleared Hugging Face datasets** vs. YouTube Data API/scraping (needs a legal/ToS check).
3. **Languages in scope**: **English only for v1, then add 1-2 more**, vs. multilingual from the start.
4. **Team size and calendar**: **2 engineers, 8 weeks**.
5. **Demo audience**: **business stakeholders (polish and explainability first)** vs. technical reviewers (metrics and architecture first).
6. **Use of non-OSI open-weight models** (Llama Guard 3, Gemma-based): **allowed but optional** vs. strictly OSI-licensed only. Strict mode removes the guard signal and relies on Qwen3 plus zero-shot models.
7. **Name for the project**: current folder name is `adtech-intelligence-poc`.

## 8. Immediate next steps (after your go-ahead)

1. Confirm the decisions in section 7.
2. Phase 0: scaffold the repo, Docker Compose, schema, taxonomy loader, and model-init.
3. Start the gold-set labeling guide so annotation can run in parallel from week 1.
