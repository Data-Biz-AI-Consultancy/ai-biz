---
title: CRM
---

# CRM

Customer records, companies, and activities. The CRM abstraction is the product model. Callers do not care which CRM store sits behind it. For Data Biz, that store is CDB.

**Status:** v1 planned. Implementation has not started.

Macro inspiration: [Macro CRM](https://docs.macro.com/product/crm). AI Biz keeps CDB as the CRM product.

## Surfaces

- HTTP/OpenAPI
- MCP

Both surfaces talk to this abstraction.

## Adapters

| Adapter | Role |
| --- | --- |
| CDB | First adapter. [CDB](https://github.com/Data-Biz-AI-Consultancy/cdb) over OpenAPI |

Mail can write contacts, companies, and activities into CRM. CDB remains a satellite product. CDB Hub stays private SaaS. Operator lead prompts stay in Regia.

Source tree: [`src/crm/`](https://github.com/Data-Biz-AI-Consultancy/ai-biz/tree/main/src/crm).
