# CGE

CGE is the Marketing middle layer. Canonical source lives here in AI Biz, not in Regia. See [ADR 0011](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0011-cge-to-ai-biz-marketing.md).

**Status:** source material has landed. HTTP/OpenAPI and MCP surfaces have not started. Until those surfaces exist, Regia n8n may still execute these workflows as a temporary operator runtime.

This adapter sits behind the [Marketing](../README.md) abstraction. CGE may publish through Buffer today or other channels later. Buffer is a CGE channel adapter, not the Marketing product model.

Callers talk to Marketing. They do not talk to Buffer as the product model.

## Layout

```text
cge/
  README.md
  workflows/     n8n JSON still executed by the temporary Regia runtime
  prompts/       content strategy, USP, and Substack structure
  agents/giusy.md
```

| Path | Role |
| --- | --- |
| [`workflows/`](workflows/) | LinkedIn scheduler/publisher, dual-track LinkedIn drafts, Substack generation, and the weekly content-marketing summary |
| [`prompts/`](prompts/) | Marketing prompts used by Giusy and the content-marketing summary job |
| [`agents/giusy.md`](agents/giusy.md) | Giusy persona. Kowalski and Bella stay in Regia |

## Temporary runtime

Regia n8n Code nodes still read `/etc/n8n/workflows/prompts/...` and `/etc/n8n/agents/giusy.md`. CI currently builds only the Regia repo, so the image and compose stack still consume a clearly marked transitional copy under Regia `src/job_orchestration/n8n/`. Edit CGE here first, then refresh that transitional copy until AI Biz exposes CGE over HTTP or MCP.
