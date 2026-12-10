# Welcome — Copilot Managed Runtime Lab

Master **Microsoft Copilot Managed Runtime (CMR)** end to end — across every
maker surface, partner builder, pro-code CLI workflow, and enterprise IT
governance control — using real, ready-to-paste prompts verified against
official Microsoft Learn and Lovable documentation.

## How It Works (4 Quick Steps)

1. **Pick your persona track:** Filter the sidebar by **Maker** (Cowork · Code · Copilot Studio), **Lovable** (Partner Builder), **Developer** (`ms` CLI & SDK), **Admin** (MAC · PPAC · Entra · Purview), or **Findings** (Verified Field Notes & Best-Practice Guides) — every section is modular and self-contained!
2. **Scan the 3-minute Knowledge Guide first:** Each of the 5 core sections (Sections 1–5) opens with a plain-English **Knowledge & Architecture Guide** covering licensing, data boundaries, and platform rules.
3. **Optional Dataverse Data Pack (Lab 0.1):** You can finish the Maker Track with fictional in-app data and skip Lab 0.1. If you want to connect Dataverse in Labs 1.3, 2.2, or 3.2 and need starter tables, open **[Lab 0.1](00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md)** for setup options. Open **Settings** (top right) to set your **Environment Alias**, **Solution Name**, and **Publisher Prefix** once.
4. **Paste, review & approve:** Browser labs give ready-to-paste prompts for Cowork, Copilot Code, Copilot Studio, and Lovable; CLI & Admin labs stay local/read-only first and require explicit confirmation before deploying, sharing, or mutating tenant settings.

## What You'll Build (Preview)

![Copilot Cowork (GA) — Live Interactive Preview & Publish of Contoso Daily Field Standup](../docs/images/sec01-cowork-app-preview.png)
![Copilot Code (Frontier) — Split-Screen Kanban Preview of Contoso Shift SLA & Readiness Board](../docs/images/sec01-copilot-code-preview.png)
![Technician Shift Workbench — Live CLI-Built CMR App Connected Cross-Environment to Dataverse & M365](../docs/images/sec03-cmr-technician-workbench.png)
![Unified CMR Portal (managedapps.cloud.microsoft) — Cowork, Copilot Code & CLI Apps Side by Side](../docs/images/sec01-managedapps-portal.png)
![Microsoft 365 Admin Center — Centralized All Apps Inventory & Quarantine Detail Panel](../docs/images/sec04-mac-app-detail-panel.png)
![Microsoft 365 Admin Center — Default Environment Group with 5 Day-0 CMR Governance Rules](../docs/images/sec04-mac-env-groups.png)

## One Governed Runtime, Five Complete Tracks

Every build path in Copilot Managed Runtime — from a 60-second chat prompt in
Copilot Cowork to a GitHub Enterprise CI/CD pipeline — deploys onto the **exact
same governed runtime** (`managedapps.cloud.microsoft`) with Entra ID SSO,
15-directive Content Security Policy (CSP), connector ACP/DLP, and Purview
Audit (`519`):

- **Section 1 · Maker Track (4 Labs):** Build, refine, publish, and share apps in **Copilot Cowork** *(GA)*, **Copilot Code** *(Frontier Preview)*, and **Copilot Studio Apps** *(Preview)*, then verify unified discovery at `managedapps.cloud.microsoft` and Maker-to-Pro-Dev handoff.
- **Section 2 · Lovable Partner Track (3 Labs):** Configure **Lovable managed apps** Entra consent & PPAC External Artifacts, build & preview with live SharePoint or cross-env Dataverse data, publish to CMR, and review the 6-step revocation runbook.
- **Section 3 · CLI & SDK Developer Track (12 Labs):** Master `@microsoft/cmr-cli` (`ms` v1.1+) and all 25 official `copilot-managed-runtime` skills — cross-env Dataverse, Git branching + Cloud Preview + instant short-SHA rollback, `ms app clone`, `/init-app`, Fabric BaaS, Work IQ, GitHub CI/CD, `msagent` CLI, Application Insights + CSP debugging, and Shared Connections proxy.
- **Section 4 · Admin & Governance Track (6 Labs):** Master Day-0 governance, Entra Roles & Power Platform RBAC, controlling all 5 creation surfaces, ACP + Classic DLP + CSP, Copilot Credits FinOps (Build vs. Run), centralized `All apps` inventory + Block/Unblock + `ms admin` owner handover, MAC Monitor Low-Latency Alerts, and Purview Audit (`519`).
- **Section 5 · Field Notes, Best Practices & Findings (3 Labs + 4 Concept Guides + Compendium):** Real-world verified patterns & official best-practice guides — **Studio ↔ CLI ↔ Code round-trip**, **Admin 30/60/90-Day Playbook & RACI**, **Copilot Studio Data Residency & EU Data Boundary**, **Lovable Enterprise Architecture**, **Personal Env Offboarding + Monitor Export API**, and open public GitHub Issues.

## Tracks & Sections at a Glance

| Section | Track | Chapters | What You'll Build & Learn |
| --- | --- | --- | --- |
| **0 · Optional Dataverse Setup** | **Optional Setup** | 1 Lab *(3 paths)* | Provision `ContosoEquipmentHub` sample tables via zero-CLI `.zip`+Excel download, **Cowork + Microsoft Dataverse plugin**, or CLI fast-track. |
| **1 · Copilot Cowork, Code & Studio** | **Maker** | 4 Labs + Guide | No-code / chat-driven CMR apps in Cowork (GA), Copilot Code (Frontier), and Copilot Studio (Preview) + unified portal & handoff. |
| **2 · Lovable on CMR** | **Lovable** | 3 Labs + Guide | Tenant Entra consent & PPAC setup, Lovable CMR app build & cross-env data preview, publish to CMR, MAC oversight & revocation runbook. |
| **3 · CLI & SDK** | **Developer** | 12 Labs + Guide | Full pro-dev lifecycle: scaffold, cross-env Dataverse & M365, Git preview/deploy/rollback, sharing & `ms app clone`, `/init-app`, Fabric BaaS, AI connectors, CI/CD, `msagent`, App Telemetry/CSP & Shared Connections proxy. |
| **4 · Admin & Governance** | **Admin** | 6 Labs + Guide | MAC vs. PPAC roles & routing, 5 creation controls, 19 connectors / 12 MCPs / ACP + DLP / 15-directive CSP, Copilot Credits FinOps, `All apps` quarantine & `ms admin` handover, Monitor Low-Latency Alerts & Purview (`519`). |
| **5 · Field Notes, Best Practices & Findings** | **Findings** | 3 Labs + 4 Guides + Compendium | Studio ↔ CLI ↔ Code round-trip, Admin 90-day Playbook & RACI, Data Residency / EUDB, Lovable Enterprise Governance, Personal Env Offboarding, OTLP Export & public Issues watchlist. |
