# Deploy the public static portfolio

## Current state and prerequisites

This source is a local foundation; remote existence, visibility, commits, and Pages status have not been verified. The only intended remote is arnesbitt/nexus-portfolio, PUBLIC. Do not publish the private engineering repository or its contents. Use the delivery package's guarded setup instructions to verify authenticated owner, all available owned repositories including private targets, and both exact names before creating anything.

The site is plain HTML/CSS/SVG under docs/. No build, packages, runtime secrets, backend, database, custom domain, or paid service is required. .nojekyll prevents Jekyll processing. Standard public GitHub Pages is the intended zero-cost host. No custom workflow is enabled; GitHub may use its internal Pages build/deployment infrastructure.

## Validate before publication

```powershell
node scripts/validate.mjs
git diff --check
git status --short --branch
git log -1 --oneline
node scripts/serve.mjs
```

Review http://127.0.0.1:4173/nexus-portfolio/ at desktop and mobile widths, with keyboard-only navigation and 200% zoom. Verify every page, skip link, focus visibility, and the conceptual diagram. Stop the preview with Ctrl+C. Browser visual acceptance was not completed during bootstrap because browser control was stopped by its URL verification check; no alternate browser-control route was used.

## Publish from the branch

After the public main branch and exact commit are pushed and verified, open the repository's Settings → Pages. Under Build and deployment, choose Deploy from a branch, then main and /docs, and Save. If existing Pages configuration has a different source or custom domain, preserve it and reconcile separately rather than replacing it.

The equivalent CLI steps below are for an authenticated administrator of the verified PUBLIC portfolio only. First inspect metadata and existing Pages configuration:

```powershell
gh api --hostname github.com repos/arnesbitt/nexus-portfolio --jq '{owner: .owner.login, visibility: .visibility, default_branch: .default_branch}'
gh api --hostname github.com repos/arnesbitt/nexus-portfolio/branches/main --jq .commit.sha
gh api --hostname github.com repos/arnesbitt/nexus-portfolio/pages --jq '{status, html_url, source, build_type, cname}'
```

Proceed only if owner is arnesbitt, visibility is public, main has the intended reviewed commit, and Pages is either absent with a genuine HTTP 404 under verified administrator access, or already uses main:/docs without a custom domain. A 403, transport failure, or restricted credential is not absence. If Pages already matches, do not create or overwrite it.

If Pages is confirmed absent, this creates the standard branch source:

```powershell
gh api --hostname github.com --method POST repos/arnesbitt/nexus-portfolio/pages -f 'source[branch]=main' -f 'source[path]=/docs'
```

Stop if any step requests a plan upgrade, payment, a custom domain, broader access, or a paid runner. Do not add a custom deployment workflow as a workaround. If Pages cannot be enabled, retain this fully usable local source and report the exact permission or policy limitation.

## Verify the actual result

```powershell
gh api --hostname github.com repos/arnesbitt/nexus-portfolio/pages --jq '{status, html_url, source, build_type, cname}'
gh api --hostname github.com repos/arnesbitt/nexus-portfolio/pages/builds/latest --jq '{status, commit, error}'
$nexusPage = Invoke-WebRequest -Uri 'https://arnesbitt.github.io/nexus-portfolio/'
if ($nexusPage.StatusCode -ne 200 -or $nexusPage.Content -notmatch 'NEXUS' -or $nexusPage.Content -notmatch 'Connected by design') { throw 'Published page verification failed' }
```

Allow GitHub's deployment to finish before verifying. Check the returned main:/docs source, built status, expected commit, no unexpected custom domain, HTTPS page response, page title, local stylesheet/SVG responses, navigation under the project base path, and nested not-found behavior. A successful push is not proof of a live Pages site.

Expected address after success: https://arnesbitt.github.io/nexus-portfolio/ — this source snapshot does not assert it is live. Record actual URLs, visibility, main commit, file tree, Pages status, and HTTP evidence. Then update the public status and agents/ATLAS.md through a reviewed follow-up commit. Preserve the distinction between the implemented static portfolio and planned platform behavior.

Official references: [branch publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [Pages REST API](https://docs.github.com/en/rest/pages/pages?apiVersion=2022-11-28). No license has been selected.
