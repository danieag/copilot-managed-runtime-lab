# Section 0 · Optional Dataverse Setup (Standalone Data Pack)

**100% optional** — skip straight to **[Section 1](../01-maker-cowork-code-studio/README.md)**, **[Section 2](../02-lovable/README.md)**, **[Section 3](../03-cli-developer/README.md)**, or **[Section 4](../04-admin-governance/README.md)** if you already built `ContosoEquipmentHub` in [`danieag/power-platform-cmr-labs`](https://github.com/danieag/power-platform-cmr-labs), prefer SharePoint/local sample data, or want to connect your own existing Dataverse tables!

If you want to run the **cross-environment Dataverse** exercises in **Lab 1.3 (Copilot Studio)**, **Lab 2.2 (Lovable)**, or **Lab 3.2 (CLI Developer)** in a fresh non-Production Power Platform environment, **Lab 0.1** gives you **three zero-friction paths** — including two that require **zero Power Platform CLIs or local coding-agent plugins**:

## Quick Facts

- **Used By:** Optional Dataverse binding in **Lab 1.3 (Copilot Studio)**, **Lab 2.2 (Lovable)**, and **Lab 3.2 (CLI Developer)**
- **Time:** ~2–5 min depending on path
- **What It Provisions:** Unmanaged solution `ContosoEquipmentHub` with 4 linked tables (`Asset Category`, `Site Location`, `Equipment Asset`, `Service Request`), 4 Alternate Keys, and 30 linked demo rows
- **Open in GitHub:** [`ContosoEquipmentHub_Starter_Unmanaged.zip`](https://github.com/danieag/copilot-managed-runtime-lab/blob/main/assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip) · [`ContosoEquipmentHub-SampleData.xlsx`](https://github.com/danieag/copilot-managed-runtime-lab/blob/main/assets/sample-data/ContosoEquipmentHub-SampleData.xlsx). Select **Download raw file** on each page.

## Choose Your Setup Path in Lab 0.1

| Path | Local CLIs / Plugins Needed? | Time | Best For |
| --- | --- | --- | --- |
| **Option 1 — Manual Download & Maker Portal Import** | **None!** (Browser only) | ~3–5 min | Everyone — works in **any** Dataverse environment today with zero CLI setup and exact `dny_` schema guaranteed. |
| **Option 2 — Copilot Cowork + Microsoft Dataverse Plugin *(Preview)*** | **None!** (Browser only) | ~5 min | Cowork / Frontier users who want a **100% AI-native browser workflow** (no `pac`, no local Dataverse plugin — uses Cowork's built-in Dataverse MCP + skills!). |
| **Option 3 — CLI Fast-Track (`pac` + `Seed-SampleData.ps1`)** | `pac` + `az` or `dataverse` CLI | ~90 sec | Developers who already have Power Platform CLIs installed and want instant idempotent seeding + N:N technician Contacts. |

## Chapters

| Chapter | Topic | Time | Paths Included |
| --- | --- | --- | --- |
| [0.1](01-optional-dataverse-solution-and-sample-data.md) | Optional Dataverse Setup: Starter Solution, Sample Data & Cowork Dataverse Plugin | ~2–5 min | Direct `.zip`/`.xlsx` Download · Cowork Dataverse Plugin *(Preview)* · CLI Fast-Track |

---

Open **[Lab 0.1 — Optional Dataverse Setup](01-optional-dataverse-solution-and-sample-data.md)** to pick your preferred path, or skip directly to **[Section 1 · Maker Track](../01-maker-cowork-code-studio/README.md)**!
