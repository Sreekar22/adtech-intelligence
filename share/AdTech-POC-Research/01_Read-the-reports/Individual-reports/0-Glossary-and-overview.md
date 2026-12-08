# AI-Powered AdTech Intelligence & Campaign Optimization Platform (POC)

A platform that **watches the meaning of videos** (through their text), checks whether they are **safe for a brand**, and **recommends the best videos for an ad campaign**. It uses only free, open-source tools. All AI runs on your own computer, with no paid AI services.

**Status:** research and planning are done. Building has not started.

## What we plan to use

- **Server:** Python, FastAPI
- **Screens:** React, TypeScript, Vite
- **AI:** Ollama with free models (Qwen3 for chat and reasoning, bge-m3 for meaning search), plus free sorting and learning tools
- **Database:** PostgreSQL with pgvector
- **Packaging:** Docker

## Read these in order

0. [The big picture: what we are building and why](1-The-big-picture.md)
0b. [What already exists and what we reuse](2-What-exists-and-the-data-we-can-use.md)
1. [Tools, models and data we will use](3-Tools-models-and-data.md)
2. [How the system is built](4-How-it-is-built.md)
2a. [Everything a video can tell us](5-What-a-video-can-tell-us.md) (the source files are in [`03_Data-files/`](../../03_Data-files/))
2b. [Clickable screen preview](../../02_Try-the-prototype/Clickable-prototype.html): open it in any browser
3. [Plan, timeline and risks](6-Plan-timeline-and-decisions.md)

The detailed technical versions of all of these are kept in [`04_Technical-deep-dives/`](../../04_Technical-deep-dives/).

## Plain-word glossary

| Word | Meaning |
|---|---|
| **Brand safety** | Content that is bad for every brand |
| **Brand suitability** | Content that fits one specific brand's rules |
| **Brand DNA** | A brand's saved choices about what it accepts, welcomes and avoids |
| **Transcript** | The written version of what is said in a video |
| **Contextual targeting** | Placing an ad by what the video is about, not by tracking the viewer |
| **Simulator** | A program that creates realistic fake campaign results for practice |
| **Optimiser** | The part that learns which videos to pick for a goal |
| **LLM / Ollama** | A chat-style AI model and the free program that runs it locally |
| **Open source** | Free software whose code anyone can read and use |
| **CTR** | Click-through rate: clicks divided by views |
| **POC** | Proof of concept: a small first version to prove the idea |

## Important note

No public data connects video content to real ad results. All campaign numbers in this project come from a simulator and are labelled **simulated**. See the "one big finding" in the research page.
