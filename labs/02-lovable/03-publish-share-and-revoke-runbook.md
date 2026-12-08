# Lab 2.3 — Publish to CMR, Share, Govern in MAC & Revoke Access Runbook

> **Section:** 2 · Lovable on CMR (Partner Track) | **Time:** ~10 min | **Track:** Lovable | **Mode:** Publish + Admin Lifecycle Drill
> **Plugins & Skills:** **Lovable** Publish Experience, **CMR Portal** (`managedapps.cloud.microsoft`), **Microsoft 365 Admin Center (MAC)**, **Microsoft Entra ID**

## Goal

Complete the full production and governance lifecycle for a partner-built
Lovable app on Copilot Managed Runtime:
1. **Publish** the app from Lovable into your Microsoft tenant and verify its live URL.
2. **Share** the published app through [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/) (understanding how Lovable workspace sharing differs from Microsoft app sharing and data permissions).
3. **Verify unified IT oversight:** confirm the Lovable-built app appears identically alongside Cowork, Copilot Code, Copilot Studio, and CLI apps in **Microsoft 365 admin center → Apps → All apps**.
4. **Master the 6-step Revocation Runbook:** understand why deleting a Lovable project or revoking Entra consent stops *future* publishing without touching *already-deployed* apps — and how IT cleanly handles offboarding or incident response.

## Prerequisites

- A working CMR preview app in Lovable from **Lab 2.2** (with both PPAC toggles from **Lab 2.1** active).
- Access to [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/) and *(optional, for IT verification)* a Read-only or Manage role in [`https://admin.microsoft.com`](https://admin.microsoft.com/).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Publish from Lovable to CMR:**
   - Open Lovable's **Publish** dialog → under **Publish to**, select **Microsoft Copilot Managed Runtime** → confirm your connected Microsoft account and target Environment ID → click **Publish**.
   - Wait for **Publishing to Copilot Managed Runtime…** to finish, then click **View app** to open the live hosted URL and verify Entra ID sign-in and live connector operations.
   - Whenever you edit the project later in Lovable, click **Publish** again to push an updated external artifact to the same live app URL.
2. **Share from the CMR Portal (`https://managedapps.cloud.microsoft`):**
   - Publishing leaves the app private to you. Open [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/), locate your newly published Lovable app, and share it with intended colleagues or security groups (subject to your environment group's sharing rule).
   - Keep three sharing boundaries distinct:
     - **Lovable `Who can use it` (connection sharing):** controls which Lovable teammates can edit/publish that Lovable project (always using the connection creator's Microsoft identity!).
     - **CMR App Sharing (`managedapps.cloud.microsoft`):** controls who in Microsoft Entra can open and run the published app.
     - **Data Permissions (SharePoint / Dataverse / SQL):** enforced separately per signed-in user (or via a Microsoft shared connection).
3. **Verify Centralized Admin Oversight in MAC (`Apps → All apps`):**
   - Within ~15 minutes, open [`https://admin.microsoft.com`](https://admin.microsoft.com/) → **Apps → All apps** → search for **Contoso Equipment Request Tracker**.
   - Open its detail panel (**Details**, **Usage**, **Monitor**, **Data & tools**) to confirm IT has identical visibility, health metrics, **Block** (quarantine), and **Delete** controls for Lovable apps as for first-party Microsoft apps!
4. **Review the 6-Step Revoke Lovable Access Runbook (Read-Only Incident Plan):**
   - **Removing a project in Lovable ≠ deleting the CMR app!** To fully revoke Lovable access in an incident or offboarding event:
     1. **Entra Admin Center** (`entra.microsoft.com`) → **Entra ID → Enterprise apps → Lovable managed apps** → revoke consent or delete the enterprise app.
     2. Have Lovable workspace admins delete the corresponding Microsoft connections inside Lovable.
     3. **MAC → Apps → All apps** → **Block** or **Delete** already-deployed Lovable apps as needed.
     4. **PPAC** → review and clean up unused environments or connections.
     5. **PPAC → Copilot → Settings → Managed apps** → disable **Allow app creation with CMR CLI** and **External artifacts in managed apps** if no other approved workflow (like CLI or GitHub Actions CI/CD) needs them.
     6. **Microsoft Purview Audit** → search `UploadedCopilotManagedRuntimeAppBuild` and `DeployedCopilotManagedRuntimeApp` under Record Type `CopilotManagedRuntime` (`519`) for full deployment traceability!

## Visual Preview

![Microsoft 365 Admin Center — Centralized All Apps Inventory & Detail Panel Across All Creation Surfaces](../../docs/images/sec04-mac-app-detail-panel.png)

## Copy Prompt

> **How to run:** After publishing your app in Lovable, paste this prompt into GitHub Copilot / Claude Code to verify your published app via CLI (if installed) and generate a clean, team-ready **Lovable-on-CMR Governance & Revocation Runbook** (100% read-only — makes zero destructive changes!).

```text
Run a READ-ONLY post-publish verification and governance review for my Lovable app published to Microsoft Copilot Managed Runtime (do NOT delete or revoke anything!):

1. If global `ms` CLI is installed and signed in (`ms auth status`), run `ms app list --json` and check whether my newly published Lovable app ("Contoso Equipment Request Tracker") appears in my tenant app list along with its App ID, Environment ID, and play URL — and explain why `ms app clone` does NOT apply to externally built (`repoType: "none"`) Lovable apps.
2. Summarize the 3 separate sharing boundaries I need to communicate to makers and workspace admins: (a) Lovable workspace connection sharing ("Who can use it"), (b) CMR app sharing at managedapps.cloud.microsoft, and (c) underlying Microsoft connector data permissions & runtime licensing (Power Apps Premium vs. CMR Copilot Credits spending policy).
3. Produce a concise 6-step IT Revocation & Audit Checklist referencing the exact Entra enterprise app (`Lovable managed apps`, client ID `2679639a-43b1-48b5-add7-85cedd49f1fc`), MAC `Apps > All apps` Block/Delete controls, PPAC External Artifacts toggle, and Purview Audit (`CopilotManagedRuntime`, Record Type `519` — `UploadedCopilotManagedRuntimeAppBuild` & `DeployedCopilotManagedRuntimeApp`).
```

## What to Expect & Approvals

- **No platform-managed Git repo on Lovable apps:** Because Lovable builds artifacts externally and deploys via the external-artifact path, Lovable remains the project's authoring & source-control home (whereas first-party Cowork/Code/Studio/CLI apps use platform-managed or GHEC Git repos).
- **Licensing reminder for recipients:** Sharing the published Lovable app URL gives colleagues access to the app, not runtime billing coverage — every end user still needs **Power Apps Premium** or a **Copilot Managed Runtime** spending policy in MAC.

## Verify It Worked

- [ ] Your Lovable app published cleanly to **Microsoft Copilot Managed Runtime** and opened at its live hosted URL under Microsoft Entra ID sign-in.
- [ ] The app appears inside [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/) and supports CMR sharing controls.
- [ ] *(Admin check)* The app appears in **MAC → Apps → All apps** with its owner, environment group, and **Data & tools** dependencies.
- [ ] You reviewed the 6-step **Revoke Lovable access** runbook and understand why revoking Entra consent does not delete already-deployed apps.

## Troubleshooting

- **Publish rejected with external artifact error:** Verify **External artifacts in managed apps** is enabled in PPAC on the exact target environment or environment group shown in Lovable's Publish dialog.
- **Colleague opens the shared App URL and gets blocked or sees empty data:** Confirm (1) they have **Power Apps Premium** or a **CMR spending policy** in MAC, (2) they belong to the environment's Entra security group (if one is configured), and (3) they have permission on the underlying SharePoint list or Dataverse table.
- **A revoked Lovable integration still has running apps:** Expected — follow Step 3 of the revocation runbook (**MAC → Apps → All apps → Block / Delete**) to stop end-user access to already-deployed apps.

## Next Step

- **Section 2 · Lovable Partner Track complete!**
- Continue to **[Section 3 · CLI & SDK (Developer Track)](../03-cli-developer/README.md)** → **[Lab 3.1 — Prerequisites, Auth, Environment Choice & Local Scaffold](../03-cli-developer/01-prereqs-auth-env-and-scaffold.md)** to master full pro-code React/Vite development, Git previews, Fabric BaaS, telemetry, and CI/CD!
