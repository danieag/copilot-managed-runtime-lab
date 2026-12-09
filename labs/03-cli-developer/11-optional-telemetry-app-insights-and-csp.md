# Lab 3.11 — Optional: App Telemetry (Application Insights), CSP Debugging & CLI Telemetry

> **Section:** 3 · CLI & SDK (Developer Track) | **Time:** ~12 min | **Track:** Developer (Optional) | **Mode:** Optional Bonus (Pick Any)
> **Plugins & Skills:** `@microsoft/cmr-apps` (`setConfig` logger), `@microsoft/applicationinsights-web`, `ms telemetry`, Browser DevTools (`F12`)

## Goal

Master all **three levels of observability** documented for Copilot Managed
Runtime developers — and experience firsthand how CMR's strict default
**Content Security Policy (CSP)** protects outbound network traffic:
1. **App Telemetry (`setConfig({ logger: { logMetric } })`):** Wire the CMR SDK's built-in metric hook (session load performance + network request summaries) to **Azure Monitor Application Insights** (or a local console logger when you don't have an Azure resource handy).
2. **Live CSP Violation Diagnosis (`connect-src 'self'` & `frame-ancestors`):** See how CMR's default 15-directive CSP blocks unapproved outbound telemetry/API calls in Browser DevTools (`F12 → Console`) and capture the exact narrow origin + directive to request from an IT admin (bridging straight into **[Lab 4.3](../04-admin-governance/03-connectors-csp-sharing-and-fabric.md)**!).
3. **CLI & Build Telemetry (`ms telemetry` & `ms app build-status`):** Inspect and control local CLI telemetry (`--remote` vs. `--console`) and inspect server build diagnostics (`ms app build-status --commit <sha>` + `ms app info`).

## Prerequisites

- **Lab 3.1** (or `workspaces/technician-shift-workbench`) running locally with `ms app dev`.
- *(Optional for Option 1 live Azure ingestion)* An **Azure Monitor Application Insights** connection string from the Azure portal (if you don't have one, Option 1 also supports a zero-Azure console logger mode so you can inspect live `Metric` payloads immediately!).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Three Telemetry Layers in CMR:**
   - **App Telemetry:** Forwarded from `@microsoft/cmr-apps` via `setConfig({ logger: { logMetric } })` after the app loads (note: startup failures before the app loads appear in MAC **Monitor**, not inside app telemetry!).
   - **Platform Monitoring:** Automatic zero-code health metrics & alerts in **MAC → Apps → Monitor** (28-day retention, P75 latency/TTI — covered in **[Lab 4.6](../04-admin-governance/06-monitoring-alerts-and-purview-audit.md)**).
   - **CLI Telemetry:** Anonymized CLI diagnostics controlled via `ms telemetry status`, `ms telemetry enable`, and `ms telemetry disable` (`--remote` and/or `--console`).
2. **Wire `setConfig` once at app startup:** Register a single `logger.logMetric(value: Metric)` handler (in `src/main.tsx` or `src/telemetry.ts`) forwarding `value.type` and `value.data` either to `appInsights.trackEvent({ name: value.type }, value.data)` or to structured console inspection in local dev — never logging sensitive/PII data.
3. **Diagnose CSP (`connect-src 'self'` & `frame-ancestors`) in DevTools:** Understand why Application Insights ingestion endpoints are blocked by default until an admin appends the exact ingestion origin to `connect-src` (merging with `'self'`), and why embedding a CMR app in SharePoint/another portal requires adding that host origin to `frame-ancestors` (default `'self' https://*.powerapps.com`).

## Visual Preview

![MAC Default Environment Group — 15-Directive Content Security Policy & Blocked-Content Report](../../docs/images/sec04-mac-csp-15-directives.png)

## Copy Prompt

> **How to run:** This chapter is **100% optional** — pick **Option 1** (App Telemetry + CSP diagnostic lab) and/or **Option 2** (CLI Telemetry & Build Diagnostics)!

### Option 1 — Wire CMR SDK `setConfig` Telemetry & Practice CSP Diagnosis

Register the official `@microsoft/cmr-apps` `setConfig` logger in **Technician Shift Workbench** and inspect real runtime `Metric` payloads and CSP console behavior.

```text
Inside workspaces/technician-shift-workbench, help me instrument app telemetry and practice diagnosing CMR Content Security Policy (CSP) blocks:

1. Ask me whether I want to:
   - (A) Wire a real Azure Monitor Application Insights connection string using `@microsoft/applicationinsights-web` + `setConfig({ logger: { logMetric } })` from `@microsoft/cmr-apps` (remember NEVER to hardcode secrets in a public repo; read from `VITE_APPINSIGHTS_CONNECTION_STRING` in gitignored `.env.local`!), OR
   - (B) Use a zero-Azure local diagnostic logger via `setConfig({ logger: { logMetric } })` that displays live SDK `Metric` events (`value.type`, `value.data`) in a compact collapsible "SDK Telemetry Inspector" drawer inside Technician Shift Workbench.
2. Implement my chosen option cleanly in a dedicated `src/telemetry.ts` module called once at app startup (ensuring zero sensitive user/record data is logged), verify `npm run build` (0 errors), and start `ms app dev`.
3. Give me a crisp 5-step Browser DevTools (`F12 > Console > Errors`) checklist showing:
   - How to spot a `Refused to connect to 'https://...' because it violates Content Security Policy directive: "connect-src 'self'"` error when Application Insights ingestion isn't yet allowlisted.
   - How to hand the exact narrow ingestion origin (no wildcards `*`!) to an admin for **MAC > Apps > Settings > Environment groups > Content security policy** (testing in **Report-Only** mode first, then **Enforced** — Lab 4.3).
   - The exact KQL query (`customEvents | order by timestamp desc`) to verify ingested metrics in Application Insights > Monitoring > Logs.
```

### Option 2 — Explore CLI Telemetry (`ms telemetry`) & Server Build Diagnostics

Inspect what diagnostic events the `ms` CLI emits locally and verify build/deployment state without changing live production.

```text
Inside workspaces/technician-shift-workbench, run a safe CLI telemetry and build-diagnostics walkthrough (do NOT deploy or modify live production):

1. Run `ms telemetry status` to show my current `--remote` and `--console` telemetry settings, and explain what `ms telemetry enable --console` vs. `ms telemetry disable --remote` does (confirming before toggling anything, and restoring my preferred setting afterward).
2. Run `ms app info --json` to show the current server-side app state (including the abbreviated 7-char deployed commit SHA if deployed) and `ms app build-status --commit <latest-pushed-sha>` to inspect build outcome and logs — highlighting why a successful `build-status` does NOT prove that commit is currently deployed live.
```

## What to Expect & Approvals

- **Startup failures live in Platform Monitoring:** SDK `setConfig` telemetry only fires *after* the SPA boots cleanly — if an app fails to load due to policy or auth blocks, inspect **MAC → Apps → Monitor** ([Lab 4.6](../04-admin-governance/06-monitoring-alerts-and-purview-audit.md)).
- **CSP propagation delay:** When an admin adds an Application Insights origin to `connect-src` or a SharePoint host to `frame-ancestors`, allow several minutes for platform propagation before reloading.
- **Avoid secrets in Git:** Always keep real Application Insights connection strings out of committed source files (or note that CMR's native Git Secret Scanning watches for leaked credentials on push!).

## Verify It Worked

- [ ] *(Option 1)* `src/telemetry.ts` registers `setConfig({ logger: { logMetric } })` once at startup, compiles cleanly with `npm run build`, and surfaces live SDK `Metric` payloads in `ms app dev` (or forwards to Application Insights after `connect-src` allowlisting).
- [ ] *(Option 2)* `ms telemetry status`, `ms app info`, and `ms app build-status` returned clean local/server telemetry diagnostics.

## Troubleshooting

- **Application Insights shows zero `customEvents`:** Open DevTools (`F12 → Console → Errors`) — you'll likely see a CSP `connect-src 'self'` block naming the Azure Monitor ingestion URL (`https://<region>.in.applicationinsights.azure.com`). Have an admin add that exact origin to `connect-src` in the environment group's CSP rule.
- **Embedding the app in SharePoint shows a refused-to-frame error:** Default `frame-ancestors` is `'self' https://*.powerapps.com` — request an admin to append your exact SharePoint tenant origin (`https://<your-tenant>.sharepoint.com`) to `frame-ancestors`.

## Next Step

- Continue to **[Lab 3.12 — Optional: Shared Connections (`allowedActions` Proxy) & Official Microsoft Samples](12-optional-shared-connections-proxy-and-samples.md)**, or jump to **[Section 4 · Admin & Governance Track](../04-admin-governance/README.md)**!
