# NEXUS contributor instructions

## Scope and authority

NEXUS — Enterprise Data Intelligence Platform. Tagline: Connecting data. Creating intelligence. Delivering value.
Sprint 0 / TASK-001 establishes repository and documentation foundations only. Backend, storage, orchestration, cloud, and application technologies are undecided. Do not imply a working pipeline, API, dashboard, or deployed backend exists.

## Data and configuration

- Use synthetic data only. Do not ingest customer, employer, personal, proprietary, production, or protected data, even in the private repository.
- Never commit credentials, tokens, private keys, connection strings, environment files, or local account state. Use environment variables or an approved external secret store after a stack is chosen. Examples must contain variable names and obvious placeholders only.
- Generated datasets and runtime outputs stay ignored. A small synthetic fixture requires explicit review, provenance, and a narrowly scoped ignore exception before tracking; never use a broad force-add.
- Ignore rules are a guardrail, not a security boundary. Inspect staged filenames and diff before every commit. If a real secret is found, stop publication and revoke/rotate it through its owner; deleting the visible file is insufficient.

## Cost and execution

- Budget: $0. Use local validation, open-source tooling, and standard public GitHub Pages hosting only. No subscriptions, paid services, domains, provisioning, paid runners, or billable APIs.
- Do not provision infrastructure, install a backend stack, or activate workflows without a scoped assignment. Do not add scheduled or automatically billable jobs.
- Never delete repositories, force-push, change existing visibility, overwrite unrelated work, or copy private engineering content into the public portfolio. Verify authenticated owner arnesbitt and both exact remote targets before any creation.
- No license has been selected. Do not add a license or claim unrestricted reuse. Public visibility is not a license grant.

## Quality and handoff

Read README.md and linked governance/status files before changes. Keep implemented behavior separate from proposed design. Validate with the documented local commands, inspect git diff --cached, and report checks and limitations truthfully. Keep intermediate work in ignored work/ and local deliverables in ignored outputs/.

## ATLAS assignment

ATLAS owns data engineering bootstrap TASK-001, Sprint 0. Repository setup, authenticated verification, initial push, and public static Pages publication were verified on 3 December 2026. Browser visual/keyboard acceptance remains pending. Backend and data engineering implementation remain planned. Keep status evidence current.

## Repository boundary

This is the public portfolio foundation. Only independently authored safe explanations and static assets belong here. docs/ is the entire Pages publication boundary. Do not link to private engineering repositories, expose private logs, or add data collection, analytics, forms, third-party scripts, remote fonts, or backend claims.
