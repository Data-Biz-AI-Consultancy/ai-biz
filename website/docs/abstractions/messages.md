---
title: Messages client
---

# Messages client

Direct messages and channels. The Messages client abstraction is the product model. Callers do not care whether a thread lives on WhatsApp, Telegram, Slack, or another IM network.

**Status:** LATER planned. Implementation has not started. Messages client sits in Comms. See [ADR 0013](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0013-ai-biz-aggregator-usp.md).

Macro inspiration: [Macro Messages](https://docs.macro.com/product/channels). Slack-like is the product shape.

Messages client is part of the AI Biz aggregator. WhatsApp, Telegram, Slack, and similar networks stay adapters behind this abstraction. Adapter inventory stays later work, including which networks come first.

## Surfaces

- HTTP/OpenAPI
- MCP
- Operator UI

Comms requires an operator UI. HTTP/OpenAPI and MCP stay required. Both surfaces talk to this abstraction.

## Adapters

Adapter inventory is later work. Named tools stay in nested folders behind this abstraction.

Source tree: [`src/comms/messages/`](https://github.com/Data-Biz-AI-Consultancy/ai-biz/tree/main/src/comms/messages).
