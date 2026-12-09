# Verified Findings & Gotchas — Field Reference Compendium

A concise, public-safe reference of hands-on verified behaviors, real-world
quirks, and documented limitations across **Copilot Managed Runtime (CMR)** —
validated against public Microsoft Learn documentation, `@microsoft/cmr-cli`
(`1.0.x` / `1.1.x`), and `microsoft/Copilot-Managed-Runtime` GitHub Issues.

## 1. Cross-Surface Editing & Round-Trip Findings (Studio ↔ CLI ↔ Code)

One of the most common enterprise questions is: *"Can a maker start an app in
Copilot Studio, hand it to a developer using `ms` CLI, and STILL continue
editing it in Copilot Studio and Copilot Code afterward?"*

> [!TIP] Verified Answer: YES — If You Create in Copilot Studio First!
> - **CLI-created apps:** Currently **not** editable inside Copilot Studio (the Edit action is disabled in Studio's Apps list).
> - **Copilot Studio–created apps:** Cloning with `ms app clone`, editing locally, pushing commits, and deploying with `ms app deploy` **does NOT lock out Copilot Studio or Copilot Code!** Both surfaces remain editable.

> [!IMPORTANT] Three Separate States to Keep Straight
> 1. **Live Managed App:** `ms app deploy --commit <sha>` points production to any pushed Git commit — **even on a feature branch** without merging to `main`!
> 2. **Copilot Code:** Opens **`origin/main`** by default and surfaces pushed feature branches as alternate versions it can offer to switch to.
> 3. **Copilot Studio:** Holds its own **local conversation draft** and does **not** auto-pull remote commits on `main`. Ask Studio explicitly in chat to fetch/pull from the saved remote (`main`) — Studio inspects the diff, reconciles its local Git history, restarts the preview, and stays editable!

> [!WARNING] Minor Publish-Status UI Quirk After CLI Deploy
> Even after `ms app deploy` promotes a commit live to `play.managedapps.cloud.microsoft/apps/<appId>`, Copilot Studio's status message may still say the app is *"not published or shared"* until published from inside Studio itself. The live URL is already serving the CLI-deployed commit.

See **[Lab 5.1](01-studio-cli-code-roundtrip.md)** for the full step-by-step verification drill.

## 2. Environments, Routing & ALM Reality Check

> [!IMPORTANT] Why Developers Often Wonder "How Did CLI Bypass My Personal Dev Env?"
> Maker portals (Cowork, Copilot Code, Copilot Studio) always create apps in
> the maker's auto-routed **Personal Developer Environment**. **Only the `ms`
> CLI** accepts `--environment-id <guid>` to target another Managed Environment.
> Furthermore, while **Allow app creation with the CMR CLI** is **Off** by
> default in PPAC, **Environment Admins bypass this setting automatically**!
> Always test with a **non-admin developer account** before concluding a team
> environment is ready.

<details>
<summary>See more: 5 Key Environment, Git & ALM Field Findings</summary>

1. **`Default-<tenantId>` prefix required:** Passing a bare tenant GUID to `--environment-id` for the tenant Default environment fails (`exitCode: 5`); you must pass the literal `Default-<tenantId>` format.
2. **Git Credential Manager (GCM) caches tokens per environment hostname:** Every Power Platform environment has its own Git host (`<env-prefix>.environment.api.powerplatform.com`). Pushing to a brand-new environment host inside a non-interactive coding-agent shell (`GCM_INTERACTIVE=Never`) fails until you run `$env:GCM_INTERACTIVE='Always'; git fetch origin` once interactively. On macOS/Linux, GCM is not bundled with Git (`brew install --cask git-credential-manager`).
3. **`ms app create` vs. `ms app init` initial Git state:** `ms app create` commits and pushes the initial scaffold automatically when GCM is cached; `ms app init --repo native` writes `ms.config.json` and configures `origin` but leaves an **unborn local `main` branch** until your first `git commit` + `git push -u origin main`.
4. **No in-place "move app" & no stage-based ALM yet:** `ms app deploy` always deploys to the single `environmentId` bound in `ms.config.json` (abbreviated 7-char short SHAs expand locally; dirty working trees fail with `exitCode: 2`). To promote across Dev → Test → Prod today, use:
   - **Shared Managed Env + Git branches/Preview URLs**, OR
   - **Re-host via `ms app init --environment-id <target>`** (new `appId`, new URL, re-bind connections), OR
   - **CI/CD (`--repo none` + GitHub Actions)** with one app per stage (`External artifacts` enabled).
5. **Personal Environment inactivity timer (`53 / 57 / 60 + 15 + 7`):** Dataverse-free personal environments created for CMR are **never deleted for inactivity**. The moment Dataverse is added to that environment, standard developer inactivity cleanup activates: **warnings at 53 & 57 days → disabled at 60 days → deleted 15 days later (7-day recovery window)**.

</details>

## 3. Connectors, AI & Fabric BaaS Field Findings

| Area | Verified Field Behavior | Workaround / Pattern |
| --- | --- | --- |
| **Power BI DAX Queries (`shared_powerbi`)** | In the Default Environment Group's CMR ACP, **22 of 24 actions are Allowed**, while **`ExecuteDatasetQuery` & `ExecuteDatasetQueriesJson` are Blocked** — whereas non-default shared environments often allow both DAX actions! | Run `ms connector list-actions --connector shared_powerbi` first; if DAX is required, allow those 2 actions in a dedicated team Environment Group ACP (then `ms app refresh data-source`) or host in a shared env where allowed. |
| **Copilot Studio Connector (`#16`)** | `ExecuteCopilot` & `ExecuteCopilotAsyncV2` invoke **standard-harness** agents cleanly. Invoking **modern / Microsoft Copilot harness** agents requires `ExecuteCopilotAsyncV2OnAgenticRuntime`, which is internal-only and not generated. | Use (1) `Web app` channel `<iframe>` + admin CSP `frame-src`, (2) `MCP`/`A2A` client channel wrapped in a Custom Connector/MCP server, or (3) a standard-harness facade agent. |
| **Fabric BaaS + External GitHub (`#45`)** | Sharing currently **fails** for apps combining `--repo <github-url>` with Fabric BaaS (*"Fabric backend permissions are not supported for GitHub-backed repositories"*). | Since `repoType` is immutable after create, **always use `repoType: "native"`** with Fabric BaaS if you plan to share the app. |
| **Fabric Admin Gate (`exitCode: 4`)** | Even when `ms feature status --name fabric` is `Enabled` in CLI, `ms app add backend --provider fabric` validates the environment group's **Allow Backend as a Service (Fabric)** rule live and exits cleanly with `exitCode: 4` (no files written) if Off. | Enable the rule in **MAC → Apps → Settings → Environment groups** + ensure Power BI Pro / PPU / Fabric Free + Copilot Credits. |
| **CLI v1.1.0 JSON Policy Field** | `ms connector list-actions --json` reports blocked operations with `behavior: "Block"` (not `"Deny"`). | Filter `.items[]` where `behavior !== "Allow"`. |
| **Connector-Only Local Dev (`devMode`)** | `@microsoft/cmr-apps-vite-plugin` `1.0.3+` defaults to `devMode: 'localGateway'`, which can show preview-database bootstrap errors on connector-only apps. | Pass `copilotManagedRuntime({ devMode: 'direct' })` in `vite.config.ts` for connector-only apps; switch to `'localGateway'` only when using Fabric BaaS or App State. |

## 4. Governance, Licensing & Admin Quirks

<details>
<summary>See more: 7 Admin & FinOps Gotchas Verified in Docs & Practice</summary>

1. **No documented unlicensed grace period:** Uncovered users or users hitting their monthly credit cap see a warning banner with a **Request more** button routed to MAC Cost Management. Create an **All users** baseline policy (`100 credits / US$1/mo`) early — Power Apps Premium users automatically consume 0 CMR credits first.
2. **Static assets count toward runtime API calls:** At `0.1` Copilot Credits per API call, every JS/CSS/image asset fetched at app launch counts alongside connector/Dataverse calls and publishing. Work IQ MCP calls are billed separately on top (even for Power Apps Premium users).
3. **Power Platform Admin ≠ Billing Admin in MAC:** Power Platform Administrators have full CMR Manage rights in MAC + PPAC, **except `Copilot > Cost management`** — pair them with **Billing Administrator** (or Global Admin) if they manage spending policies.
4. **Mixed ACP + Classic DLP UI nuance:** On an existing environment group without an ACP, MAC `Connectors and MCP servers` can display *"no connectors allowed"* even when classic DLP (or unrestricted access) is what actually governs runtime. Always verify **PPAC → Environment groups** (`ACP only` flag) + **Data policies**.
5. **Guest (B2B) sharing known limitation:** External B2B guest users cannot currently open CMR apps even when **Allow sharing with guest users** is turned On *(ETA for fix: December 2026)*.
6. **Stale MAC `Owner` column after `ms admin` handover:** `ms admin add/remove owner` transfers platform-managed Git & maintenance ownership immediately (with last-owner protection), but MAC `All apps` may continue displaying the original creator in the `Owner` column.
7. **Purview Audit (`519`) covers 11 app events, not raw `git push`:** Use GitHub Enterprise Cloud (`--repo <url>`) if repository-level push audit logs and PR branch protection are mandatory compliance requirements.

</details>

## 5. Open Public GitHub Issues Watchlist (`microsoft/Copilot-Managed-Runtime`)

| Issue | Topic | Practical Workaround Today |
| --- | --- | --- |
| **`#16`** | Modern / Agentic Runtime Copilot Studio action (`ExecuteCopilotAsyncV2OnAgenticRuntime`) not generated *(closed by design)* | Use standard-harness agent, `Web app` iframe + CSP `frame-src`, or MCP/A2A Custom Connector |
| **`#17`** | Record & page deep links in CMR apps *(open feature request)* | Handle navigation state inside the SPA until native deep links ship |
| **`#18`** | `ms app clone` libcurl TLS 1.3 failure on macOS | Run `GIT_SSL_VERSION= ms app clone --app <guid>` on macOS |
| **`#20`** | Dataverse `dataverse` alias ambiguous / table CRUD `OperationNotFound` | Always use `--connector shared_commondataserviceforapps` with `--dataverse-environment-id <guid>` (one table per command, no `--dataset`) |
| **`#29`** | Shared-app users lack self-service recovery for GitHub connector SAML auth failures | Track issue `#29` before sharing GitHub-connector apps broadly |
| **`#45`** | Fabric BaaS + external GitHub (`--repo`) sharing fails | Always use `repoType: "native"` with Fabric BaaS |
| **`#47`** | Experimental App State relative attachment URI validator quirk | Track issue `#47` if testing experimental `/state` file attachments |
| **`#49`** | Unified `shared_workiqmcp` SSE `"Invalid response format"` | Prefer `/add-workiq` (`shared_a365copilotchatmcp`) with the plugin's `McpSession` wrapper |
| **`#50`** | `RepositorySize` / `FileCount` push timeout | Confirm `node_modules/` and `dist/` are in `.gitignore` and never tracked (`git ls-files node_modules`) |
