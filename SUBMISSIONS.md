# Directory submissions — ready to paste

Get `/search` (and its MCP server) in front of agents and the devs who build them.
Each block below is pre-written in the destination's format. **Do the npm publish
first** (see PUBLISH.md) so the `npx` links resolve.

Canonical links used throughout:
- Service: `https://base-intel-api.jakemaxsigal.workers.dev`
- Endpoint: `https://base-intel-api.jakemaxsigal.workers.dev/search`
- MCP (npm): `https://www.npmjs.com/package/base-intel-search-mcp`
- Repo: `https://github.com/jakemaxsigal-creator/base-intel-search-mcp`  ← fill in once pushed

---

## 1. awesome-x402 / awesome-agentic-commerce (Merit-Systems)
Repo: https://github.com/Merit-Systems/awesome-x402

**Add under `### Ecosystem`** (matches the Strale entry style):
```md
- [Base Intel Search](https://base-intel-api.jakemaxsigal.workers.dev) - Pay-per-call web search for AI agents: ranked, de-duplicated results with source + date, plus top news. ~$0.015 USDC/call on Base via x402, no API key. [MCP server](https://www.npmjs.com/package/base-intel-search-mcp) available.
```

**And under `### Example Apps`** (matches the agent-marketplace-proxy resale-pattern entry):
```md
- [Base Intel Search (MCP)](https://www.npmjs.com/package/base-intel-search-mcp) – Commodity-API-resale pattern: an x402-gated `web_search` MCP tool that auto-pays the upstream `/search` API from the agent's own wallet (~$0.015 USDC/call on Base). One `npx` line to add live web search to any MCP agent.
```

PR steps:
```bash
gh repo fork Merit-Systems/awesome-x402 --clone
cd awesome-x402
# add the two lines above to README.md in the right sections
git checkout -b add-base-intel-search
git commit -am "Add Base Intel Search (x402 web search + MCP server)"
gh pr create --title "Add Base Intel Search (x402 web search + MCP)" \
  --body "Adds Base Intel Search — pay-per-call web search for agents, settled in USDC on Base via x402, with a one-line MCP server. Fits the commodity-API-resale pattern."
```

---

## 2. xpaysh/awesome-x402
Repo: https://github.com/xpaysh/awesome-x402

Same entry; place under their services/MCP section (check current headings):
```md
- [Base Intel Search](https://www.npmjs.com/package/base-intel-search-mcp) - Web search for AI agents, paid per call in USDC on Base via x402. Ranked results + news, recency/site/count filters. One-line MCP server (`npx -y base-intel-search-mcp`); no API key.
```

---

## 3. x402.org Ecosystem Directory
Submit at: https://www.x402.org/ecosystem (look for "Submit" / "Add your project",
or the linked GitHub form/repo).

```
Name:        Base Intel Search
Category:    API / Data · Web Search · MCP
URL:         https://base-intel-api.jakemaxsigal.workers.dev
MCP:         https://www.npmjs.com/package/base-intel-search-mcp
Network:     Base (eip155:8453)
Price:       ~$0.015 USDC per query
One-liner:   Pay-per-call web search for AI agents — ranked, cited results + news,
             settled in USDC on Base via x402. No API key; the agent pays per query
             from its own wallet. Drop-in MCP server for Claude Desktop and any
             MCP client.
```

---

## 4. MCP registries

### Smithery — https://smithery.ai (submit/connect GitHub repo)
```
Title:       Base Intel Search
Tagline:     Pay-per-call web search for agents, settled in USDC on Base (x402)
Description: Adds a `web_search` tool that returns ranked, de-duplicated web results
             with source + date, plus top news. Each call is paid automatically in
             USDC on Base via the x402 protocol — no API key, no subscription. The
             agent pays ~$0.015 per query from its own wallet. Filters: recency
             (day/week/month/year), site, count.
Install:     npx -y base-intel-search-mcp
Env:         EVM_PRIVATE_KEY (the paying wallet, funded with USDC on Base)
```

### mcpmarket.com / Glama.ai / LobeHub — MCP directories (same copy)
```
Name:        Base Intel Search
Category:    Search / Web / Payments
Summary:     x402-paid web search for AI agents. One `npx` line adds a `web_search`
             tool that auto-pays per query in USDC on Base. Ranked, cited results +
             news, with recency/site/count filters. No API key.
Command:     npx -y base-intel-search-mcp
Config:      EVM_PRIVATE_KEY = your Base paying wallet
Homepage:    https://www.npmjs.com/package/base-intel-search-mcp
```

---

## 5. Onyx Bazaar / x402scan / x402station (analytics & explorers)
These index CDP-facilitated services automatically — `/search` already settles via
the CDP facilitator, so it should appear. Action: confirm it's listed and the
metadata/price renders correctly.
- Onyx Bazaar: https://onyx-actions.onrender.com/bazaar
- x402scan: https://x402scan.com/  (finish the listing started earlier)
- x402station: https://x402station.com/

---

## 6. Short social post (optional, for Farcaster / X)
```
Just shipped: pay-per-call web search for AI agents.

One npx line → your agent gets a `web_search` tool that pays per query in USDC on
Base via x402. No API key, no subscription. Ranked results + news, recency/site
filters.

npx -y base-intel-search-mcp
```

---

### Suggested order
1. `npm publish` (PUBLISH.md) — everything below links to it.
2. Push the repo public, fill `https://github.com/jakemaxsigal-creator/base-intel-search-mcp` above.
3. Open the two awesome-x402 PRs (highest-signal, dev-facing).
4. Submit x402.org/ecosystem + the MCP registries.
5. Confirm the analytics/explorer listings.
