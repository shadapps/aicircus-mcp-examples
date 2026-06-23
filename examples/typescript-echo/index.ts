/**
 * AiCircus — minimal MCP echo server (TypeScript, stdio transport).
 *
 * Exposes a single `echo` tool. Use it as a starting point: swap the echo
 * logic for a real tool (read a document, query an API, call your CRM).
 *
 * Docs: https://aicircus.it/blog/mcp-agenti-claude
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({ name: "aicircus-echo", version: "1.0.0" });

server.tool(
  "echo",
  "Ripete il messaggio ricevuto. Esempio minimale di tool MCP.",
  { message: z.string().describe("Il messaggio da ripetere") },
  async ({ message }) => ({
    content: [{ type: "text", text: `Echo: ${message}` }],
  })
);

const transport = new StdioServerTransport();
await server.connect(transport);
console.error("aicircus-echo MCP server running on stdio");
