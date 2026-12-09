# Lab 1.3 — Copilot Studio → Apps: Structured Authoring, Canvas Annotation & Live Data

> **Section:** 1 · Maker Track (Cowork · Code · Studio) | **Time:** ~15 min | **Track:** Maker | **Mode:** Browser Walkthrough (Preview)
> **Plugins & Skills:** **Microsoft Copilot Studio** → **Apps** *(Preview · Microsoft Copilot harness)*

## Goal

Master **Microsoft Copilot Studio's** structured CMR app creation experience:
start from the **App** tile on the Home page, navigate the 5-zone authoring
surface (Chat, Metadata/**Data**/**Connections** menu, interactive Preview,
Preview/Code switch, Play/Share/Publish), use **Canvas Annotation** and
screenshot attachments to refine the UI, upgrade the app from sample data to a
**connected organizational data source** (a **SharePoint list** or an **existing
Dataverse table**), and **Publish & Share** cleanly!

## Prerequisites

- Access to [Microsoft Copilot Studio](https://copilotstudio.microsoft.com/) with the **Preview** experience enabled.
- App creation in Copilot Studio enabled for your account (On by default; admins can scope it via PAC CLI tenant settings — see [Lab 4.2](../04-admin-governance/02-governing-creation-surfaces.md)).
- **Microsoft Copilot harness** Copilot Credits available for your environment (managed in PPAC or MAC Cost management — see [Lab 4.4](../04-admin-governance/04-licensing-and-copilot-credits.md)).
- *(For connected data in Prompt 2)* Access to a **SharePoint site** where you can create/use a list, **OR** an **existing Dataverse table** — if you don't have `ContosoEquipmentHub` tables yet, run **[Lab 0.1 — Optional Dataverse Setup](../00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md)** (supports zero-CLI `.zip`+Excel download, Cowork Dataverse plugin, or CLI fast-track!).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Start from the `App` tile:** Sign in to [`https://copilotstudio.microsoft.com/`](https://copilotstudio.microsoft.com/). On the **Home** page, select the **App** tile (or open **Apps** in the left navigation → **New app**).
2. **Guided Q&A → 5-Zone Authoring Surface (Prompt 1):** Paste Prompt 1 (optionally clicking **`+`** to attach [`assets/sample-data/service-requests.csv`](../../assets/sample-data/service-requests.csv) as authoring context). Answer any follow-up clarifying questions. Once generated, explore all 5 zones:
   - **1 — Conversation pane (left):** Chat, attach files/screenshots (`+`), or activate **canvas annotation**.
   - **2 — App dropdown menu (top-left):** View app metadata/settings and switch into the **Data** and **Connections** views.
   - **3 — Interactive app preview (center):** Click buttons, test filters, and submit test rows live.
   - **4 — Preview / Code toggle:** Inspect the underlying generated React/TypeScript code directly.
   - **5 — Action bar (top-right):** **Play**, **Share**, and **Publish**.
3. **Annotate the canvas + connect live organizational data (Prompt 2):**
   - Click **`+`** in chat → **Annotate** and circle one section of the preview to tell Copilot Studio *visually* what to refine.
   - Upgrade from **Sample data** (temporary!) to **Connected organizational data**: ask Copilot Studio to store records in a **SharePoint list** OR bind an **existing Dataverse table** *(note: in preview, Copilot Studio connects to existing Dataverse tables — creating brand-new Dataverse tables may not be available in all preview releases)*.
   - Open the app dropdown → **Data** and **Connections** to verify the live connector and confirm you are no longer running on sample/browser-local storage.
4. **Publish & Share:** Test the connected CRUD flow in preview → select **Publish** → review any build/connection/policy validation messages → confirm publish → select **Share** (choosing specific people, a security/M365 group, or an org link if allowed by policy).

## Visual Preview

![Microsoft Copilot Studio Apps (Preview) — Personal Environment App Catalog & New App Creation](../../docs/images/sec01-copilot-studio-apps.png)

## Copy Prompt

> **How to run:** Paste **Prompt 1** into **Copilot Studio → Home → App** (`https://copilotstudio.microsoft.com/`), test the generated preview, then pick **Prompt 2A (SharePoint List)** OR **Prompt 2B (Existing Dataverse Table)** to wire live organizational data!

### Prompt 1 — Create the Service Request Triage App (Paste in Copilot Studio → App)

```text
Create an internal app called "Contoso Service Triage Desk" for our facilities and field service team to log, prioritize, and track equipment repair requests.

Requirements:
- KPI strip at the top: Open Requests, Critical Priority, In Progress, and Resolved Today.
- Main view: searchable, filterable table/cards of service requests showing Request Code, Title, Site Location (Oslo, Stockholm, Amsterdam, Munich, Seattle), Priority (Critical / High / Medium / Low), Status (New / In Triage / Scheduled / Resolved), and Estimated Cost.
- Detail drawer or form to create a new service request and update an existing request's Status and Triage Notes.
- Start with realistic sample data so I can review the layout before connecting our organizational data source.
```

### Prompt 2A — Connect to a SharePoint List + Canvas Refinement (Paste in Same Chat)

*(Use this option for fast, straightforward team list storage in any SharePoint site you have access to.)*

```text
Replace the sample data with a live organizational data source using a SharePoint list in my team's SharePoint site (ask me which site to use and whether to connect an existing list or create a new "Contoso Service Triage" list).

Also add a quick "Critical & Open Only" filter chip above the list and show a clear badge in the header indicating the app is connected to live SharePoint data.
```

### Prompt 2B — Connect to Existing `<YOUR_SOLUTION_NAME>` Dataverse Tables (Paste in Same Chat)

*(Use this option if your environment `<YOUR_ENV_ALIAS>` already has the `ContosoEquipmentHub` Dataverse tables — remember Copilot Studio preview binds to **existing** Dataverse tables!)*

```text
Replace the sample data by connecting this app to my existing Dataverse tables in environment <YOUR_ENV_ALIAS> (do NOT attempt to create new Dataverse tables):
- <YOUR_PREFIX>_servicerequest (for reading, creating, and updating service requests)
- <YOUR_PREFIX>_equipmentasset (read-only lookup context for asset tags and condition scores)

After binding, show me the connected tables in Data and Connections so I can verify live records before publishing.
```

## What to Expect & Approvals

- **Sample data vs. Browser-local vs. Connected data:** Refreshing preview isn't enough to verify persistence (sample data can be bundled inside the app, and browser-local storage stays trapped in one browser profile!). Always check the app dropdown → **Data** and **Connections** before publishing for a team.
- **Attached Excel/CSV files are context, not live tables:** Uploading a CSV/workbook via `+` teaches Copilot Studio your columns and sample rows; for live workbook sync, ask Copilot Studio to connect an **Excel table** via the Excel Online connector instead.
- **No manual connection setup:** Simply ask in chat to add (or remove) a connector like Outlook or Teams — Copilot Studio configures the connection automatically if your org's ACP/DLP policies allow it.
- **Data access & consent:** Sharing the app does **not** grant SharePoint or Dataverse permissions; recipients connect under their own Entra account and approve a one-time consent prompt on first open.
- **Data residency note (EU Data Boundary & Multi-Geo):** While your published app lives in your Power Platform environment's region, Copilot Studio app-building data follows the maker's Entra token (`PreferredDataLocation` → 2-letter `country` → tenant country). See **[Guide 5.5 — Data Residency & EU Data Boundary for Copilot Studio App Building](../05-findings-and-field-notes/05-copilot-studio-data-residency-and-eudb.md)** before broad enterprise rollout!

## Verify It Worked

- [ ] Copilot Studio generated **Contoso Service Triage Desk** in the 5-zone authoring workspace and rendered an interactive preview.
- [ ] You tested switching between **Preview** and **Code** view and used **Annotate** (via `+`) or chat to refine the UI.
- [ ] Opening the app dropdown → **Data** and **Connections** confirms a real organizational connector (SharePoint or existing Dataverse) is bound instead of sample-only data.
- [ ] You clicked **Publish**, opened the live published URL, and verified the app appears in **Share** and at [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/).

## Troubleshooting

- **Data disappears on reload (or colleagues can't see my new records):** Check **Data** and **Connections** — the app is still using sample data or browser-local storage. Run Prompt 2A or 2B to connect SharePoint or Dataverse.
- **Expected connector isn't available:** Your environment's **Advanced Connector Policy (ACP)** or classic **DLP** policy likely blocks it (or it isn't in the 19-connector Default Environment Group baseline — see [Lab 4.3](../04-admin-governance/03-connectors-csp-sharing-and-fabric.md)).
- **`App` tile or `Apps` nav missing in Copilot Studio:** Verify the **Preview** toggle is on and confirm your admin hasn't disabled or security-group-scoped `powerPlatform.powerapps.enableManagedAppsMcsPreview` (refresh the tab — settings cache up to 15 minutes).

## Next Step

- Continue to **[Lab 1.4 — Unified Discovery (`managedapps.cloud.microsoft`) & Maker-to-Pro-Dev Handoff](04-unified-portal-and-prodev-handoff.md)** to see all your apps together in the CMR end-user portal and learn how a developer clones and elevates a maker app!
