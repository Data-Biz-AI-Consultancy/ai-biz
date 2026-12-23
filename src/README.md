# Source tree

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
| [`data/`](data/README.md) | AI, data, and analytics | v1 placeholder | [`dapp`](data/dapp/README.md) |
| [`marketing/`](marketing/README.md) | Content and channel publishing | v1 placeholder | [`cge`](marketing/cge/README.md) |
| [`tasks/`](tasks/README.md) | Linear-like project management | later placeholder | TBD |
| [`docs/`](docs/README.md) | Notion-like documentation | later placeholder | TBD |
| [`messages/`](messages/README.md) | Direct messages | parked placeholder | TBD |
| [`finance/`](finance/README.md) | Finance | later placeholder | [`nocfo`](finance/nocfo/README.md) |
| [`hr/`](hr/README.md) | HR | later placeholder | TBD |

## Inspiration

[Macro](https://macro.com/) is the product inspiration: one workspace for email, calendar, messages, tasks, docs, CRM, and agents, with shared context. AI Biz does not fork Macro. It keeps the workspace map and puts every named tool behind an abstraction.

## Boundaries

- CDB, DAPP, InShort, and CGE stay in their own repos. AI Biz consumes them through adapters.
- Mail and Calendar stay provider-agnostic. Open standards come first: IMAP, SMTP, CalDAV, iCalendar, OpenAPI, and MCP.
- Vendor APIs are adapters.
- This tree is placeholders only. Implementation has not started.
