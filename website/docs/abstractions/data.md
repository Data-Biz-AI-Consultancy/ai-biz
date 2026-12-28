---
title: Data & Analytics
---

# Data & Analytics

AI, data, and analytics. The data abstraction is the product model. Callers talk to this abstraction.

**Status:** LATER planned. Implementation has not started. Data & Analytics is its own category.

## Surfaces

- HTTP/OpenAPI
- MCP

Both surfaces talk to this abstraction. AI Biz supplies the MCP facade over DAPP HTTP. DAPP MCP stays retired.

## Adapters

Adapter inventory beyond DAPP stays later work. The locked v1 path calls DAPP HTTP: `/run/*`, `/lake`, and `/memory/*`. DAPP stays a satellite product. [OD-4](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) stays open.

Keep codice architecture ontology distinct from planned DAPP data-plane ontology.

Source tree: [`src/data/`](https://github.com/Data-Biz-AI-Consultancy/ai-biz/tree/main/src/data).
