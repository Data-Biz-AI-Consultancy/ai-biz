# AI Biz

AI-first workspace product for [Data Biz](https://github.com/Data-Biz-AI-Consultancy).

**Class:** Product  
**Repo:** [Data-Biz-AI-Consultancy/ai-biz](https://github.com/Data-Biz-AI-Consultancy/ai-biz)  
**Architecture:** [codice](https://github.com/Data-Biz-AI-Consultancy/codice)

AI Biz is a greenfield workspace inspired by [Macro](https://macro.com/). Macro unifies email, calendar, messages, tasks, docs, CRM, and agents in one workspace. AI Biz keeps that unified-workspace shape, and adds a stricter rule: **abstractions are the highest-level concepts**. Each abstraction lives in its own folder. Adapters sit behind that abstraction. The product surface, MCP, and HTTP/OpenAPI talk to the abstraction.

Whatever stays in [Regia](https://github.com/Data-Biz-AI-Consultancy/Regia) is private/proprietary to Data Biz. Whatever others can reuse lives in this repository for public use. AI Biz stays private until a LICENSE is added ([OD-3](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md)). Private operator runtime stays in Regia. CGE lives under [Marketing](src/marketing/cge/README.md).

Examples: [`src/email/gmail`](src/email/gmail/README.md), [`src/digest/InShort`](src/digest/InShort/README.md).

## Status

The repository holds markdown placeholders for most of the source tree. CGE source lives under [`src/marketing/cge/`](src/marketing/cge/README.md). Reusable lead and CRM prompt templates live under [`src/crm/prompts/`](src/crm/prompts/README.md). HTTP/OpenAPI and MCP implementation has not started.

A LICENSE is still required before any visibility change. The default OSS license is [OD-3](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md).

## Layout

```text
src/
  email/          # Email abstraction; gmail and proton sit behind it
  calendar/
  digest/         # Digest abstraction; InShort sits behind it
  crm/            # CDB adapter; lead prompts live here
  data/
  marketing/      # CGE lives here; HTTP/MCP surfaces have not started
  tasks/
  docs/
  messages/
  finance/
  hr/
```

Start at [`src/README.md`](src/README.md).

## Decisions

- [ADR 0008](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0008-ai-biz-workspace-product.md): AI Biz is an AI-first workspace product
- [RFC 0002](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0002-ai-biz-workspace.md): proposal and component map
- [CI/CD contract](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/ci-cd-contract.md): products publish GHCR images and leave host deploy to Regia or Den

Digest is a placeholder in this repository. Codice still lists the accepted v1 map as Mail, Calendar, CRM, Marketing, and data. Record Digest in codice before treating it as a locked architecture decision.

## Deploy

The personal instance is deployed by Regia onto Hetzner from a pinned `:vX.Y.Z` image. This product repository publishes images. It does not deploy itself.
