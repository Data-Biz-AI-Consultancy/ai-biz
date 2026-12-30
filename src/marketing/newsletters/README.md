# Newsletters

Market newsletters and reading. The Newsletters abstraction is the product model. Callers do not care which ingest product fills the reading list.

**Status:** NEXT placeholder. Implementation has not started.

Newsletters sit under Marketing so the operator can read news in the market. InShort stays a satellite product.

[Horizon](https://github.com/Thysrael/Horizon) is the InShort product-direction study. Implementation base stays open in [OD-17](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md). Callers still talk to Newsletters.

## Surfaces

- HTTP/OpenAPI
- MCP

Both surfaces talk to this abstraction.

## Adapters

| Adapter | Role |
| --- | --- |
| [`InShort/`](InShort/README.md) | First adapter. [InShort](https://github.com/Data-Biz-AI-Consultancy/InShort) stays a satellite product. AI Biz consumes it over HTTP |

## Boundaries

- Do not absorb InShort into AI Biz
- InShort publishes its own images and does not deploy from this repository
