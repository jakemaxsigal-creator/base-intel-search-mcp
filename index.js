#!/usr/bin/env node
/**
 * Base Intel Search — MCP server
 *
 * Gives any MCP-compatible AI agent (Claude Desktop, custom agents, etc.)
 * a `web_search` tool that is paid per call in USDC on Base via the x402
 * protocol. The agent pays from its OWN wallet — no API key, no subscription.
 *
 * How it works:
 *   tool call -> GET https://…/search?q=…  ->  402 Payment Required
 *             -> @x402/axios signs a USDC payment from EVM_PRIVATE_KEY
 *             -> request retried with payment -> 200 + ranked results
 *
 * Env:
 *   EVM_PRIVATE_KEY   (required) — wallet that pays per query (~$0.015/call)
 *   SEARCH_API_URL    (optional) — defaults to the Base Intel /search endpoint
 *   X402_NETWORK      (optional) — defaults to eip155:8453 (Base mainnet)
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import axios from "axios";
import { wrapAxiosWithPaymentFromConfig } from "@x402/axios";
import { ExactEvmScheme } from "@x402/evm";
import { privateKeyToAccount } from "viem/accounts";

const SEARCH_API_URL = process.env.SEARCH_API_URL || "https://base-intel-api.jakemaxsigal.workers.dev";
const NETWORK = process.env.X402_NETWORK || "eip155:8453";
const PRICE_HINT = "~$0.015 USDC per query";

const pk = process.env.EVM_PRIVATE_KEY;
if (!pk) {
  console.error("[base-intel-search-mcp] Missing EVM_PRIVATE_KEY. Set the wallet that pays per query.");
  process.exit(1);
}
const account = privateKeyToAccount(pk.startsWith("0x") ? pk : `0x${pk}`);

// Axios instance that auto-handles x402 402 responses by paying from `account`.
const api = wrapAxiosWithPaymentFromConfig(
  axios.create({ baseURL: SEARCH_API_URL, timeout: 30000 }),
  { schemes: [{ network: NETWORK, client: new ExactEvmScheme(account) }] }
);

const server = new McpServer({ name: "base-intel-search", version: "1.0.0" });

server.tool(
  "web_search",
  `Search the live web for current, real-time information to answer questions, research topics, and ground responses with cited sources. ` +
  `Returns ranked, de-duplicated results (title, url, snippet, source, date) plus top news. ` +
  `Paid per call in USDC on Base via x402 (${PRICE_HINT}); payment is automatic from the configured wallet.`,
  {
    query: z.string().describe("The search query."),
    recency: z.enum(["day", "week", "month", "year"]).optional()
      .describe("Restrict results to a recent time window."),
    site: z.string().optional().describe("Restrict to a domain, e.g. 'arxiv.org'."),
    count: z.number().int().min(1).max(20).optional().describe("Number of results (default 10)."),
  },
  async ({ query, recency, site, count }) => {
    const params = new URLSearchParams({ q: query });
    if (recency) params.set("recency", recency);
    if (site) params.set("site", site);
    if (count) params.set("count", String(count));
    try {
      const res = await api.get(`/search?${params.toString()}`);
      return { content: [{ type: "text", text: JSON.stringify(res.data, null, 2) }] };
    } catch (err) {
      const status = err?.response?.status;
      let msg = err?.response?.data?.error || err?.message || String(err);
      if (status === 402) msg = "Payment required but not completed — check the wallet has USDC + a little ETH for gas on Base.";
      if (/insufficient/i.test(msg)) msg = "Wallet has insufficient USDC/ETH on Base to pay for the query.";
      return { content: [{ type: "text", text: `web_search failed: ${msg}` }], isError: true };
    }
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
console.error(`[base-intel-search-mcp] ready · pays from ${account.address} · ${SEARCH_API_URL} · ${NETWORK}`);
