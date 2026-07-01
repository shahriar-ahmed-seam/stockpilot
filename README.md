<div align="center">

# 🛰️ StockPilot

### Inventory intelligence for modern retail

A real-time inventory command center with AI insights, low-stock intelligence,
and a cinematic operator experience. Built as a full-stack product — a **.NET 10**
API and a **Next.js 16** front end — with a local **Gemma 3** model for on-device
analytics.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org)
[![.NET](https://img.shields.io/badge/.NET-10-512BD4?logo=dotnet)](https://dotnet.microsoft.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Ollama](https://img.shields.io/badge/AI-Gemma_3_via_Ollama-000000)](https://ollama.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

---

## ✨ Highlights

- **Cinematic marketing site** — a full-bleed hero, editorial typography and glass UI.
- **Command-center dashboard** — glanceable KPIs, a live revenue chart and an activity feed.
- **Full inventory CRUD** — create, edit, adjust stock and delete, with role-based controls.
- **Low-stock intelligence** — per-product reorder thresholds surface risk before it costs a sale.
- **StockPilot AI** — a local Gemma 3 model (via Ollama) writes plain-English guidance, with a
  deterministic heuristic fallback so the feature works even without a model present.
- **Zero-setup demo mode** — the front end ships with a rich mock dataset and runs fully
  standalone (great for Vercel), or connects to the live .NET API with one env var.

## 🧱 Architecture

```
┌──────────────────────────────┐        ┌──────────────────────────────┐
│  web/  · Next.js 16 (Vercel)  │  REST  │  backend/ · .NET 10 (Render)  │
│  • Marketing + dashboard      │ ─────▶ │  • Minimal API + JWT auth     │
│  • Mock layer / live client   │        │  • EF Core + SQLite           │
│  • /api/ai → Ollama proxy     │        │  • Swagger docs at root       │
└───────────────┬──────────────┘        └──────────────────────────────┘
                │
                ▼
        Ollama · gemma3:4b (local / self-hosted)
```

| Layer     | Stack                                                              |
| --------- | ------------------------------------------------------------------ |
| Front end | Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · lucide-react |
| Back end  | .NET 10 Minimal API · EF Core · SQLite · JWT Bearer · Swagger       |
| AI        | Ollama running `gemma3:4b`, with a built-in heuristic fallback      |

## 🚀 Quick start

### 1. Front end (`web/`)

```bash
cd web
npm install
cp .env.example .env.local   # demo mode is on by default
npm run dev                  # http://localhost:3000
```

> Demo accounts: `admin / Admin@123` · `staff / Staff@123`

### 2. Back end (`backend/`) — optional, for live data

```bash
cd backend
dotnet run
# API + Swagger at the printed URL (default http://localhost:5050)
```

Then point the front end at it:

```bash
# web/.env.local
NEXT_PUBLIC_USE_MOCKS=false
NEXT_PUBLIC_API_URL=http://localhost:5050
```

### 3. AI insights (optional)

```bash
ollama serve
ollama pull gemma3:4b   # already installed? you're set
```

The `/api/ai` route talks to `OLLAMA_URL` (default `http://localhost:11434`). If it's
unreachable, StockPilot falls back to a heuristic analyst so the feature never breaks.

## ⚙️ Environment

| Variable                 | Default                  | Purpose                                        |
| ------------------------ | ------------------------ | ---------------------------------------------- |
| `NEXT_PUBLIC_USE_MOCKS`  | `true`                   | Run standalone with mock data                  |
| `NEXT_PUBLIC_API_URL`    | `http://localhost:5050`  | Live .NET API base URL                         |
| `OLLAMA_URL`             | `http://localhost:11434` | Ollama endpoint for AI insights                |
| `OLLAMA_MODEL`           | `gemma3:4b`              | Model used for analysis                        |

Backend (set in Render or `appsettings`): `Jwt__SecretKey`, `Jwt__Issuer`,
`Jwt__Audience`, `Cors__AllowedOrigins`.

## ☁️ Deployment

- **Front end → Vercel.** Import the repo, set the root directory to `web/`. Add
  `NEXT_PUBLIC_USE_MOCKS=true` for a standalone demo, or point it at your API.
- **Back end → Render.** The included [`render.yaml`](render.yaml) blueprint builds
  `backend/Dockerfile`. Render injects `$PORT`; the app binds to it automatically.

## 📡 API surface

```
POST   /auth/login                    Obtain a JWT
GET    /inventory                     List products (paged, searchable)
POST   /inventory                     Create product            (auth)
PUT    /inventory/{id}                Update product            (auth)
DELETE /inventory/{id}                Delete product            (admin)
POST   /inventory/{id}/adjust-stock   Adjust stock with reason  (auth)
GET    /inventory/low-stock           Products below threshold
GET    /categories                    List categories
GET    /health                        Health check
```

## 📁 Structure

```
stockpilot/
├── backend/     # .NET 10 Minimal API (Models, Services, Endpoints, EF Core)
│   └── Dockerfile
├── web/         # Next.js app (marketing + dashboard + AI proxy)
│   ├── app/         # routes: /, /login, /dashboard/*, /api/ai
│   ├── components/  # marketing/ + dashboard/ UI
│   └── lib/         # api client, mock layer, types, images
└── render.yaml  # backend blueprint
```

## 📄 License

MIT © [Shahriar Ahmed](https://github.com/shahriar-ahmed-seam)
