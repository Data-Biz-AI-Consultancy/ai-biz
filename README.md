# AI Biz

AI-first workspace product for [Data Biz](https://github.com/Data-Biz-AI-Consultancy).

**Class:** Product  
**Repo:** [Data-Biz-AI-Consultancy/ai-biz](https://github.com/Data-Biz-AI-Consultancy/ai-biz)  
**Architecture:** [codice](https://github.com/Data-Biz-AI-Consultancy/codice)

AI Biz owns domain abstractions: Mail, Calendar, CRM, and Marketing in v1, and later Tasks, Docs, Messages, Finance, and HR. Adapters sit behind those abstractions. The product surface, MCP, and HTTP/OpenAPI talk to the abstraction.

## Status

The repository is created. Product implementation has not started.

This repository stays private until a LICENSE is added. The default OSS license is still [OD-3](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md).

## Decisions

- [ADR 0008](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0008-ai-biz-workspace-product.md): AI Biz is an AI-first workspace product
- [RFC 0002](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0002-ai-biz-workspace.md): proposal and component map
- [CI/CD contract](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/ci-cd-contract.md): products publish GHCR images and leave host deploy to Regia or Den

## Deploy

The personal instance is deployed by Regia onto Hetzner from a pinned `:vX.Y.Z` image. This product repository publishes images. It does not deploy itself.
