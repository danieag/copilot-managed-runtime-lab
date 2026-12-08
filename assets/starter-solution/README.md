# Optional Dataverse Starter Solution (For Lab 1.2)

Want to test **Lab 1.2 — Cross-Environment Dataverse, M365 Connectors & Policy
Preflight** without building custom Dataverse tables from scratch (and you
haven't already built `ContosoEquipmentHub` from
[`danieag/power-platform-cmr-labs`](https://github.com/danieag/power-platform-cmr-labs))?

Import the bundled unmanaged starter solution
[`ContosoEquipmentHub_Starter_Unmanaged.zip`](ContosoEquipmentHub_Starter_Unmanaged.zip)
(version `1.0.0.1`, publisher `dny`, prefix `dny_`) into any non-Production
Dataverse environment in your tenant! It creates `ContosoEquipmentHub` with all
4 custom tables (`dny_assetcategory`, `dny_sitelocation`, `dny_equipmentasset`,
`dny_servicerequest`), 1:N lookups, N:N `Authorized Operators`, and 4 Alternate
Keys with zero external dependencies.

*(Prefer not to import anything? You can also bind any existing Dataverse table
in your environment, or run Lab 1.2 standalone with Office 365 Users, Outlook,
and Teams!)*

---

## How to Import the Bundled Starter Solution

### Option 1 — Copy Prompt Into Your Agent (Recommended)

```text
Import assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip as an unmanaged solution into my non-Production Dataverse environment <YOUR_ENV_ALIAS> (after my approval) using pac solution import --publish-changes, wait for the 4 alternate keys on dny_assetcategory, dny_sitelocation, dny_equipmentasset, and dny_servicerequest to reach Active status, update ~/.copilot/copilot-managed-runtime-lab-state.json with solutionName="ContosoEquipmentHub", publisherName="dny", and publisherPrefix="dny", and help me seed the 30 sample rows via .\scripts\Seed-SampleData.ps1 so I am ready for Lab 1.2.
```

### Option 2 — Manual Import (PAC CLI or Maker Portal)

```powershell
pac solution import --path .\assets\starter-solution\ContosoEquipmentHub_Starter_Unmanaged.zip --publish-changes
```

Or open `make.powerapps.com` → **Solutions** → **Import solution** → select
`ContosoEquipmentHub_Starter_Unmanaged.zip`. *(After importing, set Solution to
`ContosoEquipmentHub` and Prefix to `dny` in the interactive portal top bar.)*

---

## Next: Load the 30 Demo Records

Once the starter solution is imported and its 4 Alternate Keys are `Active`,
populate the 4 tables using either option in
[`assets/sample-data/README.md`](../sample-data/README.md):

1. **One-command CLI script (~15 sec):**
   ```powershell
   .\scripts\Seed-SampleData.ps1 -EnvironmentUrl "https://<your-org>.crm.dynamics.com" -Prefix "dny" -CheckOnly
   .\scripts\Seed-SampleData.ps1 -EnvironmentUrl "https://<your-org>.crm.dynamics.com" -Prefix "dny"
   ```
2. **Manual Maker Portal import (No CLI):** Upload
   [`ContosoEquipmentHub-SampleData.xlsx`](../sample-data/ContosoEquipmentHub-SampleData.xlsx)
   (or the 4 CSVs) under **Tables → Import** in order `1 → 2 → 3 → 4`.

---

## What's Inside the Zip

- **Solution:** `ContosoEquipmentHub` (*Contoso Equipment Hub*, Unmanaged, `1.0.0.1`)
- **Publisher:** `dny` (prefix `dny_`, option value prefix `73915`)
- **Custom Tables (4):** `dny_assetcategory`, `dny_sitelocation`, `dny_equipmentasset`, `dny_servicerequest`
- **Relationships:** 4 × 1:N lookups + N:N `dny_AuthorizedOperators` (`dny_equipmentasset` ↔ `contact`)
- **Alternate Keys (4):** `dny_categorycodekey`, `dny_sitecodekey`, `dny_assettagkey`, `dny_requestcodekey`
- **Clean vanilla import:** zero third-party or Dynamics 365 dependencies (`<MissingDependencies />` is empty) so it imports cleanly into any Developer, Sandbox, Trial, or Default Dataverse environment.
