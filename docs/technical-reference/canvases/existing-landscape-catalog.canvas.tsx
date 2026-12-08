import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  Link,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  TextInput,
  useMemo,
  useState,
} from "cursor/canvas";

type Tab = "Open-source repos" | "Reports and papers" | "Commercial applications" | "Build vs. reuse plan";
const TABS: Tab[] = ["Open-source repos", "Reports and papers", "Commercial applications", "Build vs. reuse plan"];

type RepoCategory =
  | "All"
  | "Direct Video AdTech"
  | "IAB & Ad Protocols"
  | "Safety & Moderation"
  | "Video & NLP"
  | "Bandits & MMM"
  | "BI Copilot & Dashboards";

const REPO_CATEGORIES: RepoCategory[] = [
  "All",
  "Direct Video AdTech",
  "IAB & Ad Protocols",
  "Safety & Moderation",
  "Video & NLP",
  "Bandits & MMM",
  "BI Copilot & Dashboards",
];

type ReuseAction = "All" | "Adopt" | "Adapt Pattern" | "Caution / Defer" | "Avoid";
const REUSE_ACTIONS: ReuseAction[] = ["All", "Adopt", "Adapt Pattern", "Caution / Defer", "Avoid"];

interface RepoRow {
  name: string;
  url: string;
  category: Exclude<RepoCategory, "All">;
  license: string;
  action: Exclude<ReuseAction, "All">;
  domains: string;
  howUseful: string;
}

const REPOS: RepoRow[] = [
  { name: "jwoerner42/ZenAd", url: "https://github.com/jwoerner42/ZenAd", category: "Direct Video AdTech", license: "Apache-2.0", action: "Adapt Pattern", domains: "B2, C1, D4, G1, I1", howUseful: "Reference IAB 3.0 TSV parser, OpenRTB/VAST 4.3 export shapes, reporting KPIs (eCPM/CTR/VTR), and audit log; replace TS keyword scorer with our Python LLM/NLP." },
  { name: "rajarshidattapy/drishti", url: "https://github.com/rajarshidattapy/drishti", category: "Direct Video AdTech", license: "Unspecified", action: "Adapt Pattern", domains: "A3, C5, E5, G3", howUseful: "Blueprint for FastAPI SSE progress streaming, staged cascade (safety -> constraints -> brand fit), and timestamped score-waterfall UI (swap OpenAI for Ollama)." },
  { name: "nathanchess/twelvelabs-context-ad-engine", url: "https://github.com/nathanchess/twelvelabs-context-ad-engine", category: "Direct Video AdTech", license: "Demo", action: "Adapt Pattern", domains: "D2, E1, E3", howUseful: "Two-stage multiplicative gate (adAffinity x sceneFit) and channel/category diversity caps so one creator never monopolizes campaign budget." },
  { name: "NilBangoriya/Video-Authenticator", url: "https://github.com/NilBangoriya/Video-Authenticator", category: "Direct Video AdTech", license: "Unspecified", action: "Adapt Pattern", domains: "C2, C3, I1", howUseful: "Typed LangGraph StateGraph retrieving written policy rules via RAG before returning severity-tagged Pydantic JSON verdicts (adapt from Azure to Ollama)." },
  { name: "HetarthP/Spotlight", url: "https://github.com/HetarthP/Spotlight", category: "Direct Video AdTech", license: "Prototype", action: "Adapt Pattern", domains: "A1, E3", howUseful: "FastAPI async worker pattern and stateful campaign memory tracking past placements to enforce variety across videos." },
  { name: "AnokiAI/ContextIQ-Paper", url: "https://github.com/AnokiAI/ContextIQ-Paper", category: "Direct Video AdTech", license: "Apache-2.0", action: "Adopt", domains: "C2, D2, I2", howUseful: "Directly import Val-1/Val-2 contextual video queries/annotations for retrieval benchmarks and reuse its hate-speech CoT JSON prompt template." },
  { name: "kimjune01/vectorspace-adserver", url: "https://github.com/kimjune01/vectorspace-adserver", category: "Direct Video AdTech", license: "AGPL-3.0", action: "Avoid", domains: "B5, D2", howUseful: "Study its Python BGE sidecar + cosine/distance ranking math and click-settlement flow only; avoid code due to AGPL-3.0 copyleft." },
  { name: "BoostBoss-AI/boostboss", url: "https://github.com/BoostBoss-AI/boostboss", category: "Direct Video AdTech", license: "Prototype", action: "Adapt Pattern", domains: "F1, H3", howUseful: "Dual-mode Production vs. zero-dep Demo store keeping identical API schemas, plus MCP + OpenRTB 2.6 exposure pattern." },
  { name: "Rohith-Kaki/Youtube-Ads-Guardian-API", url: "https://github.com/Rohith-Kaki/Youtube-Ads-Guardian-API", category: "Direct Video AdTech", license: "Prototype", action: "Adapt Pattern", domains: "C1, C3", howUseful: "Minor API schema reference for transcript-grounded policy violation reporting." },
  { name: "RabbiFozle/ysob (Ad-Versary)", url: "https://github.com/fozlerabbit/ysob", category: "Direct Video AdTech", license: "Prototype", action: "Adapt Pattern", domains: "D5, H3", howUseful: "Shows how LangGraph + pgvector + FastAPI extends post-POC to evaluate ad creatives (not just videos) for cultural backlash." },
  { name: "mrtnzagustin/omniads", url: "https://github.com/mrtnzagustin/omniads", category: "Direct Video AdTech", license: "Prototype", action: "Adapt Pattern", domains: "G1", howUseful: "UI inspiration for displaying cross-channel ROAS/CTR trends alongside brand-safety guardian alerts." },

  { name: "InteractiveAdvertisingBureau/Taxonomies", url: "https://github.com/InteractiveAdvertisingBureau/Taxonomies", category: "IAB & Ad Protocols", license: "CC BY 3.0", action: "Adopt", domains: "B2, C1, D1", howUseful: "Canonical TSV source for 1,500+ Content Taxonomy 3.0/3.1 nodes, CTV genres, and 11x4 Brand Safety definitions seeded into Postgres." },
  { name: "IABTechLab/iab-mapper", url: "https://github.com/IABTechLab/iab-mapper", category: "IAB & Ad Protocols", license: "BSD-2-Clause", action: "Adopt", domains: "A1, B2, D4", howUseful: "Python library normalizing legacy categories -> IAB 3.0 via fuzzy + embeddings + Ollama rerank; emits OpenRTB/VAST IDs & SCD flags." },
  { name: "IABTechLab/iab-taxonomy-classifier", url: "https://github.com/IABTechLab/iab-taxonomy-classifier", category: "IAB & Ad Protocols", license: "Apache-2.0", action: "Adapt Pattern", domains: "B2, I2", howUseful: "Teaches formatting nodes with full tier paths and calibrating min cosine thresholds per embedding model on synthetic ground truth." },
  { name: "Optable/optable-web-sdk", url: "https://github.com/Optable/optable-web-sdk/", category: "IAB & Ad Protocols", license: "OSS SDK", action: "Adapt Pattern", domains: "B2-B4, C1", howUseful: "Production JSON contract separating assessed boolean from empty risks, keyword prominence, 8 emotions, and low<medium<high<floor." },
  { name: "jshorwitz/awesome-agentic-advertising", url: "https://github.com/jshorwitz/awesome-agentic-advertising", category: "IAB & Ad Protocols", license: "OSS", action: "Adopt", domains: "D4, I2", howUseful: "Provides vastlint-mcp & rtblint-mcp (Apache-2.0) to auto-validate any exported OpenRTB/VAST targeting JSON." },
  { name: "InteractiveAdvertisingBureau/openrtb2.x", url: "https://github.com/InteractiveAdvertisingBureau/openrtb2.x", category: "IAB & Ad Protocols", license: "Standard", action: "Adapt Pattern", domains: "D4", howUseful: "Prevents cattax default bugs by emitting explicit cattax=7/9, gtax, genres, bcat, and ECID structures in exports." },
  { name: "prebid/Prebid.js & prebid-server", url: "https://github.com/prebid/Prebid.js/", category: "IAB & Ad Protocols", license: "Apache-2.0", action: "Adapt Pattern", domains: "D4 (Post-POC)", howUseful: "Shows exact ortb2.site.content.data[].ext.cids payload where IAS/Neuwo inject contextual enrichments into live header bidding." },
  { name: "revive-adserver (+ restapi plugin)", url: "https://github.com/revive-adserver/revive-adserver/", category: "IAB & Ad Protocols", license: "GPL", action: "Avoid", domains: "F4, D4", howUseful: "Reference for Campaign -> Zone -> Banner data model & REST/MCP CRUD; avoid GPL PHP codebase in our stack." },
  { name: "venediktov/vanilla-rtb & awesome-rtb", url: "https://github.com/venediktov/vanilla-rtb/", category: "IAB & Ad Protocols", license: "OSS", action: "Caution / Defer", domains: "E6 (Post-POC)", howUseful: "Architecture reference only if scaling post-POC from batch optimization to sub-50 ms live RTB bidding." },
  { name: "pyun/guidance-rtb", url: "https://github.com/pyun/guidance-rtb", category: "IAB & Ad Protocols", license: "OSS", action: "Adapt Pattern", domains: "F1", howUseful: "Reference architecture for building a scalable seeded Data & Load Generator for synthetic campaign simulation." },

  { name: "KOKOSde/localmod", url: "https://github.com/KOKOSde/localmod", category: "Safety & Moderation", license: "OSS", action: "Adapt Pattern", domains: "C1, I3", howUseful: "4-model weighted toxicity ensemble formula + DeBERTa prompt-injection classifier to sanitize untrusted transcripts before Ollama." },
  { name: "unitaryai/detoxify", url: "https://github.com/unitaryai/detoxify", category: "Safety & Moderation", license: "Apache-2.0", action: "Adopt", domains: "C1, C2", howUseful: "Adopt 'unbiased' model for cheap profanity/hate/threat pre-scoring while gating benign swearing with LLM framing checks." },
  { name: "MoritzLaurer/zeroshot-classifiers", url: "https://huggingface.co/collections/MoritzLaurer/zeroshot-classifiers", category: "Safety & Moderation", license: "MIT (-c data)", action: "Adopt", domains: "B2, C1", howUseful: "Primary NLI reranker (deberta-v3 / bge-m3 8k / ModernBERT) for top-15 IAB nodes & soft scoring of all 11 risk categories." },
  { name: "Knowledgator/GLiClass", url: "https://github.com/knowledgator/GLiClass", category: "Safety & Moderation", license: "Apache-2.0", action: "Adopt", domains: "B2, C1", howUseful: "Single-pass ModernBERT zero-shot classifier (~10x faster than NLI cross-encoders) for high-throughput batching of 10K videos." },
  { name: "notAI-tech/NudeNet", url: "https://github.com/notAI-tech/nudenet", category: "Safety & Moderation", license: "OSS", action: "Caution / Defer", domains: "B7 (Post-POC)", howUseful: "ONNX YOLOv8 visual nudity detector ready when expanding from transcript-only POC to thumbnail/keyframe checks." },
  { name: "microsoft/presidio", url: "https://github.com/microsoft/presidio", category: "Safety & Moderation", license: "MIT", action: "Adopt", domains: "I3", howUseful: "Scrubs accidental PII (emails, phones, names) in transcripts/comments before LLM prompting or analytics export." },
  { name: "Ollama Guard Models (llama-guard3 / granite3)", url: "https://ollama.com/library/llama-guard3", category: "Safety & Moderation", license: "Llama / Apache-2.0", action: "Caution / Defer", domains: "C1", howUseful: "Optional extra ensemble vote with Hazard->IAB mapping; granite3-guardian is Apache-2.0, llama-guard3 is optional open-weight." },

  { name: "SYSTRAN/faster-whisper", url: "https://github.com/SYSTRAN/faster-whisper", category: "Video & NLP", license: "MIT", action: "Adopt", domains: "A3, A4 (Stretch)", howUseful: "INT8 local speech-to-text with exact word/segment timestamps when ingested videos lack captions." },
  { name: "jdepoix/youtube-transcript-api", url: "https://github.com/jdepoix/youtube-transcript-api", category: "Video & NLP", license: "MIT", action: "Caution / Defer", domains: "A1, A3", howUseful: "Enables live URL paste in demo to extract timestamped captions without an API key (keep main corpus rights-cleared)." },
  { name: "yt-dlp/yt-dlp", url: "https://github.com/yt-dlp/yt-dlp", category: "Video & NLP", license: "Unlicense", action: "Caution / Defer", domains: "A1, A4", howUseful: "Fallback metadata/audio utility for approved URLs; avoid bulk scraping to prevent ToS violations." },
  { name: "pemistahl/lingua-py", url: "https://github.com/pemistahl/lingua-py", category: "Video & NLP", license: "Apache-2.0", action: "Adopt", domains: "B1", howUseful: "Detects language reliably even on 5-10 word video titles to route English vs. multilingual models and filter campaigns." },
  { name: "AniLeo-01/videoRAG", url: "https://github.com/AniLeo-01/videoRAG", category: "Video & NLP", license: "OSS", action: "Adapt Pattern", domains: "A3, B5, G3", howUseful: "Merges short caption snippets into 20-45s semantic windows while keeping exact start_s/end_s YouTube timestamp deep-links." },
  { name: "AyhamJo7/VideoRAG & OpenMontage", url: "https://github.com/calesthio/OpenMontage", category: "Video & NLP", license: "OSS", action: "Adapt Pattern", domains: "A1, A3", howUseful: "Captions priority cascade (manual->auto->Whisper) plus overlapping temporal chunking so safety quotes are never cut mid-sentence." },
  { name: "MaartenGr/BERTopic", url: "https://github.com/MaartenGr/BERTopic", category: "Video & NLP", license: "MIT", action: "Adopt", domains: "B2, B4, E2", howUseful: "Offline clustering on bge-m3 vectors to surface granular trending themes & natural bandit arms inside broad IAB categories." },

  { name: "fidelity/mabwiser", url: "https://github.com/fidelity/mabwiser/", category: "Bandits & MMM", license: "Apache-2.0", action: "Adopt", domains: "E1, E2", howUseful: "Core Python contextual bandit engine (Thompson Sampling, LinUCB, LinTS) persisting arm beliefs cleanly in PostgreSQL." },
  { name: "fidelity/mab2rec", url: "https://github.com/fidelity/mab2rec/", category: "Bandits & MMM", license: "Apache-2.0", action: "Adapt Pattern", domains: "E1, E2", howUseful: "Evaluate top-k recommender wrapper over MABWiser; fall back to direct MABWiser if custom suitability/diversity rules need tighter control." },
  { name: "TylerJForstrom/BanditFeed", url: "https://github.com/TylerJForstrom/BanditFeed", category: "Bandits & MMM", license: "Prototype", action: "Adapt Pattern", domains: "E5, F3, G5", howUseful: "Goldmine UX blueprint: Exploration vs. Exploit badges, tightening confidence intervals, regret/uplift curves, and 'Why this pick' panel." },
  { name: "dynamicpricing-ai/banditdb", url: "https://github.com/dynamicpricing-ai/banditdb", category: "Bandits & MMM", license: "OSS", action: "Adapt Pattern", domains: "E2, E3, F3, I2", howUseful: "Teaches logging selection propensities for IPS/Doubly Robust OPE, delayed conversion rewards, Lagrangian pacing, and CI diagnostics." },
  { name: "VowpalWabbit/vowpal_wabbit", url: "https://github.com/VowpalWabbit/vowpal_wabbit/", category: "Bandits & MMM", license: "BSD-3-Clause", action: "Caution / Defer", domains: "E2, E6 (Post-POC)", howUseful: "Production scale-out path when live event throughput outgrows in-process Python bandits." },
  { name: "google/meridian", url: "https://github.com/google/meridian", category: "Bandits & MMM", license: "Apache-2.0", action: "Caution / Defer", domains: "E4 (Post-POC)", howUseful: "Complements video bandits with Bayesian macro channel reach/frequency & saturation modeling across YouTube, CTV, and Search." },
  { name: "pymc-labs/pymc-marketing & Robyn", url: "https://github.com/pymc-labs/pymc-marketing/", category: "Bandits & MMM", license: "Apache-2.0 / MIT", action: "Adapt Pattern", domains: "E4, F1", howUseful: "Inspires modeling diminishing returns (saturation) per topic cluster in simulator & budget-shift advice so 100% spend isn't pushed to 1 topic." },
  { name: "uber/causalml", url: "https://github.com/uber/causalml", category: "Bandits & MMM", license: "Apache-2.0", action: "Caution / Defer", domains: "F3 (Post-POC)", howUseful: "Post-POC upgrade from simulated uplift to real geo/holdout causal incrementality measurement." },
  { name: "RUCAIBox/RecBole", url: "https://github.com/RUCAIBox/RecBole/", category: "Bandits & MMM", license: "Academic-only clause", action: "Avoid", domains: "E1", howUseful: "Explicitly avoid for product builds because README restricts code and data to academic use only." },

  { name: "melisklc0/analytics-copilot", url: "https://github.com/melisklc0/analytics-copilot", category: "BI Copilot & Dashboards", license: "OSS", action: "Adapt Pattern", domains: "H1, H4, I3", howUseful: "Crucial guardrail: pre-compute Postgres KPI views and enforce SQLGlot 3-layer AST validation (blocking raw LLM GROUP BY/JOIN math)." },
  { name: "phoebexd99/CHATBI1.0", url: "https://github.com/phoebexd99/CHATBI1.0", category: "BI Copilot & Dashboards", license: "OSS", action: "Adapt Pattern", domains: "H1, H4, I2", howUseful: "Stream node-level LangGraph SSE traces in chat and build a 45-question Golden Evaluation Suite checking routing & refusal." },
  { name: "Canner/WrenAI", url: "https://github.com/canner/wrenai/", category: "BI Copilot & Dashboards", license: "Apache-2.0 (core)", action: "Adapt Pattern", domains: "G1, H1, I1", howUseful: "Git-versioned semantic metric definitions (CTR, TrueCPM, Suitability) shared cleanly between React charts and AI Assistant." },
  { name: "vanna-ai/vanna", url: "https://github.com/vanna-ai/vanna", category: "BI Copilot & Dashboards", license: "MIT (core)", action: "Adapt Pattern", domains: "H1, H4", howUseful: "Return inline table + mini chart specs alongside assistant answers, hiding executed SQL inside an expandable audit drawer." },
  { name: "koroshgodarzi/DB-agent & reflecting_agent", url: "https://github.com/koroshgodarzi/DB-agent", category: "BI Copilot & Dashboards", license: "OSS", action: "Adapt Pattern", domains: "H1, H3", howUseful: "Clean FastAPI + LangGraph + ChatOllama + Postgres read-only SQL reflection boilerplate." },
  { name: "zenitsu0509/InsightPilot", url: "https://github.com/zenitsu0509/InsightPilot", category: "BI Copilot & Dashboards", license: "OSS", action: "Adapt Pattern", domains: "G1, G6, H1", howUseful: "Run deterministic trend regression & z-score anomaly detection in Python first so Ollama explains verified anomalies." },
  { name: "helanan/martech-health-dashboard", url: "https://github.com/helanan/martech-health-dashboard", category: "BI Copilot & Dashboards", license: "OSS", action: "Adapt Pattern", domains: "G1, G2", howUseful: "Clean FastAPI + React + Vite + Recharts architecture template for campaign KPIs and timelines." },
  { name: "apache/superset & evidence-dev/evidence", url: "https://github.com/apache/superset/", category: "BI Copilot & Dashboards", license: "Apache-2.0 / MIT", action: "Caution / Defer", domains: "G6 (Post-POC)", howUseful: "Optional enterprise BI embedding later; custom React stays better for interactive Brand DNA sliders & video drawers in POC." },
];

const REPORTS = [
  { title: "IAB Content Taxonomy 3.0 / 3.1 & Guide", org: "IAB Tech Lab (2022-2026)", usefulness: "Seeds iab_nodes hierarchy (B2), vector format separation, and 11x4 safety risk definitions injected into our LLM judge prompt (C1/C2)." },
  { title: "GARM Discontinuation & Post-GARM Governance", org: "WFA / IAB (2024-2026)", usefulness: "Prevents outdated claims; shifts design from a rigid global standard to brand-customizable tolerance profiles (C4)." },
  { title: "Evolving Keyword Based Approaches in Video", org: "IAB (June 2026)", usefulness: "Directs C2 prompts to evaluate editorial framing, tone, and intent rather than isolated sensitive keywords." },
  { title: "IAS + Reuters Keyword Blocking Study", org: "IAS / Reuters (AdExchanger)", usefulness: "Inspires a killer demo comparison (C6/G4): measure 'Suitable Inventory Rescued vs. Legacy Keyword Blocklist' on our corpus (vs. 54% baseline)." },
  { title: "Beyond Brand Safety Research Report", org: "ThinkNewsBrands (Sept 2026)", usefulness: "Provides secondary over-blocking baseline (57% flagged, 38% low-sensitivity stories lost) to test our news-journalism accuracy." },
  { title: "Programmatic Transparency Benchmark", org: "ANA / TAG TrustNet (Q3 2026)", usefulness: "Shapes executive KPI cards (G1): surface 'Quality-Adjusted TrueCPM' and 'Unsuitable Spend Saved' alongside raw CTR/CPM." },
  { title: "21st Media Quality Report", org: "Integral Ad Science (July 2026)", usefulness: "Supplies realistic ~80% video viewability and channel risk skew baselines to calibrate our synthetic simulator (F1)." },
  { title: "Global Insights 2026: Media Quality in the Age of AI", org: "DoubleVerify (2026)", usefulness: "Frames GenAI slop & bot/IVT proliferation as a clear Post-POC roadmap item (B8) and informs audit metadata." },
  { title: "State of Programmatic 2025", org: "Comscore Proximic (2025)", usefulness: "Quantifies market shift to ID-free contextual (41% primary ID-loss defense, 52% raising spend) for stakeholder storytelling." },
  { title: "Classifying Video Ads / Anatomy of Outcomes / State of Data", org: "IAB (2025-2026)", usefulness: "Adds genre/sentiment, duration/structure, and lifecycle fields to videos schema (A1/B3) and splits objective optimization (E1)." },
  { title: "Attention Measurement Guidelines v1.0", org: "IAB & MRC (Nov 2025)", usefulness: "Keeps Engagement/Attention cleanly separated from Campaign Outcomes (CTR/Conversions) in dashboard KPIs (G1)." },
  { title: "Programmatic CTV Guide & Buyer Confidence", org: "IAB Europe / IAB (2026)", usefulness: "Validates normalizing raw genres to IAB 3.1 (B2) and surfacing program/video transparency (G3) to win buyer confidence." },
  { title: "Proof and Story: State of Contextual 2026", org: "NoFluff Advisory (2026)", usefulness: "Provides an independent 6-axis capability matrix (meaning, emotion, narrative, recency, CTV, agentic) to grade our POC." },
];

const PAPERS = [
  { title: "ContextIQ (arXiv:2410.22233)", venue: "WACV 2025 (Anoki)", usefulness: "Adopt 'metadata sentence' trick (concatenate entities/topics/tone into text embedded by bge-m3) + use Val-1/Val-2 datasets for retrieval eval." },
  { title: "AI vs. Human Moderators (arXiv:2508.05527)", venue: "ICCV 2025 (Zefr)", usefulness: "Validates transcript-only viability (0.84 F1 vs 0.86 open VLM), exposes ~8% visual-only gap, and adds idiom traps ('grass dealer', 'sex toys') to gold set." },
  { title: "Scaling Up LLM Reviews (arXiv:2402.14590)", venue: "arXiv 2024 (Google Ads)", usefulness: "Justifies our 2-tier funnel: cheap rules/embeddings on 100%, deduplicate/cluster, invoke Ollama judge only on borderline/cluster items (>1,000x savings)." },
  { title: "BLM-Guard (arXiv:2602.18193)", venue: "arXiv Feb 2026", usefulness: "Inspires cross-field drift detection (C2): check if benign clickbait titles/descriptions contradict risky spoken transcripts." },
  { title: "BTZSC Zero-Shot Benchmark", venue: "ICLR / HF Blog (Aug 2026)", usefulness: "Validates embedding-first + top-k rerank speed/accuracy trade-off and proves verbalized label descriptions beat bare words." },
  { title: "NextAds (arXiv:2603.02137)", venue: "arXiv Mar 2026", usefulness: "Defines strict privacy guardrail (I3): contextual matching never infers or stores sensitive user-level attributes." },
  { title: "Video-Ad Consumption on YouTube (1604.07890)", venue: "arXiv", usefulness: "Calibrates ad-view, category duration, and skip priors in our synthetic campaign simulator (F1)." },
];

const COMMERCIAL_APPS = [
  { vendor: "DoubleVerify (UCI / Authentic Streaming TV)", segment: "Verification & Context", usefulness: "Separate pre-campaign suitability gating from post-campaign delivery verification & AI-quality KPIs (C5, G1)." },
  { vendor: "Integral Ad Science / IAS (Context Control / TMQ)", segment: "Verification & Context", usefulness: "Headline 'Brand Safety Rate (% non-Floor)' metric + 'Inventory Rescued vs. Keyword Blocklist' counter (C6, G1)." },
  { vendor: "Peer39 (acq. Adloox 2026)", segment: "Pre-Bid Contextual", usefulness: "Deep taxonomy granularity + language filtering in pre-campaign matching and OpenRTB payloads (B1, B2, D4)." },
  { vendor: "Zefr", segment: "Video / Social Suitability", usefulness: "Reason-coded 'no black box' policy: store exact evidence spans, timestamps, and model votes on every decision (C3, I1)." },
  { vendor: "Channel Factory (ViewIQ / Brand Profile Agent)", segment: "Video / CTV Curation", usefulness: "Add Intentional Inclusion Lists (positively boost preferred journalism/creators/themes) alongside risk exclusions (C4, D4)." },
  { vendor: "Pixability (Pixie)", segment: "YouTube Suitability & ROI", usefulness: "Explicitly couple Suitability x Relevance x Expected Performance so brand protection improves rather than hurts ROI (E1)." },
  { vendor: "Sightly (Brand Mentality)", segment: "Video / CTV Suitability", usefulness: "Offer 'Embrace vs. Avoid' Brand DNA sliders and starter brand presets (Conservative, Mainstream, Gaming) in UI (C4)." },
  { vendor: "GumGum (Verity)", segment: "Multimodal Contextual", usefulness: "Include explicit 'Made for Kids / COPPA compliance' risk rule essential for alcohol/finance/pharma advertisers (C1, C4)." },
  { vendor: "Wurl (Content Intelligence / Moment Match)", segment: "CTV Scene Context", usefulness: "Tag emotional register (Joy, Tension, Objective, Humor) so ads match creative mood and avoid jarring news adjacencies (B3)." },
  { vendor: "IRIS.TV (IRIS_ID)", segment: "CTV Context Plumbing", usefulness: "Assign opaque content_context_id / ECID-shaped identifiers on enriched videos so downstream exports stay clean (A5, D4)." },
  { vendor: "Anoki (ContextIQ)", segment: "CTV Retrieval", usefulness: "Aggregate modular text/metadata/tone experts rather than betting on one monolithic model (D2)." },
  { vendor: "Seedtag (Liz AI)", segment: "Neuro-Contextual", usefulness: "Pair hierarchical IAB categories with flexible interest/intent clusters via BERTopic & semantic search (B6, D2)." },
  { vendor: "Illuma", segment: "In-Flight Contextual AI", usefulness: "In-flight expansion: when bandits see a video cluster outperforming, query pgvector for nearest semantic neighbors to scale reach (E2)." },
  { vendor: "Captify", segment: "Query Intent", usefulness: "Detect buyer-intent framing ('reviewing / comparing / how-to') vs. passive entertainment for high-CTR campaigns (B6)." },
  { vendor: "Barometer (+ Sounder, Proximic Audio)", segment: "Audio Suitability", usefulness: "Validates that full spoken transcripts mapped to IAB definitions deliver high-accuracy suitability before pixels (A3, C1)." },
  { vendor: "Amazon Ads Agent / Teads Ad Manager / InMobi Accelerate", segment: "Agentic AdTech Copilots", usefulness: "Control Hub <60s anomaly diagnostics, brief-to-plan drafting, and human-approved optimization gates (G1, H1-H5)." },
];

function ReposTab() {
  const [cat, setCat] = useState<RepoCategory>("All");
  const [action, setAction] = useState<ReuseAction>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REPOS.filter((r) => {
      if (cat !== "All" && r.category !== cat) return false;
      if (action !== "All" && r.action !== action) return false;
      if (q && !`${r.name} ${r.domains} ${r.howUseful}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [cat, action, query]);

  const tones = filtered.map((r) => {
    if (r.action === "Adopt") return "success" as const;
    if (r.action === "Adapt Pattern") return "info" as const;
    if (r.action === "Caution / Defer") return "warning" as const;
    return "danger" as const;
  });

  return (
    <Stack gap={16}>
      <Row gap={12} align="center" wrap>
        <div style={{ minWidth: 260, flex: 1 }}>
          <TextInput value={query} onChange={setQuery} placeholder="Search by repo, feature code (C2, E1, H4), or pattern..." />
        </div>
        {REUSE_ACTIONS.map((a) => (
          <Pill key={a} active={a === action} onClick={() => setAction(a)}>
            {a}
          </Pill>
        ))}
      </Row>

      <Row gap={8} wrap>
        {REPO_CATEGORIES.map((c) => (
          <Pill key={c} size="sm" active={c === cat} onClick={() => setCat(c)}>
            {c}
          </Pill>
        ))}
      </Row>

      <Text size="small" tone="tertiary">
        {`Showing ${filtered.length} of ${REPOS.length} repositories (green = Adopt, blue = Adapt Pattern, yellow = Caution/Defer, red = Avoid)`}
      </Text>

      <Table
        stickyHeader
        striped
        headers={["Repository", "Category", "License", "Action", "Features", "How it is useful for our use case"]}
        rows={filtered.map((r) => [
          <Link key={r.name} href={r.url}>
            {r.name}
          </Link>,
          r.category,
          r.license,
          r.action,
          r.domains,
          r.howUseful,
        ])}
        rowTone={tones}
        emptyMessage="No repositories match the current filter."
      />
    </Stack>
  );
}

function ReportsPapersTab() {
  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H2>Public industry reports and standards: specific usefulness</H2>
        <Table
          stickyHeader
          striped
          headers={["Report / Standard", "Org & Date", "How it informs our platform"]}
          rows={REPORTS.map((r) => [r.title, r.org, r.usefulness])}
        />
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Academic papers and benchmarks: specific usefulness</H2>
        <Table
          stickyHeader
          striped
          headers={["Paper / Benchmark", "Venue / ID", "Concrete engineering & evaluation value"]}
          rows={PAPERS.map((p) => [p.title, p.venue, p.usefulness])}
        />
      </Stack>
    </Stack>
  );
}

function CommercialAppsTab() {
  return (
    <Stack gap={16}>
      <Text tone="secondary">
        Each commercial platform teaches a concrete product feature, metric, or workflow we can build transparently on
        open-source components without vendor lock-in.
      </Text>
      <Table
        stickyHeader
        striped
        headers={["Platform / Product", "Segment", "Concrete feature / idea useful for our POC"]}
        rows={COMMERCIAL_APPS.map((a) => [a.vendor, a.segment, a.usefulness])}
      />
    </Stack>
  );
}

function BuildVsReuseTab() {
  return (
    <Stack gap={20}>
      <Callout tone="info" title="Strategic synthesis: why no single repo fits, and how we assemble the stack">
        We adopt permissive open-source foundations for taxonomies, NLP, moderation, bandits, and SQL AST safety—then
        build the connecting suitability scorer, campaign simulator, React workspaces, and grounded Ollama assistant
        using the best patterns extracted from Drishti, ContextIQ, analytics-copilot, BanditFeed, and commercial leaders.
      </Callout>

      <Grid columns={2} gap={16} align="start">
        <Card>
          <CardHeader>Direct open-source dependencies to adopt</CardHeader>
          <CardBody>
            <Table
              headers={["Component", "Domains", "Why"]}
              rows={[
                ["IAB Taxonomies 3.0/3.1", "B2, C1, D1", "Official CC BY 3.0 hierarchy + 11x4 safety defs"],
                ["IABTechLab/iab-mapper", "A1, B2, D4", "BSD-2-Clause Python local taxonomy + Ollama rerank"],
                ["ContextIQ Val-1/Val-2", "D2, I2", "Apache-2.0 video ad retrieval eval + CoT prompt"],
                ["MoritzLaurer NLI + GLiClass", "B2, C1", "Fast zero-shot classification + 8k context"],
                ["detoxify + presidio + lingua-py", "B1, C1, I3", "Unbiased toxicity, PII scrub, short-text lang ID"],
                ["MABWiser + BERTopic + sqlglot", "B4, E2, H1", "Python bandits, topic clustering, SQL AST guard"],
              ]}
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>High-leverage features extracted from findings</CardHeader>
          <CardBody>
            <Table
              headers={["Feature / Trick", "Inspired by", "Value to our POC"]}
              rows={[
                ["Inventory Rescued vs. Keywords", "IAS / ThinkNewsBrands", "Quantifies business ROI of semantic suitability"],
                ["TrueCPM & Waste Saved KPIs", "ANA Transparency", "Executive-grade spend & quality reporting"],
                ["Metadata Sentence + Verbalization", "ContextIQ + BTZSC", "Higher embedding & zero-shot accuracy locally"],
                ["Funnel -> Ollama on Edge Cases", "arXiv:2402.14590", "Scales 10K videos locally without LLM bottleneck"],
                ["Certified KPI Marts + SQLGlot", "analytics-copilot", "Zero hallucinated math in 8B/14B Ollama chat"],
                ["Brand DNA + pgvector Expansion", "Channel Factory + Illuma", "Embrace positive creators + scale winning clusters"],
              ]}
            />
          </CardBody>
        </Card>
      </Grid>
    </Stack>
  );
}

export default function ExistingLandscapeCatalogCanvas() {
  const [tab, setTab] = useState<Tab>("Open-source repos");
  const adoptCount = useMemo(() => REPOS.filter((r) => r.action === "Adopt").length, []);
  const patternCount = useMemo(() => REPOS.filter((r) => r.action === "Adapt Pattern").length, []);

  return (
    <Stack gap={20} style={{ padding: 24, maxWidth: 1160 }}>
      <Stack gap={8}>
        <H1>Landscape Analysis: How Every Finding Helps Our AdTech Platform</H1>
        <Text tone="secondary">
          Item-by-item evaluation of open-source repositories, industry reports, academic papers, and commercial
          applications—mapped directly to our features (Domains A–I).
        </Text>
        <Row gap={24} wrap>
          <Stat value={REPOS.length} label="Repos analyzed" />
          <Stat value={adoptCount} label="Direct Adopt picks" tone="success" />
          <Stat value={patternCount} label="Adapt Pattern picks" tone="info" />
          <Stat value={REPORTS.length + PAPERS.length + COMMERCIAL_APPS.length} label="Reports, papers & commercial apps" />
        </Row>
      </Stack>

      <Row gap={8} wrap>
        {TABS.map((t) => (
          <Pill key={t} active={t === tab} onClick={() => setTab(t)}>
            {t}
          </Pill>
        ))}
      </Row>

      {tab === "Open-source repos" && <ReposTab />}
      {tab === "Reports and papers" && <ReportsPapersTab />}
      {tab === "Commercial applications" && <CommercialAppsTab />}
      {tab === "Build vs. reuse plan" && <BuildVsReuseTab />}
    </Stack>
  );
}
