# Lab 4.5 — Centralized App Inventory (`All apps`), Quarantine (Block/Unblock) & Owner Handover (`ms admin`)

> **Section:** 4 · Admin & Governance Track | **Time:** ~12 min | **Track:** Admin | **Mode:** Hands-On Inventory & Safe Reversible Drill
> **Plugins & Skills:** Microsoft 365 Admin Center (`Apps > All apps`), PPAC (`Manage > Inventory`), `ms admin` CLI (`add owner`, `remove owner`)

## Goal

Operate your organization's entire Copilot Managed Runtime app estate from
one pane of glass — and practice two real-world operational drills safely on a
**non-Production test app**:
1. **Centralized Inventory (`MAC → Apps → All apps` + `PPAC → Manage → Inventory`):** Discover every CMR app regardless of creation tool (Cowork, Code, Copilot Studio, Lovable, or `ms` CLI), customize columns, stack cumulative filters, inspect the **4-tab App Detail Panel**, and export CSV inventory.
2. **Incident Response Quarantine (`Block` → Verify → `Unblock`):** Practice blocking a test CMR app while preserving the app and its data, verify end-user launch is stopped, then cleanly unblock it!
3. **Owner Offboarding / Handover (`ms admin add/remove owner`):** Inspect and practice transferring platform-managed Git repository ownership safely (with built-in last-owner protection).

## Prerequisites

- At least **one** non-Production test CMR app deployed in your lab tenant (from Section 1, 2, or 3 — for example, **Technician Shift Workbench**).
- **Manage role** (`Power Platform Administrator` or `Global Administrator`) to perform the reversible Block/Unblock and `ms admin` handover drills *(Read-only roles can complete Step 1 inventory inspection cleanly!)*.
- Global `@microsoft/cmr-cli` (`ms >= 1.1.0`) signed in as an admin for Step 3 (`ms admin`).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Explore `MAC → Apps → All apps` (Central Estate View):**
   - Open [`https://admin.microsoft.com`](https://admin.microsoft.com/) → **Apps → All apps** → **Copilot Managed Runtime** tab *(note: integrated M365 add-ins sit on the separate **Integrated apps** tab; classic Canvas/Model-Driven/Code apps stay in PPAC)*.
   - Notice updates reflect within **15 minutes** of app creation/update/deletion.
   - Review summary cards (**Total apps**, **Blocked apps**), stack cumulative filter pills (**Owner**, **Status**, **Location**, **Environment group**), open **Choose columns** (add **App ID**, **Owner ID**, **Created by**, **Last modified on**), and test **Export** to CSV.
   - Click your test app to open the **4-tab App Detail Panel**:
     - **Details:** Core metadata + **Owner ID** + **Copilot Managed Runtime ID**.
     - **Usage:** Active usage metrics once traffic builds.
     - **Monitor:** The 5 operational health metrics + `+ New alert rule` shortcut.
     - **Data & tools:** Every connector, data source, and dependency bound to the app!
   - Also check **PPAC → Manage → Inventory** (filter Item type = `Copilot Managed Runtime`) whenever you need to map an App ID directly to its exact Power Platform Environment!
2. **Reversible Incident-Response Drill — `Block` & `Unblock` (Quarantine):**
   - From **MAC → Apps → All apps**, open the `...` context menu on your **test** app (never a live team app!) → select **Block**.
   - Try launching the test app's live URL in another tab — verify CMR displays a **blocked** status immediately while keeping the app and its underlying data intact!
   - Return to **All apps** → select **Unblock** to restore normal access *(this action also generates an `AdminSetQuarantineStateCopilotManagedRuntimeApp` record in Purview Audit for Lab 4.6!)*.
3. **Owner Handover via `ms admin add owner` / `remove owner`:**
   - When an app creator leaves the company, an admin transfers repository ownership of **platform-managed Git** apps without deleting the app:
     - `ms admin add owner --app <appId> <new-owner-email-or-object-id>`
     - `ms admin remove owner --app <appId> <departing-owner-email-or-object-id>`
   - Built-in safeguards: **last-owner protection** refuses to remove the final owner; accepts up to 100 unique principals per call (Service Principals require **Object ID**, not Client ID); only modifies repository owner assignments (app/contributor roles remain unchanged). *Known UI nuance:* MAC's `All apps` **Owner** column may still display the original creator even after Git & operational ownership transfers!

## Visual Preview

![MAC Apps → All Apps — Instant Reversible Block & Delete Context Menu](../../docs/images/sec04-mac-all-apps-block-menu.png)
![MAC App Detail Panel → Details — Owner ID, App ID, Location, Environment Group & Block/Delete Controls](../../docs/images/sec04-mac-app-detail-ids.png)
![MAC App Detail Panel → Connectors — Inspecting All 4 Connectors Used by Technician Shift Workbench](../../docs/images/sec04-mac-app-detail-connectors.png)

## Copy Prompt

> **How to run:** Paste this prompt into GitHub Copilot / Claude Code to inspect `ms admin` CLI flags, look up your test app's App ID, and walk safely through the inventory & owner-handover commands (asking explicit confirmation before any write!).

```text
Walk me through Copilot Managed Runtime inventory inspection and owner-handover operations for a test app in my non-Production lab tenant (ALWAYS ask explicit confirmation before running any `ms admin add/remove` mutation!):

1. Run `ms auth status`, `ms app list --json`, `ms admin add owner --help`, and `ms admin remove owner --help` to display my test CMR apps (with exact `appId` and `environmentId`) and verify the exact `ms admin` CLI flags in my installed CLI version.
2. Give me a step-by-step verification checklist for **MAC > Apps > All apps** (checking the 4 detail panel tabs: `Details`, `Usage`, `Monitor`, `Data & tools`, CSV Export, and cross-referencing `PPAC > Manage > Inventory`) plus a safe, reversible **Block → Verify Blocked → Unblock** quarantine drill on ONE non-Production test app I choose.
3. Show me the exact `ms admin add owner` and `ms admin remove owner` commands for transferring ownership of that test app to a colleague (or service principal Object ID), clearly noting last-owner protection, platform-managed Git scope, and the MAC Owner column caveat — and ask whether I want to keep this read-only or execute an owner-handover test right now!
```

## What to Expect & Approvals

- **Block vs. Delete:** Always **Block** first during security/compliance investigations — blocking stops end-user access immediately while preserving code, metadata, and data, and can be reversed with **Unblock**. **Delete** is permanent!
- **Purview Audit trail:** Every Block/Unblock (`AdminSetQuarantineStateCopilotManagedRuntimeApp`) and Delete (`DeletedCopilotManagedRuntimeApp`) is logged to Microsoft Purview Audit (`519`), which you can query directly in **Lab 4.6**!

## Verify It Worked

- [ ] You located your test CMR app in **MAC → Apps → All apps**, opened all 4 detail panel tabs (`Details`, `Usage`, `Monitor`, `Data & tools`), and tested **Choose columns** / filtering.
- [ ] You safely tested **Block** → verified the blocked user experience → clicked **Unblock** to restore your test app cleanly.
- [ ] You verified `ms admin add owner` / `ms admin remove owner` syntax and understand last-owner protection and offboarding workflow.

## Troubleshooting

- **Newly created app isn't showing in `MAC → Apps → All apps` yet:** Wait up to **15 minutes** and click **Refresh** — inventory syncs asynchronously.
- **`ms admin add owner` fails on a GitHub-backed or Lovable app:** `ms admin add/remove owner` applies to **platform-managed (`native`) Git** repositories only. For GitHub Enterprise Cloud apps, manage repository ownership in GitHub; for Lovable apps, manage workspace ownership in Lovable and app lifecycle in MAC.
- **I transferred ownership with `ms admin`, but MAC `All apps` still shows the old creator:** Known current UI behavior — operational and Git ownership *has* transferred immediately.

## Next Step

- Complete the track with **[Lab 4.6 — Optional: Operational Monitoring, Low-Latency Alerts & Microsoft Purview Audit (`519`)](06-monitoring-alerts-and-purview-audit.md)**!
