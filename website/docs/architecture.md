---
sidebar_position: 7
title: Architecture
---

# Architecture

AI Biz is a Product. Org architecture lives in [codice](https://github.com/Data-Biz-AI-Consultancy/codice). The grouped map is [ADR 0012](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0012-ai-biz-product-structure.md). The aggregator USP is [ADR 0013](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0013-ai-biz-aggregator-usp.md). The Cloud Drive is [ADR 0014](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0014-opencloud-cloud-drive.md).

## Thesis

AI Biz is the AI-native aggregator for all business functions. Abstractions are the highest-level product concepts. Each abstraction owns one domain. Adapters sit behind that abstraction. The product surface, MCP, and HTTP/OpenAPI talk to the abstraction.

Groups are the operator-facing map: Comms, Tasks & Project Management, Marketing, CRM, and Data & Analytics.

The human operator is the ICP. Agents attach to the same surfaces.

## Runtime

The human operator uses HTTP/OpenAPI and the Comms UI. Other groups may add a UI later. Hermes and other agents attach over MCP or HTTP. NEXT runtime talks to Newsletters. Mail client, Calendar client, Messages client, CRM, Marketing Content, and Data wait in LATER. CRM talks to CDB. Marketing Content talks to CGE, then Buffer. Data talks to DAPP.

The personal instance runs from a pinned AI Biz release. CDB, DAPP, and InShort stay in their own product repos. Private CGE runtime stays private until Marketing Content exposes HTTP or MCP. MeetingMinds stays a satellite and, at most, a Google Meet extension.

## Product map

| Group | Blocks | Status |
| --- | --- | --- |
| Comms | [Mail client](./abstractions/email.md), [Calendar client](./abstractions/calendar.md), [Messages client](./abstractions/messages.md) | LATER. Calendar client covers scheduled meetings. Comms requires an operator UI |
| Tasks & Project Management | [Docs](./abstractions/docs.md), [Tasks](./abstractions/tasks.md) | LATER. Notion-like Docs and Linear/JIRA-like Tasks |
| Marketing | [Newsletters](./abstractions/newsletters.md), [Content](./abstractions/marketing.md) | Newsletters are NEXT, InShort first. Content waits in LATER |
| CRM | [CRM](./abstractions/crm.md) | LATER. CDB centralizes client info |
| Data & Analytics | [Data](./abstractions/data.md) | LATER. DAPP. Own category |

## v1 abstraction map

These blocks stay on the architecture map. Delivery order puts them in LATER.

| Block | Abstraction | First adapters |
| --- | --- | --- |
| [Mail client](./abstractions/email.md) | Provider-agnostic email | IMAP/SMTP, Gmail, Proton Bridge |
| [Calendar client](./abstractions/calendar.md) | Provider-agnostic calendar | CalDAV / iCalendar, Google Calendar |
| [CRM](./abstractions/crm.md) | People, companies, activities | CDB |
| [Data](./abstractions/data.md) | AI, data, analytics | DAPP HTTP |
| [Marketing](./abstractions/marketing.md) | Content and channel publishing | CGE, then Buffer |

## Delivery order

NEXT is [Newsletters](./abstractions/newsletters.md) through InShort. Mail client, Calendar client, CRM, Data, Marketing Content, [Docs](./abstractions/docs.md), [Tasks](./abstractions/tasks.md), [Messages client](./abstractions/messages.md), [Finance](./abstractions/finance.md), and [HR](./abstractions/hr.md) wait in LATER.

## Newsletters study

[Horizon](https://github.com/Thysrael/Horizon) is an InShort reference. InShort stays the first Newsletters adapter and a satellite product. Later borrowing of Horizon patterns stays open in [OD-17](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md). Callers still talk to the Newsletters abstraction. See [Newsletters](./abstractions/newsletters.md).

## Mail client studies

[OpenWren](https://github.com/VinceGHER/openwren) is the Mail client UI study. [Godwit](https://github.com/godwit-email/godwit) is the Mail client AI-native study. Callers still talk to the Mail client abstraction. Comms requires an operator UI. See [Mail client](./abstractions/email.md).

## Messages client

[Messages client](./abstractions/messages.md) joins Comms. WhatsApp, Telegram, Slack, and similar networks stay adapters. Adapter inventory stays later.

## Calendar client inspiration

[DayOtter](https://github.com/Dayotter/dayotter) is the Calendar client inspiration. Callers still talk to the Calendar client abstraction. See [Calendar client](./abstractions/calendar.md).

## Tasks inspiration

[Plane](https://github.com/makeplane/plane) and [Glideship](https://github.com/mickyarun/glideship) inspire Tasks & Project Management. Linear API ticket pull is the proposed first Tasks adapter. JIRA and similar tools stay later adapter candidates. Later borrowing of Plane code or UI stays open in [OD-18](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md). See [RFC 0007](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0007-ai-biz-tasks-linear-plane.md). Callers still talk to the Tasks abstraction. See [Tasks](./abstractions/tasks.md).

## Docs references

[Baalda](https://github.com/naveedharri/baalda) is the Docs Notion-alternative reference. [AppFlowy](https://github.com/AppFlowy-IO/AppFlowy) and [AFFiNE](https://github.com/toeverything/AFFiNE) stay as further references. Notion, Confluence, and similar tools sit behind the Docs abstraction when adapters land. Callers still talk to the Docs abstraction. See [Docs](./abstractions/docs.md). Document and office editor solutions stay later.

## Packaging study

[Nextcloud All-in-One](https://github.com/nextcloud/all-in-one#architecture-overview) treats a workplace suite as one installable system: control plane, core stack, optional services, community add-ons, one public domain. AI Biz studies that shape. Macro stays the workspace-map inspiration. The locked deploy model stays unchanged.

## Cloud Drive

[OpenCloud](https://github.com/opencloud-eu/opencloud) is the Cloud Drive. Files stay files. Document and office editor solutions stay later. Host and deploy ownership stay [OD-15](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md). The editor choice stays [OD-16](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md). See [ADR 0014](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0014-opencloud-cloud-drive.md). The AI Biz product map is unchanged. Docs stay LATER. This note does not deploy OpenCloud.

## Diagrams and boards

[OpenPencil](https://github.com/open-pencil/open-pencil) is the diagram and whiteboard tool. The working use case is FigJam-style Boards: draw diagrams and show them to people. Document and office editor solutions stay later. See [OD-16](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md). Hetzner hostname, reverse proxy, image pin, and backup stay [OD-19](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md). See [ADR 0015](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0015-openpencil-diagram-boards.md). The AI Biz product map is unchanged. Docs stay LATER. This note does not deploy OpenPencil.

## Deploy

The product repository publishes images. It does not deploy itself. The personal instance is deployed from a pinned `:vX.Y.Z` image. Follow the [CI/CD contract](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/ci-cd-contract.md). Runtime scaffold waits in LATER on the [roadmap](./roadmap.md).

## Source tree

Reusable public product documentation lives in this repository as markdown. Operator files stay private. The GitHub repository is public. A LICENSE is still required; [OD-3](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) stays open.
