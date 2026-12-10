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
- **Sample-only (default, Prompt 3A):** No Dataverse solution, tables, file uploads, or SharePoint site needed.
- **Dataverse (optional, Prompt 3B):** An existing solution with populated Service Request and Equipment Asset tables in a non-Production Dataverse environment. You need permissions to read both tables and related lookups (such as Site Location), and to create/update service requests if you test writes. Know the environment, solution, and publisher prefix. Use [Lab 0.1](../00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md) only if you want this path and need starter tables and rows.
- **SharePoint (optional, Prompt 3C):** Access to a test site and permission to use or create a list.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Start from the `App` tile:** Sign in to [`https://copilotstudio.microsoft.com/`](https://copilotstudio.microsoft.com/). On the **Home** page, select the **App** tile (or open **Apps** → **New app**).
2. **Generate the core board & drawer (Prompts 1 & 2):** Paste Prompt 1 (optionally clicking **`+`** to attach [`assets/sample-data/service-requests.csv`](../../assets/sample-data/service-requests.csv) as context), then add the create/edit detail drawer in Prompt 2. Explore the 5 zones:
   - **1 — Conversation pane (left):** Chat, attach files/screenshots (`+`), or activate **canvas annotation**.
   - **2 — App dropdown menu (top-left):** View app metadata/settings and switch into **Data** and **Connections**.
   - **3 — Interactive app preview (center):** Click buttons, test filters, and submit test rows live.
   - **4 — Preview / Code toggle:** Inspect the underlying generated React/TypeScript code directly.
   - **5 — Action bar (top-right):** **Play**, **Share**, and **Publish**.
3. **Annotate the canvas and choose one data path (Prompt 3A, 3B, or 3C):**
   - Click **`+`** in chat → **Annotate** and circle one section of the preview to tell Copilot Studio *visually* what to refine.
   - **3A — Sample-only (default):** Keep the tables in the app. Test creating and updating a fictional request in preview, and confirm reloading restores the seed rows.
   - **3B — Existing Dataverse** or **3C — SharePoint:** Open the app dropdown → **Data** and **Connections** to verify the selected data source. Read records in preview first; only test writes on approved test records.
4. **Publish & Share:** After testing your chosen path, select **Publish** → review any build/connection/policy messages → confirm publish → select **Share** if allowed. Sharing the sample-only app shares the demo UI and seed data, not anyone's edits.

## Visual Preview

![Microsoft Copilot Studio Apps (Preview) — Personal Environment App Catalog & New App Creation](../../docs/images/sec01-copilot-studio-apps.png)

## Copy Prompt

> **How to run:** Run **Prompt 1** and **Prompt 2** in **Copilot Studio → Home → App** (`https://copilotstudio.microsoft.com/`), then pick **one** path for **Prompt 3** (`3A` sample-only, `3B` existing Dataverse, or `3C` SharePoint).

### Prompt 1 — Create the triage board

Builds the main dashboard with KPIs, searchable requests, and fictional in-app data (no external sources yet).

```text
Create an internal app called "Contoso Service Triage Desk" to log and track equipment repair requests.

Add a KPI strip (Open, Critical, In Repair, Resolved) and a searchable, filterable list showing Request Code, Title, Site (Oslo, Stockholm, Amsterdam, Munich, Seattle), Priority, Status, and Estimated Cost.

Use fictional in-app Service Requests and Equipment Assets tables linked by asset tag, kept in session memory only (reset on reload). Show a "Sample data" badge, connect no external data sources, and do not publish yet.
```

### Prompt 2 — Add the request detail drawer

Adds an interactive create and update drawer so you can test edits in preview.

```text
Add a detail drawer and form so technicians can create a fictional service request and update its Request Status or Issue Summary. Note beside the form that changes stay in app memory and reset on reload. Do not connect external data sources or publish yet.
```

### Prompt 3A — Annotate and stay sample-only *(Default)*

Use this to finish the lab with zero external setup. Skip Prompts 3B and 3C.

```text
Keep this app sample-only with the bundled fictional tables and no external connections. Refine the annotated area, add a "Critical & Open Only" filter for unresolved Critical requests, keep the "Sample data" badge, and let me test in preview before publishing.
```

### Prompt 3B — Connect existing Dataverse tables *(Optional)*

> [!CAUTION]
> **Before running Prompt 3B, import the `ContosoEquipmentHub` starter solution and its sample data** into the non-Production Dataverse environment you plan to connect.
>
> The app connects to existing Service Request and Equipment Asset tables and uses their records. Prompt 3B does not create the tables or load the data. If you already have the populated tables, skip the import.
>
> [Go to Lab 0.1: Import the solution and sample data](../00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md)

Replaces the fictional tables with live Dataverse tables in `<YOUR_ENV_ALIAS>` (`<YOUR_SOLUTION_NAME>`).

```text
Verify <YOUR_ENV_ALIAS> is non-Production and contains <YOUR_PREFIX>_servicerequest and <YOUR_PREFIX>_equipmentasset in <YOUR_SOLUTION_NAME>. Ask me to confirm before connecting.

Inspect existing columns, required fields (including Request Code), lookups, and choices first; then map the UI to read/create/update service requests and read asset lookups. Do not create tables, copy sample rows, or write records without approval.

Refine the annotated area, add a "Critical & Open Only" filter, show a "Live Dataverse data" badge, and load existing records in preview before publishing.
```

### Prompt 3C — Connect a SharePoint list *(Optional)*

Use this instead of 3A or 3B for shared list storage without Dataverse.

```text
Replace the sample data with a SharePoint list. Ask which test site to use and whether to connect an existing list or create "Contoso Service Triage". Wait for my approval before creating a list or writing records, and do not migrate sample rows.

Refine the annotated area, add a "Critical & Open Only" filter, show a "Live SharePoint data" badge, and preview before publishing.
```

## What to Expect & Approvals

- **Sample-only vs. connected data:** In 3A the app restores the same fictional seed rows on reload; edits are not saved. In 3B or 3C verify the actual binding in **Data** and **Connections**. A working preview alone does not prove writes go to the shared source.
- **Attached Excel/CSV files are context, not live tables:** Uploading a CSV/workbook via `+` teaches Copilot Studio your columns and sample rows; for live workbook sync, ask Copilot Studio to connect an **Excel table** via the Excel Online connector instead.
- **No manual connection setup:** Simply ask in chat to add (or remove) a connector like Outlook or Teams — Copilot Studio configures the connection automatically if your org's ACP/DLP policies allow it.
- **Data access & consent:** Sharing the app does **not** grant SharePoint or Dataverse permissions; recipients connect under their own Entra account and approve a one-time consent prompt on first open.
- **Data residency note (EU Data Boundary & Multi-Geo):** While your published app lives in your Power Platform environment's region, Copilot Studio app-building data follows the maker's Entra token (`PreferredDataLocation` → 2-letter `country` → tenant country). See **[Guide 5.5 — Data Residency & EU Data Boundary for Copilot Studio App Building](../05-findings-and-field-notes/05-copilot-studio-data-residency-and-eudb.md)** before broad enterprise rollout!

## Verify It Worked

- [ ] Copilot Studio generated **Contoso Service Triage Desk** in the 5-zone authoring workspace and rendered an interactive preview.
- [ ] You tested switching between **Preview** and **Code** view and used **Annotate** (via `+`) or chat to refine the UI.
- [ ] **Sample-only (3A):** You created and updated a fictional request, verified the filter, and confirmed that reload restored the original rows. No Dataverse or SharePoint connection was needed.
- [ ] **Connected data (3B or 3C, instead of 3A):** You confirmed the correct source in **Data** and **Connections** and found a known record from that source in preview. If you approved a test write, you confirmed the change in the source.
- [ ] You clicked **Publish**, opened the live published URL, and verified the app appears at [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/). You checked **Share** if allowed by your organization.

## Troubleshooting

- **Demo edits disappear on reload:** This is expected in 3A. If you chose 3B or 3C, check **Data** and **Connections** and confirm the write went to the intended source and that colleagues have access to it.
- **Dataverse tables aren't available:** Verify the environment, solution, table names, and permissions. Use [Lab 0.1](../00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md) only to prepare the optional Dataverse path, or continue with 3A without a connection.
- **Expected connector isn't available:** Your environment's **Advanced Connector Policy (ACP)** or classic **DLP** policy likely blocks it (or it isn't in the 19-connector Default Environment Group baseline — see [Lab 4.3](../04-admin-governance/03-connectors-csp-sharing-and-fabric.md)).
- **`App` tile or `Apps` nav missing in Copilot Studio:** Verify the **Preview** toggle is on and confirm your admin hasn't disabled or security-group-scoped `powerPlatform.powerapps.enableManagedAppsMcsPreview` (refresh the tab — settings cache up to 15 minutes).

## Next Step

- Continue to **[Lab 1.4 — Unified Discovery (`managedapps.cloud.microsoft`) & Maker-to-Pro-Dev Handoff](04-unified-portal-and-prodev-handoff.md)** to see all your apps together in the CMR end-user portal and learn how a developer clones and elevates a maker app!
