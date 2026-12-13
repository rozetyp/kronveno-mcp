# Kronveno MCP server

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![MCP](https://img.shields.io/badge/Model_Context_Protocol-server-8A2BE2)](https://modelcontextprotocol.io)
[![Free trial](https://img.shields.io/badge/trial-100%20credits%2C%20no%20card-brightgreen)](https://kronveno.com/trial)

Give your AI agent the measurements behind GEO (generative engine optimization): who AI engines cite for a query, whether they know your brand, and where you are missing.

- **Who gets cited:** the domains Gemini and ChatGPT cite for a query, next to who ranks on Google.
- **What the engine searches:** the queries an engine actually runs while it answers a question, so you know which pages to write.
- **Whether AI knows you:** what a model says about your brand from memory and from live search, and whether it describes the right product.
- **Your page:** crawlability, AI crawler access, schema and structure of one URL, as raw facts.

The tools measure; your agent interprets. No scores or verdicts baked in. Answers from AI engines vary between runs, so the tools that sample take `runs` and report what recurs.

## What you can ask

- *"Who does ChatGPT cite for 'best CRM for small business', and who ranks on Google for it?"*
- *"Which queries does Gemini run when someone asks about tariff classification, and am I cited on any of them?"*
- *"Does Gemini know what example.com is, or does it confuse it with another product?"*
- *"Audit https://example.com/pricing for AI crawler access and structure."*
- *"What should I write next to get cited for these five buyer questions?"*

## Connect

The hosted server is `https://kronveno.com/mcp` (Streamable HTTP). Listing the tools needs no key; running one needs `Authorization: Bearer YOUR_KEY`. Get a free trial key (100 credits, no card) at [kronveno.com/trial](https://kronveno.com/trial).

**Claude Code**

```bash
claude mcp add --transport http kronveno https://kronveno.com/mcp \
  --header "Authorization: Bearer YOUR_KEY"
```

**Cursor, Windsurf, Cline and other clients**

```json
{
  "mcpServers": {
    "kronveno": {
      "url": "https://kronveno.com/mcp",
      "headers": { "Authorization": "Bearer YOUR_KEY" }
    }
  }
}
```

More clients, including Claude Desktop: [kronveno.com/docs](https://kronveno.com/docs).

### Clients that only run local servers

This repository is a stdio server that forwards to the hosted one. It has no logic of its own, so its tools are always the hosted server's. Requires Node 18+.

```json
{
  "mcpServers": {
    "kronveno": {
      "command": "npx",
      "args": ["-y", "github:rozetyp/kronveno-mcp"],
      "env": { "KRONVENO_KEY": "YOUR_KEY" }
    }
  }
}
```

## Tools (27)

**Citations and engines**

| Tool | Returns |
|---|---|
| `citation_domains` | The domains an engine cites for one query. |
| `cross_channel_diff` | Per query: ranked on Google, cited by AI, both or neither. |
| `citation_rank` | Your citation rate and position against named competitors across a query set. |
| `analyze_competition` | How concentrated citations are across a query set, and who holds them. |
| `ask_engine`, `gemini_grounded`, `chatgpt_grounded` | An engine's answer with live search, with its citations. |
| `gemini_parametric`, `chatgpt_parametric` | What an engine answers from memory alone, without search. |
| `brand_visible_in` | Whether a brand is named in an answer, cited as a source, or both. |

**What engines search, and where you are missing**

| Tool | Returns |
|---|---|
| `fanout_map` | The queries an engine runs while answering each seed question. |
| `audit_subqueries` | For each of those queries: are you cited, at what position, and who else is. |
| `slot_probe` | One query: who holds it, and whether it is open to you. |
| `open_slot_map` | The citation slots you are absent from across a niche. |
| `fanout_gap_report` | Queries with real demand where you are absent, and who to displace. |
| `fanout_centrality` | Which queries are shared by many questions, so one page serves several. |

**Brand and niche**

| Tool | Returns |
|---|---|
| `accuracy_probe` | Whether AI describes your product correctly, and wrong-product mix-ups verbatim. |
| `check_parametric_memory` | Whether a model knows your brand without search. |
| `check_brand_list` | Whether your domain is among the brands an engine searches for by name in your niche. |
| `brand_visibility_matrix` | One question across engines, with and without search: where your brand shows up. |
| `brand_collision` | Whether a bigger entity already owns your brand name on Google. |
| `niche_density` | How crowded a category is: named brands, cited domains, top domain's share. |

**Search and pages**

| Tool | Returns |
|---|---|
| `serp_profile` | Who owns a Google results page: authority, platform or commercial sites. |
| `google_rank` | One domain's organic Google position for one query. |
| `autocomplete_expand` | Real queries people type, from Google autocomplete. |
| `generate_queries` | Buyer-intent questions for a niche, as seeds for the other tools. |
| `page_audit` | One URL's crawlability, AI crawler access, schema and structure, as raw measurements. |

## Price

1 credit = 1 AI engine query. Page audits, Google results and the classifiers cost 0. Free trial: 100 credits. Plans from $29 for 300 credits: [kronveno.com/pricing](https://kronveno.com/pricing).

## Also

- Research behind the tools (citation noise, API vs app fidelity): [kronveno.com/guides](https://kronveno.com/guides)
- For agents: [kronveno.com/llms.txt](https://kronveno.com/llms.txt)
- Contact: hello@kronveno.com

## License

MIT for this repository. Kronveno is independent and not affiliated with Google, OpenAI or any engine it measures.
