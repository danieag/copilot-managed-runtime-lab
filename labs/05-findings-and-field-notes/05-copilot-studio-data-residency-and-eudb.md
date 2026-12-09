# Guide 5.5 — Data Residency & EU Data Boundary for Copilot Studio App Building

> **Section:** 5 · Field Notes, Best Practices & Findings | **Time:** ~5 min read | **Track:** Findings | **Mode:** Concept & Best-Practice Guide
> **Plugins & Skills:** Microsoft Copilot Studio Apps, Microsoft Entra ID (`country` & `PreferredDataLocation`), EU Data Boundary, Microsoft Graph PowerShell

One of the easiest compliance traps to miss when enabling **Copilot Studio →
Create apps** is that **the published app's geography** and **the app-building
data's geography** are determined by **two completely different signals**!

## 1. Critical Split: Published App Geography vs. App-Building Geography

- **Published CMR App:** Stored in your **Power Platform environment's geography** (`PPAC → Manage → Environments → Region`).
- **App-Building Data & Processing (While Building in Copilot Studio):** Stored and processed in a geography resolved from the **maker's Microsoft Entra sign-in token** — **NOT** from the Power Platform environment!

> [!WARNING] Why This Matters for Compliance & Sovereignty
> If a maker builds inside a European Power Platform environment, **but their
> Entra ID `country` attribute is set to `US`**, Copilot Studio routes their
> **app-building data outside the EU** — even though the environment itself is
> in Europe!

## 2. Exact 3-Tier Token Priority: How App-Building Geography Is Determined

Copilot Studio reads the maker's sign-in token in strict top-to-bottom priority
order:

1. **Priority 1 — User's Preferred Data Location (PDL)** *(Multi-Geo tenants only)*: Takes absolute precedence over everything below.
2. **Priority 2 — User's `country` Attribute in Microsoft Entra ID**: Included in the token **whenever it is a 2-letter ISO code** (e.g., `FR`, `DE`, `NO`, `SE`, `US`).
   - **Overrides the tenant's country immediately** — the tenant's country is not even checked!
   - **Unrecognized 2-letter code = hard failure:** If the 2-letter code isn't recognized, Copilot Studio refuses to start the app-building session (*"service unavailable"*) and does **NOT** fall back to a default geography!
   - **Spelled-out names are ignored:** A value like `"France"` or `"Norway"` is ignored and falls through to Priority 3.
   - **`usageLocation` is NOT read:** Setting a user's license usage location has **zero effect** on where app-building data is placed!
3. **Priority 3 — Tenant's Country or Region (Fallback Only)**: Selected when the Entra tenant was originally created. Used **only** when the user has no PDL and their `country` attribute is blank or not a 2-letter value.

> [!NOTE] Custom `ctry` Claims Mapping
> If your identity team configured custom claims mapping for the `ctry` claim
> in Microsoft Entra ID, review that mapping with your identity architects
> before relying on standard token resolution.

## 3. EU Data Boundary Compliance Requirements

To ensure **Copilot Studio app-building data stays inside the EU Data
Boundary**, **BOTH** conditions below must be true simultaneously:

1. **Tenant & Environments in EU/EFTA Macro Region + EU Billing Address:**
   - Your tenant and all Power Platform environments must sit in the **`European Union (EU) and European Free Trade Association (EFTA)`** Macro Region Geography, with a billing address in an EU Data Boundary country.
   - **Watch out:** Neither **`Europe and United Kingdom (UK)`** nor **`Europe, UK, Middle East, Africa`** is part of the EU Data Boundary!
2. **Every Maker's Token Resolves to an EU or EFTA Country:**
   - **Multi-Geo:** Valid 3-letter `PreferredDataLocation` referencing an EU/EFTA country.
   - **Non-Multi-Geo with 2-letter `country`:** Must be a valid EU/EFTA 2-letter code (tenant country is ignored whenever a 2-letter `country` is present!).
   - **Empty / non-2-letter `country`:** Tenant country/region must be in EU/EFTA.

## 4. Where Admins Audit & Fix Maker Profiles

| Setting | Where to Check or Update |
| --- | --- |
| **Preferred Data Location (Multi-Geo)** | Cloud-only: Microsoft Graph PowerShell (`Update-MgUser`). Verify in `MAC → Users → Active users → <user> → Account`. Hybrid synced users: update in on-premises Active Directory & sync via Entra Connect. |
| **User `country` Attribute** | Cloud-only: `Entra Admin Center → Entra ID → Users → <user> → Edit properties → Contact information → Country or region` (always use a valid **2-letter** code!). Hybrid synced users: update in on-premises AD. |
| **Tenant Country or Region** | `MAC → Settings → Org settings → Organization profile`. |
| **Environment Geography** | `PPAC → Manage → Environments → Region` column. |

<details>
<summary>See Microsoft Graph PowerShell Audit & Remediation Snippets</summary>

```powershell
# 1. Audit all makers for incorrect, unrecognized, or missing 2-letter country codes
Connect-MgGraph -Scopes "User.Read.All"
Get-MgUser -All -Property UserPrincipalName,Country |
    Select-Object UserPrincipalName,Country

# 2. Set a user's 2-letter Country code (non-Multi-Geo)
Connect-MgGraph -Scopes "User.ReadWrite.All"
Update-MgUser -UserId "<user-upn>" -Country "FR"

# 3. Set a user's Preferred Data Location (Multi-Geo tenants only)
Update-MgUser -UserId "<user-upn>" -PreferredDataLocation "<geo-code>"
```

Audit specifically for:
- **Incorrect 2-letter codes** (silently override tenant country and push build data across borders!),
- **Unrecognized 2-letter codes** (cause *"service unavailable"* errors with no fallback), and
- **Empty or spelled-out country strings** (fall back to tenant country — risky if tenant country differs from environment geography!).

</details>

## Related Official Microsoft Learn Sources

- [Data residency when building apps in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/geo-data-residency-build-apps?view=o365-worldwide)
- [Power Platform and Dynamics 365 macro region geography](https://learn.microsoft.com/en-us/power-platform/admin/macro-regions)
- [What is the EU Data Boundary?](https://learn.microsoft.com/en-us/privacy/eudb/eu-data-boundary-learn)
