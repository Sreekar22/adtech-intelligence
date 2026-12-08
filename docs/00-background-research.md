# 00 - The Big Picture (in plain words)

> A short, jargon-free explanation of what we are building, why it matters, and who it is for.
> The detailed technical version is kept in `docs/technical-reference/`.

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
