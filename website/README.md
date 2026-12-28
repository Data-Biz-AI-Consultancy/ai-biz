# AI Biz docs site

Docusaurus 3 site for [AI Biz](https://github.com/Data-Biz-AI-Consultancy/ai-biz). AI Biz is the AI-native aggregator for the business day. A human operator first. Agents help.

Published at [https://data-biz-ai-consultancy.github.io/ai-biz/](https://data-biz-ai-consultancy.github.io/ai-biz/).

```bash
cd website
npm ci
npm start
npm run build
```

CI builds this site on pull requests and on `main` ([`.github/workflows/docs.yml`](../.github/workflows/docs.yml)). Merge to `main` publishes GitHub Pages.
