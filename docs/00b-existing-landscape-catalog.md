# 00b - What Already Exists, and What We Reuse (in plain words)

> Before building, we looked at what others have done: open-source projects, industry reports, research papers and commercial products.
> The full list with links and details is in `docs/technical-reference/00b-existing-landscape-catalog.md`.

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
