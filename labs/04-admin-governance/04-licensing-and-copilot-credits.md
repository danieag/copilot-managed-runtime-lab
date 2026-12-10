# Lab 4.4 — Licensing & Copilot Credits Spending Policies (Build vs. Run Cost Control)

> **Section:** 4 · Admin & Governance Track | **Time:** ~12 min | **Track:** Admin | **Mode:** FinOps Design & MAC Cost Management Walkthrough
> **Plugins & Skills:** Microsoft 365 Admin Center (`Copilot > Cost management`), Power Platform Admin Center (`Manage capacity`)

## Goal

Design and verify a clear, predictable **Copilot Credits & Licensing strategy**
so makers can build apps cleanly and shared end users are **never blocked by an
unlicensed banner** — without risking runaway spend:
1. Separate **Build billing** (per authoring surface) from **Run billing** (universal across all CMR apps).
2. Configure Microsoft's recommended **Broad Baseline (100 credits / US$1 per user/month) + Cohort Policies (1,000 credits / US$10)** pattern in **MAC → Copilot → Cost management**.
3. Master **Power Apps Premium precedence**, **billing draw-down order** (Prepaid Capacity Packs → P3 → Pay-As-You-Go), **overlapping policy tie-breakers**, and the in-app **Request more** credit workflow!

## Prerequisites

- To **create** spending policies or turn on usage-based billing: **Global Administrator** or **Billing Administrator** in MAC.
- To **edit** existing spending policies/alerts: Global Admin, Billing Admin, **AI Administrator**, or **License Administrator**.
- To **view** consumption reports only: any of the above, plus **AI Reader** or **Global Reader**. *(Remember: Power Platform Admin alone does NOT include MAC Cost management!)*

## How It Works (Step-by-Step & Skills Breakdown)

1. **Understand the Build vs. Run Billing Split:**
   - **Building an app:**
     - **Copilot Cowork** → M365 Copilot license + user spending policy selecting **Copilot Cowork** (MAC).
     - **Copilot Code** → M365 Copilot license + user spending policy selecting **Copilot Code** (MAC).
     - **Copilot Studio Apps** → Microsoft Copilot harness credits via PPAC environment capacity allocation OR MAC resource-based spending policy *(check PPAC **Manage capacity** to see where an environment is managed!)*.
     - **CMR CLI (`ms`)** → **Free (no license required)** to create, build, or deploy!
   - **Running ANY CMR app (including `ms app dev` and shared apps):**
     - **Power Apps Premium license** *(used FIRST — zero Copilot Credits consumed for normal app calls within daily Power Platform request limits!)*, **OR**
     - User spending policy in MAC selecting **`Copilot Managed Runtime`** (**`0.1` Copilot Credits per API call** — `1 credit = 10 API calls`, where static assets at launch, connector calls, Dataverse calls, and publishing each count as calls).
     - **Does NOT cover CMR runtime:** M365/D365 seeded Power Apps rights, M365 Copilot alone, Copilot Studio environment billing, or simply having an app shared with you!
     - **Billed separately on top:** Specialized AI services like **Work IQ** APIs.
2. **Walk Through Microsoft's 4-Step Recommended MAC Setup (`Copilot → Cost management`):**
   - **Step 1 — Usage-based billing & draw-down order:** Prepaid Capacity Packs → Copilot Credit Pre-Purchase Plan (P3) → Azure Pay-As-You-Go meter (recommended fallback so users aren't abruptly blocked if prepaid credits deplete).
   - **Step 2 — Broad Baseline Policy (`+ Add spending policy`):** Name `"CMR apps runtime for all users"`, scope **All users** *(do NOT exclude Power Apps Premium holders — their license is used first automatically!)*, service **`Copilot Managed Runtime`**, monthly per-user limit **`100` credits (~US$1 / ~1,000 API calls)**, plus budget-owner alerts.
   - **Step 3 — Cohort Policies for Heavier Teams:** Create security-group-scoped policies (e.g., `1,000` credits / US$10/mo) for operations teams running apps all day.
   - **Step 4 — Overlapping Policy Resolution & `Request more` Workflow:**
     - Only **one** policy applies per user per service: **highest per-user monthly limit wins** → tie-break by **highest policy spending limit** → tie-break by **most recently created**.
     - Reaching a limit does **not** fall back to another policy — users click **Request more** inside the app, and admins approve in MAC **Cost management** (limits reset on the 1st of each month; moving groups mid-month preserves existing month-to-date consumption).

## Visual Preview

![MAC Copilot → Cost Management — Credits Overview, Spending Policies & Credit Requests](../../docs/images/sec04-mac-cost-management.png)
![MAC Spending Policy — Selecting Copilot Managed Runtime Alongside Work IQ API & Copilot Cowork](../../docs/images/sec04-mac-spending-policy-cmr.png)

## Copy Prompt

> **Optional AI cost estimator:** Follow the MAC `Copilot > Cost management` steps above to configure spending policies directly. Use this optional prompt if you want an AI assistant to model monthly Copilot Credits and USD estimates for your own user counts (100% read-only).

```text
Estimate monthly Copilot Managed Runtime Copilot Credits and approximate USD cost (US$1 = 100 credits, 0.1 credits/API call; read-only, no billing changes):
1. Ask me for my counts (or use Contoso defaults: 300 total employees, 40 daily ops users, 25 Power Apps Premium holders, 15 active makers).
2. Compare optimistic (1 asset call/launch) vs. conservative (10 asset calls/launch) monthly estimates, excluding Power Apps Premium holders from CMR runtime credit burn and flagging Work IQ MCP calls as billed separately.
3. Recommend monthly per-user credit caps for three MAC policies: Broad Baseline (All users, CMR), Operations Cohort (security group, CMR), and Maker Build Cohort (Cowork + Copilot Code).
```

## What to Expect & Approvals

- **Spending policies are ceilings, not purchases:** Creating a 100-credit baseline policy for All Users reserves **US$0** up front — you pay only for actual API calls consumed by non-Premium users.
- **Deleting a policy never refunds credits:** Past consumption remains in Cost Management reports; adjust limits or alerts rather than deleting policies mid-month.

## Verify It Worked

- [ ] You verified which admins hold **Billing Administrator** (or Global Admin) to manage **MAC → Copilot → Cost management**.
- [ ] You checked **PPAC → Manage capacity** to see whether your Copilot Studio environments are managed in PPAC or MAC Cost management.
- [ ] You produced a concrete **Broad Baseline + Cohort** spending policy design separating **Build** (`Cowork` / `Copilot Code` / `Copilot Studio`) from **Run** (`Copilot Managed Runtime` + `Power Apps Premium` precedence).

## Troubleshooting

- **Shared user sees a warning banner saying they can't run the app (even though they have M365 E5 + M365 Copilot):** Neither M365 Copilot nor M365/D365 seeded Power Apps rights cover CMR runtime — include the user in a **Copilot Managed Runtime** spending policy in MAC (or assign **Power Apps Premium**).
- **Power Platform Admin can't see `Copilot → Cost management` in MAC:** Expected! Assign **Billing Administrator** (to create/manage policies) or **AI Reader / Global Reader** (to view reports).
- **Developer running `ms app dev` locally hits a licensing warning:** Building with `ms` CLI is free, but **running** any CMR app (even locally inside the App Player!) requires Power Apps Premium or a CMR runtime spending policy.

## Next Step

- Continue to **[Lab 4.5 — Centralized App Inventory (`All apps`), Quarantine (Block/Unblock) & Owner Handover (`ms admin`)](05-inventory-quarantine-and-owner-handover.md)** to oversee every app across your tenant and practice real incident response & offboarding!
