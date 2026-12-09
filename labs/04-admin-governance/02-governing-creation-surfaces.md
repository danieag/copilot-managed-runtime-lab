# Lab 4.2 — Governing All 5 App-Creation Surfaces (Cowork, Code, Studio, CLI & Lovable)

> **Section:** 4 · Admin & Governance Track | **Time:** ~15 min | **Track:** Admin | **Mode:** Hands-On Admin Tour (Read-Only or Reversible Lab Toggle)
> **Plugins & Skills:** MAC, PPAC, `pac admin` CLI (`update-tenant-settings`), Microsoft Entra Admin Center

## Goal

Master the **exact administrative control lever** for each of the **5 ways**
users can build apps on Copilot Managed Runtime — because each surface has its
own default state and admin location:
1. **Copilot Cowork** *(On by default)* — MAC `Build apps in Copilot` setting
2. **Copilot Code** *(No separate app-creation switch)* — allow Code access and cover users with a `Copilot Code` spending policy
3. **Copilot Studio** *(On by default)* — `pac admin update-tenant-settings` (toggle + Entra security group scoping)
4. **CMR CLI (`ms`) & External Artifacts** — separate controls in PPAC `Copilot → Settings → Copilot Managed Runtime` / Environment Group Rules
5. **Lovable** *(Opt-in)* — Entra `Lovable managed apps` admin consent + both PPAC toggles

## Prerequisites

- **Manage role** (`Power Platform Administrator` or `Global Administrator`) in your non-Production lab tenant to inspect (and optionally test reversible changes on) these settings; **Billing Administrator** (or Global Admin) for Copilot Code spending policies.
- `pac` CLI signed into your lab tenant (`pac auth list`) for inspecting/scoping Copilot Studio app creation.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Surface 1 — Copilot Cowork (`MAC → Copilot → Settings → View all → Build apps in Copilot`):**
   - Controls **only** app building in Cowork (`All users`, `No users`, or `Specific users and groups`).
   - Turning it off blocks creating/editing new Cowork apps while still allowing users to open, share, or delete apps they built previously.
   - **Bonus — Microsoft Dataverse plugin for Cowork *(Preview)*:** To let makers design Dataverse tables, seed sample rows, and build Dataverse-backed CMR apps directly in Cowork (see **[Lab 0.1](../00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md)**), install the plugin in **MAC → Agents → Tools → Plugins → Microsoft Dataverse → Install** (`All users` or `Specific users and groups`). *(Cowork connects through the Power Platform Dataverse connector, so no separate PPAC MCP client allowlisting is needed!)*
2. **Surface 2 — Copilot Code (`MAC → Copilot → Code → Overview`):**
   - Review **Access** and **Manage spending policies**. Allow Copilot Code for your pilot users and include them in a spending policy that selects **Copilot Code** (also available under **Copilot → Cost management**).
   - **If users can use Copilot Code, they can build apps there.** There is no separate app-creation switch for Code. The **Code readiness** options shown below, such as **Turn on local Code sessions**, govern features of Code, not app creation.
3. **Surface 3 — Microsoft Copilot Studio (`pac admin update-tenant-settings`):**
   - App creation is on by default and controlled through two [Power Platform tenant settings](https://learn.microsoft.com/en-us/copilot/managed-runtime/admin/apps/#control-app-creation-in-copilot-studio), not the PPAC setting for the CMR CLI shown below:
     - **Turn off/on globally:** `powerPlatform.powerapps.enableManagedAppsMcsPreview` (`'off'` / `'on'`)
     - **Restrict to specific Entra Security Group(s):** `powerPlatform.powerapps.enabledGroupsManagedAppsMcsPreview` (`'<SGID>'` or comma-separated `'<SGID1>,<SGID2>'`)
   - *Important UI cache note:* Open Copilot Studio browser tabs cache tenant settings for up to **15 minutes** until refreshed!
4. **Surface 4 — CMR CLI (`ms`) & External Artifacts (`PPAC → Copilot → Settings → Copilot Managed Runtime`):**
   - Open **Allow app creation with the Copilot Managed Runtime command line interface (CLI)** and select the environment. In the panel shown below, **Microsoft default** allows environment admins to create apps, **On for everyone** allows anyone in the environment, and **Off** is labeled as allowing no one. Verify the effective policy with a non-admin developer account when testing a shared environment.
   - **External artifacts in Copilot Managed Runtime** is a separate setting, off by default and required for `--repo none` GitHub Actions CI/CD and Lovable.
   - Can be configured per **Environment** or per **Environment Group** (`Manage → Environment groups → <group> → Rules`). Remember: publishing a rule at the **Environment Group** level **locks** the setting for every environment in that group (no per-environment exceptions).
5. **Surface 5 — Lovable (`Entra + PPAC`):**
   - Requires tenant-wide admin consent for **Lovable managed apps** (`2679639a-43b1-48b5-add7-85cedd49f1fc`) + **both** PPAC toggles above (full setup in **[Lab 2.1](../02-lovable/01-tenant-and-workspace-setup.md)**).

## Visual Preview

![Cowork: Build apps in Copilot applies only to Cowork and offers All users, No users, or Specific users and groups](../../docs/images/sec04-mac-cowork-build-apps.png)
![Copilot Code: Overview shows Manage spending policies and Code readiness settings, not a separate app-creation switch](../../docs/images/sec04-mac-copilot-code-readiness.png)
![PPAC Copilot Managed Runtime settings: External artifacts and CLI app creation, not Copilot Studio app creation](../../docs/images/sec04-ppac-managed-apps.png)
![PPAC CLI app-creation panel: Microsoft default, On for everyone, and Off](../../docs/images/sec04-ppac-cli-app-creation.png)

## Copy Prompt

> **How to run:** Paste this prompt into GitHub Copilot / Claude Code to inspect your current Copilot Studio tenant settings read-only via `pac admin` and generate a complete 5-surface pilot rollout playbook (asking explicit confirmation before ever changing any tenant setting!).

```text
Run a safe, READ-ONLY audit of my 5 Copilot Managed Runtime app-creation surface controls in my non-Production lab tenant (do NOT modify any tenant setting unless I explicitly approve!):

1. Verify `pac auth list` points to my non-Production lab tenant (block Production!). Run `pac admin list-tenant-settings` (or `pac admin update-tenant-settings --help` if read-only listing isn't exposed in this PAC version) and inspect the current values of:
   - `powerPlatform.powerapps.enableManagedAppsMcsPreview`
   - `powerPlatform.powerapps.enabledGroupsManagedAppsMcsPreview`
2. Build a crisp **5-Surface Pilot Rollout Control Table** tailored for an enterprise pilot (e.g., restricting initial creation to a single Pilot Security Group `<PILOT_SG_GUID>`):
   - **Copilot Cowork:** exact MAC path (`Copilot > Settings > View all > Build apps in Copilot` → Specific users and groups).
   - **Copilot Code:** review `Copilot > Code > Overview`, and scope the `Copilot Code` spending policy to the pilot group. There is no separate app-creation switch.
   - **Copilot Studio:** exact ready-to-run `pac admin update-tenant-settings` commands (both disabling globally and scoping to `<PILOT_SG_GUID>`, noting the 15-minute browser tab cache!).
   - **CMR CLI (`ms`) & External Artifacts:** exact PPAC path (`Copilot > Settings > Copilot Managed Runtime` vs. `Manage > Environment groups > Rules`, noting environment-group rule locking).
   - **Lovable:** Entra `Lovable managed apps` (`2679639a-43b1-48b5-add7-85cedd49f1fc`) + both PPAC toggles + Lovable workspace admin setting.
3. Ask me whether I want to keep this read-only OR test scoping `enabledGroupsManagedAppsMcsPreview` to a lab test security group (requiring my explicit confirmation first, with the exact rollback command ready).
```

## What to Expect & Approvals

- **Safe by default:** The prompt performs read-only inspection and generates exact pilot commands; any live `pac admin update-tenant-settings` write requires your explicit approval.
- **No cross-contamination between settings:** Turning off **Build apps in Copilot** in MAC affects **Cowork only** — it does **not** disable Copilot Studio, Copilot Code, or the `ms` CLI!
- **Group-rule locking in PPAC:** Enabling or disabling CLI Creation or External Artifacts on an Environment Group locks that setting for every environment inside that group.

## Verify It Worked

- [ ] You located **MAC → Copilot → Settings → View all → Build apps in Copilot** and know it governs Cowork only.
- [ ] You found **Copilot → Code → Overview → Manage spending policies** and know that app creation follows Code access and spending-policy coverage.
- [ ] You verified the exact `pac admin update-tenant-settings` keys controlling Copilot Studio app creation (`enableManagedAppsMcsPreview` & `enabledGroupsManagedAppsMcsPreview`).
- [ ] You located **PPAC → Copilot → Settings → Copilot Managed Runtime** and verified **Allow app creation with the Copilot Managed Runtime command line interface (CLI)** and **External artifacts in Copilot Managed Runtime** separately.
- [ ] You have a clear 5-surface pilot governance matrix covering Cowork, Code, Studio, CLI, and Lovable.

## Troubleshooting

- **I changed `enableManagedAppsMcsPreview` via PAC CLI, but Copilot Studio still shows the `App` tile:** Refresh the Copilot Studio browser tab (open tabs cache tenant settings for up to 15 minutes).
- **Per-environment CLI toggle is grayed out / locked in PPAC:** The environment belongs to an **Environment Group** with a published group-level rule — edit the rule on the Environment Group (`Manage → Environment groups → Rules`) or move the environment to a dedicated group.
- **Developers can't run `ms app create` in a shared environment even though they're makers:** Check the environment or group setting. **Microsoft default** permits environment admins; a successful test as an admin doesn't prove your non-admin makers have access.

## Next Step

- Continue to **[Lab 4.3 — Connectors & MCPs (ACP + Classic DLP), CSP, Sharing, Security Groups & Fabric BaaS](03-connectors-csp-sharing-and-fabric.md)** to master runtime data protection and browser sandboxing!
