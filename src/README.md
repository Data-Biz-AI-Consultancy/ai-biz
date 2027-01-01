# Source tree

This `src/` tree is the reusable/public product surface for AI Biz. Operator JSON, personas, brand prompts, CRM lead prompts, and almost all non-markdown stay private. Reusable public product documentation lives here as markdown. Canonical product copy, including the PRD and roadmap, lives on the [docs site](https://data-biz-ai-consultancy.github.io/ai-biz/). The repository is public. A LICENSE is still required ([OD-3](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md)).

The operator-facing map is **Comms**, **Tasks & Project Management**, **Marketing**, **CRM**, and **Data & Analytics**. See [ADR 0012](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0012-ai-biz-product-structure.md). Domain abstractions stay the product model. Groups hold those abstractions. Adapters sit behind the abstraction.

The public CGE product surface lives under [Marketing Content](marketing/cge/README.md). Private CGE runtime stays private. Until AI Biz exposes CGE over HTTP or MCP, the private n8n runtime remains the CGE runtime.

```text
src/<group>/<abstraction>/
  README.md
  <adapter>/
    README.md
```

CRM and Data & Analytics stay top-level groups of one abstraction. Finance and HR stay later blocks outside this grouping.

Callers talk to the abstraction. Adapters implement that abstraction against one provider. HTTP/OpenAPI and MCP are required surfaces on every block. Comms requires an operator UI. Other groups stay headless-first, with a UI optional.

## Comms

| Folder | Abstraction | Status | First adapters |
| --- | --- | --- | --- |
| [`comms/email/`](comms/email/README.md) | Mail client | LATER placeholder | [`imap`](comms/email/imap/README.md), [`gmail`](comms/email/gmail/README.md), [`proton`](comms/email/proton/README.md) |
| [`comms/calendar/`](comms/calendar/README.md) | Calendar client. DayOtter inspiration | LATER placeholder | [`caldav`](comms/calendar/caldav/README.md), [`google`](comms/calendar/google/README.md) |
| [`comms/messages/`](comms/messages/README.md) | Messages client. Direct messages and channels | LATER placeholder | TBD |

Calendar client covers scheduled meetings as calendar events. MeetingMinds is at most a Google Meet extension for speech-to-text and text summary. It is not a Meetings product.

## Tasks & Project Management

| Folder | Abstraction | Status | First adapters |
| --- | --- | --- | --- |
| [`projects/docs/`](projects/docs/README.md) | Notion-like documentation. Baalda reference, with AppFlowy and AFFiNE | LATER placeholder | TBD |
| [`projects/tasks/`](projects/tasks/README.md) | Linear/JIRA-like project management. Plane and Glideship inspiration | LATER placeholder | [`linear`](projects/tasks/linear/README.md) |

## Marketing

| Folder | Abstraction | Status | First adapters |
| --- | --- | --- | --- |
| [`marketing/newsletters/`](marketing/newsletters/README.md) | Market newsletters and reading | NEXT placeholder | [`InShort`](marketing/newsletters/InShort/README.md) |
| [`marketing/`](marketing/README.md) | Content marketing | Public CGE product docs | [`cge`](marketing/cge/README.md) |

CGE is the simple middle layer. Buffer stays a channel behind CGE.

## CRM

| Folder | Abstraction | Status | First adapters |
| --- | --- | --- | --- |
| [`crm/`](crm/README.md) | Customer records and activity | LATER placeholder | [`cdb`](crm/cdb/README.md) |

CDB centralizes client info. Whether Comms writes Leads stays [OD-12](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md).

## Data & Analytics

| Folder | Abstraction | Status | First adapters |
| --- | --- | --- | --- |
| [`data/`](data/README.md) | AI, data, and analytics | LATER placeholder | DAPP HTTP |

## LATER, outside this grouping

| Folder | Abstraction | Status | First adapters |
| --- | --- | --- | --- |
| [`finance/`](finance/README.md) | Finance | LATER placeholder | [`nocfo`](finance/nocfo/README.md) |
| [`hr/`](hr/README.md) | HR | LATER placeholder | TBD |

## Inspiration

[Macro](https://macro.com/) is the product inspiration: one workspace for email, calendar, messages, tasks, docs, CRM, and agents, with shared context. AI Biz does not fork Macro. It keeps the workspace map and puts every named tool behind an abstraction. The USP is the AI-native aggregator for all business functions. See [ADR 0013](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0013-ai-biz-aggregator-usp.md).

[Nextcloud All-in-One](https://github.com/nextcloud/all-in-one#architecture-overview) is a packaging blueprint: a control plane, a core stack that comes up together, optional built-in services, and community add-ons behind one domain. AI Biz studies that suite shape. CDB, DAPP, and InShort stay satellite products consumed through adapters. The distinctive bet is to make an integrated service suite AI-native, with HTTP/OpenAPI and MCP on every block.

The Cloud Drive is [OpenCloud](https://github.com/opencloud-eu/opencloud). Document and office editor solutions stay later. See [ADR 0014](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0014-opencloud-cloud-drive.md). Diagrams and boards are [OpenPencil](https://github.com/open-pencil/open-pencil). See [ADR 0015](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0015-openpencil-diagram-boards.md). Docs stay the later Notion-like block on this map.

## Boundaries

- CDB, InShort, and DAPP stay in their own repos. AI Biz consumes them through adapters.
- MeetingMinds stays in its own repo. It is not an AI Biz Meetings product.
- The public CGE product surface lives under Marketing. Private CGE runtime stays private.
- Mail client and Calendar client stay provider-agnostic. Open standards come first: IMAP, SMTP, CalDAV, iCalendar, OpenAPI, and MCP.
- Vendor APIs are adapters.
- Other blocks in this tree are still placeholders. CGE product docs have landed; the Marketing HTTP/MCP surfaces have not started.
