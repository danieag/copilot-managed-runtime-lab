# Lab 2.2 — Build, Connect Microsoft Data & Preview in Lovable

> **Section:** 2 · Lovable on CMR (Partner Track) | **Time:** ~15 min | **Track:** Lovable | **Mode:** Lovable Browser Walkthrough
> **Plugins & Skills:** **Lovable** (Business/Enterprise) + **Microsoft Copilot Managed Runtime connector**

## Goal

Build an internal Microsoft 365 app in **Lovable** targeted explicitly at
**Microsoft Copilot Managed Runtime**: trigger Lovable's CMR runtime selection,
connect your Microsoft work account (either to an auto-provisioned personal
environment or a designated Environment ID), connect live Microsoft data
(**SharePoint** or **cross-environment Dataverse / Dynamics 365**), and test
the live **embedded CMR host preview** under real Microsoft Entra ID sign-in!

## Prerequisites

- **Lab 2.1** admin prerequisites completed (Entra admin consent + both PPAC toggles + Lovable workspace connector enabled).
- A **Microsoft work account** in your target Entra tenant *(personal Microsoft accounts do not work)*.
- Permission to create connections in your Lovable Business/Enterprise workspace.
- *(Optional, for Prompt 2B)* The **Environment ID** GUID of your Dataverse environment (`<YOUR_ENV_ALIAS>`) holding `ContosoEquipmentHub` (or Dynamics 365) tables — need starter tables first? Run **[Lab 0.1 — Optional Dataverse Setup](../00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md)** (zero-CLI browser download, Cowork Dataverse plugin, or CLI fast-track!).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Create a CMR-targeted project (Prompt 1):** Start a new Lovable project and explicitly name **Microsoft Copilot Managed Runtime** in your prompt. When Lovable asks whether you want a regular Lovable website or an app in **Microsoft Copilot Managed Runtime**, choose **Microsoft Copilot Managed Runtime**. *(Important: if your prompt only mentions SharePoint or Outlook without naming CMR, Lovable defaults to a regular Lovable app with Lovable's standalone connectors!)*
2. **Connect your Microsoft work account (2 ways):**
   - **From project chat (easiest):** Accept Lovable's in-chat connect dialog (or type `"Connect my Microsoft Copilot Managed Runtime account and link it to this project"`), sign in with your work account, and approve consent.
   - **From Connectors page (to specify an Environment ID or share with workspace teammates):** Open [`https://lovable.dev/dashboard?connectors`](https://lovable.dev/dashboard?connectors) → **Microsoft Copilot Managed Runtime** → **More options → App + chat connector** → name the connection → optionally paste your admin-supplied **Environment ID** (leave blank to auto-provision/reuse your personal environment) → configure **Who can use it** if teammates collaborate on the project → click **Connect**.
3. **Bind live Microsoft data (Prompt 2A or 2B):**
   - Describe your Microsoft 365 data source in chat (SharePoint list, Excel workbook on OneDrive, Outlook, Teams, or Dataverse / Dynamics 365).
   - **Cross-environment Dataverse tip:** Your Dataverse / Dynamics 365 tables can live in a **different environment** than your Lovable app's hosting environment! Pass the **Dataverse Environment ID** directly inside your chat prompt (distinct from the hosting Environment ID in the connection form).
4. **Verify live embedded CMR preview:** Open the live preview inside the Lovable editor. Sign in with your Microsoft work account when prompted (expected — CMR always authenticates users even in preview!), approve any first-launch connector consent prompt, and verify live data reads/writes succeed.

## Copy Prompt

> **How to run:** Start a new project in **Lovable** (`https://lovable.dev/`), paste **Prompt 1** (selecting **Microsoft Copilot Managed Runtime** when prompted), connect your Microsoft work account, then paste **Prompt 2A (SharePoint)** OR **Prompt 2B (Cross-Environment Dataverse)**!

### Prompt 1 — Create a CMR-Targeted Internal App (Paste in New Lovable Project)

```text
Create an internal app for Microsoft Copilot Managed Runtime called "Contoso Equipment Request Tracker" for authenticated employees in our organization.

Design a clean, responsive dashboard with:
- Top KPI summary bar (Total Open Requests, Critical Priority, Scheduled Maintenance, Average Condition Score).
- Filterable request board with search, Site filter (Oslo, Stockholm, Amsterdam, Munich, Seattle), Priority badge, and Status workflow (New → In Triage → Scheduled → Resolved).
- A clean modal form to submit a new equipment service request.
Do not use Lovable Cloud databases or backend functions — prepare this app to run inside Microsoft Copilot Managed Runtime using Microsoft connectors.
```

### Prompt 2A — Connect a Live SharePoint List (Paste in Lovable Project Chat)

```text
Connect this Microsoft Copilot Managed Runtime app to our SharePoint list (ask me for the SharePoint site and list name, such as "Facilities requests" or "Contoso Equipment Requests") using Microsoft's SharePoint connector so users can view, filter by status and site, and submit new requests live under their own Microsoft work identity.
```

### Prompt 2B — Connect Cross-Environment `<YOUR_SOLUTION_NAME>` Dataverse Tables (Paste in Lovable Project Chat)

*(Replace `<DATAVERSE_ENV_GUID>` with your `<YOUR_ENV_ALIAS>` Environment ID — remember this is your **data** environment ID, separate from the app hosting Environment ID!)*

```text
Connect this Microsoft Copilot Managed Runtime app to my existing Dataverse tables in Dataverse environment ID <DATAVERSE_ENV_GUID> using Microsoft's Dataverse connector (NOT Lovable's standalone Dataverse connector):
- <YOUR_PREFIX>_equipmentasset (read equipment assets, asset tags, condition scores, and status)
- <YOUR_PREFIX>_servicerequest (list open service requests and let authenticated users create a new service request or update its priority/status)
```

## What to Expect & Approvals

- **Website vs. CMR prompt:** Even when you explicitly name Microsoft Copilot Managed Runtime, Lovable asks once before scaffolding whether you want a Lovable-hosted website or an internal CMR app — confirm **Microsoft Copilot Managed Runtime**.
- **One connection per project:** Each Lovable project links to exactly one CMR connection. All tenant actions (including publishing) run under the Microsoft work account that created that connection.
- **No Lovable Cloud features:** If you previously built Lovable apps using Lovable Cloud databases, edge functions, or secrets, remember those do **not** deploy to CMR — keep all persistence in Microsoft connectors (SharePoint, Dataverse, Excel, SQL, etc.).
- **Default 19-connector baseline:** Auto-provisioned environments inherit Microsoft's Default Environment Group (SharePoint, Outlook, Teams, Excel, Dataverse, etc. allowed; Business Central and SQL Server excluded until an admin enables them — see [Lab 4.3](../04-admin-governance/03-connectors-csp-sharing-and-fabric.md)).

## Verify It Worked

- [ ] You selected **Microsoft Copilot Managed Runtime** as the target runtime for your Lovable project.
- [ ] Your Microsoft work account connected cleanly without admin-approval errors.
- [ ] The live embedded preview inside Lovable prompted for Microsoft Entra sign-in, loaded your app cleanly (not blank!), and executed at least one live Microsoft connector operation.

## Troubleshooting

- **Embedded preview stays blank on corporate network:** TLS inspection, firewall rules, or browser third-party iframe policies are blocking the embedded CMR host preview — verify the 6 allowed domains from [Lab 2.1](01-tenant-and-workspace-setup.md) and test on a standard corporate network profile.
- **A connector like SQL Server or Business Central is blocked:** Those connectors aren't in the Default Environment Group allowlist — ask your IT admin to take control of the connector policy in MAC (`Apps → Settings → Environment groups`) or assign you a designated Environment ID with that connector enabled (and pre-create any required SQL connection in `make.powerapps.com`).
- **One-click "Connect" created a chat-only connector:** On the Lovable Connectors page, always click **More options → App + chat connector** so your app can actually bind and publish through it!

## Next Step

- Continue to **[Lab 2.3 — Publish to CMR, Share, Govern in MAC & Revoke Access Runbook](03-publish-share-and-revoke-runbook.md)** to publish your Lovable app into your tenant, verify centralized IT visibility in MAC, and review the revocation runbook!
