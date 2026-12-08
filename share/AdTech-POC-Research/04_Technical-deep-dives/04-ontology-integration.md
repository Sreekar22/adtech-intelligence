# 04 - Video Intelligence Ontology: Integration into the POC

> **Source:** the ChatGPT working session on "every factor a video offers for classification" (user transcript `full_video_intelligence_chat_and_all_json_contents.txt`). It produced three artifacts, now stored verbatim in [`docs/ontology/`](../03_Data-files/):
> - [`video_intelligence_adtech_ontology.json`](../03_Data-files/video_intelligence_adtech_ontology.json) - 42 modules, a cross-cutting record model, an 11-step pipeline and implementation guidance.
> - [`video_analysis_output_template.json`](../03_Data-files/video_analysis_output_template.json) - the reusable per-video output envelope.
> - [`example_video_analysis_ted_ed_vaccines.json`](../03_Data-files/example_video_analysis_ted_ed_vaccines.json) - a partially populated example (TED-Ed, metadata only, honest `null`/`not_assessed` fields).
>
> **Purpose of this document:** decide what the ontology changes in our architecture ([`02-architecture.md`](02-architecture.md)), what we adopt now, what we defer, and what we refuse to infer. It is the single reference for "how does the 42-module ontology map onto the 7 capabilities, the L0-L4 pipeline, the schema, the API and the UI".

---

## 1. What the ontology adds that the previous architecture did not have

The earlier architecture was strong on **granularity (L0-L4)**, **safety/suitability math**, **retrieval**, **bandits** and **grounded analytics**. It was thin on *what a video is*: classification was effectively *IAB topic + sentiment + one `content_format` enum + 11 risk categories*. The ontology exposes ten concrete gaps. Each has a resolution below.

| # | Gap found | Why it matters for AdTech | Resolution (where implemented) |
|---|---|---|---|
| G1 | **Single-axis classification.** We had IAB topic + one format enum. The ontology insists on **independent dimensions**: topic, industry, *perspective*, format, visual style, production, purpose/intent, knowledge depth, funnel stage, freshness, etc. A video can be `educational` + `3D animated` + `cinematic` + `AI-narrated` at once. | The IPL business podcast is *Business / Sports Business*, not *Sports*. A sports-apparel brand and a sponsorship-analytics SaaS want different things from it. Topic-only matching mis-places both. | **Facet layer** (`video_facets`, section 3). Perspective, format and purpose become first-class match features (section 5). |
| G2 | **No uniform provenance model.** Evidence existed only for safety quotes. | Every classification must be explainable, reviewable and re-runnable. | Adopt the ontology's `classification_record` (value, scope, time range, confidence, evidence[], provenance, status) as the **universal contract** for non-hot-path facets. Safety keeps its typed table but exports through the same envelope. |
| G3 | **"Unknown" was not a first-class state** (only `safety_assessed=false`). | `not_assessed` must never read as "0 risk" or "no CTA". | Adopt the **status vocabulary** (`observed`, `inferred`, `externally_sourced`, `derived`, `unknown`, `not_applicable`, `unavailable`, `not_assessed`, `requires_review`) on every facet and in the analysis coverage block. The existing `safety_assessed` guard is generalised. |
| G4 | **Risk taxonomy too coarse for explanation.** 11 IAB categories only. The ontology lists 14 risk groups / ~55 leaves (gambling, self-harm, dangerous stunts, medical/financial misinformation, scams, child-safety, copyright...). | Brands ask "no gambling" or "no medical claims" in plain language. Evidence needs sub-labels and mitigating context. | **Two-layer risk model**: 11 IAB categories remain the *gating* taxonomy (they have official treatment definitions and public data for evaluation). Ontology leaves are stored as **sub-labels** with severity/duration/explicitness/mitigating context, plus **3 optional extension categories** (section 4). |
| G5 | **Suitability inputs incomplete.** We lacked competitor list, product category, target geographies, sponsorship/exclusivity conflicts, and an output record with inclusion/exclusion matches and conflicts. | Competitor adjacency and sponsor exclusivity are among the top real-world placement blockers. | `brand_profiles` / `campaigns` gain the missing inputs; evaluations persist the ontology's `campaign_suitability_record` shape (section 6). |
| G6 | **Ad-slot logic only considered risk adjacency.** | The ontology adds `contextual_exclusion` signals (tragedy-adjacent, serious-news-adjacent, children present, sensitive event, competitor exclusivity window), commercial density/clutter and CTA positions. | `video_ad_opportunities` gains `exclusion_reasons`, `contextual_adjacency`, `clutter_score` (section 6). |
| G7 | **Reliability/uncertainty not modelled per video.** | Low-evidence classifications driving spend is the failure mode. | Adopt module 38 as a **reliability roll-up** (`high_confidence`...`insufficient_evidence`, `conflicting_evidence`) that drives the Human Review Queue beyond borderline suitability (section 7). |
| G8 | **No separation of observed / inferred / external / derived.** | Mixing platform metrics (views) with inferred intent corrupts the bandit and dashboards. | `source_type` on every facet; **platform metrics** (module 39) live in their own table and never enter classification (section 3.3). |
| G9 | **No canonical export contract for a video analysis.** | Interoperability, golden tests, downstream adtech tools, audit. | `GET /videos/{id}/analysis` returns exactly the ontology **output template**; JSON Schema is generated from Pydantic and tested against the TED-Ed example (section 8). |
| G10 | **Claims, entities and relationships not first-class.** | Misinformation risk, competitor conflicts, brand occurrences and the entity graph (team-player, brand-product, sponsorship) all depend on them. | `video_entities`, `entity_relations`, `video_claims`, `brand_occurrences` tables (section 3.2). |

The ontology also validates several choices we already made: hierarchical multi-label classification, segment-level annotation with timestamps, safety vs. suitability separation, confidence + evidence, and "never infer sensitive personal attributes". It is also the origin of the "do not collapse dimensions" rules adopted in section 2.

---

## 2. Design rules adopted from the ontology (apply everywhere)

These are now **architecture invariants**, tested in `backend/tests/contract/`:

1. **Do not collapse dimensions.** Topic != industry != perspective. Format != visual style. Sentiment != stance != persuasion intent. Brand safety != brand suitability. Creator niche != a video's subject. Video-level != scene-level ad placement. Platform metrics != extractable media facts. Observed != inferred.
2. **Multi-label by default**; single-label only where the dimension is truly exclusive (e.g. `primary_format`).
3. **Classify what the video communicates, not what it merely mentions.** A mention of "opioid" in a health documentary is not drug promotion. Ties to the framing-aware judge (`02` section 4.2).
4. **Evidence + confidence + provenance** on anything that can influence a placement or block.
5. **Hierarchical paths + canonical IDs**, versioned (`ontology_version` stored on every row).
6. **Unknown is not zero.** Use `unknown`/`not_assessed`/`unavailable`; never default to a benign value.
7. **Never infer sensitive attributes of identifiable people** (race, religion, health status, sexuality, political affiliation of a person). We classify *topics and stances expressed*, not people. Audience demographics are **not** inferred as facts; only *intended-audience and interest signals* are estimated and are labelled `inferred`.
8. **Scores are catalogued** (module 41 rule): every derived score declares scale, direction, model version, calibration date, confidence, evidence, intended use, limitations (table `score_catalog`).
9. **Separate policies**: understanding vs. safety vs. campaign suitability use separate models/prompts/versions.
10. **Human review for high-impact calls**: low confidence, conflicting evidence, Floor/High findings with weak evidence.

---

## 3. The Facet Layer (new Domain `B+`)

### 3.1 Concept

A **facet** is one value of one ontology dimension for one scope of one video, carried in the ontology's `classification_record` shape.

```text
facet = { module_id, dimension, label, ontology_path[], value, scope, start_ms/end_ms,
          confidence, evidence[], provenance{source_type, model, version, created_at, reviewed_by_human},
          status }
```

The ontology is **data, not code**: `docs/ontology/video_intelligence_adtech_ontology.json` is loaded at startup into `ontology_versions` and `facet_definitions` (controlled vocabulary, allowed scopes, multi-label flag, tier, extractor id). Adding a dimension or vocabulary value is a data change plus an extractor mapping; no migration of the facet table is needed.

Existing typed "hot path" tables stay (they are queried millions of times): `content_classifications` (IAB), `safety_assessments`, `video_profiles`, `video_segments`. They are **projections** of the same truth and are exported through the facet envelope on read. Rule: *hot-path columns for what ranking/blocking filters on; facets for everything else.*

### 3.2 Facet storage and records

| Table | Purpose | Key columns |
|---|---|---|
| `ontology_versions` | Versioned ontology JSON | `id`, `version`, `sha256`, `json` |
| `facet_definitions` | Seeded from ontology | `module_id`, `dimension`, `vocab jsonb`, `allowed_scopes text[]`, `multi_label bool`, `tier ('T1'\|'T2'\|'T3')`, `extractor_id`, `sensitive bool` |
| `video_facets` | Universal annotation store | `id`, `video_id`, `scope ('video'\|'chapter'\|'segment'\|'shot'\|'audio_event'\|'transcript_span')`, `scope_ref_id`, `start_ms`, `end_ms`, `module_id`, `dimension`, `label`, `ontology_path text[]`, `value jsonb`, `confidence`, `status`, `source_type`, `evidence jsonb`, `model_manifest_id`, `ontology_version`, `reviewed_by_human`. Indexes: `(video_id, module_id, dimension)`, GIN on `label`, partial index on `status='requires_review'` |
| `video_entities` | Canonical entities (person, org, brand, product, team, event, place, concept) | `id`, `canonical_name`, `entity_type`, `aliases`, `external_ref` |
| `entity_mentions` | Timestamped occurrences | `entity_id`, `video_id`, `segment_id`, `start_ms`, `end_ms`, `confidence`, `evidence` |
| `entity_relations` | Graph edges (brand-product, sponsorship, competitor, team-player...) | `src_id`, `dst_id`, `relation_type`, `strength`, `video_id`, `evidence` |
| `video_claims` | Claim records | `id`, `video_id`, `claim_text`, `speaker_id`, `start_ms`, `end_ms`, `claim_type`, `verification_status ('unverified'\|'supported'\|'partially_supported'\|'disputed'\|'contradicted'\|'not_verifiable'\|'not_assessed')`, `evidence` |
| `brand_occurrences` | Brand/logo/product screen or speech presence | `video_id`, `entity_id`, `modality`, `start_ms`, `end_ms`, `prominence`, `is_sponsored`, `is_competitor_of_brand_ids` |
| `score_catalog` | Metadata for every derived score (module 41 rule) | `score_key`, `scale`, `direction`, `model_version`, `calibration_date`, `intended_use`, `limitations` |

### 3.3 Platform-supplied metrics (module 39) - strictly separate

`platform_metrics(video_id, metric, value, measurement_window, collected_at, platform, definition, data_source, availability_status)`. These **cannot be derived from the media**. They enter the system only if the dataset/API supplies them (our Hugging Face datasets typically include views/likes). They may be used as **bandit context features and cold-start popularity priors** but never as classification evidence, never in safety. `availability_status='unavailable'` is the default and is shown as such in the UI.

### 3.4 Extraction strategy: facet **packs**, not 42 prompts

Running 42 modules independently over every segment would break the cost principle (`02` section 1.1 #5). Instead, modules are grouped into a few **structured-output packs** that share one pass over already-built L2/L3 artifacts:

| Pack | Modules | Runs at | Engine |
|---|---|---|---|
| **P0 Deterministic** | 01, 02 (ffprobe, if media), 03 (language, OCR text if any, dates/prices/URLs/promo codes regex), 20, 29 (Presidio PII detection), 25 (CTA regex/lexicon), part of 23 (promo codes, affiliate links, sponsorship disclosure phrases) | L0/L1 | Regex, `lingua-py`, Presidio, ffprobe |
| **P1 Subject & perspective** | 10, 11, 17 | L3 chapters + L4 video | IAB two-stage classifier (hot path) + one `ChatOllama` structured pass for industry/perspective/context |
| **P2 Format, purpose & structure** | 06, 12, 13, 34, 36 | L4 video (uses chapter summaries) | Zero-shot (`GLiClass`) first; LLM pass only when low margin |
| **P3 Claims, stance, tone** | 14, 15, 16, 35 | L2 -> L3 | Emotion/sentiment models (hot path), NLI for claim-vs-source support, LLM structured pass on chapters |
| **P4 Commercial & funnel** | 22, 23, 24, 25, 37, 42 (commercial subset) | L3 + L4 | Brand/product NER (GLiNER), lexicons, LLM pass; competitor/sponsor checks are deterministic against `brand_profiles` |
| **P5 Reliability & quality** | 38, 31 (density), 32 (originality), 42 (mismatch, attention design) | L4 | Deterministic stats (claims/min, terms/min), drift detector (existing), embedding near-duplicate search (`cos > 0.97` -> `near_duplicate_video`), agreement between modalities |
| **P6 Multimodal (T2)** | 04, 05, 07, 08, 09, 27, 28 (visual/audio part), 30 (visual part) | L1 shots / audio events | `PySceneDetect`, `RapidOCR`, zero-shot image-text (SigLIP/CLIP), optional Ollama VLM, audio event tagging, diarization - **only on `deep-multimodal-gpu`** |
| **P7 Platform (T3)** | 39 + rights in 01 | L0 | Copied from dataset, never inferred |
| **Safety (existing)** | 21 | L2 per segment, L4 roll-up | Existing ensemble + LangGraph judge |
| **Derived (existing + new)** | 40, 41 | L4 | Computation, not inference |

Typical cost: one L4 call per pack P1-P4 (4 calls/video, reusing chapter summaries) plus chapter-level calls only for P1/P3. This keeps the LLM-on-<10%-of-windows funnel intact because chapter and video summaries are derived from L2 outputs, not raw transcript.

---

## 4. Brand safety: reconciling the ontology's risk list with the IAB gating taxonomy

The 11 IAB sensitive categories stay as the **gating** taxonomy (official definitions and treatments; public datasets map to them; our evaluation targets are defined on them). The ontology's leaves become **sub-labels** attached to each finding:

| IAB gating category (`02`) | Ontology risk groups folded in (sub-labels) |
|---|---|
| Adult & Explicit Sexual Content | `adult_and_sexual` (nudity, sexual_references, suggestive_content) |
| Arms & Ammunition | `weapons` (firearms, weapon_use), explosives |
| Crime & Harmful Acts | `violence` (fighting, physical_violence), `dangerous_acts` (stunts, risky_challenges, unsafe_instructions), `regulated_topics` (fraud, illegal_activity) |
| Death, Injury & Military Conflict | `violence` (graphic_violence, blood, injury), `sensitive_events` (tragedy, accident, disaster, death, war), `self_harm` (self_harm_reference, suicide_reference) |
| Online Piracy | `other.copyright_concern` |
| Hate Speech & Acts of Aggression | `hate_and_harassment` (hate_speech, discrimination, bullying, threats, intimidation) |
| Obscenity & Profanity | `language` (profanity, vulgarity, abusive_language) |
| Illegal Drugs / Tobacco / Vaping / Alcohol | `substances` (drug_use, drug_promotion, alcohol_consumption, tobacco, smoking, vaping) |
| Spam or Harmful Content | `misinformation` (false/misleading/conspiracy/medical/financial), `regulated_topics` (scams, medical_claims, financial_risk) |
| Terrorism | `sensitive_events.terrorism`, `weapons.explosives` (when extremist context) |
| Sensitive Social Issues | `other` (political_sensitivity, religious_sensitivity), `other.child_safety_concern` (plus Kids rule) |

**Extension categories (off by default, enabled per brand profile; Phase 2+):** `Gambling`, `Self-Harm & Dangerous Acts`, `Misinformation`. They require their own gold labels before being used as gates; until then they only add **sub-label tags and a `Review` nudge**, never an automatic `Blocked`. This respects the plan's honesty rule: we gate only where we can measure.

New per-finding attributes from the ontology (stored on `safety_assessments.signals` and the new `risk_events`): `explicitness`, `frequency`, `duration_seconds`, `timestamp_ranges`, `modality_of_evidence (text|audio|visual)`, `mitigating_context`. `risk_events(video_id, category, leaf_label, start_ms, end_ms, severity, explicitness, mitigating_context, evidence_quote, verified)` is the timestamped record behind the 11x4 heat-map and the ad-slot buffer masking.

Rule carried from the ontology: *"Do not equate mention of a sensitive topic with endorsement"* - this is already how the judge is prompted; it is now also a contract test (health documentary, news report, crime fiction, and a true promotion each have golden expectations).

---

## 5. Contextual targeting: perspective-aware relevance

`Relevance(K, v)` kept its five factors and default weights. **Factor 4 is renamed from `S_tone_intent` to `S_facet_fit`** (same weight `0.15`) and now combines, with campaign-configurable sub-weights:

| Sub-signal | Source facet | Example |
|---|---|---|
| Tone / emotion fit | module 16 (existing) | Festive snack ad wants joyful, not somber |
| Buyer intent / funnel fit | module 24 | Conversion campaign boosts `evaluation`/`conversion`-stage content |
| **Perspective fit** | module 11 | Sponsorship-analytics SaaS boosts *Business* perspective on *Sports*; sports apparel boosts *Fan/Participant* perspective |
| Format fit | module 06 | Prefers tutorials and reviews over reaction clips |
| Purpose / knowledge depth | modules 12, 13 | B2B campaigns prefer `analytical`/`expert` content |
| Freshness fit | module 26 | Seasonal offers exclude `expired`/`outdated`; evergreen preferred for always-on |

Campaigns accept **facet filters** (hard) and **facet preferences** (soft) in the brief: e.g. `perspective in [business]`, `format not in [reaction, prank]`, `freshness != expired`. The Copilot translates natural language into these structured filters, which the user approves. Every sub-signal is persisted in `factor_breakdown` for the waterfall UI.

---

## 6. Suitability, ad slots and campaign evaluation records

### 6.1 Missing inputs now modelled (G5)

| Entity | Added columns |
|---|---|
| `brand_profiles` | `product_category`, `competitor_brand_ids text[]`, `competitor_keywords text[]`, `target_geographies text[]`, `sponsorship_exclusivity jsonb` (e.g. no sponsor-dominated videos in the same category), `sensitivity_notes`, `extension_categories_enabled text[]`, `facet_exclusions jsonb` |
| `campaigns` | `product_category`, `target_geographies text[]`, `facet_filters jsonb`, `facet_preferences jsonb`, `inclusion_rules jsonb`, `exclusion_rules jsonb` |

### 6.2 `campaign_video_evaluations` (ontology `campaign_suitability_record`)

`campaign_id`, `video_id`, `safety_result ('pass'|'review'|'fail'|'unknown')`, `suitability_score`, `inclusion_matches`, `exclusion_matches`, `conflicts` (competitor, exclusivity, sponsorship, sensitive-context mismatch), `supporting_segment_ids`, `explanation`, `model_version`, `ontology_version`. This is the persisted form of what the UI shows as the score waterfall and reasons; it makes the "Why was this blocked/ranked?" Copilot tool a pure read.

### 6.3 Ad-slot model (G6)

`video_ad_opportunities` adds: `exclusion_reasons text[]` (`tragedy_adjacent`, `serious_news_adjacent`, `children_present`, `sensitive_event`, `competitor_exclusivity_window`, `high_commercial_density`), `contextual_adjacency numeric` (module 41 `contextual_adjacency`: how appropriate this slot is next to the neighbouring segment), `clutter_score`. Slot status logic is unchanged (`eligible`/`caution`/`blocked`) but its inputs now include these reasons, so the UI can print *why* a slot is amber.

---

## 7. Reliability and the Human Review Queue (G7)

A video-level reliability state (module 38) is derived from deterministic indicators:

| Indicator | Computed from |
|---|---|
| `transcript_completeness`, `audio_analysis_quality` | ASR coverage and confidence |
| `visual_evidence_availability` | Whether T2 extractors ran |
| `cross_modal_agreement` | Existing drift detector + title/transcript/OCR agreement |
| `ambiguous_content_ratio`, `unclassified_segment_ratio` | Share of segments below calibrated thresholds |
| `contradictory_signal_count` | Safety ensemble disagreements |
| `evidence_traceability` | % of findings with verified evidence |

State is one of `high_confidence`, `medium_confidence`, `low_confidence`, `insufficient_evidence`, `conflicting_evidence`, `not_assessed`. **Review-queue triggers expand** from "borderline suitability" to: any Floor/High finding below an evidence threshold, `conflicting_evidence`, `insufficient_evidence` on a video that would otherwise be Suitable for a live campaign, and high-impact overrides. Reviewer decisions are stored with `reviewed_by_human=true` and are used as new gold labels.

---

## 8. Canonical output contract and coverage

`GET /videos/{id}/analysis` returns the ontology **output template** (`video`, `extraction`, `classification` with one block per module group, `metrics`, `temporal_annotations`, `campaign_evaluations`, `knowledge_graph`, `quality_and_governance`). Rules:

- Always present; unassessed parts are `null`/`[]` with `analysis_metadata.coverage.modules_not_assessed` listing them and `limitations` explaining why (hardware profile, missing transcript, no platform data).
- `video_profiles.analysis_coverage jsonb` stores the coverage block so the UI can show "17 of 42 modules assessed on this video".
- A **golden-contract test** validates the generated JSON Schema against `example_video_analysis_ted_ed_vaccines.json` and that a metadata-only run produces the same shape with `not_assessed` markers.
- `GET /ontology` serves the loaded ontology version; `GET /ontology/coverage` aggregates module coverage across the catalog (feeds the Governance page).

---

## 9. Pipeline mapping: ontology's 11 steps -> our L0-L4 DAG

| Ontology step | Our stage | Notes |
|---|---|---|
| 1 Asset ingestion | **L0** | `videos`, `video_assets`, content hash, P0 metadata/provenance |
| 2 Media decomposition | **L1** (ASR, shots, audio cues) | T1: captions-first; T2: shot/scene/audio decomposition |
| 3 Extraction | **L1** | Transcript, OCR, entities, (T2 objects/actions/audio events) |
| 4 Semantic interpretation | **L2 -> L3** | Topics, perspective, intent, claims, stance, context via packs P1-P3 |
| 5 Independent taxonomy classification | **L3/L4 packs P1-P2** | Format, visual style (T2), production (T2), industry, audience, language |
| 6 Temporal grounding | **L2 timestamps** | Every facet with `start_ms`/`end_ms` where transient |
| 7 Safety and privacy analysis | **Safety ensemble + P0 PII** | Risk events, PII exposure, review flags |
| 8 Commercial analysis | **Pack P4** | Brand/product signals, CTA, funnel stage, ad opportunities |
| 9 Campaign-specific evaluation | **Matcher + Suitability Projector** (on demand, cached) | Never re-runs L0-L4 |
| 10 Confidence, evidence and quality | **Pack P5 + verifier** | Reliability state, provenance, review flags |
| 11 Indexing and analytics | **Embeddings, marts, entity graph** | pgvector, FTS, `mart_*`, `entity_relations` |

Steps 1-8 and 10 are **video-intrinsic and campaign-independent** (computed once, `O(V)`). Step 9 is campaign-dependent and cheap. This preserves the short-circuit rule: changing a brand or campaign never re-runs steps 1-8.

---

## 10. All 42 modules: tier, engine, level, and where they are used

**Tiers.** **T1** = text-first, runs on every hardware profile from metadata + transcript/captions. **T2** = needs media decoding or heavy models; pluggable behind ports; `deep-multimodal-gpu` only. **T3** = supplied by the dataset/platform; never inferred. **Deferred (D)** = deliberately not scored automatically in the POC.

| # | Module | Tier | Engine / source | Level | Primary consumer |
|---|---|---|---|---|---|
| 01 | Video identity & source metadata | T1/T3 | Dataset/API fields, content hash; rights fields only if supplied | L0 | Ingest, dedup, governance |
| 02 | Media technical properties | T1* | `ffprobe` when a media file exists; else `not_assessed` | L0 | Slot timing, quality flags |
| 03 | Text & transcript intelligence | T1 | Captions/faster-whisper, lingua, regex (dates, prices, URLs, promo codes), KeyBERT, GLiNER | L1-L2 | Everything text-based |
| 04 | Visual content & scene understanding | T2 | PySceneDetect, RapidOCR, zero-shot image-text, optional VLM | L1 | Safety (visual), brand occurrences |
| 05 | Visual style / rendering | T2 | Zero-shot image-text on sampled frames (animation vs live action etc.) | L1->L4 | Format/style filters |
| 06 | Content format & presentation | T1 | Zero-shot + LLM on title/description/transcript pattern (podcast, tutorial, review) | L4 | Matching (format fit) |
| 07 | Production, capture & editing | T2 | Frame/audio heuristics, VLM | L4 | Quality/premium signals |
| 08 | Cinematography & camera language | T2 | Shot stats from PySceneDetect (pace, cuts/min), VLM for shot types | L1->L4 | Optional |
| 09 | Audio & speech intelligence | T1/T2 | T1: ASR, speech rate from transcript; T2: music/sound events, diarization | L1 | Safety (audio), slot cues |
| 10 | Topic taxonomy & subject matter | T1 | IAB two-stage classifier + BERTopic clusters | L3-L4 | Matching core |
| 11 | Industry, perspective & business context | T1 | LLM structured pass (pack P1), calibrated by gold set | L4 | **Perspective-aware relevance** |
| 12 | Content purpose & communication intent | T1 | Zero-shot + LLM | L4 | Matching, safety framing |
| 13 | Knowledge & learning characteristics | T1 | Reading level, terminology density, LLM | L4 | B2B/education matching |
| 14 | Claims, evidence & argumentation | T1 | Claim extraction (LLM), NLI vs. source, quote verifier; **no external fact-check** | L2-L4 | Misinformation sub-labels |
| 15 | Stance, opinion & viewpoint | T1 | LLM on chapters; topic-level only, never about individuals' identity | L3 | Political/social sensitivity |
| 16 | Sentiment, emotion & tone | T1 | Existing emotion/sentiment models | L2-L4 | Tone fit, emotion curve |
| 17 | Contextual & situational intelligence | T1 | LLM (occasion, season, setting) | L3 | Seasonal/occasion targeting |
| 18 | Creator, channel & publisher intelligence | T1/T3 | Aggregation over our own catalog by channel; stats only if supplied | Catalog | Channel cap, creator clusters |
| 19 | Audience & targeting intelligence | T1 (limited) | **Intended-audience and interest signals only; no demographic inference** | L4 | Audience fit (soft) |
| 20 | Language & linguistic intelligence | T1 | lingua, readability, register | L0-L4 | Language gate |
| 21 | Brand safety & content risk | T1 | Existing ensemble + judge; sub-labels per section 4 | L2-L4 | **Gating** |
| 22 | Brand suitability & campaign alignment | T1 | Suitability projector + conflict checks | On demand | **Gating / ranking** |
| 23 | Commercial & advertising intelligence | T1/T2 | Lexicons, GLiNER brand NER, sponsor-disclosure phrases; logos only in T2 | L2-L4 | Conflicts, clutter |
| 24 | Viewer journey & purchase funnel | T1 | Estimated from content (explicitly *not* viewer behaviour) | L4 | Objective fit |
| 25 | Call-to-action & expected behaviour | T1 | Regex/lexicon + LLM, timestamped | L2 | Slot placement, clutter |
| 26 | Temporal freshness & event lifecycle | T1 | Dates in text + LLM, `expiry` heuristics | L4 | Seasonal campaigns |
| 27 | Social interaction & group dynamics | T2 | Diarization, turn stats | L2 | Podcast/panel format |
| 28 | Accessibility & inclusivity | T1/T2 | Captions presence (T1); flashing, contrast, audio description (T2) | L0-L4 | Governance, kids safety |
| 29 | Privacy & personal-information exposure | T1/T2 | Presidio on text (T1), plates/faces/documents via vision (T2); store type/time/severity, **never raw values** | L1 | Safety, compliance |
| 30 | Cultural representation & social sensitivity | **D** | Not auto-scored; see section 11 | - | Review only |
| 31 | Information density & cognitive complexity | T1 | Concepts/claims/terms per minute from transcript | L4 | Premium/attention signals |
| 32 | Originality & intellectual contribution | T1 | Near-duplicate embeddings, compilation/reaction cues | L4 | Content differentiation |
| 33 | Spatial & relational intelligence | T1 | Entity graph from text co-occurrence/relations (GLiNER + LLM) | Catalog | Competitor/sponsor graph |
| 34 | Content structure & organisation | T1 | Chapters (existing), listicle/Q&A/step patterns | L3-L4 | Chapter UX, mid-roll cues |
| 35 | Uncertainty, prediction & risk communication | T1 | LLM + lexicon (hedging, speculation) | L3 | Financial-claim risk |
| 36 | External references & source dependency | T1 | URL/citation extraction, source-type lexicon | L2 | Trust signals |
| 37 | Competitive & advertising environment | T1 | Brand counts, sponsor density vs. `brand_profiles.competitor_*` | L4 | Conflict gating |
| 38 | Reliability, interpretability & model confidence | T1 | Deterministic indicators (section 7) | L4 | Review queue, UI coverage |
| 39 | Platform engagement & performance metrics | **T3** | Dataset-supplied only | L0 | Bandit context / priors |
| 40 | Temporal scene & segment structure | T1 | Our L1-L4 segments/chapters | all | Timeline, slots |
| 41 | Derived contextual & commercial scores | T1 | Computation with `score_catalog` metadata | L4 / on demand | Ranking, dashboards |
| 42 | Out-of-the-box additional signals | T1 (subset) | Title/transcript mismatch, attention design, sponsorship transparency, contextual exclusion, near-duplicates | L4 | Drift, slots, trust |

`*` ffprobe applies only when media is present; datasets of metadata + transcript yield `not_assessed`, which is fine and visible.

---

## 11. What we explicitly do **not** claim or do

- **No sensitive-attribute inference.** No race/religion/sexuality/health-status/political-affiliation inference about people. Module 15 (stance) and 30 (cultural representation) are topic/representation signals only.
- **Module 30 is deferred.** Automated scoring of stereotypes/bias/appropriation has high false-positive harm and no open gold standard we can measure against. It remains a **review-only prompt** surfaced to humans, `status=requires_review` when the judge sees a signal.
- **No external fact-checking.** Claims are extracted and tested only for support *within the video/provided sources*; default `verification_status` is `not_assessed`/`not_verifiable`. Misinformation is therefore a *sub-label with a Review nudge*, never an automatic block.
- **No platform metric inference** from media (views, retention, virality).
- **No audience demographic facts** from content; only labelled estimates.
- **Funnel stage** (module 24) is a *content-based estimate*, not viewer behaviour.
- **Coverage honesty:** on `lightweight-cpu` and metadata-only datasets, most T2 modules will be `not_assessed`. The UI shows that rather than hiding it.

---

## 12. Impact checklist (what was changed because of this ontology)

| Area | Change | Document |
|---|---|---|
| Architecture | New principle (do not collapse dimensions), facet layer, risk two-layer model, perspective-aware relevance, reliability roll-up, analysis export contract, expanded ER/schema/API/frontend | `02-architecture.md` |
| Data model | `video_facets`, ontology tables, entities/relations/claims/brand occurrences, `risk_events`, `platform_metrics`, `score_catalog`, `campaign_video_evaluations`, new brand/campaign columns, ad-slot columns | `02-architecture.md` section 5 |
| Artifacts | Ontology JSON, output template, worked example stored under `docs/ontology/` | `docs/ontology/` |
| Plan | New deliverables in Phases 0-2, new quality metrics and risks, scope tiers | `03-plan-and-timeline.md` |
| Research | Model/tool options per tier with license notes | `01-research.md` section 2.6 |
| UI prototype | Facet filters in Content, "Content DNA" panel and coverage chip in Video detail, reliability chip, extended slot reasons | `design/ui-prototype/index.html` |
