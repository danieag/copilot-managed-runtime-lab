# Section 5 · Field Notes & Verified Findings

Real-world patterns, cross-surface behaviors, subtle quirks, and verified
workarounds discovered through hands-on testing of **Microsoft Copilot Managed
Runtime (CMR)** (`@microsoft/cmr-cli`, Copilot Studio Apps, Copilot Code,
Copilot Cowork, MAC, and PPAC) — paired with public Microsoft Learn
documentation and open `microsoft/Copilot-Managed-Runtime` GitHub Issues.

> **Public-safe & reproducible:** Every finding in this section is 100%
> reproducible in any standard commercial tenant using the public `@microsoft/cmr-cli`
> package, public Microsoft Learn docs, and standard browser surfaces.

## Quick Facts

- **Purpose:** Save hours of trial-and-error by knowing what works smoothly, where surfaces behave subtly differently, and which workarounds unblock teams today
- **Time:** ~5 min read ([Field Notes Compendium](KNOWLEDGE.md)) + 3 optional hands-on verification labs (~10 min each)
- **Top Highlight:** Verified **Copilot Studio → `ms` CLI → Copilot Studio** round-trip pattern (Lab 5.1) — why creating in Studio first preserves dual editing while CLI-created apps stay read-only in Studio!
- **Before You Start:** Scan the **[Verified Findings & Gotchas Compendium](KNOWLEDGE.md)** for a single-page summary of all 15+ empirical findings

## Top 5 Field Takeaways at a Glance

| Finding | What Actually Happens | Practical Pattern |
| --- | --- | --- |
| **Studio ↔ CLI ↔ Code Round-Trip (Lab 5.1)** | CLI-created apps cannot currently be edited in Copilot Studio (Edit is disabled). **Studio-created apps CAN be edited & deployed via `ms` CLI** without locking out Studio or Copilot Code! | Create in **Copilot Studio first**, push CLI commits to **`main`**, and explicitly ask Studio in chat to fetch/pull from `main` when switching back. |
| **Live Deploy vs. `main` vs. Studio Draft (Lab 5.1)** | `ms app deploy --commit <sha>` can deploy a **feature branch** directly to the live URL while Copilot Code reads `origin/main` and Studio shows its local draft. | Merge/fast-forward CLI changes to **`main`** before deploying if you want Studio, Copilot Code, and Live to stay aligned. |
| **GCM Per-Hostname Caching & Environment Admin Bypass (Lab 5.2)** | Git Credential Manager caches Entra OAuth tokens **per environment hostname**; Environment Admins bypass PPAC's CLI toggle automatically even when Off; `Default` env requires `Default-<tenantId>`. | Run `$env:GCM_INTERACTIVE='Always'; git fetch origin` once per brand-new environment host; always test non-admin developer access explicitly. |
| **Power BI DAX & Fabric + GitHub Limits (Lab 5.3)** | Default CMR ACP blocks Power BI DAX queries (`ExecuteDatasetQuery`) even though non-default shared envs often allow them; combining Fabric BaaS with external GitHub (`--repo`) currently blocks app sharing (`#45`). | Run `ms connector list-actions` before coding; always use `repoType: "native"` with Fabric BaaS if you plan to share the app. |
| **Governance & Licensing Nuances (Lab 5.3)** | No documented unlicensed grace period; MAC `All apps` Owner column stays stale after `ms admin` handover; B2B guests cannot open CMR apps yet *(ETA for fix: December 2026)*; Power Platform Admin alone cannot open MAC Cost Management. | Create a 100-credit All Users CMR baseline policy; pair Power Platform Admin with Billing Admin; verify owner handover directly with the new owner. |

## Chapters

| Chapter | Topic | Time | What You Verify |
| --- | --- | --- | --- |
| [Guide](KNOWLEDGE.md) | **Verified Findings & Gotchas Compendium** *(Quick Reference)* | ~5 min | Single-page field reference across cross-surface editing, Git/ALM, connectors, governance & open GitHub Issues |
| [5.1](01-studio-cli-code-roundtrip.md) | Cross-Surface Round-Trip: Copilot Studio ↔ `ms` CLI ↔ Copilot Code | ~12 min | Studio → CLI → Studio editing survival, feature-branch vs. `main` state divergence, remote pull sync & publish-status quirk |
| [5.2](02-environments-git-and-alm-findings.md) | Environments, Git & ALM Field Findings | ~10 min | Environment Admin CLI bypass, `Default-<tenantId>` prefix, GCM per-host caching, `create` vs. `init`, short-SHA rollback & inactivity lifecycle |
| [5.3](03-connectors-governance-and-known-issues.md) | Connectors, Governance & Known Issues Field Compendium | ~10 min | Power BI DAX ACP diff, Copilot Studio harness (`#16`), Fabric + GitHub (`#45`), MAC/PPAC quirks & open GitHub Issue tracker |

---

Start with the **[Verified Findings & Gotchas Compendium](KNOWLEDGE.md)** or jump straight into **[Lab 5.1 — Cross-Surface Round-Trip: Copilot Studio ↔ `ms` CLI ↔ Copilot Code](01-studio-cli-code-roundtrip.md)**!
