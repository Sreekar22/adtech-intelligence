# 04 - Everything a Video Can Tell Us (in plain words)

> We took a long checklist created in a separate chat of "every fact about a video that could help sort it" (42 groups). This page explains what we kept, what we postponed, and what we refuse to guess.
> The original files are in `docs/ontology/` (a list of 42 groups, a blank report form, and a filled-in example for a TED-Ed video).
> Technical version: `docs/technical-reference/04-ontology-integration.md`.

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
