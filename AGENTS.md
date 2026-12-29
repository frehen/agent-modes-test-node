# AGENTS.md

- Set up with `npm ci`. The check is `npm run check` (type check, Oxlint, Vitest, Playwright); it passes before you say you're done.
- Follow `CODING_STANDARDS.md`, including its commit convention.
- Use `agent-browser` to look at the app; run `agent-browser skills get core` first.
- Start Vite with `--host` (`npm run dev -- --host`) so the port can be published.

## Agent skills

### Issue tracker

Issues and specs live in this repo's GitHub Issues (the `gh` CLI). See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage labels, each named as its role (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
