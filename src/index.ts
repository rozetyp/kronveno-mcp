#!/usr/bin/env node
/**
 * Kronveno MCP server over stdio.
 *
 * Most clients should connect to the hosted server directly: https://kronveno.com/mcp
 * (Streamable HTTP, Authorization: Bearer YOUR_KEY). This package is for clients that only
 * start local (stdio) servers, and for directories that build and inspect a server from source.
 *
 * It holds no logic of its own: it connects to the hosted server and passes the tools through
 * unchanged, so it cannot drift from them. Listing tools works without a key; running one needs it.
 *
 * Environment:
 *   KRONVENO_KEY   API key (free trial key at https://kronveno.com/trial)
 *   KRONVENO_URL   optional, defaults to https://kronveno.com/mcp
 */
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

const VERSION = '1.0.0';
const URL_ = process.env.KRONVENO_URL || 'https://kronveno.com/mcp';
const KEY = process.env.KRONVENO_KEY?.trim();

async function main() {
  const headers: Record<string, string> = { 'User-Agent': `kronveno-mcp/${VERSION}` };
  if (KEY) headers['Authorization'] = `Bearer ${KEY}`;

  const remote = new Client({ name: 'kronveno-mcp', version: VERSION });
  await remote.connect(new StreamableHTTPClientTransport(new URL(URL_), { requestInit: { headers } }));

  const server = new Server(
    { name: 'kronveno', version: VERSION },
    { capabilities: { tools: {} }, instructions: remote.getInstructions() },
  );
  server.setRequestHandler(ListToolsRequestSchema, (req) => remote.listTools(req.params));
  server.setRequestHandler(CallToolRequestSchema, (req) => remote.callTool(req.params));

  await server.connect(new StdioServerTransport());
  console.error(`Kronveno MCP ${VERSION} over stdio, forwarding to ${URL_}${KEY ? ' with a key' : ' without a key (tools list only)'}`);
}

main().catch((err) => {
  console.error('kronveno-mcp failed to start:', err instanceof Error ? err.message : err);
  process.exit(1);
});
