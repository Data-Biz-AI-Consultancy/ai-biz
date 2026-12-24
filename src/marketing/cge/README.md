# CGE

CGE is the Marketing middle layer. AI Biz Marketing owns the public product surface. Private CGE runtime stays in [Regia](https://github.com/Data-Biz-AI-Consultancy/Regia). See [ADR 0011](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0011-cge-to-ai-biz-marketing.md).

**Status:** markdown product documentation. HTTP/OpenAPI and MCP surfaces have not started. Until those surfaces exist, Regia n8n remains the CGE runtime.

This adapter sits behind the [Marketing](../README.md) abstraction. CGE may publish through Buffer today or other channels later. Buffer is a CGE channel adapter, not the Marketing product model.

Callers talk to Marketing. They do not talk to Buffer as the product model.

## Layout

```text
cge/
  README.md
```

This directory is public product documentation. Operator files stay in Regia:

| Private Regia path | Role |
| --- | --- |
| `src/job_orchestration/n8n/workflows/ai_retrieval/` | LinkedIn scheduler/publisher, dual-track LinkedIn drafts, and Substack generation |
| `src/job_orchestration/n8n/workflows/ai_summary/ai_summary_content_marketing.json` | Weekly content-marketing summary |
| `src/job_orchestration/n8n/workflows/prompts/` | Content strategy, USP, and Substack structure |
| `src/job_orchestration/n8n/agents/giusy.md` | Giusy persona. Kowalski and Bella also stay in Regia |

## Runtime

Regia n8n Code nodes read `/etc/n8n/workflows/prompts/...` and `/etc/n8n/agents/giusy.md`. Those container paths stay populated from the private Regia tree. Do not copy Giusy, brand prompts, or workflow JSON into this repository.
