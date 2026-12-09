# Guide 5.7 — Personal Environment Lifecycle, Offboarding Handover & Monitor Export API

> **Section:** 5 · Field Notes, Best Practices & Findings | **Time:** ~6 min read | **Track:** Findings | **Mode:** Concept & Best-Practice Guide
> **Plugins & Skills:** Personal Environment Lifecycle, `ms admin` Owner Reassignment, Power Platform Admin PowerShell, Monitor Metrics Export API *(Preview · OTLP JSON)*

Two critical Day-60+ operational topics every enterprise CoE needs before
scaling Copilot Managed Runtime broadly: **(1) what happens when a maker leaves
or an environment goes idle**, and **(2) how to export operational health
metrics beyond MAC Monitor's 30-day retention window**.

## 1. Personal Environment Inactivity Lifecycle (Dataverse-Free vs. Dataverse)

Personal environments auto-created for CMR apps start **without Dataverse** —
and their cleanup rules change dramatically if Dataverse is ever added!

| Environment State | Inactivity Cleanup Behavior |
| --- | --- |
| **Dataverse-Free Personal CMR Env** *(default)* | **NEVER deleted for inactivity.** The environment and its CMR apps remain indefinitely until an admin deletes them. |
| **Personal Env After Dataverse Is Added** *(manually, or via Power Apps / Automate / Copilot Studio routing)* | Enters standard Managed Developer Environment inactivity cleanup **(cannot be turned off!)**: **53d** warning email → **57d** second warning → **60d** disabled → **+7d & +11d** deletion warnings → **+15d** deleted (**7-day recovery window**). **Deleting the environment permanently deletes all CMR apps inside it!** |

> [!TIP] How to Keep a Critical Environment Alive
> Check the **Last activity** column (`PPAC → Manage → Environments`, refreshed
> daily). Automated runs (like a scheduled flow) count as activity — or click
> **Trigger environment activity** (before 60d) / **Re-enable environment**
> (after disable, before deletion) to reset the timer.

## 2. Preventative Practices (Before Anyone Leaves!)

When an employee's Entra account is deleted, **nothing happens automatically**
to their personal environment or CMR apps — yet apps depending on their
**personal OneDrive files** (retained only **30 days** by default!) or **shared
connections created under their personal credentials** will break for every
other user!

Adopt these 6 habits early:
1. **Assign a second owner** on business-critical apps (`ms admin add owner` or `ms app share <email> --access edit`).
2. **Host team-critical apps in a shared team Managed Environment** (`ms app create --environment-id <shared-env>`) rather than a personal environment.
3. **Store app data in team SharePoint sites / shared Dataverse**, never in a maker's personal OneDrive.
4. **Use per-user connections** by default; if a **shared connection** is needed, create it with a **team-managed account** scoped strictly to the app's data.
5. **Keep the Entra `Manager` attribute current** so IT knows who inherits abandoned apps (matching OneDrive manager handoff).
6. **Add CMR apps to your HR/IT offboarding checklist** *before* disabling or deleting the departing user's Entra account!

## 3. Departed-Owner Handover Runbook (5 Concrete Steps)

To safely transfer apps when a maker leaves, capture both the **departed user's
Entra Object ID** (emails often fail to resolve once an account is deleted!)
and the **new owner's Entra Object ID**:

![MAC App Detail Panel → Details — Capturing Exact Owner ID & App ID Before Running ms admin Handover](../../docs/images/sec04-mac-app-detail-ids.png)

<details open>
<summary>See the exact 5-step Handover Procedure & PowerShell / CLI Commands</summary>

1. **Step 1 — Inventory Apps & Hosting Environment:**
   - **MAC → Apps → All apps → Choose columns** → add **App ID** and **Owner ID** → filter by Owner → inspect **Usage**, **Monitor**, and **Data & tools** (block unused apps immediately!).
   - **PPAC → Manage → Inventory** (Item type = `Copilot Managed Runtime`) → add **Environment** & **Environment ID**, OR run PowerShell (`Microsoft.PowerApps.Administration.PowerShell`, Windows PowerShell 5.x):
     ```powershell
     Get-AdminPowerAppEnvironment -CreatedBy <departed-user-object-id> -EnvironmentSku Developer
     ```
2. **Step 2 — Grant New Owner Environment Admin Access:**
   - You cannot change the *owner* of a personal environment, so add the new owner as **Environment Admin** (non-Dataverse) or **System Administrator** (if Dataverse exists):
     ```powershell
     # Non-Dataverse personal environment only:
     Set-AdminPowerAppEnvironmentRoleAssignment `
       -EnvironmentName <environment-id> `
       -RoleName EnvironmentAdmin `
       -PrincipalType User `
       -PrincipalObjectId <new-owner-object-id>
     ```
   - *Reminder:* Environment routing will still route the new owner to their *own* personal environment when they build new apps — tell them the exact URL/ID of the handed-over environment!
3. **Step 3 — Reassign App Ownership (`ms admin` — Add New Owner FIRST!):**
   - Works from any folder (looks up the app across the tenant); applies to **platform-managed Git** apps only (manage GitHub repos in GitHub!):
     ```bash
     ms admin add owner <new-owner-email-or-object-id> --app <app-id>
     ms admin remove owner <departed-user-object-id> --app <app-id>
     ```
   - *For bulk offboarding:* Export the owner's filtered CSV from `MAC → All apps` and script `ms admin add/remove owner --force --json` (last-owner protection always blocks removing the final owner!).
   - **Known UI issue:** MAC `All apps` **Owner** column does **not** currently update after `ms admin` changes (it keeps showing the original creator). Verify access directly with the new owner and have them run `ms app share list --access edit` to prune stale editors!
4. **Step 4 — Protect Data, Shared Connections & Source Code:**
   - Move any files out of the departed user's **OneDrive** to a team SharePoint site and update the app.
   - Check `ms.config.json` for `sharedConnectionId` — if owned by the departed user, re-bind with `ms app add data-source` under a team-managed account and redeploy!
   - Back up source via `ms app clone --app <app-id>` (or `git clone` for GHEC) and back up Dataverse data if present.
5. **Step 5 — Delete the Personal Environment:** Once active apps are migrated or retired, delete the personal environment (**7-day recovery window**).

</details>

## 4. Exporting Operational Metrics Beyond 30 Days: Monitor Metrics Export API *(Preview)*

MAC `Apps → Monitor` retains daily aggregates for **~28–30 days**. For
long-term executive reporting, historical trend storage, or OpenTelemetry
pipelines (**Datadog**, **Splunk**, **Power BI**, or SIEMs), Microsoft provides
the **Monitor Metrics Export API (Preview)** on `https://api.powerplatform.com`
returning **OTLP JSON**:

![MAC App Detail Panel → Monitor — All 5 Live Operational Metrics & P75 Trend Chart](../../docs/images/sec04-mac-app-detail-monitor.png)

| API Parameter / Requirement | Authoritative Value / Rule |
| --- | --- |
| **Required Roles** | **Power Platform Admin**, **Global Admin**, or **AI Admin** *(Important: `Global Reader` and `AI Reader` CANNOT call the Export API!)* |
| **Product / Sub-Product Identifiers** | `resourceType = MicrosoftApp` · `resourceSubType = App` |
| **Supported `metricNames` (5)** | `microsoftapp.app_launch` · `microsoftapp.app_launch_count` · `microsoftapp.data_requests` · `microsoftapp.data_requests_latency` · `microsoftapp.time_to_interactive` |
| **Batch & Scope Limits** | **1–10 distinct App GUIDs** per request (`resourceIds`); **one environment per request** (separate calls per environment). |
| **Time Window** | Historical daily aggregates within the last **30 days** (`YYYY-MM-DD`); must be at least **1 full day old** (current-day & hourly metrics are not exported). |

> [!TIP] Historical Pull, Not Live Feed
> Schedule a daily export job (PowerShell 7 + PAC CLI token or Entra Service
> Principal via Power Platform API) into your own protected storage and build
> dashboards against your stored history — never query the export API live per
> dashboard view!

## Related Official Microsoft Learn Sources

- [Manage the lifecycle of personal environments](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/apps/personal-environments-lifecycle-copilot-managed-runtime?view=o365-worldwide)
- [Reassign app owners](https://learn.microsoft.com/en-us/copilot/managed-runtime/admin/apps/reassign-app-owners?view=o365-worldwide)
- [Export Monitor metrics with the Power Platform API (preview)](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/apps/monitor-export-metrics?view=o365-worldwide)
