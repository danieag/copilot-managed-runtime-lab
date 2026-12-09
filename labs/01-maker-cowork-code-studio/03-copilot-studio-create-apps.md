# Lab 1.3 — Copilot Studio → Apps: Structured Authoring, Canvas Annotation & Live Data

> **Section:** 1 · Maker Track (Cowork · Code · Studio) | **Time:** ~15 min | **Track:** Maker | **Mode:** Browser Walkthrough (Preview)
> **Plugins & Skills:** **Microsoft Copilot Studio** → **Apps** *(Preview · Microsoft Copilot harness)*

## Goal

Master **Microsoft Copilot Studio's** structured CMR app creation experience:
start from the **App** tile on the Home page, navigate the 5-zone authoring
surface (Chat, Metadata/**Data**/**Connections** menu, interactive Preview,
Preview/Code switch, Play/Share/Publish), use **Canvas Annotation** and
screenshot attachments to refine the UI, and **Publish & Share**. Complete the
lab with fictional in-app data, or optionally connect **existing Dataverse
tables** or a **SharePoint list** to try shared data.

## Prerequisites

- Access to an eligible environment in [Microsoft Copilot Studio](https://copilotstudio.microsoft.com/) with the **Preview** experience enabled.
- App creation in Copilot Studio enabled for your account (On by default; admins can scope it via PAC CLI tenant settings — see [Lab 4.2](../04-admin-governance/02-governing-creation-surfaces.md)).
- **Microsoft Copilot harness** Copilot Credits available for your environment (managed in PPAC or MAC Cost management — see [Lab 4.4](../04-admin-governance/04-licensing-and-copilot-credits.md)).
- **Sample-only (default, Prompt 2A):** No Dataverse solution, tables, file uploads, or SharePoint site needed.
- **Dataverse (optional, Prompt 2B):** An existing solution with populated Service Request and Equipment Asset tables in a non-Production Dataverse environment. You need permissions to read both tables and related lookups (such as Site Location), and to create/update service requests if you test writes. Know the environment, solution, and publisher prefix. Use [Lab 0.1](../00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md) only if you want this path and need starter tables and rows.
- **SharePoint (optional, Prompt 2C):** Access to a test site and permission to use or create a list.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Start from the `App` tile:** Sign in to [`https://copilotstudio.microsoft.com/`](https://copilotstudio.microsoft.com/). On the **Home** page, select the **App** tile (or open **Apps** in the left navigation → **New app**).
2. **Guided Q&A → 5-Zone Authoring Surface (Prompt 1):** Paste Prompt 1 (optionally clicking **`+`** to attach [`assets/sample-data/service-requests.csv`](../../assets/sample-data/service-requests.csv) as authoring context). Answer any follow-up clarifying questions. Once generated, explore all 5 zones:
   - **1 — Conversation pane (left):** Chat, attach files/screenshots (`+`), or activate **canvas annotation**.
   - **2 — App dropdown menu (top-left):** View app metadata/settings and switch into the **Data** and **Connections** views.
   - **3 — Interactive app preview (center):** Click buttons, test filters, and submit test rows live.
   - **4 — Preview / Code toggle:** Inspect the underlying generated React/TypeScript code directly.
   - **5 — Action bar (top-right):** **Play**, **Share**, and **Publish**.
3. **Annotate the canvas and choose one data path (Prompt 2A, 2B, or 2C):**
   - Click **`+`** in chat → **Annotate** and circle one section of the preview to tell Copilot Studio *visually* what to refine.
   - **2A — Sample-only (default):** Keep the tables in the app. Test creating and updating a fictional request in preview, and confirm that reloading restores the seed rows.
   - **2B — Existing Dataverse** or **2C — SharePoint:** Open the app dropdown → **Data** and **Connections** to verify the selected data source. Read records in preview first. Only test writes on approved test records.
4. **Publish & Share:** After testing your chosen path, select **Publish** → review any build/connection/policy validation messages → confirm publish → select **Share** if allowed. Sharing the sample-only app shares the demo UI and seed data, not anyone's edits.

## Visual Preview

![Microsoft Copilot Studio Apps (Preview) — Personal Environment App Catalog & New App Creation](../../docs/images/sec01-copilot-studio-apps.png)

## Copy Prompt

> **How to run:** Paste **Prompt 1** into **Copilot Studio → Home → App** (`https://copilotstudio.microsoft.com/`), then choose **one** follow-up in the same chat. Use **2A** if you have no data source, **2B** to connect existing Dataverse tables, or **2C** if you prefer SharePoint.

### Prompt 1 — Create the Service Request Triage App (Paste in Copilot Studio → App)

```text
Create an internal app called "Contoso Service Triage Desk" for our facilities and field service team to log, prioritize, and track equipment repair requests.

Requirements:
- KPI strip at the top: Open Requests (all unresolved), Critical Priority (unresolved), In Repair, and Resolved.
- Main view: searchable, filterable table/cards showing Request Code, Title, Site Location (Oslo, Stockholm, Amsterdam, Munich, Seattle), Priority (Critical / High / Medium / Low), Request Status (Open / In Triage / In Repair / Resolved), and Estimated Cost.
- Detail drawer or form to create a service request and update its Request Status and Issue Summary.
- Create in-app Service Requests and Equipment Assets demo tables. Populate them with fictional requests across the five sites and link them to fictional assets by asset tag. Use app memory for changes in this session only, restoring the original sample rows on reload. If a CSV is attached, use it only as design context.
- Show a "Sample data" badge. Do not create or connect Dataverse tables, SharePoint lists, or other external data sources. Do not publish or share yet.
```

### Prompt 2A — Keep Fictional, In-App Data (Default)

Use this if you want to finish the entire lab without setting up a data source. Skip Prompts 2B and 2C.

```text
Keep this app sample-only. Use the fictional Service Requests and Equipment Assets tables already bundled in the app. Do not create or connect any external data source.

Refine the annotated area and add a "Critical & Open Only" filter that shows Critical requests with a status other than Resolved. Keep the "Sample data" badge and explain next to the form that changes reset on reload and are not shared. Let me test in preview before publishing or sharing.
```

### Prompt 2B — Connect Existing Dataverse Tables (Optional)

> [!CAUTION]
> **Before running Prompt 2B, import the `ContosoEquipmentHub` starter solution and its sample data** into the non-Production Dataverse environment you plan to connect.
>
> The app connects to existing Service Request and Equipment Asset tables and uses their records. Prompt 2B does not create the tables or load the data. If you already have the populated tables, skip the import.
>
> [Go to Lab 0.1: Import the solution and sample data](../00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md)

Fill in the environment, solution, and prefix placeholders; if your tables have different logical names, substitute those too.

```text
Confirm that <YOUR_ENV_ALIAS> is a non-Production Dataverse environment and that <YOUR_SOLUTION_NAME> contains these existing tables. Ask me to confirm the target before connecting:
- <YOUR_PREFIX>_servicerequest: read, create, and update service requests.
- <YOUR_PREFIX>_equipmentasset: read-only lookup context for asset tags and condition scores.

Replace the app's fictional data with these tables. Inspect the existing columns, required fields (including Request Code in the starter solution), lookup relationships, and choice values before mapping the UI. Use the existing Site Location and Equipment Asset lookups and Issue Summary field. Do not create or modify tables, copy the fictional rows into Dataverse, or write test records without my approval. If the tables or connection are unavailable, stop and tell me what is missing.

Refine the annotated area, add a "Critical & Open Only" filter for unresolved Critical requests, and show a "Live Dataverse data" badge. Show me the bindings in Data and Connections and load existing records in preview. Do not publish or share until I confirm.
```

### Prompt 2C — Connect a SharePoint List (Optional)

Use this instead of 2A or 2B if you want shared list storage without Dataverse.

```text
Replace the sample data with a SharePoint list. Ask which test site to use and whether to connect an existing list or create a new "Contoso Service Triage" list. Wait for my approval before creating a list or writing test records. Do not migrate the fictional app data into SharePoint.

Refine the annotated area, add a "Critical & Open Only" filter for unresolved Critical requests, and show a "Live SharePoint data" badge. Let me verify the connection and preview records before publishing or sharing.
```

## What to Expect & Approvals

- **Sample-only vs. connected data:** In 2A the app restores the same fictional seed rows on reload; edits are not saved. In 2B or 2C verify the actual binding in **Data** and **Connections**. A working preview alone does not prove writes go to the shared source.
- **Attached Excel/CSV files are context, not live tables:** Uploading a CSV/workbook via `+` teaches Copilot Studio your columns and sample rows; for live workbook sync, ask Copilot Studio to connect an **Excel table** via the Excel Online connector instead.
- **No manual connection setup:** Simply ask in chat to add (or remove) a connector like Outlook or Teams — Copilot Studio configures the connection automatically if your org's ACP/DLP policies allow it.
- **Data access & consent:** Sharing the app does **not** grant SharePoint or Dataverse permissions; recipients connect under their own Entra account and approve a one-time consent prompt on first open.
- **Data residency note (EU Data Boundary & Multi-Geo):** While your published app lives in your Power Platform environment's region, Copilot Studio app-building data follows the maker's Entra token (`PreferredDataLocation` → 2-letter `country` → tenant country). See **[Guide 5.5 — Data Residency & EU Data Boundary for Copilot Studio App Building](../05-findings-and-field-notes/05-copilot-studio-data-residency-and-eudb.md)** before broad enterprise rollout!

## Verify It Worked

- [ ] Copilot Studio generated **Contoso Service Triage Desk** in the 5-zone authoring workspace and rendered an interactive preview.
- [ ] You tested switching between **Preview** and **Code** view and used **Annotate** (via `+`) or chat to refine the UI.
- [ ] **Sample-only (2A):** You created and updated a fictional request, verified the filter, and confirmed that reload restored the original rows. No Dataverse or SharePoint connection was needed.
- [ ] **Connected data (2B or 2C, instead of 2A):** You confirmed the correct source in **Data** and **Connections** and found a known record from that source in preview. If you approved a test write, you confirmed the change in the source.
- [ ] You clicked **Publish**, opened the live published URL, and verified the app appears at [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/). You checked **Share** if allowed by your organization.

## Troubleshooting

- **Demo edits disappear on reload:** This is expected in 2A. If you chose 2B or 2C, check **Data** and **Connections** and confirm the write went to the intended source and that colleagues have access to it.
- **Dataverse tables aren't available:** Verify the environment, solution, table names, and permissions. Use [Lab 0.1](../00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md) only to prepare the optional Dataverse path, or continue with 2A without a connection.
- **Expected connector isn't available:** Your environment's **Advanced Connector Policy (ACP)** or classic **DLP** policy likely blocks it (or it isn't in the 19-connector Default Environment Group baseline — see [Lab 4.3](../04-admin-governance/03-connectors-csp-sharing-and-fabric.md)).
- **`App` tile or `Apps` nav missing in Copilot Studio:** Verify the **Preview** toggle is on and confirm your admin hasn't disabled or security-group-scoped `powerPlatform.powerapps.enableManagedAppsMcsPreview` (refresh the tab — settings cache up to 15 minutes).

## Next Step

- Continue to **[Lab 1.4 — Unified Discovery (`managedapps.cloud.microsoft`) & Maker-to-Pro-Dev Handoff](04-unified-portal-and-prodev-handoff.md)** to see all your apps together in the CMR end-user portal and learn how a developer clones and elevates a maker app!
