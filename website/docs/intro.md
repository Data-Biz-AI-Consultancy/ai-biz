---
sidebar_position: 1
title: Intro
---

# AI Biz

AI Biz is an AI-native workspace for a human operator. Agents help.

The product keeps mail, calendar, CRM, marketing, and data in one place. Callers talk to domain abstractions. Named tools, vendors, and satellite products sit behind those abstractions as adapters.

## The problem

A working day is split across an inbox, a calendar, a CRM, a publishing stack, and a pile of files. Each tool keeps its own copy of the same people, threads, and work. A human operator loses the thread. An agent that only sees one vendor API cannot help across the day.

Hosted suites keep that context in someone else's account. Vendor APIs bind the workspace to one mailbox, one calendar, or one CRM.

## The promise

Give the operator one workspace. Mail, calendar, CRM, marketing, and data stay distinct domains. Each domain has one abstraction. Gmail, Proton, Google Calendar, CDB, CGE, and DAPP implement those abstractions. HTTP/OpenAPI and MCP talk to the abstraction. A UI is optional and serves the same human.

Macro is the workspace-map inspiration: email, calendar, messages, tasks, docs, CRM, and agents with shared context. AI Biz does not fork Macro. Nextcloud All-in-One is the packaging study: a control plane, a core stack, optional services, and add-ons behind one domain. The distinctive bet is to make that suite AI-native.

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

- v1 Mail, Calendar, CRM, Data, and Marketing over HTTP/OpenAPI and MCP
- First adapters for those blocks
- Later Tasks, Docs, Messages, Finance, and HR
- Digest, which stays an unlocked placeholder until codice records it

Runtime implementation has not started.

## Start

Read the [PRD](./prd.md) for requirements and the [roadmap](./roadmap.md) for NOW, NEXT, and LATER. Architecture lives in [architecture](./architecture.md). Codice remains the org source of truth.
