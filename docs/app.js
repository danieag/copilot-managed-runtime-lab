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

  const SURFACES = {
    cowork:  { label: "Cowork",         cls: "sf-cowork",  url: "https://m365.cloud.microsoft/",                hint: "Open Microsoft 365 Copilot Cowork" },
    code:    { label: "Code",           cls: "sf-code",    url: "https://m365.cloud.microsoft/",                hint: "Open Microsoft 365 Copilot Code (Frontier)" },
    studio:  { label: "Copilot Studio", cls: "sf-studio",  url: "https://copilotstudio.microsoft.com/",         hint: "Open Microsoft Copilot Studio" },
    cli:     { label: "CLI",            cls: "sf-cli",     url: "",                                             hint: "Run in GitHub Copilot or Claude Code with global ms CLI" },
    ppac:    { label: "PPAC",           cls: "sf-ppac",    url: "https://admin.powerplatform.microsoft.com/",   hint: "Open Power Platform Admin Center" },
    mac:     { label: "MAC",            cls: "sf-mac",     url: "https://admin.microsoft.com/",                 hint: "Open Microsoft 365 Admin Center" },
    lovable: { label: "Lovable",        cls: "sf-lovable", url: "https://lovable.dev/",                         hint: "Open Lovable workspace" },
    portal:  { label: "CMR Portal",     cls: "sf-portal",  url: "https://managedapps.cloud.microsoft/",         hint: "Open unified CMR portal (managedapps.cloud.microsoft)" },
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
    const clean = String(href || "").split("#")[0].replace(/^\.\//, "");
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

  function formatInline(str) {
    const tokens = [];
    const stash = (html) => {
      const idx = tokens.length;
      tokens.push(html);
      return `\u0000${idx}\u0000`;
    };

    let s = String(str || "");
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
      const prevHtml = btn.innerHTML;
      btn.innerHTML = `${CHECK_SVG}<span>Copied</span>`;
      setTimeout(() => {
        btn.innerHTML = prevHtml;
      }, 1500);
    }
  }

  function renderSurfaceButton(key, opts) {
    const sf = SURFACES[key];
    if (!sf) return "";
    const compact = Boolean(opts && opts.compact);
    const jumpLab = opts && opts.jumpLab;
    if (jumpLab) {
      return `<button type="button" class="surface-btn ${sf.cls}" data-jump-lab="${escapeHtml(jumpLab)}" title="${escapeHtml(opts.title || sf.hint)}"><span class="surface-dot" aria-hidden="true"></span><span>${escapeHtml(sf.label)}</span></button>`;
    }
    if (compact) {
      return `<span class="surface-btn compact ${sf.cls}" title="${escapeHtml(sf.hint)}"><span class="surface-dot" aria-hidden="true"></span><span>${escapeHtml(sf.label)}</span></span>`;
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
      link.addEventListener("click", (e) => {
        const target = link.getAttribute("data-jump-lab");
        if (target) {
          e.preventDefault();
          navigateTo(target);
        }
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
        const rawAction = m
          ? m[3].replace(/\s*\(Paste in[^)]*\)\s*/gi, "").trim()
          : cleanTitle
              .replace(/^Personalized Copy Prompt$/i, "Copy and run this prompt")
              .replace(/\s*\(Optional\)\s*/gi, "")
              .trim();
        groups.push({
          key: `g-${groups.length}`,
          stepNum: String(num),
          tabLabel: `Prompt ${num}`,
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
        ? `Prompt ${gIdx + 1} of ${groups.length}`
        : "Prompt";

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

    // Hands-On Lab Chapter: Simple explanation -> Prompt Box -> All collapsed sections (Screenshots last)
    const checkedSet = new Set(
      Array.isArray(state.checkedVerify[ch.id]) ? state.checkedVerify[ch.id] : []
    );
    const verifyItems = Array.isArray(ch.verifyItems) ? ch.verifyItems : [];
    const allScreenshots = dedupeImages(ch.previewImages, ch.studioPrepImages);

    const refSections = [];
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
    if (ch.howItWorks || ch.lifecycle) {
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

      ${renderSurfaceBar(CHAPTER_SURFACES[ch.id], "Run in:")}

      ${renderWorkbench(ch)}

      ${
        refSections.length
          ? `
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

    bindWorkbenchEvents(ch);
    bindVerifyEvents(ch, verifyItems.length);
    bindFooterAndBreadcrumb(ch, prev, next);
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
