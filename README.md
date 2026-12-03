# NEXUS — Enterprise Data Intelligence Platform

**Connecting data. Creating intelligence. Delivering value.**

Public portfolio foundation · Sprint 0 · TASK-001 · Owner: arnesbitt · Worker: ATLAS

This repository contains an independently authored static introduction, case study foundation, conceptual architecture, and project status. The site explains a planned synthetic-data project. It is not a working enterprise platform, API, dashboard, or backend demonstration.

## View locally

Open docs/index.html directly, or use Git and Node.js 22+ for checks and a loopback-only preview. There are no packages to install and no external fonts, scripts, analytics, images, forms, or paid services.

```powershell
node scripts/validate.mjs
node scripts/serve.mjs
```

Open http://127.0.0.1:4173/nexus-portfolio/ and stop the server with Ctrl+C. The path matches the intended project Pages base path.

## Contents

- [Landing page](docs/index.html)
- [Case study foundation](docs/case-study.html)
- [Conceptual architecture](docs/architecture.html)
- [Status and next decisions](docs/status.html)
- [Deployment guide](DEPLOYMENT.md)
- [Contributor instructions](AGENTS.md)
- [ATLAS assignment](agents/ATLAS.md)
- [Validation guide](VALIDATION.md)

docs/ is the complete publication boundary. It includes local SVG brand assets, CSS, a 404 page, and .nojekyll for a buildless static site. No workflow or backend is enabled.

## Publishing and truthfulness

Verified repository: [arnesbitt/nexus-portfolio](https://github.com/arnesbitt/nexus-portfolio), PUBLIC, on main. The [live portfolio](https://arnesbitt.github.io/nexus-portfolio/) is published from main:/docs through standard GitHub Pages. Authenticated metadata, commit/content tree, Pages build, and deployed files were verified on 3 December 2026. Repeat the deployment guide checks for later changes.

The private engineering repository must never be copied here. Public content states implementation and planning separately; illustrative architecture is labeled conceptual. Only synthetic data may be introduced in future, and generated data stays ignored by default. No customer names, production records, secret inputs, performance claims, or paid dependencies are included.

No license has been selected. Public visibility does not grant a license for reuse. Backend, storage, and application technology choices remain pending.
