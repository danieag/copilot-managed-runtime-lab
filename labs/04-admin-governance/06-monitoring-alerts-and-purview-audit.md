# Lab 4.6 — Optional: Operational Monitoring, Low-Latency Alerts & Microsoft Purview Audit (`519`)

> **Section:** 4 · Admin & Governance Track | **Time:** ~15 min | **Track:** Admin (Optional) | **Mode:** Optional Deep Dive (MAC Monitor + Purview)
> **Plugins & Skills:** Microsoft 365 Admin Center (`Apps > Monitor`), Microsoft Purview (`Solutions > Audit`), Office 365 Management Activity API

## Goal

Build production-grade **observability and security compliance** for Copilot
Managed Runtime across your tenant:
1. **MAC Operational Health (`Apps → Monitor`):** Explore all **5 preview health metrics**, understand 24-hour vs. 1-hour aggregation (28-day retention, P75 latency/TTI), and create a test **Alert rule** (comparing standard **24-hour** vs. **1-hour Low-Latency Alerts** and tenant rule caps).
2. **Microsoft Purview Audit Investigation (`CopilotManagedRuntime`, Record Type `519`):** Search and export real CMR audit events across all **11 documented operations** — correlating creation, deployment, sharing, link revocation, and quarantine actions (`Lab 4.5`) by `resource.app.id` and `telemetry_correlation.id`!

## Prerequisites

- **MAC Monitor & Alerts:** Read-only roles (`AI Admin`, `AI Reader`, `Global Reader`) can view metrics, alert rules, and triggered alerts; **Global Administrator** or **Power Platform Administrator** is required to create, edit, or delete alert rules.
- **Microsoft Purview Audit:** Requires the **`Audit Logs`** or **`View-Only Audit Logs`** role in Microsoft Purview (`Audit Manager` or `Audit Reader` role groups) + Purview Audit enabled in your tenant. *(Important: CMR admin roles do NOT replace these Purview roles!)*

## How It Works (Step-by-Step & Skills Breakdown)

1. **Inspect Operational Health Metrics (`MAC → Apps → Monitor`):**
   - Open [`https://admin.microsoft.com`](https://admin.microsoft.com/) → **Apps → Monitor** (or open any app in **All apps** → **Monitor** tab).
   - Review the **5 operational metrics** *(require runtime activity; unused apps show no data; 28-day retention for 24h aggregates; time metrics report **75th percentile / P75**)*:
     1. **App open success rate** (%)
     2. **Time to interactive (TTI)** (seconds, P75)
     3. **App session count** (distinct user sessions/day)
     4. **Data request success rate** (%)
     5. **Data request latency** (seconds, P75)
2. **Configure a Standard (24h) vs. Low-Latency (1h) Alert Rule:**
   - Select **`+ New alert`** → name consistently (e.g., `Lab – CMR – App Open Success < 90%`) → pick your test app → metric **App open success rate** → **Is Under** `90` → choose **Data review period** (`24 hours` vs. `1 hour`) → **Severity** (`High`/`Medium`/`Low`) → **Notification type** (`None` or `Email` up to 5 recipients/groups).
   - Know the operational limits & nuances:
     - **Tenant caps:** Up to **60 alert rules** total — **50** with a 24-hour review period (disabled rules don't count) + **10** Low-Latency 1-hour rules (**disabled hourly rules DO count** toward the 10-rule cap; max 1 hourly rule per app per metric!).
     - **Evaluation behavior:** 24-hour rules run an on-demand check immediately; 1-hour rules wait for the first full hour of activity and view a 24-hour hourly chart.
     - **Email senders & cadence:** 24h alerts come from `microsoft-noreply@microsoft.com`; 1h alerts come from `azure-noreply@microsoft.com` with 4-hour reminders (up to 7 days until resolved).
     - **Automation trigger:** Only **24-hour** alerts can currently trigger Power Automate via **Power Platform for Admins V2** (`When an alert fires`); 1-hour alerts cannot yet.
3. **Run a Forensic Audit Search in Microsoft Purview (`Solutions → Audit`):**
   - Open [`https://purview.microsoft.com`](https://purview.microsoft.com/) → **Solutions → Audit** → **Search**.
   - Select your UTC date range, set **Record types** = **`CopilotManagedRuntime`** (record type **`519`**, workload **`Copilot`**), and filter **Activities - operations names** using exact comma-separated operation names:
     - `CreatedCopilotManagedRuntimeApp`
     - `StartedCopilotManagedRuntimeAppBuild`
     - `UploadedCopilotManagedRuntimeAppBuild`
     - `DeployedCopilotManagedRuntimeApp`
     - `LaunchedCopilotManagedRuntimeApp`
     - `DownloadedCopilotManagedRuntimeAppContent` *(normal gateway asset serve on open — not necessarily an explicit file download!)*
     - `EditedCopilotManagedRuntimeAppPermission`
     - `CreatedCopilotManagedRuntimeAppShareLink`
     - `DeletedCopilotManagedRuntimeAppShareLink`
     - `AdminSetQuarantineStateCopilotManagedRuntimeApp` *(from your Lab 4.5 Block/Unblock drill!)*
     - `DeletedCopilotManagedRuntimeApp`
   - Run **Search**, open an event to inspect `copilotmanagedruntime.analytics.resource.app.id`, `enduser.principal_name`, `quarantine.state`, `permission.role`, `build.id`, and `telemetry_correlation.id`, and click **Export** for CSV evidence! *(For automated SIEM ingestion, pull Record Type `519` via the Office 365 Management Activity API. Note: raw `git push` events are not audited in Purview — use GHEC `--repo` if Git-level audit logs are required!)*

## Visual Preview

![MAC Apps → Monitor — Triggered Alerts, Alert Rules & + New Alert](../../docs/images/sec04-mac-monitor.png)
![MAC App Detail Panel → Usage — Daily Active Users & Daily Active Sessions (Last 28 Days)](../../docs/images/sec04-mac-app-detail-usage.png)
![MAC App Detail Panel → Monitor — All 5 Live P75 Operational Metrics & Trend Chart](../../docs/images/sec04-mac-app-detail-monitor.png)
![MAC Monitor → New Alert Rule — Selecting Any of the 5 Preview Metrics & Email Recipients](../../docs/images/sec04-mac-new-alert-rule.png)

## Copy Prompt

> **How to run:** Paste this prompt into GitHub Copilot / Claude Code to generate ready-to-paste **Microsoft Purview Audit search strings**, a **SIEM / SOC Incident Investigation Playbook**, and a recommended **MAC Monitor Alert Rule Starter Pack** (100% read-only!).

```text
Prepare a ready-to-use **Copilot Managed Runtime Monitoring, Alerting & Purview Audit Playbook** tailored to my lab tenant (100% read-only — make ZERO cloud changes):

1. Build a **Recommended Starter Alert Pack** for MAC **Apps > Monitor** (staying well within the 50 daily / 10 hourly tenant caps) covering:
   - Production availability (`App open success rate < 95%`, 1-hour Low-Latency vs. 24-hour standard),
   - Performance degradation (`Time to interactive > 5s` P75 / `Data request latency`),
   - Unexpected usage spike (`App session count`),
   including email allowlisting (`microsoft-noreply@microsoft.com` and `azure-noreply@microsoft.com`) and how MAC Monitor complements developer-side Application Insights (Lab 3.11).
2. Give me **3 copy-paste Microsoft Purview Audit (`CopilotManagedRuntime`, Record Type `519`) operation filter strings** ready to paste into Purview > Solutions > Audit > Activities - operations names:
   - **Lifecycle & Deployments:** `CreatedCopilotManagedRuntimeApp,StartedCopilotManagedRuntimeAppBuild,UploadedCopilotManagedRuntimeAppBuild,DeployedCopilotManagedRuntimeApp,DeletedCopilotManagedRuntimeApp`
   - **Access, Sharing & Quarantine Security Audit:** `EditedCopilotManagedRuntimeAppPermission,CreatedCopilotManagedRuntimeAppShareLink,DeletedCopilotManagedRuntimeAppShareLink,AdminSetQuarantineStateCopilotManagedRuntimeApp`
   - **Usage Investigation:** `LaunchedCopilotManagedRuntimeApp,DownloadedCopilotManagedRuntimeAppContent`
3. List the key JSON correlation fields (`resource.app.id`, `resource.environment.id`, `build.id`, `stage.name`, `permission.change_type`, `permission.role`, `share_link.id`, `quarantine.state`, `telemetry_correlation.id`) and remind my SOC team why raw `git push` events aren't in Purview (and when to pair with GHEC audit logs).
```

## What to Expect & Approvals

- **Non-real-time metrics & audit ingestion:** MAC Monitor aggregates hourly or daily (not real-time), and Purview Audit records have asynchronous ingestion latency (not instant) — allow some time after Lab 4.5 actions before expecting them in Purview Search.
- **No Azure subscription needed for MAC Monitor:** Platform health metrics and alerting work out of the box in MAC; add Azure Application Insights (Lab 3.11) only when you need custom traces, custom retention, or cross-app KQL joins.
- **Clean up test alerts:** Delete any temporary lab alert rules (especially **1-hour Low-Latency** rules, since disabled 1-hour rules still count toward the 10-rule tenant limit!).

## Verify It Worked

- [ ] You viewed **MAC → Apps → Monitor** (and an app's **Monitor** tab) and verified the 5 preview metrics and review-period selector.
- [ ] You understand the 50 (24h) + 10 (1h Low-Latency) alert rule limits, email senders, and why only 24h alerts trigger **Power Platform for Admins V2**.
- [ ] You ran (or prepared) a **Microsoft Purview Audit** search filtering Record Type **`CopilotManagedRuntime` (`519`)** across the 11 documented operations and inspected/exported event correlation properties.

## Troubleshooting

- **Monitor shows no metrics for my newly built lab app:** Monitor requires real runtime activity — open and interact with your published app, then wait for the next aggregation window (1h if a low-latency alert exists on that metric, or 24h by default).
- **I can't access Microsoft Purview Audit even though I'm a Power Platform Admin:** CMR admin roles do not grant Purview Audit permissions — have a Purview / Global Admin assign **`Audit Logs`** or **`View-Only Audit Logs`** (via `Audit Manager` or `Audit Reader` role groups).
- **Purview shows lots of `DownloadedCopilotManagedRuntimeAppContent` events when someone just opened the app:** Completely normal! That operation fires when the runtime gateway serves app content files during launch and does **not** mean the user manually downloaded a file.

## Next Step

- **Section 4 · Admin & Governance Track complete!**
- Don't miss **[Section 5 · Field Notes & Verified Findings](../05-findings-and-field-notes/README.md)** → **[Lab 5.1 — Cross-Surface Round-Trip: Studio ↔ CLI ↔ Copilot Code](../05-findings-and-field-notes/01-studio-cli-code-roundtrip.md)** for real-world quirks, workarounds, and verified field patterns!
