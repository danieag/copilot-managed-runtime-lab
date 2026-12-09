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
2. **Invoke the built-in App skill (Prompt 1):** Send the app prompt. Cowork invokes its **App skill**, provisions your personal managed environment if needed, and builds the demo using fictional records bundled in the app.
3. **Refine conversationally (Prompt 2):** Stay in the same Cowork thread and ask for targeted layout or feature refinements (for example, team cards, severity filter pills, and a clean handoff summary view). Changes save automatically as you iterate.
4. **Test → Publish → Share:** Open the app from the editing screen or Cowork conversation list to test it as an end user. Click **Publish** to make your latest version live, then click **Share** to generate an organization sharing link — keeping in mind that **Publish** updates the live version, **Share** controls access, and **data-source permissions still apply** per user.

## Visual Preview

![Copilot Cowork (GA) — Contoso Daily Field Standup Live Preview, Code Toggle & Publish Button](../../docs/images/sec01-cowork-app-preview.png)

## Copy Prompt

> **How to run:** Paste **Prompt 1** directly into **Microsoft Copilot → Cowork** (`https://m365.cloud.microsoft`), wait for the App skill to generate your interactive app, then paste **Prompt 2** to refine it!

### Prompt 1 — Create the Daily Field Standup & Shift Handoff App (Paste in Copilot Cowork)

```text
Build an interactive app called "Contoso Daily Field Standup" to help my field operations team run our 15-minute shift handoff.

Create two in-app demo tables, Handoff Items and Shift Leads, and populate them with fictional Contoso records. Include a date, shift, and category on each handoff item so the counts reflect the selected shift. Keep new notes and status changes in app memory for this session only; reset to the original sample records on reload. Do not create or connect Dataverse tables, SharePoint lists, or any other external data source. Show a "Sample data" badge.

Include:
- A top shift summary bar showing Date, Active Shift (Day / Swing / Night), and counts of Open Blockers, Equipment Alerts, and Completed Checkpoints.
- A filterable list of shift handoff items with Area (Oslo, Stockholm, Amsterdam, Munich, Seattle), Priority (Critical, High, Normal), Owner, Status, and a quick toggle to mark items Resolved.
- A "+ Log Handoff Note" form so technicians can add a new equipment observation or safety note during standup.
- Keep the interface clean, modern, and scannable for both desktop and mobile screens.
```

### Prompt 2 — Refine Layout & Add Team Cards (Paste in Same Cowork Thread)

```text
Refine the app with two focused improvements:
1. Add a "Team On Duty" card strip at the top showing each shift lead with their site, role, and number of assigned open items.
2. Add a "Generate Shift Summary" panel that compiles all open Critical/High items and unresolved blockers into a clean copyable handoff summary for the incoming shift.

Use the existing in-app demo tables. Do not add a live data source.
```

### Prompt 3 *(Optional)* — Clean Up a Test App Conversationally (Paste in Cowork)

*(Only run this when you want to permanently remove a throwaway test app! Deletion is permanent — if you instead want to pause access while keeping data, an admin can **Block** the app in Lab 4.5.)*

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
- [ ] Prompt 2 updated the live preview with the **Team On Duty** card strip and **Generate Shift Summary** panel.
- [ ] You tested the app in preview, clicked **Publish**, and verified you can open the published app URL (and share link if permitted by your org's sharing rule).
- [ ] Opening [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/) lists your newly published Cowork app.

## Troubleshooting

- **"Build apps" isn't working or Cowork won't create an app:** Ask an admin to check **MAC → Copilot → Settings → View all → Build apps in Copilot** (verify your account isn't excluded) and confirm **usage-based billing for Cowork** is active.
- **Colleague opens the share link and sees a licensing/credits warning banner:** Sharing grants access to the app UI, not runtime billing coverage — the recipient needs **Power Apps Premium** or inclusion in a **Copilot Managed Runtime** spending policy (see [Lab 4.4](../04-admin-governance/04-licensing-and-copilot-credits.md)).

## Next Step

- Continue to **[Lab 1.2 — Copilot Code (Frontier): Interactive Canvas, Local vs. Cloud & CMR Publishing](02-copilot-code-frontier-app.md)** to explore split-screen Preview/Code view, click-to-edit canvas selection, and publishing from Copilot Code!
