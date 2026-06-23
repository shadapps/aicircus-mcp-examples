"""
AiCircus — minimal MCP echo server (Python, stdio transport).

Exposes a single `echo` tool via FastMCP. Use it as a starting point:
replace the echo logic with a real tool (read a document, query an API,
call your CRM/ERP).

Docs: https://aicircus.it/blog/mcp-agenti-claude
"""
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("aicircus-echo")


@mcp.tool()
def echo(message: str) -> str:
    """Ripete il messaggio ricevuto. Esempio minimale di tool MCP."""
    return f"Echo: {message}"


if __name__ == "__main__":
    mcp.run()
