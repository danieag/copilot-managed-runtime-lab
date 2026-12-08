# Lab 3.12 — Optional: Shared Connections (`allowedActions` Proxy) & Official Microsoft Samples

> **Section:** 3 · CLI & SDK (Developer Track) | **Time:** ~12 min | **Track:** Developer (Optional) | **Mode:** Optional Bonus (Pick Any)
> **Plugins & Skills:** `copilot-managed-runtime` (`/add-data-source`, `/list-connectors`, `/init-app`, `/dev`), `ms` CLI (`connector list-actions`, `app add data-source`)

## Goal

Master two advanced developer patterns straight from Microsoft's official CMR
SDK documentation and repository:
1. **Option 1 — Shared Connections & Least-Privilege `allowedActions` Proxy:** Understand and configure a **shared connection** (`sharedConnectionId` in `ms.config.json`) where end users access a common data source (such as a SQL Server inventory table) *without* needing their own database accounts, while CMR's platform-enforced **connection proxy** restricts every request strictly to the `allowedActions` declared in `ms.config.json`!
2. **Option 2 — Onboard an Official Microsoft Sample App (`/init-app`):** Clone one of Microsoft's official sample React apps from [`microsoft/Copilot-Managed-Runtime/samples`](https://github.com/microsoft/Copilot-Managed-Runtime/tree/main/samples) (**`TaskManager`**, **`CodeFlow`**, or **`LearningHub`**) into `workspaces/` and bring it onto CMR cleanly using `/init-app`!

## Prerequisites

- Global `@microsoft/cmr-cli` (`ms >= 1.1.0`) signed into your lab tenant (`ms auth status`).
- *(For Option 1 live binding)* A connector and authentication type marked **Shareable** in the Microsoft connector catalog (e.g., SQL Server with **SQL Server Authentication**) allowed by your environment's ACP/DLP policy *(if your Personal Dev Env uses the default 19-connector policy where SQL Server is excluded, Option 1 can run as a hands-on policy check + `ms.config.json` schema drill!)*.

## How It Works (Step-by-Step & Skills Breakdown)

1. **How CMR's Connection Proxy Protects Shared Connections:**
   - The underlying connection is **never** shared directly with end users (so they cannot reuse it in other apps).
   - Every runtime request passes through CMR's **connection proxy**, which checks `allowedActions` in `ms.config.json` before forwarding to the data source.
   - **Table permissions** under `dataSets` use lowercase HTTP-style verbs: `["get"]` (read-only), `["get", "post"]`, `["get", "patch"]`, `["get", "post", "patch", "delete"]`.
   - **Action permissions** directly on the `connectionReferences` entry use **exact case-sensitive Action IDs** discovered via `ms connector list-actions --connector <id> --search <term>`.
   - **Deployment gate:** `ms app deploy` validates that every shared connection table/reference has a non-empty `allowedActions` list — missing `allowedActions` fails deployment automatically!
2. **Onboarding Official Microsoft Samples (`TaskManager`, `CodeFlow`, `LearningHub`):**
   - Copies a sample app from `microsoft/Copilot-Managed-Runtime/samples/<SampleName>` into gitignored `workspaces/<sample-slug>`, runs `/init-app` (`ms app init`) without overwriting source code, installs dependencies, and launches `ms app dev` to study Microsoft's reference architecture and component patterns firsthand!

## Copy Prompt

> **How to run:** This chapter is **100% optional** — choose **Option 1** (Shared Connections & `allowedActions` proxy drill) and/or **Option 2** (Onboard an official Microsoft sample app via `/init-app`)!

### Option 1 — Shared Connections & Least-Privilege `allowedActions` Proxy Drill

Inspect how CMR's shared connection proxy works, check whether a shareable connector (like `shared_sql`) is enabled in your environment, and practice configuring least-privilege `allowedActions`.

```text
Inside workspaces/technician-shift-workbench, walk me through Microsoft Copilot Managed Runtime's Shared Connections and `allowedActions` connection-proxy architecture:

1. Check `ms connector list --search sql --json` (and `ms connector list-actions --connector shared_sql --search procedure --json` if allowed) to see whether `shared_sql` is permitted in my current CMR environment or blocked by the Default Environment Group's 19-connector baseline.
2. Explain clearly (with exact JSON examples for `ms.config.json`):
   - When to choose a **Shared Connection** (`sharedConnectionId`, e.g., SQL Server Authentication for a read-only product/parts catalog) vs. a **Per-User Connection** (Entra ID passthrough for Dataverse/SharePoint/Outlook).
   - Why CMR's connection proxy enforces **table `allowedActions`** (`["get"]` vs. `["get","post","patch","delete"]`) and **action `allowedActions`** (exact case-sensitive Action IDs from `ms connector list-actions`) at the platform layer — AND the critical security reminder that allowing `get` still runs under the shared connection's credentials (so use a least-privilege DB account!).
3. Ask me whether I have a real shareable connection (like SQL Server) in an environment where that connector is allowed and want to wire `ms app add data-source --connector shared_sql --as table` + least-privilege `allowedActions` right now — or keep this as a read-only design & `ms.config.json` audit!
```

### Option 2 — Clone & Onboard an Official Microsoft Sample App (`TaskManager`, `CodeFlow`, or `LearningHub`)

Test `/init-app` on one of Microsoft's official reference apps from `microsoft/Copilot-Managed-Runtime/samples`!

```text
Help me explore one of Microsoft's official Copilot Managed Runtime sample apps from `https://github.com/microsoft/Copilot-Managed-Runtime/tree/main/samples` (`TaskManager`, `CodeFlow`, or `LearningHub`):

1. Ask me which sample app I want to inspect (`TaskManager`, `CodeFlow`, or `LearningHub`) and fetch ONLY that sample folder cleanly into gitignored `workspaces/cmr-sample-<name>` (without modifying any tracked files in this lab repo!).
2. Inspect its `package.json`, `vite.config.ts`, and `src/` architecture so I can see Microsoft's official conventions for CMR SDK usage, state/connector structure, and UI layout.
3. Ask my explicit approval before invoking the `copilot-managed-runtime` `/init-app` skill (`ms app init`) inside `workspaces/cmr-sample-<name>` to register it as a local CMR app, run `npm install`, `npm run build`, and start `ms app dev` (do NOT deploy to cloud — and remind me I can clean it up afterward with `/delete-app`!).
```

## What to Expect & Approvals

- **Credential hygiene for shared connections:** Because a shared connection runs under its own stored credentials rather than the signed-in user's identity, always pair `allowedActions` with a **least-privilege service/database account** that can access only the exact tables/views the app needs.
- **No silent app creation:** Option 2 always lets you inspect the sample source first and asks your explicit approval before running `ms app init`.

## Verify It Worked

- [ ] *(Option 1)* You verified connector policy availability for shareable connectors and know the exact `allowedActions` structure for tables (`get`/`post`/`patch`/`delete`) vs. actions (case-sensitive Action IDs) in `ms.config.json`.
- [ ] *(Option 2)* An official Microsoft sample app was fetched into `workspaces/`, inspected, and (if approved) registered via `/init-app` and launched cleanly in `ms app dev`.

## Troubleshooting

- **Deployment fails with "missing allowed actions":** Open `ms.config.json` (or ask your coding agent to audit it) and confirm every table under `dataSets` and every action connection using `sharedConnectionId` has a non-empty `allowedActions` array.
- **End users are still asked to sign in to a connection:** Verify the connection uses a **Shareable** authentication type (for example, SQL Server Authentication rather than Entra ID OAuth) — or check if the app also uses separate per-user connectors like Office 365 Users.
- **Shared connection stops working for everyone at once:** Have the connection owner verify whether the shared credentials expired or database permissions changed.

## Next Step

- **Section 3 · CLI & SDK (Developer Track) complete!**
- Advance to **[Section 4 · Admin & Governance Track](../04-admin-governance/README.md)** → **[Lab 4.1 — Day-0 Governance, Admin Roles & Environment Routing](../04-admin-governance/01-roles-routing-and-default-governance.md)** to see how IT governs every app built across Sections 1, 2, and 3!
