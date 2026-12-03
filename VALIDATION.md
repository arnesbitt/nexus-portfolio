# Local validation

Use Git and Node.js 22 or newer. These are local development tools, not a selected backend stack. No dependency installation is required.

```powershell
node scripts/validate.mjs
git diff --check
git status --short --branch
git ls-files
```

The validator checks required foundation files, relative links, tracked risky filenames, and representative ignore rules for environment files, keys, credentials, local account state, data outputs, caches, and build artifacts. It checks that normal source files remain trackable. It never writes secret values and does not need network access.

For a new repository, run git add only on reviewed source paths, then run the validator again and inspect git diff --cached. Do not stage the delivery report, bundles, private artifacts, local state, or generated data into the public repository.

Static validation is not a guarantee of secret-free arbitrary text or an accessibility certification. Public-site visual acceptance still requires checking at narrow/mobile and desktop widths, 200% zoom, keyboard-only navigation, visible focus, skip link, contrast, and readable diagram flow. All navigation must work under the /nexus-portfolio/ project path and without JavaScript.

Remote setup and publication were verified on 3 December 2026: authenticated owner and repository inventory, exact target names and required visibility, pushed branch/commit/content trees, Pages source main:/docs, built status and deployed commit, and published HTTP responses matching local source. Repeat the applicable checks after publication changes. Browser visual and keyboard acceptance remains pending; static checks are not an accessibility certification.
