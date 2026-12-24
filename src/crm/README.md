# CRM

Customer records, companies, and activities. The CRM abstraction is the product model. Callers do not care which CRM store sits behind it. For Data Biz, that store is CDB.

**Status:** v1 placeholder. Implementation has not started.

Macro inspiration: [Macro CRM](https://docs.macro.com/product/crm), with contacts and companies kept current from mail and conversations.

## Surfaces

- HTTP/OpenAPI
- MCP

Both surfaces talk to this abstraction.

## Adapters

| Adapter | Role |
| --- | --- |
| [`cdb/`](cdb/README.md) | First adapter. [CDB](https://github.com/Data-Biz-AI-Consultancy/cdb) over OpenAPI |

## Lead prompts

Reusable lead and CRM prompt templates live in [`prompts/`](prompts/README.md). They are product notes. Private operator runtime stays in Regia.

Email can write contacts, companies, and activities into CRM. CDB remains a satellite product. CDB Hub stays private SaaS.
