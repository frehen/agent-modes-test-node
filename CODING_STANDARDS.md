# Coding standards

## Code

- TypeScript for all source and tests; no `any`, no `@ts-ignore`.
- React function components and hooks; one component per file, named like the file.
- Keep components small; move logic that needs tests out of JSX into plain functions.
- No new dependencies unless the task needs one.

## Tests

- Unit tests sit next to the code as `*.test.tsx` (Vitest and Testing Library). Query by role and visible text, as a user would.
- Browser tests are in `e2e/` (Playwright, Chromium), against the built app (`vite preview`). Keep them few: one per main user flow, proving the built app works in a real browser; details belong in unit tests.
- `npm run check` passes before every push: type check, Oxlint, Vitest, Playwright.

## Commits

[Conventional Commits](https://www.conventionalcommits.org/): `<type>[(scope)][!]: <subject>`.

- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- The subject is in the imperative, lower case, without a full stop, and the whole first line is at most 72 characters.
- One logical change per commit.

`.githooks/commit-msg` enforces the format, and `.githooks/pre-commit` runs the type check and Oxlint (see the README to turn them on).
