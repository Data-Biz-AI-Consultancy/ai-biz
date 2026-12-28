# Mail client

Provider-agnostic email client. Unified inbox. The Mail client abstraction is the product model. Callers do not care whether a mailbox is Gmail, Proton, or another IMAP provider.

**Status:** LATER placeholder. Implementation has not started. Mail client sits in [Comms](../README.md).

Macro inspiration: [Macro Mail](https://docs.macro.com/product/email), a multi-account inbox that can turn a thread into a task, a CRM update, or shared context.

## Studies

[OpenWren](https://github.com/VinceGHER/openwren) is the UI study for this client. [Godwit](https://github.com/godwit-email/godwit) is the AI-native study: assistant features, local masking, and MCP for other agents. Callers still talk to the Mail client abstraction.

## Surfaces

- HTTP/OpenAPI
- MCP
- Operator UI

Both API surfaces talk to this abstraction. Comms requires an operator UI.

## Adapters

Default integration is IMAP/SMTP. Vendor APIs are adapters for operations the open standard cannot cover.

| Adapter | Role |
| --- | --- |
| [`imap/`](imap/README.md) | Default IMAP/SMTP adapter |
| [`gmail/`](gmail/README.md) | First personal adapter. IMAP/SMTP, with the Gmail API only where IMAP cannot cover a needed operation |
| [`proton/`](proton/README.md) | First personal adapter. Proton Mail Bridge IMAP/SMTP. Placement on Hetzner is [OD-10](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) |

## Out of scope here

- Binding the product identity to Gmail or Proton
- Storing production mailbox secrets in this repository
