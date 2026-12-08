# Admin & Governance — Knowledge & Architecture Guide

Spend 5 minutes mastering the **Copilot Managed Runtime governance model**
before running Labs 4.1–4.6. Every rule below comes directly from Microsoft's
official administrator documentation across **Microsoft 365 Admin Center
(MAC)**, **Power Platform Admin Center (PPAC)**, **Microsoft Entra ID**, and
**Microsoft Purview**.

## 1. Two-Layer Security Model: Managed Host vs. Admin Controls

Every CMR app — regardless of whether a user built it in Cowork, Copilot Code,
Copilot Studio, Lovable, or the `ms` CLI — is protected by two complementary
layers:

1. **Built-in Managed Host Protections (Always On):**
   - **Entra ID SSO & permission check** before any code or asset is delivered (knowing an app URL alone never grants access).
   - **Sandboxed `<iframe>` runtime isolation** keeping host-managed auth tokens out of app code's reach.
   - **Browser-enforced 15-directive CSP** + **Connector proxy / ACP enforcement** (two separate communication paths: browser calls obey CSP; connector calls flow through host auth + ACP/DLP).
   - **Platform-managed Git build sandboxing + Pre-Push Secret Scanning** *(for `native` repos — not external GitHub or external-artifact uploads)*.
2. **Configurable Administrator Controls (IT Owned):**
   - Environment routing & environment groups, creation-surface gating, connector/MCP allowlists, CSP exceptions, sharing scope, Entra security groups, Copilot Credits spending policies, quarantine (`Block`), ownership transfer, alerts, and Purview auditing.

## 2. Admin Roles: Manage vs. Read-Only vs. Cost Management

Copilot Managed Runtime intentionally separates **App Governance roles**,
**Read-Only visibility roles**, **Cost Management roles**, and **Purview Audit
roles**:

> [!IMPORTANT] Power Platform Admin ≠ Billing Admin in MAC!
> The **Power Platform administrator** role has full Manage access to CMR in
> both MAC and PPAC, **but does NOT include `Copilot > Cost management` in
> MAC!** Microsoft recommends also assigning **Billing administrator** to Power
> Platform admins who manage Copilot Credits spending policies.

<details>
<summary>See more: Complete Role Matrix (Entra, Power Platform RBAC, Billing & Purview)</summary>

| Role | CMR Access | Admin Surfaces | Equivalent Power Platform RBAC | Notes |
| --- | --- | --- | --- | --- |
| **Power Platform administrator** | **Manage** (read/write) | MAC + PPAC | Power Platform owner | Primary CMR role; add **Billing admin** for Cost management |
| **Global administrator** | **Manage** (read/write) | MAC + PPAC + Cost | Power Platform owner | Full management across apps and billing |
| **Dynamics 365 administrator** | **Manage** (read/write) | **PPAC only** | Power Platform owner | Does not use MAC CMR blade |
| **AI administrator** | **Read only** (apps) | MAC | Power Platform reader | Can also **edit** existing spending policies (cannot create new ones) |
| **AI reader / Global reader** | **Read only** | MAC | Power Platform reader | Ideal for help desk, compliance reviewers & cost reporting |
| **Billing administrator** | Cost Management | MAC (`Cost management`) | — | Turns on usage-based billing and creates/edits spending policies |
| **License administrator** | Edit Spending Policies | MAC (`Cost management`) | — | Can edit existing spending policies, limits & alerts |
| **Audit Manager / Audit Reader** | Purview Audit | Microsoft Purview | — | Required (`Audit Logs` / `View-Only Audit Logs`) to search Record Type `519` — CMR admin roles do **not** replace this! |

*Power Platform RBAC for automation:* Use explicit **Power Platform RBAC** assignments (owner / contributor / reader scoped to tenant, environment group, or environment) for service principals and managed identities automating the Power Platform API instead of granting Entra admin roles. Note that explicit Power Platform RBAC does **not** grant MAC UI access.

</details>

## 3. Existing Power Platform Customers & Environment Routing Rules

Environment routing for Copilot Managed Runtime is **automatically enabled in
all tenants** and cannot be turned off — yet it is engineered **never to
override** existing Power Platform routing or policies:

| Existing Tenant Routing State | What CMR Does Automatically |
| --- | --- |
| **No routing configured** | Enables routing for CMR only; creates permanent **Everyone** catch-all rule + Microsoft-managed **Default environment group** with baseline rules. |
| **Routing enabled, no rules** | Auto-checks CMR in routing panel + adds catch-all rule placing new personal environments into the preconfigured default group. |
| **Routing rules with `Everyone` catch-all** | Preserves all existing environment groups & rules; layers CMR-specific settings (sharing, CSP, Fabric) onto each group. |
| **Security-group-scoped routing (no `Everyone`)** | Preserves scope! **Users outside those security groups are blocked from creating CMR apps** until an admin adds them to a routed group or adds an `Everyone` catch-all rule (which must always sit last in priority). |

> [!WARNING] Three Crucial Routing & Policy Gotchas
> 1. **`Environment Creation: Developer` tenant setting does NOT block CMR routing:** Automatic personal environments are governed by routing and creation-surface controls, not the manual developer-environment toggle.
> 2. **Personal CMR environments start Dataverse-free** (no auto-claim premium license needed while used only for CMR apps!). Adding Dataverse (or routing the user there from Power Apps/Automate/Copilot Studio) activates standard Dataverse/auto-claim rules.
> 3. **MAC `Apps > Settings > Environment groups` only shows routed groups:** If a developer deploys via `ms app create --environment-id` into a non-routed PPAC Environment Group, inspect and manage that group's ACP/DLP/CSP in **PPAC**!

## 4. Mixed ACP + Classic DLP Evaluation & Managed-Rule Trade-Offs

For existing environment groups, effective connector governance follows this
exact 4-row truth table:

| Group Has ACP? | **Advanced connector policies only** | Effective Connector Policy |
| --- | --- | --- |
| **No** | Off | Classic DLP policies apply *(or unrestricted if none — MAC UI may misleadingly show "no connectors allowed" when no ACP exists!)* |
| **No** | On | Classic DLP ignored → unrestricted |
| **Yes** | Off | **Both ACP AND classic DLP enforced — most restrictive wins** |
| **Yes** | On | **Only ACP enforced**; classic DLP ignored for environments in the group |

> [!WARNING] Taking Full Control Stops Microsoft Auto-Updates
> Clicking **Edit this policy** on the Microsoft-managed **Connectors and MCP
> servers** rule — or **Edit this rule** on **Allow Backend as a Service
> (Fabric)** — transfers ownership to your org and permanently stops automatic
> Microsoft baseline additions for that rule. Review this trade-off before
> customizing the Default Environment Group!
