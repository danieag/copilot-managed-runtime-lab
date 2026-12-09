# Section 4 · Admin & Governance Track (MAC, PPAC, Entra & Purview)

Master **enterprise governance, security, cost control, and operations** for
every Copilot Managed Runtime app across your tenant — whether built in
**Copilot Cowork** (Section 1), **Copilot Code** (Section 1), **Copilot Studio**
(Section 1), **Lovable** (Section 2), or the **`ms` CLI** (Section 3) — across
**Microsoft 365 Admin Center (MAC)**, **Power Platform Admin Center (PPAC)**,
**Microsoft Entra ID**, **Microsoft Purview Audit**, **`pac admin`**, and
**`ms admin`**!

## Quick Facts

- **Audience:** Microsoft 365 Administrators, Power Platform Administrators, Security / Compliance Architects, FinOps / Billing Admins, and CoE Leads
- **Time:** ~75 min total across 6 modular labs (all designed for safe, non-Production read-only audits + reversible drills!)
- **Admin Surfaces:** **MAC** (`admin.microsoft.com` → `Apps` & `Copilot`), **PPAC** (`admin.powerplatform.microsoft.com`), **Entra** (`entra.microsoft.com`), **Purview** (`purview.microsoft.com`), `pac admin`, and `ms admin`
- **Companion Best-Practice Guides:** Pair these hands-on labs with our zero-CLI concept guides in Section 5 — **[Guide 5.4 (Admin 30/60/90-Day Playbook & RACI)](../05-findings-and-field-notes/04-admin-best-practices-90-day-playbook.md)**, **[Guide 5.5 (Copilot Studio Data Residency & EU Data Boundary)](../05-findings-and-field-notes/05-copilot-studio-data-residency-and-eudb.md)**, **[Guide 5.6 (Lovable Enterprise Governance)](../05-findings-and-field-notes/06-lovable-enterprise-governance-guide.md)**, and **[Guide 5.7 (Personal Env Offboarding & OTLP Monitor Export)](../05-findings-and-field-notes/07-personal-env-lifecycle-and-monitor-export.md)**!
- **Before You Start:** Read the 5-minute **[Admin & Governance Knowledge Guide](KNOWLEDGE.md)** to master the MAC vs. PPAC split, RBAC roles, and existing Power Platform customer rules

## What You'll Build (Visual Preview)

![MAC Apps → Overview — App Governance Group Created, Inventory KPIs & Environment Groups](../../docs/images/sec04-mac-apps-overview.png)
![MAC Apps → All Apps — Instant Reversible Block / Delete Quarantine Menu](../../docs/images/sec04-mac-all-apps-block-menu.png)
![MAC Apps → Settings → Default Environment Group — All 5 Day-0 CMR Governance Rules](../../docs/images/sec04-mac-env-groups.png)
![MAC Default Environment Group — Action-Level Dataverse Connector Controls (Delete a Row Off)](../../docs/images/sec04-mac-acp-dataverse-actions.png)
![MAC Default Environment Group — Content Security Policy (All 15 Directives & Blocked-Content Report)](../../docs/images/sec04-mac-csp-15-directives.png)
![MAC Copilot → Cost Management — Spending Policy with Copilot Managed Runtime Service Toggle](../../docs/images/sec04-mac-spending-policy-cmr.png)
![MAC Apps → Monitor — Live Per-App Telemetry (5 Preview P75 Metrics & + New Alert Rule)](../../docs/images/sec04-mac-app-detail-monitor.png)
![PPAC Copilot → Settings → Copilot Managed Runtime — External Artifacts & CLI App Creation Controls](../../docs/images/sec04-ppac-managed-apps.png)

## Where Each Governance Control Lives (MAC vs. PPAC)

| Governance Area | **Microsoft 365 Admin Center (MAC)** | **Power Platform Admin Center (PPAC)** |
| --- | --- | --- |
| **Day-0 Setup & Environment Routing** | `Apps > Overview` · `Apps > Settings > Environment groups` *(routed groups)* | `Tenant settings > Environment routing` · `Manage > Environment groups` *(all groups)* |
| **Creation Surface Controls** | Cowork (`Copilot > Settings > View all > Build apps in Copilot`) · Code access and spending policy (`Copilot > Code > Overview`) | CLI Creation & External Artifacts (`Copilot > Settings > Copilot Managed Runtime`) · Copilot Studio (separate tenant settings via `pac admin`) |
| **Connectors & MCPs (ACP / DLP)** | Routed Environment Groups (*Connectors and MCP servers*) | **All** Environment Groups (*ACP* + *ACP only*) + classic DLP (`Manage > Data policies`) |
| **CSP, Sharing & Fabric BaaS** | Primary UI (`Apps > Settings > Environment groups`) | Group Rules (`Manage > Environment groups > Rules`) + Environment Security Groups |
| **Licensing & Copilot Credits** | **Primary** (`Copilot > Cost management` — runtime CMR policies + Cowork/Code + migrated MCS) | Copilot Studio build capacity for environments not yet moved to MAC (`Manage capacity`) |
| **Inventory, Block/Delete & Health** | **Primary** (`Apps > All apps` · `Apps > Monitor` · Alerts) | `Manage > Inventory` (Item type = `Copilot Managed Runtime`) + Power Platform for Admins V2 triggers |

## Chapters

| Chapter | Topic | Time | Focus & Surfaces |
| --- | --- | --- | --- |
| [Guide](KNOWLEDGE.md) | **Admin & Governance Knowledge Guide** *(Read before 4.1!)* | ~5 min | Managed Host vs. Admin Controls, MAC vs. PPAC, Entra vs. Power Platform RBAC & Migration Rules |
| [4.1](01-roles-routing-and-default-governance.md) | Day-0 Governance, Admin Roles (MAC/PPAC/RBAC) & Environment Routing | ~12 min | Entra Roles, Power Platform RBAC, MAC `Apps > Overview`, PPAC Routing & Default Env Group |
| [4.2](02-governing-creation-surfaces.md) | Governing All 5 Creation Surfaces (Cowork, Code, Studio, CLI & Lovable) | ~15 min | MAC Cowork toggle, Code spending policy, `pac admin` MCS settings, PPAC CLI/External Artifacts & Lovable |
| [4.3](03-connectors-csp-sharing-and-fabric.md) | Connectors & MCPs (ACP + DLP), CSP, Sharing, Security Groups & Fabric BaaS | ~15 min | 19 Connectors, 12 MCPs, Mixed ACP/DLP matrix, 15-directive CSP (Report-Only), Sharing & Fabric |
| [4.4](04-licensing-and-copilot-credits.md) | Licensing & Copilot Credits Spending Policies (Build vs. Run Cost Control) | ~12 min | MAC `Copilot > Cost management`, Baseline (100 cr) + Cohort (1,000 cr) policies, Tie-breakers & Credit Requests |
| [4.5](05-inventory-quarantine-and-owner-handover.md) | Centralized Inventory (`All apps`), Quarantine (Block/Unblock) & Owner Handover | ~12 min | MAC `Apps > All apps`, 4-tab Detail Panel, Safe Block/Unblock drill & `ms admin add/remove owner` |
| [4.6](06-monitoring-alerts-and-purview-audit.md) | **Optional:** Operational Monitoring, Low-Latency Alerts & Purview Audit (`519`) | ~15 min | MAC `Apps > Monitor` (5 metrics, 24h vs. 1h Low-Latency Alerts) + Purview Audit `CopilotManagedRuntime` (11 ops) |

---

Start with the **[Admin & Governance Knowledge Guide](KNOWLEDGE.md)**, then jump into **[Lab 4.1 — Day-0 Governance, Admin Roles & Environment Routing](01-roles-routing-and-default-governance.md)**!
