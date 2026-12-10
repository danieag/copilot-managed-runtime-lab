# Lab 1.1 — Copilot Cowork: Build, Refine, Publish & Share an App from Chat

> **Section:** 1 · Maker Track (Cowork · Code · Studio) | **Time:** ~12 min | **Track:** Maker | **Mode:** Browser Walkthrough (No CLI Needed)
> **Plugins & Skills:** Microsoft 365 Copilot **Cowork** *(GA)* — built-in **App skill**

## Goal

Experience the fastest path from business problem to governed Microsoft 365
app: use the built-in **App skill** in **Copilot Cowork** to describe a
**Contoso Daily Field Standup & Shift Handoff** app directly in chat, attach
optional Microsoft 365 design context, refine the UI conversationally, test it
with fictional data, **Publish** a stable version, and **Share** it with colleagues —
while observing how CMR automatically enforces Entra ID sign-in and tenant
policies with zero hosting setup.

## Prerequisites

- An active **Microsoft 365 Copilot** license.
- Access to **Cowork** in [Microsoft Copilot](https://m365.cloud.microsoft).
- **Usage-based billing** enabled for **Cowork** in Microsoft 365 admin center *(see [Lab 4.4](../04-admin-governance/04-licensing-and-copilot-credits.md))*.
- **Build apps in Copilot** enabled for your account in MAC (**Copilot → Settings → View all → Build apps in Copilot**, On by default — see [Lab 4.2](../04-admin-governance/02-governing-creation-surfaces.md)).
- No Dataverse environment, solution, tables, or data files are needed for this lab.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Open Cowork:** Open [`https://m365.cloud.microsoft`](https://m365.cloud.microsoft) in your work browser profile and select **Cowork**. No attachment is required. If you want to try grounding, attach a mock standup note as design context, not as a live data source.
2. **Build the core standup app (Prompt 1):** Send Prompt 1. Cowork invokes its built-in **App skill**, provisions your personal managed environment if needed, and generates the demo using fictional records in app memory.
3. **Layer features one action at a time (Prompts 2 & 3):** Stay in the same Cowork thread to add the quick-entry form, then add the team card strip and copyable shift summary. Changes save automatically as you iterate.
4. **Test → Publish → Share:** Open the app to test it as an end user, click **Publish** to make your latest version live, then click **Share** to generate an organization sharing link — keeping in mind that **Publish** updates the live version, **Share** controls access, and **data-source permissions still apply** per user.

## Visual Preview

![Copilot Cowork (GA) — Contoso Daily Field Standup Live Preview, Code Toggle & Publish Button](../../docs/images/sec01-cowork-app-preview.png)

## Copy Prompt

> **How to run:** Paste each prompt into **Microsoft Copilot → Cowork** (`https://m365.cloud.microsoft`) one at a time in the same thread, waiting for each update to finish before sending the next.

### Prompt 1 — Create the standup board

Generates the core app with fictional session-only data, shift counters, and a filterable handoff list.

```text
Build an interactive app called "Contoso Daily Field Standup" for a 15-minute shift handoff.

Use two fictional in-app tables (Handoff Items and Shift Leads) across Oslo, Stockholm, Amsterdam, Munich, and Seattle. Keep edits in session memory only, reset on reload, connect no external data sources, and show a "Sample data" badge.

Include a shift summary bar (Date, Day/Swing/Night shift, Open Blockers, Equipment Alerts, Completed Checkpoints) and a filterable list of items with Area, Priority, Owner, Status, and a quick Resolve toggle.
```

### Prompt 2 — Add the quick handoff form

Adds an inline form so technicians can log new observations during standup.

```text
Add a "+ Log Handoff Note" form so technicians can add a new equipment observation or safety note with area, priority, and owner. Save new items in app session memory only and keep the interface clean on desktop and mobile.
```

### Prompt 3 — Add team strip and shift summary

Adds shift-lead workload cards and a copyable summary for the incoming shift.

```text
Add two focused additions using the existing in-app tables (no live data source):
1. A "Team On Duty" card strip at the top showing each shift lead, site, role, and open item count.
2. A "Generate Shift Summary" panel compiling open Critical and High items into a copyable handoff note.
```

### Prompt 4 *(Optional)* — Clean up the test app

Run only when you want to permanently delete this throwaway app (to pause access instead, an admin can **Block** it in Lab 4.5).

```text
Delete my app named "Contoso Daily Field Standup".
```

## What to Expect & Approvals

- **Auto-provisioned Personal Managed Environment:** If this is your first CMR app, Microsoft automatically creates a private, Dataverse-free personal managed environment in your tenant's **Default Environment Group** — governed immediately by your org's 19-connector baseline, CSP, and sharing rules.
- **Sample data is not shared operational data:** Publishing and sharing the app lets others run the demo, but each open starts from the original fictional rows. Edits are not saved or shared.
- **Auto-save vs. Publish:** Changes save automatically while refining in Cowork, but people you share the app with only see updates after you click **Publish** again.
- **Share link responsibility:** Anyone inside your organization with the Cowork share link can open the app (subject to having Power Apps Premium or a CMR runtime spending policy), while connected data sources continue enforcing each user's own Entra permissions.
- **Visible to IT immediately:** Within ~15 minutes of creation, your app appears in **Microsoft 365 admin center → Apps → All apps** with its owner, region, environment group, and connected dependencies.
- **Optional live-data exercise:** If your admin installed the **Microsoft Dataverse plugin** in MAC (`Agents → Tools → Plugins → Microsoft Dataverse`), **Option 2 in [Lab 0.1](../00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md)** is a separate exercise for creating and seeding actual Dataverse tables from Cowork. Skip it for this lab.

## Verify It Worked

- [ ] Cowork invoked the built-in **App skill** and rendered **Contoso Daily Field Standup** interactively.
- [ ] You added a fictional handoff note and resolved an item in preview without a data connection. Reloading restored the original rows.
- [ ] Prompt 3 updated the live preview with the **Team On Duty** card strip and **Generate Shift Summary** panel.
- [ ] You tested the app in preview, clicked **Publish**, and verified you can open the published app URL (and share link if permitted by your org's sharing rule).
- [ ] Opening [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/) lists your newly published Cowork app.

## Troubleshooting

- **"Build apps" isn't working or Cowork won't create an app:** Ask an admin to check **MAC → Copilot → Settings → View all → Build apps in Copilot** (verify your account isn't excluded) and confirm **usage-based billing for Cowork** is active.
- **Colleague opens the share link and sees a licensing/credits warning banner:** Sharing grants access to the app UI, not runtime billing coverage — the recipient needs **Power Apps Premium** or inclusion in a **Copilot Managed Runtime** spending policy (see [Lab 4.4](../04-admin-governance/04-licensing-and-copilot-credits.md)).

## Next Step

- Continue to **[Lab 1.2 — Copilot Code (Frontier): Interactive Canvas, Local vs. Cloud & CMR Publishing](02-copilot-code-frontier-app.md)** to explore split-screen Preview/Code view, click-to-edit canvas selection, and publishing from Copilot Code!
