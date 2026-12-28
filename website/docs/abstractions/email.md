---
title: Mail client
---

# Mail client

Provider-agnostic email client. Unified inbox. The Mail client abstraction is the product model. Callers do not care whether a mailbox is Gmail, Proton, or another IMAP provider.

**Status:** LATER planned. Implementation has not started. Mail client sits in Comms.

Macro inspiration: [Macro Mail](https://docs.macro.com/product/email).

## Studies

Mail client studies two open-source clients. [OpenWren](https://github.com/VinceGHER/openwren) is the UI study: a modern desktop inbox, one view across Gmail and IMAP accounts, and mail kept on the operator's computer. [Godwit](https://github.com/godwit-email/godwit) is the AI-native study: Wit reads, summarizes, translates, and drafts mail; names and secrets are masked before a cloud model sees them; other agents attach over MCP. AI Biz keeps the Mail client abstraction. HTTP/OpenAPI and MCP stay the required surfaces. Comms requires an operator UI, and that UI can follow those studies.

## Surfaces

- HTTP/OpenAPI
- MCP
- Operator UI

Both API surfaces talk to this abstraction. The human operator is the product user. Agents are secondary consumers.

## Adapters

Default integration is IMAP/SMTP. Vendor APIs cover operations the open standard cannot.

| Adapter | Role |
| --- | --- |
| IMAP | Default IMAP/SMTP adapter |
| Gmail | First personal adapter. IMAP/SMTP, with the Gmail API only where IMAP cannot cover a needed operation |
| Proton | First personal adapter. Proton Mail Bridge IMAP/SMTP. Placement on Hetzner is [OD-10](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) |

Source tree: [`src/comms/email/`](https://github.com/Data-Biz-AI-Consultancy/ai-biz/tree/main/src/comms/email).

## Out of scope

- Binding the product identity to Gmail or Proton
- Storing production mailbox secrets in this repository
