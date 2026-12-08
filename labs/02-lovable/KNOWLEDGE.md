# Lovable + CMR — Knowledge & Architecture Guide

Spend 3 minutes understanding how **Lovable's** third-party AI authoring
platform integrates safely with **Microsoft Copilot Managed Runtime (CMR)** —
what stays in Lovable, what runs inside your Microsoft tenant, and why IT
retains full runtime control.

## 1. How the Integration Works (Delegated Access, Zero Admin Role)

Lovable connects to your Microsoft Entra tenant through a single dedicated
Microsoft Entra enterprise application named **Lovable managed apps**
(Application / Client ID: `2679639a-43b1-48b5-add7-85cedd49f1fc`).

> [!TIP] User-Delegated Permissions Only
> Lovable receives **no administrator role** and **no application-level
> permissions** in your tenant. Every action — creating an app, connecting a
> Microsoft connector, or publishing a build — executes strictly under the
> **signed-in maker's own delegated Microsoft Entra identity** and is bounded
> by the policies of the target Power Platform environment.

> [!IMPORTANT] Two Required PPAC Switches (Both Off by Default!)
> Because Lovable creates apps through the CMR CLI creation path and builds
> deployment artifacts **outside** Microsoft's managed build system, an
> administrator must enable **both** settings on the approved environment or
> environment group:
> 1. **Allow app creation with the Copilot Managed Runtime command line interface (CLI)**
> 2. **External artifacts in managed apps**

## 2. Service Boundary: What Lives in Lovable vs. Microsoft

Before adding prompts, data, or source code to a Lovable project, review your
organization's third-party authoring policies and understand this exact
boundary:

| Artifact / Control | Lives in **Lovable** | Lives in **Microsoft Tenant (CMR)** |
| --- | --- | --- |
| Project source code & chat history | **Yes** (governed by Lovable workspace settings) | No — publishing deploys the built artifact only |
| Lovable workspace connection metadata | **Yes** | No |
| Published web app & live URL | No | **Yes** (`managedapps.cloud.microsoft`) |
| End-user sign-in & Conditional Access | No | **Yes** (Microsoft Entra ID) |
| Runtime connectors & ACP/DLP checks | No | **Yes** (target Power Platform environment) |
| Inventory, Monitor, Block & Delete | No | **Yes** (M365 Admin Center → `Apps > All apps`) |

> [!WARNING] Key Limitations to Know Up Front
> - **Internal authenticated apps only:** No public or anonymous access.
> - **No Lovable Cloud backend carry-over:** Lovable Cloud databases, backend functions, and secrets are **not** part of the published CMR app — use Microsoft connectors (SharePoint, Dataverse, Excel, Outlook, Teams, SQL, etc.) instead.
> - **Connection owner identity:** A Lovable project links to **one** CMR connection; publishing always runs under the Microsoft work account that created that connection — even if teammates share the connection inside Lovable!
> - **Deletion & revocation are decoupled:** Deleting a Lovable project or revoking the Entra enterprise app stops future publishing, but does **not** automatically remove apps already deployed in your Microsoft tenant (block or delete them in MAC `Apps > All apps`).

## 3. Hosting Environment vs. Data Environment in Lovable

Just like the `ms` CLI (Section 3), Lovable separates **where the app is
hosted** from **where corporate data lives**:

- **App Hosting Environment ID (Connection Form):** Left blank by default so Microsoft provisions and reuses one personal managed environment for the builder (placed in the **Default Environment Group**). Or enter an admin-designated **Environment ID** when creating the Lovable connection so all apps deploy into a governed team environment.
- **Cross-Environment Dataverse / Dynamics 365 Data ID (Project Chat Prompt):** When your app reads Dynamics 365 Sales / Customer Service / Field Service or `ContosoEquipmentHub` tables stored in another environment, pass that **Dataverse Environment ID** directly in your Lovable prompt — separate from the connection's hosting Environment ID!

<details>
<summary>See more: Standalone Lovable M365 Connectors vs. CMR Connectors</summary>

Lovable offers two distinct Microsoft integrations:
1. **Standalone Lovable Microsoft 365 / Dataverse connectors:** Run on Lovable's own connector architecture for regular Lovable-hosted apps.
2. **Microsoft Copilot Managed Runtime connector (`Lovable managed apps`):** Packages your app with the CMR SDK (`@microsoft/cmr-apps`) so runtime calls execute through **Microsoft's** connectors in your Power Platform environment under your IT team's ACP/DLP policies.

Always name **Microsoft Copilot Managed Runtime** when creating an internal enterprise app in Lovable — if your prompt only mentions SharePoint or Outlook without naming CMR, Lovable builds a regular Lovable app instead!

</details>
