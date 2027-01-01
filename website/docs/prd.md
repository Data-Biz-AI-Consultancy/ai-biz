---
sidebar_position: 4
title: PRD
---

# AI Biz Product Requirements Document

**Version:** 0.2  
**Status:** Product docs locked to the grouped workspace map. Runtime implementation has not started.  
**Last updated:** 2027-01-01

Org architecture: [codice](https://github.com/Data-Biz-AI-Consultancy/codice). Product decision: [ADR 0008](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0008-ai-biz-workspace-product.md). Structure: [ADR 0012](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0012-ai-biz-product-structure.md). USP: [ADR 0013](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0013-ai-biz-aggregator-usp.md). Cloud Drive: [ADR 0014](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0014-opencloud-cloud-drive.md). Diagrams and boards: [ADR 0015](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0015-openpencil-diagram-boards.md). Proposal: [RFC 0002](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0002-ai-biz-workspace.md), [RFC 0003](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0003-ai-biz-product-structure.md), [RFC 0004](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0004-ai-biz-aggregator-usp.md), [RFC 0005](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0005-opencloud-cloud-drive.md), [RFC 0007](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0007-ai-biz-tasks-linear-plane.md), and [RFC 0008](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0008-openpencil-diagram-boards.md). CGE split: [ADR 0011](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0011-cge-to-ai-biz-marketing.md).

Canonical ICP and USP: [who it is for](./icp.md), [why AI Biz](./usp.md). Delivery order: [roadmap](./roadmap.md). Structure: [architecture](./architecture.md).

## 1. Product overview and vision

### What is AI Biz?

**AI Biz** is an AI-native workspace Product for Data Biz. Class: Product. Repo: [Data-Biz-AI-Consultancy/ai-biz](https://github.com/Data-Biz-AI-Consultancy/ai-biz).

The product is the AI-native aggregator for the business day. A human operator first. Agents help. The operator-facing map is Comms, Tasks & Project Management, Marketing, CRM, and Data & Analytics. Callers talk to domain abstractions. Adapters implement those abstractions against one provider or satellite product. See [ADR 0013](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0013-ai-biz-aggregator-usp.md).

AI Biz is a greenfield build inspired by [Macro](https://macro.com/). It does not fork Macro. [Nextcloud All-in-One](https://github.com/nextcloud/all-in-one#architecture-overview) is a packaging study. Locked Data Biz split stays: products publish images, the personal instance deploys pinned releases, satellites stay in their own repos. The Cloud Drive is [OpenCloud](https://github.com/opencloud-eu/opencloud). Document and office editor solutions stay later. See [ADR 0014](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0014-opencloud-cloud-drive.md). Diagrams and boards are [OpenPencil](https://github.com/open-pencil/open-pencil). See [ADR 0015](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0015-openpencil-diagram-boards.md).

### Vision

Give a human operator one AI-native aggregator for every business function, with agents that can act across Comms, Tasks & Project Management, Marketing, CRM, and Data & Analytics through stable abstractions.

### Design principles

1. **Humans first.** The operator is the ICP. Agents are secondary users.
2. **Abstractions first.** Callers talk to the domain. Named tools are adapters. Groups are the operator-facing map.
3. **Open standards first.** Prefer IMAP, SMTP, CalDAV, iCalendar, OpenAPI, and MCP. Treat vendor APIs as adapters.
4. **Surfaces.** Every block exposes HTTP/OpenAPI and MCP. Comms requires an operator UI. Other groups stay headless-first, with a UI optional.
5. **Satellites stay satellites.** CDB, DAPP, and InShort keep their own repos. MeetingMinds stays a meeting extension, not a workspace product.
6. **Operator files stay private.** Personas, brand prompts, workflow JSON, and almost all non-markdown stay private.
7. **Publish, do not self-deploy.** The product repo publishes. The personal instance runs from a pinned `:vX.Y.Z` image.

## 2. Users and personas

### Persona 1: Data Biz operator *(primary ICP)*

**Who:** The human who runs the personal AI Biz instance on Hetzner.  
**Pain:** Mail, DMs, calendar, CRM, publishing, newsletters, project work, and data live in separate tools. Agents cannot finish a cross-tool job.  
**Goal:** Run the day from one aggregator and let agents help without vendor lock-in.  
**Needs:** Unified Comms, CRM kept current from conversations, docs and tasks behind abstractions, marketing through CGE, newsletters through InShort, data and analytics through DAPP, MCP and HTTP for agents.

### Persona 2: Other human self-hosters *(later ICP)*

**Who:** A founder, operator, or small team that hosts the same product.  
**Pain:** Hosted suites keep context in a vendor account.  
**Goal:** Run the workspace on hardware they control, with their own adapters.  
**Needs:** The same abstractions, documented adapters, pinned images, and a path that does not require Data Biz operator files.

### Persona 3: AI agents *(secondary users)*

**Who:** Hermes, coding agents, and n8n.  
**Pain:** Each vendor API is a different product model.  
**Goal:** Act for the human across workspace blocks.  
**Needs:** HTTP/OpenAPI and MCP on every block, talking to the abstraction.

## 3. Product structure

The operator-facing map is:

| Group | Blocks | Notes |
| --- | --- | --- |
| Comms | Mail client, Calendar client, Messages client | Calendar client covers scheduled meetings as events. Messages client joins Comms |
| Tasks & Project Management | Docs, Tasks | Notion-like Docs and Linear/JIRA-like Tasks |
| Marketing | Newsletters, Content | InShort reads market news. CGE is the simple Content layer. Buffer sits behind CGE |
| CRM | CDB | CDB centralizes client info. Comms-to-Leads stays open |
| Data & Analytics | DAPP | Own category |

Delivery order: NEXT is Newsletters through InShort. Mail client, Calendar client, CRM, Data, Marketing Content, and the other remaining blocks wait in LATER.

## 4. v1 requirements

These blocks stay on the architecture map. On the roadmap they wait in LATER. Implementation has not started. Newsletters requirements sit in section 8.

### 4.1 Comms: Mail client

**As an operator, I want a provider-agnostic inbox so mail stays one product model across Gmail, Proton, and other IMAP providers.**

- Unified inbox through the Mail client abstraction
- Default adapter: IMAP/SMTP
- First personal adapters: Gmail over IMAP/SMTP, with the Gmail API only where IMAP cannot cover a needed operation; Proton Mail Bridge IMAP/SMTP
- HTTP/OpenAPI and MCP talk to Mail client
- Proton Bridge placement on Hetzner stays [OD-10](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md)
- Operator UI is required. UI study: [OpenWren](https://github.com/VinceGHER/openwren)
- AI-native Mail client features study [Godwit](https://github.com/godwit-email/godwit)

See [Mail client](./abstractions/email.md).

### 4.2 Comms: Calendar client

**As an operator, I want a provider-agnostic calendar client so events stay one product model.**

- Calendar client abstraction over CalDAV and iCalendar
- Calendar client covers scheduled meetings as calendar events
- First adapter: Google Calendar via CalDAV, with the Google Calendar API only where CalDAV cannot cover booking or free-busy
- HTTP/OpenAPI and MCP talk to Calendar client
- Calendar-client inspiration: [DayOtter](https://github.com/Dayotter/dayotter)
- Operator UI is required

See [Calendar client](./abstractions/calendar.md).

### 4.3 CRM

**As an operator, I want people, companies, and activities in one CRM model so client info stays centralized.**

- CRM abstraction
- First adapter: [CDB](https://github.com/Data-Biz-AI-Consultancy/cdb) over OpenAPI
- Mail client can write contacts, companies, and activities into CRM
- Whether Comms writes Leads stays [OD-12](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md)
- CDB stays a satellite product. CDB Hub stays private SaaS
- HTTP/OpenAPI and MCP talk to CRM

See [CRM](./abstractions/crm.md).

### 4.4 Data & Analytics

**As an operator, I want AI, data, and analytics through one data abstraction so agents can use DAPP without treating DAPP as the workspace model.**

- Data & Analytics stays its own category
- Data abstraction talks to DAPP HTTP (`/run/*`, `/lake`, `/memory/*`)
- DAPP MCP stays retired. AI Biz supplies the MCP facade over DAPP HTTP
- DAPP stays a satellite product. Hosted DAPP placement stays [OD-4](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md)
- Keep codice architecture ontology distinct from planned DAPP data-plane ontology
- HTTP/OpenAPI and MCP talk to Data

See [Data](./abstractions/data.md).

### 4.5 Marketing: Content

**As an operator, I want content and channel publishing through Marketing so Buffer is a channel adapter behind CGE, not the product model.**

- Content abstraction owns the public CGE product surface
- CGE is the simple middle layer
- Buffer is the first channel adapter behind CGE
- Private CGE runtime stays private until AI Biz exposes CGE over HTTP or MCP
- HTTP/OpenAPI and MCP talk to Marketing Content

See [Marketing](./abstractions/marketing.md).

## 5. Surfaces

Every block requires:

- HTTP/OpenAPI
- MCP

Comms requires an operator UI for Mail client, Calendar client, and Messages client. Other groups stay headless-first, with a UI optional. The human operator is the product user. Agents are secondary consumers of the same surfaces. Those surfaces talk to the abstraction. Mail client UI studies OpenWren. Mail client AI-native features study Godwit. Calendar client studies DayOtter.

Hermes, coding agents, and n8n attach over HTTP/OpenAPI and MCP. The product ICP remains the human operator.

## 6. Adapter rules

```text
src/<group>/<abstraction>/
  README.md
  <adapter>/
    README.md
```

- Groups are the operator-facing folders under `src/`
- Abstractions live inside those groups
- Named tools, vendors, and satellite products live in nested adapter folders
- Callers talk to the abstraction
- First adapters serve the personal instance
- Do not store production mailbox, calendar, or host secrets in this repository

## 7. Boundaries

- CDB, InShort, and DAPP stay in their own repos
- MeetingMinds stays in its own repo. It is at most a Google Meet extension for speech-to-text and text summary
- Public CGE product surface lives in AI Biz Marketing Content. Private CGE runtime stays private
- Mail client and Calendar client stay provider-agnostic
- The personal instance is deployed onto Hetzner from a pinned `:vX.Y.Z` image
- This repository publishes images. It does not deploy itself
- Reusable public product documentation lives here. Operator JSON, personas, and brand prompts stay private

## 8. NEXT and LATER blocks

Same abstraction pattern.

### 8.1 Marketing: Newsletters

**As an operator, I want market newsletters and reading through one Newsletters model so InShort stays an adapter.**

- Newsletters abstraction under Marketing
- First adapter: [InShort](https://github.com/Data-Biz-AI-Consultancy/InShort)
- InShort stays a satellite product
- HTTP/OpenAPI and MCP talk to Newsletters
- [Horizon](https://github.com/Thysrael/Horizon) is an InShort reference. Later borrowing stays [OD-17](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md)

See [Newsletters](./abstractions/newsletters.md).

**LATER.** Implementation waits until the owner asks.

- **Mail client, Calendar client, CRM, Data & Analytics, Marketing Content**
- **Docs:** Notion-like, under Tasks & Project Management. Reference: [Baalda](https://github.com/naveedharri/baalda). Further references: [AppFlowy](https://github.com/AppFlowy-IO/AppFlowy) and [AFFiNE](https://github.com/toeverything/AFFiNE). Notion, Confluence, and similar tools sit behind the Docs abstraction when adapters land. The Cloud Drive is OpenCloud. Document and office editor solutions stay later. See [ADR 0014](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0014-opencloud-cloud-drive.md). Diagrams and boards are OpenPencil. See [ADR 0015](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0015-openpencil-diagram-boards.md)
- **Tasks:** Linear/JIRA-like, under Tasks & Project Management. Inspiration: [Plane](https://github.com/makeplane/plane) and [Glideship](https://github.com/mickyarun/glideship). Linear API ticket pull is the proposed first adapter. JIRA and similar tools stay later adapter candidates. Later borrowing of Plane code or UI stays [OD-18](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md). See [RFC 0007](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0007-ai-biz-tasks-linear-plane.md)
- **Messages client:** DMs and channels under Comms. Adapter inventory stays later, including WhatsApp, Telegram, Slack, and similar networks. Operator UI is required
- **Finance:** NoCFO REST API and MCP as the first adapter. Field mapping is later work
- **HR:** still TBD

## 9. Non-goals

- Forking Macro
- Absorbing CDB, DAPP, InShort, or private CGE runtime into AI Biz
- Treating MeetingMinds as a Meetings product
- Binding product identity to Gmail, Proton, Google Calendar, or Buffer
- Hosting production secrets in this repository
- Deploying the personal instance from this repository
- Closing [OD-3](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) in this docs pass
- Treating Docs, Tasks, or Messages client as NEXT runtime

## 10. Success criteria

This docs pass succeeds when:

- The grouped map is published on the docs site
- Codice records the map in ADR 0012 and the aggregator USP in ADR 0013
- Planned runtime work stays labeled planned

The later product succeeds when:

- Newsletters through InShort expose HTTP/OpenAPI and MCP
- Later Mail client, Calendar client, Messages client, CRM, Data, and Marketing Content expose the same surfaces
- Comms exposes an operator UI
- First adapters work for the personal instance
- AI Biz publishes staging and production images
- The personal instance can pin and deploy a release
- A LICENSE is added when OD-3 closes

## 11. Open decisions

Still open in codice:

- **OD-3:** default OSS license. The repository is already public and still needs a LICENSE
- **OD-4:** hosted DAPP placement
- **OD-10:** Proton Mail Bridge placement for the Hetzner instance
- **OD-12:** whether Comms writes CRM Leads
- **OD-17:** later InShort use of Horizon. Horizon is a reference
- **OD-18:** later AI Biz Tasks use of Plane. Linear API ticket pull is the proposed first adapter. Plane stays a reference

Later product work: adapter inventory beyond the first personal adapters, Messages client network inventory, NoCFO field mapping, HR design, and later CGE channel adapters. Closed [OD-13](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md): Messages client joins Comms.

## Next

- [Roadmap](./roadmap.md)
- [Architecture](./architecture.md)
- [Who it is for](./icp.md)
