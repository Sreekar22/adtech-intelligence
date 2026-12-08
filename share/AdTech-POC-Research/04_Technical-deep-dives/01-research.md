# 01 - Research: Repositories, Models, Datasets, Dependencies

> Status: pre-implementation research. Written 2026-11-25.
> Facts marked **(verified)** were checked against the source (repo, model card, dataset card) during this research.
> Items marked **(candidate)** come from general knowledge and still need a license and fit check before adoption.
> Re-verify versions, licenses and model tags before pinning them in `pyproject.toml` / `docker-compose.yml`.

## 0. Key finding that shapes the whole POC

**No public dataset joins video content with ad performance** (content text + which ad ran against it + impressions/clicks).
Public data falls into three disconnected groups:

1. Video metadata and transcripts (no ad outcomes)
2. Ad or campaign performance (no content semantics)
3. Moderation or toxicity labels (no ad context)

Consequence: the POC must use a **synthetic campaign-performance simulator** that is driven by a hidden content-to-brand affinity model.
That gives us ground truth to evaluate whether the optimizer actually learns, which real public data cannot give us.
The simulator must be clearly labeled as synthetic in the UI so nobody mistakes the KPIs for real results.

## 1. Reusable repositories and components

License column: "OSI" means an OSI-approved open-source license. "Open-weight" means weights are downloadable but the license has usage terms.

### 1.1 Use as dependencies or data

| Component | What it gives us | License | Verdict |
|---|---|---|---|
| [IAB Tech Lab Taxonomies](https://github.com/InteractiveAdvertisingBureau/Taxonomies) | Content Taxonomy 3.0 (`main`), 3.1 (`develop`, adds Thriller genre). Brand-safety categories live under "Sensitive Topics" | CC BY 3.0 (verified) | **Adopt.** Use as the classification label space. Pin to a commit; 3.1 is on a non-default branch. |
| IAB Brand Safety & Suitability framework (GARM-derived) | 11 sensitive categories x 4 risk levels (Floor, High, Medium, Low) | Public framework | **Adopt.** Defines our safety output schema (verified). |
| [fidelity/mabwiser](https://github.com/fidelity/mabwiser) | Contextual and context-free bandits: LinUCB, LinTS, Thompson Sampling, UCB1, epsilon-greedy. scikit-learn-style API | Apache-2.0 (verified) | **Adopt** for the placement optimizer. |
| [fidelity/mab2rec](https://github.com/fidelity/mab2rec) | Bandit-based top-k recommender on top of MABWiser | Apache-2.0 (verified) | **Evaluate.** Use if its (user, item, response) shape fits our (campaign-context, placement, reward) shape; otherwise call MABWiser directly. |
| [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) | Fast local speech-to-text when no transcript exists | MIT (verified) | **Adopt, optional** (Phase 2+). Not needed if datasets ship transcripts. |
| [yt-dlp](https://github.com/yt-dlp/yt-dlp) | Media and metadata download | Unlicense (verified) | **Optional, legal review first.** Scraping YouTube may violate its Terms of Service. Prefer rights-cleared datasets for the POC. |
| [youtube-transcript-api](https://github.com/jdepoix/youtube-transcript-api) | Fetch existing captions | MIT (verified) | **Optional, same legal caveat as yt-dlp.** |
| [lingua-py](https://github.com/pemistahl/lingua-py) | Language detection | Apache-2.0 (verified) | **Adopt.** Accurate on short text such as titles. |
| [Knowledgator/GLiClass](https://github.com/knowledgator/GLiClass) | Single-pass zero-shot classifier, ~10x faster than cross-encoders | Apache-2.0 (verified) | **Evaluate** as a fast first-stage classifier. |
| BERTopic | Unsupervised topic discovery to find gaps in the IAB mapping | MIT (verified via search synthesis) | **Candidate**, analysis tooling only, not runtime. |

### 1.2 Reference implementations (read, do not depend on)

These are small or young repos. Use them for patterns. Do not vendor their code without checking the license file.

| Repo | Why it is useful | Caveat |
|---|---|---|
| [koroshgodarzi/DB-agent](https://github.com/koroshgodarzi/DB-agent) | Closest match to our assistant: FastAPI + LangGraph + langchain-ollama + PostgreSQL + docker-compose. Nodes: schema, generate SQL, run read-only, summarize | Free-form text-to-SQL; we will constrain it (see architecture) |
| [minha-saxena/reflecting_agent](https://github.com/minha-saxena/reflecting_agent) | Generate, execute, reflect loop in LangGraph with SELECT-only guardrails | SQLite, demo scale |
| [TylerJForstrom/BanditFeed](https://github.com/TylerJForstrom/BanditFeed) | LinUCB / Thompson with a "why this pick" panel and regret curves. Good UX reference for explainability | SQLite, in-memory sessions |
| [TheRealLuro/Neuthek](https://github.com/TheRealLuro/Neuthek) | FastAPI + PostgreSQL 16 + pgvector layout, LinUCB state in Postgres | Source not yet released as open source. Reference only |
| [vishalm/AURA](https://github.com/vishalm/AURA) | Contextual-bandit decisioning architecture (event stream, segments, ranking API) | Architecture reference only |

### 1.3 Build ourselves (no good OSS fit found)

- Brand suitability scoring engine (brand profiles x content risk to explainable score)
- Content-to-campaign matcher (hybrid semantic + taxonomy + keyword relevance)
- Synthetic campaign simulator
- KPI dashboard and assistant tools

## 2. Models and frameworks

Guiding rule: prefer Apache-2.0 / MIT. Where only an open-weight license exists, isolate the model behind an interface so it can be swapped.

### 2.1 LLMs on Ollama

| Role | Primary | Alternative | Notes |
|---|---|---|---|
| General reasoning, structured JSON, assistant | `qwen3:8b` (8 GB VRAM) / `qwen3:14b` (12-16 GB) / `qwen3:32b` (24 GB) | `llama3.3:70b` (48 GB+) | Qwen3 is Apache-2.0. Ollama sizes: 8b is 5.2 GB, 14b 9.3 GB, 32b 20 GB (verified, llmhardware.io guide dated 2026-11-22) |
| Safety judge (adjudicator for ambiguous cases) | Same `qwen3` model with a schema-constrained prompt | `gpt-oss:20b` | Needs structured output; `ChatOllama` supports it (verified) |
| Moderation signal | `llama-guard3:1b` (1.6 GB) | `shieldgemma:2b`, `granite3-guardian:2b`, `llama-guard3:8b` | See guard-model note below |

**Guard-model note.** A published comparison (Ollama 0.40.9, XSTest, CPU-only) measured `llama-guard3:1b` at 85.1% accuracy with 7% of safe prompts flagged and 75% of unsafe caught.
`shieldgemma:2b` and `granite3-guardian:2b` were 77% accuracy, and the three models agreed on only 59% of prompts (verified, aitoollabs.dev, 2026-10).
Takeaways for us:

- No single guard model is ground truth. Treat each as one **signal** feeding an ensemble.
- Guard models are trained for LLM prompt/response safety (MLCommons hazards), not for GARM/IAB suitability. A **mapping table** from guard categories to the 11 IAB categories is required, and some IAB categories (for example "Sensitive Social Issues", "Online Piracy") have no guard equivalent and must come from the LLM judge plus zero-shot classifier.
- Llama Guard 3 is under the Llama community license. That is open-weight, not OSI. Keep it optional.

### 2.2 Embeddings

| Model | Dimensions | Context | Size | Notes |
|---|---|---|---|---|
| **`bge-m3`** (default) | 1024 | 8192 | 1.2 GB | Multilingual (100+ languages), no query prefix needed. Fits a plain `vector(1024)` column under the pgvector HNSW 2000-dim limit (verified) |
| `qwen3-embedding:0.6b` | 1024 (reducible) | 32K | 639 MB | Strong newer option; benchmark against bge-m3 |
| `embeddinggemma-2:270m` | 768 | 8192 | 304 MB | CPU-friendly; Gemma license |
| `nomic-embed-text-v2-moe` | 768 | 512 | 958 MB | Short context limits transcripts |

Rules (verified from Ollama and pgvector docs):

- Use the same model for indexing and querying. Switching models requires a full re-index.
- `/api/embed` returns normalized vectors, so cosine and dot product rank identically. Use cosine.
- pgvector HNSW: `vector` up to 2000 dims, `halfvec` up to 4000. Default `m=16, ef_construction=64`.
- With a `WHERE` filter, HNSW filters after the index scan and can return fewer rows. pgvector 0.8.0+ has iterative scans (`hnsw.iterative_scan`) to address this. Relevant because we filter by language and suitability.
- Hybrid retrieval (dense + Postgres full-text via Reciprocal Rank Fusion, k=60) is a proven pattern for this stack.

### 2.3 Classification, sentiment, language

| Task | Model | License | Why |
|---|---|---|---|
| Zero-shot topic (English) | `MoritzLaurer/deberta-v3-large-zeroshot-v2.0` | MIT base; `-c` variants use only commercially-friendly training data | Best English accuracy; 512-token limit (verified) |
| Zero-shot topic (multilingual, long) | `MoritzLaurer/bge-m3-zeroshot-v2.0` | MIT base | 100+ languages, 8192 tokens (verified) |
| Fast first stage | GLiClass (ModernBERT variant, 8k context) | Apache-2.0 | ~10x faster than cross-encoders (verified) |
| Sentiment | `cardiffnlp/twitter-xlm-roberta-base-sentiment` | Check model card (repo is Apache-2.0, model license not confirmed) | **Candidate.** Fallback: LLM-scored sentiment with schema |
| Language ID | lingua-py | Apache-2.0 | Good on short text |

A 2026 benchmark (BTZSC, 22 datasets, 38 models) found rerankers strongest overall, embedding models close behind at much higher throughput, and NLI cross-encoders still competitive baselines (verified, Hugging Face blog 2026-08-09).
Design implication: **our IAB classifier should be embedding-first** (cheap, scalable) with an NLI/LLM reranker only for the top candidates.
That is a scalability decision as much as an accuracy one.

### 2.4 Orchestration

- **LangChain** (`langchain-ollama`, `ChatOllama`): model access, structured output via Pydantic, tool calling. `ChatOllama` supports tool calling, structured output, streaming, async and logprobs (verified).
- **LangGraph**: for the assistant and the multi-signal safety adjudicator, because we need explicit nodes, conditional routing, retries, validation and optional human approval (verified from LangChain docs on SQL agents).
- Not everything needs an agent. Classification and scoring pipelines are **deterministic stages**, not agent loops. Use LangGraph only where branching matters.

### 2.5 Optimization

- Start with **context-free Thompson Sampling per (campaign objective x content cluster)** as a baseline.
- Upgrade to **LinUCB / LinTS** using content-embedding-derived features (reduced via PCA to ~32 dims) through MABWiser.
- Add an offline policy evaluation step (inverse propensity scoring) once the simulator logs propensities. BanditFeed lists this as a stub, which is a reminder it is easy to skip and shouldn't be.

### 2.6 Ontology facet extractors by tier (added from the video-intelligence ontology)

The 42-module ontology (see `docs/04-ontology-integration.md`) needs extractors beyond classification and safety. Candidates per tier below. **Licenses are noted from memory of upstream projects and are NOT verified in this research pass; they go on the license register and must be confirmed at pin time (same rule as section 2.3 "Candidate" rows).**

| Tier | Need | Candidate (open source) | License note (to verify) | Notes |
|---|---|---|---|---|
| T1 | Brand / product / entity NER, zero-shot | GLiNER | Apache-2.0 | Also covers sponsors and competitors in text |
| T1 | PII detection in transcripts | Microsoft Presidio | MIT | Already in the architecture; now also emits `pii_exposure` facets (type/time/severity only) |
| T1 | Keywords, key phrases | KeyBERT (embedding MMR) | MIT | Reuses `bge-m3` |
| T1 | Claim extraction, perspective, industry, funnel, freshness | `ChatOllama` structured output (Qwen3) | Apache-2.0 | One pass per facet pack, schema-validated |
| T1 | Claim support inside the video | NLI model already chosen (`MoritzLaurer` DeBERTa) | MIT base | **No external fact-checking** |
| T1 | Near-duplicate / reuse | `bge-m3` vectors + pgvector cosine | - | Threshold calibrated on the catalog |
| T1 | Media probing | `ffprobe` (FFmpeg) | LGPL/GPL depending on build; used as an external binary | Only when a media file exists |
| T2 | Shot / scene boundaries | PySceneDetect | BSD-3 | Feeds cinematography stats |
| T2 | On-screen text | RapidOCR | Apache-2.0 | Already in the architecture |
| T2 | Visual style and format (animation vs live action, screen recording) | SigLIP or CLIP zero-shot on sampled frames | Apache-2.0 / MIT | Cheap, no generative model required |
| T2 | Rich scene description | Ollama vision model (e.g. Qwen2.5-VL 7B) | Apache-2.0 for some sizes only | Optional; behind `VisualAnalyzerPort` |
| T2 | Audio events (music, applause, gunshot) | YAMNet or PANNs | Apache-2.0 / check | Optional; behind `AudioCuePort` |
| T2 | Speaker diarization | pyannote.audio | Code MIT; some pretrained pipelines are **gated** (acceptance required) | Optional; disabled in strict-OSS mode |
| T2 | Nudity / explicit visual signal | NudeNet | **Reported AGPL-3.0: confirm before use** | Keep optional and disabled by default; AGPL may not suit the runtime |
| T3 | Platform metrics (views, likes, completion) | Dataset-supplied only | - | Never inferred from media; stored in `platform_metrics` |

Takeaways: T1 (text-first) covers 35 of the 42 modules at least partially (5 are T2-only, 1 is T3, 1 is deferred) with components we already depend on or that are small additions; T2 is where heavy models and licensing risk concentrate, which is exactly why it stays optional behind ports; T3 must come from data.

## 3. Datasets

### 3.1 Video content

| Dataset | Content | License / terms | Use |
|---|---|---|---|
| [Oxylabs/YouTube_Videos_with_Training_Rights](https://huggingface.co/datasets/Oxylabs/YouTube_Videos_with_Training_Rights) | 100K sample: title, description, tags, category, language, timed transcript, engagement stats; rights-cleared for AI training | Check card; training rights stated by author (verified) | **Primary** content corpus. Take 5-10K for the POC |
| [ScriptSmith/sponsorblock-youtube-metadata-2024](https://huggingface.co/datasets/ScriptSmith/sponsorblock-youtube-metadata-2024) | 154,536 videos, 41% with subtitles, category and language fields | Check card | Secondary; skewed to gaming/tech/English |
| [Kaggle YouTube Adview](https://www.kaggle.com/datasets/mohdshahnawazaadil/train-and-test-data-set) | 14,999 videos: adview, views, likes, comments, duration, category. No text | Check card | Only for sanity-checking engagement distributions |
| [marianavsarantes/video-ads-dataset](https://github.com/marianavsarantes/video-ads-dataset) | Video-ad and video-content metadata with views | Check repo | Reference for ad/content pairing structure |

### 3.2 Safety and moderation

| Dataset | Content | License | Use |
|---|---|---|---|
| [google/jigsaw_toxicity_pred](https://huggingface.co/datasets/google/jigsaw_toxicity_pred) | Wikipedia comments, 6 toxicity labels | CC0 (verified) | Calibrate toxicity / obscenity / hate signals |
| [google/jigsaw_unintended_bias](https://huggingface.co/datasets/google/jigsaw_unintended_bias) | Toxicity plus identity attributes | CC0 (verified) | Measure false positives on identity terms |
| [surge-ai/toxicity](https://github.com/surge-ai/toxicity) | 1,000 balanced social-media comments | See repo | Small sanity set |
| [KoalaAI/Text-Moderation-Multilingual](https://huggingface.co/datasets/KoalaAI/Text-Moderation-Multilingual) | ~1.7M multilingual multi-label (sexual, hate, violence, harassment, self-harm) | See card | Multilingual calibration |
| [usermodsky/ModerationBench](https://huggingface.co/datasets/usermodsky/ModerationBench) | 3,988 social posts, 9 harm categories | **CC BY-NC 4.0** (verified) | Evaluation only, non-commercial |

Caveat: these label **toxicity/harm**, not **brand suitability**. A true-crime documentary can be low-toxicity yet Medium-risk under IAB.
So we also need a small **hand-labeled suitability set** (see section 5).

### 3.3 Campaign performance

| Dataset | Content | License | Use |
|---|---|---|---|
| [Global Ads Performance (Google, Meta, TikTok)](https://www.kaggle.com/datasets/nudratabbas/global-ads-performance-google-meta-tiktok) | Campaign-level impressions, clicks, CTR, CPC, spend, conversions, revenue; **synthetic** | CC0 (verified) | Schema and realistic KPI ratios for the simulator |
| [Shopping Mall Paid Search](https://www.kaggle.com/datasets/marceaxl82/shopping-mall-paid-search-campaign-dataset) | 5 months of real ad-group metrics, small | CC0 (verified) | Real CTR / CVR ranges to calibrate simulator |
| [Marketing Campaign Effectiveness](https://www.kaggle.com/datasets/jamiabdullah/marketing-campaign) | 9,887 simulated records | CC0 (verified) | Backup |
| Avazu (via [Zenodo CTR datasets](https://zenodo.org/records/2594012)) | Large CTR-prediction logs | CC BY 4.0 (verified) | Optional: train a CTR prior model on non-content features |
| Criteo Click Logs | 1 TB click logs, anonymized features | **CC BY-NC-SA 4.0** (verified) | Avoid for anything beyond research |

### 3.4 Taxonomy and labels

- IAB Content Taxonomy 3.0/3.1 TSV files (CC BY 3.0), the label space.
- IAB 11 sensitive categories x 4 risk levels, the safety schema.
- **Hand-labeled gold set** to create: ~300 videos for IAB topics and ~200 for suitability risk levels (two annotators on a 20% overlap to estimate agreement). This is the single most valuable data asset in the POC because it is the only way to report honest accuracy.

## 4. Development dependencies

### 4.1 Backend (Python 3.12)

| Purpose | Package |
|---|---|
| API | `fastapi`, `uvicorn[standard]`, `pydantic` v2, `pydantic-settings` |
| DB | `sqlalchemy` 2.x (async), `asyncpg`, `alembic`, `pgvector` (Python client) |
| LLM orchestration | `langchain`, `langchain-ollama`, `langgraph`, `langgraph-checkpoint-postgres` (assistant memory) |
| NLP / ML | `transformers`, `torch`, `sentence-transformers` (only if running embeddings outside Ollama), `lingua-language-detector`, `scikit-learn`, `numpy`, `pandas` |
| Bandits | `mabwiser` |
| Data | `datasets` (Hugging Face), `pyarrow` |
| Quality | `pytest`, `pytest-asyncio`, `httpx`, `ruff`, `mypy` |
| Optional | `faster-whisper`, `yt-dlp`, `youtube-transcript-api` |

### 4.2 Frontend

React 18 + TypeScript + Vite, TanStack Query, React Router, Tailwind CSS + shadcn/ui, and Recharts or Apache ECharts for charts (both permissive licenses; **candidate**, confirm at install).

### 4.3 Infrastructure

Docker and Docker Compose, `pgvector/pgvector:pg16` image (Postgres 16 + pgvector), `ollama/ollama` image, and optionally an NVIDIA container toolkit for GPU.

### 4.4 Hardware assumption (needs confirmation)

| Tier | Hardware | LLM | Expected experience |
|---|---|---|---|
| A (minimum) | CPU only, 16 GB RAM | `qwen3:4b` | Works for demo; batch classification slow; assistant answers in tens of seconds |
| B (target) | 8-12 GB VRAM GPU | `qwen3:8b` or `qwen3:14b` | Comfortable POC |
| C | 24 GB VRAM | `qwen3:32b` | Best answer quality, headroom to run guard model + embeddings concurrently |

The model tag is a config value, so the same code runs on all three tiers.

## 5. Source index

- IAB Taxonomies: https://github.com/InteractiveAdvertisingBureau/Taxonomies
- IAB Brand Safety & Suitability methodology (Triton summary, 2026-02): https://help.tritondigital.com/docs/iab-brand-safety-and-suitability-framework-methodology
- Content Taxonomy 3.0 implementation guide: https://iabtechlab.com/wp-content/uploads/2021/09/Implementation-Guide-Content-Taxonomy-3-0-pc-Sept2021.pdf
- Local LLM sizing guide: https://llmhardware.io/guides/best-llms-to-run-locally
- Guard model comparison: https://aitoollabs.dev/posts/llama-guard-vs-shieldgemma-granite-guardian/
- Zero-shot benchmark: https://huggingface.co/blog/aarabil/btzsc-benchmark
- Zero-shot classifiers: https://huggingface.co/collections/MoritzLaurer/zeroshot-classifiers
- Ollama embeddings: https://docs.ollama.com/capabilities/embeddings
- Qdrant guide to Ollama embedding models: https://qdrant.tech/documentation/embeddings/ollama/
- bge-m3 + pgvector hybrid search: https://kagami.bg/en/academy/gx10/04-113_BGE_M3_Semantic_Search.html
- LangGraph SQL agent: https://docs.langchain.com/oss/python/langgraph/sql-agent
- ChatOllama: https://docs.langchain.com/oss/python/integrations/chat/ollama
- MABWiser: https://github.com/fidelity/mabwiser
- Mab2Rec: https://github.com/fidelity/mab2rec
