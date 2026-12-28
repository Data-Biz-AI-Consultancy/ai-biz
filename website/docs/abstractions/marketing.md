---
title: Marketing
---

# Marketing Content

Content and channel publishing. The Content abstraction is the product model. Callers do not care whether a post goes through Buffer or another channel.

**Status:** public CGE product documentation is shipped. HTTP/OpenAPI and MCP wait in LATER. Implementation has not started.

Marketing holds Newsletters and Content. CGE is the simple middle layer behind Content. AI Biz Marketing owns the public CGE product surface. Private CGE runtime stays private. Channel adapters sit behind CGE. Buffer stays a channel adapter behind CGE. See [ADR 0011](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0011-cge-to-ai-biz-marketing.md). See [Newsletters](./newsletters.md) for market reading through InShort.

Until AI Biz exposes CGE over HTTP or MCP, the private n8n runtime remains the CGE runtime.

## Surfaces

- HTTP/OpenAPI
- MCP

Both surfaces talk to this abstraction.

## Adapters

| Adapter | Role |
| --- | --- |
| CGE | Public CGE product surface. Workflow JSON, marketing prompts, and the Giusy persona stay private. Buffer is the first channel behind CGE |

Source tree: [`src/marketing/`](https://github.com/Data-Biz-AI-Consultancy/ai-biz/tree/main/src/marketing).

## Private runtime stays private

Do not copy Giusy, brand prompts, or workflow JSON into this repository. Those operator files stay private.
