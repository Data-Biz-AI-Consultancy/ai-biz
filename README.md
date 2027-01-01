# AI Biz

AI-native aggregator for the business day. A human operator first. Agents help.

**Class:** Product  
**Repo:** [Data-Biz-AI-Consultancy/ai-biz](https://github.com/Data-Biz-AI-Consultancy/ai-biz)  
**Docs:** [https://data-biz-ai-consultancy.github.io/ai-biz/](https://data-biz-ai-consultancy.github.io/ai-biz/)  
**Architecture:** [codice](https://github.com/Data-Biz-AI-Consultancy/codice)

AI Biz is a greenfield workspace inspired by [Macro](https://macro.com/). Macro unifies email, calendar, messages, tasks, docs, CRM, and agents in one workspace. AI Biz keeps that unified-workspace shape, and adds a stricter rule: **abstractions are the highest-level concepts**. Each abstraction lives in its own folder. Adapters sit behind that abstraction. The product surface, MCP, and HTTP/OpenAPI talk to the abstraction.

The USP is the AI-native aggregator for all business functions. See [ADR 0013](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0013-ai-biz-aggregator-usp.md). The operator-facing map is **Comms**, **Tasks & Project Management**, **Marketing**, **CRM**, and **Data & Analytics**. See [ADR 0012](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0012-ai-biz-product-structure.md). Mail client studies [OpenWren](https://github.com/VinceGHER/openwren) for the UI and [Godwit](https://github.com/godwit-email/godwit) for AI-native mail. Calendar client takes [DayOtter](https://github.com/Dayotter/dayotter) as the calendar-client inspiration. Comms requires an operator UI. Tasks & Project Management takes inspiration from [Plane](https://github.com/makeplane/plane) and [Glideship](https://github.com/mickyarun/glideship). Linear API ticket pull is the proposed first Tasks adapter. Later borrowing of Plane code or UI stays open. Docs takes [Baalda](https://github.com/naveedharri/baalda) as the Notion-alternative reference, with [AppFlowy](https://github.com/AppFlowy-IO/AppFlowy) and [AFFiNE](https://github.com/toeverything/AFFiNE) as further references.

The human operator is the ICP. Hermes, coding agents, and n8n are secondary users that act for that operator.

[Nextcloud All-in-One](https://github.com/nextcloud/all-in-one#architecture-overview) is a packaging blueprint worth studying: a control plane, a core stack, optional services, and community add-ons behind one domain. AI Biz studies that integrated-suite shape. The distinctive bet is to make that suite AI-native. See the codice note in [target architecture](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/target-architecture.md).

The Cloud Drive is [OpenCloud](https://github.com/opencloud-eu/opencloud). Document and office editor solutions stay later. See [ADR 0014](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0014-opencloud-cloud-drive.md). Diagrams and boards are [OpenPencil](https://github.com/open-pencil/open-pencil). See [ADR 0015](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0015-openpencil-diagram-boards.md). The AI Biz map stays Comms, Tasks & Project Management, Marketing, CRM, and Data & Analytics. Docs stay LATER.

Operator JSON, personas, brand prompts, CRM lead prompts, and almost all non-markdown stay private. Reusable public product documentation lives here as markdown. The repository is public. A LICENSE is still required ([OD-3](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md)). The public CGE product surface lives under [Marketing Content](src/marketing/cge/README.md). Private CGE runtime stays private.

Examples: [`src/comms/email/gmail`](src/comms/email/gmail/README.md), [`src/marketing/newsletters/InShort`](src/marketing/newsletters/InShort/README.md), [`src/projects/tasks/linear`](src/projects/tasks/linear/README.md). Newsletters stay on InShort. [Horizon](https://github.com/Thysrael/Horizon) is an InShort reference. Linear API ticket pull is the proposed first Tasks adapter.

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
  comms/            # Mail client, Calendar client, Messages client
  projects/         # Docs and Tasks
  marketing/        # Newsletters (InShort) and Content (CGE)
  crm/              # CDB adapter
  data/             # Data & Analytics; DAPP
  finance/
  hr/
website/            # Docusaurus docs site
```

Start at [`src/README.md`](src/README.md).

## Decisions

- [ADR 0008](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0008-ai-biz-workspace-product.md): AI Biz is an AI-first workspace product
- [ADR 0011](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0011-cge-to-ai-biz-marketing.md): public CGE product surface is AI Biz Marketing; private runtime stays private
- [ADR 0012](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0012-ai-biz-product-structure.md): product structure is Comms, Tasks & Project Management, Marketing, CRM, and Data & Analytics
- [ADR 0013](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0013-ai-biz-aggregator-usp.md): aggregator USP; Messages client joins Comms
- [RFC 0002](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0002-ai-biz-workspace.md): proposal and component map
- [RFC 0003](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0003-ai-biz-product-structure.md): grouped workspace map
- [RFC 0004](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0004-ai-biz-aggregator-usp.md): aggregator USP
- [CI/CD contract](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/ci-cd-contract.md): products publish GHCR images and leave host deploy to the controller

NEXT is Newsletters through InShort. Mail client, Calendar client, CRM, Data, Marketing Content, Docs, Tasks, and Messages client wait in LATER.

## Deploy

The personal instance is deployed onto Hetzner from a pinned `:vX.Y.Z` image. This product repository publishes images. It does not deploy itself. GitHub Pages hosts the docs site. That docs deploy is separate from the product image contract.
