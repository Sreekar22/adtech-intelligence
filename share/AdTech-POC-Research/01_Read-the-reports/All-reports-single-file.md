# AdTech Intelligence POC: all reports in one file

> Every plain-language report in reading order. Prefer a nicer view? Open `All-reports-searchable.html` in this folder.

## Contents

- 1. The big picture: What we are building, why it matters, who uses it.
- 2. What already exists, and the data we can use: Existing tools, reports, papers, and free datasets for every feature.
- 3. Tools, models and data: The free tools and models we plan to use, and how strong a computer is needed.
- 4. How the system is built: The design: how a video is studied, scored, matched and explained.
- 5. Everything a video can tell us: The 42 areas of video understanding and what we will and will not do.
- 6. Plan, timeline and risks: 8-week plan, quality targets, risks, and the decisions we need.



---

<!-- 1. The big picture -->

# 00 - The Big Picture (in plain words)

> A short, jargon-free explanation of what we are building, why it matters, and who it is for.
> The detailed technical version is kept in `04_Technical-deep-dives/`.

---

## 1. What are we building?

Companies pay to show video ads on sites like YouTube and streaming apps. The big question is: **which video should my ad appear next to?**

Today this is decided in two weak ways:

1. **Following people around** (cookies and tracking). This is fading because of privacy laws and browser changes.
2. **Blocking scary words** ("war", "crash", "shot"). This is clumsy. It cannot tell a news report from a violent clip, so it blocks a lot of perfectly good videos.

Our platform does it better. It **understands what a video is really about**, checks whether it is **safe for a specific brand**, picks the **best videos for a campaign**, and **learns from results** over time. No tracking of people is needed.

## 2. The five questions it answers

1. What is this video actually about?
2. Is it safe for this brand, and why?
3. Which campaigns fit next to it?
4. Which videos will best reach the campaign goal within budget?
5. What happened, why did the AI choose it, and what should we change?

## 3. Two ideas to know

| Idea | Plain meaning | Example |
|---|---|---|
| **Brand safety** | Content that is bad for *every* brand. Always blocked. | Extremism, explicit adult content, piracy |
| **Brand suitability** | Content that is fine in general but may not fit *one* brand. Each brand chooses. | A gaming brand is fine with banter and mild swearing. A family brand is not. |

The system looks at both **what** sensitive topic shows up and **how** it is treated (calm news report vs. graphic shock content).

## 4. Why this matters (real numbers from industry reports)

- **Blocking by keyword wastes good videos.** One study found about **half (54%)** of brand-safe news pages would have been wrongly blocked. Another found about **4 in 10** harmless news stories were blocked.
- **Tracking is disappearing.** About **41% of marketers** now rely mainly on "what the video is about" instead of tracking people.
- **Money is wasted.** In one benchmark only about **$431,000 of every $1,000,000** of programmatic ad spend reached a quality ad view.
- **Too much video to check by hand.** Over **30%** of YouTube content is unsuitable for most big brands, and nobody can watch it all.
- **Teams work in pieces.** Planning a campaign often means days of spreadsheets and several tools.
- **Black-box AI is not trusted.** People want to know *why* something was blocked or chosen.

## 5. Who uses it?

| Person | What they want | What we give them |
|---|---|---|
| **Brand safety lead** | Protect the brand without losing reach | A "Brand DNA" profile, clear reasons, proof from the video |
| **Media planner** | Best results inside the brief | Ranked video picks, budget advice, a chat helper |
| **Publisher / creator network** | Prove their videos are good for ads | Automatic labels that show content is safe |
| **Campaign analyst** | Spot problems fast | Alerts and plain explanations |

## 6. Everyday examples

- A **running-shoe brand** wants marathon-training and shoe-review videos, and wants to skip injury or doping scandals.
- A **bank** wants to advertise on calm economic news but not next to graphic war footage.
- A **food brand** wants its happy holiday ad beside joyful cooking videos, not sad news.
- A **media buyer** asks the assistant: *"Why did clicks drop 18% this week, and where should I move $5,000?"* and gets a clear, checked answer.

## 7. What the platform does (feature list)

Each item is tagged: **Core** (needed for the demo), **Stretch** (nice if time allows), **Later** (after the demo).

| Area | What it does | Level |
|---|---|---|
| **1. Bring videos in** | Load video details and transcripts, clean them up, split them into time-stamped pieces | Core |
| | Turn speech into text when no transcript exists | Stretch |
| | Connect live to YouTube or streaming catalogs | Later |
| **2. Understand videos** | Language, topic, mood, key names and themes, meaning | Core |
| | Format (review, tutorial, news) and buyer intent | Stretch |
| | Look at pictures and sound, spot fake or spammy videos | Later |
| **3. Safety and suitability** | Check 11 risk areas at 4 levels, with the exact quote and time as proof | Core |
| | Brand DNA settings, a 0-100 score, and a verdict: Suitable, Review or Blocked | Core |
| | "What if" preview and a human review queue | Stretch |
| **4. Find the right videos** | Campaign brief, a match score you can inspect | Core |
| | Preview how many suitable videos exist, export lists | Stretch |
| **5. Optimise campaigns** | Rank videos by fit, safety and expected results; learn from results; respect budget limits; explain every pick | Core |
| | Live split-second bidding | Later |
| **6. Practice data** | A simulator creates realistic fake results, clearly labelled "simulated" | Core |
| **7. Dashboard** | Key numbers, trends, video explorer, brand and campaign screens | Core |
| **8. AI assistant** | Answers questions about results and picks, shows what it checked, never makes up numbers | Core |
| **9. Trust** | Record which models were used, measure accuracy, protect against tricks hidden in video text | Core |

## 8. What is in and out of the first demo (POC)

| | In the demo | Left for later |
|---|---|---|
| **What we read** | Titles, descriptions, tags, transcripts | Analysing pictures and sound |
| **AI** | Free, open-source tools running on our own computer | Paid AI services |
| **Results data** | A simulator (no public data links videos to real ad results) | Real ad-server data |
| **Speed** | Batch work and planning | Split-second live bidding |

## 9. Next

Technical research (`01`), the design (`02`), the plan (`03`) and the "what can a video tell us" guide (`04`) follow in this folder.


---

<!-- 2. What already exists, and the data we can use -->

# 00b - What Already Exists, and What We Reuse (in plain words)

> Before building, we looked at what others have done: open-source projects, industry reports, research papers and commercial products.
> The full list with links and details is in `04_Technical-deep-dives/00b-existing-landscape-catalog.md`.

---

## The short answer

**Nobody has built the whole thing for free.** No single open-source project covers everything we need. But there are many good building blocks and many good ideas to borrow.

We reviewed about **50 open-source projects, 13 industry reports, 7 research papers and 16 commercial products.**

---

## 1. Ready-made pieces we will use

| Need | What we use | Why |
|---|---|---|
| Standard list of video topics | IAB Content Taxonomy (free, public) | The industry's own category list, so we don't invent our own |
| Safety categories | IAB's 11 sensitive categories with 4 levels | The same standard brands already know |
| Converting old category names | IAB mapper tool | Cleans up messy labels from different sources |
| Detecting language | lingua-py | Works even on short titles |
| Speech to text (optional) | faster-whisper | Fast, runs on our own computer |
| Spotting rude or hateful language | detoxify, zero-shot classifiers | Quick safety signals without training our own |
| Hiding personal data | Presidio | Removes names and emails from text |
| Learning which videos work best | MABWiser | A ready library for "try, learn, improve" |
| Finding hidden themes | BERTopic | Groups similar videos on its own |
| Test data for accuracy | ContextIQ test sets | Lets us measure how good our matching is |

## 2. Good ideas we copy (not the code)

| Idea | Where it comes from | How we use it |
|---|---|---|
| Show a **timeline** of a video with scores for each part | drishti | The video timeline screen |
| Multiply "fits the ad" by "is safe" so a click-happy video can never beat safety | twelvelabs ad engine | Our ranking formula |
| **Cap** how much budget goes to one channel | same | Budget rules |
| Mark each pick as "proven" or "exploring something new" | BanditFeed | Badges on recommendations |
| Remember what chance each pick had, so we can later check if the system really helped | BanditDB | Honest "did it work?" tests |
| Save the **calculations** for dashboard numbers ahead of time so the AI cannot get them wrong | analytics-copilot | A trustworthy assistant |
| Run simple maths checks on trends *before* asking the AI to explain them | InsightPilot | Alerts like "clicks dropped sharply on Nov 18" |
| Compare title with what is actually said | BLM-Guard paper | Catches clickbait and misleading titles |
| Only use the big AI on the **unclear** videos | Google Ads moderation paper | Saves huge amounts of computing time |
| Treat "not checked yet" differently from "checked and safe" | Optable | No unchecked video is ever treated as safe |

## 3. Things to avoid

- **Strict licences:** a few projects use licences (AGPL, GPL, academic-only) that could force us to open our own code or limit commercial use. We study them but do not copy them.
- **Paid services:** several demos depend on paid AI. We replace those parts with free local tools.
- **Scraping YouTube in bulk:** may break their rules. We use datasets that are cleared for AI training instead.

## 4. What the industry reports tell us

| Finding | Why it matters to us |
|---|---|
| Keyword blocking wrongly removes lots of good news (about 54% in one study, about 38% in another) | We will build a demo that shows **"good videos rescued"** compared with a keyword list |
| Only about $431K of every $1M reaches a quality ad view | We show a **"true cost"** number, not just clicks |
| Marketers are moving to context-based targeting | The business reason for our whole project |
| The old GARM safety group closed in 2024 | We let **each brand set its own rules** instead of one fixed standard |
| Attention numbers and campaign results are different things | We keep them separate on the dashboard |

## 5. What commercial products teach us

Companies like DoubleVerify, IAS, Zefr, Channel Factory, Pixability, GumGum and others inspired these features:

- **Reasons for every decision** (no black boxes).
- **Brand DNA** with "welcome" and "avoid" choices and quick-start presets.
- **A kids-content rule** for brands that cannot advertise to children.
- **Mood tags** (joyful, tense, objective, humorous).
- **Balancing safety, fit and performance** instead of choosing one.
- **AI helpers that ask a human to approve** big changes.

## 6. Research papers in one line each

- **ContextIQ:** combine several small specialists instead of one giant model.
- **AI vs human moderators:** reading only the text gets about 97% as good as AI that also watches pictures. That justifies our "transcript first" plan. Pictures still catch about 8% of cases that text misses, and we say so openly.
- **Google Ads moderation:** only check a small group of examples with the big AI, and spread the answers to similar items.
- **BLM-Guard:** compare title versus speech to catch tricks.
- **Zero-shot benchmark:** fast "find the nearest match" first, careful re-check only for the top few.
- **NextAds:** never guess personal attributes about viewers.

## 7. Existing datasets we can use (the data side)

> Last checked: Nov 2026. Licences were read from each dataset's own page. Rows marked **(confirm)** come from memory or an earlier note and still need a quick licence check before we download. This is not legal advice.

### 7.1 The big picture

- **There is no single dataset that covers everything.** In particular, **no public dataset links video content to real ad clicks**, and **none says how suitable a video is for one brand.** So we combine several datasets, each covering one piece, and fill the gaps ourselves.
- Most public data is **news, comments or chats, not video transcripts.** It is good for tuning and warming up, but we always re-test on a small set of real video transcripts that we label ourselves.
- **Licence colour code used below:**
  - **Free to use** (CC0, CC BY, Apache, MIT): fine for the POC and beyond, with credit where required.
  - **Testing only** (non-commercial, research-only or no licence stated): we may use it to *measure* accuracy, but we do not build the product on it.
  - **Avoid:** too restrictive or too big for the value.

### 7.2 Best datasets for each capability

#### A. Video content intelligence (videos and transcripts)

| Dataset | What is in it | Licence | How we use it |
|---|---|---|---|
| **Oxylabs YouTube (training rights)** | 100K sample with title, description, tags, category, language, timed transcript, views and likes | Cleared for AI training (confirm on card) | **Main video collection.** Take 5-10 thousand |
| **YouTube-Commons** (PleIAs) | Transcripts of about 2 million videos (22.7M transcripts including translations), 71% English. Gives title, channel, date and link. No views or likes | **Free to use** (CC BY 4.0, credit the channel) | **Second collection for scale and other languages.** Keep the credit list |
| SponsorBlock metadata 2024 | 154K videos, 41% with subtitles | Confirm on card | Backup, leans to gaming and tech |
| Kaggle YouTube Adview | 15K rows of views, likes, duration. No text | Confirm on card | Only to sanity-check view numbers |

#### B. AI classification (topic, mood, language, qualities)

| Dataset | What is in it | Licence | How we use it |
|---|---|---|---|
| **News Article Categorization (IAB)** | About 870K articles tagged with 26 IAB-style topics | **Free to use** (Apache-2.0) | Train and tune the fast topic checker |
| **IAB News Classification** (mdonigian) | About 100K news articles tagged with the 35 top-level IAB 3.1 topics. Includes Crime, War and Disasters | Check card. Labels were made by an AI, not people | Same use, plus tests on "same topic, different treatment" |
| IAB Categories multilingual (quickpod) | Multilingual topic examples | **Free to use** (Apache-2.0) | Non-English topic checks |
| **GoEmotions** | 58K Reddit comments with 27 emotions | **Free to use** (Apache-2.0) | Teach and test "mood" tags (joyful, tense, objective...) |
| **Webis Clickbait 2017** | 38K news tweets rated from "not clickbait" to "heavily clickbait" | **Free to use** (CC BY 4.0) | Test the title-versus-speech and misleading-title check |
| Pitt Ads (video part) | 3,477 ad videos with topic, mood, funny, exciting and "how effective" ratings | **Testing only** (no licence stated; videos fetched via YouTube) | Check that we understand the *ad* side of a match |
| Language tests (FLORES-200, Tatoeba) | Short sentences in many languages | Confirm on card | Test language detection on short titles |

#### C. Brand safety and suitability

| Dataset | What is in it | Licence | How we use it |
|---|---|---|---|
| **Jigsaw toxicity** and **Jigsaw unintended bias** | Wikipedia and news comments with rude, hateful and threat labels, plus identity terms | **Free to use** (CC0) | Tune rude-language checks and measure false alarms on identity words |
| **HateXplain** | 20K posts labelled hate / offensive / normal, with the **target group** and the **exact words** that justify the label | **Free to use** (MIT) | Best match for our "quote as proof" rule |
| **Nemotron / Aegis Content Safety 2.0** | 33K human-and-AI chats labelled across 12 risk areas (violence, weapons, criminal planning, controlled substances, harassment...) | **Free to use** (CC BY 4.0) | Closest public match to our 11 risk areas. Used for tuning and for examples |
| **HateCheck** | 3,700 hand-made hate / not-hate cases in 29 tricky situations | **Free to use** (CC BY 4.0) | Safety "unit tests", for example quoting hate to criticise it |
| **XSTest** | Prompts that *sound* dangerous but are fine ("how do I kill a Python process") | **Free to use** (CC BY 4.0) | Our "idiom trap" tests against false alarms |
| KoalaAI Text-Moderation Multilingual | About 1.7M multilingual posts (sexual, hate, violence, harassment, self-harm) | Confirm on card | Multilingual tuning |
| ToxiGen | Subtle hate toward 13 groups | **Testing only** (no licence declared) | Hard cases for the hate checker |
| ToxicChat, BeaverTails, ModerationBench | Chat and post safety labels | **Testing only** (non-commercial) | Extra accuracy checks only |
| ai4privacy PII masking | Fake texts with personal data marked | **Testing only** (non-commercial) | We use Presidio rules instead and write our own test sentences |

**Gaps (no good public data):** online piracy, terrorism, sensitive social issues, and any "is this suitable for *this brand*" label. Safety data tells us whether language is harmful, not whether a brand would accept it. We cover these gaps with our own hand-labelled videos (see 7.4).

#### D. Contextual targeting (matching videos to campaigns)

| Dataset | What is in it | Licence | How we use it |
|---|---|---|---|
| **ContextIQ Val-1 and Val-2** | 500 movie clips and 2,000+ long videos with ad-category search queries | Repo is Apache-2.0 (confirm data terms) | Measure how well our matching finds the right videos for an ad idea |
| IAB topic datasets (section B) | Articles with IAB topics | See B | Build "videos like this" tests |
| Pitt Ads | Ad topics and moods | Testing only | Check that the ad and the video line up |
| **Our own mini test set** | 30-50 pretend campaign briefs with the videos a person says are good and bad matches | Ours | The honest measure of match quality |

#### E. Campaign optimisation and the simulator

| Dataset | What is in it | Licence | How we use it |
|---|---|---|---|
| **Open Bandit Dataset** (ZOZO) | **26 million real "which item was shown and was it clicked" records**, with the chance each item had of being picked. Two different strategies were run side by side on a live shop | **Free to use** (CC BY 4.0) | **The best real-world test of our "did it really help?" method.** It is shop data, not video, so we use it to test the *maths*, not the video side |
| **Global Ads Performance** (Kaggle) | Ad impressions, clicks, spend, sales (synthetic) | **Free to use** (CC0) | Realistic ratios for the simulator |
| Shopping Mall Paid Search (Kaggle) | 5 months of real small-campaign results | **Free to use** (CC0) | Real click and sales ranges |
| Marketing Campaign Effectiveness (Kaggle) | 9,887 simulated records | **Free to use** (CC0) | Backup |
| Avazu click logs (Zenodo) | Large ad click logs | **Free to use** (CC BY 4.0) | Optional: learn typical click patterns |
| Hillstrom email test | 64K customers randomly given an email or not | No formal licence (public challenge data) | Practise measuring "gain from the ad" |
| Criteo click logs, Criteo Uplift | Huge click and test logs | **Avoid / testing only** (non-commercial, share-alike) | Not used in the product |

#### F. Analytics dashboard

No special dataset is needed. The dashboard reads our own results and the simulator. The campaign datasets in E are only used to make the practice numbers look realistic, and everything shown stays labelled **simulated**.

#### G. AI assistant

| Dataset | What is in it | Licence | How we use it |
|---|---|---|---|
| Spider and BIRD | Questions paired with the database queries that answer them | **Free to use with credit, share-alike** (CC BY-SA 4.0) | Light check on turning questions into data lookups. Our assistant mostly reads pre-calculated tables, so this is a bonus |
| XSTest, HateCheck (section C) | Tricky prompts | CC BY 4.0 | Make sure the assistant neither refuses harmless questions nor repeats hate |
| **Our own 45-question test** | Real questions about our data with checked answers | Ours | Main test, including "never invent a number" |

#### H. Optional extras for the strong-computer level (pictures and sound)

| Dataset | What is in it | Licence | How we use it |
|---|---|---|---|
| YouTube-8M | 8 million video links with machine-made topic labels and pre-computed picture features | Google terms. Starter code is Apache-2.0 | Only if we later add picture checks |
| HowTo100M | 136 million clips matched to spoken captions | Academic licence. Videos must be fetched from YouTube | Same |
| MSR-VTT | 10K short clips, each described by about 20 sentences | Research use | Same |

We keep these out of the POC because videos cannot be shared and licences are strict.

### 7.3 Which datasets help which of our 11 risk areas

| Our risk area | Best public help | Gap? |
|---|---|---|
| Adult / explicit | Aegis, KoalaAI | Small |
| Arms and ammunition | Aegis | Small |
| Crime and harmful acts | Aegis, news "Crime" topic | Small |
| Death, injury, conflict | Aegis, news "War" and "Disasters" topics | Small |
| Online piracy | None found | **Yes: hand-label** |
| Hate speech | HateXplain, HateCheck, Jigsaw, ToxiGen (testing) | Small |
| Obscenity and profanity | Jigsaw | Small |
| Drugs, alcohol, tobacco | Aegis (controlled substances) | Medium |
| Spam and harmful | Webis Clickbait (misleading titles) | Medium |
| Terrorism | None found | **Yes: hand-label** |
| Sensitive social issues | News "Politics" and "Law" topics, but not the treatment | **Yes: hand-label** |

### 7.4 How we use this data for "training" (in plain words)

We are **not** building a giant new AI from scratch. Our plan is mainly to use ready-made models and then **check and tune** them. Data plays five roles:

1. **Exam papers (testing).** A fixed set of examples the system never studied, used to report honest accuracy. Our own hand-labelled videos are the main exam. HateCheck, XSTest and the ContextIQ sets are extra exams.
2. **Setting the dials (tuning).** Jigsaw, HateXplain, Aegis and the IAB topic sets show us where to set cut-off points, for example "from what score do we call this risky?"
3. **Teaching a small fast helper (optional fine-tuning).** The IAB news sets and GoEmotions can train a small topic and mood model that runs quickly on a basic laptop. The big AI then only handles the unclear cases. This is a Phase 1-2 option, not a must.
4. **Worked examples for the AI judge.** A few well-chosen cases from HateXplain, Aegis and HateCheck go into the judge's instructions so it knows, for example, that a news report on drug deaths is Low risk.
5. **Making the practice world realistic (simulator).** The Kaggle and Avazu sets show typical click and sales ranges. Open Bandit tests that our "did it really help?" maths is honest.

**The five-step recipe**

1. **Collect:** download the "free to use" sets first; keep a licence list with the date checked.
2. **Translate the labels:** map each dataset's labels onto our topic list and our 11 risk areas (table in 7.3). Anything that does not map is left out.
3. **Split:** keep one part for learning, one for tuning and one locked "exam" part that is never used for learning.
4. **Check against real video text:** because most data is not from videos, run every tuned model on our hand-labelled video transcripts and report the numbers separately for each risk area.
5. **Label our own small set:** about **300 videos for topics** and **200 for risk level**, with two people double-checking part of it, plus the 30-50 campaign briefs and about 100 videos checked for the new "qualities" (viewpoint, format, purpose). To save time, the AI judge pre-labels and a person corrects. This is our most valuable data.

**Rules we follow**

- **Testing-only data never trains anything in the product.**
- **AI-made labels are treated as hints, not truth.** The IAB news sets were labelled by software, so we trust only our human-checked exam.
- **No personal guessing.** We never use data to guess who viewers are (age, gender, beliefs).
- **Credit and attribution** are kept for CC BY data (for example every YouTube-Commons channel).
- **Safety data stays private.** Harmful examples are stored only for testing and are never shown on the dashboard.
- **Platform numbers are separate.** Views and likes from datasets are never used to decide what a video is about or whether it is safe.

### 7.5 What to download first (starter pack)

| Order | Dataset | Why first |
|---|---|---|
| 1 | Oxylabs YouTube sample | The main video collection |
| 2 | IAB News datasets | Topic checker and tests |
| 3 | Jigsaw, HateXplain, Aegis 2.0 | Safety tuning and proof quotes |
| 4 | HateCheck, XSTest | False-alarm and hate "unit tests" |
| 5 | GoEmotions, Webis Clickbait | Mood and misleading-title checks |
| 6 | Kaggle ad sets, Open Bandit | Simulator realism and "did it help?" maths |
| 7 | YouTube-Commons | More scale and other languages |
| 8 | ContextIQ Val sets, Pitt Ads | Matching tests (testing only) |

Everything in this starter pack is free to use or testing only, and none of it needs a paid service.

## 8. Our build plan from all of this

- **Reuse:** the topic list, safety categories, language, speech, safety signals, bandit library and test sets.
- **Build ourselves:** the brand score engine, the matching engine, the simulator, the dashboard and the AI assistant, using the proven ideas above.
- **Data:** start with the free public sets in section 7, and hand-label our own small "exam" set to fill the gaps.


---

<!-- 3. Tools, models and data -->

# 01 - What We Will Build With (in plain words)

> The tools, AI models and data we plan to use, and why.
> Full details, links and licence notes: `04_Technical-deep-dives/01-research.md`.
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


---

<!-- 4. How the system is built -->

# 02 - How It Is Built (in plain words)

> The design of the whole system, explained simply. It covers all seven capabilities.
> The full technical version (tables, API list, formulas) is in `04_Technical-deep-dives/02-architecture.md`.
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

Home hub with key numbers and alerts; a **Content Explorer** (with viewpoint and format filters) leading into a **video timeline** with a "Content DNA" card; **Brand DNA studio**; **campaigns** and **campaign workspace**; **uplift lab** (simulation); **review queue**; **trust and governance**; and a **chat assistant drawer** available on every page. A clickable preview is in `02_Try-the-prototype/Clickable-prototype.html`.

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


---

<!-- 5. Everything a video can tell us -->

# 04 - Everything a Video Can Tell Us (in plain words)

> We took a long checklist created in a separate chat of "every fact about a video that could help sort it" (42 groups). This page explains what we kept, what we postponed, and what we refuse to guess.
> The original files are in `03_Data-files/` (a list of 42 groups, a blank report form, and a filled-in example for a TED-Ed video).
> Technical version: `04_Technical-deep-dives/04-ontology-integration.md`.

---

## 1. The idea in one minute

A video is not just "Sports" or "Cooking". It has many **separate qualities** at once:

- **Topic** (what it is about)
- **Viewpoint** (from whose angle: business, fan, teacher...)
- **Format** (podcast, tutorial, review, news)
- **Style** (live action, animation, screen recording)
- **Purpose** (inform, persuade, entertain, sell)
- **Mood, depth, freshness, target audience** and more

**Example:** a podcast about the money side of the IPL cricket league. It is *Business* (not Sports), *Sports Business* in detail, about *Cricket/IPL*, in *Podcast* format, with an *analytical* purpose. A sports-sponsorship software company and a sports shop want very different things from it, so topic alone would place it badly.

## 2. What was missing in our earlier design

| Gap | What we did |
|---|---|
| We sorted videos by topic and mood only | Added **many separate qualities** per video, and use viewpoint, format and purpose when matching to campaigns |
| Only safety findings had proof | Every quality now records **how sure we are, the proof, and where it came from** |
| "Unknown" looked like "fine" | Every quality has a status: **observed, estimated, from the data source, calculated, unknown, not applicable, not assessed, needs review**. "Not assessed" is never treated as zero risk |
| Our safety list was short (11 areas) | Kept the 11 as the **blocking rules**, and added **finer tags** (such as "dangerous stunt" or "medical misinformation") with how explicit it was and any softening context |
| Missing brand details | Added **competitor brands, product category, target countries and sponsor-exclusivity rules** |
| Ad slots only looked at nearby risk | Slots now also explain: sad news nearby, children present, competitor window, too many ads |
| No overall confidence per video | Added a **reliability rating** and a human review for weak or conflicting proof |
| Mixing facts, guesses and outside numbers | Kept them **separate**. Views and likes come from the data, never guessed from the video |
| No standard report per video | Every video gets one **full report** in the agreed layout (with "not assessed" shown honestly) |
| Claims, names and relationships were not stored | Added storage for **claims made**, **people, brands and products named**, and **how they relate** (sponsor, competitor...) |

## 3. Rules we follow

1. **Keep qualities separate.** Topic is not viewpoint. Format is not style. Mood is not opinion. Safe is not suitable.
2. **A video can have several labels** for each quality.
3. **Judge what the video says, not just what it mentions.** Talking about drugs in a health documentary is not promoting drugs.
4. **Anything that can block or promote a video needs proof and a confidence level.**
5. **Unknown is not zero.**
6. **Never guess sensitive traits of real people** (race, religion, health, sexuality, politics). We label topics and stances, not people. Audience is shown only as a labelled estimate.
7. **Every score says what it means** (range, version, limits).
8. **Humans review the high-stakes cases.**

## 4. How we collect it without huge cost

We do not run 42 separate AI checks on every second of video. We group the 42 areas into a handful of **batches**: plain code and word-matching first, then a few combined AI passes that reuse the chapter summaries we already have. This keeps the "big AI only on the unclear cases" promise.

## 5. The 42 areas, by how hard they are to collect

**Group A - Text only (works on any computer), 35 areas at least in part.**
Video details, text and transcript, format, topic, industry and viewpoint, purpose, learning level, claims and evidence, opinions, mood and emotion, situation and occasion, creator and channel, audience interest, language, safety and risk, brand suitability, commercial signals (brands, sponsors, offers), buying-journey stage, calls to action, freshness, personal data in text, information density, originality, who/what is related to whom, structure, uncertainty language, references and sources, competition and ad clutter, reliability, timeline structure, calculated scores, and extra signals (title versus speech mismatch, hooks, sponsorship transparency, no-ad moments, near-duplicates).

**Group B - Needs the video file and a strong computer (optional), 5 areas.**
What is visible in the picture, picture style (animation, live action), production and capture type, camera work, who is speaking to whom. Some parts of sound, accessibility and visual personal data also belong here.

**Group C - Comes from the data, never guessed, 1 area.**
Views, likes, comments, watch time and similar platform numbers.

**Group D - Postponed (left to humans), 1 area.**
Automatic judging of cultural stereotypes or bias. It is high-risk for false alarms and there is no good open test set to measure it. The system may flag something for a person to look at, but never scores it alone.

## 6. What we promise not to do

- Guess personal traits of people.
- Do external fact-checking. We only note whether a claim is backed up **inside the video or the provided sources**. Otherwise it stays "not assessed".
- Guess views or popularity from the video itself.
- State the audience's age, gender or background as a fact.
- Pretend we measured something we could not. On a weaker computer, many picture and sound areas will show **"not assessed"**, and the screens say so.

## 7. Where this shows up

| Place | Change |
|---|---|
| Design (`02`) | Qualities layer, finer risk tags, viewpoint-aware matching, reliability rating, standard full report |
| Plan (`03`) | New tasks in phases 0-2, new accuracy targets and risks |
| Research (`01`) | Tools for each group |
| Clickable preview | Filters for viewpoint and format, a **Content DNA** card on each video with "N of 42 assessed", a reliability tag, and the reason for each amber or red ad slot |


---

<!-- 6. Plan, timeline and risks -->

# 03 - The Plan, Timeline and Risks (in plain words)

> Assumes **2 engineers** and a computer with a **graphics card (8-12 GB)**. With 1 engineer, expect about 12 weeks. With no graphics card, add about a week.
> These are estimates, not promises. We re-check them after the first week.
> Technical version: `04_Technical-deep-dives/03-plan-and-timeline.md`.

---

## 1. How we work

We build **thin working slices**, each ending with something you can see, not layer by layer. We set up **accuracy measuring in week 1**, so we know early how well it works. We do the **riskiest parts first** (realistic data, safety accuracy, reliable local AI) and the **polish last**.

## 2. Phases

| Phase | Weeks | Goal | Done when |
|---|---|---|---|
| **0. Foundation** | 1 | Project set up, everything starts with one command, database ready, topic list loaded, a way to measure accuracy | The whole system starts and the AI answers |
| **1. Understand videos** | 2-3 | Load 5-10 thousand videos, find language, topic, mood and keywords. Add the "qualities" (viewpoint, format, purpose, buying stage, freshness). Explorer screen with filters | We measure topic accuracy on about 150 hand-labelled videos |
| **2. Safety and brand fit** | 4-5 | Safety checks with exact quotes, brand profiles, scores and verdicts, competitor checks, reliability rating, review queue | We report accuracy per risk area; the screen shows "why" |
| **3. Matching and optimising** | 5-6 | Campaign matching, simulator, learning, budget rules | Our picks beat random and category-only picks in the simulation |
| **4. Dashboard** | 6-7 | Key numbers, trends, campaign screens | Every needed number visible with filters; "simulated" badge shown; pages open in under 2 seconds |
| **5. AI assistant** | 7 | Chat that answers questions, explains picks, suggests budget moves, checks its own numbers | It passes a list of test questions |
| **6. Polish and demo** | 8 | Final accuracy report, speed tuning, demo script, bug fixing | A new machine is running in under 30 minutes |

Phases 3 and 4 overlap. Hand-labelling (our test answers) runs in the background from week 1.

## 3. What "done" looks like

A reviewer can, on a clean computer:

1. Start everything with one command.
2. Browse videos and see topic, mood, language and risk, with timestamped proof.
3. Pick a brand, change its tolerances, and watch scores update.
4. Create a campaign and get ranked picks with a visible score breakdown.
5. See the dashboard, clearly marked as simulated.
6. Ask the assistant "Why is campaign X underperforming?" and get an answer whose numbers match the dashboard.
7. Read a report with measured accuracy.

## 4. Quality targets (starting goals, to be adjusted after measuring)

| Area | What we measure | Target |
|---|---|---|
| Topic sorting | Right topic among the top 3 | At least 85% |
| Topic sorting | Overall balance across topics | At least 0.70 |
| Safety | Catching the worst two levels | At least 90% |
| Safety | Not raising too many false alarms on those | At least 70% (the rest go to review) |
| Safety | Quotes found word-for-word | 100% |
| Qualities | Viewpoint, format and purpose right (100 videos) | At least 80% each |
| Qualities | Full report always matches the agreed layout | 100% |
| Reliability | Weak-proof serious findings sent to a human | Reported, never silently passed |
| Recommendations | Simulated clicks vs random | At least 20% better |
| Recommendations | vs category-only | Better, and not just by luck |
| Assistant | Chooses the right tool | At least 90% |
| Assistant | Numbers match the data | At least 98% |
| Speed | Dashboard response time | Under 0.5 seconds on test data |

## 5. Main risks and how we handle them

| Risk | Chance | Impact | What we do |
|---|---|---|---|
| No real data links videos to ad results | Certain | High | Use the simulator and label it everywhere. The design lets real data replace it later |
| The small local AI gives broken or invented answers | High | High | Force a strict answer format, retry once, check every quote, use AI only on unclear cases |
| Safety tools disagree | High | High | Combine several signals, let the AI judge with official definitions, measure per area, report weak spots openly |
| People disagree on what is "suitable" | Medium | Medium | Two people label 20%, report agreement, keep brand settings editable |
| Slow AI on small computers | Medium | Medium | Quick methods first, save results, use smaller models, run batches overnight |
| Weaker accuracy in other languages | Medium | Medium | Start with English plus 1-2 languages, measure each |
| Licence problems | Medium | High | Keep a licence list, make risky tools optional, use datasets cleared for AI |
| Tricks hidden in video text | Medium | High | Treat video text as data, never as instructions; assistant can only read |
| The assistant gets a number wrong | Medium | High | It uses only fetched data and a checker, with a plain fallback |
| The learner copies the simulator's quirks | Medium | Medium | Test with several random starts and compare to simple baselines |
| Too much scope | High | Medium | Strict "must / should / later" list below |
| Model or list versions drift | Low | Medium | Record versions on every result |
| The qualities list is very wide (42 areas) | High | High | Group by difficulty, check them in a few batches, show "not assessed" openly |
| Hard to measure the new qualities | High | Medium | Make a small 100-video test set; use unproven ones only as soft hints, never as hard rules |
| Over-guessing sensitive things (opinions, audience) | Medium | High | Never guess traits of people; leave culture and bias checks to humans; audience is an estimate only |

## 6. Scope: must, should, later

**Must:** understand videos with proof, safety with proof, brand score, matching with an explanation, dashboard, assistant for key numbers and recommendations, one-command start, accuracy report.

**Should:** smarter search, learning from simulated results, brand tolerance editor, streaming chat, 2-3 languages, the main "qualities" (viewpoint, format, purpose, buying stage, freshness) as filters and match hints, plus the reliability rating and "N of 42 assessed" badge.

**Later:** picture-level and sound analysis and the heavy qualities (picture style, camera work, sound events, speaker detection), automatic scoring of culture and bias, extra risk categories as hard rules, external fact-checking, live ad-server connection, logins and multiple teams, live streaming ingestion, custom trained models, advanced budget maths.

## 7. Decisions we need from you

If there is no answer, the **bold** default is used.

1. **Computer:** graphics card size, or none. Default: **8-12 GB card**.
2. **Video source:** **datasets cleared for AI** or YouTube scraping (needs a legal check).
3. **Languages:** **English first, then 1-2 more**, or many from the start.
4. **Team and time:** **2 engineers, 8 weeks**.
5. **Demo audience:** **business people (polish and clear explanations first)** or technical reviewers (numbers and design first).
6. **Models with usage terms** (Llama Guard 3, Gemma): **allowed but optional**, or strictly fully open only.
7. **Project name:** currently `adtech-intelligence-poc`.

## 8. Next steps (after your go-ahead)

1. Confirm the decisions above.
2. Phase 0: set up the project, Docker, database and model downloads.
3. Start the labelling guide so people can begin labelling in week 1.
