# Guide 5.4 — Admin Best Practices: Day-0 Defaults, 30/60/90-Day Playbook & RACI

> **Section:** 5 · Field Notes, Best Practices & Findings | **Time:** ~7 min read | **Track:** Findings | **Mode:** Concept & Best-Practice Guide
> **Plugins & Skills:** Microsoft Admin 101 Playbook (`Day 0`, `Before You Start`, `Review & Adjust Defaults`, `First 90 Days`, `FAQ`)

A distilled, practical guide to Microsoft's official **Admin 101 Playbook** for
Copilot Managed Runtime — built for Microsoft 365 administrators, Power
Platform administrators, security leads, and finance teams rolling out CMR
safely from Day 0 through Day 90 and beyond.

## 1. Mental Model: Think OneDrive, Not Shared Default Environment

If you already administer Microsoft 365, Copilot Managed Runtime follows the
exact same mental model as **OneDrive**:

- **Personal Environment = OneDrive:** Each maker automatically receives a private, isolated Managed Environment the first time they build an app — preventing apps from piling up in the tenant's hard-to-govern Default environment.
- **Environment Group = Device/Policy Group:** A flat (non-nested) collection of Managed Environments sharing one set of centrally published rules that environment admins cannot override.
- **Apps start private:** Every app stays private to its creator until explicitly shared — yet IT sees **100% of apps across the tenant** in **MAC → Apps → All apps** within ~15 minutes.

> [!IMPORTANT] Cowork HTML Files vs. Governed CMR Apps
> Apps built using Cowork's built-in **App skill** run on Copilot Managed Runtime and appear in **MAC → Apps → All apps** under your environment group rules. By contrast, plain HTML files Cowork saves to OneDrive are **NOT** CMR apps — they are governed only as ordinary OneDrive/SharePoint files and never appear in the CMR inventory. Encourage makers to use the App skill: **you can only govern what you can see!**

## 2. Three Principles & Nine Governance Areas (Day-0 Defaults vs. Adjustments)

Governance activates automatically the moment either (a) the first maker starts creating an app, or (b) an admin clicks **Set up governance** under **MAC → Apps → Overview** *(whichever comes first — once initialized, the button disappears)*.

![MAC Apps → Overview — App Governance Group Created & Tenant-Wide KPIs](../../docs/images/sec04-mac-apps-overview.png)
![MAC Content Security Policy — Built-In Microsoft-Managed Rule Warning (Editing Stops Automatic Updates)](../../docs/images/sec04-mac-csp-managed-banner.png)
![MAC Copilot → Cost Management — Enabling Copilot Managed Runtime in Your All-Users Spending Policy](../../docs/images/sec04-mac-spending-policy-cmr.png)

| Principle | Governance Area | Day-0 Default | Can Change? | Recommended Starting Stance |
| --- | --- | --- | --- | --- |
| **Safe by Default** | **Sign-in & Conditional Access** | Microsoft Entra ID checked before delivering any app code | **No** *(always on)* | Pair with your existing Entra Conditional Access policies. |
| **Safe by Default** | **Microsoft Purview Audit** | App creation, launch, share, quarantine & deletion logged (`519`) | **No** *(always on)* | Run a Day-1 smoke test: create, launch & delete a test app, then find all events in Purview! |
| **Safe by Default** | **Who Can Create Apps** | Cowork, Studio & Code = **On**; CLI = **Off** *(Env Admins bypass!)* | Yes | Pilot first: scope Copilot Studio to a pilot Entra Security Group (`pac admin`), gate Code via spending policy, keep CLI Off until a dev group is ready. |
| **Safe by Default** | **Where Apps Live** | Personal Managed Environment (Dataverse-free) in Default Env Group | Yes | Keep individual builders in the Default group on Day 1; create dedicated team Environment Groups only when real team demand emerges. |
| **Safe by Default** | **Connectors & MCPs** | Microsoft-curated allowlist (19 Entra connectors, 12 MCPs, escape-hatch actions blocked) | Yes | **Stay on Microsoft-curated policy** on the Default group — clicking *Edit this policy* permanently stops automatic Microsoft updates! Handle exceptions on a dedicated group. |
| **Safe by Default** | **Content Security Policy (CSP)** | Restrictive 15-directive CSP enforced (`connect-src 'self'`) | Yes | Keep enforced; allow only exact origins (never `*` wildcards); test production changes in **Report-Only** mode first! |
| **Govern at Scale** | **Sharing, Access & Licensing** | Private until shared; **Anyone in org** links = **On**; Guests = **Off** | Yes | **Decide your org-wide link stance on Day 1!** Start restrictive (named users/groups only) if you prefer reviewing apps before broad sharing. |
| **Govern at Scale** | **Inventory & Monitor** | `All apps` syncs in ~15 min; health metrics auto-collected; 0 alerts | Alerts: Yes | Create health alerts on important/widely shared apps and assign app owners to respond. |
| **Control & Productivity** | **Cost & Spending Policies** | Power Apps Premium OR CMR spending policy required to run | Yes | Create one **All users** baseline (`100 credits / US$1/mo`) — Premium holders use their license first automatically! |
| **Control & Productivity** | **Code, Build & Release** | Platform-managed Git; **External artifacts = Off** | External: Yes | Leave External Artifacts Off until security signs off on pipeline/artifact validation (required for Lovable & `--repo none` CI/CD). |

> [!WARNING] Three Separate Runtime Gates — Passing One Never Passes the Others!
> For any employee to open and use a CMR app, all three gates must be met:
> 1. **App Shared** (owner grants direct share, security group, or permitted org link — plus environment Entra security group if set),
> 2. **Data & Connection Access** (data owners grant access to SharePoint, Dataverse, SQL, etc.), AND
> 3. **Runtime License / Credits** (Power Apps Premium **or** inclusion in a MAC **Copilot Managed Runtime** spending policy).

## 3. Recommended RACI Ownership Matrix

Before changing settings, align Microsoft 365 admins, Power Platform admins, Security, and Finance on who owns each decision (`R` = Responsible, `A` = Accountable, `C` = Consulted, `I` = Informed):

| Governance Activity | Power Platform Admin | Billing Admin | AI Admin | Security Admin | AI / Global Reader |
| --- | --- | --- | --- | --- | --- |
| **Decide who can build** | **A/R** | R | C | C | I |
| **Routing & environment groups** | **A/R** | I | I | C | I |
| **Connector & CSP exceptions** | R | I | I | **A** | I |
| **Sharing & guest policy** | **A/R** | I | I | C | I |
| **Purview audit review** | C | I | I | **A/R** | I |
| **Spending policies & credits** | I | **A/R** | R *(edit only)* | I | I |
| **Inventory & Monitor alerts** | **A/R** | I | I | C | I |
| **Code, External Artifacts & release** | **A/R** | I | I | R | I |

*(Use Global Administrator only as a break-glass fallback; follow least privilege by placing help desk, reporting, and compliance reviewers on `AI Reader` or `Global Reader`.)*

## 4. Day-1 Checklist (~2 Hours) & 30 / 60 / 90-Day Rollout Plan

### Day-1 First Sitting (~2 Hours — Global Admin, or Power Platform Admin + Billing Admin)

<details open>
<summary>See the complete 10-step Day-1 Checklist</summary>

1. **Audit admin roles** — confirm at least one `Power Platform Admin` / `Global Admin` and move view-only staff to `AI Reader` / `Global Reader`.
2. **Review existing Power Platform routing first** (`PPAC → Tenant settings → Environment routing`) — remember an `Everyone` rule cannot be deleted once initialized and must always sit last in priority!
3. **Inspect the Default Environment Group** (`MAC → Apps → Settings → Environment groups`).
4. **Gate your pilot makers** — create a pilot Entra security group (`5–20` builders) and scope Copilot Studio app creation to it (`pac admin update-tenant-settings`).
5. **Confirm CLI creation is Off** (`PPAC → Copilot → Settings → Managed apps`) unless a developer group is ready.
6. **Confirm your sharing stance** — decide whether **Allow organization-wide sharing** stays On or starts Off (named users/groups only) on Day 1.
7. **Create your All-Users runtime baseline spending policy** (`MAC → Copilot → Cost management` — `100 credits / US$1/mo`, service = `Copilot Managed Runtime`).
8. **Run the live Purview Audit smoke test** — create, launch, and delete one test app, then confirm you can locate all events under Record Type `CopilotManagedRuntime` (`519`).
9. **Confirm MAC vs. PPAC boundaries** — use PPAC `Manage → Inventory` (Item type = `Copilot Managed Runtime`) whenever you need to see which exact environment hosts an app.
10. **Agree on your RACI ownership table** across M365, Power Platform, Security, and Finance.

</details>

### Phased 30 / 60 / 90-Day Rollout & Exit Criteria

- **Days 0–30 (Learn & Pilot):** Complete Day-1 checklist · pilot with `5–20` builders in one security group · keep default connector/CSP/sharing rules · create a health alert & review `All apps` weekly. **Exit criteria:** pilot apps running, Purview audit test passed, runtime spending policy active.
- **Days 31–60 (Harden Exceptions & Oversight):** Launch a formal intake form for connector & CSP exceptions · validate CSP changes in **Report-Only** mode · finalize org-wide & guest sharing stance · start monthly exception reviews. **Exit criteria:** exception process exercised at least once, sharing stance documented.
- **Days 61–90 (Scale Deliberately):** Expand creation security groups in waves · introduce separate Environment Groups for team/org apps only where warranted · document owner-handover & offboarding (see **[Guide 5.7](07-personal-env-lifecycle-and-monitor-export.md)**) · brief leadership on health, usage, and spend. **Exit criteria:** broader audience live, operating rhythm running, leadership briefed.

## 5. Ongoing Governance Operating Rhythm (Post-Day 90)

| Cadence | Operational Checks | Where |
| --- | --- | --- |
| **Weekly** | Scan `All apps` for unexpected locations/groups or unknown owners; triage triggered health alerts; review Copilot Credits consumption and `Request more` approvals. | `MAC → Apps → All apps`, `Monitor`, `Copilot → Cost management` |
| **Monthly** | Review connector & CSP exceptions, check for apps owned by departed employees, archive/delete unused apps, and spot-check Purview `519` audit trails. | Environment group rules, `All apps`, Microsoft Purview |
| **Quarterly** | Reassess defaults, admin role assignments, spending limits, and preview features/known-issue watchlist against Microsoft Learn updates. | Microsoft Learn + Section 5 Field Compendium |

## Related Official Microsoft Learn Sources

- [Admin 101 playbook overview](https://learn.microsoft.com/en-us/copilot/managed-runtime/guidance/admin-playbook/overview?view=o365-worldwide)
- [What's in place on day 0](https://learn.microsoft.com/en-us/copilot/managed-runtime/guidance/admin-playbook/day-zero?view=o365-worldwide)
- [Before you start on CMR governance](https://learn.microsoft.com/en-us/copilot/managed-runtime/guidance/admin-playbook/before-start?view=o365-worldwide)
- [Review and adjust the defaults](https://learn.microsoft.com/en-us/copilot/managed-runtime/guidance/admin-playbook/review-defaults?view=o365-worldwide)
- [Your first 90 days of CMR governance](https://learn.microsoft.com/en-us/copilot/managed-runtime/guidance/admin-playbook/first-ninety-days?view=o365-worldwide)
- [FAQ about Microsoft Copilot Managed Runtime](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/apps/faq-about-apps?view=o365-worldwide)
- [Copilot Managed Runtime licensing FAQ](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/apps/licensing-faq?view=o365-worldwide)
