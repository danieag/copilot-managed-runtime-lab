# Lab 5.1 — Cross-Surface Round-Trip Finding: Copilot Studio ↔ `ms` CLI ↔ Copilot Code

> **Section:** 5 · Field Notes & Verified Findings | **Time:** ~12 min | **Track:** Findings | **Mode:** Hands-On Verification Lab
> **Plugins & Skills:** **Copilot Studio Apps**, **Copilot Code**, `copilot-managed-runtime` (`/list-apps`, `ms app clone`, `/deploy`)

## Goal

Reproduce and internalize one of the most important real-world hybrid-development
findings in Copilot Managed Runtime: **how Copilot Studio, `ms` CLI, and Copilot
Code actually behave when sharing the exact same Managed App!**

### Key Verified Findings

1. **Creation Direction Matters (One-Way vs. Two-Way Editing):**
   - Apps created via **`ms app create` (CLI)** currently appear with a **disabled Edit button** in Copilot Studio's Apps list — makers cannot open them for chat/visual editing in Studio.
   - Apps created in **Copilot Studio first** **stay fully editable** in **both Copilot Studio AND Copilot Code** even after a pro developer clones, edits, commits, and deploys them via the **`ms` CLI**!
2. **Three Independent Versions Exist Simultaneously:**
   - **Live Deployed URL (`play.managedapps.cloud.microsoft/apps/<appId>`):** `ms app deploy --commit <sha>` deploys a **specific Git commit regardless of branch**! If a developer pushes to a feature branch (e.g., from a Git worktree) and deploys that commit without merging to `main`, **end users see the feature branch live while `origin/main` still points to the older commit!**
   - **Copilot Code:** Opens **`origin/main`** by default — and detects any pushed feature branch as an alternate version it offers to switch to!
   - **Copilot Studio:** Displays its own **local conversation draft** and does **not** automatically pull remote CLI commits on `main`.
3. **Full Studio → CLI → Studio Round-Trip Works Cleanly When You Sync `main`:**
   - Once the CLI commits are pushed/fast-forwarded to **`origin/main`**, simply tell Copilot Studio in the app's chat: *"This app was updated from CLI — please fetch and sync from the saved remote `main` branch."*
   - Copilot Studio fetches the remote into a safe staging folder (so local work isn't silently overwritten), summarizes the exact CLI commit diff, pulls the changes into its workspace, repairs its local Git history, restarts the live preview, and remains 100% editable!
4. **Minor UI Status Quirk After CLI Deploy:**
   - Even when `ms app deploy` has already published your latest commit to the live URL, Copilot Studio's chat/status banner may still describe the app as *"not published or shared"* until you click **Publish** inside Studio itself.

> **Golden Hybrid Pattern:** Whenever a team wants **both** Copilot Studio no-code iteration AND pro-code CLI / Copilot Code engineering on the same app: **(1) Create the app in Copilot Studio first → (2) Push CLI changes to `main` (never leave deployed commits only on a feature branch) → (3) Ask Copilot Studio to pull from the saved remote when switching back.**

## Prerequisites

- An app created in **Copilot Studio → Apps** (for example, from **[Lab 1.3](../01-maker-cowork-code-studio/03-copilot-studio-create-apps.md)**).
- Global `@microsoft/cmr-cli` (`ms >= 1.1.0`) signed into the **exact same tenant and account** (`ms auth status`), or Edit access granted by the Studio maker.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Clone the Studio-created app via `ms` CLI (`Prompt 1`):** Discovers the Studio-created app with `ms app list --permission edit`, clones it into gitignored `workspaces/studio-cli-roundtrip`, verifies `origin/main` baseline SHA, makes one tiny reversible heading edit (appending `(CLI-test)`), verifies `npm run build`, pushes straight to **`origin/main`** (no feature-branch drift!), and deploys live with `/deploy`.
2. **Verify Copilot Code & Live URL:** Confirms the live URL shows `(CLI-test)` immediately and opening the app in **Copilot Code** automatically loads the updated `origin/main` commit.
3. **Sync back into Copilot Studio (`Prompt 2`):** Returns to the app's **Copilot Studio** conversation (note that Studio initially still shows its pre-CLI draft!), pastes Prompt 2 asking Studio to check and pull remote updates from `main`, watches Studio diff & sync the CLI commit cleanly, and notes whether Studio's publish status still lags behind the CLI deploy!

## Visual Preview

![Copilot Studio Apps — Edit Button Disabled on Apps Created Outside Copilot Studio (CLI / Code / Cowork)](../../docs/images/sec05-studio-edit-disabled.png)
![Copilot Studio Apps — Edit Button Enabled on Apps Created in Copilot Studio (Even After ms CLI Commits & Deploys)](../../docs/images/sec05-studio-edit-enabled.png)

## Copy Prompt

> **How to run:** Run **Prompt 1** in your AI coding agent (GitHub Copilot / Claude Code) to clone, minimally edit, push to `main`, and deploy a Copilot Studio–created app — then paste **Prompt 2** back inside that app's **Copilot Studio** chat to complete the round-trip!

### Prompt 1 — Clone, Edit, Push to `main` & Deploy a Studio-Created App (Paste in GitHub Copilot / Claude Code)

```text
Let's verify the Copilot Studio → `ms` CLI → Copilot Studio round-trip cleanly on ONE non-Production app I created in Copilot Studio (always ask my explicit approval before pushing or deploying!):

1. Run `ms auth status` and `ms app list --permission edit --json`, and ask me to pick the exact `appId` of a test app I created in **Copilot Studio** (NOT a CLI-created app).
2. Clone it into gitignored folder `workspaces/studio-cli-roundtrip` using `ms app clone workspaces/studio-cli-roundtrip --app <appId>`, record the baseline `origin/main` commit SHA, and make sure we are directly on branch `main` (so `origin/main` stays in sync for Copilot Code and Copilot Studio!).
3. Make ONE tiny, reversible visual edit to a single visible page heading (appending ` (CLI-test)`), run `npm run build` (0 errors), commit cleanly to `main`, and ask my explicit approval to:
   - Push to `origin/main` (`git push origin main`), AND
   - Deploy live via `/deploy` (`ms app deploy --commit <new-sha>`).
4. After deployment succeeds, print the baseline SHA, new deployed SHA, and live URL so I can verify the `(CLI-test)` heading live — and remind me I can easily revert by removing ` (CLI-test)` and redeploying once our Studio round-trip check finishes!
```

### Prompt 2 — Pull the CLI Commit Back Into Copilot Studio (Paste in the App's Copilot Studio Chat)

*(Open the same app in **Copilot Studio → Apps** — notice it is still editable and still displays its local draft! Paste this prompt into Studio's chat pane:)*

```text
I think this app was updated from the CLI on the remote `main` branch. Please fetch the remote repository into a separate staging check first so local work isn't overwritten, show me what CLI commit(s) exist on `main`, and then pull the remote `main` changes into this workspace and restart the live preview.
```

## What to Expect & Approvals

- **Studio stays editable:** Unlike CLI-created apps (whose Edit button is disabled in Copilot Studio), your Studio-created app stays 100% editable in Studio after `ms app deploy`.
- **No silent overwrites:** Copilot Studio inspects the remote safely before syncing, reconciles its local Git history, and restarts the interactive preview showing your `(CLI-test)` update.
- **Expected status quirk:** Don't be surprised if Copilot Studio's summary says the app is not yet published/shared right after syncing — verify the live URL directly (which already serves the commit deployed by `ms app deploy`) or click **Publish** in Studio to synchronize Studio's badge too.

## Verify It Worked

- [ ] Your Copilot Studio–created app cloned cleanly with `ms app clone` and deployed the `(CLI-test)` edit via `ms app deploy`.
- [ ] Pushing to **`origin/main`** made the change immediately visible on the live URL AND when opening the app in **Copilot Code**.
- [ ] In **Copilot Studio**, the app remained editable, fetched and summarized your CLI commit from `main`, synced its preview to show `(CLI-test)`, and stayed editable for future prompts.

## Troubleshooting

- **I deployed from a feature branch (or Git worktree) and neither Copilot Code nor Copilot Studio shows my CLI change:** `ms app deploy --commit <sha>` deployed your feature-branch commit live without updating `origin/main`. Fast-forward/merge your commit onto `main` and run `git push origin main` (no redeploy needed if that exact SHA is already live!).
- **My CLI-created app (`Technician Shift Workbench`) has a disabled Edit button in Copilot Studio:** Confirmed current platform behavior — to enable dual editing in Studio + CLI, always start the app in **Copilot Studio first**, then clone via `ms app clone`.

## Next Step

- Continue to **[Lab 5.2 — Environments, Git & ALM Field Findings](02-environments-git-and-alm-findings.md)** to verify GCM per-host caching, Environment Admin CLI bypass, `Default-<tenantId>` targeting, and real promotion patterns!
