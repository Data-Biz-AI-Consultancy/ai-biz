---
title: Mail
---

# Mail

Provider-agnostic email client. Unified inbox. The Mail abstraction is the product model. Callers do not care whether a mailbox is Gmail, Proton, or another IMAP provider.

**Status:** v1 planned. Implementation has not started.

Macro inspiration: [Macro Mail](https://docs.macro.com/product/email).

## Surfaces

- HTTP/OpenAPI
- MCP

Both surfaces talk to this abstraction. The human operator is the product user. Agents are secondary consumers.

## Adapters

Default integration is IMAP/SMTP. Vendor APIs cover operations the open standard cannot.

| Adapter | Role |
| --- | --- |
| IMAP | Default IMAP/SMTP adapter |
| Gmail | First personal adapter. IMAP/SMTP, with the Gmail API only where IMAP cannot cover a needed operation |
| Proton | First personal adapter. Proton Mail Bridge IMAP/SMTP. Placement on Hetzner is [OD-10](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) |

Source tree: [`src/email/`](https://github.com/Data-Biz-AI-Consultancy/ai-biz/tree/main/src/email).

## Out of scope

- Binding the product identity to Gmail or Proton
- Storing production mailbox secrets in this repository
