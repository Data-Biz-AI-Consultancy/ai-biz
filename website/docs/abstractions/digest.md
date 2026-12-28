---
title: Digest
---

# Digest

Newsletter and reading digest. The Digest abstraction is the product model. Callers do not care which ingest product fills the digest.

**Status:** unlocked placeholder. Implementation has not started.

This abstraction is a source-tree placeholder. Codice still lists the accepted v1 map as Mail, Calendar, CRM, Marketing, and data. Record Digest in codice before treating it as a locked architecture decision.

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

Source tree: [`src/digest/`](https://github.com/Data-Biz-AI-Consultancy/ai-biz/tree/main/src/digest).
