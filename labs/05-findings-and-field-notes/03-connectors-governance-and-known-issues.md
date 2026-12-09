# Lab 5.3 — Connectors, Governance & Known Issues Field Compendium

> **Section:** 5 · Field Notes & Verified Findings | **Time:** ~10 min | **Track:** Findings | **Mode:** Read-Only Verification & Issue Watchlist
> **Plugins & Skills:** `@microsoft/cmr-cli` (`ms connector list`, `ms connector list-actions`, `ms feature status`), `microsoft/Copilot-Managed-Runtime` GitHub Issues

## Goal

Run a fast, **100% read-only live verification** of the most important
**connector policy behaviors, Fabric/AI limits, governance quirks, and open
public GitHub Issues** in Copilot Managed Runtime — so you know exactly what
your current tenant allows today vs. what requires an admin exception or
documented workaround!

### Verified Field Findings Covered

1. **Power BI DAX Actions Blocked in Default CMR ACP (`shared_powerbi`):**
   - In the Default Environment Group's CMR ACP, **22 of 24** Power BI actions are Allowed (Goals/Scorecards, `RefreshDataset`, `AddRows`, Export), while **`ExecuteDatasetQuery` and `ExecuteDatasetQueriesJson` are Blocked** — even though shared environments outside the default CMR ACP often allow both DAX actions!
   - *(Also note: the older Goals TypeScript compile error in `#14` is fixed in `@microsoft/cmr-cli >= 1.0.1`.)*
2. **Copilot Studio Connector Harness Boundary (`microsoft/Copilot-Managed-Runtime#16`):**
   - `shared_microsoftcopilotstudio` exposes 7 Allowed actions (`ExecuteCopilot`, `ExecuteCopilotAsyncV2`, and 5 evaluation actions) for **standard-harness** agents.
   - Invoking **modern / Microsoft Copilot harness** agents requires `ExecuteCopilotAsyncV2OnAgenticRuntime`, which is internal-only and not generated — use a `Web app` channel `<iframe>` + CSP `frame-src`, an `MCP`/`A2A` client channel wrapped in a Custom Connector/MCP server, or a standard-harness facade agent.
3. **Fabric BaaS + External GitHub Repo Sharing Block (`microsoft/Copilot-Managed-Runtime#45`):**
   - Even when `ms feature status --name fabric` is `Enabled`, `ms app add backend --provider fabric` enforces the environment group's **Allow Backend as a Service (Fabric)** rule live (`exitCode: 4` if Off).
   - Combining Fabric BaaS with an external GitHub repo (`--repo <url>`) currently **breaks app sharing** — always use **`repoType: "native"`** with Fabric BaaS!
4. **Connector-Only Local Dev (`devMode: 'direct'`) & CLI v1.1.0 JSON Behavior Values:**
   - `@microsoft/cmr-apps-vite-plugin` `1.0.3+` defaults to `devMode: 'localGateway'`; set `copilotManagedRuntime({ devMode: 'direct' })` for connector-only apps to prevent preview-database bootstrap errors.
   - `ms connector list-actions --json` uses `behavior: "Block"` (not `"Deny"`) in CLI v1.1.0.
5. **Governance & Platform Quirks:**
   - **Mixed ACP + Classic DLP:** MAC `Connectors and MCP servers` can display *"no connectors allowed"* on an existing group with no ACP even when classic DLP (or unrestricted access) actually applies.
   - **Guest (B2B) sharing:** Known limitation — B2B guests cannot open CMR apps even when the toggle is On *(ETA for fix: December 2026)*.
   - **Stale MAC Owner column:** After `ms admin add/remove owner`, access transfers immediately while MAC `All apps` may keep showing the original creator.
   - **No Purview audit for raw `git push`:** Purview `CopilotManagedRuntime` (`519`) audits 11 app lifecycle/share/quarantine events, not raw Git pushes.
   - **Public GitHub Issue Watchlist:** `#16` (Copilot Studio Agentic Runtime), `#17` (Deep links), `#18` (`ms app clone` macOS `GIT_SSL_VERSION=` workaround), `#20` (Dataverse connector ID `shared_commondataserviceforapps`), `#29` (GitHub connector SAML recovery), `#45` (Fabric + GitHub sharing), `#47` (App State attachment URI), `#49` (`shared_workiqmcp` SSE), `#50` (`RepositorySize` push timeout).

## Prerequisites

- Global `@microsoft/cmr-cli` (`ms >= 1.1.0`) signed into your non-Production lab tenant (`ms auth status`).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Live connector & ACP inspection (`ms connector list-actions --json`):** Queries your Personal Developer Environment's actual live policy status for `shared_powerbi`, `shared_microsoftcopilotstudio`, `shared_commondataserviceforapps`, `shared_a365copilotchatmcp` (Work IQ), and `shared_sql` — and optionally compares `shared_powerbi` against `<YOUR_ENV_ALIAS>` to see the Default Group vs. Shared Env DAX difference firsthand!
2. **CLI version & feature-gate probe:** Runs `ms --version` and `ms feature list` so you know which preview/experimental features (`fabric`, `state`) are active locally.
3. **Open GitHub Issues check (optional read-only):** Summarizes which public `microsoft/Copilot-Managed-Runtime` issues still apply to your installed CLI version and which workarounds to keep in your team's runbook.

## Visual Preview

![MAC Action-Level Connector Governance — Dataverse (Environment) with Granular Per-Action Toggles](../../docs/images/sec04-mac-acp-dataverse-actions.png)
![MAC Manage App Sharing — Organization-Wide & Guest User Sharing Toggles (Guest Launch Fix ETA Dec 2026)](../../docs/images/sec04-mac-sharing-rule.png)

## Copy Prompt

> **How to run:** Paste this prompt into GitHub Copilot or Claude Code to run a 100% **read-only** live policy & known-issues check against your CMR environment!

```text
Run a 100% READ-ONLY Connectors, Governance & Known-Issues Verification Check in my non-Production CMR tenant (make ZERO changes to any app, connector, or environment!):

1. Check `ms --version`, `ms auth status`, and `ms feature list`.
2. Run batched JSON connector policy probes against my CMR environment (inspecting `.items[]` where `behavior !== "Allow"` — note CLI v1.1.0 reports `"Block"`, not `"Deny"`):
   - `ms connector list-actions --connector shared_powerbi --json` (check whether `ExecuteDatasetQuery` and `ExecuteDatasetQueriesJson` are Blocked in my default CMR ACP, and if I have a separate shared environment `<YOUR_ENV_ALIAS>`, compare `shared_powerbi` there too!)
   - `ms connector list-actions --connector shared_microsoftcopilotstudio --json` (confirm `ExecuteCopilot` / `ExecuteCopilotAsyncV2` vs. Issue #16 standard vs. modern harness)
   - `ms connector list-actions --connector shared_commondataserviceforapps --json` (confirm unbound/bound actions Blocked by default)
   - `ms connector list --search workiq --json` and `ms connector list --search sql --json`
3. Present a concise **Live Tenant Findings Report** showing:
   - Exact Allowed vs. Blocked results from my environment,
   - The 4 highest-impact platform constraints to remember (Fabric + GitHub sharing `#45`, Copilot Studio modern harness `#16`, Guest B2B sharing limitation [ETA for fix: December 2026], and Power Platform Admin needing Billing Admin for MAC Cost Management), and
   - Exact workarounds for macOS `ms app clone` (`#18`), Dataverse connector binding (`#20`), and connector-only `devMode: 'direct'`.
```

## What to Expect & Approvals

- **100% read-only:** Queries connector metadata and feature flags only — modifies nothing in your tenant or local workspace.
- **Live truth beats stale notes:** Because CMR is actively evolving, running `ms connector list-actions --json` directly against your tenant always gives you the authoritative current state for your exact environment group.

## Verify It Worked

- [ ] `ms connector list-actions --json` returned live Allowed vs. Blocked results for `shared_powerbi`, `shared_microsoftcopilotstudio`, and `shared_commondataserviceforapps`.
- [ ] You verified whether `ExecuteDatasetQuery` is Blocked in your Personal Developer Environment's Default ACP vs. Allowed in a shared environment.
- [ ] You have a clear, public-safe checklist of current CMR workarounds and open `microsoft/Copilot-Managed-Runtime` GitHub issues (`#16`, `#17`, `#18`, `#20`, `#29`, `#45`, `#47`, `#49`, `#50`).

## Troubleshooting

- **Command fails with "Not logged in":** Run `ms auth login` once in an interactive terminal and confirm with `ms auth status`.
- **An issue listed here has since been fixed in a newer `@microsoft/cmr-cli` release:** Run `npm install -g @microsoft/cmr-cli@latest` and check the latest release notes & closed issues at [`github.com/microsoft/Copilot-Managed-Runtime`](https://github.com/microsoft/Copilot-Managed-Runtime/issues)!

## Next Step

- Continue into our **Concept & Best-Practice Reading Guides** (no CLI prompts needed!):
  - **[Guide 5.4 — Admin Best Practices: Day-0 Defaults, 30/60/90-Day Playbook & RACI](04-admin-best-practices-90-day-playbook.md)**
  - **[Guide 5.5 — Data Residency & EU Data Boundary for Copilot Studio App Building](05-copilot-studio-data-residency-and-eudb.md)**
  - **[Guide 5.6 — Lovable Enterprise Architecture, Governance & Partner Integration Guide](06-lovable-enterprise-governance-guide.md)**
  - **[Guide 5.7 — Personal Environment Lifecycle, Offboarding Handover & Monitor Export API](07-personal-env-lifecycle-and-monitor-export.md)**
