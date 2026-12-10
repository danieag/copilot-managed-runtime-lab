# Lab 4.1 — Day-0 Governance, Admin Roles & Environment Routing Audit

> **Section:** 4 · Admin & Governance Track | **Time:** ~12 min | **Track:** Admin | **Mode:** Read-Only Admin Audit
> **Plugins & Skills:** Microsoft 365 Admin Center (MAC), Power Platform Admin Center (PPAC), Microsoft Entra ID, `pac` CLI

## Goal

Establish a rock-solid administrative baseline for Copilot Managed Runtime
without changing a single production setting:
1. Verify your organization's **Manage**, **Read-Only**, **Cost Management**, and **Purview Audit** role assignments (and understand how Entra roles map to **Power Platform RBAC**).
2. Inspect **Day-0 Default Governance** in **MAC → Apps → Overview** and **Apps → Settings → Environment groups**.
3. Cross-check **PPAC → Tenant settings → Environment routing** and **Manage → Environment groups** to confirm how personal environments are routed, whether an `Everyone` catch-all rule exists, and whether any non-routed team groups are managed exclusively in PPAC!

## Prerequisites

- Access to [Microsoft 365 admin center](https://admin.microsoft.com/) and [Power Platform admin center](https://admin.powerplatform.microsoft.com/) with at least a **Read-only** role (`Global Reader`, `AI Reader`, or `AI Administrator`) — or a **Manage** role (`Power Platform Administrator` or `Global Administrator`) for full visibility in both portals.
- *(Optional)* `pac` CLI signed into your non-Production lab tenant (`pac auth list`).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Audit Admin Roles (`Roles and responsibilities`):**
   - Check which admins hold **Manage** access (`Power Platform Administrator`, `Global Administrator`, `Dynamics 365 Administrator` [PPAC-only]), who should get **Read-only** access (`AI Reader`, `Global Reader`, `AI Administrator` — noting `AI Administrator` can also edit existing spending policies!), and whether your Power Platform admins also hold **Billing Administrator** so they can manage `Copilot > Cost management` in MAC.
   - Verify whether automation service principals use scoped **Power Platform RBAC** assignments (instead of tenant-wide Entra admin roles).
2. **Inspect Day-0 Governance in MAC (`Apps → Overview` & `Apps → Settings → Environment groups`):**
   - Open [`https://admin.microsoft.com`](https://admin.microsoft.com/) → **Apps → Overview**. If no CMR app exists in your tenant yet and governance hasn't been initialized, you will see **Set up governance** (selecting it initializes the Default Environment Group before the first maker creates an app; once initialized, the button disappears).
   - Open **Apps → Settings → Environment groups** → select the **Default environment group** and inspect its 5 rule categories: **Routing**, **Connectors and MCP servers**, **Sharing**, **Content security policy**, and **Backend as a Service (Fabric)**.
3. **Cross-Check Environment Routing & Non-Routed Groups in PPAC:**
   - Open [`https://admin.powerplatform.microsoft.com`](https://admin.powerplatform.microsoft.com/) → **Settings → Tenant settings → Environment routing**.
   - Verify **Copilot Managed Runtime** is checked (always on by design), check whether routing targets **Everyone** (must sit last in priority) or **specific security groups only** (which blocks unlisted makers from creating CMR apps!), and compare **PPAC → Manage → Environment groups** against MAC to identify any non-routed environment groups (where CLI apps deployed with `--environment-id` inherit PPAC rules rather than the Default Environment Group!).

## Visual Preview

![MAC Apps → Overview — App Governance Group Created, Inventory KPIs & Quick Links](../../docs/images/sec04-mac-apps-overview.png)
![MAC Default Environment Group — Routing, Connectors & MCPs, Sharing, CSP & Fabric BaaS](../../docs/images/sec04-mac-env-groups.png)
![PPAC Environment Groups — Default Routed Group vs. Non-Routed Team Groups & Environment Routing](../../docs/images/sec04-ppac-env-groups.png)

## Copy Prompt

> **Optional AI / CLI helper:** This lab is primarily a MAC and PPAC portal walkthrough. If you have `pac` or `ms` CLI installed, use this optional read-only prompt to inventory personal vs. shared environments in your lab tenant.

```text
Run a read-only CLI environment check for my non-Production lab tenant (make zero tenant changes):
1. Check `pac auth list` and `ms auth status` to confirm both point to my non-Production lab tenant.
2. Run `pac env list` and group environments into: (a) Dataverse-free CMR personal developer environments, (b) personal environments with Dataverse, and (c) shared Managed Environments. Flag any environments likely sitting outside routed Environment Groups.
```

## What to Expect & Approvals

- **100% read-only audit:** Neither the portal inspection nor the prompt modifies tenant routing, roles, or groups.
- **No accidental override of existing Power Platform governance:** If your tenant already had Power Platform routing rules or environment groups, CMR preserves them and layers CMR rules cleanly without replacing them.
- **Personal environments stay Dataverse-free initially:** Makers who only build CMR apps in their auto-provisioned personal environment do **not** trigger auto-claim premium licenses and do **not** get Dataverse until explicitly added or routed by Power Apps/Automate/Copilot Studio.

## Verify It Worked

- [ ] You verified who holds Manage, Read-Only, Billing, and Purview Audit roles in your lab tenant (and noted that Power Platform Admins need Billing Admin for MAC Cost management).
- [ ] You located **MAC → Apps → Settings → Environment groups** and reviewed the Default Environment Group's 5 rule areas.
- [ ] You cross-checked **PPAC → Tenant settings → Environment routing** and **Manage → Environment groups** to confirm routing scope (`Everyone` vs. security groups) and identify any non-routed groups.

## Troubleshooting

- **I don't see `Apps → All apps` or `Apps → Settings` in MAC:** Confirm your account has one of the 5 MAC-supported Entra roles (`Global Admin`, `Power Platform Admin`, `AI Admin`, `AI Reader`, or `Global Reader`) — remember `Dynamics 365 Admin` manages CMR from PPAC only!
- **A team environment group exists in PPAC but is missing from MAC `Apps → Settings → Environment groups`:** Expected! MAC only displays environment groups linked to an **Environment Routing** rule. Manage non-routed groups directly in PPAC (`Manage → Environment groups`).
- **Makers are blocked from creating CMR apps even though CMR routing is on:** Your tenant likely has pre-existing **security-group-scoped routing** without an `Everyone` catch-all rule — add pilot makers to a routed security group or add an `Everyone` rule at the lowest priority.

## Next Step

- Continue to **[Lab 4.2 — Governing All 5 App-Creation Surfaces (Cowork, Code, Studio, CLI & Lovable)](02-governing-creation-surfaces.md)** to learn the exact admin lever controlling each builder surface!
