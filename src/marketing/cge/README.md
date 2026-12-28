# CGE

CGE is the Marketing middle layer. AI Biz Marketing owns the public product surface. Private CGE runtime stays private. See [ADR 0011](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0011-cge-to-ai-biz-marketing.md).

**Status:** markdown product documentation. HTTP/OpenAPI and MCP surfaces have not started. Until those surfaces exist, the private n8n runtime remains the CGE runtime.

This adapter sits behind Marketing Content. CGE is the simple middle layer. CGE may publish through Buffer today or other channels later. Buffer is a CGE channel adapter, not the Marketing product model.

Callers talk to Marketing Content. They do not talk to Buffer as the product model.

## Layout

```text
cge/
  README.md
```

This directory is public product documentation. Operator files stay private:

| Private operator path | Role |
| --- | --- |
| `src/job_orchestration/n8n/workflows/ai_retrieval/` | LinkedIn scheduler/publisher, dual-track LinkedIn drafts, and Substack generation |
| `src/job_orchestration/n8n/workflows/ai_summary/ai_summary_content_marketing.json` | Weekly content-marketing summary |
| `src/job_orchestration/n8n/workflows/prompts/` | Content strategy, USP, and Substack structure |
| `src/job_orchestration/n8n/agents/giusy.md` | Giusy persona. Kowalski and Bella also stay private |

## Runtime

Private n8n Code nodes read `/etc/n8n/workflows/prompts/...` and `/etc/n8n/agents/giusy.md`. Those container paths stay populated from the private operator tree. Do not copy Giusy, brand prompts, or workflow JSON into this repository.
