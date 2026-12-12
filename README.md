# Firebase Cloud Messaging Playground

This is a demo project showcasing Firebase Cloud Messaging (FCM) in a modern React app.

**[View Demo](https://react-fcm-playground.web.app/)**

## Technologies

- [**React**](https://react.dev/) – A JavaScript library for building user interfaces.
- [**TypeScript**](https://www.typescriptlang.org/) – Statically typed JavaScript for an improved development experience.
- [**Vite**](https://vitejs.dev/) – A fast build tool and development server.
- [**@tyalau/ui**](https://github.com/tyalau/engineering-hub/tree/main/packages/ui) – React components built on Radix UI and Tailwind CSS, shared across my projects.

## Development Tools

- [**Commitlint**](https://commitlint.js.org/) – Enforces conventional commit messages.
- [**Prettier**](https://prettier.io/) – Ensures consistent code formatting and import order.
- [**ESLint**](https://eslint.org/) – Lints code to maintain quality and prevent errors.
- [**Lint-staged**](https://github.com/okonet/lint-staged) - Runs pre-commit checks on staged files, ensuring only formatted code is committed.
- [**Vitest**](https://vitest.dev/) – A unit testing framework.
- [**Changesets**](https://github.com/changesets/changesets) – Manages versioning and changelogs.
- [**GitHub Actions**](https://github.com/features/actions) – Runs format, lint, test and build checks in CI, deploys to Firebase Hosting and prepares releases.
- [**Claude Code**](https://claude.com/claude-code) – Reviews pull requests and answers `@claude` comments in CI (see [Shared setup](#shared-setup)).

## Shared setup

Lint, format, TypeScript, CI and AI settings come from my other repositories instead of being copied here:

- **Configs**: `@tyalau/eslint-config`, `@tyalau/prettier-config` and `@tyalau/typescript-config`, published from [engineering-hub](https://github.com/tyalau/engineering-hub).
- **CI building blocks**: PR triage and labeling, changeset validation, the Node and pnpm setup action, and the Claude workflows are reusable workflows in [tyalau/.github](https://github.com/tyalau/.github). The workflows here are thin callers.
- **Claude rules and skills**: `.claude/rules` and `.claude/skills` are synced from `tyalau/.github` with `pnpm sync:claude` (a weekly workflow also opens a PR when they change). Do not edit them here.
- **Releases**: a "version packages" PR and a git tag via Changesets. Nothing is published to npm.

Repo-specific guidance for agents is in [`CLAUDE.md`](./CLAUDE.md).

## Prerequisites

Ensure you have the followings:

- [Node.js](https://nodejs.org/) and [pnpm](https://pnpm.io/), at the versions pinned in `engines` and `packageManager` in `package.json`
- A [Firebase project](https://firebase.google.com/) with Cloud Messaging enabled
  (and VAPID key + web app credentials generated)

## Getting Started

Clone the repository:

```bash
git clone <repo-url>
cd <project-directory>
```

Install dependencies:

```bash
pnpm install
```

Set up your environment variables:

```bash
cp .env.sample .env.local
```

Edit `.env.local` with your Firebase config:

```env
VITE_FIREBASE_API_KEY=your-firebase-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
VITE_FIREBASE_VAPID_KEY=your-public-vapid-key
```

Edit `.firebaserc` with your project ID if you would like to use the Firebase CLI.

Run the dev server:

```bash
pnpm dev
```

## Available Scripts

- `pnpm build` – Build the app for production with env variables.
- `pnpm build:env` – Build with custom environment (e.g. `ENV=dev pnpm build:env`).
- `pnpm lint` – Run ESLint with zero warnings allowed.
- `pnpm check-types` – Type-check with `tsc`.
- `pnpm format` – Format code using Prettier (`pnpm format:check` only checks).
- `pnpm test` – Run unit tests with Vitest.
- `pnpm test:watch` – Watch mode for tests.
- `pnpm test:ui` – Launch the Vitest UI for interactive test execution.
- `pnpm changeset` – Add a changeset for a user-facing change.
- `pnpm sync:claude` – Pull the shared Claude rules and skills from `tyalau/.github`.

## How to Use

1. On page load, a modal will appear asking you to enable notifications.

   ![Enable Notification Modal](./assets/enable-notification-modal.png)

2. Click **"Enable"** to request notification permission from the browser.

   ![Notification Permission Prompt](./assets/notification-permission-prompt.png)

3. If permission is granted:
   - A success toast will appear, and you can click **"Copy"** to copy the token to your clipboard.

     ![Token Generated Toast](./assets/token-generate-toast.png)

   - Your FCM token will also be displayed in a text field.

     ![FCM Token Text Field](./assets/fcm-token-text-field.png)

4. You can compose and preview the payload (learn more about [message types](https://firebase.google.com/docs/cloud-messaging/customize-messages/set-message-type)):
   - **Notification Message**

     ![Notification Message Payload](./assets/notification-message-payload.png)

     ```json
     {
       "message": {
         "token": "<fcm_token>",
         "notification": {
           "title": "Simple Message",
           "body": "This is a test message from the FCM v1 API"
         }
       }
     }
     ```

   - **Data Message**

     You can define the key-value pairs:

     ![Data Message Payload](./assets/data-message-payload.png)

     ```json
     {
       "message": {
         "token": "<fcm_token>",
         "data": <your_custom_data_payload>
       }
     }
     ```

     To customize the payload, update the following files:
     - [`DataMessage`](./src/types/notification.ts): Defines the data payload.
     - [`composeNotification`](./src/utils/notification.ts): Handles how the data payload is converted into a notification.

5. You may copy the payload and send push notifications via the [Firebase Cloud Messaging v1 API](https://firebase.google.com/docs/reference/fcm/rest/v1/projects.messages/send), or click "Try in API Explorer" and open the API url with the project ID and payload prefilled.

   ![Action Buttons](./assets/action-buttons.png)

## Deployment

This project is deployed to Firebase Hosting using GitHub Actions on every merge to `main`.

You can find the workflow at:
[`.github/workflows/firebase-hosting-merge.yml`](.github/workflows/firebase-hosting-merge.yml)
