# Section 2 · Lovable on Copilot Managed Runtime (Partner Builder Track)

Build internal line-of-business Microsoft 365 apps in **[Lovable](https://lovable.dev/)**
and publish them directly into your Microsoft Entra tenant on **Copilot Managed
Runtime (CMR)** — combining Lovable's AI authoring experience with Microsoft's
Entra ID authentication, connector policies (ACP/DLP), centralized M365 Admin
Center inventory, and IT lifecycle governance.

## Quick Facts

- **Audience:** Makers using Lovable (Business or Enterprise plan) AND IT administrators enabling Lovable safely in a Microsoft Entra tenant
- **Time:** ~40 min total across 3 chapters (Lab 2.1 Admin Setup · Lab 2.2 Builder Flow · Lab 2.3 Publish, Share & Revoke)
- **Key Requirement:** Requires a **Lovable Business or Enterprise** workspace (rolling out gradually) + one-time Microsoft tenant admin setup (Entra consent + 2 PPAC environment settings)
- **Deep-Dive Architecture Guide:** Read **[Guide 5.6 — Lovable Enterprise Architecture, Governance & Partner Integration Guide](../05-findings-and-field-notes/06-lovable-enterprise-governance-guide.md)** for the opinionated-to-open spectrum, Default vs. Designated environment design, Conditional Access/TLS preview details, and full revocation architecture.
- **Before You Start:** Read the 3-minute **[Lovable + CMR Knowledge & Architecture Guide](KNOWLEDGE.md)** to understand the exact Service Boundary between Lovable and Microsoft

## What You'll Build (Visual Preview)

![PPAC Copilot Settings — Required External Artifacts & CMR CLI App Creation Toggles for Lovable](../../docs/images/sec04-ppac-managed-apps.png)
![Microsoft 365 Admin Center — Unified All Apps Inventory Showing Every CMR App Across Tools](../../docs/images/sec04-mac-all-apps.png)

## Lovable Standard Publishing vs. Copilot Managed Runtime

| If You Are Building... | Choose |
| --- | --- |
| An **internal company app** connected to SharePoint, Outlook, Teams, Excel, Dataverse, or Dynamics 365 under IT governance | **Microsoft Copilot Managed Runtime** |
| A **public or anonymous website**, external customer app, or an app relying on **Lovable Cloud databases, backend functions, or secrets** | **Standard Lovable publishing** |

## Service Boundary at a Glance

| Component | Managed By |
| --- | --- |
| Lovable project source code, chat history & workspace connections | **Lovable** (outside your Microsoft tenant) |
| Published application & hosting (`managedapps.cloud.microsoft`) | **Microsoft Copilot Managed Runtime** (inside your tenant) |
| Sign-in, MFA & Conditional Access | **Microsoft Entra ID** |
| Runtime connectors, ACP/DLP & data permissions | **Target Microsoft Power Platform environment** |
| App inventory, usage, monitoring, blocking & deletion | **Microsoft 365 admin center (`Apps → All apps`)** |

## Chapters

| Chapter | Topic | Time | Role Focus |
| --- | --- | --- | --- |
| [Guide](KNOWLEDGE.md) | **Lovable + CMR Knowledge & Architecture Guide** *(Read before 2.1!)* | ~3 min | Service boundary, delegated permissions, limitations & governance architecture |
| [2.1](01-tenant-and-workspace-setup.md) | Tenant & Workspace Setup (Entra Consent, PPAC Rules, Network & Workspace) | ~15 min | **IT Admin + Lovable Workspace Admin** |
| [2.2](02-build-connect-and-preview.md) | Build, Connect Microsoft Data & Preview in Lovable | ~15 min | **Lovable Builder / Maker** |
| [2.3](03-publish-share-and-revoke-runbook.md) | Publish to CMR, Share, Govern in MAC & Revoke Access Runbook | ~10 min | **Builder + IT Admin** |

---

Start with the **[Lovable + CMR Knowledge & Architecture Guide](KNOWLEDGE.md)**, then jump into **[Lab 2.1 — Tenant & Workspace Setup](01-tenant-and-workspace-setup.md)**!
