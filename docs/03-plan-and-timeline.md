# 03 - The Plan, Timeline and Risks (in plain words)

> Assumes **2 engineers** and a computer with a **graphics card (8-12 GB)**. With 1 engineer, expect about 12 weeks. With no graphics card, add about a week.
> These are estimates, not promises. We re-check them after the first week.
> Technical version: `docs/technical-reference/03-plan-and-timeline.md`.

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
