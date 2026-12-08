# Lab 1.2 — Copilot Code (Frontier): Interactive Canvas, Local vs. Cloud & CMR Publishing

> **Section:** 1 · Maker Track (Cowork · Code · Studio) | **Time:** ~15 min | **Track:** Maker | **Mode:** Frontier Preview Walkthrough
> **Plugins & Skills:** **Copilot Code** *(Frontier Preview)* — unified Microsoft Copilot app (**Code** tab)

## Goal

Explore **Copilot Code (Frontier Preview)** as a hands-on CMR app builder:
bring in real sample data (`assets/sample-data/equipment-assets.csv` or M365
work context), build an interactive **Contoso Shift SLA & Equipment Readiness
Board**, practice **Preview**, **Code view**, **Select on canvas**, and
**Iterate / Revert**, understand Copilot Code's **local vs. cloud** execution
and consent guardrails, and publish the finished app directly to **Copilot
Managed Runtime**!

## Prerequisites

- Enrolled in Microsoft's **[Frontier preview program](https://adoption.microsoft.com/copilot/frontier-program/)**.
- **Microsoft 365 Copilot** license + included in a **Copilot Code** spending policy in Microsoft 365 admin center *(only users in a Copilot Code spending policy can build apps in Copilot Code — see [Lab 4.2](../04-admin-governance/02-governing-creation-surfaces.md) & [Lab 4.4](../04-admin-governance/04-licensing-and-copilot-credits.md))*.
- Unified **Microsoft Copilot** app on Windows (Beta channel) or the **Microsoft Copilot mobile app** (iOS/iPadOS/Android) for cloud sessions.
- *(Optional)* Download [`assets/sample-data/equipment-assets.csv`](../../assets/sample-data/equipment-assets.csv) from this repository to drag-and-drop into Copilot Code as sample input.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Choose Cloud vs. Local session:** Open the **Code** tab in Microsoft Copilot. Start a **Cloud** session for a managed, cross-device maker workflow (also accessible from the Copilot mobile app), or a **Local** project if you want to point Copilot Code at a local folder and edit raw files directly in **Code view**.
2. **Ground with a file or work context (Prompt 1):** Drag and drop `equipment-assets.csv` (or reference your M365 work context via the composer) and describe the interactive app you want. Answer any clarifying questions Copilot Code asks before generating the live preview.
3. **Explore the interactive canvas (Prompt 2):**
   - Switch between **Preview** (live rendered app) and **Code view** (inspect generated files; editable in local projects).
   - Use **Select on canvas** to click a specific card, KPI, or chart directly in the preview and ask for a surgical change!
   - Practice **Iterate & revert** — ask for an experimental tweak, then ask Copilot Code to revert if you prefer the prior layout.
   - Review every **consent prompt** carefully (network calls, extensions/MCP, shell commands, or outside-folder access) — avoid clicking **Always allow** casually because it applies to both existing and future sessions until turned off!
4. **Explicit Publish & Share to Copilot Managed Runtime (Prompt 3):** Remember that building and auto-saving in Copilot Code does **not** publish the app. Explicitly tell Copilot Code to publish to CMR (`"Publish it"`), then ask it to share with specific colleagues or groups and verify the live app inside [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/).

## Visual Preview

![Copilot Code (Frontier) — Live Split-Screen Preview of Contoso Shift SLA & Readiness Board](../../docs/images/sec01-copilot-code-preview.png)

## Copy Prompt

> **How to run:** Open the **Code** tab in Microsoft Copilot, optionally attach [`assets/sample-data/equipment-assets.csv`](../../assets/sample-data/equipment-assets.csv), and paste **Prompt 1** → **Prompt 2** → **Prompt 3** one turn at a time!

### Prompt 1 — Build an Interactive Shift SLA & Equipment Readiness Board (Paste in Copilot Code)

```text
Build a lightweight, interactive web app for Copilot Managed Runtime called "Contoso Shift SLA & Readiness Board" that helps regional supervisors review fleet readiness and calculate repair SLA urgency.

Use the attached equipment data (or generate 10 realistic Contoso industrial assets across Oslo, Stockholm, Amsterdam, Munich, and Seattle) and include:
1. A Kanban board grouped by status (Operational, Needs Inspection, Under Maintenance, Critical Escalation) where users can update status and add quick supervisor notes.
2. An interactive SLA & Cost Calculator card where entering Condition Score (0–100), Estimated Repair Cost, and Downtime Hours calculates the recommended SLA tier (P1 Immediate / P2 24h / P3 Planned).
3. Clean filter controls by Site Location and Search, with light/dark theme styling.
```

### Prompt 2 — Use "Select on Canvas" & Focused Refinement (Paste in Copilot Code)

*(Tip: Before sending this prompt, click **Select on canvas** and click the KPI header or Kanban card you want Copilot Code to modify!)*

```text
Refine the selected area so each equipment card shows a color-coded condition score badge (green >= 75, amber 50–74, red < 50) and add a "Ready for Shift Handoff" filter button that highlights only Critical and Needs Inspection items. Keep all other sections unchanged.
```

### Prompt 3 — Publish to Copilot Managed Runtime & Share (Paste in Copilot Code)

```text
Publish this app to Copilot Managed Runtime so it is live at a hosted URL. After publishing succeeds, show me how to share it with a colleague in my organization and remind me whether sharing the app shares any underlying data sources.
```

## What to Expect & Approvals

- **Preview feature notice:** Building and publishing apps to Copilot Managed Runtime from Copilot Code is a **Frontier preview** capability; exact button labels and preview support can vary slightly by client platform.
- **Consent guardrails:** By default, Copilot Code asks your permission before making network calls, running terminal commands, using MCP/extensions, or reading/writing files outside folders already in use. Keep **Always allow** off unless you intentionally trust the full scope.
- **Publishing is always explicit:** Building previews your draft privately; live production updates only when you explicitly ask Copilot Code to publish (`"Publish it"` / `"Make it live"`).
- **Bonus capabilities in Copilot Code:** You can also explore scheduled device **Automations** (no GitHub account required) or connect an optional **GitHub** account to open PRs on code projects.

## Verify It Worked

- [ ] Copilot Code built **Contoso Shift SLA & Readiness Board** and displayed a live interactive **Preview**.
- [ ] You switched to **Code view** and tested **Select on canvas** to apply a targeted UI change in one turn.
- [ ] Explicitly asking Copilot Code to **Publish** deployed the app to **Copilot Managed Runtime** and returned a live URL.
- [ ] The published app appears alongside your other CMR apps at [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/).

## Troubleshooting

- **I don't see the `Code` tab in Microsoft Copilot:** Confirm your tenant is enrolled in the **Frontier preview program**, the Windows Copilot app is on the **Beta** target channel (`TargetChannel = beta`), **Code** is on the Copilot allow list, and your account is covered by a **Copilot Code** spending policy in MAC.
- **Preview won't render for an artifact:** Some non-web artifacts cannot be previewed on every device; ensure you asked for an interactive web app for Copilot Managed Runtime.
- **Permission prompt keeps appearing or was over-granted:** Review your **Always allow** settings in Copilot Code and disable it whenever you want per-action prompts restored.

## Next Step

- Continue to **[Lab 1.3 — Copilot Studio → Apps: Structured Authoring, Canvas Annotation & Live Data](03-copilot-studio-create-apps.md)** to experience Copilot Studio's 5-zone authoring canvas, canvas annotation, and connecting live SharePoint or existing Dataverse tables!
