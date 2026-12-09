# Guide 5.6 — Lovable Enterprise Architecture, Governance & Partner Integration Guide

> **Section:** 5 · Field Notes, Best Practices & Findings | **Time:** ~6 min read | **Track:** Findings | **Mode:** Concept & Best-Practice Guide
> **Plugins & Skills:** Microsoft Partner Integration Model, Lovable on CMR (`configure-lovable`, `publish-from-lovable`), Microsoft Entra ID, PPAC, MAC

A conceptual architecture and decision guide for security architects, IT
admins, and CoE leads evaluating **Lovable** (and third-party partner app
builders) publishing into **Microsoft Copilot Managed Runtime (CMR)**.

## 1. Where CMR Fits: The Opinionated-to-Open Spectrum

Microsoft positions Copilot Managed Runtime directly between **Power Platform's
opinionated low-code model** and **fully customer-managed Azure custom apps**:

| Dimension | Power Platform (Low-Code) | **Copilot Managed Runtime (CMR)** | Azure Custom Apps |
| --- | --- | --- | --- |
| **App Model** | Governed, opinionated (Canvas / Model-Driven) | **Open-standard web SPA** (React/Vite/TS) + CMR SDK | Any language, framework & architecture |
| **Authoring Ecosystem** | Power Apps Studio / Copilot Studio | Cowork, Copilot Code, Copilot Studio, `ms` CLI, **Lovable & Partners** | Any IDE / CI/CD |
| **Hosting & Auth** | Platform-managed | **Microsoft-operated host** with Entra ID SSO, CSP & ACP/DLP | Customer-operated hosting & auth |
| **Primary Admin Surface** | Power Platform Admin Center | **Microsoft 365 Admin Center** + PPAC | Azure Portal |

Partner platforms like **Lovable** plug straight into CMR's external-artifact
deployment path so teams keep their preferred AI builder UI while enterprises
retain Microsoft Entra identity, connector governance, and centralized
inventory!

## 2. The Lovable ↔ Microsoft Service Boundary (Know What Stays Outside)

Before enabling Lovable for business users, security and compliance teams must
understand the exact data and control boundary:

| Artifact or Control | Managed By | Enterprise Security Implication |
| --- | --- | --- |
| **Project source code, prompts & chat history** | **Lovable** *(outside your Microsoft tenant)* | Apply your org's third-party AI & SaaS policy before makers paste sensitive data, prompts, or proprietary code into Lovable! |
| **Lovable workspace & connection metadata** | **Lovable** | Controlled by Lovable workspace admins (**Business / Enterprise** plans only; `Connectors → Admin settings`). |
| **Published application & live URL** | **Microsoft CMR** *(inside your tenant)* | Runs on Microsoft-hosted infrastructure; internal authenticated Entra users only (no anonymous/public access). |
| **Authentication & Conditional Access** | **Microsoft Entra ID** | Initial sign-in & consent enforce Entra MFA/CA; **after consent, Lovable refreshes tokens server-side** — always test location/device Conditional Access with a pilot maker! |
| **Runtime data & connectors** | **Target Power Platform Environment** | Governed by ACP + classic DLP; Lovable Cloud databases, edge functions & secrets are **not** deployed to CMR. |
| **Inventory, Monitoring, Block & Delete** | **MAC (`Apps → All apps`)** | Appears alongside first-party Cowork/Code/Studio/CLI apps for unified blocking, monitoring, and Purview audit (`519`). |

> [!WARNING] Three Security Subtle Points Admins Must Know
> 1. **Delegated-only permissions, zero admin role:** The **Lovable managed apps** Entra enterprise app (`client_id: 2679639a-43b1-48b5-add7-85cedd49f1fc` — distinct from **`Lovable SSO`**!) holds strictly user-delegated permissions and can never exceed the signed-in maker's rights.
> 2. **External artifact supply-chain ownership:** Enabling **External artifacts in managed apps** allows packages built *outside* Microsoft's build sandbox to deploy into that environment/group — your org owns build-pipeline validation and security review!
> 3. **Connection owner identity sticks:** Sharing a Lovable CMR connection with teammates (**Who can use it**) lets them edit and publish linked projects, **but every publish still executes under the Microsoft work account that originally created that Lovable connection!**

## 3. Environment Placement Strategy: Default Group vs. Designated Environments

When enabling Lovable in PPAC, you must turn on **BOTH** **Allow app creation
with the CMR CLI** AND **External artifacts in managed apps** (both Off by
default, and locked across every environment when published as an Environment
Group rule!):

| Strategy | How It Works | Best When | Watch Out For |
| --- | --- | --- | --- |
| **Option A — Auto-Provisioned Personal Envs (Default Group)** | Makers leave **Environment ID** blank in Lovable; Microsoft provisions/reuses one Dataverse-free personal env in the **Default Environment Group**. | Fast broad pilot using Microsoft's curated 19-connector baseline. | Requires enabling **both** CLI creation & External Artifacts on the **Default Environment Group** (affects all personal envs in that group!). Also confirm PPAC **Developer environment assignments** permits the makers. |
| **Option B — Designated Approved Environment(s)** *(Recommended for tighter control!)* | IT creates a dedicated Managed Environment (or Lovable-specific Environment Group), enables both PPAC toggles **only there**, and hands approved makers the exact **Environment ID** GUID. | Enterprises wanting strict isolation of External Artifacts or extra connectors (SQL Server, Business Central) without opening up the Default group! | Makers must paste the **hosting Environment ID** into Lovable's connection form (separate from any **cross-environment Dataverse/D365 Environment ID** they pass in chat!). |

## 4. Network, Preview & Offboarding / Revocation Architecture

<details>
<summary>See Network Allowlist, Embedded Preview & 6-Step Revocation Checklist</summary>

### Required Network Domains (Firewalls, Proxies & Browser Policies)
- `lovable.dev` and subdomains
- `login.microsoftonline.com`
- `*.powerapps.com`
- `*.managedapps.cloud.microsoft`
- `*.lovable.app`
- `*.lovableproject.com`

*Preview troubleshooting:* Lovable embeds the live CMR host inside an editor frame. Corporate TLS inspection or browser policies stripping third-party embedded frames cause a **blank preview** — validate with a pilot maker on your standard corporate network before rolling out!

### Decoupled Lifecycle & 6-Step Revocation Reality
**Deleting a Lovable project OR revoking the Entra enterprise app stops FUTURE publishing only — it does NOT remove already-deployed apps from your tenant!** Complete all 6 steps during incident response or offboarding:
1. **Entra ID → Enterprise apps → Lovable managed apps:** revoke consent or delete the enterprise app.
2. **Lovable Workspace Admin:** delete the corresponding Microsoft connections in Lovable.
3. **MAC → Apps → All apps:** **Block** (immediate quarantine) or **Delete** already-deployed Lovable apps.
4. **PPAC:** review and remove unused environments or shared connections.
5. **PPAC → Copilot → Settings → Managed apps:** disable **CLI creation** and **External artifacts** if no other approved workflow (like CLI or GitHub Actions CI/CD) requires them.
6. **Microsoft Purview (`519`):** audit `UploadedCopilotManagedRuntimeAppBuild` and `DeployedCopilotManagedRuntimeApp`.

</details>

## Related Official Sources

- [Set up Microsoft Copilot Managed Runtime for Lovable (Admin)](https://learn.microsoft.com/en-us/copilot/managed-runtime/admin/apps/configure-lovable?view=o365-worldwide)
- [Publish a Lovable app to Microsoft Copilot Managed Runtime (Maker)](https://learn.microsoft.com/en-us/copilot/managed-runtime/publish-from-lovable?view=o365-worldwide)
- [Copilot Managed Runtime partner integration overview](https://learn.microsoft.com/en-us/copilot/managed-runtime/partner-integration/?view=o365-worldwide)
- [Lovable: Set up your Microsoft tenant for CMR](https://docs.lovable.dev/integrations/microsoft-copilot-managed-runtime-tenant-setup)
- [Hands-on walkthrough: Section 2 · Lovable Partner Track](../02-lovable/README.md)
