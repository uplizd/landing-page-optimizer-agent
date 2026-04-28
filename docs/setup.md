# Setup guide

## Step 1 — Install the flow from UPLIZD Marketplace

1. Open **[Landing Page Optimizer Agent](https://uplizd.ai/marketplace/landing-page-optimizer-agent)**.
2. Click **Install** and open the flow.
3. Copy **Flow ID** from the URL (`…/flow/<FLOW_ID>`).
4. **Settings → API Keys** — copy your UPLIZD API key.
5. In the canvas, align with the template:
   - Two **Text Input** nodes → **Prompt Template** `{agent}` + `{rules}` → **Agent Instructions**
   - **Chat Input** → Agent **Input**
   - **gpt-4o-mini** on the Agent node
   - **Google Analytics** (Composio, OAuth2)
   - **Firecrawl** — action **CRAWL**, timeout **10**
   - **Web Search** — **PERFORM_SEARCH**

## Step 2 — `.env`

```bash
cp .env.example .env
```

```bash
UPLIZD_API_KEY=your_actual_api_key
UPLIZD_FLOW_ID=your_actual_flow_id
```

## Step 3 — Run

```bash
npm run install:all
npm run dev
```

## Step 4 — Health check

```bash
curl http://localhost:3001/health
```

## Step 5 — App

**http://localhost:5173**

---

## Production

- `cd web && npm run build` → deploy `web/dist/`
- Deploy `server/` with the same env vars.

Never expose `UPLIZD_API_KEY` in static hosting.
