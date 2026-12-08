# Lab 2.1 — Tenant & Workspace Setup for Lovable (Admin Prerequisites)

> **Section:** 2 · Lovable on CMR (Partner Track) | **Time:** ~15 min | **Track:** Lovable | **Mode:** Admin Setup & Verification
> **Plugins & Skills:** Microsoft Entra Admin Center, Power Platform Admin Center (PPAC), Lovable Workspace Admin

## Goal

Complete (or audit) the exact **one-time ~20-minute administrator setup**
required before makers can publish Lovable projects to Microsoft Copilot
Managed Runtime:
1. Consent to the **Lovable managed apps** Microsoft Entra enterprise application (`2679639a-43b1-48b5-add7-85cedd49f1fc`).
2. Enable both required Power Platform Admin Center (PPAC) toggles (**Allow app creation with CMR CLI** + **External artifacts in managed apps**) for either the **Default Environment Group** or a designated environment/group.
3. Validate corporate **network / firewall / proxy allowlists** so Lovable's embedded CMR preview loads cleanly.
4. Enable the **Microsoft Copilot Managed Runtime** connector inside your Lovable Business/Enterprise workspace.

## Prerequisites

- A Microsoft Entra role able to grant **tenant-wide admin consent** (e.g., Global Administrator or Cloud Application Administrator — see [Lab 4.1](../04-admin-governance/01-roles-routing-and-default-governance.md)).
- A CMR **Manage role** (**Power Platform Administrator** or **Global Administrator**) with access to [Power Platform admin center](https://admin.powerplatform.microsoft.com/).
- A **Lovable Business or Enterprise** workspace administrator (rolling out gradually; not available on Free or Pro plans).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Step 1 — Add `Lovable managed apps` in Microsoft Entra & Grant Admin Consent:**
   - **Option A (Entra App Gallery):** Open [`https://entra.microsoft.com`](https://entra.microsoft.com/) → **Identity → Applications → Enterprise applications → New application** → search **`Lovable managed apps`** *(IMPORTANT: pick **Lovable managed apps**, NOT `Lovable SSO`!)* → select **Sign up for Lovable managed apps** → connect in Lovable → tick **Consent on behalf of your organization** → **Accept**.
   - **Option B (Direct Admin Consent URL — zero Lovable account needed):** Replace `{tenant-id}` with your Entra Tenant ID and open:
     ```text
     https://login.microsoftonline.com/{tenant-id}/adminconsent?client_id=2679639a-43b1-48b5-add7-85cedd49f1fc
     ```
   - Verify afterwards in **Entra ID → Enterprise apps → All applications → Lovable managed apps → Security → Permissions** (and apply any Conditional Access or user assignment rules your org requires).
2. **Step 2 — Enable BOTH Required Settings in PPAC:**
   - Open [`https://admin.powerplatform.microsoft.com`](https://admin.powerplatform.microsoft.com/) → **Copilot → Settings → Managed apps** *(or **Manage → Environment groups → \<group\> → Rules**)*.
   - Enable **Allow app creation with the Copilot Managed Runtime command line interface (CLI)** for your target environment or environment group.
   - Enable **External artifacts in managed apps** for the **same** environment or environment group. *(Remember: publishing a rule at the environment-group level locks the setting for every environment in that group — no per-environment exceptions!)*
3. **Step 3 — Choose Default Environment Group vs. Designated Environment:**
   - **Auto-provisioned personal environments:** Enable both Step 2 toggles on the **Default Environment Group** and verify builders are allowed under **Settings → Tenant settings → Developer environment assignments**.
   - **Designated team environment (more control):** Enable both Step 2 toggles on your chosen environment (or its group), confirm makers can create/update apps there, and hand them the exact **Environment ID** GUID to paste into Lovable.
4. **Step 4 — Validate Network & Embedded Preview Requirements:**
   - Confirm firewalls/proxies allow: `lovable.dev` (and subdomains), `login.microsoftonline.com`, `*.powerapps.com`, `*.managedapps.cloud.microsoft`, `*.lovable.app`, and `*.lovableproject.com`.
   - Note that Lovable's editor embeds the live CMR preview in a frame — TLS inspection or browser policies blocking embedded third-party content cause a blank preview!
5. **Step 5 — Configure the Lovable Workspace:**
   - As a Lovable workspace admin, open **Connectors → Admin settings → App + chat connectors** → find **Microsoft Copilot Managed Runtime** and change **Who can create connections and clients** from `No one` / `Admins` to **`Admins`** or **`Editors & admins`** for approved makers.

## Visual Preview

![PPAC Copilot Managed Runtime Settings — External Artifacts & CLI App Creation Toggles](../../docs/images/sec04-ppac-managed-apps.png)

## Copy Prompt

> **How to run:** Paste this prompt into GitHub Copilot / Claude Code to run a safe, **read-only readiness & preflight audit** for Lovable on CMR (verifying your target environment GUID, tenant ID, consent URL, and connector baseline without modifying any tenant settings until you confirm!).

```text
Prepare a tailored, READ-ONLY Lovable + Copilot Managed Runtime Admin Readiness Checklist for my non-Production lab environment <YOUR_ENV_ALIAS> (make ZERO tenant mutations):

1. Resolve my lab tenant ID and target environment ID for <YOUR_ENV_ALIAS> (via `pac env who --json` / `ms auth status` / `power-platform-router` if installed) — never display secrets, and block Production environments.
2. Generate the exact ready-to-open Microsoft Entra admin consent URL for **Lovable managed apps** (`client_id=2679639a-43b1-48b5-add7-85cedd49f1fc`) using my non-Production tenant ID, and remind me to verify the app display name is "Lovable managed apps" (NOT "Lovable SSO").
3. Run `ms connector list --only-allowed --json` (if `ms` CLI is available) so I can see which Microsoft connectors (SharePoint, Outlook, Teams, Excel, Dataverse, etc.) are already permitted in my Default Environment Group vs. excluded by default (such as Dynamics 365 Business Central or SQL Server).
4. Print a concise 5-item verification checklist covering: (a) Entra admin consent, (b) PPAC "Allow app creation with CMR CLI", (c) PPAC "External artifacts in managed apps", (d) the 6 required network domains for embedded preview, and (e) Lovable Workspace Admin connector setting.
```

## What to Expect & Approvals

- **External supply-chain responsibility:** Enabling **External artifacts in managed apps** allows artifacts built outside Microsoft's build service to deploy into that environment/group — enable it only on environments approved for Lovable or CI/CD pipelines.
- **Conditional Access check:** Entra MFA and Conditional Access apply during initial sign-in/consent; afterwards Lovable refreshes tokens server-side from its infrastructure, so test location/device-based Conditional Access with a pilot maker before broad rollout.
- **No Lovable Business/Enterprise workspace yet?** You can still review the exact admin readiness checklist here and then explore the **Section 3 (CLI Developer)** and **Section 4 (Admin & Governance)** tracks!

## Verify It Worked

- [ ] **Lovable managed apps** (`2679639a-43b1-48b5-add7-85cedd49f1fc`) appears under **Entra ID → Enterprise apps → All applications** with tenant-wide admin consent granted.
- [ ] Both **Allow app creation with CMR CLI** and **External artifacts in managed apps** are enabled in PPAC for your chosen environment or environment group.
- [ ] Your approved target environment ID (or Default Environment Group policy) and corporate network allowlist are confirmed.
- [ ] Your Lovable workspace admin has enabled the **Microsoft Copilot Managed Runtime** connector for approved builders.

## Troubleshooting

- **Makers get "Need admin approval" when connecting from Lovable:** Consent was granted for a single user instead of the organization — open the admin consent URL or go to **Enterprise apps → Lovable managed apps → Permissions → Grant admin consent**.
- **App creation fails immediately from Lovable:** **Allow app creation with CMR CLI** is still Off on the target environment or environment group.
- **Preview works, but Publish fails:** **External artifacts in managed apps** is still Off on the target environment or environment group.

## Next Step

- Continue to **[Lab 2.2 — Build, Connect Microsoft Data & Preview in Lovable](02-build-connect-and-preview.md)** to create a CMR-targeted project in Lovable, connect your Microsoft work account, bind live Microsoft data, and test the embedded CMR host preview!
