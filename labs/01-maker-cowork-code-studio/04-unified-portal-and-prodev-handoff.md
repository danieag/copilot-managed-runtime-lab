# Lab 1.4 — Unified Discovery (`managedapps.cloud.microsoft`) & Maker-to-Pro-Dev Handoff

> **Section:** 1 · Maker Track (Cowork · Code · Studio) | **Time:** ~10 min | **Track:** Maker | **Mode:** Portal Walkthrough + Optional CLI Bridge
> **Plugins & Skills:** **Copilot Managed Runtime Portal** (`managedapps.cloud.microsoft`), optional `copilot-managed-runtime` (`/list-apps`, `ms app clone`, `/dev`, `/play`, `/deploy`)

## Goal

Close the loop between **no-code creation** and **enterprise operations &
pro-code engineering**:
1. Visit Microsoft's single unified user landing page —
   **[`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/)** —
   and confirm that apps created in **Copilot Cowork**, **Copilot Code**, and
   **Copilot Studio** all live side by side with identical Entra ID sign-in,
   sharing dialogs, and governance.
2. Practice the **Maker-to-Pro-Dev Handoff** pattern: understand how a maker
   grants **Edit** access to a developer (or how you pull your own maker app
   into VS Code / GitHub Copilot via `ms app clone`) without exporting zips or
   rewriting a single line of code!

## Prerequisites

- At least **one** published CMR app from **Lab 1.1 (Cowork)**, **Lab 1.2 (Copilot Code)**, or **Lab 1.3 (Copilot Studio)**.
- *(Optional, for Step 2 CLI handoff)* Node.js `24.11+`, Git `2.27+`, and global `@microsoft/cmr-cli` (`ms`) signed into the same tenant (`ms auth status`) — or skip straight to **Section 2 (Lovable)** / **Section 3 (CLI Developer)**!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Unified End-User Discovery (`https://managedapps.cloud.microsoft`):** Open the Copilot Managed Runtime portal in your work browser profile. Notice that end users never need to know whether an app was built in Cowork, Copilot Code, Copilot Studio, Lovable, or `ms` CLI — every app they own or have access to launches from this one portal.
2. **Inspect Sharing & Access Controls in the Portal:** Open one of your published apps from the portal, inspect its sharing options (specific people, security groups, or revocable org link if enabled by your admin), and verify how runtime license/credit coverage works for recipients.
3. **Bridge to Pro-Dev (`ms app list --permission edit` → `ms app clone`):** Because every first-party maker app is backed by a real platform-managed Git repository (`ms.config.json` + React + Vite), a developer with **Edit** access can list it, clone it locally, test changes on a feature branch via a Cloud Preview URL, and redeploy live in place — covered hands-on right here (or in full detail in **[Lab 3.10](../03-cli-developer/10-optional-maker-to-prodev-handoff.md)**)!

## Visual Preview

![Copilot Managed Runtime Portal (managedapps.cloud.microsoft) — Cowork, Copilot Code & CLI Apps Together](../../docs/images/sec01-managedapps-portal.png)

## Copy Prompt

> **How to run:** First open [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/) in your tenant browser to verify your published maker app(s). Then *(optional — if you have `ms` CLI installed)* paste the prompt below into GitHub Copilot / Claude Code to inspect your maker-built app directly from the CLI!

```text
Verify the Maker-to-Pro-Dev bridge for the app(s) I just created in Copilot Cowork, Copilot Code, or Copilot Studio (read-only first — do NOT deploy or modify any live app without my explicit approval!):

1. Run `ms auth status` to verify I am signed into the same Entra tenant I used in the browser, then run `/list-apps` (`ms app list --permission edit --json`) to display every CMR app I have Edit access to — highlighting the app(s) I built in Section 1 alongside their App ID, environment ID, and play URL.
2. Ask me whether I want to:
   - (A) Stop here as a read-only verification and move on to Section 2 (Lovable) or Section 3 (CLI Developer Track), OR
   - (B) Clone one of my maker apps into `workspaces/maker-handoff-preview` using `ms app clone workspaces/maker-handoff-preview --app <appId>`, inspect its `ms.config.json` and `src/` folder, and preview it locally with `ms app dev` to prove it is a standard React + Vite CMR codebase!
```

## What to Expect & Approvals

- **Zero lock-in for maker prototypes:** An idea sketched in Cowork or Copilot Studio can be handed directly to engineering for branch protection, custom UI polish, Dataverse/Fabric integration, or CI/CD — keeping the **exact same App ID and Live URL**! *(Pro tip: Want **both** Copilot Studio AND `ms` CLI editing to stay active on the same app? See **[Lab 5.1 — Cross-Surface Round-Trip Finding: Studio ↔ CLI ↔ Copilot Code](../05-findings-and-field-notes/01-studio-cli-code-roundtrip.md)** — always create in Copilot Studio first, push CLI commits to `main`, and tell Studio to pull from the saved remote!)*
- **Read-only by default:** The prompt above inspects `ms app list` first and waits for your explicit choice before cloning anything locally.
- **No `ms` CLI installed yet?** No problem! Completing the `https://managedapps.cloud.microsoft` portal check completes Section 1 — you'll set up and verify the full CLI toolchain in **[Lab 3.1](../03-cli-developer/01-prereqs-auth-env-and-scaffold.md)**.

## Verify It Worked

- [ ] [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/) lists the published app(s) you built in Labs 1.1–1.3 and opens them cleanly under Entra ID sign-in.
- [ ] You verified the portal's **Share** panel and understand the separation between app sharing, data permissions, and runtime billing coverage.
- [ ] *(Optional CLI check)* `ms app list --permission edit` discovered your browser-created CMR app directly from the terminal.

## Troubleshooting

- **My newly published app doesn't appear at `managedapps.cloud.microsoft`:** Confirm you clicked **Publish** (not just auto-saved a draft) and that you are signed into `managedapps.cloud.microsoft` with the **exact same work account and tenant**.
- **Developer can open the app but can't run `ms app clone`:** `play` access only lets users run the app — grant the developer **`edit`** access (`ms app share <email> --access edit` or Edit permission in the portal) so they also receive platform-managed Git access.

## Next Step

- **Section 1 · Maker Track complete!**
- Continue to **[Section 2 · Lovable on Copilot Managed Runtime](../02-lovable/README.md)** → **[Lab 2.1 — Tenant & Workspace Setup for Lovable](../02-lovable/01-tenant-and-workspace-setup.md)**, OR jump straight into pro-code development in **[Section 3 · CLI & SDK (Developer Track)](../03-cli-developer/README.md)**!
