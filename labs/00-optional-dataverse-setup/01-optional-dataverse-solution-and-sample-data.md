# Lab 0.1 — Optional Dataverse Setup: Starter Solution, Sample Data & Cowork Dataverse Plugin

> **Section:** 0 · Optional Dataverse Setup | **Time:** ~2–5 min | **Track:** Optional Setup | **Mode:** Optional Prerequisite (Pick Any Option)
> **Plugins & Skills:** Zero-CLI Browser Import (`make.powerapps.com`), **Microsoft Dataverse plugin in Cowork** *(Preview)*, OR optional `pac` CLI + `Seed-SampleData.ps1`

## Goal

Give any non-Production Power Platform environment the **Contoso Equipment &
Service Hub** Dataverse tables (`Asset Category`, `Site Location`, `Equipment
Asset`, `Service Request`) and **30 linked demo records** so you can run
cross-environment Dataverse exercises in **[Lab 1.3](../01-maker-cowork-code-studio/03-copilot-studio-create-apps.md)**,
**[Lab 2.2](../02-lovable/02-build-connect-and-preview.md)**, and
**[Lab 3.2](../03-cli-developer/02-cross-env-dataverse-and-connectors.md)** —
**without needing Power Platform setup repos, local CLIs, or Dataverse coding
plugins** unless you choose Option 3!

## Prerequisites

- Access to any **non-Production** Power Platform environment **with a Dataverse database** (Developer, Sandbox, Trial, or Default — never Production) with **System Customizer** or **System Administrator** privileges.
- *(Skip this entire lab if you already built `ContosoEquipmentHub` in [`danieag/power-platform-cmr-labs`](https://github.com/danieag/power-platform-cmr-labs), or if you prefer connecting SharePoint or your own existing Dataverse tables!)*

## How It Works (Step-by-Step & Skills Breakdown)

Pick **one** of the three self-contained paths below:

### File Links for Option 1 (No CLI Needed)

Open the starter solution and sample workbook in GitHub, then select **Download raw file** on each page.

- **Unmanaged Starter Solution (`.zip` · publisher `dny` / prefix `dny_`, 4 tables + 4 Alternate Keys, zero external dependencies):**
  [Open `ContosoEquipmentHub_Starter_Unmanaged.zip` on GitHub](https://github.com/danieag/copilot-managed-runtime-lab/blob/main/assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip)
- **All-in-One Excel Sample Data Workbook (5 sheets — easiest for Maker Portal import):**
  [Open `ContosoEquipmentHub-SampleData.xlsx` on GitHub](https://github.com/danieag/copilot-managed-runtime-lab/blob/main/assets/sample-data/ContosoEquipmentHub-SampleData.xlsx)
- **Individual CSV Files (if you prefer CSV import in Tier 0 → 1 → 2 order):**
  1. [asset-categories.csv](https://github.com/danieag/copilot-managed-runtime-lab/raw/main/assets/sample-data/asset-categories.csv) *(5 rows)*
  2. [site-locations.csv](https://github.com/danieag/copilot-managed-runtime-lab/raw/main/assets/sample-data/site-locations.csv) *(5 rows)*
  3. [equipment-assets.csv](https://github.com/danieag/copilot-managed-runtime-lab/raw/main/assets/sample-data/equipment-assets.csv) *(12 rows)*
  4. [service-requests.csv](https://github.com/danieag/copilot-managed-runtime-lab/raw/main/assets/sample-data/service-requests.csv) *(8 rows)*

### Path Comparison

1. **Option 1 — Manual Browser Import (`make.powerapps.com`, Zero CLIs & Zero Plugins):**
   - Download `ContosoEquipmentHub_Starter_Unmanaged.zip` above → open [`https://make.powerapps.com`](https://make.powerapps.com/) → select your non-Production Dataverse environment → **Solutions → Import solution** → upload the `.zip` → wait ~30s for the 4 Alternate Keys to become `Active`.
   - Download `ContosoEquipmentHub-SampleData.xlsx` (or the 4 CSVs) → open **Solutions → `ContosoEquipmentHub` → Tables** → import in order **1. Asset Category → 2. Site Location → 3. Equipment Asset → 4. Service Request** (using **Import → Import data from Excel** or **Text/CSV**, mapping lookups to our Alternate Keys: `Category Code`, `Site Code`, `Asset Tag`).
   - Open **Settings** (top right of this portal) and set Solution = **`ContosoEquipmentHub`** and Prefix = **`dny`**.
2. **Option 2 — Copilot Cowork + Microsoft Dataverse Plugin** *(Preview · Zero Local CLIs or Coding Plugins!)*:
   - **One-time Admin step (MAC):** In [`https://admin.microsoft.com`](https://admin.microsoft.com/) → **Agents → Tools → Plugins → Microsoft Dataverse → Install** (`All users` or `Specific users and groups`). *(Note: You do **not** need to add Cowork as an allowed MCP client in PPAC — Cowork connects through the Power Platform Dataverse connector, which is already allowed!)*
   - **Connect inside Cowork:** In [`https://m365.cloud.microsoft`](https://m365.cloud.microsoft) → **Cowork → Plugins → Microsoft Dataverse → Connect** → paste your Dataverse **Instance url** (`https://<your-org>.crm.dynamics.com`, copied from `make.powerapps.com` → **Settings (gear) → Session details**) → sign in.
   - **Build tables + seed sample rows via approval cards:** Cowork exposes the exact same `dv-overview`, `dv-metadata`, and `dv-data` skills + Dataverse MCP server right in chat! Paste **Option 2** below into Cowork — review and **Approve** each card to create the tables and sample rows *(remember to open **Settings** in the top right and set **Publisher prefix** to whatever prefix Cowork uses on the approval card!)*.
3. **Option 3 — CLI Fast-Track (~90 sec for Developers with `pac` + `az` / `dataverse` CLI):**
   - Paste **Option 3** into GitHub Copilot or Claude Code inside your cloned repo to import `assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip`, wait for all 4 Alternate Keys to reach `Active`, and run `.\scripts\Seed-SampleData.ps1` (which idempotently upserts all 30 rows + 2 `@contoso.example` technician Contacts & N:N links!).

## Copy Prompt

> **How to run:** Using **Option 1 (Manual Browser Import)**? Open the GitHub file links in *How It Works* above — no prompt needed. For **Cowork (Option 2)** or **CLI Fast-Track (Option 3)**, copy the matching prompt below.

### Option 1 — Quick Reference Checklist (Zero-CLI Manual Download & Import)

*(No AI agent or CLI required. Copy this checklist or use the clickable GitHub file links under **How It Works** above.)*

```text
Manual Zero-CLI Dataverse Setup Checklist (make.powerapps.com):
1. Open the solution zip and select Download raw file: https://github.com/danieag/copilot-managed-runtime-lab/blob/main/assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip
2. Open https://make.powerapps.com -> select your non-Production Dataverse environment -> Solutions -> Import solution -> upload ContosoEquipmentHub_Starter_Unmanaged.zip -> Publish.
3. Wait ~30 seconds for the 4 Alternate Keys on dny_assetcategory, dny_sitelocation, dny_equipmentasset, and dny_servicerequest to become Active.
4. Open the sample workbook and select Download raw file: https://github.com/danieag/copilot-managed-runtime-lab/blob/main/assets/sample-data/ContosoEquipmentHub-SampleData.xlsx
5. Inside Solutions -> ContosoEquipmentHub -> Tables, import sheets in exact order:
   (1) Asset Category -> (2) Site Location -> (3) Equipment Asset (map lookups to Category Code & Site Code) -> (4) Service Request (map lookups to Asset Tag & Site Code).
6. Open Settings (top right of this portal), set Solution = ContosoEquipmentHub and Prefix = dny, then continue to Lab 1.3, Lab 2.2, or Lab 3.2!
```

### Option 2 — Build & Seed via Copilot Cowork + Microsoft Dataverse Plugin *(Preview · Zero Local CLIs!)*

*(Paste directly into **Microsoft Copilot → Cowork** after connecting **Plugins → Microsoft Dataverse** to your non-Production Dataverse Instance URL!)*

```text
Using the Microsoft Dataverse plugin connected to my non-Production Dataverse environment, help me create and populate the starter data model for "Contoso Equipment & Service Hub" (show me the plan and approval cards step by step before creating anything, and reuse existing tables if they already exist):

1. Put the new tables into an unmanaged solution named "ContosoEquipmentHub" (reuse my environment's custom publisher prefix and tell me the exact prefix so I can enter it in my lab portal!).
2. Create these 4 linked custom tables with clean lookup relationships:
   - Asset Category (Category Name, Category Code)
   - Site Location (Site Name, Site Code, Region choice: Nordics / Central Europe / North America)
   - Equipment Asset (Asset Name, Asset Tag, Condition Score 0-100, Status choice: Active / Needs Service / Under Repair / Retired, lookups to Asset Category and Site Location)
   - Service Request (Request Title, Request Code, Priority choice: Critical / High / Medium / Low, Status choice: New / In Triage / Scheduled / Resolved, Estimated Cost, lookups to Equipment Asset and Site Location)
3. After all 4 tables and lookups are approved and created, load realistic sample data across 5 sites (Oslo, Stockholm, Amsterdam, Munich, Seattle): 5 Asset Categories, 5 Site Locations, 8 Equipment Assets (including at least 3 needing service with Condition Score < 60), and 6 linked Service Requests (including Critical and High priority items).
4. Summarize my exact Environment URL, Solution Name, Publisher Prefix, and the 4 logical table names so I can connect them from Copilot Studio (Lab 1.3), Lovable (Lab 2.2), or the `ms` CLI (Lab 3.2)!
```

### Option 3 — CLI Fast-Track Import & Seed (~90 Seconds — Paste in GitHub Copilot / Claude Code)

*(Best if you already cloned this repo and have `pac` + `az` or `dataverse` CLI installed — imports the exact `dny_` starter solution and runs `Seed-SampleData.ps1`!)*

```text
Target my non-Production Dataverse environment <YOUR_ENV_ALIAS> (block Production environments!) and run the Fast-Track Dataverse Setup for Copilot Managed Runtime Lab:

1. Verify `assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip` and `scripts/Seed-SampleData.ps1` exist locally.
2. Ask my explicit approval before importing `ContosoEquipmentHub_Starter_Unmanaged.zip` (unmanaged v1.0.0.1, publisher `dny`, prefix `dny_`, 4 custom tables, 1:N lookups, N:N Authorized Operators, and 4 Alternate Keys) via:
   `pac solution import --path assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip --publish-changes`
3. Wait until all 4 Alternate Keys (`dny_categorycodekey`, `dny_sitecodekey`, `dny_assettagkey`, `dny_requestcodekey`) reach `Active` status.
4. Run a read-only dry run (`.\scripts\Seed-SampleData.ps1 -Prefix dny -CheckOnly`), show the summary, and after my approval run `.\scripts\Seed-SampleData.ps1 -Prefix dny -Accept` to idempotently upsert all 30 linked rows + 2 `@contoso.example` technician Contacts.
5. Save `envAlias`, `environmentUrl`, `environmentId`, `solutionName: "ContosoEquipmentHub"`, `publisherName: "dny"`, and `publisherPrefix: "dny"` to `~/.copilot/copilot-managed-runtime-lab-state.json` and confirm I am ready for Labs 1.3, 2.2, and 3.2!
```

## What to Expect & Approvals

- **Option 1 vs. Option 2 prefix note:** Option 1 (`.zip`) and Option 3 (CLI) always use publisher prefix **`dny`** (`dny_equipmentasset`, `dny_servicerequest`, `dny_sitelocation`). Option 2 (Cowork Dataverse Plugin) uses the custom publisher prefix shown in Cowork's approval card — open **Settings** (top right) and update **Publisher prefix** so every prompt across Sections 1–3 updates automatically!
- **Cowork approval cards:** With Option 2, Cowork never mutates Dataverse silently — every table creation, lookup update, and sample-data insert shows an explicit **Approve / Cancel** card and runs strictly under your own Dataverse security role.
- **Bonus with Option 2:** Right inside the same Cowork task, you can even ask Cowork to *"Build and publish a Copilot Managed Runtime app on top of these new Dataverse tables"* — testing end-to-end Dataverse + CMR creation directly in Cowork!

## Verify It Worked

- [ ] Your chosen non-Production Dataverse environment contains the 4 `ContosoEquipmentHub` tables (`Asset Category`, `Site Location`, `Equipment Asset`, `Service Request`) populated with sample rows.
- [ ] You set **Environment Alias**, **Solution Name** (`ContosoEquipmentHub`), and **Publisher Prefix** (`dny`, or the prefix Cowork created) in **Settings** (top right of this portal).
- [ ] You know your Dataverse environment's **Environment ID** GUID (from `make.powerapps.com` → **Settings → Session details** or `pac env who`) for cross-environment binding in Labs 1.3, 2.2, and 3.2.

## Troubleshooting

- **I don't see `Microsoft Dataverse` under Cowork → `Plugins` (Option 2):** An admin must install it first in **MAC → Agents → Tools → Plugins → Microsoft Dataverse → Install** (see [Lab 4.2](../04-admin-governance/02-governing-creation-surfaces.md)).
- **Cowork says the Dataverse connection isn't working (Option 2):** Confirm you pasted the exact **Instance url** (`https://<org>.crm.dynamics.com`) from `make.powerapps.com` → **Settings → Session details**, that the environment has a Dataverse database, and that the **Dataverse MCP server** is turned on for that environment.
- **Excel/CSV lookup mapping error in Maker Portal (Option 1):** Wait ~30 seconds after importing the `.zip` so all 4 Alternate Keys reach `Active` status, import in strict `1 → 2 → 3 → 4` order, and map lookup columns to the Alternate Key (`Category Code`, `Site Code`, `Asset Tag`) rather than `Name`.

## Next Step

- Your Dataverse environment is ready! Jump to whichever track you want to explore:
  - **[Section 1 · Maker Track (Cowork · Code · Studio)](../01-maker-cowork-code-studio/README.md)** → **[Lab 1.1](../01-maker-cowork-code-studio/01-copilot-cowork-build-app.md)**
  - **[Section 2 · Lovable Partner Track](../02-lovable/README.md)** → **[Lab 2.1](../02-lovable/01-tenant-and-workspace-setup.md)**
  - **[Section 3 · CLI & SDK Developer Track](../03-cli-developer/README.md)** → **[Lab 3.1](../03-cli-developer/01-prereqs-auth-env-and-scaffold.md)**
  - **[Section 4 · Admin & Governance Track](../04-admin-governance/README.md)** → **[Lab 4.1](../04-admin-governance/01-roles-routing-and-default-governance.md)**
