# Lab 3.2 — Cross-Environment Dataverse, M365 Connectors & Policy Preflight

> **Section:** 3 · CLI & SDK (Developer Track) | **Time:** ~12 min | **Track:** Developer | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `copilot-managed-runtime` (`/list-connectors`, `/add-dataverse`, `/add-office365-users`, `/add-office365`, `/add-teams`, `/add-data-source`)

## Goal

Demonstrate one of Copilot Managed Runtime's biggest architectural superpowers:
**hosting environment ≠ data environment**. First run design-time governance
discovery (`/list-connectors` + `ms connector list-actions`) to see exactly
which connectors and operations your org's ACP/DLP policies allow or block.
Then bind your existing **`<YOUR_SOLUTION_NAME>`** Dataverse tables from
**`<YOUR_ENV_ALIAS>`** directly into your Personal-Env Managed App using
`shared_commondataserviceforapps` + **`--dataverse-environment-id <guid>`**,
enrich the header with your live Entra profile & CSP-safe base64 photo via
`/add-office365-users`, and wire an Outlook or Teams shift escalation action!

## Prerequisites

- **Lab 3.1** completed (`workspaces/technician-shift-workbench` running via `ms app dev`).
- **Optional Dataverse tables:** If you don't already have the `ContosoEquipmentHub` tables in `<YOUR_ENV_ALIAS>`, complete **[Lab 0.1 — Optional Dataverse Setup](../00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md)** (choose direct `.zip`+Excel download in `make.powerapps.com`, **Cowork + Microsoft Dataverse plugin**, or the 90-second CLI script `Seed-SampleData.ps1`), bind any existing Dataverse tables in your tenant, or run standalone with Office 365 Users, Outlook, and Teams.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Design-time DLP/ACP preflight (`/list-connectors`):** Runs `ms connector list` (and `ms connector list-actions`) to inspect Allowed vs. Blocked connectors and blocked escape-hatch actions (e.g., open-ended HTTP requests, Dataverse unbound/bound actions) *before* writing code.
2. **Cross-environment Dataverse binding (`/add-dataverse` → `/add-data-source`):** Uses exact connector ID `shared_commondataserviceforapps` (never legacy `shared_commondataservice`) with `--dataverse-environment-id <env-guid>` to pull live `<YOUR_PREFIX>_equipmentasset`, `<YOUR_PREFIX>_servicerequest`, and `<YOUR_PREFIX>_sitelocation` rows from `<YOUR_ENV_ALIAS>` into your separate CMR hosting environment — running once per table and generating strongly typed clients under `generated/`.
3. **M365 identity & escalation connectors (`/add-office365-users`, `/add-office365` / `/add-teams`):** Wires your Entra display name, job title, manager, and base64 `data:` photo (fully compliant with CMR's default `img-src 'self' data:` CSP) plus an optional one-click Shift Escalation email/message modal.
4. **Shared-connection policy check (`allowedActions`) & live local test:** Verifies `ms.config.json` (confirming `shared_commondataserviceforapps` and zero missing `allowedActions` on any shared connection), builds cleanly, and tests live data inside `ms app dev`.

## Visual Preview

![Technician Shift Workbench — Live Cross-Environment Dataverse Snapshot, Office 365 Profile & M365 Escalation Actions](../../docs/images/sec03-cmr-technician-workbench.png)
![First-Launch Connection Consent Dialog — End-User Per-Connector Approval for Office 365 Users, Outlook, Teams & Dataverse](../../docs/images/sec03-cmr-connection-consent.png)

## Copy Prompt

> **How to run:** Run Prompts 1–4 one action at a time to check connector governance, wire your Entra profile, bind cross-environment Dataverse tables, and verify locally. Add optional Prompt 5 for Outlook and Teams escalation actions.

### Prompt 1 — Check connector governance policies

Inspects live ACP/DLP policies before adding any connectors so you see what is allowed or blocked up front.

```text
Inside `workspaces/technician-shift-workbench`, run `ms connector list --json` and `ms connector list-actions --connector <id> --json` for `shared_commondataserviceforapps`, `shared_office365users`, `shared_office365`, and `shared_teams`. Flag items where `behavior !== "Allow"` (v1.1.0 reports `"Block"`) and show a short Allowed vs. Blocked summary table including stripped actions like `HttpRequest`.
```

### Prompt 2 — Wire Office 365 profile and avatar

Connects `shared_office365users` and replaces the placeholder header badge with your real Entra profile and CSP-safe photo.

```text
Inside `workspaces/technician-shift-workbench`, bind Office 365 Users (`ms app add data-source --connector shared_office365users --as action --use-sso --non-interactive`). Display my real display name, job title, department, manager, and a CSP-safe base64 `data:` avatar (`UserPhotoMetadata` + `UserPhoto_V2`) in the Workbench header.
```

### Prompt 3 — Bind cross-environment Dataverse tables

Generates typed clients for your three `<YOUR_SOLUTION_NAME>` tables in `<YOUR_ENV_ALIAS>` without creating duplicate tables.

```text
Resolve `<YOUR_ENV_ALIAS>`'s Dataverse `EnvironmentId` GUID (via `power-platform-router` if installed, or active CLI/MCP). Inside `workspaces/technician-shift-workbench`, bind these three existing `<YOUR_SOLUTION_NAME>` tables via `shared_commondataserviceforapps` (never create tables; never use legacy `shared_commondataservice`), running one command per table with `--as table --use-sso --dataverse-environment-id <guid> --table <logical> --non-interactive`:
- `<YOUR_PREFIX>_equipmentasset`
- `<YOUR_PREFIX>_servicerequest`
- `<YOUR_PREFIX>_sitelocation`
```

### Prompt 4 — Wire the live snapshot UI and verify locally

Connects the generated Dataverse services into "Field Equipment Snapshot", checks `ms.config.json`, and reloads local dev.

```text
Inside `workspaces/technician-shift-workbench`, wire the generated default-export Dataverse services and Choice label maps (unwrapping both `data.value` and bare arrays) into "Field Equipment Snapshot": live KPIs (Assets Needing Service, Open Critical/High Requests, Total Sites), filterable asset list with site and open request count, and a "+ Log Shift Service Request" modal creating a real `<YOUR_PREFIX>_servicerequest` row. Verify `ms.config.json` (zero missing `allowedActions`), run `npm run build`, restart `ms app dev`, and print my Local App Player URL.
```

### Prompt 5 *(Optional)* — Add Outlook email and Teams alert

Layers one-click shift escalation modals on top of the working Dataverse app.

```text
Inside `workspaces/technician-shift-workbench`, keep all existing features intact and add two escalation modals:
1. Bind Outlook (`shared_office365`, `--as action --use-sso --non-interactive`) with a "Handoff Email" modal calling `Office365OutlookService.SendEmailV2` (default `To:` to my signed-in email with a shift summary).
2. Bind Teams (`shared_teams`, `--as action --use-sso --non-interactive`) with a "Teams Alert" modal discovering Teams (`GetAllTeams`) and channels (`GetChannelsForGroup`) and posting via `PostMessageToConversation`.
Verify `ms.config.json`, run `npm run build`, restart `ms app dev`, and print my Local App Player URL.
```

## What to Expect & Approvals

- **One table per CLI invocation:** `ms app add data-source --connector shared_commondataserviceforapps --as table --use-sso --dataverse-environment-id <guid> --table <logical> --non-interactive` works cleanly out of the box in `@microsoft/cmr-cli >= 1.1.0` — run once per table to generate typed default-export services and Choice label maps under `generated/`.
- **First-launch connection consent:** When you reload the Local App Player URL after adding connectors, CMR displays the platform **connection consent dialog** showing the exact permissions each connector can (and cannot) perform. Approve once to stream live data!
- **Schema changes later:** If you ever add a column in Dataverse, run `ms app refresh data-source` to regenerate `generated/` cleanly — never hand-edit files inside `generated/`.

## Verify It Worked

- [ ] `/list-connectors` and `ms connector list-actions` surfaced live ACP/DLP Allowed vs. Blocked status.
- [ ] `generated/` contains strongly typed TypeScript services for `Office365Users` and your lab Dataverse tables (plus Outlook/Teams if approved), and `ms.config.json` points to `shared_commondataserviceforapps`.
- [ ] The Local App Player header shows your real Entra profile, manager, and photo.
- [ ] The **Field Equipment Snapshot** tab displays your live Equipment Assets & Service Requests from `<YOUR_ENV_ALIAS>` even though the app is hosted in your Personal Developer Environment!

## Troubleshooting

- **CMR account is in a different tenant than `<YOUR_ENV_ALIAS>`:** Cross-environment Dataverse works across any Dataverse environment **within the same Microsoft Entra tenant**. If you signed `ms auth login` into a different tenant, either run `ms auth switch` to match `<YOUR_ENV_ALIAS>`'s tenant, or test standalone with `/add-office365-users` + `/add-sharepoint` / `/add-office365`.
- **`OperationNotFound` on Dataverse table CRUD (GitHub Issue #20):** Use `--connector shared_commondataserviceforapps --as action --dataverse-environment-id <guid> --table <logical>` (or inspect `ListRecordsWithOrganization` / `CreateRecordWithOrganization` in `generated/`).
- **403 in browser DevTools Network tab:** An org ACP or classic DLP policy blocked that operation — inspect with `ms connector list-actions --connector <id>` (see [Knowledge Guide](KNOWLEDGE.md#8-governance-mac-vs-ppac-reality-auditing--copilot-credits)).

## Next Step

- Continue to **[Lab 3.3 — Git Inner Loop: Branching, App Branding, Cloud Preview, Deploy & Rollback](03-git-preview-deploy-and-rollback.md)** — experience CMR's Git-native branching, cloud Preview URLs, production deploy, and instant short-SHA rollback!
