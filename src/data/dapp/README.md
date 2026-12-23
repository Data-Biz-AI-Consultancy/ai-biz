# DAPP adapter

First data adapter. Talks to DAPP over HTTP.

**Status:** placeholder. Implementation has not started.

This adapter sits behind the [data](../README.md) abstraction. Call DAPP HTTP (`/run/*`, `/lake`, `/memory/*`). DAPP stays in its own product repository.

Callers talk to the data abstraction, including MCP. They do not talk to DAPP as the product model.
