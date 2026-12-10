# Lab 3.3 — Git Inner Loop: Branching, App Branding, Cloud Preview, Deploy & Rollback

> **Section:** 3 · CLI & SDK (Developer Track) | **Time:** ~12 min | **Track:** Developer | **Mode:** Standalone or Linked
> **Plugins & Skills:** `copilot-managed-runtime` (`/play`, `/deploy`), `ms` CLI (`set-setting`, `get-settings`, `build-status`)

## Goal

Master Copilot Managed Runtime's **Git-native release workflow** end to end:
customize app settings (`show-header` + custom `iconPath`), work safely on a
Git **feature branch**, push to your platform-managed Git repository (seeing
firsthand that `git push` updates source control & triggers **Secret Scanning**
but **never** alters the live app), validate your branch via a **cloud-hosted
Preview URL** (`ms app play --mode preview --branch ...`), promote to live with
`/deploy`, and practice a real **instant short-SHA rollback** (`ms app deploy
--commit <7-char-sha>`)!

## Lifecycle Diagram & Command Reference

```mermaid
flowchart LR
    A["1. Sign In\nms auth login"] --> B["2. Create or Init\nms app create (new)\nms app init (existing)"]
    B --> C["3. Local Inner Loop\nnpm install + ms app dev\n(+ optional connectors)"]
    C --> D["4. Branch & Push\ngit checkout -b feat/...\ngit push (Secret Scan)"]
    D --> E["5. Cloud Preview\nms app play --mode preview\n(on-demand build)"]
    E -->|Merge to main| F["6. Deploy Live\nms app deploy\n(stable Live URL)"]
    F <-->|"Instant Rollback / Roll Forward\nms app deploy --commit <7-char-sha>\n(Git history stays intact)"| G["Any Earlier Commit\n(V1_SHA / V2_SHA)"]
```

| Stage | Command(s) | What Happens |
| --- | --- | --- |
| **1. Sign in** | `ms auth login` | One-time Entra ID sign-in per machine; every CLI command reuses this identity. |
| **2. Create or Init** | `ms app create <dir>` *(new)* · `ms app init` *(existing)* | Registers the app and links a platform-managed Git repo (`ms.config.json`) without overwriting existing code on `init`. |
| **3. Local Dev Loop** | `npm install` → `ms app dev` | Runs Vite locally with hot reload through the **Local Play** URL (open in your tenant's Edge profile; allow Local Network Access if prompted). |
| **4. Add Data *(opt.)*** | `ms connector list` → `ms app add data-source` | Checks org DLP/ACP policy (`--only-allowed`) and generates typed models & services under `generated/`. |
| **5. Branch & Push** | `git checkout -b feat/...` → `git commit` → `git push` | Uploads commits to the platform Git repo & runs pre-push Secret Scanning. **Does not trigger a build or touch Live.** |
| **6. Cloud Preview** | `ms app play --mode preview [--branch <name>]` | Triggers an on-demand cloud build when opened (shows *Build in progress* → *Build complete / Refresh* or *Build failed*). Optionally pre-warm with `ms app build` or inspect logs via `ms app build-status --commit <sha> --show-log`. |
| **7. Deploy Live** | `ms app deploy` | Promotes a pushed commit to the governed, stable **Live URL** (`https://play.managedapps.cloud.microsoft/apps/<appId>`). |
| **8. Instant Rollback** | `ms app deploy --commit <7-char-sha>` | Re-points Live straight back to any earlier commit (e.g., `V1_SHA`) without deleting or rewriting newer commits in Git history! |

## How It Works (Step-by-Step & Skills Breakdown)

1. **App settings & branding (`ms app get-settings` / `set-setting` + `iconPath`):** Inspects effective settings, demonstrates toggling `--show-header`, and adds a custom PNG/SVG icon via `iconPath` in `ms.config.json` (which appears in `managedapps.cloud.microsoft` after deploy).
2. **Feature branch + Cloud Preview (`/play` → `ms app play --mode preview`):** Creates a branch (`feat/shift-banner-v2`), commits and pushes a visible UI enhancement, and opens the **on-demand cloud Preview URL** (`/branch/feat%2Fshift-banner-v2`) running under real Entra ID, Conditional Access, CSP, and DLP — while leaving production completely untouched!
3. **Secret Scanning safety check:** Explains how native Git blocks leaked credentials pre-push and how `.grs/secrets-allowlist.json` handles documented test-fixture false positives (without ever committing real secrets).
4. **Explicit Production Deploy (`/deploy`) + Short-SHA Rollback Drill:** Merges to `main`, runs `/deploy` (shared-connection `allowedActions` preflight → `npm run build` → Git push → explicit approval → `ms app deploy --commit <sha>`), records `v1` SHA, deploys a quick `v2` badge update, then rolls production instantly back to `v1` using a **7-char short SHA** (`ms app deploy --commit <v1-short-sha>`) and rolls forward again!

## Copy Prompt

> **How to run:** Walk through CMR's release lifecycle one action at a time — configure branding, preview a branch in the cloud, deploy V1 and V2, then practice an instant short-SHA rollback.

### Prompt 1 — Configure app settings, icon, and V1 baseline

Inspects app settings, wires a custom portal icon, pushes `main`, and records your `V1_SHA` baseline (no cloud deploy yet).

```text
Inside `workspaces/technician-shift-workbench`, run `ms app get-settings --json` and ask if I want to keep or toggle `show-header`. Add a clean icon at `public/contoso-workbench-icon.png` wired to `"iconPath"` in `ms.config.json`, commit and push `main` (`git push -u origin main`), and report the 7-character `V1_SHA`. Do not deploy yet.
```

### Prompt 2 — Push a feature branch and open cloud preview

Tests a UI change on a real cloud Preview URL while leaving production untouched, and reviews pre-push Secret Scanning.

```text
Inside `workspaces/technician-shift-workbench`, create branch `feat/shift-banner-v2`, add a subtle "Release v2 · Preview Verified" header badge, confirm `npm run build` passes, commit, and push the branch. Run `/play` (`ms app play --mode preview --branch feat/shift-banner-v2 --no-browser`), check `ms app build-status`, return the cloud Preview URL, and briefly note how pre-push Secret Scanning and `.grs/secrets-allowlist.json` work.
```

### Prompt 3 — Deploy V1 live

Promotes your baseline `main` commit (`V1_SHA`) to the stable live URL after explicit approval.

```text
Inside `workspaces/technician-shift-workbench`, deploy our baseline `main` commit (`V1_SHA`) using `/deploy`. Run the `allowedActions` preflight, verify `npm run build` and Git status, wait for my explicit approval before `ms app deploy --commit <V1_SHA>`, and return the stable live URL.
```

### Prompt 4 — Merge and deploy V2 live

Merges your previewed feature branch into `main` and deploys `V2_SHA` live after approval.

```text
Inside `workspaces/technician-shift-workbench`, merge `feat/shift-banner-v2` into `main`, push `main`, record the new 7-character `V2_SHA`, ask my explicit approval, and deploy `V2_SHA` live with `/deploy`.
```

### Prompt 5 — Practice instant short-SHA rollback

Reverts production directly to `V1_SHA` without losing Git history, then lets you roll forward again.

```text
Inside `workspaces/technician-shift-workbench`, ask my explicit approval to roll live back to `V1_SHA` (`ms app deploy --commit <V1_SHA>`). Verify the rollback succeeded with `V2_SHA` intact in Git history, ask whether to roll forward back to `V2_SHA`, and record the live URL, `V1_SHA`, and `V2_SHA` in `memory-bank.md`.
```

## What to Expect & Approvals

- **Pushing never changes live:** `git push` only updates source control. Preview URLs trigger an on-demand cloud build when opened (or via `ms app build`); live production changes **only** when you explicitly approve `ms app deploy`.
- **Dirty-tree protection:** `ms app deploy` (with no flags) targets local `HEAD` and fails with `exitCode: 2` if you have uncommitted changes or unpushed commits (`--force` only skips the warning — it never uploads uncommitted files).
- **Cached live refresh:** Right after redeploying (or rolling back), an open browser tab may initially serve the cached bundle until you click the app's refresh banner or hard-reload (`Ctrl + Shift + R`).
- **Delete/clean up the feature branch** anytime once merged (`git branch -d feat/shift-banner-v2`) — every commit SHA remains addressable forever in `git log`!

## Verify It Worked

- [ ] `ms app get-settings` reported app settings and `iconPath` was added to `ms.config.json`.
- [ ] Opening the branch **Preview URL** (`.../branch/feat%2Fshift-banner-v2`) rendered the `Release v2` badge in the cloud while the live URL was still un-deployed (or on `v1`).
- [ ] `/deploy` deployed `V1_SHA`, then `V2_SHA`, and returned the stable live URL (`https://play.managedapps.cloud.microsoft/apps/<appId>`).
- [ ] Rolling back with `ms app deploy --commit <V1_SHA>` (7-char short SHA) reverted live cleanly without losing `V2_SHA` in Git history!

## Troubleshooting

- **Branch preview shows older build first:** That's normal while the new commit builds on demand! Wait ~30–60s, check `ms app build-status --commit <sha> --show-log`, and press **Refresh** when the banner appears.
- **`SecretsScan` rejected a push:** Never allowlist a real secret — rotate it and remove it from commit history (`git commit --amend` / `git rebase`). For a genuine test-fixture false positive, add an exact `patternId` + `path` + `reason` entry in `.grs/secrets-allowlist.json` (`version: 1`).
- **Git push fails with `RepositorySize` / `FileCount` timeout (GitHub Issue #50):** Verify `node_modules/` and `dist/` are in `.gitignore` and not accidentally tracked in Git (`git ls-files node_modules`), then retry pushing.

## Next Step

- Continue to **[Lab 3.4 — Sharing (`play` vs. `edit`), Cloning Existing Apps, Share Links & Ownership](04-sharing-cloning-and-collaboration.md)** — learn how to share apps safely, grant edit access, and clone & edit an existing CMR app!
