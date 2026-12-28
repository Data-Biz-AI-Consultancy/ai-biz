---
sidebar_position: 5
title: Roadmap
---

# Roadmap

AI Biz is an AI-native workspace for a human operator. Agents help.

What you can use today is shipped. Planned work is labeled NOW, NEXT, or LATER. Planned items are not live. Runtime implementation has not started.

## Shipped today

- Product repository [ai-biz](https://github.com/Data-Biz-AI-Consultancy/ai-biz), class Product
- Locked architecture: [ADR 0008](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0008-ai-biz-workspace-product.md), [ADR 0009](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0009-ai-biz-github-slug.md), [ADR 0011](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0011-cge-to-ai-biz-marketing.md), [RFC 0002](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0002-ai-biz-workspace.md)
- Source-tree markdown for abstractions and first adapters
- Public CGE product documentation under Marketing
- Nextcloud All-in-One recorded as a packaging study
- This public docs site: [PRD](./prd.md), ICP, USP, and this roadmap

## NOW

These items are the current docs pass. They become shipped when the docs site is live on GitHub Pages.

- Product requirements, ICP, and USP for the human operator
- NOW / NEXT / LATER roadmap
- Docusaurus site published at [https://data-biz-ai-consultancy.github.io/ai-biz/](https://data-biz-ai-consultancy.github.io/ai-biz/)

## NEXT

These are the next planned ships. They are not live.

- **CI/CD scaffold** to the [CI/CD contract](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/ci-cd-contract.md): `ci.yml`, `release.yml`, compose/runtime files, env/secret contract, `/healthz`
- **v1 Mail** HTTP/OpenAPI and MCP, with IMAP/SMTP, Gmail, and Proton Bridge adapters
- **v1 Calendar** HTTP/OpenAPI and MCP, with CalDAV and Google Calendar adapters
- **v1 CRM** HTTP/OpenAPI and MCP, with the CDB adapter
- **v1 Data** HTTP/OpenAPI and MCP facade over DAPP HTTP
- **v1 Marketing** HTTP/OpenAPI and MCP over the public CGE product surface, Buffer first
- **LICENSE** when [OD-3](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) chooses the license
- **Personal deploy** by Regia from a pinned `:vX.Y.Z` image, after a production release exists

Do not start later blocks until the owner asks.

## LATER

These stay planned. They are not live.

- **Tasks**, Linear-like
- **Docs**, Notion-like
- **Messages**, parked
- **Finance**, NoCFO first
- **HR**, still TBD
- **Digest lock**, after codice records Digest on the architecture map. InShort stays the first adapter
- Remaining open decisions: [OD-4](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) DAPP placement, [OD-10](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) Proton Bridge placement
- Adapter inventory beyond the first personal adapters
- Optional human UI over the same HTTP/OpenAPI surfaces

See [intro](./intro.md), [who it is for](./icp.md), [why AI Biz](./usp.md), [PRD](./prd.md), and [changelog](./changelog.md).
