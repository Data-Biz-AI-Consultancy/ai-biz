---
sidebar_position: 7
title: Architecture
---

# Architecture

AI Biz is a Product. La Passione, Regia, and Den remain the three private nodes. Org architecture lives in [codice](https://github.com/Data-Biz-AI-Consultancy/codice).

## Thesis

Abstractions are the highest-level concepts. Each abstraction owns one domain. Adapters sit behind that abstraction. The product surface, MCP, and HTTP/OpenAPI talk to the abstraction.

The human operator is the ICP. Agents attach to the same surfaces.

## Runtime

The human operator uses the optional UI or HTTP/OpenAPI. Hermes and other agents attach over MCP or HTTP. Those surfaces talk to Mail, Calendar, CRM, Marketing, and Data. CRM talks to CDB. Marketing talks to CGE, then Buffer. Data talks to DAPP.

Regia deploys a pinned AI Biz release onto Hetzner. DAPP stays on Den. CDB stays in its own product repo. Private CGE runtime stays in Regia until Marketing exposes HTTP or MCP.

## v1 map

| Block | Abstraction | First adapters |
| --- | --- | --- |
| [Mail](./abstractions/email.md) | Provider-agnostic email | IMAP/SMTP, Gmail, Proton Bridge |
| [Calendar](./abstractions/calendar.md) | Provider-agnostic calendar | CalDAV / iCalendar, Google Calendar |
| [CRM](./abstractions/crm.md) | People, companies, activities | CDB |
| [Data](./abstractions/data.md) | AI, data, analytics | DAPP HTTP |
| [Marketing](./abstractions/marketing.md) | Content and channel publishing | CGE, then Buffer |

## Later map

[Tasks](./abstractions/tasks.md), [Docs](./abstractions/docs.md), [Messages](./abstractions/messages.md), [Finance](./abstractions/finance.md), and [HR](./abstractions/hr.md). [Digest](./abstractions/digest.md) stays an unlocked placeholder.

## Packaging study

[Nextcloud All-in-One](https://github.com/nextcloud/all-in-one#architecture-overview) treats a workplace suite as one installable system: control plane, core stack, optional services, community add-ons, one public domain. AI Biz studies that shape. Macro stays the workspace-map inspiration. The locked deploy model stays unchanged.

## Deploy

The product repository publishes images. It does not deploy itself. The personal instance is deployed by Regia from a pinned `:vX.Y.Z` image. Follow the [CI/CD contract](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/ci-cd-contract.md). Runtime scaffold is NEXT on the [roadmap](./roadmap.md).

## Source tree

Reusable public product documentation lives in this repository as markdown. Whatever stays in Regia is private and proprietary. The GitHub repository is public. A LICENSE is still required; [OD-3](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) stays open.
