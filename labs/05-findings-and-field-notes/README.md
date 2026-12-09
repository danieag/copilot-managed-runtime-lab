# Section 5 · Field Notes, Best Practices & Verified Findings

Real-world patterns, cross-surface behaviors, official Microsoft Admin 101
best practices, data residency rules, Lovable enterprise governance, personal
environment offboarding, and verified workarounds — combining hands-on testing
with public Microsoft Learn documentation and open
`microsoft/Copilot-Managed-Runtime` GitHub Issues.

> **Public-safe & concept-first:** Every item here is 100% public-safe.
> Chapters **5.1–5.3** include optional hands-on verification prompts, while
> **Guides 5.4–5.7** are pure **Concept & Best-Practice Guides** (no CLI
> prompts required!).

## Quick Facts

- **Purpose:** Master both the hands-on quirks (`5.1–5.3`) and the enterprise best-practice architecture (`5.4–5.7`) that keep CMR rollouts smooth at scale
- **Format:** Quick Compendium (`KNOWLEDGE.md`) + 3 Hands-On Verification Labs (`5.1–5.3`) + **4 Reading / Concept Guides (`5.4–5.7`)**
- **Top Highlights:** Verified **Studio ↔ CLI ↔ Code** round-trip (`5.1`), **Admin 30/60/90-Day Playbook & RACI** (`5.4`), **Copilot Studio Data Residency & EU Data Boundary** (`5.5`), **Lovable Enterprise Governance** (`5.6`), and **Departed-Owner Handover + Monitor Export API** (`5.7`)
- **Before You Start:** Scan the **[Verified Findings & Gotchas Compendium](KNOWLEDGE.md)** for a single-page field summary

## Top 5 Field Takeaways at a Glance

| Finding | What Actually Happens | Practical Pattern |
| --- | --- | --- |
| **Studio ↔ CLI ↔ Code Round-Trip (Lab 5.1)** | CLI-created apps cannot currently be edited in Copilot Studio (Edit is disabled). **Studio-created apps CAN be edited & deployed via `ms` CLI** without locking out Studio or Copilot Code! | Create in **Copilot Studio first**, push CLI commits to **`main`**, and explicitly ask Studio in chat to fetch/pull from `main` when switching back. |
| **Copilot Studio App-Building Data Residency (Guide 5.5)** | Published apps stay in the environment's region, **but app-building data follows the maker's Entra token** (`PDL → 2-letter country → tenant country`, ignoring `usageLocation` and spelled-out names!). | Audit Entra `Country` codes (`Get-MgUser`) before rolling out Studio Apps — an unrecognized 2-letter code causes *"service unavailable"* with no fallback, and EU Data Boundary requires EU/EFTA Macro Region + matching profiles. |
| **Admin 30/60/90-Day Rollout & Cowork HTML Trap (Guide 5.4)** | Default governance activates on Day 0; plain HTML files Cowork saves to OneDrive are **not** CMR apps; 3 separate gates (Share + Data + Runtime License/Credits) apply. | Pilot `5–20` builders in one security group, keep Microsoft-curated connectors on the Default group, pass a Day-1 Purview smoke test, and set a `100`-credit All-Users baseline policy. |
| **Lovable Service Boundary & External Artifacts (Guide 5.6)** | Lovable source/chat lives outside your Microsoft tenant; publishing requires BOTH PPAC CLI creation AND External Artifacts, and revoking Entra consent does **not** delete already-deployed apps! | Prefer a **designated Managed Environment** for Lovable so External Artifacts stay isolated from your Default group, and follow the 6-step revocation checklist. |
| **Personal Env Offboarding & OTLP Export (Guide 5.7)** | Dataverse-free personal envs never auto-delete, while adding Dataverse starts `53/57/60+15+7` cleanup; MAC `All apps` Owner column stays stale after `ms admin` handover; B2B guests cannot open CMR apps yet *(ETA for fix: December 2026)*. | Assign a second owner or host team apps in shared envs; follow the 5-step handover (Object IDs!); export Monitor metrics beyond 30 days via the OTLP JSON API. |

## Chapters

### Hands-On Verification Labs *(5.1–5.3 — Optional Prompts)*

| Chapter | Topic | Time | What You Verify |
| --- | --- | --- | --- |
| [Guide](KNOWLEDGE.md) | **Verified Findings & Gotchas Compendium** *(Quick Reference)* | ~5 min | Single-page field reference across cross-surface editing, Git/ALM, connectors, governance & open GitHub Issues |
| [5.1](01-studio-cli-code-roundtrip.md) | Cross-Surface Round-Trip: Copilot Studio ↔ `ms` CLI ↔ Copilot Code | ~12 min | Studio → CLI → Studio editing survival, feature-branch vs. `main` state divergence, remote pull sync & publish-status quirk |
| [5.2](02-environments-git-and-alm-findings.md) | Environments, Git & ALM Field Findings | ~10 min | Environment Admin CLI bypass, `Default-<tenantId>` prefix, GCM per-host caching, `create` vs. `init`, short-SHA rollback & inactivity lifecycle |
| [5.3](03-connectors-governance-and-known-issues.md) | Connectors, Governance & Known Issues Field Compendium | ~10 min | Power BI DAX ACP diff, Copilot Studio harness (`#16`), Fabric + GitHub (`#45`), MAC/PPAC quirks & open GitHub Issue tracker |

### Concept & Best-Practice Guides *(5.4–5.7 — Pure Reading Guides, No CLI Needed!)*

| Guide | Topic | Time | Key Concepts Explained |
| --- | --- | --- | --- |
| [5.4](04-admin-best-practices-90-day-playbook.md) | **Admin Best Practices:** Day-0 Defaults, 30/60/90-Day Playbook & RACI | ~7 min | OneDrive mental model, 3 Principles & 9 Areas, RACI matrix, Day-1 2h checklist, 30/60/90 rollout, weekly/monthly/quarterly rhythm & Cowork HTML trap |
| [5.5](05-copilot-studio-data-residency-and-eudb.md) | **Data Residency & EU Data Boundary** for Copilot Studio App Building | ~5 min | 3-tier token resolution (`PDL → 2-letter country → tenant country`), `service unavailable` trap, EU/EFTA Macro Region rules & `Get-MgUser` audit commands |
| [5.6](06-lovable-enterprise-governance-guide.md) | **Lovable Enterprise Architecture**, Governance & Partner Integration Guide | ~6 min | Opinionated-to-open spectrum, Lovable ↔ Microsoft service boundary, delegated Entra app, Default vs. Designated env design, network/TLS & 6-step revocation |
| [5.7](07-personal-env-lifecycle-and-monitor-export.md) | **Personal Environment Lifecycle**, Offboarding Handover & Monitor Export API | ~6 min | Dataverse-free vs. `53/57/60+15+7` cleanup, 6 preventative habits, 5-step departed-owner handover & OTLP JSON Monitor Export API (`microsoftapp.*`) |

---

Start with the **[Verified Findings & Gotchas Compendium](KNOWLEDGE.md)**, run **[Lab 5.1](01-studio-cli-code-roundtrip.md)**, or jump straight into **[Guide 5.4 — Admin Best Practices & 90-Day Playbook](04-admin-best-practices-90-day-playbook.md)**!
