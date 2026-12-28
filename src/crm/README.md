# CRM

Customer records, companies, and activities. The CRM abstraction is the product model. Callers do not care which CRM store sits behind it. For Data Biz, that store is CDB.

**Status:** LATER placeholder. Implementation has not started.

CDB centralizes client info. Macro inspiration: [Macro CRM](https://docs.macro.com/product/crm), with contacts and companies kept current from mail and conversations.

## Surfaces

- HTTP/OpenAPI
- MCP

Both surfaces talk to this abstraction.

## Adapters

| Adapter | Role |
| --- | --- |
| [`cdb/`](cdb/README.md) | First adapter. [CDB](https://github.com/Data-Biz-AI-Consultancy/cdb) over OpenAPI |

Mail client can write contacts, companies, and activities into CRM. Whether Comms writes Leads stays [OD-12](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md). CDB remains a satellite product. CDB Hub stays private SaaS. Operator lead prompts stay private.
