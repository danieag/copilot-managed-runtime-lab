# Maker Surfaces — Knowledge & Architecture Guide

Spend 3 minutes scanning how **Copilot Cowork**, **Copilot Code (Frontier)**,
and **Microsoft Copilot Studio Apps** all build onto the exact same **Copilot
Managed Runtime (CMR)** — and where their experiences, data layers, and
licensing differ.

## 1. One Runtime, Three First-Party Maker Surfaces

Every first-party creation path produces the **exact same governed CMR app**
hosted on Microsoft infrastructure, protected by Entra ID SSO, governed by your
environment group's ACP/DLP and CSP policies, and visible in **Microsoft 365
admin center → Apps → All apps**.

> [!TIP] Pick the Surface That Matches the Builder
> - **Copilot Cowork (Lab 1.1):** Fastest path when a business user is already working with M365 docs, emails, meetings, or spreadsheets and simply asks in chat for an app.
> - **Copilot Code (Lab 1.2 · Frontier):** Best when a maker or developer wants a live split-screen **Preview / Code view / Select on canvas** workflow, local folder or cloud sessions, and optional GitHub/automation workflows.
> - **Copilot Studio Apps (Lab 1.3 · Preview):** Best when a maker wants clarifying planning questions, **canvas annotation**, explicit **Data** and **Connections** views, and structured binding to existing Dataverse tables or SharePoint lists.

## 2. Licensing & Billing Split: Build vs. Run

One of the most important concepts across all three surfaces is that **building
an app** and **running an app** are billed through **separate policies**:

> [!IMPORTANT] Sharing an App Does NOT Cover Runtime Cost
> Every person who **opens/runs** a shared CMR app needs **either** a **Power
> Apps Premium** license (used first — zero credits consumed) **or** inclusion
> in a **Copilot Managed Runtime** spending policy in Microsoft 365 admin
> center (**0.1 Copilot Credits per API call**, including static assets loaded
> at launch). M365 Copilot alone or M365/D365 seeded Power Apps rights do not
> cover CMR runtime.

<details>
<summary>See more: Build vs. Run Requirements by Surface</summary>

| Surface | Required to **Build** | Required to **Run** (Any User) | Admin Enablement Lever |
| --- | --- | --- | --- |
| **Copilot Cowork** | M365 Copilot license + Cowork access + **Cowork** spending policy (MAC) | Power Apps Premium **OR** **Copilot Managed Runtime** spending policy (MAC) | MAC → **Copilot → Settings → View all → Build apps in Copilot** *(On by default)* |
| **Copilot Code (Frontier)** | Frontier preview enrollment + M365 Copilot license + **Copilot Code** spending policy (MAC) | Same as above | Spending policy scoping for **Copilot Code** in MAC *(no separate app-building toggle)* |
| **Copilot Studio → Apps** | Copilot Studio access + Microsoft Copilot harness credits (PPAC env allocation or MAC resource policy) | Same as above *(Copilot Studio env billing does NOT cover CMR runtime!)* | PAC CLI tenant settings (`enableManagedAppsMcsPreview` / `enabledGroupsManagedAppsMcsPreview`) *(On by default)* |

</details>

## 3. Data Storage Options: Sample vs. Browser-Local vs. Organizational Data

Understanding where an app stores its records prevents the #1 maker surprise
(*"Why didn't my teammate see the row I added?"*):

Labs 1.1–1.3 start with fictional in-app data. You can complete the whole
Maker Track that way, or choose the optional Dataverse or SharePoint branch in
[Lab 1.3](03-copilot-studio-create-apps.md) to try shared records.

| Data Pattern | Where Data Lives | Shared Across Users? | Best For |
| --- | --- | --- | --- |
| **Sample Data** | Generated inline inside the app | No (resets on reload/regeneration) | Early UI exploration & layout reviews |
| **Browser-Local Data** | User's current browser storage | No (single browser profile/device) | Personal calculators, checklists, or single-user scratchpads |
| **Connected Organizational Data** | SharePoint lists, existing Dataverse tables, Excel Online tables, Outlook, Teams, SQL | **Yes** — governed by each user's Entra permissions! | Team trackers, operations hubs, and shared line-of-business workflows |

> [!WARNING] App Sharing ≠ Data Sharing
> Granting someone access to open your published app **never** grants them
> access to the underlying SharePoint list, Dataverse table, or Excel workbook.
> Each user connects under their **own Microsoft Entra identity** (approving a
> one-time connection consent prompt at first launch) and sees only records
> they already have permission to access.

<details>
<summary>See more: Surface-Specific Data Capabilities</summary>

- **Copilot Cowork:** Can generate a schema in supported connectors and build an app with live data sources already connected from the first prompt — you do **not** have to start with placeholder data first. And when your admin installs the **Microsoft Dataverse plugin for Cowork (Preview)** (`MAC → Agents → Tools → Plugins → Microsoft Dataverse`), Cowork connects directly to a Dataverse environment via the exact same `dv-overview`, `dv-metadata`, and `dv-data` skills + Dataverse MCP server to design tables, load sample rows via approval cards, and build/publish a CMR app on top of them with **zero local CLIs** (see **[Lab 0.1](../00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md)**)!
- **Copilot Code (Frontier):** Supports dragging/dropping CSVs, spreadsheets, PDFs, or images, pointing at a local folder (local projects), or attaching live Microsoft 365 work context (documents, emails, meetings, calendar) with user consent.
- **Copilot Studio Apps:** Supports **SharePoint lists** (creating new lists or connecting existing ones) and **existing Dataverse tables** *(note: creating new Dataverse tables isn't supported in all preview releases)*. Files attached via `+` in chat give authoring context — to keep workbook data live, connect an **Excel table** via connector instead.

</details>

## 4. Publish vs. Share & One Unified Landing Page

Across all three surfaces, three concepts stay identical:

1. **Auto-Save ≠ Published:** Every turn in chat saves your draft automatically, but end users keep seeing the previous published version until you explicitly click **Publish** (or tell Copilot Code `"Publish it"`).
2. **Publish ≠ Shared:** Publishing prepares the live production version; **Sharing** decides which colleagues, security groups, or org-link holders can open it (subject to your environment group's sharing rule).
3. **One Place for End Users (`https://managedapps.cloud.microsoft`):** No matter whether an app came from Cowork, Copilot Code, Copilot Studio, Lovable, or `ms` CLI, users discover and launch all apps shared with them from the **Copilot Managed Runtime portal**.

> [!TIP] Seamless Escalation to Pro Developers
> Because Cowork, Copilot Code, and Copilot Studio create standard Git-backed
> CMR apps in your personal managed environment, a maker prototype never hits a
> dead end. Grant a developer **Edit** access and they can run `ms app clone`
> to pull the exact React + Vite codebase into VS Code or GitHub Copilot (covered
> in **Lab 1.4** and **Lab 3.10**).
