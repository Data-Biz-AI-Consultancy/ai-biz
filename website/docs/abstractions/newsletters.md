---
title: Newsletters
---

# Newsletters

Market newsletters and reading. The Newsletters abstraction is the product model. Callers do not care which ingest product fills the reading list.

**Status:** NEXT planned. Implementation has not started.

Newsletters sit under Marketing so the operator can read news in the market. InShort stays a satellite product.

## Surfaces

- HTTP/OpenAPI
- MCP

## Adapters

| Adapter | Role |
| --- | --- |
| InShort | First adapter. [InShort](https://github.com/Data-Biz-AI-Consultancy/InShort) stays a satellite product. AI Biz consumes it over HTTP |

## Boundaries

- Do not absorb InShort into AI Biz
- InShort publishes its own images and does not deploy from this repository

Source tree: [`src/marketing/newsletters/`](https://github.com/Data-Biz-AI-Consultancy/ai-biz/tree/main/src/marketing/newsletters).
