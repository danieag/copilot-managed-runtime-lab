# Optional Sample Data — Contoso Equipment & Service Hub (For Lab 3.2)

This folder holds **30 linked demo records** across the 4 relational Dataverse
tables used in **Lab 3.2 — Cross-Environment Dataverse** (5 Asset Categories,
5 Site Locations, 12 Equipment Assets, and 8 Service Requests).

> **Load Order:** `1. Asset Category` & `2. Site Location` *(Tier 0)* → `3. Equipment Asset` *(Tier 1)* → `4. Service Request` *(Tier 2)*

---

## Option 1 — One-Command CLI Seed Script (`Seed-SampleData.ps1`)

Works with either **Azure CLI (`az`)** or **Dataverse CLI (`dataverse`)**,
dynamically resolves your publisher's Choice integer values and Navigation
Property Names, upserts all 30 rows idempotently via the 4 Alternate Keys, and
creates 2 dedicated `@contoso.example` technician Contacts linked via N:N
`Authorized Operators`.

1. **Preview safely first (read-only `-CheckOnly` dry run):**

```powershell
.\scripts\Seed-SampleData.ps1 -EnvironmentUrl "https://<your-org>.crm.dynamics.com" -Prefix "dny" -CheckOnly
```

*(If `~/.copilot/copilot-managed-runtime-lab-state.json` or
`~/.copilot/power-platform-cmr-labs-state.json` already exists, `-EnvironmentUrl`
and `-Prefix` are auto-detected — just run `.\scripts\Seed-SampleData.ps1 -CheckOnly`!)*

2. **Load all 30 records (asks you to type `SEED` before writing):**

```powershell
.\scripts\Seed-SampleData.ps1 -EnvironmentUrl "https://<your-org>.crm.dynamics.com" -Prefix "dny"
```

---

## Option 2 — Manual Maker Portal Import (Excel Workbook or 4 CSVs)

No CLI needed. Download either the single 5-sheet workbook
([`ContosoEquipmentHub-SampleData.xlsx`](ContosoEquipmentHub-SampleData.xlsx))
or the 4 individual CSV files:

1. [`asset-categories.csv`](asset-categories.csv) — **5 rows** *(Tier 0)*
2. [`site-locations.csv`](site-locations.csv) — **5 rows** *(Tier 0)*
3. [`equipment-assets.csv`](equipment-assets.csv) — **12 rows** *(Tier 1)*
4. [`service-requests.csv`](service-requests.csv) — **8 rows** *(Tier 2)*

### Step-by-Step in `make.powerapps.com`

1. Open your lab environment → **Solutions** → **`ContosoEquipmentHub`** → **Tables**.
2. Import the 4 tables **in exact order** (`Asset Category` → `Site Location` → `Equipment Asset` → `Service Request`):
   - Open the table → click **Import** → **Import data from Excel** *(upload `ContosoEquipmentHub-SampleData.xlsx` and pick the matching sheet)* — OR click **Import** → **Import data** → **Text/CSV** and upload the matching `.csv` file.
3. On the **Map columns** screen, resolve lookups using our **Alternate Keys**:
   - **Equipment Asset:** `category_code` → **`Category Code`**, `site_code` → **`Site Code`**.
   - **Service Request:** `asset_tag` → **`Asset Tag`**, `site_code` → **`Site Code`**.
4. Wait for each table's import to show **Success** before importing the next dependent table.

---

## Files in This Folder

| File | Description |
| --- | --- |
| [`ContosoEquipmentHub-SampleData.xlsx`](ContosoEquipmentHub-SampleData.xlsx) | Single 5-sheet Excel workbook (`Instructions` + 4 table tabs) for manual Maker Portal import |
| [`asset-categories.csv`](asset-categories.csv) | Tier 0 — 5 Asset Categories (`CAT-DIAG`, `CAT-SAFE`, `CAT-PUMP`, `CAT-NET`, `CAT-LIFT`) |
| [`site-locations.csv`](site-locations.csv) | Tier 0 — 5 Site Locations (`SITE-OSL`, `SITE-STO`, `SITE-AMS`, `SITE-MUN`, `SITE-SEA`) |
| [`equipment-assets.csv`](equipment-assets.csv) | Tier 1 — 12 Equipment Assets (`EQ-1001`–`EQ-1012`) linked to Categories & Sites |
| [`service-requests.csv`](service-requests.csv) | Tier 2 — 8 Service Requests (`SR-2001`–`SR-2008`) linked to Assets & Sites |
| [`standalone-seed-schema.json`](standalone-seed-schema.json) | Canonical 4-table schema blueprint |
