# Proton adapter

First personal Mail client adapter for Proton.me.

**Status:** placeholder. Implementation has not started.

Proton.me has no public mail API. This adapter uses Proton Mail Bridge IMAP/SMTP and sits behind the [Mail client](../README.md) abstraction.

Bridge listens on loopback and requires a paid Proton plan. Placement for the Hetzner instance is [OD-10](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md): a sidecar on the host, or a private tunnel.

Callers talk to Email. They do not talk to Proton.
