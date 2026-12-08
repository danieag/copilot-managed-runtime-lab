# Lab 5.2 — Environments, Git & ALM Field Findings

> **Section:** 5 · Field Notes & Verified Findings | **Time:** ~10 min | **Track:** Findings | **Mode:** Read-Only Verification & Diagnostic Lab
> **Plugins & Skills:** `@microsoft/cmr-cli` (`ms auth`, `ms app info`, `ms feature`, `ms app create/init`), Git & Git Credential Manager (GCM)

## Goal

Verify the **six most important Environment, Git, and ALM findings** observed
in real-world Copilot Managed Runtime deployments — so your developer and CoE
teams never get tripped up by silent auth failures, unexpected environment
targeting, or non-existent CLI flags!

### Verified Field Findings Covered

1. **Why CLI `--environment-id` Can Target Shared Environments Even When PPAC's Toggle Is Off:**
   - Maker portals (Cowork, Copilot Code, Copilot Studio) always create apps in the maker's auto-routed **Personal Developer Environment**.
   - **Only the `ms` CLI** (`ms app create/init --environment-id <id>`) lets developers target another Managed Environment.
   - PPAC's **Allow app creation with CMR CLI** setting is **Off** by default — **but Environment Admins bypass it automatically!** Always test team environments with a **non-admin developer account** before rollout.
2. **Tenant Default Environment Requires Literal `Default-<tenantId>` Prefix:**
   - Passing a bare tenant GUID to `--environment-id` fails with **`exitCode: 5`**; targeting the tenant Default environment requires `--environment-id Default-<tenantId>`.
3. **Git Credential Manager (GCM) Caches OAuth Tokens Per Environment Hostname:**
   - Every Power Platform environment serves native Git from its own hostname (`<env-prefix>.environment.api.powerplatform.com`).
   - First push to a brand-new environment inside a non-interactive coding-agent shell (`GCM_INTERACTIVE=Never`) fails with `fatal: Cannot prompt because user interactivity has been disabled.`
   - **One-time fix per new environment host:** Run `$env:GCM_INTERACTIVE='Always'; git fetch origin` in an interactive terminal. *(Note: Git for Windows bundles GCM; macOS/Linux users install GCM separately via `brew install --cask git-credential-manager`.)*
4. **`ms app create` vs. `ms app init` Initial Git Behavior:**
   - `ms app create` commits & pushes automatically when GCM is cached for that environment host.
   - `ms app init --repo native` writes `ms.config.json` and configures `origin`, leaving an **unborn local `main` branch** until your first `git commit` + `git push -u origin main`.
5. **No In-Place Environment Move & No Stage-Based ALM Yet:**
   - `ms app deploy` deploys strictly to the single `environmentId` in `ms.config.json` (defaults to local `HEAD`; dirty trees fail with `exitCode: 2`; **7-character short SHAs expand locally** for instant rollback!).
   - Stage-based ALM (`ms project` / `--deployment`) is **not** shipped in `@microsoft/cmr-cli` `1.0.x`/`1.1.x`. Teams promote today via: **(1) Shared Managed Env + Branches**, **(2) Re-host via `ms app init --environment-id <target>`** (new `appId` & URL; re-bind connections), or **(3) `--repo none` + GitHub Actions** (`External artifacts` enabled).
6. **Personal Environment Inactivity Lifecycle (`53 / 57 / 60 + 15 + 7`):**
   - Dataverse-free CMR personal environments are **never deleted for inactivity**.
   - Adding Dataverse activates standard developer-environment inactivity cleanup: **warnings at 53 & 57 days → disabled at 60 days → deleted 15 days later (7-day recovery window)**.

## Prerequisites

- Global `@microsoft/cmr-cli` (`ms >= 1.1.0`) and Git `2.27.0+` installed locally.
- Signed into a non-Production lab tenant (`ms auth status`).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Toolchain & GCM readiness probe:** Checks `node --version` (`>=24.11.0`), `git --version` (`>=2.27.0`), `git config --get credential.helper` (verifying `manager` / `manager-core`), `ms --version`, `ms auth status`, and `ms feature list`.
2. **Environment & `ms.config.json` inspection:** Checks your existing local CMR workspace (if present) via `ms app info --json` and `git remote -v` to show the exact per-environment Git hostname (`<env>.environment.api.powerplatform.com`) and verify whether `repoType` is `native`, `github`, or `none`.
3. **ALM promotion decision advisor:** Recommends the best promotion pattern for your team (**Shared Managed Env + Branches** vs. **Re-Host via `ms app init`** vs. **BYOB `--repo none` + GitHub Actions**) along with the exact `GCM_INTERACTIVE` bootstrap command for new environment hosts.

## Copy Prompt

> **How to run:** Paste this prompt into GitHub Copilot or Claude Code for a 100% **read-only** local Environment, Git Credential Manager, and ALM readiness check!

```text
Run a 100% READ-ONLY Environment, Git Credential Manager (GCM), and ALM Readiness Audit for Copilot Managed Runtime (make ZERO cloud changes and do NOT create or deploy any apps):

1. Check my local developer environment:
   - `node --version` (verify >= 24.11.0)
   - `git --version` (verify >= 2.27.0) and `git config --get credential.helper` (confirm `manager` or `manager-core` is active)
   - `ms --version`, `ms auth status`, and `ms feature list`
2. If `workspaces/technician-shift-workbench/ms.config.json` exists, run `ms app info --json` and `git -C workspaces/technician-shift-workbench remote -v` to show the exact environment-specific Git hostname (`*.environment.api.powerplatform.com`) and confirm `repoType`.
3. Summarize in a crisp reference card:
   - Why **Environment Admins** can run `ms app create --environment-id <guid>` even when PPAC's **Allow app creation with CMR CLI** is Off (and how to validate properly with a non-admin developer).
   - Why targeting the tenant Default environment requires the literal `Default-<tenantId>` prefix.
   - The exact one-time interactive command (`$env:GCM_INTERACTIVE='Always'; git fetch origin`) to cache Entra OAuth tokens whenever pushing to a brand-new environment hostname.
   - Which of the 3 real ALM promotion patterns (Shared Managed Env + Branches, Re-host via `ms app init --environment-id`, or `--repo none` + GitHub Actions) fits my team best.
```

## What to Expect & Approvals

- **100% read-only:** Only inspects local toolchain versions, Git config, and existing app metadata — makes zero writes to Git or Power Platform.
- **Non-admin test reminder:** If you're running these labs with a Global or Power Platform Admin account, remember that CLI environment-creation checks behave permissively for Environment Admins; always validate with a standard maker account before publishing developer onboarding docs.

## Verify It Worked

- [ ] `node`, `git`, `credential.helper`, `ms --version`, `ms auth status`, and `ms feature list` all checked cleanly.
- [ ] You understand why GCM caches credentials per `<env>.environment.api.powerplatform.com` hostname and how to fix `GCM_INTERACTIVE=Never` in one command.
- [ ] You know the exact differences between `ms app create` vs. `ms app init`, the `Default-<tenantId>` prefix rule, and the 3 real Dev → Test → Prod promotion patterns.

## Troubleshooting

- **`fatal: Cannot prompt because user interactivity has been disabled` on first push to a new environment:** Open a normal interactive terminal inside the app folder and run `$env:GCM_INTERACTIVE='Always'; git fetch origin` once to cache GCM credentials for that environment host.
- **`exitCode: 5` when passing `--environment-id <tenant-guid>` for the Default environment:** Prefix it with `Default-` (`--environment-id Default-<tenant-guid>`).
- **`exitCode: 2` on `ms app deploy`:** You have uncommitted files or unpushed local commits ahead of `origin/main` — commit and push first (`--force` only skips the safety check and never uploads uncommitted code).

## Next Step

- Continue to **[Lab 5.3 — Connectors, Governance & Known Issues Field Compendium](03-connectors-governance-and-known-issues.md)** to test live Power BI / Copilot Studio / Fabric gates and review the active public GitHub Issues tracker!
