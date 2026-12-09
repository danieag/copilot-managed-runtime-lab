# Section 1 · Copilot Cowork, Copilot Code & Copilot Studio (Maker Track)

Build, refine, publish, and share real internal Microsoft 365 apps **without
writing code or installing a CLI** — across all three of Microsoft's
first-party Copilot Managed Runtime creation surfaces: **Copilot Cowork**
*(GA)*, **Copilot Code** *(Frontier Preview)*, and **Microsoft Copilot Studio
Apps** *(Preview)* — then see every app land in the unified
[`managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/) portal
and hand off seamlessly to pro developers.

## Quick Facts

- **Audience:** Business users, functional makers, citizen developers, and technical architects evaluating Microsoft's first-party CMR creation surfaces
- **Local Tooling Needed:** **None** for Labs 1.1–1.3 (browser / Microsoft Copilot app only); optional `ms` CLI in Lab 1.4 for the Maker-to-Pro-Dev handoff
- **Data Setup:** **None** for the sample-only track. Labs 1.1–1.3 generate fictional tables inside each app; preview edits reset on reload. In [Lab 1.3](03-copilot-studio-create-apps.md), keep the demo data (Prompt 2A) or choose an optional live Dataverse (2B) or SharePoint (2C) connection.
- **Time:** ~45–50 min total across 4 modular chapters (pick all or only the surfaces available in your tenant)
- **Before You Start:** Read the 3-minute **[Maker Surfaces Knowledge & Architecture Guide](KNOWLEDGE.md)** to compare Cowork, Copilot Code, and Copilot Studio licensing, data options, and admin controls

## What You'll Build (Visual Preview)

![Copilot Cowork (GA) — Built-In App Skill Live Interactive Preview & Publish](../../docs/images/sec01-cowork-app-preview.png)
![Copilot Code (Frontier) — Split Chat, Live Readiness Kanban Preview & Publish](../../docs/images/sec01-copilot-code-preview.png)
![Microsoft Copilot Studio Apps (Preview) — Cross-Surface CMR App Catalog & New App Entry](../../docs/images/sec01-copilot-studio-apps.png)
![Unified CMR End-User Portal (managedapps.cloud.microsoft) — All Published Apps in One Place](../../docs/images/sec01-managedapps-portal.png)

## Comparing the 3 First-Party CMR Creation Surfaces

| Surface | Status | Best For | Authoring Experience | Build Billing |
| --- | --- | --- | --- | --- |
| **Copilot Cowork** | **GA** *(with Cowork access)* | Business users describing an app in chat alongside M365 docs, meetings & messages | Built-in **App skill** in `m365.cloud.microsoft` → **Cowork**; generates schema + live data connectors directly | M365 Copilot license + **Cowork** spending policy (Copilot Credits) |
| **Copilot Code** | **Frontier Preview** | Business users & developers wanting live preview, code view, click-to-edit canvas & local/cloud sessions | Split chat + interactive **Preview / Code view / Select on canvas** in unified Microsoft Copilot app (**Code** tab) | M365 Copilot license + **Copilot Code** spending policy (Copilot Credits) |
| **Copilot Studio → Apps** | **Preview** | Makers wanting structured Q&A planning, canvas annotation, explicit **Data** & **Connections** panels & Dataverse/SharePoint binding | `copilotstudio.microsoft.com` → **App** tile / **Apps → New app** with 5-zone authoring canvas | Copilot Credits via environment billing (PPAC or MAC resource policy) |

## What Every Surface Shares Automatically

| Capability | Included Out of the Box on CMR |
| --- | --- |
| **Hosting & Identity** | Microsoft-managed hosting at `managedapps.cloud.microsoft` with automatic Microsoft Entra ID sign-in and Conditional Access. |
| **Personal Managed Environment** | Automatically provisioned inside your tenant's **Default Environment Group** (19 Entra-only connectors, 12 first-party MCPs, strict 15-directive CSP). |
| **Publish vs. Share Separation** | Drafts save automatically; end users see updates only after you **Publish**, and access is granted separately via **Share**. |
| **Centralized IT Governance** | Every app appears automatically in **Microsoft 365 admin center → Apps → All apps** for monitoring, blocking, Purview audit (`519`), and lifecycle management. |

## Chapters

| Chapter | Topic | Time | Surface & Status |
| --- | --- | --- | --- |
| [Guide](KNOWLEDGE.md) | **Maker Surfaces Knowledge & Architecture Guide** *(Read before 1.1!)* | ~3 min | Side-by-side comparison: Cowork vs. Code vs. Copilot Studio, billing, data & governance |
| [1.1](01-copilot-cowork-build-app.md) | Copilot Cowork: Build, Refine, Publish & Share an App from Chat | ~12 min | **Copilot Cowork** *(GA)* · App skill |
| [1.2](02-copilot-code-frontier-app.md) | Copilot Code (Frontier): Interactive Canvas, Local vs. Cloud & CMR Publishing | ~15 min | **Copilot Code** *(Frontier Preview)* |
| [1.3](03-copilot-studio-create-apps.md) | Copilot Studio → Apps: Structured Authoring, Canvas Annotation & Live Data | ~15 min | **Microsoft Copilot Studio** *(Preview)* |
| [1.4](04-unified-portal-and-prodev-handoff.md) | Unified Discovery (`managedapps.cloud.microsoft`) & Maker-to-Pro-Dev Handoff | ~10 min | **CMR Portal** + bridge to Section 3 (`ms` CLI) |

---

Start with the **[Maker Surfaces Knowledge & Architecture Guide](KNOWLEDGE.md)**, then jump into **[Lab 1.1 — Copilot Cowork: Build, Refine, Publish & Share an App from Chat](01-copilot-cowork-build-app.md)**!
