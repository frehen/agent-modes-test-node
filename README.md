# agent-modes-test-node

A test repo for agent-modes (running OpenCode in sandboxes): a small React + Vite + TypeScript app to try its sandbox modes and factory on, so real projects stay clean.

**It may be reset at any time**: `main` is force-reset to the `baseline` tag, and issues, branches and PRs are deleted. Don't keep work here.

## Use

Node 24.21.0 (`.nvmrc`).

```sh
npm ci
npx playwright install chromium   # once, for the Playwright test
npm run check                     # type check, Oxlint, Vitest, Playwright
npm run dev                       # http://localhost:5173
```

Turn on the commit hooks (`.githooks/`: `pre-commit` runs the type check and Oxlint, `commit-msg` enforces Conventional Commits) once per clone:

```sh
git config core.hooksPath .githooks
```

## License

MIT

Written by the dev-sbx e2e test, run 20261230-215345.
