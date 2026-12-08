# AI-Powered AdTech Intelligence & Campaign Optimization Platform (POC)

An AI platform that analyzes digital video content, scores brand suitability, and recommends advertising placements based on campaign objectives. Built on open-source components only. All inference runs locally through Ollama, with no paid AI APIs.

**Status: research and planning complete, implementation not started.**

## Planned stack

- Backend: Python 3.12, FastAPI, SQLAlchemy, Alembic
- Frontend: React, TypeScript, Vite
- AI/ML: Ollama (Qwen3 LLMs, bge-m3 embeddings, optional Llama Guard 3), zero-shot classifiers, LangChain and LangGraph, MABWiser bandits
- Database: PostgreSQL 16 with pgvector
- Deployment: Docker Compose

## Documents

0. [Background research: use case, problem space, applications, feature catalog](docs/00-background-research.md)
0b. [Existing landscape catalog: open-source repos, reports, academic papers & applications](docs/00b-existing-landscape-catalog.md)
1. [Technical research: repositories, models, datasets, dependencies](docs/01-research.md)
2. [End-to-end system architecture: first principles, granular L0–L4 video pipeline, hexagonal ports/adapters, schemas & APIs](docs/02-architecture.md)
2a. [Video intelligence ontology integration: 42-module ontology mapped to tiers, pipeline, schema, API and UI](docs/04-ontology-integration.md) (artifacts: [`docs/ontology/`](docs/ontology/))
2b. [UI prototype (open in a browser): clickable visual design of every screen, light/dark, Copilot drawer, guided tour](design/ui-prototype/index.html)
3. [Implementation approach, timeline, risks, open decisions](docs/03-plan-and-timeline.md)

## Important caveat

No public dataset links video content to ad performance. Campaign KPIs in this POC come from a reproducible simulator and are labeled as synthetic. See section 0 of the research document.
