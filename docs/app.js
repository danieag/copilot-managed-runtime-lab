(() => {
  const STORAGE_KEY = "cmr_lab_state_v1";
  const THEME_KEY = "cmr_lab_theme_v1";

  const SUN_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const MOON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const CHEVRON_SVG =
    '<svg class="ref-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
  const NAV_CHEVRON_SVG =
    '<svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
  const CHECK_SVG =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg>';
  const HOME_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>';
  const EXT_SVG =
    '<svg class="surface-ext" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h6v6"/><path d="M12.5 3.5L6 10"/><path d="M10.5 9.5v2.5a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1H6"/></svg>';
  const COPY_SVG =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2"/></svg>';
  const ARROW_SVG =
    '<svg viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="2" y1="8" x2="20" y2="8"/><polyline points="14 3 20 8 14 13"/></svg>';
  const ARROW_LEFT_SVG =
    '<svg viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="8" x2="4" y2="8"/><polyline points="10 3 4 8 10 13"/></svg>';
  const IMAGE_SVG =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="12" height="10" rx="1.5"/><circle cx="5.5" cy="6.2" r="1"/><path d="M14 10.5l-3.2-3.2L4.5 13"/></svg>';

  const PORTAL_GUIDES = {
    "1.4": {
      mode: "before-prompts",
      title: "First: Verify in the CMR Portal",
      subtitle: "Browser check before optional CLI steps",
      steps: [
        {
          title: "Confirm all maker apps appear in one portal",
          surface: "portal",
          path: "https://managedapps.cloud.microsoft/",
          bullets: [
            "Click the URL below to copy it, then open it in your lab tenant browser profile.",
            "Confirm your published apps from **Cowork (1.1)**, **Copilot Code (1.2)**, and **Copilot Studio (1.3)** appear side by side.",
            "Open an app's **Share** menu to see People in your org vs. Only people added, and add specific colleagues or grant **Edit** access so a developer can run `ms app clone` below.",
          ],
          snippets: [
            {
              label: "Managed Apps portal URL (click to copy)",
              text: "https://managedapps.cloud.microsoft/",
            },
          ],
          media: [
            {
              label: "Show screenshots: CMR Portal & Share Dialog (3)",
              images: [
                { src: "images/sec01-managedapps-portal.png", alt: "Unified CMR Portal showing published apps across creation surfaces" },
                { src: "images/sec01-cmr-share-dialog.png", alt: "CMR Portal Share dialog showing Link sharing scope (People in your org vs. Only people added) and Copy link" },
                { src: "images/sec01-cmr-share-add-people.png", alt: "CMR Portal Add people picker for sharing an app with specific colleagues or groups" },
              ],
            },
          ],
        },
      ],
    },
    "3.1": {
      mode: "before-prompts",
      title: "Before Prompt 1: Local developer setup",
      subtitle: "Required once on your machine",
      steps: [
        {
          title: "Install Node.js 24.11.0+, Git 2.27.0+ (GCM), and global ms CLI",
          surface: "cli",
          path: "Terminal (one-time)",
          bullets: [
            "**Guided Windows setup:** Run [Power Platform CMR Setup](https://github.com/danieag/power-platform-cmr-setup) and pick **Copilot Managed Runtime (Managed Apps)** to check and install everything with your approval.",
            "**Manual setup:** Install **Node.js 24.11.0+** (with npm) and **Git 2.27.0+** (with Git Credential Manager), then install `@microsoft/cmr-cli` globally (never use `npx ms`).",
          ],
          links: [
            { label: "Open Power Platform CMR Setup", url: "https://github.com/danieag/power-platform-cmr-setup" },
          ],
          snippets: [
            { label: "Install CMR CLI globally", text: "npm install -g @microsoft/cmr-cli" },
          ],
        },
        {
          title: "Install the Managed Apps plugin (copilot-managed-runtime)",
          surface: "cli",
          path: "GitHub Copilot App / VS Code",
          bullets: [
            "Click **Add CMR marketplace** below and confirm **Add**, then click **Install plugin** and confirm **Install**.",
            "If the deep links don't open the desktop app, go to **Customize > Browse**, add `microsoft/Copilot-Managed-Runtime`, and install `copilot-managed-runtime`.",
            "Verify `ms --version` is **1.1.0+** and the plugin appears under **Customize > Installed** before running Prompt 1.",
          ],
          links: [
            {
              label: "1. Add CMR marketplace",
              url: "https://github.com/copilot/app/launch?open=ghapp%3A%2F%2Fplugins%2Fmarketplace%2Fadd%3Fsource%3Dmicrosoft%252FCopilot-Managed-Runtime",
            },
            {
              label: "2. Install copilot-managed-runtime plugin",
              url: "https://github.com/copilot/app/launch?open=ghapp%3A%2F%2Fplugins%2Finstall%3Fsource%3Dcopilot-managed-runtime%2540Copilot-Managed-Runtime",
            },
          ],
          media: [
            {
              label: "Show screenshot: Finding Copilot Managed Runtime Plugin in Customize > Browse",
              images: [
                {
                  src: "images/sec03-copilot-plugin-browse.png",
                  alt: "GitHub Copilot desktop app Customize > Browse showing Copilot Managed Runtime Plugin installed",
                },
              ],
            },
          ],
        },
      ],
      agentAlt: {
        heading: "OR paste this to your coding agent",
        note: "Let GitHub Copilot or Claude Code check prerequisites and guide the CLI + plugin install for you (with your approval before installing anything).",
        prompts: [
          {
            label: "Setup Prompt 1: Check and install Node.js 24.11.0+ and Git 2.27.0+ (GCM)",
            text: "Check my local prerequisites for Microsoft Copilot Managed Runtime: verify Node.js >= 24.11.0 (with npm) and Git >= 2.27.0 (with Git Credential Manager). Show me what is installed vs. missing, and ask my approval before installing or upgrading any missing tool (using winget on Windows or Homebrew on macOS).",
          },
          {
            label: "Setup Prompt 2: Install @microsoft/cmr-cli globally and the copilot-managed-runtime plugin",
            text: "Install Microsoft Copilot Managed Runtime CLI and plugin for my coding agent (ask my approval before installing):\n1. Run `npm install -g @microsoft/cmr-cli@latest` (never `npx ms`) and verify `ms --version` is >= 1.1.0.\n2. Help me install the official `copilot-managed-runtime` plugin from https://github.com/microsoft/Copilot-Managed-Runtime/tree/main/plugins/copilot-managed-runtime (GitHub Copilot desktop app Customize > Browse > add `microsoft/Copilot-Managed-Runtime` marketplace, VS Code, Copilot CLI, or Claude Code) and confirm the Managed Apps skills are available.",
          },
        ],
      },
    },
    "2.1": {
      mode: "portal-only",
      title: "Step-by-step admin setup guide",
      subtitle: "Entra, PPAC, network, and Lovable workspace",
      promptLabel: "Optional AI / CLI readiness check prompt",
      steps: [
        {
          title: "Grant tenant-wide admin consent for Lovable managed apps",
          surface: "entra",
          path: "Entra > Enterprise applications > New application",
          bullets: [
            "Search for **Lovable managed apps** (do **not** pick `Lovable SSO`), or open the direct admin consent URL below after replacing `{tenant-id}`.",
            "Tick **Consent on behalf of your organization** and select **Accept**, then verify under **Enterprise apps > Lovable managed apps > Permissions**.",
          ],
          snippets: [
            {
              label: "Direct Entra admin consent URL (replace {tenant-id})",
              text: "https://login.microsoftonline.com/{tenant-id}/adminconsent?client_id=2679639a-43b1-48b5-add7-85cedd49f1fc",
            },
          ],
        },
        {
          title: "Enable both required PPAC toggles on your target environment or group",
          surface: "ppac",
          path: "PPAC > Copilot > Settings > Managed apps",
          bullets: [
            "Turn on **Allow app creation with the CMR CLI** for your Default Environment Group or designated team environment.",
            "Turn on **External artifacts in managed apps** on the **same** environment or group (publishing at group level locks all member environments).",
          ],
          media: [
            {
              label: "Show screenshot: PPAC External artifacts & CLI app creation",
              images: [{ src: "images/sec04-ppac-managed-apps.png", alt: "PPAC Copilot Managed Runtime settings: External artifacts and CLI app creation" }],
            },
          ],
        },
        {
          title: "Validate corporate firewall / proxy allowlists for embedded preview",
          surface: "lovable",
          path: "Network / Proxy",
          bullets: [
            "Allow `lovable.dev`, `login.microsoftonline.com`, `*.powerapps.com`, `*.managedapps.cloud.microsoft`, `*.lovable.app`, and `*.lovableproject.com`.",
            "Ensure TLS inspection or browser policies do not block Lovable's embedded CMR preview iframe.",
          ],
        },
        {
          title: "Enable the CMR connector inside your Lovable Business/Enterprise workspace",
          surface: "lovable",
          path: "Lovable > Connectors > Admin settings",
          bullets: [
            "Open **App + chat connectors**, locate **Microsoft Copilot Managed Runtime**, and set **Who can create connections and clients** to **Admins** or **Editors & admins**.",
          ],
        },
      ],
    },
    "2.3": {
      mode: "portal-only",
      title: "Step-by-step publish, govern & revoke guide",
      subtitle: "Lovable, CMR Portal, MAC, and Entra",
      promptLabel: "Optional CLI verification prompt",
      steps: [
        {
          title: "Publish from Lovable into Copilot Managed Runtime",
          surface: "lovable",
          path: "Lovable > Publish > Microsoft CMR",
          bullets: [
            "Open Lovable's **Publish** dialog, select **Microsoft Copilot Managed Runtime**, confirm your Microsoft account and target Environment ID, and click **Publish**.",
            "Click **View app** once finished to verify Entra sign-in and live Microsoft data.",
          ],
        },
        {
          title: "Share from the CMR Portal (3 separate boundaries)",
          surface: "portal",
          path: "https://managedapps.cloud.microsoft/",
          bullets: [
            "Click the URL below to copy it, open it in your lab tenant browser, find your newly published app, and share it with colleagues or a security group.",
            "Keep three boundaries distinct: **Lovable connection sharing** (who can edit/publish), **CMR app sharing** (who can open), and **Microsoft data permissions** (SharePoint/Dataverse per user).",
          ],
          snippets: [
            {
              label: "Managed Apps portal URL (click to copy)",
              text: "https://managedapps.cloud.microsoft/",
            },
          ],
        },
        {
          title: "Verify unified oversight in M365 Admin Center",
          surface: "mac",
          path: "MAC > Apps > All apps",
          bullets: [
            "Within ~15 minutes, locate your Lovable app in **MAC > Apps > All apps** alongside Cowork, Code, Studio, and CLI apps.",
            "Open its 4-tab detail panel (**Details**, **Usage**, **Monitor**, **Data & tools**) to confirm identical governance, Block, and Delete controls.",
          ],
          media: [
            {
              label: "Show screenshot: MAC Apps > All apps detail panel",
              images: [{ src: "images/sec04-mac-app-detail-panel.png", alt: "MAC Apps > All apps centralized inventory and detail panel" }],
            },
          ],
        },
        {
          title: "Review the 6-step Revoke Lovable Access runbook (read-only)",
          surface: "entra",
          path: "Entra + MAC + PPAC + Purview",
          bullets: [
            "Remember: deleting a Lovable project or revoking Entra consent stops **future** publishing only — it does **not** delete already-deployed CMR apps.",
            "Full revocation order: (1) Revoke `Lovable managed apps` in **Entra**, (2) remove connections in **Lovable**, (3) **Block/Delete** live apps in **MAC All apps**, (4) clean up environments/connections in **PPAC**, (5) turn off **External artifacts** if unused, (6) audit Record Type **519** in **Purview**.",
          ],
        },
      ],
    },
    "4.1": {
      mode: "portal-only",
      title: "Step-by-step Day-0 governance audit",
      subtitle: "Read-only walkthrough in Entra, MAC, and PPAC",
      promptLabel: "Optional CLI environment check prompt",
      steps: [
        {
          title: "Verify admin role separation (Manage vs. Read-Only vs. Billing vs. Purview)",
          surface: "entra",
          path: "Entra > Roles & administrators",
          bullets: [
            "**Manage CMR:** Power Platform Admin, Global Admin, or Dynamics 365 Admin *(PPAC-only)*.",
            "**Read-Only:** AI Reader, Global Reader, or AI Administrator *(can also edit existing spending policies)*.",
            "**Cost management & Purview:** Confirm who holds **Billing Administrator** (needed for MAC `Copilot > Cost management`) and Purview **Audit Logs** (separate from Power Platform Admin!).",
          ],
        },
        {
          title: "Inspect Day-0 Default Governance in M365 Admin Center",
          surface: "mac",
          path: "MAC > Apps > Overview & Environment groups",
          bullets: [
            "Open **Apps > Overview** (if governance isn't initialized yet, click **Set up governance** to provision the Default Environment Group before the first app).",
            "Open **Apps > Settings > Environment groups > Default environment group** and inspect all 5 rule categories: Routing, Connectors & MCPs, Sharing, CSP, and Fabric BaaS.",
          ],
          media: [
            {
              label: "Show screenshots: MAC Apps Overview & Default Environment Group (2)",
              images: [
                { src: "images/sec04-mac-apps-overview.png", alt: "MAC Apps Overview showing governance status and KPIs" },
                { src: "images/sec04-mac-env-groups.png", alt: "MAC Default Environment Group showing all 5 Day-0 CMR governance rules" },
              ],
            },
          ],
        },
        {
          title: "Cross-check Environment Routing and non-routed groups in PPAC",
          surface: "ppac",
          path: "PPAC > Tenant settings > Environment routing",
          bullets: [
            "Confirm **Copilot Managed Runtime** routing is active and check whether an **Everyone** catch-all rule exists at the lowest priority (security-group-only routing blocks unlisted makers!).",
            "Compare **PPAC > Manage > Environment groups** against MAC to spot non-routed team groups (MAC only displays routed groups).",
          ],
          media: [
            {
              label: "Show screenshot: PPAC Environment Groups & Routing",
              images: [{ src: "images/sec04-ppac-env-groups.png", alt: "PPAC Environment Groups showing default routed vs. non-routed team groups" }],
            },
          ],
        },
      ],
    },
    "4.2": {
      mode: "portal-only",
      title: "Step-by-step audit of all 5 creation controls",
      subtitle: "Each creation surface has its own switch and admin location",
      promptLabel: "Optional pac admin CLI prompt (Copilot Studio)",
      steps: [
        {
          title: "1. Copilot Cowork (On by default — MAC toggle)",
          surface: "mac",
          path: "MAC > Copilot > Settings > View all > Build apps in Copilot",
          bullets: [
            "Inspect **All users**, **No users**, or **Specific users and groups** — this switch controls **Cowork only**.",
            "Optional Dataverse plugin for Cowork (Lab 0.1): **MAC > Agents > Tools > Plugins > Microsoft Dataverse > Install**.",
          ],
          media: [
            {
              label: "Show screenshot: MAC Build apps in Copilot (Cowork)",
              images: [{ src: "images/sec04-mac-cowork-build-apps.png", alt: "MAC Build apps in Copilot setting for Cowork" }],
            },
          ],
        },
        {
          title: "2. Copilot Code (Access + Spending Policy — no separate app toggle)",
          surface: "mac",
          path: "MAC > Copilot > Code > Overview",
          bullets: [
            "Inspect **Access** and **Manage spending policies** — if users have Copilot Code access and a **Copilot Code** spending policy, they can build apps there.",
            "**Code readiness** switches (such as local sessions) govern Code features, not app creation.",
          ],
          media: [
            {
              label: "Show screenshot: MAC Copilot Code Overview & Readiness",
              images: [{ src: "images/sec04-mac-copilot-code-readiness.png", alt: "MAC Copilot Code Overview showing spending policies and readiness settings" }],
            },
          ],
        },
        {
          title: "3. Microsoft Copilot Studio (On by default — pac admin CLI)",
          surface: "cli",
          path: "pac admin tenant settings",
          bullets: [
            "Controlled via Power Platform tenant settings (not the PPAC CLI toggle). Open Copilot Studio browser tabs cache changes for up to **15 minutes**.",
          ],
          snippets: [
            { label: "Inspect tenant settings (read-only)", text: "pac admin list-tenant-settings" },
            { label: "Scope Studio Apps to one Entra Security Group", text: "pac admin update-tenant-settings --name powerPlatform.powerapps.enabledGroupsManagedAppsMcsPreview --value \"<PILOT_SG_GUID>\"" },
          ],
        },
        {
          title: "4. CMR CLI (ms) & External Artifacts (PPAC per env or group)",
          surface: "ppac",
          path: "PPAC > Copilot > Settings > Copilot Managed Runtime",
          bullets: [
            "Check **Allow app creation with the CMR CLI** (**Microsoft default** lets env admins create apps; **On for everyone** allows non-admin makers; **Off** blocks everyone).",
            "Check **External artifacts in Copilot Managed Runtime** separately (Off by default; required for Lovable and `--repo none` CI/CD). Group-level rules lock member environments.",
          ],
          media: [
            {
              label: "Show screenshots: PPAC CMR settings & CLI creation panel (2)",
              images: [
                { src: "images/sec04-ppac-managed-apps.png", alt: "PPAC Copilot Managed Runtime settings: External artifacts and CLI app creation" },
                { src: "images/sec04-ppac-cli-app-creation.png", alt: "PPAC CLI app-creation options: Microsoft default, On for everyone, and Off" },
              ],
            },
          ],
        },
        {
          title: "5. Lovable (Opt-in — Entra + both PPAC toggles)",
          surface: "entra",
          path: "Entra > Lovable managed apps + PPAC",
          bullets: [
            "Requires tenant consent for `Lovable managed apps` (`2679639a-43b1-48b5-add7-85cedd49f1fc`) plus **both** PPAC toggles above (full walkthrough in [Lab 2.1](?lab=2.1)).",
          ],
        },
      ],
    },
    "4.3": {
      mode: "portal-only",
      title: "Step-by-step runtime security & policy walkthrough",
      subtitle: "Inspect the 5 Environment Group guardrails in MAC and PPAC",
      promptLabel: "Optional live ms connector CLI verification prompt",
      steps: [
        {
          title: "Inspect Connectors, Action-Level Controls & MCP Servers (ACP vs. DLP)",
          surface: "mac",
          path: "MAC > Apps > Settings > Environment groups > Default",
          bullets: [
            "Review the **19 Microsoft-curated Entra connectors**, **12 first-party MCP servers**, and blocked escape-hatch actions (HTTP request, Excel Run script, Dataverse unbound actions, Power BI DAX).",
            "**Caution:** Avoid clicking **Edit this policy** on the Default group unless needed — it permanently stops Microsoft's automatic curated updates. Test custom allowlists in a dedicated PPAC Environment Group instead.",
            "In **PPAC > Manage > Environment groups**, check whether `Advanced connector policies only` is on — if a group has no ACP, classic DLP governs it even if MAC displays 'no connectors allowed'.",
          ],
          media: [
            {
              label: "Show screenshots: Environment Group, Allowed Connectors, Catalog & Dataverse Actions (4)",
              images: [
                { src: "images/sec04-mac-env-groups.png", alt: "MAC Default Environment Group showing all 5 governance rules" },
                { src: "images/sec04-mac-acp-connectors.png", alt: "MAC Control Data Sources showing Allowed vs. Blocked connectors" },
                { src: "images/sec04-mac-connector-catalog.png", alt: "MAC Connector Catalog browsing 1,500+ tenant connectors" },
                { src: "images/sec04-mac-acp-dataverse-actions.png", alt: "MAC Action-level Dataverse connector controls (Delete a Row toggled off)" },
              ],
            },
          ],
        },
        {
          title: "Review Content Security Policy (15 default directives & Report-Only rollout)",
          surface: "mac",
          path: "MAC > Environment group > Content security policy",
          bullets: [
            "Custom origins **merge with** defaults (e.g., `connect-src` for Application Insights, `frame-ancestors` for SharePoint), except directives defaulting to `'none'` (like `worker-src`), where custom values replace `'none'`.",
            "Always roll out in 3 stages: **Enforce in Dev/Test -> Report-Only + violation reporting in Prod -> Enforce in Prod**.",
          ],
          media: [
            {
              label: "Show screenshots: Microsoft-managed CSP banner & all 15 directives (2)",
              images: [
                { src: "images/sec04-mac-csp-managed-banner.png", alt: "MAC Content Security Policy Microsoft-managed banner and Edit trade-off warning" },
                { src: "images/sec04-mac-csp-15-directives.png", alt: "MAC Content Security Policy all 15 directives expanded and blocked-content report toggle" },
              ],
            },
          ],
        },
        {
          title: "Review App Sharing rules & Environment Entra Security Groups",
          surface: "mac",
          path: "MAC > Manage app sharing + PPAC > Environments",
          bullets: [
            "Inspect **Allow organization-wide sharing** (On by default) and **Allow sharing with guest users** (Off by default; B2B guest launch fix ETA December 2026).",
            "In **PPAC > Manage > Environments > Edit > Security group**, remember environment security groups are a hard boundary independent from app sharing.",
          ],
          media: [
            {
              label: "Show screenshot: MAC Manage app sharing toggles",
              images: [{ src: "images/sec04-mac-sharing-rule.png", alt: "MAC Manage App Sharing toggles for organization-wide and guest sharing" }],
            },
          ],
        },
        {
          title: "Inspect Backend as a Service (Fabric) rule",
          surface: "mac",
          path: "MAC > Environment group > Backend as a Service (Fabric)",
          bullets: [
            "Off by default. Enabling lets apps add Rayfin Fabric DBs (Lab 3.6) where sharing the app automatically shares database access (requires Power BI Pro / PPU / Fabric Free + Copilot Credits).",
          ],
          media: [
            {
              label: "Show screenshot: MAC Allow Backend as a Service (Fabric) rule",
              images: [{ src: "images/sec04-mac-fabric-baas-rule.png", alt: "MAC Allow Backend as a Service (Fabric) for Copilot Managed Runtime rule" }],
            },
          ],
        },
      ],
    },
    "4.4": {
      mode: "portal-only",
      title: "Step-by-step MAC Cost Management guide",
      subtitle: "Configure Build vs. Run Copilot Credits policies in MAC",
      promptLabel: "Optional AI monthly cost-estimator prompt",
      steps: [
        {
          title: "Separate Build billing from Run billing (Power Apps Premium runs first)",
          surface: "mac",
          path: "Licensing mental model",
          bullets: [
            "**Building:** Cowork & Copilot Code use M365 Copilot + MAC spending policies; Copilot Studio uses environment capacity (PPAC or MAC); **`ms` CLI is free** to build and deploy.",
            "**Running ANY CMR app (including `ms app dev`):** **Power Apps Premium** is consumed first (0 CMR credits); otherwise a MAC **Copilot Managed Runtime** spending policy bills `0.1` credits per API call (`100 credits = ~US$1`). M365/D365 seeded rights and M365 Copilot alone do **not** cover CMR runtime.",
          ],
        },
        {
          title: "Open MAC Cost Management and check billing draw-down order",
          surface: "mac",
          path: "MAC > Copilot > Cost management",
          bullets: [
            "Requires **Global Admin** or **Billing Admin** (Power Platform Admin alone cannot open Cost management; AI Reader/Global Reader can view reports).",
            "Verify draw-down order: **Prepaid Capacity Packs -> Pre-Purchase Plan (P3) -> Azure Pay-As-You-Go** fallback so users aren't abruptly blocked when prepaid credits deplete.",
            "Also check **PPAC > Manage capacity** to see whether Copilot Studio environments are billed in PPAC or migrated to MAC.",
          ],
          media: [
            {
              label: "Show screenshot: MAC Copilot > Cost management overview",
              images: [{ src: "images/sec04-mac-cost-management.png", alt: "MAC Copilot Cost Management overview showing credits, spending policies, and credit requests" }],
            },
          ],
        },
        {
          title: "Create Broad Baseline (100 credits) + Cohort (1,000 credits) spending policies",
          surface: "mac",
          path: "MAC > Cost management > + Add spending policy",
          bullets: [
            "**Policy 1 (Broad Baseline):** Scope **All users** *(do NOT exclude Power Apps Premium users — their license is used first automatically)*, service **`Copilot Managed Runtime`**, limit **`100` credits/user/month** (~US$1 / ~1,000 API calls), plus budget alerts. Spending policies are ceilings ($0 reserved upfront).",
            "**Policy 2 (Operations Cohort):** Scope a security group of heavy daily users, service **`Copilot Managed Runtime`**, limit **`1,000` credits/user/month** (~US$10).",
            "**Policy 3 (Maker Build Cohort):** Create a separate security-group policy selecting **`Copilot Cowork`** and **`Copilot Code`** so building doesn't exhaust runtime caps.",
          ],
          media: [
            {
              label: "Show screenshot: Selecting Copilot Managed Runtime in a MAC Spending Policy",
              images: [{ src: "images/sec04-mac-spending-policy-cmr.png", alt: "MAC Spending Policy selecting Copilot Managed Runtime alongside Work IQ API and Copilot Cowork" }],
            },
          ],
        },
        {
          title: "Review overlapping policy tie-breakers & Request more approvals",
          surface: "mac",
          path: "MAC > Cost management > Credit requests",
          bullets: [
            "Only **one** policy applies per user per service: **highest monthly user limit wins** -> highest policy total -> most recently created.",
            "Reaching a cap does not fall back to another policy — users click **Request more** in-app and admins approve in MAC Cost management (caps reset on the 1st of each month).",
          ],
        },
      ],
    },
    "4.5": {
      mode: "portal-only",
      title: "Step-by-step MAC All Apps, Quarantine & Handover guide",
      subtitle: "Operate your app estate in MAC, PPAC, and ms admin CLI",
      promptLabel: "Optional CLI app lookup & ms admin prompt",
      steps: [
        {
          title: "Inspect your app inventory and 4-tab App Detail Panel in MAC",
          surface: "mac",
          path: "MAC > Apps > All apps > Copilot Managed Runtime",
          bullets: [
            "Review **Total apps** and **Blocked apps**, stack filters (**Owner**, **Status**, **Location**, **Environment group**), open **Choose columns** (add **App ID** & **Owner ID**), and test **Export** to CSV. *(Syncs within ~15 minutes.)*",
            "Click a non-Production test app to inspect all 4 tabs: **Details**, **Usage**, **Monitor**, and **Data & tools** (connectors & dependencies).",
            "Cross-check **PPAC > Manage > Inventory** (Item type = `Copilot Managed Runtime`) when mapping an App ID to its exact Power Platform Environment.",
          ],
          media: [
            {
              label: "Show screenshots: App Detail Panel (Details IDs & Connectors tabs) (2)",
              images: [
                { src: "images/sec04-mac-app-detail-ids.png", alt: "MAC App Detail Panel Details tab with Owner ID, App ID, Location, and Block/Delete controls" },
                { src: "images/sec04-mac-app-detail-connectors.png", alt: "MAC App Detail Panel Connectors tab inspecting all 4 connectors used by Technician Shift Workbench" },
              ],
            },
          ],
        },
        {
          title: "Practice a safe reversible Quarantine drill (Block -> Verify -> Unblock)",
          surface: "mac",
          path: "MAC > Apps > All apps > ... > Block / Unblock",
          bullets: [
            "On a **non-Production test app**, open the `...` menu and click **Block** (never click Delete during an investigation — Block preserves the app and data).",
            "Open the test app's live URL in another tab to confirm end-user launch is stopped immediately.",
            "Return to **All apps** and click **Unblock** to restore normal access *(this logs an `AdminSetQuarantineStateCopilotManagedRuntimeApp` event in Purview Audit for Lab 4.6)*.",
          ],
          media: [
            {
              label: "Show screenshots: MAC All Apps Block menu & confirmation dialog (2)",
              images: [
                { src: "images/sec04-mac-all-apps-block-menu.png", alt: "MAC Apps All Apps instant reversible Block and Delete context menu" },
                { src: "images/sec04-mac-block-confirm.png", alt: "MAC Apps Block confirmation dialog preventing end-user access immediately" },
              ],
            },
          ],
        },
        {
          title: "Transfer native-Git repository ownership for departing makers",
          surface: "cli",
          path: "ms admin CLI (Add new owner FIRST)",
          bullets: [
            "Always **add** the new owner before removing the departing owner (last-owner protection blocks removing the final owner). For Service Principals, pass **Object ID**, not Client ID.",
            "*Known UI nuance:* MAC's **Owner** column may still show the original creator even after operational and Git ownership transfers.",
          ],
          snippets: [
            { label: "1. Add new owner", text: "ms admin add owner --app <appId> <new-owner-email-or-object-id>" },
            { label: "2. Remove departing owner", text: "ms admin remove owner --app <appId> <departing-owner-email-or-object-id>" },
          ],
        },
      ],
    },
    "4.6": {
      mode: "portal-only",
      title: "Step-by-step MAC Monitor & Purview Audit (519) guide",
      subtitle: "Live health alerts in MAC and forensic audit search in Purview",
      promptLabel: "Optional AI SOC / SIEM playbook prompt",
      steps: [
        {
          title: "Explore the 5 operational health metrics in MAC Monitor",
          surface: "mac",
          path: "MAC > Apps > Monitor",
          bullets: [
            "Inspect **App open success rate** (%), **Time to interactive / TTI** (P75 s), **App session count**, **Data request success rate** (%), and **Data request latency** (P75 s).",
            "Metrics require real runtime activity and keep 28-day retention for 24-hour aggregates.",
          ],
          media: [
            {
              label: "Show screenshots: MAC Monitor, Usage & Per-App P75 Metrics (3)",
              images: [
                { src: "images/sec04-mac-monitor.png", alt: "MAC Apps Monitor showing Triggered Alerts, Alert Rules, and + New Alert" },
                { src: "images/sec04-mac-app-detail-usage.png", alt: "MAC App Detail Panel Usage tab showing Daily Active Users and Sessions" },
                { src: "images/sec04-mac-app-detail-monitor.png", alt: "MAC App Detail Panel Monitor tab showing all 5 live P75 operational metrics" },
              ],
            },
          ],
        },
        {
          title: "Create a 24-hour vs. 1-hour Low-Latency Alert Rule",
          surface: "mac",
          path: "MAC > Apps > Monitor > + New alert",
          bullets: [
            "Select your test app, pick **App open success rate** -> **Is Under** `90`, choose **24 hours** (cap: 50 enabled rules; supports Power Automate V2 trigger; sender `microsoft-noreply@microsoft.com`) or **1 hour Low-Latency** (cap: 10 rules including disabled ones; sender `azure-noreply@microsoft.com`).",
            "Delete temporary lab alert rules afterward (especially 1-hour rules).",
          ],
          media: [
            {
              label: "Show screenshot: MAC Monitor + New alert rule panel",
              images: [{ src: "images/sec04-mac-new-alert-rule.png", alt: "MAC Monitor New Alert Rule panel selecting preview metrics and email recipients" }],
            },
          ],
        },
        {
          title: "Run a forensic search in Microsoft Purview Audit (Record Type 519)",
          surface: "purview",
          path: "Purview > Solutions > Audit > Search",
          bullets: [
            "Requires Purview **Audit Logs** or **View-Only Audit Logs** role. Set **Record types** = **`CopilotManagedRuntime`** (Record Type `519`, Workload `Copilot`).",
            "Paste any of the 3 operation filter strings below into **Activities - operations names**, run **Search**, inspect `resource.app.id` / `quarantine.state` / `telemetry_correlation.id`, and click **Export**.",
          ],
          snippets: [
            {
              label: "Filter 1: Lifecycle & Deployments",
              text: "CreatedCopilotManagedRuntimeApp,StartedCopilotManagedRuntimeAppBuild,UploadedCopilotManagedRuntimeAppBuild,DeployedCopilotManagedRuntimeApp,DeletedCopilotManagedRuntimeApp",
            },
            {
              label: "Filter 2: Access, Sharing & Quarantine (Lab 4.5 Block/Unblock)",
              text: "EditedCopilotManagedRuntimeAppPermission,CreatedCopilotManagedRuntimeAppShareLink,DeletedCopilotManagedRuntimeAppShareLink,AdminSetQuarantineStateCopilotManagedRuntimeApp",
            },
            {
              label: "Filter 3: Usage Investigation",
              text: "LaunchedCopilotManagedRuntimeApp,DownloadedCopilotManagedRuntimeAppContent",
            },
          ],
        },
      ],
    },
  };

  const SURFACES = {
    cowork:  { label: "Cowork",         cls: "sf-cowork",  url: "https://m365.cloud.microsoft/",                hint: "Open Microsoft 365 Copilot Cowork" },
    code:    { label: "Code",           cls: "sf-code",    url: "https://m365.cloud.microsoft/",                hint: "Open Microsoft 365 Copilot Code (Frontier)" },
    studio:  { label: "Copilot Studio", cls: "sf-studio",  url: "https://copilotstudio.microsoft.com/",         hint: "Open Microsoft Copilot Studio" },
    cli:     { label: "CLI",            cls: "sf-cli",     url: "",                                             hint: "Run in GitHub Copilot or Claude Code with global ms CLI" },
    ppac:    { label: "PPAC",           cls: "sf-ppac",    url: "https://admin.powerplatform.microsoft.com/",   hint: "Open Power Platform Admin Center" },
    mac:     { label: "MAC",            cls: "sf-mac",     url: "https://admin.microsoft.com/",                 hint: "Open Microsoft 365 Admin Center" },
    lovable: { label: "Lovable",        cls: "sf-lovable", url: "https://lovable.dev/",                         hint: "Open Lovable workspace" },
    portal:  { label: "CMR Portal (copy URL)", cls: "sf-portal",  url: "", copyUrl: "https://managedapps.cloud.microsoft/", hint: "Copy https://managedapps.cloud.microsoft/ to paste in your lab browser" },
    entra:   { label: "Entra",          cls: "sf-entra",   url: "https://entra.microsoft.com/",                 hint: "Open Microsoft Entra Admin Center" },
    purview: { label: "Purview",        cls: "sf-purview", url: "https://purview.microsoft.com/",               hint: "Open Microsoft Purview Audit" },
    maker:   { label: "Maker Portal",   cls: "sf-maker",   url: "https://make.powerapps.com/",                  hint: "Open Power Apps Maker Portal" },
  };

  const CHAPTER_SURFACES = {
    "0.1":  ["maker", "cowork", "cli"],
    "1.1":  ["cowork", "portal"],
    "1.2":  ["code", "portal"],
    "1.3":  ["studio", "portal"],
    "1.4":  ["portal", "cli"],
    "2.1":  ["entra", "ppac", "lovable"],
    "2.2":  ["lovable"],
    "2.3":  ["lovable", "portal", "mac", "entra"],
    "3.1":  ["cli"],
    "3.2":  ["cli"],
    "3.3":  ["cli", "portal"],
    "3.4":  ["cli", "portal"],
    "3.5":  ["cli"],
    "3.6":  ["cli"],
    "3.7":  ["cli"],
    "3.8":  ["cli"],
    "3.9":  ["cli"],
    "3.10": ["studio", "cowork", "code", "cli"],
    "3.11": ["cli", "mac"],
    "3.12": ["cli"],
    "4.1":  ["mac", "ppac", "entra"],
    "4.2":  ["mac", "ppac", "cli", "entra"],
    "4.3":  ["mac", "ppac"],
    "4.4":  ["mac", "ppac"],
    "4.5":  ["mac", "ppac", "cli"],
    "4.6":  ["mac", "purview"],
    "5.1":  ["studio", "cli", "code"],
    "5.2":  ["cli", "ppac"],
    "5.3":  ["cli", "mac", "ppac"],
    "5.4":  ["mac", "ppac", "entra"],
    "5.5":  ["studio", "entra"],
    "5.6":  ["lovable", "entra", "ppac", "mac"],
    "5.7":  ["mac", "ppac", "cli"],
  };

  const PROMPT_SURFACES = {
    "0.1":  { 0: ["maker"], 1: ["cowork"], 2: ["cli"] },
    "1.1":  { 0: ["cowork"], 1: ["cowork"], 2: ["cowork"], 3: ["cowork"] },
    "1.2":  { 0: ["code"], 1: ["code"], 2: ["code"], 3: ["code", "portal"] },
    "1.3":  { 0: ["studio"], 1: ["studio"], 2: ["studio"] },
    "1.4":  { 0: ["cli"], 1: ["cli"] },
    "3.10": { 0: ["studio", "cowork", "code"], 1: ["cli"] },
    "5.1":  { 0: ["cli"], 1: ["studio"] },
  };

  const SECTION_SUMMARIES = {
    "00-optional-dataverse-setup":
      "Optional starter tables and 30 sample rows for Dataverse labs. Skip if you use in-app sample data.",
    "01-maker-cowork-code-studio":
      "Build and publish internal apps from chat or visual canvas in Cowork, Copilot Code, and Copilot Studio.",
    "02-lovable":
      "Connect Lovable to Microsoft 365, preview with live company data, publish to CMR, and govern access.",
    "03-cli-developer":
      "Build, connect, preview, deploy, and roll back a React + Vite app using the global ms CLI.",
    "04-admin-governance":
      "Audit roles, creation controls, connector policies, CSP, Copilot Credits, app inventory, and Purview logs.",
    "05-findings-and-field-notes":
      "Field-tested cross-surface behaviors, admin 90-day playbooks, data residency rules, and known limits.",
  };

  const SECTION_SHORT_NAMES = {
    "00-optional-dataverse-setup": "Optional Dataverse Setup",
    "01-maker-cowork-code-studio": "Maker Track: Cowork, Code & Studio",
    "02-lovable": "Lovable Partner Track",
    "03-cli-developer": "CLI & SDK Developer Track",
    "04-admin-governance": "Admin & Governance Track",
    "05-findings-and-field-notes": "Field Notes & Best Practices",
  };

  const CHAPTER_NAV_TITLES = {
    "0.1":  "Dataverse starter pack",
    "1.1":  "Copilot Cowork",
    "1.2":  "Copilot Code (Frontier)",
    "1.3":  "Copilot Studio Apps",
    "1.4":  "CMR Portal & handoff",
    "2.1":  "Tenant & workspace setup",
    "2.2":  "Build, connect & preview",
    "2.3":  "Publish, share & revoke",
    "3.1":  "Auth & local scaffold",
    "3.2":  "Dataverse & M365 data",
    "3.3":  "Git preview & rollback",
    "3.4":  "Sharing & cloning apps",
    "3.5":  "Onboard app & cleanup",
    "3.6":  "Fabric BaaS & App State",
    "3.7":  "Work IQ, MCS & Power BI",
    "3.8":  "GitHub & CI/CD Actions",
    "3.9":  "msagent CLI (Preview)",
    "3.10": "Maker-to-Pro-Dev handoff",
    "3.11": "App telemetry & CSP",
    "3.12": "Shared proxy & samples",
    "4.1":  "Day-0 roles & routing",
    "4.2":  "5 creation surfaces",
    "4.3":  "ACP, DLP, CSP & sharing",
    "4.4":  "Licensing & Credits",
    "4.5":  "All apps & quarantine",
    "4.6":  "Monitor, alerts & Purview",
    "5.1":  "Studio, CLI & Code sync",
    "5.2":  "Environments, Git & ALM",
    "5.3":  "Connectors & issues",
    "5.4":  "Admin 90-day playbook",
    "5.5":  "Data residency & EUDB",
    "5.6":  "Lovable enterprise guide",
    "5.7":  "Offboarding & OTLP",
  };

  function isOptionalChapter(ch) {
    return /^Optional\b/i.test(stripMarkdown(ch.title || "")) || /optional/i.test(String(ch.track || ""));
  }

  function cleanChapterHeading(title) {
    return stripMarkdown(title || "")
      .replace(/^Optional\s*(?:\([^)]*\))?\s*:\s*/i, "")
      .trim();
  }

  function getNavChapterTitle(ch) {
    return CHAPTER_NAV_TITLES[ch.id] || cleanChapterHeading(ch.title);
  }

  const CHAPTER_SUMMARIES = {
    "0.1": "Add four linked Contoso Dataverse tables and 30 sample rows to a non-Production environment via browser upload, Cowork, or CLI.",
    "1.1": "Create a Daily Field Standup app from plain chat using Copilot Cowork's App skill, refine it in quick turns, then publish and share.",
    "1.2": "Build an Equipment Readiness Kanban board in Copilot Code (Frontier), test Preview, Code view, and Select on canvas, then publish to CMR.",
    "1.3": "Create a Service Triage Desk app in Copilot Studio, refine with canvas annotations, and choose sample data or connect Dataverse or SharePoint.",
    "1.4": "Find all published maker apps together at managedapps.cloud.microsoft, then inspect or clone one locally with the ms CLI.",
    "2.1": "Verify the one-time admin setup for Lovable: Entra app consent, two Power Platform environment toggles, network allowlists, and workspace setup.",
    "2.2": "Create a CMR-targeted internal app in Lovable, connect SharePoint or Dataverse data, and test the live embedded preview under Entra sign-in.",
    "2.3": "Publish your Lovable app to CMR, share it through managedapps.cloud.microsoft, verify M365 Admin Center inventory, and review revocation steps.",
    "3.1": "Verify Node, Git, and ms CLI, scaffold Technician Shift Workbench in your Personal Developer Environment, and preview it in the Local App Player.",
    "3.2": "Check live connector policies, add your Entra profile via Office 365 Users, and bind live Dataverse tables across environments.",
    "3.3": "Set a custom app icon, push a feature branch for a cloud Preview URL without touching live, deploy V1 and V2, then roll back by commit SHA.",
    "3.4": "Compare named Play vs. Edit sharing, create and revoke an org-wide share link, and clone an existing CMR app into a fresh workspace.",
    "3.5": "Register an existing React + Vite web app onto CMR with /init-app without overwriting its code, walk through diagnostics, and clean up safely.",
    "3.6": "Add an app-owned database without provisioning Azure SQL using Fabric Backend-as-a-Service (preview) or built-in App State (experimental).",
    "3.7": "Extend Technician Shift Workbench with Work IQ search, a Copilot Studio agent, Power BI policy checks, or extra M365 connectors.",
    "3.8": "Verify local app packaging with ms app pack and review GitHub Enterprise Cloud platform builds and Bring-Your-Own-Build CI/CD pipelines.",
    "3.9": "Try the msagent CLI (preview) to author Copilot Studio agents in Git with YAML diffs, automated evaluations, and dev/test/prod deploys.",
    "3.10": "Create a quick app in Copilot Studio, Cowork, or Copilot Code, then clone it with ms app clone, edit on a branch, preview, and redeploy.",
    "3.11": "Wire CMR SDK telemetry to Application Insights or the console, diagnose a default Content Security Policy block, and inspect CLI telemetry.",
    "3.12": "Configure a least-privilege shared connection proxy with allowedActions, or onboard an official Microsoft sample app onto CMR.",
    "4.1": "Run a read-only audit of CMR admin roles, Day-0 default governance in M365 Admin Center, and environment routing in Power Platform Admin Center.",
    "4.2": "Map and verify the exact admin control for each of the five CMR creation surfaces: Cowork, Copilot Code, Copilot Studio, ms CLI, and Lovable.",
    "4.3": "Review the five runtime security rules for CMR apps: connectors and MCP servers (ACP vs. DLP), 15-directive CSP, sharing, groups, and Fabric BaaS.",
    "4.4": "Separate build billing from run billing and plan baseline plus cohort Copilot Credits spending policies so users never hit an unlicensed banner.",
    "4.5": "Explore the centralized All apps inventory, practice a reversible Block and Unblock drill on a test app, and review ms admin owner handover.",
    "4.6": "Inspect M365 Admin Center health metrics and low-latency alerts, then search Microsoft Purview Audit (Record Type 519) for CMR events.",
    "5.1": "Test how Copilot Studio, ms CLI, and Copilot Code share the same app and confirm Studio-created apps stay editable after CLI commits.",
    "5.2": "Run read-only checks on six real-world environment, Git, and ALM behaviors including CLI targeting, GCM caching, and short-SHA rollbacks.",
    "5.3": "Run read-only checks on connector policy differences like Power BI DAX actions, Fabric and GitHub limits, and open CMR GitHub issues.",
    "5.4": "A distilled enterprise rollout playbook covering Day-0 defaults, a 2-hour Day-1 checklist, a 30/60/90-day adoption plan, and an admin RACI.",
    "5.5": "Learn how Copilot Studio determines app-building data residency from Entra profiles and how to stay aligned with the EU Data Boundary.",
    "5.6": "Review the Lovable-to-Microsoft service boundary, delegated Entra permissions, environment placement, and the 6-step revocation runbook.",
    "5.7": "Plan for departed app owners and inactive personal environments, follow the 5-step handover runbook, and export Monitor metrics via OTLP.",
  };

  const manifest = window.LABS_MANIFEST;
  const chapterView = document.getElementById("chapterView");
  if (!manifest || !Array.isArray(manifest.sections)) {
    if (chapterView) {
      chapterView.innerHTML =
        '<div class="prose"><h1>Lab manifest not loaded</h1><p>Run <code>.\\scripts\\Build-DocsManifest.ps1</code> to build <code>docs/labs-data.js</code>.</p></div>';
    }
    return;
  }

  const allChapters = [];
  manifest.sections.forEach((sec) => {
    (sec.chapters || []).forEach((ch) => {
      allChapters.push({ ...ch, sectionTitle: sec.title, sectionSlug: sec.slug });
    });
  });

  const orderedIds = allChapters.map((c) => c.id);
  const validIdSet = new Set(orderedIds);

  const defaultState = {
    envAlias: "my-lab-env",
    solutionName: "ContosoEquipmentHub",
    publisherPrefix: "dny",
    completed: [],
    checkedVerify: {},
    activeId: manifest.welcome ? "welcome" : allChapters[0] ? allChapters[0].id : "1.1",
    search: "",
    viewAllSteps: false,
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        checkedVerify:
          parsed.checkedVerify && typeof parsed.checkedVerify === "object"
            ? parsed.checkedVerify
            : {},
      };
    } catch {
      return { ...defaultState };
    }
  }

  function parseDoneParam(raw) {
    const out = [];
    String(raw || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((token) => {
        if (token.includes("-")) {
          const parts = token.split("-").map((s) => s.trim());
          if (parts.length === 2) {
            const sIdx = orderedIds.indexOf(parts[0]);
            const eIdx = orderedIds.indexOf(parts[1]);
            if (sIdx !== -1 && eIdx !== -1 && sIdx <= eIdx) {
              for (let k = sIdx; k <= eIdx; k++) out.push(orderedIds[k]);
            }
          }
        } else if (validIdSet.has(token)) {
          out.push(token);
        }
      });
    return out;
  }

  function compactDoneIds(ids) {
    const set = new Set(ids);
    const idxs = [];
    orderedIds.forEach((id, i) => {
      if (set.has(id)) idxs.push(i);
    });
    if (!idxs.length) return "";
    const ranges = [];
    let start = idxs[0];
    let prev = idxs[0];
    for (let i = 1; i < idxs.length; i++) {
      if (idxs[i] === prev + 1) {
        prev = idxs[i];
      } else {
        ranges.push(
          prev - start >= 2
            ? `${orderedIds[start]}-${orderedIds[prev]}`
            : idxs
                .slice(idxs.indexOf(start), idxs.indexOf(prev) + 1)
                .map((x) => orderedIds[x])
                .join(",")
        );
        start = prev = idxs[i];
      }
    }
    ranges.push(
      prev - start >= 2
        ? `${orderedIds[start]}-${orderedIds[prev]}`
        : idxs
            .slice(idxs.indexOf(start), idxs.indexOf(prev) + 1)
            .map((x) => orderedIds[x])
            .join(",")
    );
    return ranges.join(",");
  }

  let state = loadState();

  try {
    const params = new URLSearchParams(window.location.search || "");
    if (params.get("reset") === "1") {
      state = { ...defaultState };
      try {
        const cleanUrl = new URL(window.location.href);
        ["reset", "done", "lab", "section", "guide", "view", "env", "sol", "prefix"].forEach((k) =>
          cleanUrl.searchParams.delete(k)
        );
        window.history.replaceState({}, "", cleanUrl.toString());
      } catch {
        // Ignore history restrictions
      }
    } else {
      const pView = params.get("view");
      const pSection = params.get("section");
      const pGuide = params.get("guide");
      const pLab = params.get("lab");
      if (pView === "welcome" && manifest.welcome) {
        state.activeId = "welcome";
      } else if (
        pGuide &&
        manifest.sections.some((s) => s.slug === pGuide.trim() && s.knowledge)
      ) {
        state.activeId = `guide:${pGuide.trim()}`;
      } else if (pSection && manifest.sections.some((s) => s.slug === pSection.trim())) {
        state.activeId = `sec:${pSection.trim()}`;
      } else if (pLab && allChapters.some((c) => c.id === pLab.trim())) {
        state.activeId = pLab.trim();
      }
      const pEnv = params.get("env");
      if (pEnv) state.envAlias = pEnv.trim();
      const pSol = params.get("sol");
      if (pSol) state.solutionName = pSol.trim();
      const pPfx = params.get("prefix");
      if (pPfx) state.publisherPrefix = pPfx.trim();
      const pDone = params.get("done");
      if (pDone !== null) {
        const merged = new Set(Array.isArray(state.completed) ? state.completed : []);
        parseDoneParam(pDone).forEach((id) => merged.add(id));
        state.completed = Array.from(merged);
      }
    }
  } catch {
    // Ignore malformed query strings
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota restrictions
    }
  }
  saveState();

  const openSections = new Set();
  const workbenchState = new Map();

  function getActiveSectionSlug() {
    if (typeof state.activeId === "string" && state.activeId.startsWith("sec:")) {
      return state.activeId.slice(4);
    }
    if (typeof state.activeId === "string" && state.activeId.startsWith("guide:")) {
      return state.activeId.slice(6);
    }
    const ch = allChapters.find((c) => c.id === state.activeId);
    return ch ? ch.sectionSlug : null;
  }

  const initialSec = getActiveSectionSlug();
  if (initialSec) {
    openSections.add(initialSec);
  } else {
    const maker = manifest.sections.find((s) => s.slug.startsWith("01-"));
    if (maker) openSections.add(maker.slug);
  }

  // DOM references
  const envInput = document.getElementById("envAlias");
  const solInput = document.getElementById("solutionName");
  const prefixInput = document.getElementById("publisherPrefix");
  const searchInput = document.getElementById("searchInput");
  const mobileSearchInput = document.getElementById("mobileSearchInput");
  const sidebarEl = document.getElementById("sidebar");
  const drawerToggle = document.getElementById("drawerToggle");
  const drawerClose = document.getElementById("drawerClose");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const brandHomeBtn = document.getElementById("brandHomeBtn");
  const navTree = document.getElementById("navTree");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");
  const toastEl = document.getElementById("toast");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const settingsToggle = document.getElementById("settingsToggle");
  const settingsPopover = document.getElementById("settingsPopover");
  const settingsDot = document.getElementById("settingsDot");
  const settingsDoneBtn = document.getElementById("settingsDoneBtn");
  const topbarResetBtn = document.getElementById("topbarResetBtn");
  const resetModal = document.getElementById("resetModal");
  const resetCancelBtn = document.getElementById("resetCancelBtn");
  const resetCopyAgentBtn = document.getElementById("resetCopyAgentBtn");
  const lightboxEl = document.getElementById("lightbox");
  const lightboxMedia = document.getElementById("lightboxMedia");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  // Utilities
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripMarkdown(str) {
    return String(str || "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .trim();
  }

  function cleanSectionTitle(title, slug) {
    if (slug && SECTION_SHORT_NAMES[slug]) return SECTION_SHORT_NAMES[slug];
    return String(title || "")
      .replace(/^Section\s+\d+\s*[·\-–—:]\s*/i, "")
      .replace(/\s*\([^)]*Track\)\s*$/i, "")
      .trim();
  }

  function shortSidebarSectionTitle(sec) {
    const num = Number(String(sec.slug || "").slice(0, 2));
    const names = {
      0: "0. Dataverse setup",
      1: "1. Maker track",
      2: "2. Lovable",
      3: "3. CLI developer",
      4: "4. Admin & governance",
      5: "5. Field notes",
    };
    return names[num] || cleanSectionTitle(sec.title, sec.slug);
  }

  function getSimpleSummary(ch) {
    if (CHAPTER_SUMMARIES[ch.id]) return CHAPTER_SUMMARIES[ch.id];
    const raw = stripMarkdown(ch.goal || ch.intro || "");
    const first = raw.split(/(?<=[.!])\s+/)[0] || raw;
    return first.length > 180 ? `${first.slice(0, 177).trim()}...` : first;
  }

  function getSectionSummary(sec) {
    if (SECTION_SUMMARIES[sec.slug]) return SECTION_SUMMARIES[sec.slug];
    const raw = stripMarkdown(sec.summary || "");
    const first = raw.split(/(?<=[.!])\s+/)[0] || raw;
    return first.length > 130 ? `${first.slice(0, 127).trim()}...` : first;
  }

  function interpolate(text) {
    const env = (state.envAlias || "").trim() || "my-lab-env";
    const sol = (state.solutionName || "").trim() || "ContosoEquipmentHub";
    const pfx = (state.publisherPrefix || "").trim() || "dny";
    return String(text || "")
      .replace(/<YOUR_ENV_ALIAS>/g, env)
      .replace(/<YOUR_SOLUTION_NAME>/g, sol)
      .replace(/<YOUR_PREFIX>/g, pfx);
  }

  function hasPlaceholders(text) {
    return /<YOUR_(?:ENV_ALIAS|SOLUTION_NAME|PREFIX)>/.test(String(text || ""));
  }

  function resolveRelativeLabTarget(href) {
    const raw = String(href || "").trim();
    const labQ = /^\?lab=([^&#]+)/i.exec(raw);
    if (labQ) return decodeURIComponent(labQ[1]);
    const clean = raw.split("#")[0].replace(/^\.\//, "");
    if (!clean || /^https?:\/\//i.test(clean) || /^mailto:/i.test(clean)) return null;
    if (/WELCOME\.md$/i.test(clean)) return "welcome";
    const norm = clean.replace(/^(\.\.\/)+/, "");
    const foundCh = allChapters.find((c) => {
      const cf = String(c.file || "");
      return cf === norm || cf.endsWith(`/${norm}`) || cf.endsWith(norm);
    });
    if (foundCh) return foundCh.id;
    const foundSec = manifest.sections.find((s) => {
      const rf = String(s.readmeFile || "");
      return rf === norm || rf.endsWith(`/${norm}`);
    });
    if (foundSec) return `sec:${foundSec.slug}`;
    const foundGuide = manifest.sections.find((s) => {
      const kf = s.knowledge && String(s.knowledge.file || "");
      return kf && (kf === norm || kf.endsWith(`/${norm}`));
    });
    if (foundGuide) return `guide:${foundGuide.slug}`;
    return null;
  }

  const MANAGED_APPS_URL = "https://managedapps.cloud.microsoft/";

  function renderCopyUrlPill(url, labelText) {
    const cleanUrl = String(url || MANAGED_APPS_URL);
    const display = labelText || cleanUrl;
    return `<button type="button" class="copy-url-pill" data-copy-url="${escapeHtml(cleanUrl)}" title="Click to copy ${escapeHtml(cleanUrl)}">${COPY_SVG}<span>${escapeHtml(display)}</span></button>`;
  }

  function formatInline(str) {
    const tokens = [];
    const stash = (html) => {
      const idx = tokens.length;
      tokens.push(html);
      return `\u0000${idx}\u0000`;
    };

    let s = String(str || "");
    // Markdown links pointing to managedapps.cloud.microsoft -> copyable URL pill
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/managedapps\.cloud\.microsoft\/?)\)/gi, () =>
      stash(renderCopyUrlPill(MANAGED_APPS_URL, MANAGED_APPS_URL))
    );
    // Inline code containing managedapps.cloud.microsoft -> copyable URL pill
    s = s.replace(/`((?:https?:\/\/)?managedapps\.cloud\.microsoft\/?)`/gi, () =>
      stash(renderCopyUrlPill(MANAGED_APPS_URL, MANAGED_APPS_URL))
    );
    s = s.replace(/`([^`]+)`/g, (_, code) => stash(`<code>${escapeHtml(code)}</code>`));
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
      const internal = resolveRelativeLabTarget(href);
      const renderedLabel = formatInline(label);
      if (internal) {
        return stash(
          `<a href="?lab=${encodeURIComponent(internal)}" data-jump-lab="${escapeHtml(internal)}">${renderedLabel}</a>`
        );
      }
      if (/^https?:\/\//i.test(href)) {
        return stash(
          `<a href="${escapeHtml(href)}" target="_blank" rel="noopener">${renderedLabel}</a>`
        );
      }
      return stash(renderedLabel);
    });

    s = escapeHtml(s);
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    s = s.replace(/\u0000(\d+)\u0000/g, (_, idx) => tokens[Number(idx)] || "");
    return s;
  }

  function renderMarkdownBlock(md) {
    const raw = String(md || "").trim();
    if (!raw) return "";

    const lines = raw.split("\n");
    const blocks = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) {
        i++;
        continue;
      }

      if (/^<details\b/i.test(line.trim())) {
        let summary = "More details";
        const bodyLines = [];
        i++;
        while (i < lines.length && !/^<\/details>/i.test(lines[i].trim())) {
          const sm = lines[i].match(/<summary>(.*?)<\/summary>/i);
          if (sm) summary = sm[1].trim();
          else bodyLines.push(lines[i]);
          i++;
        }
        i++;
        blocks.push({ type: "details", summary, body: bodyLines.join("\n").trim() });
        continue;
      }

      if (/^```/.test(line.trim())) {
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```/.test(lines[i].trim())) {
          codeLines.push(lines[i]);
          i++;
        }
        i++;
        blocks.push({ type: "code", text: codeLines.join("\n") });
        continue;
      }

      if (/^###+\s+/.test(line.trim())) {
        blocks.push({ type: "subhead", text: line.trim().replace(/^###+\s+/, "") });
        i++;
        continue;
      }

      if (/^>\s?/.test(line.trim())) {
        const qLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
          qLines.push(lines[i].trim().replace(/^>\s?/, ""));
          i++;
        }
        blocks.push({ type: "quote", lines: qLines });
        continue;
      }

      if (
        line.trim().startsWith("|") &&
        i + 1 < lines.length &&
        /^\|[\s:-]+\|/.test(lines[i + 1].trim())
      ) {
        const parseRow = (row) =>
          row
            .trim()
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((cell) => cell.trim());
        const headers = parseRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          rows.push(parseRow(lines[i]));
          i++;
        }
        blocks.push({ type: "table", headers, rows });
        continue;
      }

      if (/^\s*[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && (/^\s*[-*]\s+/.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) {
          if (/^\s*[-*]\s+/.test(lines[i])) {
            items.push(lines[i].replace(/^\s*[-*]\s+/, "").trim());
          } else if (items.length) {
            items[items.length - 1] += " " + lines[i].trim();
          }
          i++;
        }
        blocks.push({ type: "ul", items });
        continue;
      }

      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && (/^\s*\d+\.\s+/.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) {
          if (/^\s*\d+\.\s+/.test(lines[i])) {
            items.push(lines[i].replace(/^\s*\d+\.\s+/, "").trim());
          } else if (items.length) {
            items[items.length - 1] += " " + lines[i].trim();
          }
          i++;
        }
        blocks.push({ type: "ol", items });
        continue;
      }

      const pLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(```|###+\s+|>\s?|<details\b|\s*[-*]\s+|\s*\d+\.\s+)/i.test(lines[i]) &&
        !(
          lines[i].trim().startsWith("|") &&
          i + 1 < lines.length &&
          /^\|[\s:-]+\|/.test(lines[i + 1].trim())
        )
      ) {
        pLines.push(lines[i].trim());
        i++;
      }
      if (pLines.length) blocks.push({ type: "p", text: pLines.join(" ") });
    }

    return blocks
      .map((b) => {
        if (b.type === "p") return `<p>${formatInline(b.text)}</p>`;
        if (b.type === "subhead") return `<h4 class="md-subhead">${formatInline(b.text)}</h4>`;
        if (b.type === "code") return `<pre class="md-code"><code>${escapeHtml(b.text)}</code></pre>`;
        if (b.type === "ul") {
          return `<ul>${b.items.map((item) => `<li>${formatInline(item)}</li>`).join("")}</ul>`;
        }
        if (b.type === "ol") {
          return `<ol>${b.items.map((item) => `<li>${formatInline(item)}</li>`).join("")}</ol>`;
        }
        if (b.type === "details") {
          return `
            <details class="md-details">
              <summary>${formatInline(b.summary)}</summary>
              <div class="md-details-body">${renderMarkdownBlock(b.body)}</div>
            </details>`;
        }
        if (b.type === "quote") {
          const first = b.lines[0] || "";
          const alertMatch = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i.exec(first);
          if (alertMatch) {
            const kind = alertMatch[1].toLowerCase();
            const heading = alertMatch[2].trim() || alertMatch[1];
            const rest = b.lines.slice(1).join("\n").trim();
            return `
              <div class="md-callout ${escapeHtml(kind)}">
                <div class="md-callout-title">${formatInline(heading)}</div>
                ${rest ? `<div class="md-callout-body">${renderMarkdownBlock(rest)}</div>` : ""}
              </div>`;
          }
          return `<blockquote class="md-quote">${renderMarkdownBlock(b.lines.join("\n"))}</blockquote>`;
        }
        if (b.type === "table") {
          return `
            <div class="table-wrap">
              <table>
                <thead><tr>${b.headers.map((h) => `<th>${formatInline(h)}</th>`).join("")}</tr></thead>
                <tbody>${b.rows
                  .map((r) => `<tr>${r.map((c) => `<td>${formatInline(c)}</td>`).join("")}</tr>`)
                  .join("")}</tbody>
              </table>
            </div>`;
        }
        return "";
      })
      .join("");
  }

  // Toast & clipboard
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  const copyResetTimers = new WeakMap();

  async function copyText(text, label, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(label || "Copied to clipboard");
    if (btn) {
      if (!btn.dataset.origHtml) {
        btn.dataset.origHtml = btn.innerHTML;
      }
      if (copyResetTimers.has(btn)) {
        clearTimeout(copyResetTimers.get(btn));
      }
      btn.classList.add("is-copied");
      const isUrlBtn = btn.hasAttribute("data-copy-url");
      btn.innerHTML = isUrlBtn
        ? `${CHECK_SVG}<span>Copied · ${escapeHtml(text)}</span>`
        : `${CHECK_SVG}<span>Copied</span>`;
      const tid = setTimeout(() => {
        btn.classList.remove("is-copied");
        if (btn.dataset.origHtml) {
          btn.innerHTML = btn.dataset.origHtml;
          delete btn.dataset.origHtml;
        }
        copyResetTimers.delete(btn);
      }, 1600);
      copyResetTimers.set(btn, tid);
    }
  }

  function renderSurfaceButton(key, opts) {
    const sf = SURFACES[key];
    if (!sf) return "";
    const compact = Boolean(opts && opts.compact);
    const jumpLab = opts && opts.jumpLab;
    const shortLabel = sf.copyUrl ? "CMR Portal" : sf.label;
    if (jumpLab) {
      return `<button type="button" class="surface-btn ${sf.cls}" data-jump-lab="${escapeHtml(jumpLab)}" title="${escapeHtml(opts.title || sf.hint)}"><span class="surface-dot" aria-hidden="true"></span><span>${escapeHtml(shortLabel)}</span></button>`;
    }
    if (compact) {
      return `<span class="surface-btn compact ${sf.cls}" title="${escapeHtml(sf.hint)}"><span class="surface-dot" aria-hidden="true"></span><span>${escapeHtml(shortLabel)}</span></span>`;
    }
    if (sf.copyUrl) {
      return `<button type="button" class="surface-btn ${sf.cls}" data-copy-url="${escapeHtml(sf.copyUrl)}" title="${escapeHtml(sf.hint)}" aria-label="Copy ${escapeHtml(sf.copyUrl)}"><span class="surface-dot" aria-hidden="true"></span><span>${escapeHtml(shortLabel)}</span>${COPY_SVG.replace("<svg ", '<svg class="surface-copy" ')}</button>`;
    }
    if (sf.url) {
      return `<a class="surface-btn ${sf.cls}" href="${escapeHtml(sf.url)}" target="_blank" rel="noopener" title="${escapeHtml(sf.hint)}" aria-label="${escapeHtml(sf.hint)} (opens in new tab)"><span class="surface-dot" aria-hidden="true"></span><span>${escapeHtml(sf.label)}</span>${EXT_SVG}</a>`;
    }
    return `<button type="button" class="surface-btn ${sf.cls}" data-cli-hint="1" title="${escapeHtml(sf.hint)}"><span class="surface-dot" aria-hidden="true"></span><span>${escapeHtml(sf.label)}</span></button>`;
  }

  function renderSurfaceBar(keys, labelText) {
    if (!Array.isArray(keys) || !keys.length) return "";
    return `
      <div class="surface-bar" aria-label="Tools and surfaces used">
        <span class="surface-bar-label">${escapeHtml(labelText || "Used here:")}</span>
        ${keys.map((k) => renderSurfaceButton(k)).join("")}
      </div>`;
  }

  function bindSurfaceButtons() {
    chapterView.querySelectorAll("[data-cli-hint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText("ms auth status", 'Copied "ms auth status" (run in your AI agent or terminal)');
      });
    });
  }

  // Theme & Settings Popover & Modals
  function applyTheme(theme, suppressTransitions) {
    if (suppressTransitions) {
      document.documentElement.classList.add("theme-switching");
    }
    document.documentElement.setAttribute("data-theme", theme);
    if (themeIcon) themeIcon.innerHTML = theme === "dark" ? SUN_SVG : MOON_SVG;
    if (suppressTransitions) {
      void document.documentElement.offsetHeight;
      requestAnimationFrame(() => {
        document.documentElement.classList.remove("theme-switching");
      });
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }

  const initTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  applyTheme(initTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(cur === "dark" ? "light" : "dark", true);
    });
  }

  function updateSettingsIndicator() {
    if (!settingsDot) return;
    const isCustom =
      (state.envAlias || "my-lab-env") !== "my-lab-env" ||
      (state.solutionName || "ContosoEquipmentHub") !== "ContosoEquipmentHub" ||
      (state.publisherPrefix || "dny") !== "dny";
    settingsDot.hidden = !isCustom;
  }

  function setSettingsOpen(open, focusEnv) {
    if (!settingsPopover || !settingsToggle) return;
    settingsPopover.hidden = !open;
    settingsToggle.setAttribute("aria-expanded", String(open));
    if (open && focusEnv && envInput) envInput.focus();
  }

  if (settingsToggle) {
    settingsToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setSettingsOpen(settingsPopover.hidden, false);
    });
  }
  if (settingsDoneBtn) {
    settingsDoneBtn.addEventListener("click", () => setSettingsOpen(false));
  }
  document.addEventListener("click", (e) => {
    if (
      settingsPopover &&
      !settingsPopover.hidden &&
      !settingsPopover.contains(e.target) &&
      e.target !== settingsToggle &&
      !settingsToggle.contains(e.target)
    ) {
      setSettingsOpen(false);
    }
  });

  function setDrawerOpen(open) {
    if (!sidebarEl) return;
    sidebarEl.classList.toggle("open", open);
    if (drawerBackdrop) {
      drawerBackdrop.classList.toggle("open", open);
      drawerBackdrop.setAttribute("aria-hidden", String(!open));
    }
    if (drawerToggle) drawerToggle.setAttribute("aria-expanded", String(open));
  }

  if (drawerToggle) drawerToggle.addEventListener("click", () => setDrawerOpen(true));
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawerOpen(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));

  function openResetModal() {
    setSettingsOpen(false);
    if (!resetModal) return;
    resetModal.classList.add("open");
    resetModal.setAttribute("aria-hidden", "false");
  }

  function closeResetModal() {
    if (!resetModal) return;
    resetModal.classList.remove("open");
    resetModal.setAttribute("aria-hidden", "true");
  }

  if (topbarResetBtn) topbarResetBtn.addEventListener("click", openResetModal);
  if (resetCancelBtn) resetCancelBtn.addEventListener("click", closeResetModal);
  if (resetModal) {
    resetModal.addEventListener("click", (e) => {
      if (e.target === resetModal) closeResetModal();
    });
  }
  if (resetCopyAgentBtn) {
    resetCopyAgentBtn.addEventListener("click", () => {
      copyText("Reset lab", 'Copied "Reset lab" for your AI agent', resetCopyAgentBtn);
    });
  }

  function openLightbox(src, caption) {
    if (!lightboxEl || !lightboxMedia) return;
    lightboxMedia.innerHTML = "";
    const img = document.createElement("img");
    img.src = src;
    img.alt = caption || "Lab screenshot";
    lightboxMedia.appendChild(img);
    if (lightboxCaption) lightboxCaption.textContent = caption || "";
    lightboxEl.classList.add("open");
    lightboxEl.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightboxEl || !lightboxMedia) return;
    lightboxEl.classList.remove("open");
    lightboxEl.setAttribute("aria-hidden", "true");
    lightboxMedia.innerHTML = "";
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxEl) {
    lightboxEl.addEventListener("click", (e) => {
      if (e.target === lightboxEl) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeResetModal();
      setSettingsOpen(false);
      setDrawerOpen(false);
    }
    if (
      (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) &&
      document.activeElement &&
      !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)
    ) {
      const targetSearch = window.innerWidth > 960 ? searchInput : mobileSearchInput;
      if (targetSearch) {
        e.preventDefault();
        if (window.innerWidth <= 960) setDrawerOpen(true);
        targetSearch.focus();
      }
    }
  });

  if (envInput) {
    envInput.value = state.envAlias || "";
    envInput.addEventListener("input", () => {
      state.envAlias = envInput.value;
      saveState();
      updateSettingsIndicator();
      renderChapter();
    });
  }
  if (solInput) {
    solInput.value = state.solutionName || "";
    solInput.addEventListener("input", () => {
      state.solutionName = solInput.value;
      saveState();
      updateSettingsIndicator();
      renderChapter();
    });
  }
  if (prefixInput) {
    prefixInput.value = state.publisherPrefix || "";
    prefixInput.addEventListener("input", () => {
      state.publisherPrefix = prefixInput.value;
      saveState();
      updateSettingsIndicator();
      renderChapter();
    });
  }
  updateSettingsIndicator();

  function syncSearch(val) {
    state.search = val;
    if (searchInput && searchInput.value !== val) searchInput.value = val;
    if (mobileSearchInput && mobileSearchInput.value !== val) mobileSearchInput.value = val;
    renderNav();
  }

  if (searchInput) {
    searchInput.value = state.search || "";
    searchInput.addEventListener("input", () => syncSearch(searchInput.value));
  }
  if (mobileSearchInput) {
    mobileSearchInput.value = state.search || "";
    mobileSearchInput.addEventListener("input", () => syncSearch(mobileSearchInput.value));
  }

  if (brandHomeBtn) {
    brandHomeBtn.addEventListener("click", () => navigateTo("welcome"));
  }

  // Progress & Navigation
  function updateProgress() {
    const total = allChapters.length;
    const doneCount = allChapters.filter((c) => state.completed.includes(c.id)).length;
    if (progressText) progressText.textContent = `${doneCount} / ${total}`;
    if (progressFill) {
      const ratio = total ? doneCount / total : 0;
      progressFill.style.transform = `scaleX(${ratio})`;
    }
  }

  function toggleComplete(id, forceVal) {
    const idx = state.completed.indexOf(id);
    const shouldAdd = typeof forceVal === "boolean" ? forceVal : idx === -1;
    if (shouldAdd && idx === -1) state.completed.push(id);
    if (!shouldAdd && idx !== -1) state.completed.splice(idx, 1);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("done")) {
        const compact = compactDoneIds(state.completed);
        if (compact) url.searchParams.set("done", compact);
        else url.searchParams.delete("done");
        window.history.replaceState({}, "", url.toString());
      }
    } catch {
      // Ignore history restrictions
    }
    saveState();
    updateProgress();
    renderNav();
  }

  function navigateTo(targetId) {
    state.activeId = targetId;
    saveState();
    const activeSec = getActiveSectionSlug();
    if (activeSec) openSections.add(activeSec);
    setDrawerOpen(false);
    renderNav();
    renderChapter();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindGalleryEvents() {
    chapterView.querySelectorAll(".gallery-card").forEach((card) => {
      const open = () => {
        openLightbox(card.getAttribute("data-gallery-src"), card.getAttribute("data-gallery-alt"));
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function bindJumpLinks() {
    chapterView.querySelectorAll("[data-jump-lab]").forEach((link) => {
      if (link.dataset.boundJump) return;
      link.dataset.boundJump = "1";
      link.addEventListener("click", (e) => {
        const target = link.getAttribute("data-jump-lab");
        if (target) {
          e.preventDefault();
          navigateTo(target);
        }
      });
    });

    chapterView.querySelectorAll("[data-copy-url]").forEach((btn) => {
      if (btn.dataset.boundCopyUrl) return;
      btn.dataset.boundCopyUrl = "1";
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const url = btn.getAttribute("data-copy-url") || MANAGED_APPS_URL;
        copyText(url, `Copied ${url}`, btn);
      });
    });
  }

  function renderGalleryGrid(images) {
    if (!Array.isArray(images) || !images.length) return "";
    return `
      <div class="gallery-grid">
        ${images
          .map(
            (img, i) => `
          <figure class="gallery-card" data-gallery-src="${escapeHtml(img.src)}" data-gallery-alt="${escapeHtml(img.alt)}" tabindex="0" role="button" aria-label="Zoom screenshot ${i + 1}: ${escapeHtml(img.alt)}">
            <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" loading="lazy" />
            ${img.alt ? `<figcaption>${escapeHtml(img.alt)}</figcaption>` : ""}
          </figure>`
          )
          .join("")}
      </div>`;
  }

  function dedupeImages(...lists) {
    const seen = new Set();
    const out = [];
    lists.forEach((arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((img) => {
        if (!img || !img.src || seen.has(img.src)) return;
        seen.add(img.src);
        out.push(img);
      });
    });
    return out;
  }

  // Sidebar Navigation
  function renderNav() {
    const q = (state.search || "").toLowerCase().trim();
    navTree.innerHTML = "";
    let anyRendered = false;

    if (manifest.welcome && (!q || "welcome overview intro tracks getting started".includes(q))) {
      anyRendered = true;
      const homeBtn = document.createElement("button");
      homeBtn.type = "button";
      homeBtn.className = `nav-home${state.activeId === "welcome" ? " active" : ""}`;
      if (state.activeId === "welcome") homeBtn.setAttribute("aria-current", "page");
      homeBtn.innerHTML = `${HOME_SVG}<span>Overview</span>`;
      homeBtn.addEventListener("click", () => navigateTo("welcome"));
      navTree.appendChild(homeBtn);
    }

    manifest.sections.forEach((sec) => {
      const chapters = sec.chapters || [];
      const matching = chapters.filter((ch) => {
        if (!q) return true;
        return (
          ch.id.toLowerCase().includes(q) ||
          ch.title.toLowerCase().includes(q) ||
          getSimpleSummary(ch).toLowerCase().includes(q) ||
          (ch.skills || "").toLowerCase().includes(q) ||
          sec.title.toLowerCase().includes(q)
        );
      });
      if (!matching.length) return;
      anyRendered = true;

      const doneInSec = chapters.filter((c) => state.completed.includes(c.id)).length;
      const isOpen = Boolean(q) || openSections.has(sec.slug);

      const group = document.createElement("div");
      group.className = `nav-group${isOpen ? " open" : ""}`;

      const headBtn = document.createElement("button");
      headBtn.type = "button";
      headBtn.className = "nav-group-btn";
      headBtn.setAttribute("aria-expanded", String(isOpen));
      headBtn.innerHTML = `
        ${NAV_CHEVRON_SVG}
        <span class="nav-group-title">${escapeHtml(shortSidebarSectionTitle(sec))}</span>
        <span class="nav-group-count">${doneInSec}/${chapters.length}</span>`;
      headBtn.addEventListener("click", () => {
        if (openSections.has(sec.slug)) openSections.delete(sec.slug);
        else openSections.add(sec.slug);
        renderNav();
      });
      group.appendChild(headBtn);

      const itemsWrap = document.createElement("div");
      itemsWrap.className = "nav-group-items";

      if (!q) {
        const metaRow = document.createElement("div");
        metaRow.className = "nav-meta-links";

        const secKey = `sec:${sec.slug}`;
        const ovBtn = document.createElement("button");
        ovBtn.type = "button";
        ovBtn.className = `nav-meta-link${state.activeId === secKey ? " active" : ""}`;
        ovBtn.textContent = "Overview";
        ovBtn.addEventListener("click", () => navigateTo(secKey));
        metaRow.appendChild(ovBtn);

        if (sec.knowledge) {
          const guideKey = `guide:${sec.slug}`;
          const gdBtn = document.createElement("button");
          gdBtn.type = "button";
          gdBtn.className = `nav-meta-link${state.activeId === guideKey ? " active" : ""}`;
          gdBtn.textContent = "Knowledge";
          gdBtn.addEventListener("click", () => navigateTo(guideKey));
          metaRow.appendChild(gdBtn);
        }
        itemsWrap.appendChild(metaRow);
      }

      let insertedOptionalHeading = false;
      let insertedGuideHeading = false;

      matching.forEach((ch) => {
        const isOpt = !sec.slug.startsWith("00-") && isOptionalChapter(ch);
        if (!q && isOpt && !insertedOptionalHeading) {
          insertedOptionalHeading = true;
          const sub = document.createElement("div");
          sub.className = "nav-sublabel";
          sub.textContent = sec.slug.startsWith("03-") ? "Optional deep dives" : "Optional";
          itemsWrap.appendChild(sub);
        }
        if (!q && ch.isGuide && !insertedGuideHeading) {
          insertedGuideHeading = true;
          const sub = document.createElement("div");
          sub.className = "nav-sublabel";
          sub.textContent = "Concept guides";
          itemsWrap.appendChild(sub);
        }

        const isDone = state.completed.includes(ch.id);
        const isActive = ch.id === state.activeId;
        const row = document.createElement("div");
        row.className = `nav-row${isActive ? " active" : ""}${isDone ? " done" : ""}${isOpt ? " optional" : ""}`;

        const chk = document.createElement("button");
        chk.type = "button";
        chk.className = "nav-check";
        chk.setAttribute("role", "checkbox");
        chk.setAttribute("aria-checked", String(isDone));
        chk.setAttribute(
          "aria-label",
          `Mark ${ch.isGuide ? "Guide" : "Lab"} ${ch.id} as ${isDone ? "incomplete" : "complete"}`
        );
        chk.innerHTML = isDone ? CHECK_SVG : "";
        chk.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleComplete(ch.id);
          if (
            state.activeId === ch.id ||
            state.activeId === "welcome" ||
            (typeof state.activeId === "string" && state.activeId.startsWith("sec:"))
          ) {
            renderChapter();
          }
        });

        const link = document.createElement("button");
        link.type = "button";
        link.className = "nav-link";
        link.title = stripMarkdown(ch.title);
        if (isActive) link.setAttribute("aria-current", "page");
        link.innerHTML = `<span class="nav-id">${escapeHtml(ch.id)}</span><span class="nav-label">${escapeHtml(getNavChapterTitle(ch))}</span>`;
        link.addEventListener("click", () => navigateTo(ch.id));

        row.appendChild(chk);
        row.appendChild(link);
        itemsWrap.appendChild(row);
      });

      group.appendChild(itemsWrap);
      navTree.appendChild(group);
    });

    if (!anyRendered) {
      const empty = document.createElement("p");
      empty.className = "nav-empty";
      empty.textContent = "No matching chapters.";
      navTree.appendChild(empty);
    }
  }

  // Diagrams (Lab 3.3 and Knowledge / Concept Guides)
  function renderFlowStrip(stages, ariaLabel) {
    return `
      <div class="flow-strip" aria-label="${escapeHtml(ariaLabel)}">
        ${stages
          .map(
            (s) => `
          <div class="flow-step">
            <div class="flow-step-head"><span class="flow-step-num">${escapeHtml(s.n)}</span><strong>${escapeHtml(s.t)}</strong></div>
            <code class="flow-step-cmd">${escapeHtml(s.cmd)}</code>
            <span class="flow-step-sub">${escapeHtml(s.sub)}</span>
          </div>`
          )
          .join("")}
      </div>`;
  }

  function renderStackDiagram(layers, ariaLabel) {
    return `
      <div class="stack-diagram" aria-label="${escapeHtml(ariaLabel)}">
        ${layers
          .map(
            (l) => `
          <div class="stack-layer">
            <span class="stack-tag">${escapeHtml(l.tag)}</span>
            <div class="stack-body">
              <strong>${formatInline(l.title)}</strong>
              <span>${formatInline(l.desc)}</span>
            </div>
          </div>`
          )
          .join("")}
      </div>`;
  }

  function renderCmrGitLifecycleVisual() {
    const stages = [
      { n: "1", t: "Sign in", cmd: "ms auth login", sub: "One-time Entra ID login" },
      { n: "2", t: "Create or init", cmd: "ms app create | init", sub: "New app or existing repo" },
      { n: "3", t: "Local dev", cmd: "ms app dev", sub: "Hot reload in Local Player" },
      { n: "4", t: "Push branch", cmd: "git push", sub: "Secret scan; live untouched" },
      { n: "5", t: "Cloud preview", cmd: "ms app play --mode preview", sub: "On-demand branch build" },
      { n: "6", t: "Deploy live", cmd: "ms app deploy", sub: "Stable governed live URL" },
    ];
    return `
      ${renderFlowStrip(stages, "CMR end-to-end lifecycle")}
      <div class="git-branch-box">
        <div class="git-branch-title">Branching, cloud preview, and short-SHA rollback</div>
        <svg class="git-branch-svg" viewBox="0 0 760 158" role="img" aria-label="Git main branch with V1_SHA and V2_SHA commits, feature branch for cloud preview, and rollback to V1_SHA">
          <text x="14" y="46" class="gb-lane-label">main</text>
          <line x1="92" y1="42" x2="640" y2="42" class="gb-line-main" />
          <text x="14" y="106" class="gb-lane-label gb-lane-feat">feat/v2</text>
          <path d="M 210 42 C 236 42, 236 102, 266 102 L 424 102 C 454 102, 454 42, 480 42" class="gb-line-feat" fill="none" />
          <circle cx="150" cy="42" r="8" class="gb-node-v1" />
          <text x="150" y="23" text-anchor="middle" class="gb-commit-lbl">V1_SHA</text>
          <text x="150" y="65" text-anchor="middle" class="gb-sub-lbl">Live v1</text>
          <circle cx="345" cy="102" r="8" class="gb-node-feat" />
          <text x="345" y="128" text-anchor="middle" class="gb-commit-lbl gb-feat-txt">Cloud preview URL</text>
          <text x="345" y="143" text-anchor="middle" class="gb-sub-lbl">ms app play --mode preview --branch feat/shift-banner-v2</text>
          <circle cx="520" cy="42" r="8" class="gb-node-v2" />
          <text x="520" y="23" text-anchor="middle" class="gb-commit-lbl">V2_SHA</text>
          <text x="520" y="65" text-anchor="middle" class="gb-sub-lbl">Live v2 (merged)</text>
          <path d="M 520 53 C 460 88, 220 88, 158 51" class="gb-line-rollback" fill="none" stroke-dasharray="5 4" />
          <polygon points="150,48 162,48 158,57" class="gb-arrow-rollback" />
          <rect x="242" y="61" width="194" height="20" rx="4" class="gb-pill-bg" />
          <text x="339" y="75" text-anchor="middle" class="gb-rollback-txt">Rollback: --commit V1_SHA</text>
          <rect x="646" y="24" width="104" height="36" rx="5" class="gb-live-box" />
          <text x="698" y="40" text-anchor="middle" class="gb-live-title">Live URL</text>
          <text x="698" y="53" text-anchor="middle" class="gb-live-sub">Explicit deploy only</text>
        </svg>
      </div>`;
  }

  function renderGuideVisual(slugOrId, heading) {
    if (/maker-cowork/i.test(slugOrId) && /One Runtime|Three First-Party/i.test(heading)) {
      return renderFlowStrip(
        [
          { n: "1", t: "Copilot Cowork", cmd: "App skill (GA)", sub: "Describe in chat + M365 context" },
          { n: "2", t: "Copilot Code", cmd: "Frontier preview", sub: "Split Preview, Code & Canvas" },
          { n: "3", t: "Copilot Studio", cmd: "Apps (preview)", sub: "Q&A, Annotate & Data views" },
          { n: "4", t: "One portal", cmd: "managedapps.cloud.microsoft", sub: "Entra SSO + Pro-Dev handoff" },
        ],
        "First-party CMR creation surfaces"
      );
    }
    if (/lovable/i.test(slugOrId) && /Service Boundary/i.test(heading)) {
      return renderStackDiagram(
        [
          { tag: "Lovable", title: "Lovable workspace (outside Microsoft tenant)", desc: "Project source code, chat history, and workspace connection metadata" },
          { tag: "Auth gate", title: "Entra `Lovable managed apps` + PPAC toggles", desc: "User-delegated consent + CLI App Creation + External Artifacts enabled" },
          { tag: "CMR host", title: "Copilot Managed Runtime (your tenant)", desc: "Published at `managedapps.cloud.microsoft` with Entra SSO, ACP/DLP & MAC inventory" },
        ],
        "Lovable to CMR service boundary"
      );
    }
    if (/admin-governance/i.test(slugOrId) && /Two-Layer Security Model/i.test(heading)) {
      return renderStackDiagram(
        [
          { tag: "MAC", title: "Microsoft 365 Admin Center", desc: "`Apps > All apps`, Environment Groups, Monitor alerts, Cost management" },
          { tag: "PPAC", title: "Power Platform Admin Center", desc: "Environment Groups, Classic DLP, CLI Creation & External Artifacts, routing" },
          { tag: "Entra", title: "Microsoft Entra ID", desc: "Admin roles, Security Groups, Conditional Access, app consent" },
          { tag: "Purview", title: "Microsoft Purview Audit", desc: "Record type `CopilotManagedRuntime` (`519`) across 11 lifecycle events" },
        ],
        "Four CMR administration surfaces"
      );
    }
    if (/findings|field-notes/i.test(slugOrId) && /Cross-Surface Editing/i.test(heading)) {
      return renderFlowStrip(
        [
          { n: "1", t: "Create in Studio", cmd: "Copilot Studio Apps", sub: "Keeps Edit active in Studio & Code" },
          { n: "2", t: "Clone & edit", cmd: "ms app clone", sub: "Pro-code changes in VS Code / Copilot" },
          { n: "3", t: "Push to main", cmd: "git push origin main", sub: "Aligns remote main" },
          { n: "4", t: "Deploy live", cmd: "ms app deploy", sub: "Promotes commit to Live URL" },
          { n: "5", t: "Sync in Studio", cmd: "Pull main in Studio", sub: "Fetches remote diff cleanly" },
        ],
        "Studio to CLI round-trip"
      );
    }
    if (/cli-developer/i.test(slugOrId) && /Inner Loop|Git/i.test(heading)) {
      return renderFlowStrip(
        [
          { n: "1", t: "Local dev", cmd: "ms app dev", sub: "Hot reload in Local App Player" },
          { n: "2", t: "Git push", cmd: "git push", sub: "Secret scan; live untouched" },
          { n: "3", t: "Cloud preview", cmd: "ms app play --mode preview", sub: "On-demand branch build" },
          { n: "4", t: "Deploy live", cmd: "ms app deploy", sub: "Explicit live promotion" },
          { n: "5", t: "Rollback", cmd: "--commit <sha>", sub: "Instant revert to any commit" },
        ],
        "Git-native inner loop"
      );
    }
    if (/cli-developer/i.test(slugOrId) && /How It Fits Together|Architecture/i.test(heading)) {
      return renderStackDiagram(
        [
          { tag: "Layer 1", title: "Coding Agent + CMR Plugin", desc: "25 guided skills in GitHub Copilot or Claude Code" },
          { tag: "Layer 2", title: "Global `ms` CLI (`@microsoft/cmr-cli`)", desc: "Auth, scaffold, connectors, Git, preview, deploy & share" },
          { tag: "Layer 3", title: "Your React / Vite repo", desc: "`ms.config.json`, typed `generated/` clients & `@microsoft/cmr-apps`" },
          { tag: "Layer 4", title: "Copilot Managed Runtime host", desc: "Microsoft hosting, Entra SSO, CSP, DLP/ACP & Purview audit" },
        ],
        "Four-layer architecture"
      );
    }
    if (slugOrId === "5.4" && /30\/60\/90|Rollout/i.test(heading)) {
      return renderFlowStrip(
        [
          { n: "D1", t: "Day 1", cmd: "10-item checklist", sub: "Roles, defaults, pilot group, audit smoke test" },
          { n: "30", t: "Days 0-30", cmd: "Learn & pilot", sub: "5-20 builders, weekly All apps review" },
          { n: "60", t: "Days 31-60", cmd: "Harden exceptions", sub: "Intake form, CSP Report-Only, sharing stance" },
          { n: "90", t: "Days 61-90", cmd: "Scale deliberately", sub: "Team env groups, offboarding, exec brief" },
        ],
        "30-60-90 day rollout"
      );
    }
    if (slugOrId === "5.5" && /Priority|How.*Determined/i.test(heading)) {
      return renderStackDiagram(
        [
          { tag: "Priority 1", title: "Preferred Data Location (PDL)", desc: "Multi-Geo tenants only; overrides everything below." },
          { tag: "Priority 2", title: "User Entra `country` (2-letter ISO)", desc: "Overrides tenant country; unrecognized 2-letter codes fail without fallback." },
          { tag: "Priority 3", title: "Tenant country or region", desc: "Used only when PDL and 2-letter user country are absent." },
        ],
        "Data residency priority"
      );
    }
    if (slugOrId === "5.6" && /Spectrum|Where CMR Fits/i.test(heading)) {
      return renderFlowStrip(
        [
          { n: "1", t: "Power Platform", cmd: "Opinionated", sub: "Canvas, Model-Driven & Power Automate" },
          { n: "2", t: "Managed Runtime", cmd: "Open code + host", sub: "Standard SPAs on Entra-governed host" },
          { n: "3", t: "Azure Custom", cmd: "Full DIY", sub: "Customer-managed hosting, networking & CI/CD" },
        ],
        "Application spectrum"
      );
    }
    if (slugOrId === "5.7" && /Handover|Departed/i.test(heading)) {
      return renderFlowStrip(
        [
          { n: "1", t: "Find apps", cmd: "MAC + PPAC", sub: "App ID, Owner ID & Env GUID" },
          { n: "2", t: "Admin access", cmd: "PPAC / PowerShell", sub: "EnvironmentAdmin role" },
          { n: "3", t: "Reassign", cmd: "ms admin add/remove", sub: "Add new owner first" },
          { n: "4", t: "Protect data", cmd: "OneDrive + Conn", sub: "Replace sharedConnectionId" },
          { n: "5", t: "Clean up", cmd: "Delete env", sub: "7-day recovery window" },
        ],
        "Departed owner handover"
      );
    }
    return "";
  }

  // Welcome View (simplified, single-screen overview)
  function renderWelcomeView() {
    const w = manifest.welcome;
    if (!w) {
      navigateTo(allChapters[0] ? allChapters[0].id : "1.1");
      return;
    }

    const nextOpen =
      allChapters.find((c) => c.id !== "0.1" && !state.completed.includes(c.id)) ||
      allChapters.find((c) => c.id === "1.1") ||
      allChapters[0];
    const hasProgress = state.completed.length > 0;
    const primaryLabel = hasProgress
      ? `Continue Lab ${nextOpen.id}`
      : `Start Lab ${nextOpen.id}`;
    const cliSec = manifest.sections.find((s) => s.slug.includes("cli-developer"));
    const images = Array.isArray(w.images) ? w.images : [];
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${w.file}`;

    const trackCardsHtml = manifest.sections
      .map((sec) => {
        const num = Number(String(sec.slug || "").slice(0, 2));
        const name = cleanSectionTitle(sec.title, sec.slug);
        const total = (sec.chapters || []).length;
        const done = (sec.chapters || []).filter((c) => state.completed.includes(c.id)).length;
        const desc = getSectionSummary(sec);
        const allDone = done === total && total > 0;
        const statText =
          done > 0
            ? `${done} / ${total} done`
            : `${total} ${total === 1 ? "chapter" : "chapters"}`;

        return `
          <button class="track-card" type="button" data-sec-slug="${escapeHtml(sec.slug)}">
            <span class="track-card-top">
              <span class="track-tag">Section ${num}</span>
              <span class="track-stat${allDone ? " complete" : ""}">${escapeHtml(statText)}</span>
            </span>
            <span class="track-name">${escapeHtml(name)}</span>
            <span class="track-desc">${escapeHtml(desc)}</span>
          </button>`;
      })
      .join("");

    chapterView.innerHTML = `
      <div class="title-row">
        <div class="title-block">
          <h1 class="page-title">Copilot Managed Runtime Lab</h1>
          <p class="simple-explain">Hands-on prompts to build, connect, deploy, and govern internal Microsoft 365 apps on Copilot Managed Runtime.</p>
        </div>
        <div class="title-actions">
          ${cliSec ? `<button id="welcomeCliBtn" class="btn-subtle" type="button">CLI track</button>` : ""}
          <button id="welcomeStartBtn" class="btn-primary" type="button">${escapeHtml(primaryLabel)}</button>
        </div>
      </div>

      <section class="arch-panel" aria-label="How Copilot Managed Runtime works">
        <div class="arch-panel-head">
          <h2 class="arch-panel-title">How the lab fits together</h2>
          <span class="arch-panel-hint">Click any surface to jump straight to its lab</span>
        </div>
        <div class="arch-flow">
          <div class="arch-stage">
            <div class="arch-stage-label">1. Build anywhere</div>
            <div class="arch-nodes">
              ${renderSurfaceButton("cowork", { jumpLab: "1.1", title: "Jump to Lab 1.1: Copilot Cowork" })}
              ${renderSurfaceButton("code", { jumpLab: "1.2", title: "Jump to Lab 1.2: Copilot Code" })}
              ${renderSurfaceButton("studio", { jumpLab: "1.3", title: "Jump to Lab 1.3: Copilot Studio Apps" })}
              ${renderSurfaceButton("lovable", { jumpLab: "2.1", title: "Jump to Lab 2.1: Lovable on CMR" })}
              ${renderSurfaceButton("cli", { jumpLab: "3.1", title: "Jump to Lab 3.1: ms CLI Developer" })}
            </div>
          </div>
          <div class="arch-connector" aria-hidden="true">${ARROW_SVG}</div>
          <button type="button" class="arch-stage arch-stage-core" data-jump-lab="1.4" title="Jump to Lab 1.4: Unified CMR Portal">
            <div class="arch-stage-label">2. One runtime</div>
            <div class="arch-core-name">managedapps.cloud.microsoft</div>
            <div class="arch-core-meta">Entra SSO, 15-directive CSP, connector ACP/DLP, and Purview audit</div>
          </button>
          <div class="arch-connector" aria-hidden="true">${ARROW_LEFT_SVG}</div>
          <div class="arch-stage">
            <div class="arch-stage-label">3. Govern centrally</div>
            <div class="arch-nodes">
              ${renderSurfaceButton("mac", { jumpLab: "4.1", title: "Jump to Lab 4.1: M365 Admin Center" })}
              ${renderSurfaceButton("ppac", { jumpLab: "4.2", title: "Jump to Lab 4.2: Power Platform Admin Center" })}
              ${renderSurfaceButton("entra", { jumpLab: "4.1", title: "Jump to Lab 4.1: Microsoft Entra roles" })}
              ${renderSurfaceButton("purview", { jumpLab: "4.6", title: "Jump to Lab 4.6: Purview Audit (519)" })}
            </div>
          </div>
        </div>
      </section>

      <section class="canvas-section">
        <div class="canvas-section-head">
          <h2 class="section-h2">Choose a track</h2>
          <span class="section-sub num">${allChapters.length} chapters across ${manifest.sections.length} sections</span>
        </div>
        <div class="track-grid">${trackCardsHtml}</div>
      </section>

      ${
        images.length
          ? `
        <div class="ref-list" aria-label="Screenshots">
          <details class="ref-item">
            <summary class="ref-summary">
              <span class="ref-summary-left"><span>Screenshots</span></span>
              <span class="ref-summary-right"><span class="ref-meta">${images.length} screenshots</span>${CHEVRON_SVG}</span>
            </summary>
            <div class="ref-body">${renderGalleryGrid(images)}</div>
          </details>
        </div>`
          : ""
      }

      <footer class="chapter-footer">
        <div class="footer-left"></div>
        <a class="footer-gh" href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View source on GitHub</a>
        <div class="footer-right"></div>
      </footer>
    `;

    const startBtn = document.getElementById("welcomeStartBtn");
    if (startBtn && nextOpen) startBtn.addEventListener("click", () => navigateTo(nextOpen.id));
    const cliBtn = document.getElementById("welcomeCliBtn");
    if (cliBtn && cliSec) cliBtn.addEventListener("click", () => navigateTo(`sec:${cliSec.slug}`));

    chapterView.querySelectorAll(".track-card").forEach((card) => {
      card.addEventListener("click", () => {
        const slug = card.getAttribute("data-sec-slug");
        if (slug) navigateTo(`sec:${slug}`);
      });
    });

    bindGalleryEvents();
    bindJumpLinks();
  }

  // Section Overview
  function renderSectionOverview(slug) {
    const secIdx = manifest.sections.findIndex((s) => s.slug === slug);
    const sec = manifest.sections[secIdx];
    if (!sec) {
      renderWelcomeView();
      return;
    }

    const chapters = sec.chapters || [];
    const firstCh = chapters[0] || null;
    const prevSec = secIdx > 0 ? manifest.sections[secIdx - 1] : null;
    const nextSec = secIdx < manifest.sections.length - 1 ? manifest.sections[secIdx + 1] : null;
    const doneInSec = chapters.filter((c) => state.completed.includes(c.id)).length;
    const secNum = Number(String(sec.slug || "").slice(0, 2));
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${sec.readmeFile}`;

    const chaptersHtml = chapters
      .map((ch) => {
        const isDone = state.completed.includes(ch.id);
        const isOpt = !sec.slug.startsWith("00-") && isOptionalChapter(ch);
        const sfKeys = CHAPTER_SURFACES[ch.id] || [];
        const kindPill = ch.isGuide
          ? '<span class="ch-kind-pill">Guide</span>'
          : isOpt
            ? '<span class="ch-kind-pill">Optional</span>'
            : "";
        return `
          <div class="track-ch-row${isDone ? " done" : ""}">
            <button class="nav-check chapter-check" type="button" data-check-id="${escapeHtml(ch.id)}" role="checkbox" aria-checked="${isDone}" aria-label="Mark ${ch.isGuide ? "Guide" : "Lab"} ${escapeHtml(ch.id)} as ${isDone ? "incomplete" : "complete"}">${isDone ? CHECK_SVG : ""}</button>
            <button class="track-ch-open" type="button" data-ch-id="${escapeHtml(ch.id)}">
              <span class="track-ch-main">
                <span class="track-ch-heading">
                  <span class="track-ch-id">${escapeHtml(ch.id)}</span>
                  <span class="track-ch-title">${escapeHtml(cleanChapterHeading(ch.title))}</span>
                  ${kindPill}
                </span>
                <span class="track-ch-summary">${escapeHtml(getSimpleSummary(ch))}</span>
                ${sfKeys.length ? `<span class="track-ch-surfaces">${sfKeys.map((k) => renderSurfaceButton(k, { compact: true })).join("")}</span>` : ""}
              </span>
              <span class="track-ch-time">${escapeHtml(ch.time || "")}</span>
            </button>
          </div>`;
      })
      .join("");

    const refBlocks = [];
    if (firstCh && firstCh.id === "3.1" && firstCh.prereq) {
      refBlocks.push({
        title: "Prerequisites",
        body: renderMarkdownBlock(interpolate(firstCh.prereq)),
      });
    }
    (sec.introBlocks || []).forEach((b) => {
      if (b.heading && b.body) {
        refBlocks.push({
          title: b.heading,
          body: renderMarkdownBlock(interpolate(b.body)),
        });
      }
    });
    if (Array.isArray(sec.images) && sec.images.length) {
      refBlocks.push({
        title: "Screenshots",
        meta: `${sec.images.length} ${sec.images.length === 1 ? "screenshot" : "screenshots"}`,
        body: renderGalleryGrid(sec.images),
        isGallery: true,
      });
    }

    chapterView.innerHTML = `
      <div class="page-meta-row">
        <div class="breadcrumb">
          <button id="crumbHome" class="crumb-btn" type="button">Overview</button>
          <span class="crumb-sep">/</span>
          <span>Section ${secNum}</span>
        </div>
        <span class="meta-time num">${doneInSec} / ${chapters.length} done</span>
      </div>

      <div class="title-row">
        <div class="title-block">
          <h1 class="page-title">${escapeHtml(cleanSectionTitle(sec.title, sec.slug))}</h1>
          <p class="simple-explain">${escapeHtml(getSectionSummary(sec))}</p>
        </div>
        <div class="title-actions">
          ${sec.knowledge ? `<button id="openKnowledgeBtn" class="btn-subtle" type="button">Knowledge guide</button>` : ""}
          ${firstCh ? `<button id="startFirstChBtn" class="btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)}</button>` : ""}
        </div>
      </div>

      <section class="canvas-section">
        <div class="canvas-section-head">
          <h2 class="section-h2">Chapters</h2>
          <span class="section-sub num">${chapters.length} in this track</span>
        </div>
        <div class="chapter-list">${chaptersHtml}</div>
      </section>

      ${
        refBlocks.length
          ? `
        <div class="ref-toolbar">
          <span class="ref-toolbar-label">Track details</span>
          <button id="toggleLabDetailsBtn" class="ref-expand-btn" type="button">Expand all</button>
        </div>
        <div class="ref-list" aria-label="Track details">
          ${refBlocks
            .map(
              (rb) => `
            <details class="ref-item">
              <summary class="ref-summary">
                <span class="ref-summary-left"><span>${escapeHtml(rb.title)}</span></span>
                <span class="ref-summary-right">${rb.meta ? `<span class="ref-meta">${escapeHtml(rb.meta)}</span>` : ""}${CHEVRON_SVG}</span>
              </summary>
              <div class="ref-body${rb.isGallery ? "" : " prose"}">${rb.body}</div>
            </details>`
            )
            .join("")}
        </div>`
          : ""
      }

      <footer class="chapter-footer">
        <div class="footer-left">
          ${prevSec ? `<button id="prevSecBtn" class="btn-text-muted" type="button">Previous track</button>` : `<button id="backHomeBtn" class="btn-text-muted" type="button">All tracks</button>`}
        </div>
        <a class="footer-gh" href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View source on GitHub</a>
        <div class="footer-right">
          ${nextSec ? `<button id="nextSecBtn" class="btn-text" type="button">Next track</button>` : ""}
        </div>
      </footer>
    `;

    const crumbHome = document.getElementById("crumbHome");
    if (crumbHome) crumbHome.addEventListener("click", () => navigateTo("welcome"));
    const startFirstChBtn = document.getElementById("startFirstChBtn");
    if (startFirstChBtn && firstCh) startFirstChBtn.addEventListener("click", () => navigateTo(firstCh.id));
    const openKnowledgeBtn = document.getElementById("openKnowledgeBtn");
    if (openKnowledgeBtn && sec.knowledge) openKnowledgeBtn.addEventListener("click", () => navigateTo(`guide:${sec.slug}`));
    const backHomeBtn = document.getElementById("backHomeBtn");
    if (backHomeBtn) backHomeBtn.addEventListener("click", () => navigateTo("welcome"));
    const prevSecBtn = document.getElementById("prevSecBtn");
    if (prevSecBtn && prevSec) prevSecBtn.addEventListener("click", () => navigateTo(`sec:${prevSec.slug}`));
    const nextSecBtn = document.getElementById("nextSecBtn");
    if (nextSecBtn && nextSec) nextSecBtn.addEventListener("click", () => navigateTo(`sec:${nextSec.slug}`));

    chapterView.querySelectorAll(".track-ch-open").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.getAttribute("data-ch-id");
        if (cid) navigateTo(cid);
      });
    });

    chapterView.querySelectorAll(".chapter-check").forEach((chk) => {
      chk.addEventListener("click", (e) => {
        e.stopPropagation();
        const cid = chk.getAttribute("data-check-id");
        if (!cid) return;
        toggleComplete(cid);
        renderSectionOverview(slug);
      });
    });

    bindExpandAllDetails();
    bindGalleryEvents();
    bindJumpLinks();
  }

  // Knowledge Guide View (all topics collapsible, screenshots at bottom)
  function renderKnowledgeGuide(slug) {
    const sec = manifest.sections.find((s) => s.slug === slug);
    if (!sec || !sec.knowledge) {
      renderSectionOverview(slug);
      return;
    }

    const k = sec.knowledge;
    const firstCh = sec.chapters && sec.chapters[0] ? sec.chapters[0] : null;
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${k.file}`;
    const blocks = Array.isArray(k.blocks) ? k.blocks : [];
    const images = Array.isArray(k.images) ? k.images : [];
    const introPlain = stripMarkdown(k.intro || "").split(/(?<=[.!])\s+/)[0] || getSectionSummary(sec);

    const topicsHtml = blocks
      .map((b) => {
        const cleanHeading = String(b.heading || "").replace(/^\d+\.\s*/, "");
        return `
          <details class="ref-item">
            <summary class="ref-summary">
              <span class="ref-summary-left"><span>${escapeHtml(cleanHeading)}</span></span>
              <span class="ref-summary-right">${CHEVRON_SVG}</span>
            </summary>
            <div class="ref-body prose">
              ${renderGuideVisual(sec.slug, b.heading)}
              ${renderMarkdownBlock(interpolate(b.body))}
            </div>
          </details>`;
      })
      .join("");

    const screenshotsHtml = images.length
      ? `
        <details class="ref-item">
          <summary class="ref-summary">
            <span class="ref-summary-left"><span>Screenshots</span></span>
            <span class="ref-summary-right"><span class="ref-meta">${images.length} ${images.length === 1 ? "screenshot" : "screenshots"}</span>${CHEVRON_SVG}</span>
          </summary>
          <div class="ref-body">${renderGalleryGrid(images)}</div>
        </details>`
      : "";

    chapterView.innerHTML = `
      <div class="page-meta-row">
        <div class="breadcrumb">
          <button id="crumbSec" class="crumb-btn" type="button">${escapeHtml(cleanSectionTitle(sec.title, sec.slug))}</button>
          <span class="crumb-sep">/</span>
          <span>Knowledge guide</span>
        </div>
        <span class="meta-time num">${blocks.length} topics</span>
      </div>

      <div class="title-row">
        <div class="title-block">
          <h1 class="page-title">${escapeHtml(stripMarkdown(k.title || "Knowledge guide"))}</h1>
          <p class="simple-explain">${escapeHtml(introPlain)}</p>
        </div>
        <div class="title-actions">
          <button id="toggleAllTopicsBtn" class="btn-subtle" type="button">Expand all</button>
          ${firstCh ? `<button id="startFirstChBtn" class="btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)}</button>` : ""}
        </div>
      </div>

      <div class="ref-list" aria-label="Knowledge guide topics">
        ${topicsHtml}
        ${screenshotsHtml}
      </div>

      <footer class="chapter-footer">
        <div class="footer-left">
          <button id="footerSecBtn" class="btn-text-muted" type="button">Back to track</button>
        </div>
        <a class="footer-gh" href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View source on GitHub</a>
        <div class="footer-right">
          ${firstCh ? `<button id="footerStartBtn" class="btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)}</button>` : ""}
        </div>
      </footer>
    `;

    const crumbSec = document.getElementById("crumbSec");
    if (crumbSec) crumbSec.addEventListener("click", () => navigateTo(`sec:${sec.slug}`));
    const footerSecBtn = document.getElementById("footerSecBtn");
    if (footerSecBtn) footerSecBtn.addEventListener("click", () => navigateTo(`sec:${sec.slug}`));
    const startFirstChBtn = document.getElementById("startFirstChBtn");
    if (startFirstChBtn && firstCh) startFirstChBtn.addEventListener("click", () => navigateTo(firstCh.id));
    const footerStartBtn = document.getElementById("footerStartBtn");
    if (footerStartBtn && firstCh) footerStartBtn.addEventListener("click", () => navigateTo(firstCh.id));

    bindExpandAllTopics();
    bindGalleryEvents();
    bindJumpLinks();
  }

  function bindExpandAllDetails() {
    const btn = document.getElementById("toggleLabDetailsBtn");
    if (!btn) return;
    const getAll = () =>
      Array.from(chapterView.querySelectorAll("details.ref-item, details.step-media, details.md-details"));
    const syncLabel = () => {
      const items = getAll();
      const allOpen = items.length > 0 && items.every((d) => d.open);
      btn.textContent = allOpen ? "Collapse all" : "Expand all";
      const wkBtn = document.getElementById("wkToggleMediaBtn");
      if (wkBtn) {
        const mediaItems = Array.from(chapterView.querySelectorAll(".walkthrough-card .step-media"));
        const allMediaOpen = mediaItems.length > 0 && mediaItems.every((d) => d.open);
        wkBtn.textContent = allMediaOpen ? "Collapse screenshots" : "Expand screenshots";
      }
    };
    btn.addEventListener("click", () => {
      const items = getAll();
      const shouldOpen = !items.every((d) => d.open);
      items.forEach((d) => {
        d.open = shouldOpen;
      });
      syncLabel();
    });
    getAll().forEach((d) => d.addEventListener("toggle", syncLabel));
    syncLabel();
  }

  function bindExpandAllTopics() {
    const btn = document.getElementById("toggleAllTopicsBtn");
    if (!btn) return;
    let expanded = false;
    btn.addEventListener("click", () => {
      expanded = !expanded;
      chapterView.querySelectorAll(".ref-list > .ref-item, .md-details").forEach((d) => {
        d.open = expanded;
      });
      btn.textContent = expanded ? "Collapse all" : "Expand all";
    });
  }

  // Prompt Box Grouping (titled Prompt 1, Prompt 2, Prompt 3...)
  function buildPromptGroups(ch) {
    const rawList =
      Array.isArray(ch.prompts) && ch.prompts.length
        ? ch.prompts.map((p) => ({
            title: p.title || "Prompt",
            note: p.note || "",
            rawText: p.text || "",
          }))
        : ch.prompt
          ? [{ title: "Prompt", note: "", rawText: ch.prompt }]
          : [];

    if (ch.altPrompt) {
      rawList.push({
        title: `${ch.altPromptTitle || "Alternative prompt"} (Optional)`,
        note: ch.altPromptNote || "",
        rawText: ch.altPrompt,
      });
    }

    const groups = [];
    const byNum = new Map();

    rawList.forEach((item) => {
      const cleanTitle = stripMarkdown(item.title);
      const m = /^(?:Prompt|Step|Option)\s+(\d+)([A-Z])?\s*(?:\(Optional\))?\s*[—–\-:]\s*(.+)$/i.exec(cleanTitle);
      const isOptional = /\(optional\)/i.test(cleanTitle);

      if (m && m[2]) {
        const numKey = m[1];
        const letter = m[2].toUpperCase();
        const shortLabel = m[3]
          .replace(/\s*\((?:Default|Optional|Paste in[^)]*)\)\s*/gi, "")
          .trim();
        const isDefault = /\(default\)/i.test(cleanTitle);
        if (!byNum.has(numKey)) {
          const grp = {
            key: `prompt-${numKey}`,
            stepNum: numKey,
            tabLabel: `Prompt ${numKey}`,
            tooltip: "Choose one path for this prompt",
            optional: false,
            isChoice: true,
            variants: [],
          };
          byNum.set(numKey, grp);
          groups.push(grp);
        }
        byNum.get(numKey).variants.push({
          choiceCode: `${numKey}${letter}`,
          choiceLabel: isDefault
            ? `${numKey}${letter} ${shortLabel} (Default)`
            : `${numKey}${letter} ${shortLabel}`,
          title: shortLabel,
          note: item.note,
          rawText: item.rawText,
          optional: isOptional,
        });
      } else {
        const num = groups.length + 1;
        const tabLabel =
          ch.id === "0.1"
            ? num === 1
              ? "Option 1: Browser"
              : num === 2
                ? "Option 2: Cowork"
                : "Option 3: CLI"
            : `Prompt ${num}`;
        const rawAction = m
          ? m[3].replace(/\s*\(Paste in[^)]*\)\s*/gi, "").trim()
          : cleanTitle
              .replace(/^Personalized Copy Prompt$/i, "Copy and run this prompt")
              .replace(/\s*\(Optional\)\s*/gi, "")
              .trim();
        groups.push({
          key: `g-${groups.length}`,
          stepNum: String(num),
          tabLabel,
          tooltip: rawAction,
          optional: isOptional,
          isChoice: false,
          variants: [
            {
              choiceCode: "",
              choiceLabel: "",
              title: rawAction,
              note: item.note,
              rawText: item.rawText,
              optional: isOptional,
            },
          ],
        });
      }
    });

    return groups;
  }

  function renderWalkthroughCard(guide) {
    if (!guide || !Array.isArray(guide.steps) || !guide.steps.length) return "";
    const hasMedia = guide.steps.some((s) => Array.isArray(s.media) && s.media.length);

    const stepsHtml = guide.steps
      .map((step, idx) => {
        const surfaceBadge = step.surface ? renderSurfaceButton(step.surface, { compact: true }) : "";
        const pathPill = step.path
          ? /^https?:\/\/managedapps\.cloud\.microsoft\/?$/i.test(step.path)
            ? renderCopyUrlPill(MANAGED_APPS_URL, MANAGED_APPS_URL)
            : `<span class="wk-step-path">${escapeHtml(step.path)}</span>`
          : "";
        const bulletsHtml =
          Array.isArray(step.bullets) && step.bullets.length
            ? `<ul class="wk-bullets">${step.bullets.map((b) => `<li>${formatInline(b)}</li>`).join("")}</ul>`
            : "";
        const linksHtml =
          Array.isArray(step.links) && step.links.length
            ? `<div class="wk-links">${step.links
                .map(
                  (lk) =>
                    `<a class="wk-link-btn" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener"><span>${escapeHtml(lk.label)}</span>${EXT_SVG}</a>`
                )
                .join("")}</div>`
            : "";
        const snippetsHtml =
          Array.isArray(step.snippets) && step.snippets.length
            ? `<div class="wk-snippets">${step.snippets
                .map(
                  (sn) => `
                  <div class="wk-snippet wk-snippet-clickable" data-copy-box="${escapeHtml(sn.text)}" data-copy-label="${escapeHtml(sn.label || "Snippet")}">
                    <div class="wk-snippet-main">
                      ${sn.label ? `<span class="wk-snippet-label">${escapeHtml(sn.label)}</span>` : ""}
                      <code class="wk-snippet-code">${escapeHtml(sn.text)}</code>
                    </div>
                    <button type="button" class="wk-copy-mini" data-copy-snippet="${escapeHtml(sn.text)}" data-copy-label="${escapeHtml(sn.label || "Snippet")}">${COPY_SVG}<span>Copy</span></button>
                  </div>`
                )
                .join("")}</div>`
            : "";
        const mediaHtml =
          Array.isArray(step.media) && step.media.length
            ? step.media
                .map((m) => {
                  const singleCls = m.images.length === 1 ? " single" : "";
                  return `
                    <details class="step-media">
                      <summary>
                        <span class="step-media-label">${IMAGE_SVG}<span>${escapeHtml(m.label)}</span></span>
                        ${CHEVRON_SVG}
                      </summary>
                      <div class="step-media-body">
                        <div class="gallery-grid${singleCls}">
                          ${m.images
                            .map(
                              (img, i) => `
                            <figure class="gallery-card" data-gallery-src="${escapeHtml(img.src)}" data-gallery-alt="${escapeHtml(img.alt)}" tabindex="0" role="button" aria-label="Zoom screenshot ${i + 1}: ${escapeHtml(img.alt)}">
                              <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" loading="lazy" />
                              ${img.alt ? `<figcaption>${escapeHtml(img.alt)}</figcaption>` : ""}
                            </figure>`
                            )
                            .join("")}
                        </div>
                      </div>
                    </details>`;
                })
                .join("")
            : "";

        return `
          <li class="wk-step">
            <div class="wk-step-head">
              <div class="wk-step-left">
                <span class="wk-step-num">${idx + 1}</span>
                <h2 class="wk-step-title">${escapeHtml(step.title)}</h2>
              </div>
              <div class="meta-right">
                ${surfaceBadge}
                ${pathPill}
              </div>
            </div>
            <div class="wk-step-body">
              ${bulletsHtml}
              ${linksHtml}
              ${snippetsHtml}
              ${mediaHtml}
            </div>
          </li>`;
      })
      .join("");

    const agentAltHtml =
      guide.agentAlt && Array.isArray(guide.agentAlt.prompts) && guide.agentAlt.prompts.length
        ? `
          <div class="wk-or-divider">${escapeHtml(guide.agentAlt.heading || "OR paste this to your coding agent")}</div>
          <div class="wk-or-body">
            ${guide.agentAlt.note ? `<p class="wk-or-note">${formatInline(guide.agentAlt.note)}</p>` : ""}
            <div class="wk-snippets">
              ${guide.agentAlt.prompts
                .map(
                  (pr) => `
                  <div class="wk-snippet wk-snippet-clickable is-prompt" data-copy-box="${escapeHtml(pr.text)}" data-copy-label="${escapeHtml(pr.label)}">
                    <div class="wk-snippet-main">
                      <span class="wk-snippet-label">${escapeHtml(pr.label)}</span>
                      <code class="wk-snippet-code">${escapeHtml(pr.text)}</code>
                    </div>
                    <button type="button" class="wk-copy-mini" data-copy-snippet="${escapeHtml(pr.text)}" data-copy-label="${escapeHtml(pr.label)}">${COPY_SVG}<span>Copy</span></button>
                  </div>`
                )
                .join("")}
            </div>
          </div>`
        : "";

    return `
      <section class="walkthrough-card" aria-label="${escapeHtml(guide.title || "Step-by-step guide")}">
        <div class="wk-header">
          <div class="wk-header-left">
            <span class="wk-title">${escapeHtml(guide.title || "Step-by-step guide")}</span>
            ${guide.subtitle ? `<span class="wk-subtitle">${escapeHtml(guide.subtitle)}</span>` : ""}
          </div>
          ${hasMedia ? `<button id="wkToggleMediaBtn" class="wb-view-toggle" type="button">Expand screenshots</button>` : ""}
        </div>
        <ol class="wk-list">${stepsHtml}</ol>
        ${agentAltHtml}
      </section>`;
  }

  function bindWalkthroughEvents() {
    chapterView.querySelectorAll("[data-copy-box]").forEach((box) => {
      box.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const mini = box.querySelector("[data-copy-snippet]");
        const text = box.getAttribute("data-copy-box") || "";
        const lbl = box.getAttribute("data-copy-label") || "Snippet";
        copyText(text, `Copied ${lbl}`, mini || box);
      });
    });

    const mediaToggle = document.getElementById("wkToggleMediaBtn");
    if (mediaToggle) {
      let openAll = false;
      mediaToggle.addEventListener("click", () => {
        openAll = !openAll;
        chapterView.querySelectorAll(".walkthrough-card .step-media").forEach((d) => {
          d.open = openAll;
        });
        mediaToggle.textContent = openAll ? "Collapse screenshots" : "Expand screenshots";
      });
    }
  }

  function renderWorkbenchGroupBody(ch, groups, ui, g, gIdx, isAllMode, animate) {
    const vIdx = ui.variantByGroup[g.key] || 0;
    const v = g.variants[vIdx] || g.variants[0];
    const livePrompt = interpolate(v.rawText);
    const multiGroup = groups.length > 1;
    const hasNext = !isAllMode && gIdx < groups.length - 1;
    const hasPrev = !isAllMode && gIdx > 0;
    const counterLabel = g.optional
      ? "Optional"
      : multiGroup
        ? `${ch.id === "0.1" ? "Option" : "Prompt"} ${gIdx + 1} of ${groups.length}`
        : "Prompt";

    // Lab 0.1 Option 1 is a browser upload checklist, not an AI prompt
    if (ch.id === "0.1" && gIdx === 0) {
      const headingPrefix = isAllMode ? "Option 1: " : "";
      return `
        <div class="${isAllMode ? "wb-step-item" : `wb-body${animate ? " wb-panel-animate" : ""}`}">
          <div class="wb-step-head">
            <h2 class="wb-step-title">${escapeHtml(headingPrefix)}Manual browser upload in Maker Portal (no CLI or AI needed)</h2>
            <div class="meta-right">
              ${renderSurfaceButton("maker", { compact: true })}
              <span class="wb-step-counter">${escapeHtml(counterLabel)}</span>
            </div>
          </div>
          <div class="wk-step-body" style="padding-left:0; margin-top:12px;">
            <div class="wk-links">
              <a class="wk-link-btn" href="https://github.com/danieag/copilot-managed-runtime-lab/blob/main/assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip" target="_blank" rel="noopener"><span>1. ContosoEquipmentHub_Starter_Unmanaged.zip</span>${EXT_SVG}</a>
              <a class="wk-link-btn" href="https://github.com/danieag/copilot-managed-runtime-lab/blob/main/assets/sample-data/ContosoEquipmentHub-SampleData.xlsx" target="_blank" rel="noopener"><span>2. ContosoEquipmentHub-SampleData.xlsx</span>${EXT_SVG}</a>
            </div>
            <ul class="wk-bullets">
              <li>Open each GitHub file above and click <strong>Download raw file</strong>.</li>
              <li>Open <a href="https://make.powerapps.com/" target="_blank" rel="noopener">make.powerapps.com</a>, select your non-Production Dataverse environment, go to <strong>Solutions &gt; Import solution</strong>, upload the <code>.zip</code>, and wait ~30s for the 4 Alternate Keys to reach <strong>Active</strong>.</li>
              <li>Open <strong>Solutions &gt; ContosoEquipmentHub &gt; Tables</strong> and import the Excel sheets in strict order: <strong>1. Asset Category &gt; 2. Site Location &gt; 3. Equipment Asset</strong> (map lookups to Category Code &amp; Site Code) <strong>&gt; 4. Service Request</strong> (map lookups to Asset Tag &amp; Site Code).</li>
              <li>Open <strong>Settings</strong> (top right of this portal) and confirm Solution = <code>ContosoEquipmentHub</code> and Prefix = <code>dny</code>.</li>
            </ul>
          </div>
          <div class="wb-actions" style="margin-top:14px;">
            <div class="wb-actions-left">
              <a class="btn-primary" href="https://make.powerapps.com/" target="_blank" rel="noopener" style="text-decoration:none;">Open Maker Portal</a>
            </div>
            <div class="wb-actions-right">
              ${hasNext ? `<button class="btn-text wb-next-step" type="button" data-wb-goto="${gIdx + 1}">Option 2: Cowork</button>` : ""}
            </div>
          </div>
        </div>`;
    }

    const promptSf = PROMPT_SURFACES[ch.id] && PROMPT_SURFACES[ch.id][gIdx];
    const stepSurfaceHtml =
      Array.isArray(promptSf) && promptSf.length
        ? `<span class="wb-step-surfaces">${promptSf.map((k) => renderSurfaceButton(k, { compact: true })).join("")}</span>`
        : "";

    const choicesHtml =
      g.variants.length > 1
        ? `
      <div class="wb-choices" role="radiogroup" aria-label="Choose one option for ${escapeHtml(g.tabLabel)}">
        ${g.variants
          .map(
            (opt, oIdx) => `
          <button
            class="wb-choice-btn${oIdx === vIdx ? " active" : ""}"
            type="button"
            role="radio"
            aria-checked="${oIdx === vIdx}"
            data-wb-choice-group="${escapeHtml(g.key)}"
            data-wb-choice-idx="${oIdx}"
          >${escapeHtml(interpolate(opt.choiceLabel))}</button>`
          )
          .join("")}
      </div>`
        : "";

    const headingPrefix = isAllMode ? `${g.tabLabel}: ` : "";

    return `
      <div class="${isAllMode ? "wb-step-item" : `wb-body${animate ? " wb-panel-animate" : ""}`}">
        <div class="wb-step-head">
          <h2 class="wb-step-title">${escapeHtml(headingPrefix + interpolate(v.title))}</h2>
          <div class="meta-right">
            ${stepSurfaceHtml}
            <span class="wb-step-counter">${escapeHtml(counterLabel)}</span>
          </div>
        </div>
        ${choicesHtml}
        ${v.note ? `<div class="wb-step-note">${renderMarkdownBlock(interpolate(v.note))}</div>` : ""}
        <pre class="prompt-pre">${escapeHtml(livePrompt)}</pre>
        <div class="wb-actions">
          <div class="wb-actions-left">
            <button
              class="btn-primary wb-copy-btn"
              type="button"
              data-copy-group="${gIdx}"
              data-copy-variant="${vIdx}"
            >${COPY_SVG}<span>Copy prompt</span></button>
          </div>
          <div class="wb-actions-right">
            ${hasPrev ? `<button class="btn-text-muted wb-prev-step" type="button" data-wb-goto="${gIdx - 1}">Previous prompt</button>` : ""}
            ${hasNext ? `<button class="btn-text wb-next-step" type="button" data-wb-goto="${gIdx + 1}">Next prompt</button>` : ""}
          </div>
        </div>
      </div>`;
  }

  function renderWorkbench(ch) {
    const groups = buildPromptGroups(ch);
    if (!groups.length) return "";

    if (!workbenchState.has(ch.id)) {
      workbenchState.set(ch.id, { groupIdx: 0, variantByGroup: {} });
    }
    const ui = workbenchState.get(ch.id);
    if (ui.groupIdx >= groups.length) ui.groupIdx = 0;

    const usesVars = groups.some((g) =>
      g.variants.some((v) => hasPlaceholders(v.rawText) || hasPlaceholders(v.note))
    );
    const multiGroup = groups.length > 1;
    const viewAll = Boolean(state.viewAllSteps) && multiGroup;

    const railHtml = multiGroup
      ? `
      <div class="wb-rail">
        <div class="wb-tabs" role="tablist" aria-label="Lab prompts">
          ${groups
            .map((g, idx) => {
              const active = !viewAll && idx === ui.groupIdx;
              return `
                <button
                  class="wb-tab${active ? " active" : ""}"
                  type="button"
                  role="tab"
                  aria-selected="${active}"
                  data-wb-group="${idx}"
                  title="${escapeHtml(g.tooltip || g.tabLabel)}"
                >
                  <span>${escapeHtml(g.tabLabel)}</span>
                  ${g.optional ? '<span class="wb-tab-opt">Optional</span>' : ""}
                </button>`;
            })
            .join("")}
          <span class="wb-tab-indicator" aria-hidden="true"></span>
        </div>
        <button id="wbViewToggle" class="wb-view-toggle" type="button">
          ${viewAll ? "Tabbed view" : "Show all"}
        </button>
      </div>`
      : "";

    const bodyHtml = viewAll
      ? `<div class="wb-step-list">${groups.map((g, i) => renderWorkbenchGroupBody(ch, groups, ui, g, i, true, false)).join("")}</div>`
      : `<div id="wbPanelSlot">${renderWorkbenchGroupBody(ch, groups, ui, groups[ui.groupIdx], ui.groupIdx, false, false)}</div>`;

    const footerHtml = `
      <div class="wb-footer">
        <button id="wbShortcutBtn" class="btn-text-muted" type="button">Copy agent shortcut: Run Lab ${escapeHtml(ch.id)}</button>
        ${
          usesVars
            ? `<button id="wbCustomizeBtn" class="btn-text-muted" type="button">Customize values (${escapeHtml(state.envAlias || "my-lab-env")})</button>`
            : ""
        }
      </div>`;

    return `<section class="workbench" aria-label="Prompt box">${railHtml}${bodyHtml}${footerHtml}</section>`;
  }

  // Main Chapter & Concept Guide Renderer
  function renderChapter() {
    if (state.activeId === "welcome") {
      renderWelcomeView();
      return;
    }
    if (typeof state.activeId === "string" && state.activeId.startsWith("sec:")) {
      renderSectionOverview(state.activeId.slice(4));
      return;
    }
    if (typeof state.activeId === "string" && state.activeId.startsWith("guide:")) {
      renderKnowledgeGuide(state.activeId.slice(6));
      return;
    }

    const idx = Math.max(0, allChapters.findIndex((c) => c.id === state.activeId));
    const ch = allChapters[idx];
    if (!ch) return;

    const prev = idx > 0 ? allChapters[idx - 1] : null;
    const next = idx < allChapters.length - 1 ? allChapters[idx + 1] : null;
    const isDone = state.completed.includes(ch.id);
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${ch.file}`;

    // Pure Concept / Best-Practice Guides (5.4 - 5.7): all topics collapsible, screenshots at bottom
    if (ch.isGuide) {
      const blocks = Array.isArray(ch.guideBlocks) ? ch.guideBlocks : [];
      const images = Array.isArray(ch.guideImages) ? ch.guideImages : [];

      const topicsHtml = blocks
        .map((b) => {
          const cleanHeading = String(b.heading || "").replace(/^\d+\.\s*/, "");
          return `
            <details class="ref-item">
              <summary class="ref-summary">
                <span class="ref-summary-left"><span>${escapeHtml(cleanHeading)}</span></span>
                <span class="ref-summary-right">${CHEVRON_SVG}</span>
              </summary>
              <div class="ref-body prose">
                ${renderGuideVisual(ch.id, b.heading)}
                ${renderMarkdownBlock(interpolate(b.body))}
              </div>
            </details>`;
        })
        .join("");

      const screenshotsHtml = images.length
        ? `
          <details class="ref-item">
            <summary class="ref-summary">
              <span class="ref-summary-left"><span>Screenshots</span></span>
              <span class="ref-summary-right"><span class="ref-meta">${images.length} ${images.length === 1 ? "screenshot" : "screenshots"}</span>${CHEVRON_SVG}</span>
            </summary>
            <div class="ref-body">${renderGalleryGrid(images)}</div>
          </details>`
        : "";

      chapterView.innerHTML = `
        <div class="page-meta-row">
          <div class="breadcrumb">
            <button id="secOverviewBadge" class="crumb-btn" type="button">${escapeHtml(cleanSectionTitle(ch.sectionTitle, ch.sectionSlug))}</button>
            <span class="crumb-sep">/</span>
            <span>Guide ${escapeHtml(ch.id)}</span>
          </div>
          <div class="meta-right">
            ${ch.time ? `<span class="meta-time">${escapeHtml(ch.time)}</span>` : ""}
            ${isDone ? '<span class="status-pill pos">Read</span>' : ""}
          </div>
        </div>

        <div class="title-row">
          <div class="title-block">
            <h1 class="page-title">${escapeHtml(stripMarkdown(ch.title))}</h1>
            <p class="simple-explain">${escapeHtml(getSimpleSummary(ch))}</p>
          </div>
          <div class="title-actions">
            <button id="toggleAllTopicsBtn" class="btn-subtle" type="button">Expand all</button>
          </div>
        </div>

        ${renderSurfaceBar(CHAPTER_SURFACES[ch.id], "Covers:")}

        <div class="ref-list" aria-label="Guide topics">
          ${topicsHtml}
          ${screenshotsHtml}
        </div>

        <footer class="chapter-footer">
          <div class="footer-left">
            <button id="toggleDoneBtn" class="${isDone ? "btn-done" : "btn-subtle"}" type="button">${isDone ? "Marked as read" : "Mark as read"}</button>
            ${prev ? `<button id="prevBtn" class="btn-text-muted" type="button">Previous</button>` : ""}
          </div>
          <a class="footer-gh" href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View source on GitHub</a>
          <div class="footer-right">
            ${next ? `<button id="nextBtn" class="btn-primary" type="button">Next: ${next.isGuide ? "Guide" : "Lab"} ${escapeHtml(next.id)}</button>` : ""}
          </div>
        </footer>
      `;

      bindFooterAndBreadcrumb(ch, prev, next);
      bindExpandAllTopics();
      bindSurfaceButtons();
      bindGalleryEvents();
      bindJumpLinks();
      return;
    }

    // Hands-On Lab Chapter: Simple explanation -> Portal Guide and/or Prompt Box -> Collapsed details (Screenshots last)
    const portalGuide = PORTAL_GUIDES[ch.id] || null;
    const isPortalPrimary = Boolean(portalGuide && portalGuide.mode === "portal-only");
    const checkedSet = new Set(
      Array.isArray(state.checkedVerify[ch.id]) ? state.checkedVerify[ch.id] : []
    );
    const verifyItems = Array.isArray(ch.verifyItems) ? ch.verifyItems : [];
    const allScreenshots = dedupeImages(ch.previewImages, ch.studioPrepImages);

    const refSections = [];
    if (isPortalPrimary && buildPromptGroups(ch).length) {
      refSections.push({
        id: "optional-prompt",
        title: (portalGuide && portalGuide.promptLabel) || "Optional AI / CLI prompt",
        meta: "Optional",
        body: renderWorkbench(ch),
        isRaw: true,
      });
    }
    if (ch.goal) {
      refSections.push({
        id: "goal",
        title: "Goal",
        body: renderMarkdownBlock(interpolate(ch.goal)),
      });
    }
    if (ch.prereq || ch.studioPrep) {
      const prereqParts = [];
      if (ch.prereq) prereqParts.push(renderMarkdownBlock(interpolate(ch.prereq)));
      if (ch.studioPrep) {
        prereqParts.push(
          `<h4 class="md-subhead">One-time studio prep</h4>${renderMarkdownBlock(interpolate(ch.studioPrep))}`
        );
      }
      refSections.push({
        id: "prereq",
        title: "Prerequisites",
        body: prereqParts.join(""),
      });
    }
    if (!isPortalPrimary && (ch.howItWorks || ch.lifecycle)) {
      const parts = [];
      if (ch.skills) {
        parts.push(`<p class="skills-caption"><strong>Skills and tools:</strong> ${formatInline(ch.skills)}</p>`);
      }
      if (ch.id === "3.3") parts.push(renderCmrGitLifecycleVisual());
      if (ch.lifecycle) parts.push(renderMarkdownBlock(interpolate(ch.lifecycle)));
      if (ch.howItWorks) parts.push(renderMarkdownBlock(interpolate(ch.howItWorks)));
      refSections.push({
        id: "how",
        title: "How it works",
        body: parts.join(""),
      });
    }
    if (ch.expect) {
      refSections.push({
        id: "expect",
        title: "What to expect and approvals",
        body: renderMarkdownBlock(interpolate(ch.expect)),
      });
    }
    if (verifyItems.length) {
      const checklistHtml = `
        <ul class="checklist">
          ${verifyItems
            .map((item, i) => {
              const isChecked = checkedSet.has(i);
              return `
                <li class="${isChecked ? "checked" : ""}">
                  <input type="checkbox" id="chk_${i}" data-verify-idx="${i}" ${isChecked ? "checked" : ""} />
                  <label for="chk_${i}">${formatInline(interpolate(item))}</label>
                </li>`;
            })
            .join("")}
        </ul>`;
      refSections.push({
        id: "verify",
        title: "Verify it worked",
        meta: `${checkedSet.size} / ${verifyItems.length} checked`,
        metaId: "verifySummaryCount",
        body: checklistHtml,
        isRaw: true,
      });
    }
    if (ch.troubleshoot) {
      refSections.push({
        id: "troubleshoot",
        title: "Troubleshooting",
        body: renderMarkdownBlock(interpolate(ch.troubleshoot)),
      });
    }
    if (allScreenshots.length) {
      refSections.push({
        id: "screenshots",
        title: "Screenshots",
        meta: `${allScreenshots.length} ${allScreenshots.length === 1 ? "screenshot" : "screenshots"}`,
        body: renderGalleryGrid(allScreenshots),
        isRaw: true,
      });
    }

    const primaryWorkspaceHtml = isPortalPrimary
      ? renderWalkthroughCard(portalGuide)
      : `${portalGuide ? renderWalkthroughCard(portalGuide) : ""}${renderWorkbench(ch)}`;

    chapterView.innerHTML = `
      <div class="page-meta-row">
        <div class="breadcrumb">
          <button id="secOverviewBadge" class="crumb-btn" type="button">${escapeHtml(cleanSectionTitle(ch.sectionTitle, ch.sectionSlug))}</button>
          <span class="crumb-sep">/</span>
          <span>Lab ${escapeHtml(ch.id)}</span>
        </div>
        <div class="meta-right">
          ${ch.time ? `<span class="meta-time">${escapeHtml(ch.time)}</span>` : ""}
          ${isDone ? '<span class="status-pill pos">Completed</span>' : ""}
        </div>
      </div>

      <div class="title-row">
        <div class="title-block">
          <h1 class="page-title">${escapeHtml(stripMarkdown(ch.title))}</h1>
          <p class="simple-explain">${escapeHtml(getSimpleSummary(ch))}</p>
        </div>
        <div class="title-actions">
          <button id="topDoneBtn" class="${isDone ? "btn-done" : "btn-subtle"}" type="button">${isDone ? "Completed" : "Mark complete"}</button>
        </div>
      </div>

      ${renderSurfaceBar(CHAPTER_SURFACES[ch.id], isPortalPrimary ? "Open in:" : "Run in:")}

      ${primaryWorkspaceHtml}

      ${
        refSections.length
          ? `
        <div class="ref-toolbar">
          <span class="ref-toolbar-label">Lab details</span>
          <button id="toggleLabDetailsBtn" class="ref-expand-btn" type="button">Expand all</button>
        </div>
        <div class="ref-list" aria-label="Lab details">
          ${refSections
            .map(
              (rs) => `
            <details class="ref-item" data-ref-id="${escapeHtml(rs.id)}">
              <summary class="ref-summary">
                <span class="ref-summary-left"><span>${escapeHtml(rs.title)}</span></span>
                <span class="ref-summary-right">${rs.meta ? `<span${rs.metaId ? ` id="${rs.metaId}" role="status" aria-live="polite" aria-atomic="true"` : ""} class="ref-meta">${escapeHtml(rs.meta)}</span>` : ""}${CHEVRON_SVG}</span>
              </summary>
              <div class="ref-body${rs.isRaw ? "" : " prose"}">${rs.body}</div>
            </details>`
            )
            .join("")}
        </div>`
          : ""
      }

      <footer class="chapter-footer">
        <div class="footer-left">
          <button id="toggleDoneBtn" class="${isDone ? "btn-done" : "btn-subtle"}" type="button">${isDone ? "Completed" : "Mark complete"}</button>
          ${prev ? `<button id="prevBtn" class="btn-text-muted" type="button">Previous</button>` : ""}
        </div>
        <a class="footer-gh" href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View source on GitHub</a>
        <div class="footer-right">
          ${next ? `<button id="nextBtn" class="btn-primary" type="button">Next: ${next.isGuide ? "Guide" : "Lab"} ${escapeHtml(next.id)}</button>` : ""}
        </div>
      </footer>
    `;

    bindWalkthroughEvents();
    bindWorkbenchEvents(ch);
    bindVerifyEvents(ch, verifyItems.length);
    bindFooterAndBreadcrumb(ch, prev, next);
    bindExpandAllDetails();
    bindSurfaceButtons();
    bindGalleryEvents();
    bindJumpLinks();
  }

  function syncTabIndicator(instant) {
    const tabsWrap = chapterView.querySelector(".wb-tabs");
    const indicator = tabsWrap && tabsWrap.querySelector(".wb-tab-indicator");
    const activeTab = tabsWrap && tabsWrap.querySelector(".wb-tab.active");
    if (!tabsWrap || !indicator) return;
    if (!activeTab) {
      indicator.style.opacity = "0";
      return;
    }
    const left = activeTab.offsetLeft + 6;
    const width = Math.max(0, activeTab.offsetWidth - 12);
    if (instant) {
      const prevTrans = indicator.style.transition;
      indicator.style.transition = "none";
      indicator.style.opacity = "1";
      indicator.style.transform = `translateX(${left}px) scaleX(${width})`;
      void indicator.offsetWidth;
      indicator.style.transition = prevTrans;
    } else {
      indicator.style.opacity = "1";
      indicator.style.transform = `translateX(${left}px) scaleX(${width})`;
    }
  }

  function bindWorkbenchPanelActions(ch, groups, ui) {
    const slot = document.getElementById("wbPanelSlot") || chapterView;
    slot.querySelectorAll("[data-wb-choice-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const gKey = btn.getAttribute("data-wb-choice-group");
        const oIdx = Number(btn.getAttribute("data-wb-choice-idx") || "0");
        ui.variantByGroup[gKey] = oIdx;
        workbenchState.set(ch.id, ui);
        if (document.getElementById("wbPanelSlot") && !state.viewAllSteps) {
          updateActivePromptPanel(ch, groups, ui, true);
        } else {
          renderChapter();
        }
      });
    });

    slot.querySelectorAll("[data-wb-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetIdx = Number(btn.getAttribute("data-wb-goto") || "0");
        ui.groupIdx = Math.max(0, Math.min(groups.length - 1, targetIdx));
        workbenchState.set(ch.id, ui);
        if (document.getElementById("wbPanelSlot") && !state.viewAllSteps) {
          updateActivePromptPanel(ch, groups, ui, true);
        } else {
          renderChapter();
        }
      });
    });

    slot.querySelectorAll(".wb-copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const gIdx = Number(btn.getAttribute("data-copy-group") || "0");
        const vIdx = Number(btn.getAttribute("data-copy-variant") || "0");
        const grp = groups[gIdx];
        const variant = grp && (grp.variants[vIdx] || grp.variants[0]);
        if (!variant) return;
        const text = interpolate(variant.rawText);
        const label =
          groups.length > 1
            ? `Copied Lab ${ch.id} ${grp.tabLabel}`
            : `Copied Lab ${ch.id} prompt`;
        copyText(text, label, btn);
      });
    });

    bindJumpLinks();
  }

  function updateActivePromptPanel(ch, groups, ui, animate) {
    const tabs = Array.from(chapterView.querySelectorAll("[data-wb-group]"));
    tabs.forEach((t, i) => {
      const isActive = i === ui.groupIdx;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });
    syncTabIndicator(false);
    const slot = document.getElementById("wbPanelSlot");
    if (slot) {
      slot.innerHTML = renderWorkbenchGroupBody(
        ch,
        groups,
        ui,
        groups[ui.groupIdx],
        ui.groupIdx,
        false,
        animate
      );
      bindWorkbenchPanelActions(ch, groups, ui);
    }
  }

  function bindWorkbenchEvents(ch) {
    const groups = buildPromptGroups(ch);
    const ui = workbenchState.get(ch.id) || { groupIdx: 0, variantByGroup: {} };

    syncTabIndicator(true);

    const tabs = Array.from(chapterView.querySelectorAll("[data-wb-group]"));
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const idx = Number(tab.getAttribute("data-wb-group") || "0");
        if (state.viewAllSteps) {
          state.viewAllSteps = false;
          ui.groupIdx = idx;
          workbenchState.set(ch.id, ui);
          saveState();
          renderChapter();
          return;
        }
        if (idx === ui.groupIdx) return;
        ui.groupIdx = idx;
        workbenchState.set(ch.id, ui);
        updateActivePromptPanel(ch, groups, ui, true);
      });
      tab.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const nextIdx = (ui.groupIdx + dir + groups.length) % groups.length;
        ui.groupIdx = nextIdx;
        workbenchState.set(ch.id, ui);
        if (state.viewAllSteps) {
          state.viewAllSteps = false;
          saveState();
          renderChapter();
        } else {
          updateActivePromptPanel(ch, groups, ui, true);
        }
        const focused = chapterView.querySelector(`[data-wb-group="${nextIdx}"]`);
        if (focused) focused.focus();
      });
    });

    const viewToggle = document.getElementById("wbViewToggle");
    if (viewToggle) {
      viewToggle.addEventListener("click", () => {
        state.viewAllSteps = !state.viewAllSteps;
        saveState();
        renderChapter();
      });
    }

    bindWorkbenchPanelActions(ch, groups, ui);

    const shortcutBtn = document.getElementById("wbShortcutBtn");
    if (shortcutBtn) {
      shortcutBtn.addEventListener("click", () => {
        copyText(`Run Lab ${ch.id}`, `Copied "Run Lab ${ch.id}"`, shortcutBtn);
      });
    }

    const customizeBtn = document.getElementById("wbCustomizeBtn");
    if (customizeBtn) {
      customizeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setSettingsOpen(true, true);
      });
    }
  }

  function bindVerifyEvents(ch, totalCount) {
    chapterView.querySelectorAll("[data-verify-idx]").forEach((box) => {
      box.addEventListener("change", () => {
        const i = Number(box.getAttribute("data-verify-idx"));
        const cur = new Set(Array.isArray(state.checkedVerify[ch.id]) ? state.checkedVerify[ch.id] : []);
        if (box.checked) cur.add(i);
        else cur.delete(i);
        state.checkedVerify[ch.id] = Array.from(cur);
        saveState();
        const li = box.closest("li");
        if (li) li.classList.toggle("checked", box.checked);
        const counter = document.getElementById("verifySummaryCount");
        if (counter) counter.textContent = `${cur.size} / ${totalCount} checked`;
      });
    });
  }

  function bindFooterAndBreadcrumb(ch, prev, next) {
    const secBadge = document.getElementById("secOverviewBadge");
    if (secBadge) secBadge.addEventListener("click", () => navigateTo(`sec:${ch.sectionSlug}`));

    const handleDoneToggle = () => {
      toggleComplete(ch.id);
      renderChapter();
    };
    const topDoneBtn = document.getElementById("topDoneBtn");
    if (topDoneBtn) topDoneBtn.addEventListener("click", handleDoneToggle);
    const toggleDoneBtn = document.getElementById("toggleDoneBtn");
    if (toggleDoneBtn) toggleDoneBtn.addEventListener("click", handleDoneToggle);

    const prevBtn = document.getElementById("prevBtn");
    if (prevBtn && prev) prevBtn.addEventListener("click", () => navigateTo(prev.id));
    const nextBtn = document.getElementById("nextBtn");
    if (nextBtn && next) nextBtn.addEventListener("click", () => navigateTo(next.id));
  }

  window.addEventListener("resize", () => syncTabIndicator(true));

  // Initial render
  updateProgress();
  renderNav();
  renderChapter();
})();
