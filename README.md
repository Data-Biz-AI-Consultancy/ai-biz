# AI Biz

AI-native workspace for a human operator. Agents help.

**Class:** Product  
**Repo:** [Data-Biz-AI-Consultancy/ai-biz](https://github.com/Data-Biz-AI-Consultancy/ai-biz)  
**Docs:** [https://data-biz-ai-consultancy.github.io/ai-biz/](https://data-biz-ai-consultancy.github.io/ai-biz/)  
**Architecture:** [codice](https://github.com/Data-Biz-AI-Consultancy/codice)

AI Biz is a greenfield workspace inspired by [Macro](https://macro.com/). Macro unifies email, calendar, messages, tasks, docs, CRM, and agents in one workspace. AI Biz keeps that unified-workspace shape, and adds a stricter rule: **abstractions are the highest-level concepts**. Each abstraction lives in its own folder. Adapters sit behind that abstraction. The product surface, MCP, and HTTP/OpenAPI talk to the abstraction.

The human operator is the ICP. Hermes, coding agents, and n8n are secondary users that act for that operator.

[Nextcloud All-in-One](https://github.com/nextcloud/all-in-one#architecture-overview) is a packaging blueprint worth studying: a control plane, a core stack, optional services, and community add-ons behind one domain. AI Biz studies that integrated-suite shape. The distinctive bet is to make that suite AI-native. See the codice note in [target architecture](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/target-architecture.md).

Whatever stays in [Regia](https://github.com/Data-Biz-AI-Consultancy/Regia) is private/proprietary to Data Biz. Operator JSON, personas, brand prompts, CRM lead prompts, and almost all non-markdown stay in Regia. Reusable public product documentation lives here as markdown. The repository is public. A LICENSE is still required ([OD-3](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md)). The public CGE product surface lives under [Marketing](src/marketing/cge/README.md). Private CGE runtime stays in Regia.

Examples: [`src/email/gmail`](src/email/gmail/README.md), [`src/digest/InShort`](src/digest/InShort/README.md).

## Product docs

Canonical product copy lives on the docs site:

- [Intro](https://data-biz-ai-consultancy.github.io/ai-biz/docs/intro)
- [Who it is for](https://data-biz-ai-consultancy.github.io/ai-biz/docs/icp)
- [Why AI Biz](https://data-biz-ai-consultancy.github.io/ai-biz/docs/usp)
- [PRD](https://data-biz-ai-consultancy.github.io/ai-biz/docs/prd)
- [Roadmap](https://data-biz-ai-consultancy.github.io/ai-biz/docs/roadmap)

Local docs build: [`website/README.md`](website/README.md).

## Status

The repository holds markdown product documentation, the public docs site, and placeholders. The public CGE product surface lives under [`src/marketing/cge/`](src/marketing/cge/README.md). HTTP/OpenAPI and MCP implementation has not started.

A LICENSE is still required. The default OSS license is [OD-3](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md).

## Layout

```text
src/
  email/          # Email abstraction; gmail and proton sit behind it
  calendar/
  digest/         # Digest abstraction; InShort sits behind it
  crm/            # CDB adapter
  data/
  marketing/      # Public CGE product surface; HTTP/MCP surfaces have not started
  tasks/
  docs/
  messages/
  finance/
  hr/
website/          # Docusaurus docs site
```

Start at [`src/README.md`](src/README.md).

## Decisions

- [ADR 0008](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0008-ai-biz-workspace-product.md): AI Biz is an AI-first workspace product
- [ADR 0011](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0011-cge-to-ai-biz-marketing.md): public CGE product surface is AI Biz Marketing; private runtime stays in Regia
- [RFC 0002](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0002-ai-biz-workspace.md): proposal and component map
- [CI/CD contract](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/ci-cd-contract.md): products publish GHCR images and leave host deploy to Regia or Den

Digest is a placeholder in this repository. Codice still lists the accepted v1 map as Mail, Calendar, CRM, Marketing, and data. Record Digest in codice before treating it as a locked architecture decision.

## Deploy

The personal instance is deployed by Regia onto Hetzner from a pinned `:vX.Y.Z` image. This product repository publishes images. It does not deploy itself. GitHub Pages hosts the docs site. That docs deploy is separate from the product image contract.
