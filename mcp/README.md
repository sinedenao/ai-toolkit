# MCP Integration

- Integrate external MCP servers (OpenAI Docs, etc.) without storing credentials in the repo.
- Share configuration between platforms via secret vault (never commit tokens).
- Use `mcp/` directory to document server URLs, transports, and policies.
- No unnecessary servers are created; connect via existing MCP endpoints.
