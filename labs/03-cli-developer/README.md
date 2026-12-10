# Section 3 · CLI & SDK (Developer Track) — Copilot Managed Runtime

Build, preview, deploy, share, instrument, and collaborate on a modern
**Technician Shift Workbench** CMR App using the **`copilot-managed-runtime`
plugin** and global **`ms` CLI** (`@microsoft/cmr-cli` v1.1+) — connected live
to cross-environment Dataverse tables and M365 connectors, with optional deep
dives for **Fabric BaaS**, **AI connectors**, **GitHub CI/CD**, **`msagent`
CLI**, **Maker-to-Pro-Dev handoff**, **App Telemetry & CSP debugging**, and
**Shared Connections (`allowedActions` proxy) + Official Samples**.

## Quick Facts

- **Get Set Up:** [Lab 3.1 prerequisites](01-prereqs-auth-env-and-scaffold.md#prerequisites) cover guided Windows setup, manual CLI installation, and the GitHub Copilot desktop plugin.
- **Plugin & CLI:** `copilot-managed-runtime` (`@microsoft/cmr-cli` / `ms` · Node.js `24.11+` & Git)
- **Time:** ~55 min core journey (`Labs 3.1–3.5`) + pick-any optional deep dives (`Labs 3.6–3.12`)
- **Hosting vs. Data:** Hosted outside Dataverse solutions (Personal Developer Environment by default, or any shared Managed Environment via `--environment-id`), yet connects live across environments to `<YOUR_SOLUTION_NAME>` tables in `<YOUR_ENV_ALIAS>`
- **Before You Start:** Read the short **[Developer Knowledge & Architecture Guide](KNOWLEDGE.md)** for a plain-English tour of environments, Git, previews, sharing, governance, Fabric & `msagent`

## What You'll Build (Visual Preview)

![Technician Shift Workbench — Live Deployed CMR App Connected Cross-Environment to Dataverse, Office 365 Users, Outlook & Teams](../../docs/images/sec03-cmr-technician-workbench.png)
![First-Launch Connection Consent — End-User Per-Connector Approval for Office 365 Users, Outlook, Teams & Dataverse](../../docs/images/sec03-cmr-connection-consent.png)
![Unified CMR Portal (managedapps.cloud.microsoft) — Published Technician Shift Workbench with Custom Icon](../../docs/images/sec01-managedapps-portal.png)

## CMR Apps vs. Power Apps Code Apps

| Dimension | CMR Apps (`ms` · This Lab) | Power Apps Code Apps (`pa` · [Companion Repo](https://github.com/danieag/power-platform-cmr-labs)) |
| --- | --- | --- |
| **CLI & Config** | Global `ms` CLI (`ms.config.json`) | Project-local `pa` CLI (`power.config.json`) |
| **Git & Preview** | Built-in Git with cloud branch previews & instant rollback | Local build + push (`pa app push`) |
| **Dataverse Solution** | **No** — connects across environments via connector | **Yes** (`pa app push --solution-id <guid>`) |
| **Built-in Backend** | Fabric database (Preview) + App State (Experimental) + connectors | Dataverse & connectors |
| **Sharing & Admin** | M365 Admin Center + PPAC · Play/Edit sharing, `ms app clone` & org links | Power Platform Admin Center + Power Apps sharing |

## Skills in This Plugin (`copilot-managed-runtime`)

| Skill | What It Does | Common Use Cases |
| --- | --- | --- |
| `/create-app`, `/init-app`, `/dev` | Creates a new React/Vite CMR App, or brings an existing web app onto CMR without overwriting code, and runs it locally. | Going from idea to Entra-secured app in minutes, or onboarding existing web apps / official Microsoft samples. |
| `/list-connectors`, `/add-dataverse`, `/add-office365-users`, `/add-office365`, `/add-teams` | Checks org connector policies upfront and wires Dataverse tables (even across environments) plus M365 services. | Reading live solution tables, showing user profiles, and sending Outlook/Teams alerts. |
| `/play`, `/deploy` | Opens cloud Preview URLs for any branch or commit, deploys to live after confirmation, and rolls back in one command. | Testing changes safely on a branch before releasing to end users. |
| `/share`, `/share-link`, `/list-apps` + `ms app clone` | Shares Play or Edit access, creates revocable org-wide links, and clones existing apps so teammates can edit them. | Rolling apps out to users or handing off maker prototypes (Section 1) to developers. |
| `/add-backend`, `/state` | Adds a Fabric relational database (Preview) or built-in NoSQL App State (Experimental) right inside the app. | Storing app-owned records like checklists or shift logs without Azure setup. |
| `/add-workiq`, `/add-mcscopilot`, `/troubleshoot`, `/delete-app` | Connects Work IQ search and Copilot Studio agents, diagnoses issues step by step, and cleans up test apps safely. | Adding AI search/agents to your app and keeping developer environments tidy. |

## Chapters

### Core CLI Developer Journey *(Labs 3.1–3.5 — Recommended in Order)*

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [Guide](KNOWLEDGE.md) | **Developer Knowledge & Architecture Guide** *(Read before 3.1!)* | ~5 min | Plain-English guide: environments, Git, previews, sharing, governance, Fabric & `msagent` |
| [3.1](01-prereqs-auth-env-and-scaffold.md) | Prerequisites, Auth, Environment Choice & Local Scaffold | ~10 min | `/create-app`, `/dev` |
| [3.2](02-cross-env-dataverse-and-connectors.md) | Cross-Environment Dataverse, M365 Connectors & Policy Preflight | ~12 min | `/list-connectors`, `/add-dataverse`, `/add-office365-users`, `/add-office365`, `/add-teams` |
| [3.3](03-git-preview-deploy-and-rollback.md) | Git Inner Loop: Branching, App Branding, Cloud Preview, Deploy & Rollback | ~12 min | `/play`, `/deploy`, `ms app set-setting` |
| [3.4](04-sharing-cloning-and-collaboration.md) | Sharing (`play` vs. `edit`), Cloning Existing Apps, Share Links & Ownership | ~12 min | `/share`, `/share-link`, `/list-apps`, `ms app clone` |
| [3.5](05-init-existing-app-troubleshoot-and-cleanup.md) | Bring an Existing Web App (`/init-app`), Troubleshooting & Safe Cleanup | ~10 min | `/init-app`, `/troubleshoot`, `/report-issue`, `/delete-app` |

### Optional Pro-Dev Deep Dives & Ignite Preview Tracks *(Labs 3.6–3.12 — Pick Any)*

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [3.6](06-optional-fabric-backend-and-app-state.md) | **Optional:** App-Owned Backends — Fabric Database (Preview) & App State | ~10–15 min | `/add-backend`, `/state` |
| [3.7](07-optional-ai-connectors-and-shared-policies.md) | **Optional:** AI & Connector Power Pack — Work IQ, Copilot Studio, Power BI & Shared Connections | ~5–15 min | `/add-workiq`, `/add-mcscopilot`, `/add-data-source` |
| [3.8](08-optional-github-and-cicd-actions.md) | **Optional:** Enterprise GitHub Integration & GitHub Actions CI/CD | ~10 min | `ms app pack`, GitHub Actions (`--repo none` / GHEC) |
| [3.9](09-optional-msagent-cli-copilot-studio.md) | **Optional (Ignite Preview):** Code-First Copilot Studio Agents (`msagent` CLI) | ~15 min | `msagent` CLI, `msagent-assistant` |
| [3.10](10-optional-maker-to-prodev-handoff.md) | **Optional:** Maker-to-Pro-Dev Handoff — Create in Copilot Studio / Cowork / Code, Edit via `ms` CLI | ~10 min | `/list-apps`, `ms app clone`, `/dev`, `/play`, `/deploy` |
| [3.11](11-optional-telemetry-app-insights-and-csp.md) | **Optional:** App Telemetry (Application Insights), CSP Debugging & CLI Telemetry | ~12 min | `@microsoft/cmr-apps` `setConfig`, Application Insights, CSP DevTools, `ms telemetry` |
| [3.12](12-optional-shared-connections-proxy-and-samples.md) | **Optional:** Shared Connections (`allowedActions` Proxy) & Official Microsoft Samples | ~12 min | `sharedConnectionId`, `allowedActions`, `ms connector list-actions`, `/init-app` (`TaskManager`/`CodeFlow`) |

---

Start with the **[Developer Knowledge & Architecture Guide](KNOWLEDGE.md)**, then jump into **[Lab 3.1 — Prerequisites, Auth, Environment Choice & Local Scaffold](01-prereqs-auth-env-and-scaffold.md)**!
