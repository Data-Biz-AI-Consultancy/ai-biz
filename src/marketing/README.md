# Marketing

Content and channel publishing. The Marketing abstraction is the product model. Callers do not care whether a post goes through Buffer or another channel.

**Status:** public CGE product documentation lives in this tree. HTTP/OpenAPI and MCP implementation has not started.

CGE is the middle layer. AI Biz Marketing owns the public CGE product surface. Private CGE runtime stays in Regia. Channel adapters sit behind CGE. Buffer stays a channel adapter behind CGE. See [ADR 0011](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0011-cge-to-ai-biz-marketing.md).

Until AI Biz exposes CGE over HTTP or MCP, Regia n8n remains the CGE runtime.

## Surfaces

- HTTP/OpenAPI
- MCP

Both surfaces talk to this abstraction.

## Adapters

| Adapter | Role |
| --- | --- |
| [`cge/`](cge/README.md) | Public CGE product surface. Workflow JSON, marketing prompts, and the Giusy persona stay in Regia. Buffer is the first channel behind CGE |
