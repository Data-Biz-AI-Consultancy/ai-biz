---
title: Docs
---

# Docs

Notion-like documentation. The Docs abstraction is the product model.

**Status:** LATER planned. Implementation waits until the owner asks. Docs sits in Tasks & Project Management.

Macro inspiration: [Macro Docs](https://docs.macro.com/product/docs). Markdown-native documents with mentions of other workspace objects.

## References

Docs takes [Baalda](https://github.com/naveedharri/baalda) as the Notion-alternative reference: plain Markdown files, live collaboration, and agents that read and write the same notes over MCP. [AppFlowy](https://github.com/AppFlowy-IO/AppFlowy) and [AFFiNE](https://github.com/toeverything/AFFiNE) stay as further Notion-alternative references. Callers still talk to the Docs abstraction.

Docs are part of the AI Biz aggregator. Notion, Confluence, and similar tools sit behind this abstraction when adapters land.

The Cloud Drive is [OpenCloud](https://github.com/opencloud-eu/opencloud). Document and office editor solutions stay later. See [ADR 0014](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0014-opencloud-cloud-drive.md). Diagrams and boards are [OpenPencil](https://github.com/open-pencil/open-pencil). See [ADR 0015](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0015-openpencil-diagram-boards.md). Docs implementation stays LATER.

## Surfaces

- HTTP/OpenAPI
- MCP

## Adapters

Adapter inventory is later work. Named tools stay in nested folders behind this abstraction. Notion and Confluence are later adapter candidates.

Source tree: [`src/projects/docs/`](https://github.com/Data-Biz-AI-Consultancy/ai-biz/tree/main/src/projects/docs).
