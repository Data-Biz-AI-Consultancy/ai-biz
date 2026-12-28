---
sidebar_position: 4
title: PRD
---

# AI Biz Product Requirements Document

**Version:** 0.1  
**Status:** Product docs locked to current architecture. Runtime implementation has not started.  
**Last updated:** 2026-12-28

Org architecture: [codice](https://github.com/Data-Biz-AI-Consultancy/codice). Product decision: [ADR 0008](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0008-ai-biz-workspace-product.md). Proposal: [RFC 0002](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0002-ai-biz-workspace.md). CGE split: [ADR 0011](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0011-cge-to-ai-biz-marketing.md).

Canonical ICP and USP: [who it is for](./icp.md), [why AI Biz](./usp.md). Delivery order: [roadmap](./roadmap.md).

## 1. Product overview and vision

### What is AI Biz?

**AI Biz** is an AI-native workspace Product for Data Biz. Class: Product. Repo: [Data-Biz-AI-Consultancy/ai-biz](https://github.com/Data-Biz-AI-Consultancy/ai-biz).

The product gives a human operator one workspace for mail, calendar, CRM, marketing, and data. AI agents help that operator. Callers talk to domain abstractions. Adapters implement those abstractions against one provider or satellite product.

AI Biz is a greenfield build inspired by [Macro](https://macro.com/). It does not fork Macro. [Nextcloud All-in-One](https://github.com/nextcloud/all-in-one#architecture-overview) is a packaging study. Locked Data Biz split stays: products publish images, Regia deploys pinned releases, satellites stay in their own repos.

### Vision

Give a human operator one AI-native workspace for the business day, with agents that can act across mail, calendar, CRM, marketing, and data through stable abstractions.

### Design principles

1. **Humans first.** The operator is the ICP. Agents are secondary users.
2. **Abstractions first.** Callers talk to the domain. Named tools are adapters.
3. **Open standards first.** Prefer IMAP, SMTP, CalDAV, iCalendar, OpenAPI, and MCP. Treat vendor APIs as adapters.
4. **Headless-first.** Every block exposes HTTP/OpenAPI and MCP. A UI is optional.
5. **Satellites stay satellites.** CDB, DAPP, and InShort keep their own repos.
6. **Operator files stay in Regia.** Personas, brand prompts, workflow JSON, and almost all non-markdown stay private.
7. **Publish, do not self-deploy.** The product repo publishes. Regia hosts the personal instance from a pinned `:vX.Y.Z` image.

## 2. Users and personas

### Persona 1: Data Biz operator *(primary ICP)*

**Who:** The human who runs the personal AI Biz instance on Hetzner.  
**Pain:** Mail, calendar, CRM, publishing, and data live in separate tools. Agents cannot finish a cross-tool job.  
**Goal:** Run the day from one workspace and let agents help without vendor lock-in.  
**Needs:** Unified mail and calendar, CRM kept current from conversations, marketing publish through CGE, data through DAPP, MCP and HTTP for agents.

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

## 3. v1 requirements

Runtime for every v1 block is planned. Implementation has not started.

### 3.1 Mail

**As an operator, I want a provider-agnostic inbox so mail stays one product model across Gmail, Proton, and other IMAP providers.**

- Unified inbox through the Mail abstraction
- Default adapter: IMAP/SMTP
- First personal adapters: Gmail over IMAP/SMTP, with the Gmail API only where IMAP cannot cover a needed operation; Proton Mail Bridge IMAP/SMTP
- HTTP/OpenAPI and MCP talk to Mail
- Proton Bridge placement on Hetzner stays [OD-10](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md)

See [Mail](./abstractions/email.md).

### 3.2 Calendar

**As an operator, I want a provider-agnostic calendar so events stay one product model.**

- Calendar abstraction over CalDAV and iCalendar
- First adapter: Google Calendar via CalDAV, with the Google Calendar API only where CalDAV cannot cover booking or free-busy
- HTTP/OpenAPI and MCP talk to Calendar

See [Calendar](./abstractions/calendar.md).

### 3.3 CRM

**As an operator, I want people, companies, and activities in one CRM model so mail and conversations can keep records current.**

- CRM abstraction
- First adapter: [CDB](https://github.com/Data-Biz-AI-Consultancy/cdb) over OpenAPI
- Mail can write contacts, companies, and activities into CRM
- CDB stays a satellite product. CDB Hub stays private SaaS
- HTTP/OpenAPI and MCP talk to CRM

See [CRM](./abstractions/crm.md).

### 3.4 Data

**As an operator, I want AI, data, and analytics through one data abstraction so agents can use DAPP without treating DAPP as the workspace model.**

- Data abstraction talks to DAPP HTTP (`/run/*`, `/lake`, `/memory/*`)
- DAPP MCP stays retired. AI Biz supplies the MCP facade over DAPP HTTP
- DAPP stays on Den. Hosted DAPP placement stays [OD-4](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md)
- Keep codice architecture ontology distinct from planned DAPP data-plane ontology
- HTTP/OpenAPI and MCP talk to Data

See [Data](./abstractions/data.md).

### 3.5 Marketing

**As an operator, I want content and channel publishing through Marketing so Buffer is a channel adapter behind CGE, not the product model.**

- Marketing abstraction owns the public CGE product surface
- Buffer is the first channel adapter behind CGE
- Private CGE runtime stays in Regia until AI Biz exposes CGE over HTTP or MCP
- HTTP/OpenAPI and MCP talk to Marketing

See [Marketing](./abstractions/marketing.md).

## 4. Surfaces

Every block requires:

- HTTP/OpenAPI
- MCP

A UI is optional. The human operator is the product user. Agents are secondary consumers of the same surfaces. Those surfaces talk to the abstraction.

Primary consumers of the architecture surfaces, as recorded in codice:

1. Hermes agents on La Passione
2. Regia APIs / n8n
3. Den-hosted local APIs

That consumer order describes how software attaches. The product ICP remains the human operator.

## 5. Adapter rules

```text
src/<abstraction>/
  README.md
  <adapter>/
    README.md
```

- Abstractions are the highest-level folders under `src/`
- Named tools, vendors, and satellite products live in nested adapter folders
- Callers talk to the abstraction
- First adapters serve the personal instance
- Do not store production mailbox, calendar, or host secrets in this repository

## 6. Boundaries

- CDB and InShort stay in their own repos
- Public CGE product surface lives in AI Biz Marketing. Private CGE runtime stays in Regia
- Mail and Calendar stay provider-agnostic
- The personal instance is deployed by Regia onto Hetzner from a pinned `:vX.Y.Z` image
- This repository publishes images. It does not deploy itself
- Reusable public product documentation lives here. Operator JSON, personas, and brand prompts stay in Regia

## 7. Later blocks

Same abstraction pattern. Implementation waits until the owner asks.

- **Tasks:** Linear-like project management
- **Docs:** Notion-like documentation
- **Messages:** parked. Slack-like is the product shape
- **Finance:** NoCFO REST API and MCP as the first adapter. Field mapping is later work
- **HR:** still TBD

**Digest** is a source-tree placeholder with InShort as the first adapter. Codice still lists the accepted v1 map without Digest. Keep Digest unlocked until codice records it.

## 8. Non-goals

- Forking Macro
- Absorbing CDB, DAPP, InShort, or CGE runtime into AI Biz or Regia
- Binding product identity to Gmail, Proton, Google Calendar, or Buffer
- Hosting production secrets in this repository
- Deploying the personal instance from this repository
- Closing [OD-3](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) in this docs pass
- Treating Digest as locked v1

## 9. Success criteria

This docs pass succeeds when:

- The PRD, ICP, USP, and roadmap are published on the docs site
- GitHub Pages serves the Docusaurus build at [https://data-biz-ai-consultancy.github.io/ai-biz/](https://data-biz-ai-consultancy.github.io/ai-biz/)
- Planned runtime work stays labeled planned

The later product succeeds when:

- v1 blocks expose HTTP/OpenAPI and MCP
- First adapters work for the personal instance
- AI Biz publishes staging and production images
- Regia can pin and deploy a release
- A LICENSE is added when OD-3 closes

## 10. Open decisions

Still open in codice:

- **OD-3:** default OSS license. The repository is already public and still needs a LICENSE
- **OD-4:** hosted DAPP placement
- **OD-10:** Proton Mail Bridge placement for the Hetzner instance

Later product work: adapter inventory beyond the first personal adapters, NoCFO field mapping, HR design, later CGE channel adapters, and whether Digest joins the locked map.

## Next

- [Roadmap](./roadmap.md)
- [Architecture](./architecture.md)
- [Who it is for](./icp.md)
