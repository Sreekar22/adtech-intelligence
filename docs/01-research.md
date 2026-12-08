# 01 - What We Will Build With (in plain words)

> The tools, AI models and data we plan to use, and why.
> Full details, links and licence notes: `docs/technical-reference/01-research.md`.
> Anything marked **to confirm** is still a guess that must be checked before we rely on it.

---

## 0. The one big finding

**No public data connects "what is in a video" to "how an ad next to it performed".** Public data comes in three separate piles: video details, ad results, and safety labels. They never meet.

So we will build a **simulator** that creates realistic fake campaign results. Because we control the simulator, we know the "right answer", which lets us check whether our optimiser really learns. Every simulated number is clearly labelled **"simulated"** on screen.

## 1. Existing tools we will use

| Tool | What it does for us | Decision |
|---|---|---|
| IAB topic list | The standard list of video categories and the 11 safety categories | Use |
| MABWiser | Learns which kinds of videos work best for each goal | Use |
| lingua-py | Detects the language of a video | Use |
| faster-whisper | Turns speech into text when there is no transcript | Use later, optional |
| GLiClass | A fast first-pass sorter for topics and risks | Test it, then decide |
| BERTopic | Finds natural groups of similar videos | Use for analysis |
| yt-dlp, youtube-transcript-api | Download video info or captions | Optional, only after a legal check (YouTube rules) |

Projects we only **learn from** (not copy): a few small demos for the assistant, the explanation screens and the database layout.

Things we **build ourselves**: the brand score, the matching engine, the simulator, the dashboard and the assistant tools.

## 2. AI models (all free, all run on our own computer)

| Job | Choice | Plain note |
|---|---|---|
| Chat, reasoning, judging unclear cases | **Qwen3** through Ollama, in sizes 4B / 8B / 14B / 32B | Bigger is smarter but needs a stronger computer |
| Turning text into "meaning numbers" for search | **bge-m3** | Understands 100+ languages |
| Sorting videos into topics and risks without training | DeBERTa and GLiClass zero-shot models | Fast: sort first, double-check only the best few |
| Rude or hateful language | detoxify | One signal among several, never the final word |
| Extra safety opinion | Llama Guard 3 (optional) | Studies show different safety models often disagree, so we treat each as one vote |
| Mood and sentiment | A small sentiment model, or the chat model as a backup | **To confirm** the licence |
| Language | lingua-py | Works on short titles |

Simple rules we follow:

- **Cheap first, expensive last.** Fast checks run on everything. The big AI only looks at the unclear cases.
- **Use the same "meaning" model for storing and searching**, or search breaks.
- **Not every task needs an AI "agent".** Most steps are plain, predictable code. We use the agent tool only where choices branch.
- **Learning from results:** start simple (one learner per goal and group), then move to smarter ones that use video features. Always record the chance of each pick so we can fairly test whether the system helped.

## 3. What a video can tell us (extra tools by difficulty)

We also built a guide to everything a video can tell us (see `04`). Tools for it fall into three groups:

| Group | What it covers | Examples |
|---|---|---|
| **Text only** (works on any computer) | Names, brands, personal data, keywords, claims, mood, purpose | GLiNER, Presidio, KeyBERT, the chat model |
| **Needs the video file** (strong computer, optional) | Scene changes, on-screen text, picture style, sounds, who is speaking | PySceneDetect, RapidOCR, SigLIP/CLIP, YAMNet, pyannote |
| **Comes from the data source** | Views, likes, watch time | Never guessed from the video |

Licence cautions (all **to confirm**): NudeNet is reported to use a strict licence (AGPL), and some speaker-detection models require accepting terms first. Both stay off by default.

## 4. Data

| Kind | Source | Use |
|---|---|---|
| **Videos** | Oxylabs YouTube dataset (cleared for AI training): title, description, tags, transcript, views. We take 5-10 thousand. | Main content |
| | A second, larger, mostly English gaming/tech set | Backup |
| **Safety labels** | Jigsaw toxicity sets (free to use), a multilingual moderation set | Tune the rude/hateful checks |
| | A non-commercial set | Testing only |
| **Campaign results** | Free Kaggle ad-performance sets | Make the simulator realistic |
| | The huge Criteo set (non-commercial licence) | Avoid |

Important: safety datasets measure **harmful language**, not **brand fit**. So we also need to **hand-label a small set** ourselves: about **300 videos for topics** and about **200 for risk level**, with two people checking part of it. This small set is our most valuable asset because it is the only way to report honest accuracy.

## 5. Software we will use

- **Server side:** Python 3.12, FastAPI (web server), SQLAlchemy (database access), the LangChain/LangGraph AI toolkit, MABWiser.
- **Screens:** React with TypeScript and Vite, a charts library, Tailwind for styling.
- **Packaging:** Docker, PostgreSQL with the pgvector add-on (stores both normal data and "meaning numbers"), and Ollama.

## 6. How strong a computer do we need? (to confirm)

| Level | Computer | AI model | What to expect |
|---|---|---|---|
| **A: minimum** | Normal laptop, 16 GB memory, no graphics card | Qwen3 4B | Works for a demo but is slow |
| **B: target** | Graphics card with 8-12 GB | Qwen3 8B or 14B | Comfortable for the POC |
| **C: best** | Graphics card with 24 GB | Qwen3 32B | Best answers and room to run extra checks |

The model name is just a setting, so the same code runs on all three.
