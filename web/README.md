# StockPilot · Web

The Next.js 16 front end for StockPilot — marketing site, operator dashboard and
the `/api/ai` Ollama proxy. See the [root README](../README.md) for the full picture.

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

Demo accounts: `admin / Admin@123` · `staff / Staff@123`.

Runs standalone in demo mode (`NEXT_PUBLIC_USE_MOCKS=true`); set it to `false` and
provide `NEXT_PUBLIC_API_URL` to use the live .NET API.
