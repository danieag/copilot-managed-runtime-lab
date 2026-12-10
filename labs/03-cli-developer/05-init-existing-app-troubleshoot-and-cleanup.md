# Lab 3.5 — Bring an Existing Web App (`/init-app`), Troubleshooting & Safe Cleanup

> **Section:** 3 · CLI & SDK (Developer Track) | **Time:** ~10 min | **Track:** Developer | **Mode:** Standalone
> **Plugins & Skills:** `copilot-managed-runtime` (`/init-app`, `/dev`, `/troubleshoot`, `/report-issue`, `/delete-app`)

## Goal

Complete the core Copilot Managed Runtime developer lifecycle by mastering three
essential real-world skills:
1. **Onboard an existing web app (`/init-app`):** Register an existing React + Vite project onto CMR via `ms app init` **without scaffolding over its source code** (also demonstrating how `ms app init --environment-id <target>` is Pattern 1 for promoting an app into another environment!).
2. **Evidence-first diagnostics (`/troubleshoot` & `/report-issue`):** Learn how `/troubleshoot` diagnoses CLI, Git, CSP, and connector failures before escalating — and how `/report-issue` applies privacy scrubbing before ever drafting a GitHub issue.
3. **Safe two-confirmation teardown (`/delete-app`):** Cleanly soft-delete the temporary onboarded test app (`ms app delete`) while keeping **Technician Shift Workbench** untouched!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Create a tiny non-CMR Vite SPA fixture:** Builds a minimal standalone React + Vite status widget (`workspaces/existing-status-widget`) with **no** `ms.config.json` and **no** CMR SDK yet — simulating an existing internal web app, cloned sample (`CodeFlow`/`TaskManager`), or Lovable export.
2. **Non-destructive onboarding (`copilot-managed-runtime` `/init-app`):** Runs `ms app init --display-name "Contoso Shift Status Widget"` from the existing app root, preserving all source files, wiring `@microsoft/cmr-apps-vite-plugin` (`copilotManagedRuntime()`), verifying `npm run build`, and launching `ms app dev`. *(If the folder already had a Git `origin`, `/init-app` asks approval to preserve it under another remote name before rebinding `--repo native`.)*
3. **Diagnostic & reporting craft (`/troubleshoot` + `/report-issue`):** Demonstrates diagnosing a realistic scenario (e.g., a CSP `connect-src 'self'` violation or GCM auth error) using `/troubleshoot`, and reviews `/report-issue`'s privacy checklist without filing any issue.
4. **Safe app deletion (`/delete-app`):** Verifies the temporary widget app in `ms app list`, asks two explicit confirmations (never passing `--force` silently), deletes **only** `Contoso Shift Status Widget`, and removes `workspaces/existing-status-widget`.

## Copy Prompt

> **How to run:** Run Prompts 1–4 one at a time. **Technician Shift Workbench** stays completely untouched while you onboard, diagnose, and clean up a separate test widget.

### Prompt 1 — Create a standalone React + Vite widget

Creates a tiny plain web app with no `ms.config.json` or CMR packages yet, simulating an existing internal app.

```text
Create a minimal standalone React + Vite app in `workspaces/existing-status-widget` showing a single-screen "Contoso Shift Status Widget" (shift countdown and safety reminders) with NO `ms.config.json` and NO CMR packages yet. Confirm `npm run build` succeeds. Keep "Technician Shift Workbench" untouched.
```

### Prompt 2 — Onboard the existing app with `/init-app`

Registers the existing project onto CMR via `ms app init` without overwriting its code, then previews it locally.

```text
Inside `workspaces/existing-status-widget`, use `/init-app` to register this existing app onto CMR via `ms app init` without overwriting its UI. Show the onboarding plan for my approval first (native Git, `@microsoft/cmr-apps-vite-plugin` with `copilotManagedRuntime()`, and a quick note on promoting apps with `--environment-id`). Verify `ms.config.json`, run `npm run build`, start `ms app dev`, and return the Local App Player URL (do not deploy).
```

### Prompt 3 — Run a read-only diagnostics walkthrough

Uses `/troubleshoot` and `/report-issue` to build a quick reference checklist without filing any GitHub issue.

```text
Run a read-only `/troubleshoot` walkthrough summarizing what evidence to capture for: (a) a browser CSP `connect-src 'self'` block, (b) a 403 ACP connector block, and (c) a first-run Git Credential Manager error. Also list `/report-issue`'s privacy scrubbing rules without submitting any issue.
```

### Prompt 4 — Soft-delete only the temporary widget

Practices `/delete-app`'s explicit confirmation flow and verifies your main workbench app is unaffected.

```text
Use `/delete-app` (requiring my explicit confirmation) to soft-delete ONLY "Contoso Shift Status Widget" (`ms app delete`) and remove `workspaces/existing-status-widget`. Then run `ms app list` to confirm "Technician Shift Workbench" is still alive and healthy.
```

## What to Expect & Approvals

- **`/init-app` vs. `/create-app`:** Always use `/create-app` for greenfield templates and `/init-app` when code already exists. Never rerun `ms app init` inside an already-registered CMR app (`ms.config.json` already exists → use `/dev` or `/deploy`).
- **Existing remote safety:** If you ever run `/init-app` on a repo cloned from GitHub, the skill asks permission to rename the existing `origin` (e.g., to `upstream`) before running `ms app init --repo native` so no remote URL is ever lost.
- **Unborn `main` branch note:** Unlike `ms app create`, `ms app init --repo native` configures `origin` and `ms.config.json` without forcing an initial push — your first `git commit` + `git push -u origin main` populates the remote when you're ready to preview or deploy.
- **Two-step delete safety:** `/delete-app` never deletes without your explicit confirmation and never silently passes `--force`.

## Verify It Worked

- [ ] `/init-app` registered `workspaces/existing-status-widget` via `ms app init` while preserving its existing React UI and adding `ms.config.json` + `copilotManagedRuntime()`.
- [ ] The onboarded widget rendered live inside the Local App Player (`ms app dev`).
- [ ] `/troubleshoot` produced a concise evidence-first diagnostic reference without filing any public issue.
- [ ] `/delete-app` cleanly removed **only** `Contoso Shift Status Widget`, and `ms app list` still shows **Technician Shift Workbench**.

## Troubleshooting

- **`ms app init` reports SSR/server framework incompatibility:** CMR hosts browser-runnable SPAs (HTML/JS/CSS static output in `dist/`). Server-rendered frameworks (Next.js SSR, Express routes) require exporting a static SPA bundle before onboarding.
- **App folder sits inside a parent Git repo (like this labs repo!):** Always place standalone test apps inside gitignored `workspaces/<slug>/` so `ms app init` creates a clean independent Git repo without interfering with the parent repo's remotes.

## Next Step

- **Core CLI Developer Journey (`Labs 3.1–3.5`) complete!**
- Want to explore Ignite Preview features & pro-dev capabilities? Pick any of the optional deep dives:
  - **[Lab 3.6 — Optional: Fabric BaaS (Ignite Preview) & Built-in App State](06-optional-fabric-backend-and-app-state.md)**
  - **[Lab 3.7 — Optional: Work IQ, Copilot Studio, Power BI ACP & Shared Connections](07-optional-ai-connectors-and-shared-policies.md)**
  - **[Lab 3.8 — Optional: Enterprise GitHub Integration & GitHub Actions CI/CD](08-optional-github-and-cicd-actions.md)**
  - **[Lab 3.9 — Optional (Ignite Preview): Code-First Copilot Studio Agents (`msagent`)](09-optional-msagent-cli-copilot-studio.md)**
  - **[Lab 3.10 — Optional: Maker-to-Pro-Dev Handoff (Copilot Studio / Cowork / Code → `ms` CLI)](10-optional-maker-to-prodev-handoff.md)**
  - **[Lab 3.11 — Optional: App Telemetry (Application Insights), CSP Debugging & CLI Telemetry](11-optional-telemetry-app-insights-and-csp.md)**
  - **[Lab 3.12 — Optional: Shared Connections (`allowedActions` Proxy) & Official Samples](12-optional-shared-connections-proxy-and-samples.md)**
- Or advance to **[Section 4 · Admin & Governance Track](../04-admin-governance/README.md)** → **[Lab 4.1](../04-admin-governance/01-roles-routing-and-default-governance.md)**!
