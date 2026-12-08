# Lab 1.1 — Copilot Cowork: Build, Refine, Publish & Share an App from Chat

> **Section:** 1 · Maker Track (Cowork · Code · Studio) | **Time:** ~12 min | **Track:** Maker | **Mode:** Browser Walkthrough (No CLI Needed)
> **Plugins & Skills:** Microsoft 365 Copilot **Cowork** *(GA)* — built-in **App skill**

## Goal

Experience the fastest path from business problem to governed Microsoft 365
app: use the built-in **App skill** in **Copilot Cowork** to describe a
**Contoso Daily Field Standup & Shift Handoff** app directly in chat, attach
real Microsoft 365 context, refine the UI conversationally, test it before
publishing, **Publish** a stable version, and **Share** it with colleagues —
while observing how CMR automatically enforces Entra ID sign-in and tenant
policies with zero hosting setup.

## Prerequisites

- An active **Microsoft 365 Copilot** license.
- Access to **Cowork** in [Microsoft Copilot](https://m365.cloud.microsoft).
- **Usage-based billing** enabled for **Cowork** in Microsoft 365 admin center *(see [Lab 4.4](../04-admin-governance/04-licensing-and-copilot-credits.md))*.
- **Build apps in Copilot** enabled for your account in MAC (**Copilot → Settings → View all → Build apps in Copilot**, On by default — see [Lab 4.2](../04-admin-governance/02-governing-creation-surfaces.md)).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Open Cowork & ground with M365 context:** Open [`https://m365.cloud.microsoft`](https://m365.cloud.microsoft) in your work browser profile and select **Cowork**. Optionally attach a relevant Microsoft 365 document, spreadsheet, meeting note, or message (for example, `assets/sample-data/equipment-assets.csv` uploaded to OneDrive, or your own team standup notes).
2. **Invoke the built-in App skill (Prompt 1):** Send a plain-language prompt describing the app you need. Cowork automatically invokes its **App skill**, provisions your personal managed environment (if this is your first CMR app), can generate a data schema in supported connectors directly (no placeholder-first step needed), and builds an interactive app.
3. **Refine conversationally (Prompt 2):** Stay in the same Cowork thread and ask for targeted layout or feature refinements (for example, team cards, severity filter pills, and a clean handoff summary view). Changes save automatically as you iterate.
4. **Test → Publish → Share:** Open the app from the editing screen or Cowork conversation list to test it as an end user. Click **Publish** to make your latest version live, then click **Share** to generate an organization sharing link — keeping in mind that **Publish** updates the live version, **Share** controls access, and **data-source permissions still apply** per user.

## Visual Preview

![Copilot Cowork (GA) — Contoso Daily Field Standup Live Preview, Code Toggle & Publish Button](../../docs/images/sec01-cowork-app-preview.png)

## Copy Prompt

> **How to run:** Paste **Prompt 1** directly into **Microsoft Copilot → Cowork** (`https://m365.cloud.microsoft`), wait for the App skill to generate your interactive app, then paste **Prompt 2** to refine it!

### Prompt 1 — Create the Daily Field Standup & Shift Handoff App (Paste in Copilot Cowork)

```text
Build an interactive app called "Contoso Daily Field Standup" to help my field operations team run our 15-minute shift handoff.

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
```

### Prompt 3 *(Optional)* — Clean Up a Test App Conversationally (Paste in Cowork)

*(Only run this when you want to permanently remove a throwaway test app! Deletion is permanent — if you instead want to pause access while keeping data, an admin can **Block** the app in Lab 4.5.)*

```text
Delete my app named "Contoso Daily Field Standup".
```

## What to Expect & Approvals

- **Auto-provisioned Personal Managed Environment:** If this is your first CMR app, Microsoft automatically creates a private, Dataverse-free personal managed environment in your tenant's **Default Environment Group** — governed immediately by your org's 19-connector baseline, CSP, and sharing rules.
- **Auto-save vs. Publish:** Changes save automatically while refining in Cowork, but people you share the app with only see updates after you click **Publish** again.
- **Share link responsibility:** Anyone inside your organization with the Cowork share link can open the app (subject to having Power Apps Premium or a CMR runtime spending policy), while connected data sources continue enforcing each user's own Entra permissions.
- **Visible to IT immediately:** Within ~15 minutes of creation, your app appears in **Microsoft 365 admin center → Apps → All apps** with its owner, region, environment group, and connected dependencies.
- **Want Cowork to create Dataverse tables too (Zero Local CLIs)?** If your admin installed the **Microsoft Dataverse plugin** in MAC (`Agents → Tools → Plugins → Microsoft Dataverse`), try **Option 2 in [Lab 0.1](../00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md)** to design custom Dataverse tables, seed sample data with approval cards, and build a CMR app directly from Cowork!

## Verify It Worked

- [ ] Cowork invoked the built-in **App skill** and rendered **Contoso Daily Field Standup** interactively.
- [ ] Prompt 2 updated the live preview with the **Team On Duty** card strip and **Generate Shift Summary** panel.
- [ ] You tested the app in preview, clicked **Publish**, and verified you can open the published app URL (and share link if permitted by your org's sharing rule).
- [ ] Opening [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/) lists your newly published Cowork app.

## Troubleshooting

- **"Build apps" isn't working or Cowork won't create an app:** Ask an admin to check **MAC → Copilot → Settings → View all → Build apps in Copilot** (verify your account isn't excluded) and confirm **usage-based billing for Cowork** is active.
- **Colleague opens the share link and sees a licensing/credits warning banner:** Sharing grants access to the app UI, not runtime billing coverage — the recipient needs **Power Apps Premium** or inclusion in a **Copilot Managed Runtime** spending policy (see [Lab 4.4](../04-admin-governance/04-licensing-and-copilot-credits.md)).
- **Teammate can't see data from a connected SharePoint list:** App sharing ≠ data sharing; grant them permission on the underlying SharePoint site/list and have them approve the first-launch connection consent dialog.

## Next Step

- Continue to **[Lab 1.2 — Copilot Code (Frontier): Interactive Canvas, Local vs. Cloud & CMR Publishing](02-copilot-code-frontier-app.md)** to explore split-screen Preview/Code view, click-to-edit canvas selection, and publishing from Copilot Code!
