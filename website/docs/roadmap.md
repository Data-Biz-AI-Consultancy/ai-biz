---
sidebar_position: 5
title: Roadmap
---

# Roadmap

AI Biz is the AI-native aggregator for the business day. A human operator first. Agents help.

What you can use today is shipped. Planned work is labeled NOW, NEXT, or LATER. Planned items are not live. Runtime implementation has not started.

## Shipped today

- Product repository [ai-biz](https://github.com/Data-Biz-AI-Consultancy/ai-biz), class Product
- Locked architecture: [ADR 0008](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0008-ai-biz-workspace-product.md), [ADR 0009](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0009-ai-biz-github-slug.md), [ADR 0011](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0011-cge-to-ai-biz-marketing.md), [RFC 0002](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0002-ai-biz-workspace.md). This structure pass records [ADR 0012](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0012-ai-biz-product-structure.md) and [RFC 0003](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0003-ai-biz-product-structure.md). The aggregator USP is [ADR 0013](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0013-ai-biz-aggregator-usp.md) and [RFC 0004](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0004-ai-biz-aggregator-usp.md). The Cloud Drive is [ADR 0014](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0014-opencloud-cloud-drive.md) and [RFC 0005](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0005-opencloud-cloud-drive.md). Diagrams and boards are [ADR 0015](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0015-openpencil-diagram-boards.md) and [RFC 0008](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0008-openpencil-diagram-boards.md)
- Source-tree markdown for Comms, Tasks & Project Management, Marketing, CRM, Data & Analytics, and first adapters
- Public CGE product documentation under Marketing Content
- Nextcloud All-in-One recorded as a packaging study
- OpenCloud recorded as the Cloud Drive. Document and office editor solutions stay later
- OpenPencil recorded as the diagram and whiteboard tool. Hetzner deploy stays later
- This public docs site: [PRD](./prd.md), ICP, USP, and this roadmap, published at [https://data-biz-ai-consultancy.github.io/ai-biz/](https://data-biz-ai-consultancy.github.io/ai-biz/)

## NOW

No planned item is in active implementation. The current product is the shipped docs site and source-tree markdown. Runtime implementation has not started.

## NEXT

These are the next planned ships. They are not live.

- **Newsletters** through [InShort](https://github.com/Data-Biz-AI-Consultancy/InShort), under Marketing. HTTP/OpenAPI and MCP talk to Newsletters. InShort stays a satellite product. [Horizon](https://github.com/Thysrael/Horizon) is an InShort reference. Later borrowing stays open.

## LATER

These stay planned. They are not live.

- **CI/CD scaffold** to the [CI/CD contract](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/ci-cd-contract.md): `ci.yml`, `release.yml`, compose/runtime files, env/secret contract, `/healthz`
- **Mail client** HTTP/OpenAPI, MCP, and operator UI, with IMAP/SMTP, Gmail, and Proton Bridge adapters
- **Calendar client** HTTP/OpenAPI, MCP, and operator UI, with CalDAV and Google Calendar adapters. Inspiration: DayOtter
- **Messages client** HTTP/OpenAPI, MCP, and operator UI, under Comms. Adapter inventory stays later
- **CRM** HTTP/OpenAPI and MCP, with the CDB adapter
- **Data & Analytics** HTTP/OpenAPI and MCP facade over DAPP HTTP
- **Marketing Content** HTTP/OpenAPI and MCP over the public CGE product surface, Buffer first
- **Docs**, Notion-like, under Tasks & Project Management. Reference: Baalda, with AppFlowy and AFFiNE
- **Document and office editor solution**. Cloud Drive is OpenCloud. See [OD-16](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md)
- **OpenCloud host and deploy** when [OD-15](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) chooses placement
- **OpenPencil Hetzner deploy** when [OD-19](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) chooses hostname, reverse proxy, image pin, and backup
- **Tasks**, Linear/JIRA-like, under Tasks & Project Management. Linear API ticket pull is the proposed first adapter. Inspiration: Plane and Glideship. Later Plane borrowing stays [OD-18](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md)
- **Finance**, NoCFO first
- **HR**, still TBD
- **LICENSE** when [OD-3](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) chooses the license
- **Personal deploy** from a pinned `:vX.Y.Z` image, after a production release exists
- Remaining open decisions: [OD-4](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) DAPP placement, [OD-10](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) Proton Bridge placement, [OD-12](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) Comms-to-Leads, [OD-15](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) OpenCloud host and deploy, [OD-16](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) document and office editor solution, [OD-17](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) later InShort use of Horizon, [OD-18](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) later Tasks use of Plane, [OD-19](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) OpenPencil Hetzner deploy
- Adapter inventory beyond the first personal adapters
- Optional human UI on groups outside Comms. Mail client studies OpenWren for the Comms UI and Godwit for AI-native mail

See [intro](./intro.md), [who it is for](./icp.md), [why AI Biz](./usp.md), [PRD](./prd.md), and [changelog](./changelog.md).
