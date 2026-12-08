# 00 - Background Research: Use Case, Problem Space, Applications & Feature Catalog

> **Purpose of this document:** Establish a shared, product-first understanding of what an **AI-Powered AdTech Intelligence & Campaign Optimization Platform** does, why the advertising industry needs it, who uses it, and every capability that must be designed and built—before locking down technical architecture and model choices.
>
> *Industry statistics cited in Section 3 are drawn from published 2025–2026 reports by IAB, Integral Ad Science (IAS) / Reuters, ThinkNewsBrands, ANA, and Proximic by Comscore.*

---

## 1. What Is This Use Case?

In digital video advertising (YouTube, streaming/Connected TV [CTV], social feeds, and publisher video portals), brands pay to place ads before, during, or beside video content. Historically, deciding **where** an ad should appear relied on two brittle approaches:

1. **User identity tracking** (third-party cookies, device IDs, cross-app tracking) — targeting *who* the viewer is, regardless of what they are watching.
2. **Crude keyword blocklists and coarse publisher categories** — excluding any page or video containing sensitive words (e.g., "war", "crash", "shot", "crisis") without understanding context.

An **AI-Powered AdTech Intelligence & Campaign Optimization Platform** replaces both brittle mechanisms with **deep, explainable content-context intelligence coupled with closed-loop campaign optimization**.

At its core, it is an intelligent decisioning and analytics layer sitting between **video content inventory (supply)** and **advertiser campaigns (demand)** that answers five sequential questions:

1. **What is this video actually about?** *(Content Intelligence & Classification)*
2. **What is the tone, framing, and brand risk—and why?** *(Brand Safety vs. Brand Suitability)*
3. **Which brand campaigns naturally belong beside this video?** *(Contextual Targeting & Relevance Matching)*
4. **Which placements will actually deliver the campaign's business goal (reach, clicks, or conversions) within budget and safety guardrails?** *(Campaign Optimization)*
5. **What happened, why did the AI choose it, and what should we change next?** *(Analytics Dashboard & AI Assistant)*

---

## 2. What Is It Trying to Do? (Core Mechanics & Jobs-to-be-Done)

### 2.1 Understand Meaning, Not Just Isolated Words
Uploader-provided titles and tags are sparse, inconsistent, or clickbait. A video titled *"How to survive a market crash"* is personal finance education, not a car crash or disaster. A documentary titled *"Inside the Opioid Crisis"* in an objective, educational tone is fundamentally different from a video glamorizing drug use.

The platform reads titles, descriptions, metadata, and **full spoken transcripts** to extract:
- Standardized topical taxonomy (what the content is *about*)
- Format and editorial framing (news, tutorial, review, comedy, documentary, gaming)
- Sentiment, emotional tone, and language
- Specific concepts, entities, and viewer intent ("buyer moments" such as comparing products or learning a skill)

### 2.2 Separate "Brand Safety" from "Brand Suitability"
The modern AdTech industry (IAB / GARM framework) makes a crucial distinction:

| Concept | Definition | Nature | Example |
|---|---|---|---|
| **Brand Safety** | Protecting brands from universally harmful, illegal, or toxic environments | **Non-negotiable floor** (binary exclusion) | Extremism/terrorism, CSAM, explicit sexual content, hate speech incitement, illegal drug/weapons sales, malware/piracy |
| **Brand Suitability** | Deciding whether *safe* content fits a *specific brand's* values, audience, and campaign tone | **Configurable spectrum** (brand-by-brand) | An energy drink or gaming brand welcomes edgy esports commentary with mild profanity; a family-friendly healthcare brand avoids it. A financial advisor embraces objective economic news; a travel brand avoids disaster reporting. |

The platform evaluates content across both dimensions—measuring **both what sensitive topic appears and how it is treated** (objective/educational vs. entertainment/storytelling vs. graphic/insensitive vs. harmful promotion)—and lets each brand configure its own tolerance profile.

### 2.3 Match Ads to High-Intent Contexts Without Tracking People
Instead of following a person across the internet with cookies, contextual targeting matches the campaign brief, product category, and creative tone to the **immediate mindset of the viewer**. Someone watching a 15-minute marathon shoe comparison video has active purchase intent in that moment, regardless of user tracking.

### 2.4 Balance Relevance, Suitability, and Performance Under Constraints
Finding relevant, safe videos is only half the problem. Two videos can be equally safe and on-topic, yet one drives 3x higher click-through rate (CTR) or lower cost-per-acquisition (CPA), or one creator channel gets saturated if all budget goes there. The platform treats placement selection as a **constrained optimization problem**:
- Maximize expected campaign outcome aligned to the specific objective (**Awareness** -> cost-efficient reach/CPM; **Consideration** -> CTR/engagement; **Conversion** -> CVR/ROAS).
- Enforce hard suitability floors, daily budgets, frequency caps, and channel diversification.
- Continuously learn from performance feedback rather than staying static.

### 2.5 Replace "Black-Box" Decisions with Auditable Explainability & Conversational Insights
Media buyers and brand compliance teams will not trust an AI that simply says *"Video blocked"* or *"Score: 84."* The platform must surface **evidence** (exact transcript quote + timestamp, taxonomy path, rule vs. model signals, score decomposition) and let non-technical stakeholders interrogate performance and optimization recommendations in plain English via an AI Assistant.

---

## 3. What Problems Is It Trying to Solve? (Industry Pain Points)

Why is this a major priority across AdTech in 2025–2026? Six verified structural failures in digital video advertising drive the need:

### Problem 1: Identity & Signal Loss (Cookie Deprecation & Privacy Laws)
Third-party cookie deprecation, Apple's App Tracking Transparency (ATT), GDPR, CCPA/state privacy laws, and closed "walled gardens" have severely degraded user-level cross-site tracking and attribution.
- According to Proximic by Comscore's 2025 State of Programmatic report, **41% of marketers** cite contextual targeting as their primary strategy for navigating shrinking ID coverage and privacy rules, and **52% planned to increase contextual data usage**.
- Contextual intelligence requires **zero persistent user identifiers**, making it privacy-compliant by design.

### Problem 2: Over-Blocking & Revenue Destruction from Blunt Keyword Lists
For over a decade, advertisers uploaded static blocklists of sensitive words ("kill", "shoot", "virus", "war", "drug", "crash", "dead"). Because keyword filters cannot tell *"shoot a wedding video"* or *"killed the workout"* or *"factual news coverage"* from real harm, they decimate legitimate media:
- **IAS + Reuters study:** **54% of brand-suitable news URLs** cleared by semantic context analysis would have been falsely blocked by standard keyword blocklists (and **13.5% of lifestyle page ad impressions** would have been blocked). Earlier Stagwell estimates put annual US publisher revenue losses from over-blocking at **$2.8B+**.
- **ThinkNewsBrands *Beyond Brand Safety* report (Sept 2026):** **57% of all news stories** triggered standard keyword exclusion rules, and **38% (2 in 5) low-sensitivity, prime news stories** were wrongly excluded with no actual brand risk.
- **Double harm:** Publishers and diverse/multicultural creators lose vital ad revenue, while advertisers starve themselves of high-attention inventory and drive up CPMs bidding on an artificially tiny pool of "safe" entertainment clips.

### Problem 3: Massive Scale & Variability of Video / Creator Content
User-generated video (YouTube, TikTok, Reels) and streaming CTV libraries grow faster than any human moderation team can watch.
- Industry benchmarks (e.g., Pixability) note that **over 30% of YouTube inventory is unsuitable for most mainstream advertisers** due to profanity, graphic themes, misinformation, or brand misalignment.
- Reviewing only post-campaign ("post-bid blocking") means advertisers frequently **already paid for the impression** before verification detects the mismatch (IAB Brand Safety & Suitability Guide), or suffer public PR backlash from viral screenshots of their ad next to toxic content.

### Problem 4: Programmatic Opacity & Wasted Ad Spend (Especially in CTV)
Advertisers poured budgets into Connected TV and video assuming "TV is inherently safe and premium." The data shows massive hidden waste:
- **ANA Q3 2026 Programmatic Transparency Benchmark:** Out of every **$1,000,000** in programmatic ad spend, only **$431,000 reaches a quality impression**.
- **24.0% of CTV programmatic spend was unmeasurable** in Q3 2026 (up from 16.9% in Q2), inflating the stated CPM of $20.37 to an effective quality **"TrueCPM" of $32.26**.
- Free-text seller genres (where one publisher sends `"Drama"` and another sends `"Dramatic Series"`), Made-for-Advertising (MFA) sites, screensaver/idle-app streams, and opaque inventory make cross-platform comparison and suitability enforcement difficult—prompting IAB Tech Lab's 2025–2026 rollout of **Content Taxonomy 3.1** (`gtax` / `genres`) and **Extended Content Identifiers (ECIDs)** in OpenRTB 2.6.

### Problem 5: Disconnected Workflows & Slow Manual Media Planning
Today, media teams stitch together disconnected spreadsheets, verification tools, DSP setups, and BI dashboards:
- Turning a creative brief into a vetted target list, forecasting available safe inventory, pacing budgets across channels, and diagnosing why CTR dropped often takes hours or days of manual slicing across multiple screens (which is why major platforms like Amazon Ads, Teads, and InMobi introduced agentic media planning copilots in 2025–2026).

### Problem 6: Unexplained AI & Metric Disconnect
When targeting or safety tools operate as opaque black boxes:
- Brands don't know *why* a high-performing creator was excluded.
- Performance buyers don't know *whether* contextual relevance actually caused lift or if budget is stuck on stale placements.
- Stakeholders struggle to reconcile brand safety decisions with performance KPIs (ROAS, CTR, CPM) in one unified view.

---

## 4. Who Uses This & Real-World Applications

### 4.1 Target Personas (Who Benefits)

| Persona | Primary Goal | Daily Pain Today | What the Platform Gives Them |
|---|---|---|---|
| **Brand Safety & Compliance Lead** (Advertiser) | Protect brand equity without choking campaign reach | Blunt keyword lists block good news/creators; manual audits are impossible; PR fear of bad adjacencies | Brand-specific suitability profiles ("Brand DNA"), risk-tier controls, timestamped evidence audit trail, and reach-impact previews |
| **Media Planner / Performance Buyer** (Agency / In-House) | Maximize campaign KPIs (Reach, CTR, Conversions, ROAS) inside brief constraints | Slow brief-to-plan cycle; siloed reporting; blind optimization across content types | Brief-to-placement recommendations, objective-aware scoring, pacing/budget reallocation advice, and conversational BI copilot |
| **Publisher / Streaming / Creator Network** (Sell-Side) | Maximize inventory yield and CPMs; stop unfair demonetization | Keyword tools falsely flag quality journalism & diverse creators; lack standardized metadata | Automated IAB 3.1 + suitability enrichment proving content is safe/contextual, packaging high-value curated deals |
| **AdOps & Campaign Analyst** | Keep live campaigns healthy, troubleshoot drops, report to clients | 15–60 min manual troubleshooting per campaign; reconciling delivery vs suitability failures | Real-time anomaly/risk alerts, suitability vs KPI correlation dashboards, automated explanation summaries |

### 4.2 Real-World Applications & Business Scenarios

1. **Pre-Campaign Contextual Curation & Inclusion/Exclusion List Generation**
   - *Scenario:* An athletic footwear brand launches a marathon shoe campaign. Instead of generic "Sports" targeting, the platform scans 50,000 videos, finds *marathon training*, *running injury prevention*, and *race-day gear reviews*, excludes graphic injury/doping scandals, and exports a curated, brand-suitable placement/channel inclusion list before a single bid is placed.
2. **Reclaiming Safe News & Diverse Creator Inventory ("Nuance-Aware Monetization")**
   - *Scenario:* A financial services firm wants to advertise on breaking economic and geopolitical news without running beside graphic war footage or hate speech. By evaluating *editorial framing* (objective journalism = Low risk vs. graphic/inflammatory = High/Floor risk), the platform unlocks high-attention news videos that legacy keyword blockers wrongly banned.
3. **Creative-to-Context & Sentiment Alignment**
   - *Scenario:* A consumer food brand wants its joyful holiday ad placed beside celebratory cooking, family, and comedy videos (`positive` tone)—and withheld from somber news or product-recall videos (`negative` tone), even if both belong to the "Food & Drink" category.
4. **Objective-Driven Video Campaign Optimization**
   - *Scenario:* A SaaS company runs both an Awareness campaign (maximizing low-CPM qualified views on broad tech tutorials) and a Consideration/Conversion campaign (maximizing CTR on deep product-comparison videos). The optimizer shifts placement weights and budget based on each objective's reward curve, while exploring promising new video clusters safely.
5. **Post-Campaign Brand Suitability & Waste Audit**
   - *Scenario:* Quarterly governance review: compliance asks "Were any ads shown near sensitive content? How much budget went to low-quality inventory?" The platform produces an evidence-backed audit showing suitability distribution, flagged placements with transcript timestamps, and saved vs. wasted spend.
6. **Conversational Media Planning & Performance Copilot**
   - *Scenario:* A busy media buyer asks the AI Assistant: *"Why did Campaign B's CTR drop 18% this week, and where should I move $5,000 without relaxing our High-risk alcohol block?"* The assistant queries verified campaign metrics, inspects underperforming placements, invokes the optimizer, and returns a grounded recommendation with exact numbers and reasoning.
7. **CTV / OTT Program Metadata Enrichment (Sell-Side Packaging)**
   - *Scenario:* A streaming platform has inconsistent free-text genres (`"Sci-Fi Action"`, `"Thriller/Drama"`). Enrichment normalizes catalog items into IAB Content Taxonomy 3.1 categories + suitability metadata so programmatic buyers can bid confidently without raw titles leaking or being misclassified.
8. **Synthetic / AI-Generated Content & Misappropriation Screening** *(Enterprise Extension)*
   - *Scenario:* Detecting low-effort AI-generated "slop" videos, deepfakes, or unauthorized brand impersonations before brand ads land on them.

---

## 5. Industry Landscape & Standards Context

Understanding real market offerings clarifies what "table stakes" vs. "differentiating" looks like:

- **Verification & Semantic Context Leaders:** *DoubleVerify* (Universal Content Intelligence, Authentic Streaming TV), *Integral Ad Science (IAS)* (Context Control, Total TV), and *GumGum Verity* (MRC-accredited multimodal analysis) focus on multi-signal classification, brand-specific suitability tiers, and pre-bid/post-bid verification.
- **Video / Social / CTV Contextual Curation Platforms:** *Zefr* (multi-modal classification + explainable outputs + AI-generated content flags), *Channel Factory* (ViewIQ, Brand Profile Agent encoding brand DNA, intentional inclusion lists for DE&I/sustainability/news), and *Pixability* (creator intelligence + Pixie balancing suitability and performance).
- **Agentic Media Planning & Copilots:** *Amazon Ads Agent*, *Teads Ad Manager* (Strategy Builder, Control Hub, MCP interconnectivity), and *InMobi Accelerate* show the industry shift toward conversational brief-to-plan workflows, anomaly diagnostics, and human-approved automated optimization.
- **Open Industry Standards We Should Align To:**
  - **IAB Tech Lab Content Taxonomy 3.0 / 3.1:** Standardized multi-tier taxonomy decoupling *topic ("aboutness")* from *format/vector* (e.g., Sports + Live Event + Video), plus CTV `gtax`/`genres`.
  - **IAB / GARM Brand Safety & Suitability Framework:** 11 standardized sensitive categories (Adult/Explicit, Arms, Crime/Human Rights, Death/Military Conflict, Piracy, Hate Speech, Obscenity/Profanity, Drugs/Alcohol/Tobacco, Spam/Harmful, Terrorism, Sensitive Social Issues) evaluated across 4 risk tiers (**Floor**, **High**, **Medium**, **Low**).
  - **OpenRTB 2.6x:** Standard bid-request fields (`cattax`, `bcat`, `gtax`, `genres`, ECIDs) used to activate contextual inclusion/exclusion downstream.

---

## 6. Complete Feature Catalog: What Needs to Be Designed and Built

Below is the comprehensive product feature breakdown across **9 functional domains**, designed from the user problems and real-world workflows above.

Each feature is tagged by build horizon so we can separate what belongs in an **initial open-source POC** from **stretch goals** and **post-POC enterprise capabilities**:
- **`POC Core`** — Essential to prove the end-to-end value proposition and meet all brief requirements.
- **`POC Stretch`** — High-value enhancement if time/hardware allows in late POC phases.
- **`Post-POC / Enterprise`** — Important for a commercial product, explicitly deferred to keep the POC focused and open-source.

### Domain A: Video & Metadata Ingestion + Catalog Management
*Solves: fragmented, messy video metadata across sources.*

| # | Feature | Description & User Value | Horizon |
|---|---|---|---|
| A1 | **Multi-Source Video Ingestion** | Ingest video records (ID, title, description, tags, channel/creator info, duration, publish date, views/likes/comments, captions/transcripts) via batch loader or API. | `POC Core` |
| A2 | **Text Normalization & Content Deduplication** | Clean markup/noise, hash content to avoid costly re-processing of unchanged videos, and preserve raw text for audit. | `POC Core` |
| A3 | **Timestamped Transcript Chunking** | Split transcripts into overlapping time-stamped windows so safety flags and topic matches point to the exact minute/second in a video (enabling mid-roll awareness and human audit). | `POC Core` |
| A4 | **Local Speech-to-Text Fallback (ASR)** | Transcribe audio locally when captions/transcripts are missing from source metadata. | `POC Stretch` |
| A5 | **Catalog Explorer & Lineage Tracking** | Searchable inventory browser showing raw metadata, enrichment status, and exact model/taxonomy version used on each video. | `POC Core` |
| A6 | **Platform Connectors (YouTube Data API, CTV MRSS/Feeds, OpenRTB)** | Automated live feed sync from publisher CMSs, YouTube channels, and streaming catalogs. | `Post-POC` |

### Domain B: Video Content Intelligence & Enrichment
*Solves: keyword blindness and inconsistent seller tags.*

| # | Feature | Description & User Value | Horizon |
|---|---|---|---|
| B1 | **Language Detection** | Identify primary language (and confidence) across title, description, and transcript to prevent misrouting and enable regional targeting. | `POC Core` |
| B2 | **Hierarchical Topic Classification (IAB Taxonomy)** | Map each video into standardized multi-tier categories (Tier 1 -> Tier 3/4) with confidence scores and top-N ranked topics. | `POC Core` |
| B3 | **Sentiment & Emotional Tone Analysis** | Score polarity (`positive`, `neutral`, `negative`) plus tone signals (e.g., *educational/objective*, *humorous*, *alarming/controversial*) to prevent jarring ad adjacencies. | `POC Core` |
| B4 | **Keyword & Entity Extraction** | Extract salient keyphrases, brands, products, people, and themes with relevance weights for transparent search and matching. | `POC Core` |
| B5 | **Semantic Embeddings** | Generate dense meaning vectors at both video level and chunk level for conceptual similarity matching beyond exact words. | `POC Core` |
| B6 | **Format & Buyer-Moment Tagging** | Classify content format (Review, Tutorial, News, Unboxing, Podcast, Comedy) and viewer intent ("researching/comparing"). | `POC Stretch` |
| B7 | **Multimodal Visual & Audio Scene Analysis** | Frame-level vision/OCR (on-screen text, logos, visual violence/nudity) and audio tone/music detection when spoken transcripts omit visual risks. | `Post-POC` |
| B8 | **Low-Quality / MFA / Synthetic AI-Content Flagging** | Detect spam, click-farm, or purely AI-generated synthetic slop inventory so advertisers don't waste budget. | `Post-POC` |

### Domain C: Brand Safety & Customizable Brand Suitability Engine
*Solves: unsafe placements AND the 38–54% over-blocking of suitable news/creator inventory.*

| # | Feature | Description & User Value | Horizon |
|---|---|---|---|
| C1 | **11-Category × 4-Risk-Tier Safety Assessment** | Evaluate every video across all 11 IAB/GARM sensitive categories at 4 risk tiers (`Floor`, `High`, `Medium`, `Low`) plus `Safe/None`. | `POC Core` |
| C2 | **Context & Treatment Nuance Detection** | Distinguish *objective news/education* (`Low`) from *entertainment* (`Medium`), *graphic/partisan* (`High`), and *harmful/illegal promotion* (`Floor`) so journalism and creators aren't blanket-banned. | `POC Core` |
| C3 | **Explainable Evidence & Timestamp Citations** | Every safety flag surfaces the exact quoted text span, video timestamp, confidence score, and which detectors fired (rules vs. classifier vs. LLM judge). | `POC Core` |
| C4 | **Brand Profile ("Brand DNA") Configurator** | Create and save reusable brand suitability profiles: per-category risk tolerance sliders, category importance weights, custom blocked/preferred keywords/topics, and target languages. | `POC Core` |
| C5 | **Suitability Score (0–100) & Verdict Gate** | Compute a brand-specific suitability score and actionable verdict (`Suitable`, `Review`, `Blocked`) driven by the brand's worst-case tolerance breach rather than noisy averages. | `POC Core` |
| C6 | **"Over-Blocking / Reach Impact" What-If Preview** | Interactive simulator showing how tightening or loosening a suitability rule changes eligible inventory count and estimated reachable impressions (and comparing against a naive keyword blocklist). | `POC Stretch` |
| C7 | **Human-in-the-Loop Review Queue & Overrides** | Allow brand safety leads to inspect `Review` borderline videos, approve/block manually with a note, and persist overrides to inclusion/exclusion lists. | `POC Stretch` |

### Domain D: Contextual Targeting & Inventory Discovery
*Solves: post-cookie targeting relevance and manual list-building effort.*

| # | Feature | Description & User Value | Horizon |
|---|---|---|---|
| D1 | **Campaign Brief & Objective Definition** | Structured campaign setup capturing advertiser brief, objective (`Awareness`, `Consideration`, `Conversion`), budget, dates, target IAB categories, seed keywords, desired tone/sentiment, and linked Brand Profile. | `POC Core` |
| D2 | **Hybrid Contextual Matching Engine** | Combine semantic brief-to-video similarity + IAB taxonomy overlap + exact keyword/entity match + sentiment fit + language match into a weighted, inspectable relevance score. | `POC Core` |
| D3 | **Pre-Flight Inventory & Reach Forecasting** | Before launching, show how many suitable + relevant videos and estimated monthly impressions match the campaign criteria. | `POC Stretch` |
| D4 | **Curated Inclusion / Exclusion List Export** | Export vetted video IDs, channel IDs, or OpenRTB-compatible category block parameters (`bcat`) for downstream ad servers/DSPs. | `POC Stretch` |
| D5 | **Creative-to-Context Fit Scoring** | Score how well a specific ad creative's message and tone fit different video sub-segments (e.g., matching creative variant A vs. B). | `Post-POC` |

### Domain E: Campaign Optimization & Decisioning
*Solves: static media plans, wasted spend on underperforming placements, and channel over-concentration.*

| # | Feature | Description & User Value | Horizon |
|---|---|---|---|
| E1 | **Objective-Aware Placement Ranking** | Rank candidate videos using `Relevance × Suitability Gate × Expected Performance`, dynamically optimizing for CPM/reach (Awareness), CTR (Consideration), or CVR/ROAS (Conversion). | `POC Core` |
| E2 | **Adaptive Learning (Contextual Bandits)** | Continuously update placement/cluster priors from impression/click/conversion feedback, balancing exploitation of proven winners with controlled exploration of promising new themes. | `POC Core` |
| E3 | **Guardrails & Allocation Constraints** | Enforce hard suitability floor, daily budget caps, max budget share per channel/creator (diversity), and frequency caps. | `POC Core` |
| E4 | **Budget Reallocation & Actionable Recommendations** | Generate concrete optimization actions (*"Pause high-risk/low-CTR cluster X; shift $Y to cluster Z for projected +N% CTR"*), ranked by expected lift. | `POC Core` |
| E5 | **Transparent Score Decomposition ("Why This Pick?")** | Show the exact contribution of semantic match, IAB fit, keyword match, sentiment, suitability, performance prior, and whether an item was an `exploration` pick. | `POC Core` |
| E6 | **Real-Time Pre-Bid RTB Decisioning (<50 ms) & Pacing** | Ultra-low-latency OpenRTB bid-stream scoring, automated bid-shading, and cross-DSP campaign write-back. | `Post-POC` |

### Domain F: Campaign Performance Simulation & Telemetry (POC Validation Layer)
*Solves: lack of public datasets joining video text with ad clicks/conversions.*

| # | Feature | Description & User Value | Horizon |
|---|---|---|---|
| F1 | **Reproducible Synthetic Campaign Simulator** | Generate realistic daily impressions, clicks, conversions, engagement, and spend driven by content-brand affinity + suitability penalties (where unsafe placements suffer lower effectiveness or incident flags). | `POC Core` |
| F2 | **Synthetic Data Transparency** | Tag every simulated metric clearly in database and UI (`Simulated Data` badge) so stakeholders never confuse demo data with live production telemetry. | `POC Core` |
| F3 | **Baseline Comparison & Uplift Benchmarking** | Side-by-side comparison proving AI contextual optimization beats random placement and legacy category/keyword-only baselines. | `POC Core` |
| F4 | **Live Ad-Server / DSP Log Adapter** | Plug-in schema allowing real VAST/DSP/GA4 outcome logs to replace simulator output without redesigning tables or dashboard queries. | `Post-POC` |

### Domain G: Analytics Dashboard & User Experience
*Solves: siloed spreadsheets, opaque reporting, and slow troubleshooting.*

| # | Feature | Description & User Value | Horizon |
|---|---|---|---|
| G1 | **Executive KPI Overview** | Impressions, Clicks, CTR, Engagement Rate, Spend, CPM, CPC, Conversions/ROAS, Average Suitability Score, and Unsafe Impressions Prevented—filterable by campaign, date range, channel, and category. | `POC Core` |
| G2 | **Performance Breakdowns & Trends** | Time-series charts and breakdowns by IAB topic, sentiment, suitability band, and channel to see *what content actually drives ROI*. | `POC Core` |
| G3 | **Content Explorer & Safety Inspector** | Browse videos with topic pills, sentiment badges, 11-category risk heatmap, and clickable transcript quotes with timestamps. | `POC Core` |
| G4 | **Brand Suitability Workspace** | Interactive Brand Profile editor with real-time distribution chart (`Suitable` vs. `Review` vs. `Blocked`) and over-blocking recovery metrics. | `POC Core` |
| G5 | **Campaign & Optimization Workspace** | Create/edit campaigns, inspect ranked placement recommendations with score waterfall bars, trigger simulation runs, and review budget advice. | `POC Core` |
| G6 | **Saved Reports & Export** | Export campaign analytics, safety audits, and inclusion lists (CSV/PDF/JSON). | `POC Stretch` |

### Domain H: Conversational AI Assistant (AdTech Copilot)
*Solves: slow BI navigation and inability of business users to ask ad-hoc "why" and "what if" questions.*

| # | Feature | Description & User Value | Horizon |
|---|---|---|---|
| H1 | **Performance Q&A ("Talk to Your Campaigns")** | Answer natural-language questions about KPIs, trends, top/bottom content themes, and suitability breakdowns using verified database queries. | `POC Core` |
| H2 | **Placement & Safety Explainability Q&A** | Answer *"Why was video X blocked for Brand Y?"* or *"Why is this video top-ranked for Campaign Z?"* with direct evidence citations. | `POC Core` |
| H3 | **Optimization Recommendations in Chat** | Invoke the optimization engine on request (*"How can I raise Campaign A's CTR without increasing risk?"*) and present concrete, explainable proposals. | `POC Core` |
| H4 | **Source & Number Verification Transparency** | Display which queries/tools the assistant ran and verify every quoted KPI matches live database outputs (zero hallucinated numbers). | `POC Core` |
| H5 | **Conversational Brief-to-Campaign Drafting** | Turn a plain-English description into a draft campaign config + suitability rules + previewed placements, awaiting human confirmation. | `POC Stretch` |
| H6 | **One-Click Human-Approved Action Execution** | Apply approved budget shifts or blocklist additions straight from chat with audit logging. | `Post-POC` |

### Domain I: Governance, Evaluation & Trustworthiness
*Solves: unreliable AI claims, bias, security vulnerabilities, and operational drift.*

| # | Feature | Description & User Value | Horizon |
|---|---|---|---|
| I1 | **Model & Taxonomy Versioning Audit Trail** | Record exact LLM, embedding model, classifier, and IAB taxonomy versions behind every historical classification and safety score. | `POC Core` |
| I2 | **Measured Quality Evaluation Harness** | Benchmark classification F1, Floor/High safety recall & precision, quote verification rate, simulated uplift, and assistant numeric accuracy on labeled test sets. | `POC Core` |
| I3 | **Untrusted-Content & Data-Access Guardrails** | Protect the AI pipeline against prompt injection hidden inside video transcripts, and isolate the assistant behind read-only data tools. | `POC Core` |
| I4 | **RBAC, Multi-Tenancy & Clean-Room Integrations** | Role-based permissions across agency/brand accounts and privacy-safe clean-room outcome attribution. | `Post-POC` |

---

## 7. Defining the Smart POC Boundary

To deliver high practical business value within a focused open-source POC without overreaching:

| Dimension | In-Scope for Initial POC | Explicitly Deferred (Post-POC) | Why This Boundary Makes Sense |
|---|---|---|---|
| **Content Modalities** | Video metadata (title, description, tags, channel stats) + **spoken transcripts/captions** | Raw video frame computer vision, audio tone/music waveform analysis | Metadata + transcripts capture ~80–90% of topical & suitability signals using local CPU/single-GPU open-source NLP/LLMs; video decoding requires heavy GPU clusters |
| **AI Stack** | 100% local/open-source (Ollama LLMs, open Hugging Face classifiers/embeddings, LangChain/LangGraph, MABWiser, pgvector) | Paid LLM APIs, commercial verification APIs | Meets strict open-source/no-paid-API constraint and keeps all data local |
| **Performance Data** | Reproducible **Campaign Simulator** calibrated to public ad KPI distributions (`is_synthetic` flagged) + adapter-ready schema | Live DSP/Google/Meta/YouTube Ads API integrations, real user clickstreams | No public dataset joins video text with real ad clicks; simulator enables rigorous optimization & uplift evaluation |
| **Execution Mode** | Batch enrichment + pre-campaign planning + near-real-time API & dashboard | Sub-50 ms OpenRTB live programmatic bidding | Pre-campaign curation & optimization proves the intelligence layer cleanly before tackling ad-exchange latency SLAs |

---

## 8. What Technical Research Comes Next

With the use case, industry problems, applications, and full feature map established, our **next step (technical research)** should examine and lock down decisions specifically against the **`POC Core`** and **`POC Stretch`** features above:

1. **Open-Source Reusable Components & Taxonomies:** Which repositories and standards map to Domains A–I (e.g., IAB Content Taxonomy 3.0/3.1, bandit libraries, language detection, transcript tools, SQL/LangGraph patterns)?
2. **Open-Source Models & Orchestration Trade-offs:** Which local embeddings, zero-shot classifiers, sentiment models, safety guard models, and Ollama LLMs deliver the best accuracy vs. hardware footprint—and how should LangChain/LangGraph orchestrate them reliably without hallucinating?
3. **Datasets & Evaluation Strategy:** Which open, rights-cleared video, toxicity/moderation, and ad-KPI datasets exist, where the data gaps are, how to design the synthetic simulator faithfully, and how to build a small hand-labeled gold set for honest accuracy testing.
4. **Architecture, Data Model & Roadmap:** How all services fit into Docker + FastAPI + React + PostgreSQL/pgvector + Ollama, and a realistic phased implementation plan.

*(Preliminary drafts exploring those technical areas have been started in `docs/01-research.md`, `docs/02-architecture.md`, and `docs/03-plan-and-timeline.md`—ready to review, refine, or adjust once we confirm this domain scope and priorities.)*
