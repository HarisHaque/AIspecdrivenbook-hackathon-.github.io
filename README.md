# Building AI-Native Applications

A hands-on technical book deployed as a Docusaurus site with an embedded RAG chatbot. Readers can ask questions about book content and get grounded answers with source citations, or highlight text and ask questions restricted to that passage.

**Live site**: [https://HarisHaque.github.io/Hackathonbook/](https://HarisHaque.github.io/Hackathonbook/)

## Architecture

```text
┌─────────────────────────────┐     ┌──────────────────────────────┐
│   Docusaurus Static Site    │     │      FastAPI Backend          │
│   (GitHub Pages)            │     │      (Render free tier)       │
│                             │     │                              │
│  ┌───────────┐ ┌──────────┐│     │  ┌─────────┐  ┌───────────┐ │
│  │ Book      │ │ Chat     ││────▶│  │ RAG     │  │ Ingestion │ │
│  │ Chapters  │ │ Widget   ││     │  │ Service │  │ Pipeline  │ │
│  └───────────┘ └──────────┘│     │  └────┬────┘  └─────┬─────┘ │
└─────────────────────────────┘     │       │             │       │
                                    └───────┼─────────────┼───────┘
                                            │             │
                              ┌─────────────▼──┐  ┌──────▼───────┐
                              │  Qdrant Cloud   │  │ Neon Postgres│
                              │  (vectors)      │  │ (chat logs)  │
                              └────────────────┘  └──────────────┘
```

| Component | Tech | Hosting |
|-----------|------|---------|
| Book site | Docusaurus 3.9 + React | GitHub Pages |
| Backend API | FastAPI + Python 3.11 | Render free tier |
| Vector store | Qdrant Cloud | Free tier (1GB) |
| Database | Neon Serverless Postgres | Free tier |
| Embeddings | OpenAI text-embedding-3-small | Pay-per-use |
| LLM | gpt-4o-mini | Pay-per-use |

## Features

- **5 chapters** covering SDD methodology, system architecture, RAG pipelines, deployment, and troubleshooting
- **RAG chatbot** — floating widget on every page, grounded answers with source citations
- **Selected-text QA** — highlight text, click "Ask about this", get passage-restricted answers
- **Local search** via `@easyops-cn/docusaurus-search-local`
- **Incremental ingestion** — SHA-256 hashing skips unchanged chapters
- **Dark/light theme** with responsive layout

## Prerequisites

- [Node.js](https://nodejs.org/) 20+
- [Python](https://python.org/) 3.11+
- [uv](https://docs.astral.sh/uv/) (Python package manager)
- [Git](https://git-scm.com/)
- Accounts (all free tier):
  - [OpenAI API key](https://platform.openai.com/api-keys)
  - [Qdrant Cloud](https://cloud.qdrant.io)
  - [Neon Postgres](https://neon.tech)

## Quickstart

### 1. Clone and configure

```bash
git clone https://github.com/HarisHaque/Hackathonbook.git
cd Hackathonbook
cp .env.example .env
# Edit .env with your API keys and connection strings
```

### 2. Run the book site (frontend)

```bash
npm install
npm start
# Opens at http://localhost:3000
```

### 3. Run the backend

```bash
cd backend
uv sync
uv run alembic upgrade head
uv run fastapi dev src/app/main.py
# Starts at http://localhost:8000
```

### 4. Verify health

```bash
curl http://localhost:8000/health
# {"status":"healthy","qdrant_connected":true,"postgres_connected":true}
```

### 5. Ingest book content

```bash
cd backend
uv run python scripts/ingest_book.py ingest ../docs/
# Chunks Markdown, generates embeddings, stores in Qdrant
```

### 6. Build for production

```bash
npm run build
# Static output in build/ — deploy to GitHub Pages
```

## Project Structure

```text
docs/                          # Book chapters (Markdown)
├── intro.md
├── ch01-spec-driven-dev/
├── ch02-architecture/
├── ch03-rag-pipeline/
├── ch04-deployment/
└── ch05-troubleshooting/
src/
├── components/ChatWidget/     # Floating chat widget (React)
├── theme/Root.js              # Swizzled Root for widget injection
└── css/custom.css
backend/
├── src/app/
│   ├── main.py                # FastAPI entrypoint
│   ├── core/                  # Config, DB, Qdrant clients
│   ├── models/                # SQLAlchemy models
│   ├── schemas/               # Pydantic request/response
│   ├── services/              # RAG, chunking, embeddings, ingestion
│   └── api/routes/            # HTTP endpoints
├── scripts/ingest_book.py     # CLI ingestion tool
└── alembic/                   # Database migrations
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check with connection status |
| POST | `/api/v1/chat` | RAG chat — grounded answer from book content |
| POST | `/api/v1/chat/selected-text` | QA from highlighted passage only |
| POST | `/api/v1/ingest` | Trigger book content ingestion |
| GET | `/api/v1/ingest/status` | Latest ingestion run status |

## Environment Variables

| Variable | Description |
|----------|-------------|
| `OPENAI_API_KEY` | OpenAI API key for embeddings and chat |
| `QDRANT_URL` | Qdrant Cloud cluster URL |
| `QDRANT_API_KEY` | Qdrant Cloud API key |
| `DATABASE_URL` | Neon Postgres connection string |
| `API_URL` | Backend URL (build-time, for frontend) |

## License

MIT
