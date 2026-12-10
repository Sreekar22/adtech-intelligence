# AI-Powered AdTech Intelligence & Campaign Optimization Platform (POC)

A platform that **watches the meaning of videos** (through their text), checks whether they are **safe for a brand**, and **recommends the best videos for an ad campaign**. It uses only free, open-source tools. 

## What we plan to use

- **Server:** Python, FastAPI
- **Screens:** React, TypeScript, Vite
- **AI:** Ollama with free models (Qwen3 for chat and reasoning, bge-m3 for meaning search), plus free sorting and learning tools
- **Database:** PostgreSQL with pgvector
- **Packaging:** Docker

## Quick Guide to the Shared Package

- README.md – Project overview and recommended reading order.
- docs/ – Background research, existing solutions, technology evaluation, architecture and ontology integration.
- docs/ontology/ – 42-dimension video intelligence ontology, JSON output template, and processed TED-Ed video example.
- design/ui-prototype/ – Clickable UI prototype covering dashboard, video explorer, Brand DNA, campaigns, test lab, review, trust, and AI assistant.
- scripts/ – Scripts to generate reports and the shareable package.
- share/AdTech-POC-Research.zip – Complete research package, including reports, prototype, datasets, technical deep dives, and visual summaries.
- docs/technical-reference/ – Earlier technical reports and prototype versions for reference.

## Read these in order

0. [The big picture: what we are building and why](docs/00-background-research.md)
0b. [What already exists and what we reuse](docs/00b-existing-landscape-catalog.md)
1. [Tools, models and data we will use](docs/01-research.md)
2. [How the system is built](docs/02-architecture.md)
2a. [Everything a video can tell us](docs/04-ontology-integration.md) (the source files are in [`docs/ontology/`](docs/ontology/))
2b. [Clickable screen preview](design/ui-prototype/index.html): open it in any browser
3. [Plan, timeline and risks](docs/03-plan-and-timeline.md)

The detailed technical versions of all of these are kept in [`docs/technical-reference/`](docs/technical-reference/).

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


