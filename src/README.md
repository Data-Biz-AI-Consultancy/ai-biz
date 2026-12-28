# Source tree

This `src/` tree is the reusable/public product surface for AI Biz. Whatever stays in [Regia](https://github.com/Data-Biz-AI-Consultancy/Regia) is private/proprietary to Data Biz. Operator JSON, personas, brand prompts, CRM lead prompts, and almost all non-markdown stay in Regia. Reusable public product documentation lives here as markdown. Canonical product copy, including the PRD and roadmap, lives on the [docs site](https://data-biz-ai-consultancy.github.io/ai-biz/). The repository is public. A LICENSE is still required ([OD-3](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md)).

The public CGE product surface lives under [Marketing](marketing/cge/README.md). Private CGE runtime stays in Regia. Until AI Biz exposes CGE over HTTP or MCP, Regia n8n remains the CGE runtime.

Abstractions are the highest-level folders under `src/`. Each abstraction owns one domain concept. Named tools, vendors, and satellite products live in nested adapter folders.

```text
src/<abstraction>/
  README.md
  <adapter>/
    README.md
```

Callers talk to the abstraction. Adapters implement that abstraction against one provider. HTTP/OpenAPI and MCP are required surfaces on every block. A UI is optional.

## Abstractions

| Folder | Abstraction | Status | First adapters |
| --- | --- | --- | --- |
| [`email/`](email/README.md) | Provider-agnostic email client | v1 placeholder | [`imap`](email/imap/README.md), [`gmail`](email/gmail/README.md), [`proton`](email/proton/README.md) |
| [`calendar/`](calendar/README.md) | Provider-agnostic calendar | v1 placeholder | [`caldav`](calendar/caldav/README.md), [`google`](calendar/google/README.md) |
| [`digest/`](digest/README.md) | Newsletter and reading digest | placeholder | [`InShort`](digest/InShort/README.md) |
| [`crm/`](crm/README.md) | Customer records and activity | v1 placeholder | [`cdb`](crm/cdb/README.md) |
| [`data/`](data/README.md) | AI, data, and analytics | v1 placeholder | TBD |
| [`marketing/`](marketing/README.md) | Content and channel publishing | Public CGE product docs | [`cge`](marketing/cge/README.md) |
| [`tasks/`](tasks/README.md) | Linear-like project management | later placeholder | TBD |
| [`docs/`](docs/README.md) | Notion-like documentation | later placeholder | TBD |
| [`messages/`](messages/README.md) | Direct messages | parked placeholder | TBD |
| [`finance/`](finance/README.md) | Finance | later placeholder | [`nocfo`](finance/nocfo/README.md) |
| [`hr/`](hr/README.md) | HR | later placeholder | TBD |

## Inspiration

[Macro](https://macro.com/) is the product inspiration: one workspace for email, calendar, messages, tasks, docs, CRM, and agents, with shared context. AI Biz does not fork Macro. It keeps the workspace map and puts every named tool behind an abstraction.

[Nextcloud All-in-One](https://github.com/nextcloud/all-in-one#architecture-overview) is a packaging blueprint: a control plane, a core stack that comes up together, optional built-in services, and community add-ons behind one domain. AI Biz studies that suite shape. CDB, DAPP, and InShort stay satellite products consumed through adapters. The distinctive bet is to make an integrated service suite AI-native, with HTTP/OpenAPI and MCP on every block.

## Boundaries

- CDB and InShort stay in their own repos. AI Biz consumes them through adapters.
- The public CGE product surface lives under Marketing. Private CGE runtime stays in Regia.
- Mail and Calendar stay provider-agnostic. Open standards come first: IMAP, SMTP, CalDAV, iCalendar, OpenAPI, and MCP.
- Vendor APIs are adapters.
- Other blocks in this tree are still placeholders. CGE product docs have landed; the Marketing HTTP/MCP surfaces have not started.
