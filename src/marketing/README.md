# Marketing

Marketing for the working day. This group holds Newsletters and Content.

**Status:** Content has public CGE product documentation and waits in LATER for HTTP/OpenAPI and MCP. Newsletters are NEXT. Implementation has not started.

Callers talk to the abstraction. They do not talk to InShort, CGE, or Buffer as the product model.

## Blocks

| Folder | Abstraction | Status |
| --- | --- | --- |
| [`newsletters/`](newsletters/README.md) | Market newsletters and reading | NEXT. InShort is the first adapter |
| Content | Content marketing and channel publishing | LATER. Public CGE product docs. [`cge/`](cge/README.md) is the middle layer |

CGE is a simple layer behind Content. Buffer stays a channel adapter behind CGE. See [ADR 0011](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0011-cge-to-ai-biz-marketing.md).

Until AI Biz exposes CGE over HTTP or MCP, the private n8n runtime remains the CGE runtime.

## Surfaces

- HTTP/OpenAPI
- MCP

Both surfaces talk to the abstraction.
