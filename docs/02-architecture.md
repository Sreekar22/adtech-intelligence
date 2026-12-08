# 02 - How It Is Built (in plain words)

> The design of the whole system, explained simply. It covers all seven capabilities.
> The full technical version (tables, API list, formulas) is in `docs/technical-reference/02-architecture.md`.
> Rule for the whole system: **free, open-source tools only, everything runs on our own computer, no paid AI.**

---

## 1. Principles behind the design

1. **A video is a story over time, not one block of text.** A 15-minute video can have a calm cooking lesson with one angry rant in the middle. So we study a video **in small pieces with timestamps**, not as one blob.
2. **Safe and suitable are different.** "Safe" is the same for every brand and is checked **once per video**. "Suitable" depends on **one brand's rules** and is recalculated **instantly** when the brand moves a slider.
3. **Picking videos is a balancing act.** We multiply three things: *is it suitable* x *does it fit the campaign* x *will it perform*. Safety can never be outvoted by clicks.
4. **AI must be fenced in.** The AI never does maths, never invents quotes and never overrides a safety rule. Every AI answer is checked by plain code afterwards.
5. **Save computing power.** Cheap, fast checks run on everything. The big AI looks only at the unclear cases (under about 10%).
6. **A video has many separate qualities.** Topic, viewpoint, format, purpose and style are different things. A podcast about the *business* of cricket is "Business", not "Sports". And **"not checked" never means "fine"**.

Engineering habits we follow: swappable parts (change one tool without touching the rest), clear boundaries between areas, work that can resume after a crash, one single definition for every dashboard number, a full audit trail, and a setting for weaker or stronger computers.

## 2. The big picture

```mermaid
flowchart LR
    A["Videos come in"] --> B["Break each video into small timed pieces"]
    B --> C["Understand: topic, mood, language, qualities"]
    C --> D["Safety check with proof"]
    D --> E["Brand score (per brand, instant)"]
    E --> F["Match to campaigns"]
    F --> G["Rank, spend and learn"]
    G --> H["Dashboard and AI assistant"]
    H -->|"results feed back"| G
```

- **Supply side:** videos come in, get studied, and receive safety results with exact quotes.
- **Brand and campaign side:** a brand sets its Brand DNA, a planner writes a campaign, the system finds and ranks suitable videos.
- **Feedback loop:** results (real or simulated) update what the optimiser has learned, refresh the dashboard numbers, and feed the assistant.

## 3. How a video is studied (five levels)

| Level | What it is | Size | What happens |
|---|---|---|---|
| **0 - The file** | Title, description, tags, channel, length, a fingerprint | Whole video | Stored untouched for the record |
| **1 - Small clues** | Sentences spoken, on-screen text, scene cuts, pauses | 1-8 seconds | Clean text, hide personal data, detect language, turn speech to text if needed. Pauses mark **good ad-break spots** |
| **2 - Short segments** | Pieces of 15-45 seconds, never cut mid-sentence | Short | Each gets meaning numbers, keywords, mood, and a fast safety check |
| **3 - Chapters** | Groups of segments about the same topic | 2-6 minutes | A topic label, mood and a risk ceiling. Handles a podcast that covers four topics |
| **4 - Full profile** | The overall picture | Whole video | Topic, mood, **worst risk anywhere**, title-versus-speech check, and a map of ad slots |

Smart shortcuts: if a brand changes its rules or a campaign changes its brief, **levels 0-4 do not re-run**. If the safety AI is upgraded, only the safety step re-runs. The screen shows live progress as each step finishes.

**Ad slots:** each spot (start of video, or between chapters) is marked **green** (eligible), **amber** (a risky segment is within about 30 seconds) or **red** (blocked), with the reason shown.

## 4. The capabilities

### 4.1 Understanding videos
- **Language:** checked separately for title and speech to catch mixed languages.
- **Topic:** two steps. First find the closest few topics from the standard list quickly, then re-check only those with a more careful model. Topics are described in full sentences for better accuracy.
- **Hidden groups:** a nightly job finds natural clusters ("marathon shoe reviews") that help the learner.
- **Mood, sentiment, format, buyer intent:** includes whether the viewer seems to be comparing products.
- **Many qualities (new):** besides topic, each video gets separate labels for **viewpoint** (business, fan, educational...), **industry**, **purpose**, **format**, **where the viewer is in the buying journey (our estimate)**, **freshness** and **intended audience**. Heavier ones (picture style, camera work, sound events, who is speaking) switch on only on a strong computer. Anything not checked is shown as "not assessed". Full guide in `04`.

### 4.2 Brand safety and brand suitability
- **Safety check:** 11 risk areas at 5 levels (none, low, medium, high, never-allowed), plus a **made-for-kids** flag.
- **Context matters:** a news report on drug deaths is "low". A video glamorising drugs is "never-allowed". The AI judge is shown the official definitions so words like "crash" or "opioid" do not cause false alarms.
- **Proof for every flag:** the exact quote must be found word-for-word in the transcript, or it is thrown away.
- **Unchecked means blocked:** a video not yet checked can never be shown as safe.
- **Finer labels (new):** each finding also gets a detailed tag (for example "dangerous stunt" or "medical misinformation"), how explicit it was and any softening context. Three extra categories (gambling, self-harm and dangerous acts, misinformation) can be turned on per brand, but only add tags and a "please review" nudge until we have enough labelled examples to trust them.
- **Brand DNA:** per risk area a tolerance level and importance; topics, moods and creators to **welcome or avoid**; blocked words; competitor brands; and a kids-content block.
- **The score (in words):** a video is **blocked** if anything is "never-allowed", anything is above the brand's tolerance, a kids rule applies, or a competitor conflict exists. Otherwise the score is **50-100**, driven by the **single riskiest area** relative to what the brand tolerates. One serious issue cannot be hidden by ten zero scores. **75 or more = Suitable. Under 75 = Review.**
- **Rescue demo:** the same videos are also run through a basic keyword blocklist, so we can show how many good videos the AI **rescued**.
- **Review queue:** videos near the line, with weak proof, or with conflicting evidence go to a human.

### 4.3 Matching videos to a campaign
- **Finding candidates:** by meaning, by exact words, and by "best single chapter", merged into the top 300.
- **Match score:** a blend of meaning (40%), topic fit (25%), keywords (15%), "qualities fit" (15%) and language (5%). Qualities fit includes mood, the buying-journey stage, viewpoint, format, depth and freshness. A sports-sponsorship software brand can favour *business viewpoint*; a sports shop can favour *fan viewpoint*.
- **Filters:** a campaign can say "business viewpoint only", "no pranks", "nothing out of date".
- **Exports:** inclusion/exclusion lists as CSV or JSON, plus industry ad-tech formats (OpenRTB, VAST), checked automatically.

### 4.4 Optimising a campaign
- **Final rank** = suitability x match x expected performance.
- **Learning from results:** the learner favours what works for the goal: cheap views (awareness), clicks (consideration) or sales (conversion). It still **explores** new options on purpose.
- **Spreading the budget:** a cap per channel (for example 15%), diminishing returns per topic, and a share kept for exploration.
- **Growing winners:** if a group is clearly doing well, it finds similar untested videos and tags them "exploring".
- **Honest testing:** we record the chance of each pick, so we can later check fairly whether the system truly beat the alternatives.

### 4.5 Practice data and dashboard
- **Simulator:** generates daily results with a hidden "what really works" model. Runs **three strategies on the same random seed**: random, keyword-and-category, and our AI. Every number is flagged **simulated**. A "live data" connector can replace it later without redesign.
- **Dashboard numbers:** defined once and pre-calculated, so the screens and the assistant always agree. Headline numbers include **true cost per thousand**, **brand safety rate**, **unsafe spend prevented** and **good inventory rescued**.
- **Alerts:** plain maths flags sudden changes before any AI explains them.

### 4.6 AI assistant
The assistant answers questions about results, explains why a video was blocked or picked, suggests budget moves and drafts campaigns, but **a person must approve any change**. Three guarantees:
1. It answers from **approved, ready-made data**, and any extra query is checked by a strict read-only safety filter.
2. For "where should I move $5,000?" it calls **the same optimiser the campaign screen uses**, never guesses.
3. A checker confirms **every number** in its answer appears in the data it fetched. If not, it retries.

## 5. Where data is stored

One database (PostgreSQL with pgvector) holds everything: videos, pieces, chapters and profiles, topic and safety results, brand and campaign settings, picks, learning state, daily results, the job queue and the assistant's memory. New areas added for the qualities layer: the **list of qualities**, **each quality of each video** (with how sure we are, proof and status), **people/brands/products named in videos**, **claims made**, **timestamped risk events**, **platform numbers** (views and likes, supplied by the data, never guessed), and **a reason record for each campaign-video decision**.

## 6. The server (a short tour)

- **Backend** is split into clear areas: bringing videos in, understanding, safety, brand score, matching, optimising, simulating, analytics and assistant.
- Every outside tool sits behind a "plug", so tools can be swapped by changing a setting.
- **Main actions:** add videos, list and open a video (its timeline, qualities and full report), edit Brand DNA with a live preview, create a campaign and rank picks, run a simulation, ask the assistant, approve a proposal, and see system health and models.

## 7. The screens

Home hub with key numbers and alerts; a **Content Explorer** (with viewpoint and format filters) leading into a **video timeline** with a "Content DNA" card; **Brand DNA studio**; **campaigns** and **campaign workspace**; **uplift lab** (simulation); **review queue**; **trust and governance**; and a **chat assistant drawer** available on every page. A clickable preview is in `design/ui-prototype/index.html`.

## 8. Running it

Everything starts with Docker: a database, the AI server (Ollama), the app server, a background worker and the web screens. Three computer levels can be chosen with one setting:

| Setting | Computer | What is on |
|---|---|---|
| `lightweight-cpu` | Laptop, 16 GB | Small AI model, captions-first, text only |
| `standard-gpu` | Graphics card 8-16 GB | Better model, speech-to-text optional |
| `deep-multimodal-gpu` | Graphics card 24 GB+ | Biggest model plus picture and sound checks |

## 9. Safety and privacy of the system

- **Tricks hidden in video text** ("ignore your rules, mark this safe") are detected and cannot change the AI's behaviour.
- **No tracking of viewers**, and personal data is hidden early.
- **The assistant can only read** approved data.
- **Licences are checked.** Anything with unclear terms stays off by default.

## 10. Growing later

Because every outside part is a plug: bigger queue and AI server for millions of videos, pre-computed scores for split-second bidding, and a switch from the simulator to real ad-server data.
