# Welcome — Copilot Managed Runtime Lab

Master **Microsoft Copilot Managed Runtime (CMR)** end to end — Microsoft's
generally available hosting, data, AI, and governance runtime for internal
Microsoft 365 apps and agents — using real, ready-to-paste prompts in **GitHub
Copilot** or **Claude Code**.

## How It Works (4 Quick Steps)

1. **Install prerequisites once:** Install Node.js `24.11+`, Git `2.27+`, global `@microsoft/cmr-cli` (`ms`), and the official `copilot-managed-runtime` plugin via [`danieag/power-platform-cmr-setup`](https://github.com/danieag/power-platform-cmr-setup).
2. **Start with the Knowledge Guide:** Spend 3 minutes reading the **[CMR Knowledge & Architecture Guide](01-cli-developer/KNOWLEDGE.md)** for a plain-English tour of environments, Git previews, cross-environment Dataverse, sharing, governance, and agents.
3. **Personalize the top bar (optional for Dataverse):** If you plan to run Lab 1.2's cross-environment Dataverse step, set your **Environment Alias**, **Solution Name** (`ContosoEquipmentHub`), and **Prefix** (`dny`) once — every **Copy Prompt** updates automatically.
4. **Paste, review & approve:** Every prompt stays local-dev-first (`ms app dev`) and asks for your explicit confirmation before cloud deploys, sharing changes, or cleanup.

## One Governed Runtime, Multiple Tracks

Every build path in Copilot Managed Runtime — from chat-prompted business apps
to pro-code Git repositories — deploys onto the **exact same governed runtime**
(`managedapps.cloud.microsoft`) with Entra ID SSO, Content Security Policy
(CSP), connector ACP/DLP, and Purview auditing:

- **Developer CLI Track (Live Now — Section 1):** Build **Technician Shift Workbench** with `@microsoft/cmr-cli` (`ms`) and the 25 official `copilot-managed-runtime` skills — covering local dev, cross-environment Dataverse, M365 connectors, Git branching + Cloud Preview + instant short-SHA rollback, `play`/`edit` sharing, `ms app clone`, `/init-app`, Fabric BaaS (Preview), Work IQ & Copilot Studio, GitHub CI/CD, `msagent` CLI, and Maker-to-Pro-Dev handoff.
- **Upcoming Tracks (Coming Next):** Dedicated hands-on sections for **Copilot Studio, Copilot Cowork & Copilot Code**, **Lovable** partner apps, additional **CLI (Developer)** scenarios, and the **Admin & Governance** track (MAC vs. PPAC, Environment Groups, ACP/DLP, CSP, Copilot Credits & Purview).

## Tracks & Sections at a Glance

| Section | Track | Status | What You'll Build & Learn |
| --- | --- | --- | --- |
| **1 · CLI (Developer Track)** | Developer (`ms` CLI + Plugin) | **Live Now (10 Labs + Guide)** | Full pro-dev lifecycle: scaffold, cross-env Dataverse & M365, Git preview/deploy/rollback, sharing & `ms app clone`, `/init-app`, Fabric BaaS, AI connectors, GitHub CI/CD, `msagent` CLI, and Maker→Pro-Dev handoff. |
| **Copilot Studio, Cowork & Code** | Maker / AI Builders | *Planned Next* | Prompt-driven CMR apps in Copilot Cowork, visual apps in Copilot Studio, Frontier Copilot Code, and seamless Git handoff. |
| **Lovable** | Partner AI Builder | *Planned Next* | Build and publish Lovable apps inside governed Copilot Managed Runtime environments. |
| **CLI (Developer) Expansion** | Developer | *Planned Next* | Advanced pro-dev workflows, custom connectors, and team engineering patterns. |
| **Admin & Governance** | Admin (MAC + PPAC) | *Planned Next* | Environment routing & groups, ACP vs. classic DLP, CSP tuning, Copilot Credits & monitoring, Purview auditing (`519`), and owner handover. |
