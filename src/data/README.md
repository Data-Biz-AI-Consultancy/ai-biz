# Data

AI, data, and analytics. The data abstraction is the product model. Callers do not care which data plane sits behind it. For Data Biz, that plane is DAPP.

**Status:** v1 placeholder. Implementation has not started.

DAPP ontology is a planned data-plane dependency. Keep it distinct from the codice architecture ontology.

## Surfaces

- HTTP/OpenAPI
- MCP

AI Biz supplies the MCP facade over DAPP HTTP. DAPP MCP is retired.

## Adapters

| Adapter | Role |
| --- | --- |
| [`dapp/`](dapp/README.md) | First adapter. DAPP HTTP (`/run/*`, `/lake`, `/memory/*`) |

DAPP stays on Den unless [OD-4](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) places a hosted instance elsewhere. AI Biz calls DAPP over HTTP. It does not absorb DAPP.
