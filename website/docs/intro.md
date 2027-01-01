---
sidebar_position: 1
title: Intro
---

# AI Biz

AI Biz is the AI-native aggregator for the business day. A human operator first. Agents help.

The product keeps Comms, Tasks & Project Management, Marketing, CRM, and Data & Analytics in one place. Callers talk to domain abstractions. Named tools, vendors, and satellite products sit behind those abstractions as adapters.

## The problem

A working day is split across an inbox, a pile of IM apps, a calendar, a CRM, a publishing stack, docs, and project tools. Each tool keeps its own copy of the same people, threads, and work. A human operator loses the thread. An agent that only sees one vendor API cannot help across the day.

Hosted suites keep that context in someone else's account. Vendor APIs bind the workspace to one mailbox, one IM network, one calendar, or one CRM.

## The promise

Give the operator one aggregator. Comms, Tasks & Project Management, Marketing, CRM, and Data & Analytics stay distinct groups. Each block has one abstraction. Gmail, Proton, WhatsApp, Telegram, Slack, Google Calendar, Notion, Linear, InShort, CDB, CGE, and DAPP implement those abstractions when adapters land. HTTP/OpenAPI and MCP talk to the abstraction. Comms requires an operator UI. Other groups stay headless-first. Data & Analytics stays its own category.

Macro is the workspace-map inspiration: email, calendar, messages, tasks, docs, CRM, and agents with shared context. AI Biz does not fork Macro. Nextcloud All-in-One is the packaging study: a control plane, a core stack, optional services, and add-ons behind one domain. The distinctive bet is to make that aggregator AI-native. The Cloud Drive is [OpenCloud](https://github.com/opencloud-eu/opencloud). Document and office editor solutions stay later. See [ADR 0014](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0014-opencloud-cloud-drive.md). Diagrams and boards are [OpenPencil](https://github.com/open-pencil/open-pencil). See [ADR 0015](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0015-openpencil-diagram-boards.md).

See [why AI Biz](./usp.md).

## Who it is for

Humans first. The Data Biz operator is the first user of the personal instance on Hetzner. Other human self-hosters come later. Hermes, coding agents, and n8n are secondary users. They act for those humans.

See [who AI Biz is for](./icp.md) and [why AI Biz](./usp.md).

## What you get

Shipped today:

- The product repository and locked architecture in [codice](https://github.com/Data-Biz-AI-Consultancy/codice)
- Source-tree markdown for each abstraction and first adapter
- Public CGE product documentation under Marketing
- This docs site, including the [PRD](./prd.md) and [roadmap](./roadmap.md)

Planned, labeled as such:

- NEXT: Newsletters through InShort
- LATER: Mail client, Calendar client, Messages client, CRM, Data & Analytics, Marketing Content, Docs, Tasks, Finance, and HR

Runtime implementation has not started.

## Start

Read the [PRD](./prd.md) for requirements and the [roadmap](./roadmap.md) for NOW, NEXT, and LATER. Architecture lives in [architecture](./architecture.md). Codice remains the org source of truth.
