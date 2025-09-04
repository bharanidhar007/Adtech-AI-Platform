# Frontend — AdTech AI Platform (Next.js + Tailwind)

This is a minimal Next.js frontend scaffold for the AdTech AI Platform.

## Development

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Create a `.env.local` in the frontend folder:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_WS_URL=ws://localhost:8000/ws/updates/
```

3. Run the dev server:
```bash
npm run dev
```

Pages:
- `/` — Home
- `/campaigns` — Campaign listing (fetches from backend `/api/campaigns/`)
- `/ai` — AI creative assistant (POSTs to `/api/ai/text/`)

WebSocket:
- Campaign list attempts to connect to `NEXT_PUBLIC_WS_URL` for realtime updates.

