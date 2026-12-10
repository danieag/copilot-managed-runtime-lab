# Lab 3.4 — Sharing (`play` vs. `edit`), Cloning Existing Apps, Share Links & Ownership

> **Section:** 3 · CLI & SDK (Developer Track) | **Time:** ~12 min | **Track:** Developer | **Mode:** Standalone or Linked
> **Plugins & Skills:** `copilot-managed-runtime` (`/share`, `/share-link`, `/list-apps`, `/dev`, `/play`, `/deploy`), `ms` CLI (`clone`, `info`, `admin`)

## Goal

Master **every collaboration and sharing model** in Copilot Managed Runtime:
1. Inspect your accessible app catalog (`ms app list --permission edit` & `ms app info`).
2. Share an app with named colleagues for **Play** access vs. **Edit** access (and see how `edit` grants platform-managed Git access while staying completely independent from `play`).
3. **Hands-on "Connect to an Existing App" drill (`ms app clone`):** Practice the exact workflow a developer uses to take over or collaborate on an existing CMR app (including apps originally built in **Copilot Cowork** or **Copilot Studio**!) — finding its App ID, cloning into a clean folder, running `ms app dev`, making an edit on a branch, previewing, and deploying!
4. Create, inspect, and revoke a tenant-wide JIT **Share Link** (`/share-link`) and review admin ownership transfer (`ms admin add/remove owner`).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Inventory & metadata inspection (`/list-apps` + `ms app info`):** Lists all apps you have `edit` or `play` permission to across your tenant and retrieves exact `appId`, `environmentId`, and Git repository metadata.
2. **Named sharing (`play` vs. `edit` via `/share`):** Demonstrates `ms app share <email>` (default `play`) vs. `ms app share <email> --access edit` (which grants platform-managed Git push/clone access too!), verifying with `ms app share list --access edit` and showing how `ms app unshare --access edit` leaves `play` access untouched.
3. **Collaborating on an existing CMR app (`ms app clone`):** Clones **Technician Shift Workbench** by `--app <app-id>` into a fresh collaborator directory (`workspaces/shift-workbench-collab`), installs dependencies (`npm install`), launches `ms app dev`, pushes a small edit from the clone, previews it, and proves how `git pull` syncs both workspaces.
4. **Revocable org-wide Share Links (`/share-link`):** Creates a *People in your organization* JIT redemption link (`Microsoft App Reader`), inspects redeemers via `ms app share link list`, and cleanly revokes it (`ms app share link revoke` — which also strips role assignments from prior redeemers!).

## Visual Preview

![CMR Portal Share Dialog — Link Sharing Scope (People in Your Org vs. Only People Added) & Copy Link](../../docs/images/sec01-cmr-share-dialog.png)
![CMR Portal Share — Adding Specific People or Groups to an App](../../docs/images/sec01-cmr-share-add-people.png)
![Shared App First-Launch Connection Consent — Recipients Approve Each Connector Under Their Own Entra Identity](../../docs/images/sec03-cmr-connection-consent.png)

## Copy Prompt

> **How to run:** Run Prompts 1–5 one at a time — every permission or link change pauses for your explicit approval before executing.

### Prompt 1 — Inspect app access and sharing models

Read-only inspection of your App ID, current `play`/`edit` access lists, and how CMR's sharing tiers differ.

```text
Inside `workspaces/technician-shift-workbench`, run `/list-apps` (`ms app list --permission edit --json`), `ms app info --json`, and `ms app share list` for both `--access play` and `--access edit`. Summarize how named `play` access, named `edit` access (platform Git), JIT share links, and `ms admin` ownership transfer differ. Keep this read-only.
```

### Prompt 2 *(Optional)* — Practice named sharing

Grants and inspects `play` or `edit` access for a test colleague or security group, then optionally removes it.

```text
Inside `workspaces/technician-shift-workbench`, ask if I have a test colleague email or security group in my lab tenant. If yes, walk me through `/share` (`--access play` and/or `--access edit`), verify with `ms app share list`, and offer `unshare` — always asking explicit confirmation first. If not, show the exact commands and skip cleanly.
```

### Prompt 3 — Create and revoke a test share link

Tests an org-wide JIT redemption link end to end and cleans it up so tenant sharing stays tidy.

```text
Inside `workspaces/technician-shift-workbench`, use `/share-link`: ask my approval to run `ms app share link create`, inspect active links with `ms app share link list`, and then ask my approval to revoke the test link via `ms app share link revoke --link-id <id> --force`.
```

### Prompt 4 — Clone the app as a collaborator

Simulates a teammate (or developer taking over a Cowork/Studio app) cloning an existing CMR app into a fresh folder.

```text
From the repo root, find the `<appId>` of "Technician Shift Workbench" via `ms app list --permission edit` (or ask if I want to clone a Cowork/Studio app instead). Clone it into `workspaces/shift-workbench-collab` with `ms app clone --app <appId> workspaces/shift-workbench-collab`, run `npm install`, and start `ms app dev` (`/dev`).
```

### Prompt 5 — Push and preview a collaborator edit

Verifies a safe branch preview from the cloned workspace and lets you choose whether to deploy or clean up.

```text
Inside `workspaces/shift-workbench-collab`, create branch `feat/collab-test`, add a small "Last synced from clone" footer stamp, commit, push, and open its cloud Preview URL (`ms app play --mode preview --branch feat/collab-test --no-browser`). Then ask whether to merge and `/deploy` live or discard the branch and remove `workspaces/shift-workbench-collab`.
```

## What to Expect & Approvals

- **Every ACL change asks approval first:** `/share` and `/share-link` always display the exact principals or link IDs and wait for your explicit confirmation before mutating permissions.
- **Remember the golden rule — App sharing ≠ data sharing:** Sharing **Technician Shift Workbench** lets colleagues open the app UI, while Dataverse (`<YOUR_ENV_ALIAS>`), Outlook, Teams, and Office 365 Users still enforce each user's own Entra ID permissions (unless you use a Shared Connection or **Fabric BaaS** from Lab 3.6!).
- **Collaborating on Cowork / Copilot Studio apps:** Apps created in Copilot Cowork or Copilot Studio are native Git-backed CMR apps too — once the maker grants you `--access edit`, the exact `ms app list --permission edit` → `ms app clone --app <guid>` workflow in Prompt 4 lets you pull them straight into VS Code or GitHub Copilot!
- **GitHub-backed apps difference:** If an app uses `--repo <github-url>`, `ms app clone` does not apply — collaborators get repo access in GitHub and use standard `git clone <url>`.

## Verify It Worked

- [ ] `ms app list --permission edit` and `ms app info` surfaced your App ID and edit-access catalog cleanly.
- [ ] You tested `/share-link` end to end (`create` → `list` → `revoke`) and optionally practiced named `/share` (`play` / `edit`).
- [ ] `ms app clone --app <appId> workspaces/shift-workbench-collab` cloned the existing app, installed packages, and ran cleanly via `ms app dev` + branch cloud preview!

## Troubleshooting

- **Colleague can open the app but sees a Dataverse 403 / empty grid:** App sharing grants access to the CMR app, not Dataverse security roles — assign them a Dataverse Security Role in `<YOUR_ENV_ALIAS>` or ensure they are in the environment's Entra security group.
- **Guest (B2B) user can't open the app even when guest sharing is On:** Known platform limitation — B2B guest users cannot currently open CMR apps *(ETA for fix: December 2026)*.
- **`ms app clone` fails on macOS with a libcurl TLS 1.3 error:** Run `GIT_SSL_VERSION= ms app clone --app <app-id>` (setting `GIT_SSL_VERSION` to an empty string overrides the CLI's explicit TLS 1.3 flag while keeping encryption on).
- **`ms admin add owner` didn't update the Owner column in M365 Admin Center:** Known UI limitation — ownership access *does* transfer immediately for Git and maintenance, even though MAC `All apps` currently keeps showing the original creator.

## Next Step

- Continue to **[Lab 3.5 — Bring an Existing Web App (`/init-app`), Troubleshooting & Safe Cleanup](05-init-existing-app-troubleshoot-and-cleanup.md)** — learn how to onboard an existing non-CMR React/Vite app without overwriting its code!
