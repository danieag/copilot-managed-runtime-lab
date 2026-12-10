# Lab 3.1 — Prerequisites, Auth, Environment Choice & Local Scaffold

> **Section:** 3 · CLI & SDK (Developer Track) | **Time:** ~10 min | **Track:** Developer | **Mode:** Standalone or Linked
> **Plugins & Skills:** `copilot-managed-runtime` (`/create-app`, `/dev`), `ms` CLI (`auth`, `feature`)

## Goal

Verify your **CMR 1.1+ toolchain** (Node.js `24.11.0+`, Git `2.27.0+` + Git
Credential Manager, global `@microsoft/cmr-cli` `1.1.0+`), inspect active
accounts and preview feature flags (`fabric`, `state`), make an intentional
choice between your **Personal Developer Environment** (default) vs. a **shared
Managed Environment** (`--environment-id`), scaffold **Technician Shift
Workbench** (`templates/vite8`) with `/create-app`, inspect `ms.config.json`,
and launch the **Local App Player** via `ms app dev` — without deploying to the
cloud yet!

## Prerequisites

**Guided setup (Windows):** Open [Power Platform CMR Setup](https://github.com/danieag/power-platform-cmr-setup)
and choose **Copilot Managed Runtime (Managed Apps)**. It checks and installs
the required tools and plugin with your approval.

**Manual setup:** Install Node.js **24.11.0+** (with npm) and Git **2.27.0+**
with Git Credential Manager. Then install the CMR CLI globally in a terminal:

```bash
npm install -g @microsoft/cmr-cli
```

**GitHub Copilot desktop app:** [Add Microsoft's CMR marketplace](https://github.com/copilot/app/launch?open=ghapp%3A%2F%2Fplugins%2Fmarketplace%2Fadd%3Fsource%3Dmicrosoft%252FCopilot-Managed-Runtime)
and confirm **Add**, then [install the `copilot-managed-runtime` plugin](https://github.com/copilot/app/launch?open=ghapp%3A%2F%2Fplugins%2Finstall%3Fsource%3Dcopilot-managed-runtime%2540Copilot-Managed-Runtime)
and confirm **Install**. If the links don't open the app, go to
**Customize → Browse** and add `microsoft/Copilot-Managed-Runtime` as a marketplace.

Before starting, check that `ms --version` reports **1.1.0 or later** and
that the plugin appears under **Customize → Installed**. Do not use `npx ms`.

**OR paste this to your coding agent** (to check/install prerequisites and the CMR CLI + plugin with your approval):

1. *Check & install Node.js `24.11.0+` (with npm) and Git `2.27.0+` (with Git Credential Manager):*
   ```text
   Check my local prerequisites for Microsoft Copilot Managed Runtime: verify Node.js >= 24.11.0 (with npm) and Git >= 2.27.0 (with Git Credential Manager). Show me what is installed vs. missing, and ask my approval before installing or upgrading any missing tool (using winget on Windows or Homebrew on macOS).
   ```
2. *Install `@microsoft/cmr-cli` globally and the [`copilot-managed-runtime` plugin](https://github.com/microsoft/Copilot-Managed-Runtime/tree/main/plugins/copilot-managed-runtime):*
   ```text
   Install Microsoft Copilot Managed Runtime CLI and plugin for my coding agent (ask my approval before installing):
   1. Run `npm install -g @microsoft/cmr-cli@latest` (never `npx ms`) and verify `ms --version` is >= 1.1.0.
   2. Help me install the official `copilot-managed-runtime` plugin from https://github.com/microsoft/Copilot-Managed-Runtime/tree/main/plugins/copilot-managed-runtime (GitHub Copilot desktop app Customize > Browse > add `microsoft/Copilot-Managed-Runtime` marketplace, VS Code, Copilot CLI, or Claude Code) and confirm the Managed Apps skills are available.
   ```

## How It Works (Step-by-Step & Skills Breakdown)

1. **Toolchain & freshness check (`copilot-managed-runtime` `/create-app`):** Validates Node `24.11.0+`, Git `2.27.0+`, and global `ms --version` (`@microsoft/cmr-cli@latest`, never `npx ms`), checks `ms auth status`, and inspects `ms feature list` (`fabric` vs. `state`).
2. **Intentional environment choice:** Defaults to omitting `--environment-id` so CMR auto-provisions your isolated **Personal Developer Environment** (inheriting Microsoft's Day-0 Default Environment Group), while showing how to pass `--environment-id <guid>` if you explicitly want to target a shared Managed Environment.
3. **Local-first Vite 8 scaffold & App Player launch (`/create-app` + `/dev`):** Creates a native Git-backed React 19 + TypeScript 6 + Vite 8 app under `workspaces/technician-shift-workbench`, writes `ms.config.json` (with `repoType: "native"` and auto-pinned `@microsoft/cmr-cli`), builds cleanly, and opens the live local App Player (`https://play.managedapps.cloud.microsoft/...`).

## Visual Preview

![GitHub Copilot Customize → Browse — Searching "copilot managed runtime" and Installing the Copilot Managed Runtime Plugin](../../docs/images/sec03-copilot-plugin-browse.png)

## Copy Prompt

> **How to run:** Read the **[CMR Knowledge & Architecture Guide](KNOWLEDGE.md)** first if you haven't yet, then send Prompts 1–4 one at a time to your AI agent.

### Prompt 1 — Verify toolchain, CLI, plugin, and tenant sign-in

First complete the **Local setup** above (Node.js `24.11.0+`, Git `2.27.0+`, `npm install -g @microsoft/cmr-cli`, and the `copilot-managed-runtime` plugin). Then run this prompt to verify versions, install or update `@microsoft/cmr-cli` if missing, and check tenant sign-in.

```text
Run a quick CMR preflight in this workspace: check `node --version` (>= 24.11.0), `git --version` (>= 2.27.0), and `ms --version` (>= 1.1.0, never `npx ms`). If `ms` is missing or below 1.1.0, ask my approval to run `npm install -g @microsoft/cmr-cli@latest`. Then run `ms auth status` (or `ms auth login` if not signed in) and `ms feature list`, confirm my Entra account matches <YOUR_ENV_ALIAS>'s tenant, and show `fabric` and `state` feature status.
```

### Prompt 2 — Plan and scaffold the CMR app

Uses `/create-app` to register "Technician Shift Workbench" in your Personal Developer Environment after your approval.

```text
Use the `copilot-managed-runtime` `/create-app` skill (global `ms` CLI — do NOT substitute Power Apps Code Apps / `pa`) to plan and scaffold "Technician Shift Workbench" in `workspaces/technician-shift-workbench`. Omit `--environment-id` so it uses my Personal Developer Environment. Wait for my approval before running `ms app create`, then report `appId`, `environmentId`, and `repoType` from `ms.config.json`.
```

### Prompt 3 — Build the lean workbench UI

Shapes a focused starter UI ready for live Dataverse and M365 connectors in Lab 3.2.

```text
Inside `workspaces/technician-shift-workbench`, keep the Lab 3.1 UI lean and responsive (light/dark toggle, no throwaway mock equipment tables):
- Header with Shift Status pill (Day / Swing / Night), theme toggle, and placeholder operator badge.
- "Shift Checklist" tab with safety/equipment inspection toggles and handoff notes saved in `localStorage`.
- "Field Equipment Snapshot" tab as a clean placeholder card ready for <YOUR_SOLUTION_NAME> tables in Lab 3.2.
```

### Prompt 4 — Configure direct dev mode and start local player

Switches Vite to `direct` dev mode for connector-only apps, verifies the build, and launches the Local App Player.

```text
In `workspaces/technician-shift-workbench/vite.config.ts`, set `copilotManagedRuntime({ devMode: 'direct' })` so connector-only dev bypasses the local preview-database bootstrap. Run `npm run build` (0 errors), start `ms app dev` (`/dev`), and return my clickable Local App Player URL. Do not deploy to cloud yet.
```

## What to Expect & Approvals

- **Local-dev-first lifecycle:** `/create-app` builds the lean working UI and finishes on `ms app dev`, never silently deploying to production.
- **Why `devMode: 'direct'` in Labs 3.1–3.5:** `@microsoft/cmr-apps-vite-plugin` `1.0.3+` defaults to `devMode: 'localGateway'` (`?ms_localGatewayAppUrl=...`), which runs a Service Worker + preview-database handshake meant for Fabric/App State apps. Setting `devMode: 'direct'` avoids *"Development initialization failed. Database requests remain paused..."* on connector-only apps while keeping hot reload and live connectors fast.
- **Open the Local App Player URL** in your tenant's authenticated browser profile — **not** raw `http://localhost:5173/`.
- **Why Personal Dev Env is awesome here:** Even though your Personal Developer Environment starts **without Dataverse** (and is outside `<YOUR_SOLUTION_NAME>`), Lab 3.2 will bind live Dataverse tables from `<YOUR_ENV_ALIAS>` across environments! *(Want to host directly in a shared Managed Environment instead? Just supply its `EnvironmentId` GUID during plan approval — noting that non-admins need PPAC's **Allow app creation with CMR CLI** enabled on that environment.)*

## Verify It Worked

- [ ] `node --version` is `>=24.11.0`, `git --version` is `>=2.27.0`, and `ms --version` is `>=1.1.0`.
- [ ] `ms auth status` shows your intended lab Entra account.
- [ ] `workspaces/technician-shift-workbench/ms.config.json` exists with `appId`, `environmentId`, and `"repoType": "native"`.
- [ ] `vite.config.ts` uses `copilotManagedRuntime({ devMode: 'direct' })`, `npm run build` passed, and opening the Local App Player URL renders **Technician Shift Workbench** cleanly with hot reload.

## Troubleshooting

- **"Development initialization failed. Database requests remain paused because Preview data may have changed":** Ensure `vite.config.ts` passes `copilotManagedRuntime({ devMode: 'direct' })` and restart `ms app dev`. Only switch back to `devMode: 'localGateway'` in Lab 3.6 if you add Fabric BaaS or App State.
- **Node.js below `24.11.0`:** Upgrade Node 24 LTS (or re-run `.\Setup.cmd -Plugins "copilot-managed-runtime" -Prerequisites FromPlugins` from `danieag/power-platform-cmr-setup`).
- **First-run Git Credential Manager error (`GCM_INTERACTIVE=Never`) on a brand-new environment host:** Run `$env:GCM_INTERACTIVE='Always'; git fetch origin` once in an interactive terminal inside `workspaces/technician-shift-workbench` to cache Entra OAuth tokens for that environment hostname.
- **Unlicensed warning banner in Local App Player:** Running *any* CMR app (even locally via `ms app dev`) requires either a **Power Apps Premium** license or a **Copilot Credits spending policy selecting `Copilot Managed Runtime`** in Microsoft 365 Admin Center (`Copilot > Cost management`).

## Next Step

- Continue to **[Lab 3.2 — Cross-Environment Dataverse, M365 Connectors & Policy Preflight](02-cross-env-dataverse-and-connectors.md)** — connect your Personal-Env Managed App directly to live **`<YOUR_SOLUTION_NAME>`** Dataverse tables in **`<YOUR_ENV_ALIAS>`**!
