# Lab 4.3 — Connectors & MCPs (ACP + Classic DLP), CSP, Sharing, Security Groups & Fabric BaaS

> **Section:** 4 · Admin & Governance Track | **Time:** ~15 min | **Track:** Admin | **Mode:** Policy Audit + Safe Reversible Drills
> **Plugins & Skills:** MAC (`Apps > Settings > Environment groups`), PPAC (`Manage > Environment groups`, `Data policies`, `Environments`), `ms connector` CLI

## Goal

Master the **five runtime security & data-governance rules** that protect
every Copilot Managed Runtime app in your tenant:
1. **Connectors & MCP Servers (ACP + Classic DLP):** Inspect the 19 Microsoft-curated Entra connectors, 12 first-party MCP servers, blocked escape-hatch actions, the **Edit this policy** trade-off, and the 4-row **Mixed ACP + Classic DLP (`ACP only`)** truth table.
2. **Content Security Policy (CSP):** Understand all 15 default directives, merge vs. replace-`'none'` semantics, **Report-Only mode** + violation reporting rollout, `connect-src` for Application Insights, and `frame-ancestors` for SharePoint embedding.
3. **CMR Sharing Controls:** Review **Allow organization-wide sharing** (On by default) and **Allow sharing with guest users** (Off by default + B2B known limitation; ETA for fix: December 2026).
4. **Environment Entra Security Group Isolation:** Understand how environment security groups operate independently from app sharing.
5. **Backend as a Service (Fabric):** Inspect the **Allow Backend as a Service (Fabric) for Copilot Managed Runtime** rule and its auto-sharing + licensing prerequisites.

## Prerequisites

- **Read-only** role to audit all settings (or **Manage** role to practice a safe, reversible adjustment on a **test Environment Group** — never alter a shared production group casually!).
- *(Optional)* Global `ms` CLI (`ms connector list` / `ms connector list-actions`) to verify effective runtime policy enforcement live from the developer's perspective!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Inspect Default Connectors, Actions & MCPs (`MAC → Apps → Settings → Environment groups → Default`):**
   - Open **Connectors and MCP servers** and review:
     - **19 Entra-only GA connectors** (SharePoint, OneDrive, Word, OneNote, Teams, Outlook, O365 Groups/Users/Mail, Planner, To Do, Bookings, Forms, Excel, Dataverse, Power BI, Azure Data Explorer, Viva Engage, Azure DevOps).
     - **12 first-party MCP servers** (Power Apps MCP, 8 Work IQ MCP servers, Fabric MCP, Microsoft Learn Docs MCP, Microsoft MCP Servers).
     - **Blocked escape-hatch actions** (open-ended *"Send an HTTP request"* actions, Excel *"Run script"*, Dataverse unbound/bound actions, and Power BI DAX queries in default ACP).
   - **Do NOT click `Edit this policy` blindly on the Default group!** Clicking **Edit this policy** switches from Microsoft-curated to full admin control and **permanently stops automatic Microsoft additions** for that rule. Prefer testing custom connector allowlists (like SQL Server or Business Central) on a dedicated team **Environment Group**!
2. **Cross-Check Mixed ACP + Classic DLP (`PPAC → Manage → Environment groups` & `Data policies`):**
   - For any existing environment group, check two flags: (a) does it have an **ACP**? and (b) is **Advanced connector policies only** On or Off?
   - Remember: when an existing group has **no ACP**, MAC's Connectors blade may misleadingly display *"no connectors allowed"* even though classic DLP (or unrestricted access) actually governs it!
3. **Master CSP Rollout (`Report-Only` → `Enforced`):**
   - Inspect the 15 default directives (`connect-src 'self'`, `script-src 'self' <platform>`, `frame-ancestors 'self' <platform>`, `worker-src 'none'`, etc.).
   - Remember the golden merge rule: custom values **merge with** defaults (e.g., `connect-src 'self' https://westus2.in.applicationinsights.azure.com`), **except** when a directive's default is `'none'` (like `worker-src`), where custom values **replace** `'none'`.
   - Always follow Microsoft's 3-step rollout: **Enforce in Dev/Test → Report-Only + reporting endpoint in Production → Enforce in Production** — and never use `*` wildcards or `'unsafe-inline'` for scripts!
4. **Inspect Sharing, Entra Security Groups & Fabric BaaS:**
   - **Sharing (`Manage app sharing`):** Group-level only (independent of Power Apps canvas/flow sharing). Note that turning on Guest sharing also exposes org-wide links to directory guests *(though B2B guest launch currently remains a known platform limitation — ETA for fix: December 2026)*.
   - **Environment Security Group (`PPAC → Manage → Environments → Edit → Security group`):** Acts as a hard boundary — a user must be BOTH in the environment's security group AND shared on the app to launch it.
   - **Fabric BaaS (`Allow Backend as a Service (Fabric)`):** Off by default; enabling allows Rayfin Fabric DBs (Lab 3.6) where sharing the app auto-shares the DB (requires Power BI Pro / PPU / Fabric Free + Copilot Credits). Remember editing this Microsoft-managed rule also stops auto-updates for that rule.

## Visual Preview

![MAC Default Environment Group — Connectors & MCPs, Sharing, CSP & Fabric BaaS Rules](../../docs/images/sec04-mac-env-groups.png)
![MAC Control Data Sources — Allowed Connectors & MCP Servers (64 Allowed vs. 1,472 Blocked)](../../docs/images/sec04-mac-acp-connectors.png)
![MAC Connector Catalog — Browsing 1,500+ Tenant Connectors Before Adding to an Environment Group](../../docs/images/sec04-mac-connector-catalog.png)
![MAC Action-Level Connector Governance — Dataverse (Environment) with Delete a Row Toggled Off](../../docs/images/sec04-mac-acp-dataverse-actions.png)
![MAC Content Security Policy — Built-In Microsoft-Managed Rule Banner & Edit Trade-Off Warning](../../docs/images/sec04-mac-csp-managed-banner.png)
![MAC Content Security Policy — All 15 Directives Expanded & Blocked-Content Report Toggle](../../docs/images/sec04-mac-csp-15-directives.png)
![MAC Manage App Sharing — Allow Organization-Wide Sharing & Guest User Sharing Toggles](../../docs/images/sec04-mac-sharing-rule.png)
![MAC Allow Backend as a Service (Fabric) for Copilot Managed Runtime (Preview)](../../docs/images/sec04-mac-fabric-baas-rule.png)

## Copy Prompt

> **Optional AI / CLI helper:** After reviewing the 5 Environment Group rules in MAC and PPAC above, run this optional read-only `ms connector` probe to verify live effective Allowed vs. Blocked actions in your CMR environment.

```text
Run a read-only `ms connector` policy verification against my CMR Personal Developer Environment (make zero admin changes):
1. Run `ms connector list --json` and summarize total Allowed vs. Blocked connectors.
2. Run `ms connector list-actions --connector <id> --json` for `shared_sharepointonline`, `shared_commondataserviceforapps`, `shared_excelonlinebusiness`, `shared_powerbi`, and `shared_sql`, flagging any `behavior !== "Allow"` actions (such as HTTP requests, Excel Run script, Dataverse unbound actions, and Power BI DAX queries).
3. Summarize the live results in one compact table comparing them against the Default Environment Group 19-connector baseline.
```

## What to Expect & Approvals

- **Live policy proof:** Comparing `ms connector list-actions` output against what you see in MAC/PPAC proves immediately that CMR enforces ACP at **design time, deployment time, and runtime**!
- **Propagation time:** Whenever an admin updates ACP, CSP, or Fabric BaaS rules on an environment group, allow several minutes before reloading apps or re-running `ms connector list`.

## Verify It Worked

- [ ] You inspected all 5 rules on the Default Environment Group in **MAC → Apps → Settings → Environment groups**.
- [ ] `ms connector list` and `ms connector list-actions` confirmed live Allowed vs. Blocked connectors and blocked escape-hatch actions in your environment.
- [ ] You understand the **Edit this policy** auto-update trade-off, the 4-row **Mixed ACP + Classic DLP** matrix, **CSP Report-Only** rollout, and the **Environment Security Group** boundary.

## Troubleshooting

- **MAC shows "no connectors allowed" on an existing Environment Group, yet apps still connect fine:** That group has no **ACP** configured yet — inspect **PPAC → Manage → Environment groups** (check `Advanced connector policies only`) and **Manage → Data policies** to see the real effective policy.
- **User is in the environment's Entra Security Group but still gets "access denied" on an app:** Environment Security Group membership grants access to the environment boundary only — the app owner still must **Share** the app with that user (and vice versa!).
- **CSP change didn't take effect immediately:** Wait several minutes for platform propagation, then hard-reload (`Ctrl + Shift + R`) and check Browser DevTools (`F12 → Console`).

## Next Step

- Continue to **[Lab 4.4 — Licensing & Copilot Credits Spending Policies (Build vs. Run Cost Control)](04-licensing-and-copilot-credits.md)** to design a safe, predictable FinOps model for makers and end users!
