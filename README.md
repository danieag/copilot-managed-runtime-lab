# Copilot Managed Runtime Lab

> **Interactive Lab Guide:** **[https://danieag.github.io/copilot-managed-runtime-lab/](https://danieag.github.io/copilot-managed-runtime-lab/)**

Hands-on, step-by-step labs dedicated exclusively to **Microsoft Copilot
Managed Runtime (CMR)** — Microsoft's generally available hosting, data, AI, and
governance runtime for internal Microsoft 365 apps and agents.

- **Built to follow [`danieag/power-platform-cmr-setup`](https://github.com/danieag/power-platform-cmr-setup):**
  installs the official `copilot-managed-runtime` plugin, `@microsoft/cmr-cli`
  (`ms`), and optional `power-platform-router` bindings.
- **One runtime, every build & governance track:** start today with the
  complete **CLI (Developer Track)** migrated from Section 6 of
  [`danieag/power-platform-cmr-labs`](https://github.com/danieag/power-platform-cmr-labs),
  with upcoming sections planned for **Copilot Studio, Copilot Cowork & Copilot
  Code**, **Lovable**, expanded **CLI (Developer)** workflows, and the **Admin
  & Governance** track.
- **Copy-prompt & auto-next-step workflow:** copy any chapter's prompt right
  from GitHub, personalize all prompts at once in the
  [interactive web portal](https://danieag.github.io/copilot-managed-runtime-lab/),
  or open this folder in **GitHub Copilot** (desktop app, VS Code, or CLI) or
  **Claude Code** and type **`Start lab`** (auto-opens the interactive guide in
  Copilot's side pane and tracks progress across sessions via
  `~/.copilot/copilot-managed-runtime-lab-state.json`).

---

## Prerequisites

1. **Node.js `24.11.0+`**, **Git `2.27.0+`** (with Git Credential Manager), and
   the global CMR CLI (`npm install -g @microsoft/cmr-cli@latest` — never `npx ms`).
2. **Official `copilot-managed-runtime` plugin** installed via
   **[danieag/power-platform-cmr-setup](https://github.com/danieag/power-platform-cmr-setup)**
   *(or installed directly from `microsoft/Copilot-Managed-Runtime`)*.
3. **Runtime license:** Running any CMR app (including `ms app dev`) requires
   either **Power Apps Premium** or a **Copilot Credits spending policy
   selecting `Copilot Managed Runtime`**.
4. *(Optional, for Lab 1.2 Cross-Environment Dataverse)* Access to a
   non-Production Dataverse environment — either reuse your existing
   `ContosoEquipmentHub` tables or fast-track import the bundled unmanaged
   starter solution in [`assets/starter-solution/`](assets/starter-solution/README.md).

---

## How to Run These Labs

### Option A — Open the Repo in Your AI Agent (Recommended)

1. Clone or download this repository and open/attach the folder in **GitHub
   Copilot** (desktop app, VS Code, or CLI) or **Claude Code**.
2. Type:

```text
Start lab
```

The bundled workspace skill (`lab-navigator`) auto-opens the interactive guide
in Copilot's side pane, resumes saved progress from
`~/.copilot/copilot-managed-runtime-lab-state.json`, links each chapter's
Markdown guide, delegates all implementation to the installed official
`copilot-managed-runtime` skills, and after every verified chapter prints the
**full, personalized Copy Prompt** for the next lab. Type **`Lab status`** to
check progress or **`Reset lab`** to start fresh.

### Option B — Interactive Web Portal (Copy Pre-Filled Prompts in Browser)

Open **[danieag.github.io/copilot-managed-runtime-lab](https://danieag.github.io/copilot-managed-runtime-lab/)**
*(or open `docs/index.html` locally)*, set your **Environment Alias**,
**Solution Name**, and **Prefix** once in the top bar (for optional
cross-environment Dataverse labs), filter by **All**, **Core**, or **Optional**,
and every **Copy Prompt** button updates automatically with zero placeholder
editing.

---

## Multi-Track Architecture

```mermaid
flowchart TB
    CMR["Microsoft Copilot Managed Runtime (CMR)<br/>Entra ID SSO · Managed Hosting · CSP · ACP/DLP · Purview Audit"]

    CLI["Section 1 · CLI (Developer Track) — Live Now<br/>ms CLI · React/Vite · Git Preview & Rollback · Cross-Env Dataverse<br/>Sharing & Cloning · Fabric BaaS · AI Connectors · GitHub CI/CD · msagent"]
    MAKERS["Planned · Copilot Studio, Cowork & Code<br/>No-Code / AI-Prompted CMR Apps & Maker-to-Pro-Dev Handoff"]
    LOVABLE["Planned · Lovable Partner Track<br/>Build with Lovable & Govern on Copilot Managed Runtime"]
    ADMIN["Planned · Admin & Governance Track<br/>M365 Admin Center · PPAC · Environment Groups · ACP/DLP · CSP · Credits · Purview"]

    CLI --> CMR
    MAKERS -.-> CMR
    LOVABLE -.-> CMR
    ADMIN -.-> CMR
```

---

## Lab Curriculum

> **New here?** Start with the **[Welcome & Lab Overview](labs/WELCOME.md)**
> (also the default landing page on the
> [interactive web portal](https://danieag.github.io/copilot-managed-runtime-lab/)).

### Available Now

| Section | Chapters | Time | Plugin / Tools Tested | Start |
| --- | --- | --- | --- | --- |
| **1 · CLI (Developer Track)** | 10 *(5 core + 5 opt.)* + Knowledge Guide | ~55 min+ | `copilot-managed-runtime` (all 25 skills: `/create-app`, `/init-app`, `/dev`, `/list-connectors`, `/add-dataverse`, `/add-office365-users`, `/add-office365`, `/add-teams`, `/add-backend` Fabric BaaS, `/state`, `/play`, `/deploy`, `/share`, `/share-link`, `/list-apps`, `/add-workiq`, `/add-mcscopilot`, `/add-data-source`, `/troubleshoot`, `/delete-app`, `ms app clone`, GitHub Actions) + optional Preview `msagent` CLI | [Open Section 1](labs/01-cli-developer/README.md) |

### Planned Upcoming Sections

| Planned Track | Focus Areas | Status |
| --- | --- | --- |
| **Copilot Studio, Cowork & Code** | Prompt-driven CMR apps in Copilot Cowork, visual apps in Copilot Studio, Frontier Copilot Code, and seamless handoff to Git & CLI | Planned |
| **Lovable (Partner Builder)** | Building and onboarding Lovable apps into governed Copilot Managed Runtime environments | Planned |
| **CLI (Developer) Expansion** | Additional pro-dev patterns, advanced connectors, and team workflows | Planned |
| **Admin & Governance Track** | Environment routing & groups, MAC vs. PPAC controls, ACP + DLP evaluation, CSP tuning, Copilot Credits & monitoring, Purview auditing, and owner handover | Planned |

---

## Optional Dataverse Starter Data (For Lab 1.2)

Lab 1.2 demonstrates **cross-environment Dataverse** (connecting a CMR app
hosted in your Personal Developer Environment to Dataverse tables in another
environment). If you don't already have the `ContosoEquipmentHub` tables from
[`danieag/power-platform-cmr-labs`](https://github.com/danieag/power-platform-cmr-labs),
you can either:

1. **Fast-track import** [`assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip`](assets/starter-solution/README.md) + seed the 30 sample rows via `.\scripts\Seed-SampleData.ps1` (or [`assets/sample-data/ContosoEquipmentHub-SampleData.xlsx`](assets/sample-data/README.md)), **or**
2. **Bind any existing Dataverse table** in your lab environment, **or** run standalone with Office 365 Users, Outlook, and Teams!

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
