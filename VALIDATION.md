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

Expected remote acceptance (not performed locally): authenticated owner and complete private inventory, exact repository names and visibility, pushed branch/commit/tree, Pages source main:/docs and build status, and successful HTTP response containing the NEXUS title. Do not close TASK-001 until these are evidenced.
