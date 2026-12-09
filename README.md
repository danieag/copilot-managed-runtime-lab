# Copilot Managed Runtime Lab

[![Animated tour of the CMR lab: welcome, knowledge guides, and all 33 chapters across the Maker, Lovable, Developer, Admin, and Field Notes tracks](docs/images/cmr-lab-gallery.webp)](https://danieag.github.io/copilot-managed-runtime-lab/)

*A 69-second visual tour using real lab screenshots — click the preview to open the interactive guide.*

> **Interactive Lab Guide:** **[https://danieag.github.io/copilot-managed-runtime-lab/](https://danieag.github.io/copilot-managed-runtime-lab/)**
>
> **Looking for broader Power Platform labs** (Dataverse, Canvas Apps, Model-Driven Apps, Code Apps, Power Pages, Power Automate, PCF)? See the companion **[Power Platform & CMR Labs](https://github.com/danieag/power-platform-cmr-labs)** repository.

Hands-on, step-by-step labs dedicated exclusively to **Microsoft Copilot
Managed Runtime (CMR)** — Microsoft's generally available hosting, data, AI,
and governance runtime for internal Microsoft 365 apps and agents.

- **Five complete tracks + Optional Dataverse Setup (33 Chapters & Guides + 5 Knowledge Guides):**
  0. **Section 0 · Optional Dataverse Setup** — 100% optional starter data pack (`ContosoEquipmentHub`, 4 tables, 30 demo records): zero-CLI `.zip` + `.xlsx` download, **Copilot Cowork + Microsoft Dataverse plugin** *(Preview)*, or 90-second CLI fast-track.
  1. **Section 1 · Maker Track** — **Copilot Cowork** *(GA)*, **Copilot Code** *(Frontier Preview)*, and **Copilot Studio Apps** *(Preview)* + unified `managedapps.cloud.microsoft` discovery & Pro-Dev handoff.
  2. **Section 2 · Lovable (Partner Track)** — Tenant admin setup (`Lovable managed apps` Entra consent + PPAC toggles), building & connecting Microsoft data in Lovable, publishing to CMR, and the 6-step revocation runbook.
  3. **Section 3 · CLI & SDK (Developer Track)** — Full pro-code lifecycle with `@microsoft/cmr-cli` (`ms` v1.1+) and all 25 official `copilot-managed-runtime` skills, plus Fabric BaaS, Work IQ, Copilot Studio, GitHub CI/CD, `msagent` CLI, App Telemetry + CSP debugging, Shared Connections proxy, and official Microsoft samples.
  4. **Section 4 · Admin & Governance Track** — Day-0 governance, Entra Roles & Power Platform RBAC, governing all 5 creation surfaces, ACP + Classic DLP + 15-directive CSP, Copilot Credits spending policies, centralized `All apps` inventory + Block/Unblock + `ms admin` owner handover, MAC Monitor Low-Latency Alerts, and Microsoft Purview Audit (`519`).
  5. **Section 5 · Field Notes, Best Practices & Findings** — 3 hands-on verification labs (**Copilot Studio ↔ `ms` CLI ↔ Copilot Code round-trip**, Git/ALM, connector policies & open GitHub Issues) + 4 pure Concept & Best-Practice Guides (**Admin 30/60/90-Day Playbook & RACI**, **Copilot Studio Data Residency & EU Data Boundary**, **Lovable Enterprise Architecture & Governance**, and **Personal Env Offboarding + OTLP Monitor Export API**).
- **Built to follow [`danieag/power-platform-cmr-setup`](https://github.com/danieag/power-platform-cmr-setup):**
  installs the official `copilot-managed-runtime` plugin, `@microsoft/cmr-cli`
  (`ms`), and optional `power-platform-router` bindings.
- **Copy-prompt & auto-next-step workflow:** copy any chapter's prompt right
  from GitHub, personalize all prompts at once in the
  [interactive web portal](https://danieag.github.io/copilot-managed-runtime-lab/),
  or open this folder in **GitHub Copilot** (desktop app, VS Code, or CLI) or
  **Claude Code** and type **`Start lab`** (auto-opens the interactive guide in
  Copilot's side pane and tracks progress across sessions via
  `~/.copilot/copilot-managed-runtime-lab-state.json`).

---

## Prerequisites by Track

- **Section 1 (Maker Track — Cowork, Code & Studio):** No local CLI or Dataverse setup required. Build with fictional in-app data, or connect existing Dataverse tables in Lab 1.3. Requires the relevant surface access (M365 Copilot + Cowork/Code spending policies, or Copilot Studio Preview + credits).
- **Section 2 (Lovable Partner Track):** Lovable **Business or Enterprise** workspace + one-time Microsoft Entra admin consent (`Lovable managed apps`) and PPAC toggles (**Lab 2.1**).
- **Section 3 (CLI & SDK Developer Track):** Node.js `24.11.0+`, Git `2.27.0+` (with Git Credential Manager), global `@microsoft/cmr-cli` (`npm install -g @microsoft/cmr-cli@latest` — never `npx ms`), and the official `copilot-managed-runtime` plugin via **[danieag/power-platform-cmr-setup](https://github.com/danieag/power-platform-cmr-setup)**. *(Optional Dataverse tables for Lab 3.2 can be imported in ~1 min from [`assets/starter-solution/`](assets/starter-solution/README.md).)*
- **Section 4 (Admin & Governance Track):** Microsoft 365 Admin Center (`admin.microsoft.com`) and Power Platform Admin Center (`admin.powerplatform.microsoft.com`) access (Read-Only or Manage role), plus optional `pac` CLI, `ms` CLI, and Purview `Audit Logs` role for Lab 4.6.
- **Section 5 (Field Notes, Best Practices & Findings):** Optional `ms` CLI / read-only tenant checks for Labs 5.1–5.3; zero setup required for Concept & Best-Practice Guides 5.4–5.7.
- **Runtime licensing (all tracks):** Running any CMR app (including `ms app dev` and shared apps) requires **Power Apps Premium** or a **Copilot Managed Runtime** spending policy in MAC.

---

## How to Run These Labs

### Option A — Interactive Web Portal (Recommended for Browser & Admin Tracks)

Open **[danieag.github.io/copilot-managed-runtime-lab](https://danieag.github.io/copilot-managed-runtime-lab/)**
*(or open `docs/index.html` locally)*, filter by **All**, **Maker**,
**Lovable**, **Developer**, **Admin**, or **Findings**, set your optional Dataverse top-bar
values once, and click **Copy Prompt** on any chapter!

### Option B — Open the Repo in Your AI Agent (Recommended for CLI & Admin CLI Audits)

1. Clone or download this repository and open/attach the folder in **GitHub
   Copilot** (desktop app, VS Code, or CLI) or **Claude Code**.
2. Type:

```text
Start lab
```

The bundled workspace skill (`lab-navigator`) auto-opens the interactive guide
in Copilot's side pane, resumes saved progress from
`~/.copilot/copilot-managed-runtime-lab-state.json`, links each chapter's
Markdown guide, delegates all CLI implementation to the installed official
`copilot-managed-runtime` skills, and prints the **full, personalized Copy
Prompt** for every step. Type **`Lab status`**, **`Run Lab 3.1`**, **`Jump to
Admin`**, or **`Reset lab`** anytime.

---

## Multi-Track Architecture

```mermaid
flowchart TB
    CMR["Microsoft Copilot Managed Runtime (CMR)<br/>Entra ID SSO · Managed Hosting · 15-Directive CSP · ACP/DLP · Purview Audit (519)"]

    S1["Section 1 · Maker Track (4 Labs)<br/>Copilot Cowork (GA) · Copilot Code (Frontier) · Copilot Studio (Preview)<br/>Unified managedapps.cloud.microsoft Portal & Pro-Dev Handoff"]
    S2["Section 2 · Lovable Partner Track (3 Labs)<br/>Entra Consent + PPAC Setup · Cross-Env Data · Publish & 6-Step Revoke Runbook"]
    S3["Section 3 · CLI & SDK Developer Track (12 Labs)<br/>ms CLI · React/Vite · Cross-Env Dataverse · Git Preview & Rollback<br/>Sharing & ms app clone · Fabric BaaS · Work IQ · CI/CD · msagent · Telemetry & Proxy"]
    S4["Section 4 · Admin & Governance Track (6 Labs)<br/>MAC vs. PPAC · Roles & Routing · 5 Creation Controls · ACP/DLP & CSP<br/>Copilot Credits FinOps · All Apps Inventory & Quarantine · Monitor & Purview"]
    S5["Section 5 · Field Notes, Best Practices & Findings (7 Chapters)<br/>Studio ↔ CLI ↔ Code Round-Trip · 90-Day Admin Playbook & RACI<br/>Data Residency / EUDB · Lovable Governance · Offboarding & OTLP Export"]

    S1 --> CMR
    S2 --> CMR
    S3 --> CMR
    S4 --> CMR
    S5 --> CMR
```

---

## Lab Curriculum

> **New here?** Start with the **[Welcome & Lab Overview](labs/WELCOME.md)**
> (also the default landing page on the
> [interactive web portal](https://danieag.github.io/copilot-managed-runtime-lab/)).

| Section | Track | Chapters | Time | Tools & Surfaces Covered | Start |
| --- | --- | --- | --- | --- | --- |
| **0 · Optional Dataverse Setup** | **Optional Setup** | 1 Lab *(3 paths)* | ~2–5 min | Zero-CLI `.zip` + `.xlsx` download (`make.powerapps.com`), **Microsoft Dataverse plugin in Cowork** *(Preview)*, or CLI Fast-Track (`pac` + `Seed-SampleData.ps1`) | [Open Section 0](labs/00-optional-dataverse-setup/README.md) |
| **1 · Copilot Cowork, Code & Studio** | **Maker** | 4 Labs + Knowledge Guide | ~45 min | Copilot Cowork *(GA)*, Copilot Code *(Frontier)*, Copilot Studio Apps *(Preview)*, `managedapps.cloud.microsoft` | [Open Section 1](labs/01-maker-cowork-code-studio/README.md) |
| **2 · Lovable on CMR** | **Lovable** | 3 Labs + Knowledge Guide | ~40 min | Lovable *(Business/Enterprise)*, Entra `Lovable managed apps`, PPAC CLI & External Artifacts, MAC `All apps` | [Open Section 2](labs/02-lovable/README.md) |
| **3 · CLI & SDK** | **Developer** | 12 Labs *(5 core + 7 opt.)* + Knowledge Guide | ~55 min+ | `copilot-managed-runtime` plugin (all 25 skills), `@microsoft/cmr-cli` (`ms` v1.1+), Fabric BaaS, Work IQ, GitHub Actions, `msagent` CLI, Application Insights & CSP, Shared Connections proxy | [Open Section 3](labs/03-cli-developer/README.md) |
| **4 · Admin & Governance** | **Admin** | 6 Labs *(5 core + 1 opt.)* + Knowledge Guide | ~75 min | MAC (`Apps`, `Cost management`, `Monitor`, `Agents > Tools > Plugins`), PPAC (`Managed apps`, `Environment groups`, `Routing`), Entra RBAC, `pac admin`, `ms admin`, Microsoft Purview Audit (`519`) | [Open Section 4](labs/04-admin-governance/README.md) |
| **5 · Field Notes, Best Practices & Findings** | **Findings** | 3 Labs + 4 Concept Guides + Compendium | ~45 min | Studio ↔ CLI ↔ Code round-trip, Admin 30/60/90-Day Playbook & RACI, Copilot Studio Data Residency & EU Data Boundary, Lovable Enterprise Architecture, Personal Env Offboarding & OTLP Monitor Export API, and public GitHub Issues | [Open Section 5](labs/05-findings-and-field-notes/README.md) |

---

## Optional Dataverse Starter Data (Lab 0.1 — Used in Labs 1.3, 2.2 & 3.2)

Labs **1.3**, **2.2**, and **3.2** demonstrate connecting CMR apps to live
**Dataverse** tables across environments. Open **[Lab 0.1 — Optional Dataverse
Setup](labs/00-optional-dataverse-setup/01-optional-dataverse-solution-and-sample-data.md)**
to pick any of 3 paths:

1. **Zero-CLI Browser Download:** Open [`ContosoEquipmentHub_Starter_Unmanaged.zip`](assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip) + [`ContosoEquipmentHub-SampleData.xlsx`](assets/sample-data/ContosoEquipmentHub-SampleData.xlsx) (select **Download raw file** on each page) and import directly in `make.powerapps.com`.
2. **Cowork + Microsoft Dataverse Plugin *(Preview)*:** Zero local CLIs or coding plugins — let Cowork design the 4 tables and load sample rows via approval cards!
3. **CLI Fast-Track (~90 sec):** Import the `.zip` via `pac solution import` + seed 30 rows via `.\scripts\Seed-SampleData.ps1`.

---

## Contributing & Validation

After editing any lab markdown file, rebuild the interactive portal manifest and
run the repository validator:

```powershell
.\scripts\Build-DocsManifest.ps1
.\scripts\Test-Labs.ps1
```

## License

[MIT](LICENSE) — community hands-on labs for Microsoft Copilot Managed Runtime
(not an official Microsoft product).
