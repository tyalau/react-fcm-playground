# Claude Code Instructions for react-fcm-playground

A demo of Firebase Cloud Messaging (FCM) in a React app: Vite, React 19, TypeScript, `@tyalau/ui` (Radix UI and Tailwind), Vitest. It is a **private app, not a published package**. It deploys to Firebase Hosting on every merge to `main`. Required Node and pnpm versions live in `engines` and `packageManager` in `package.json`; do not copy version numbers elsewhere.

Context is layered. This file holds what applies everywhere. Path-scoped rules in `.claude/rules/` load when you read a matching file.

## Shared setup lives in other repos

- **Lint, format and TypeScript config** come from `@tyalau/eslint-config`, `@tyalau/prettier-config` and `@tyalau/typescript-config`, published from [engineering-hub](https://github.com/tyalau/engineering-hub). Do not copy their rules into this repo. If a rule is wrong, change the preset there. The only local ESLint additions are the ignores for generated files and `no-console: off` for `scripts/`, `templates/` and `src/hooks/useFcm.tsx` (FCM demo output).
- **CI building blocks** (`triage`, `validate-changeset`, the `setup` action) come from [tyalau/.github](https://github.com/tyalau/.github) at `@main`. Edit them there, not here.
- **Claude rules and skills** in `.claude/rules/` and `.claude/skills/` are synced from `tyalau/.github` (`claude/rules`, `claude/skills`) with `pnpm sync:claude`. Do not edit them here; change them in `tyalau/.github` and sync again. Put repo-specific guidance in this file.
- Reusable UI belongs in `@tyalau/ui` (engineering-hub). If the app needs a component the library lacks, add it there first. `src/components` holds app-specific pieces built on the library (`Dialog`, `RadioCard`, `ToggleTip`, `CopyButton`, `JsonSnippet`).

## Project structure

- `src/` uses the `@/` alias: `components`, `containers` (providers and color mode), `hooks` (`useFcm`, `useToaster`), `lib/firebase.ts`, `types`, `utils` (`composeNotification`), `test-utils`.
- `templates/firebase-messaging-sw.js` and `src/utils/notification.ts` are the **sources** of the generated, gitignored files `public/firebase-messaging-sw.js` and `public/utils/notification.js`. `prebuild.sh` regenerates them (`scripts/generate-fcm-sw.js` fills in the Firebase config, `scripts/build-notification-utils.js` bundles the utils with esbuild). Never edit the generated files.

## Environment and secrets

- `VITE_FIREBASE_*` values are bundled into client JavaScript and the service worker. Treat them as public configuration. Never put a service account key, an FCM server key or any other private credential in a `VITE_` variable, and never commit `.env.*` files (only `.env.sample`).
- Local development needs `.env.local` (copy `.env.sample`). `pnpm dev` loads it with dotenvx, runs the prebuild and starts Vite.
- CI reads the same values from the `prod` environment secrets (the `Build` job) and from the Dependabot secrets store (Dependabot PRs).

## Workflow

### Commands

`pnpm dev`, `build`, `lint`, `check-types`, `test`, `format`, `format:check`, `changeset`, `sync:claude`. Vitest runs in jsdom with Testing Library and `vitest-axe`; tests sit next to the code as `*.test.tsx`, and `src/test-utils/render.tsx` wraps the providers.

### Definition of Done

A change is done only when all of these hold:

1. `pnpm lint` passes with zero warnings.
2. `pnpm check-types` passes.
3. `pnpm test` passes. Add or update a test for behavior you change.
4. `pnpm build` succeeds.
5. A changeset is added for a user-facing change (feature or fix) to the app. Not for dependency bumps, docs, CI, tests, tooling or refactors. Releases are a "version packages" PR plus a git tag; nothing is published to npm.
6. No private credential reaches client code (see Environment and secrets).

Pre-commit hooks (Husky) run Prettier on staged files and validate commit messages. Do not bypass them with `--no-verify`.

### Dependencies

Dependabot opens PRs quarterly, with minor and patch updates grouped. Packages that must move together are bumped in the same PR. When a `@tyalau/*` preset is bumped, read its release notes: new lint rules can fail `pnpm lint`.

### Commits and pull requests

- Commits follow Conventional Commits. The message explains the **why**, not just the what.
- Keep the subject to 72 characters or fewer. Add a body only when the why isn't obvious from the subject: 2 to 4 sentences, no bullet lists restating the diff.
- PRs use the template (`Summary` and optional `Notes`). CI must pass before requesting review.
- Branch names start with `feat/`, `fix/`, `docs/`, `refactor/`, `chore/` or `ci/`; the shared labeler reads them.

## Accessibility

`jsx-a11y` is enabled in the shared ESLint config, and the tests include `vitest-axe`. Fix violations; do not suppress them.
