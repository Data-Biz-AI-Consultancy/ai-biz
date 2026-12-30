---
title: Newsletters
---

# Newsletters

Market newsletters and reading. The Newsletters abstraction is the product model. Callers do not care which ingest product fills the reading list.

**Status:** NEXT planned. Implementation has not started.

Newsletters sit under Marketing so the operator can read news in the market. InShort stays a satellite product.

[Horizon](https://github.com/Thysrael/Horizon) is the InShort product-direction study. A 2026-12-30 local run showed a useful briefing loop and a workflow the owner does not want as-is. A Horizon fork or Horizon-based InShort rebuild stays open in [OD-17](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md). See [RFC 0006](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0006-inshort-horizon-reference.md). Callers still talk to Newsletters.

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
