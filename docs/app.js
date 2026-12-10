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

  const manifest = window.LABS_MANIFEST;
  const chapterView = document.getElementById("chapterView");
  if (!manifest || !Array.isArray(manifest.sections)) {
    if (chapterView) {
      chapterView.innerHTML =
        '<div class="prose"><h2>Lab manifest not loaded</h2><p>Run <code>.\\scripts\\Build-DocsManifest.ps1</code> to build <code>docs/labs-data.js</code>.</p></div>';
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
  const lightboxEl = document.getElementById("lightbox");
  const lightboxMedia = document.getElementById("lightboxMedia");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const resetModal = document.getElementById("resetModal");
  const resetCancelBtn = document.getElementById("resetCancelBtn");
  const resetCopyAgentBtn = document.getElementById("resetCopyAgentBtn");
  const topbarResetBtn = document.getElementById("topbarResetBtn");

  // Toast
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  // Theme
  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      // Ignore storage restrictions
    }
    const attr = document.documentElement.getAttribute("data-theme");
    return attr === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    if (themeToggle && themeIcon) {
      const isDark = next === "dark";
      themeIcon.innerHTML = isDark ? SUN_SVG : MOON_SVG;
      const label = isDark ? "Switch to light mode" : "Switch to dark mode";
      themeToggle.setAttribute("aria-label", label);
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.title = label;
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // Ignore storage restrictions
      }
    }
  }

  applyTheme(getInitialTheme(), false);
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = cur === "dark" ? "light" : "dark";
      applyTheme(next, true);
      showToast(next === "dark" ? "Dark mode enabled" : "Light mode enabled");
    });
  }

  // Settings popover
  function updateSettingsIndicator() {
    if (!settingsDot) return;
    const isCustom =
      (state.envAlias || "").trim() !== defaultState.envAlias ||
      (state.solutionName || "").trim() !== defaultState.solutionName ||
      (state.publisherPrefix || "").trim() !== defaultState.publisherPrefix;
    settingsDot.hidden = !isCustom;
  }

  function setSettingsOpen(open, focusInput = false) {
    if (!settingsPopover || !settingsToggle) return;
    const next = Boolean(open);
    settingsPopover.hidden = !next;
    settingsToggle.setAttribute("aria-expanded", String(next));
    if (next && focusInput && envInput) {
      setTimeout(() => envInput.focus(), 10);
    }
  }

  if (settingsToggle) {
    settingsToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setSettingsOpen(settingsPopover.hidden);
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

  // Drawer
  function setDrawerOpen(open) {
    if (!sidebarEl) return;
    const isOpen = Boolean(open);
    sidebarEl.classList.toggle("open", isOpen);
    if (drawerBackdrop) drawerBackdrop.classList.toggle("open", isOpen);
    if (drawerToggle) drawerToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (drawerToggle) {
    drawerToggle.addEventListener("click", () =>
      setDrawerOpen(!sidebarEl.classList.contains("open"))
    );
  }
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawerOpen(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));

  if (brandHomeBtn) {
    brandHomeBtn.addEventListener("click", () => navigateTo("welcome"));
  }

  // Lightbox (mounts preview image element only when open)
  function openLightbox(src, alt) {
    if (!lightboxEl || !lightboxMedia) return;
    lightboxMedia.innerHTML = "";
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt || "";
    lightboxMedia.appendChild(img);
    if (lightboxCaption) lightboxCaption.textContent = alt || "";
    lightboxEl.classList.add("open");
    lightboxEl.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove("open");
    lightboxEl.setAttribute("aria-hidden", "true");
    if (lightboxMedia) lightboxMedia.innerHTML = "";
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxEl) {
    lightboxEl.addEventListener("click", (e) => {
      if (e.target === lightboxEl) closeLightbox();
    });
  }

  // Reset modal
  function openResetModal() {
    setSettingsOpen(false);
    if (!resetModal) return;
    resetModal.classList.add("open");
    resetModal.setAttribute("aria-hidden", "false");
    if (resetCopyAgentBtn) resetCopyAgentBtn.focus();
  }

  function closeResetModal() {
    if (!resetModal) return;
    resetModal.classList.remove("open");
    resetModal.setAttribute("aria-hidden", "true");
  }

  if (topbarResetBtn) topbarResetBtn.addEventListener("click", openResetModal);
  if (resetCancelBtn) resetCancelBtn.addEventListener("click", closeResetModal);
  if (resetCopyAgentBtn) {
    resetCopyAgentBtn.addEventListener("click", () => {
      copyText("Reset lab", 'Copied "Reset lab"');
      closeResetModal();
    });
  }
  if (resetModal) {
    resetModal.addEventListener("click", (e) => {
      if (e.target === resetModal) closeResetModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawerOpen(false);
      setSettingsOpen(false);
      closeLightbox();
      closeResetModal();
    }
  });

  // Inputs
  envInput.value = state.envAlias;
  solInput.value = state.solutionName;
  prefixInput.value = state.publisherPrefix;
  updateSettingsIndicator();

  [envInput, solInput, prefixInput].forEach((el) => {
    el.addEventListener("input", () => {
      state.envAlias = envInput.value;
      state.solutionName = solInput.value;
      state.publisherPrefix = prefixInput.value;
      saveState();
      updateSettingsIndicator();
      renderChapter();
    });
  });

  if (searchInput) {
    searchInput.value = state.search || "";
    searchInput.addEventListener("input", () => {
      state.search = searchInput.value;
      renderNav();
    });
  }

  // Utilities
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripMarkdown(str) {
    return String(str || "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .trim();
  }

  function cleanSectionTitle(title) {
    return String(title || "")
      .replace(/^Section\s+\d+\s*[·\-–—:]\s*/i, "")
      .trim();
  }

  function shortSidebarSectionTitle(title) {
    return cleanSectionTitle(title)
      .replace(/\s*\([^)]*\)\s*/g, " ")
      .replace(/\s*[—–-]\s*Copilot Managed Runtime$/i, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function truncateAtWord(str, maxLen) {
    const clean = String(str || "").trim();
    if (clean.length <= maxLen) return clean;
    const sliced = clean.slice(0, maxLen);
    const lastSpace = sliced.lastIndexOf(" ");
    return (lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).replace(/[,;:\-–—]+$/, "").trim() + "…";
  }

  function getActiveBaseDir() {
    if (state.activeId === "welcome") return "labs";
    if (typeof state.activeId === "string" && state.activeId.startsWith("sec:")) {
      return `labs/${state.activeId.slice(4)}`;
    }
    if (typeof state.activeId === "string" && state.activeId.startsWith("guide:")) {
      return `labs/${state.activeId.slice(6)}`;
    }
    const cur = allChapters.find((c) => c.id === state.activeId);
    return cur && cur.sectionSlug ? `labs/${cur.sectionSlug}` : "labs";
  }

  function formatInline(text, chapterLinks = false) {
    let s = escapeHtml(text);
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, rawUrl) => {
      let href = rawUrl;
      if (/^https?:\/\//i.test(rawUrl)) {
        href = rawUrl;
      } else if (/^\.\.\//.test(rawUrl)) {
        href = new URL(
          rawUrl,
          `https://github.com/${manifest.repoSlug}/blob/main/${getActiveBaseDir()}/`
        ).href;
      } else if (/\.md(?:#.*)?$/i.test(rawUrl)) {
        const base = rawUrl.startsWith("labs/") ? rawUrl : `${getActiveBaseDir()}/${rawUrl}`;
        href = `https://github.com/${manifest.repoSlug}/blob/main/${base}`;
      } else {
        return label;
      }
      if (chapterLinks) {
        const chapter = allChapters.find(
          (ch) => href === `https://github.com/${manifest.repoSlug}/blob/main/${ch.file}`
        );
        if (chapter) {
          return `<a class="callout-chapter-link" href="?lab=${encodeURIComponent(chapter.id)}" data-jump-lab="${escapeHtml(chapter.id)}">${label}</a>`;
        }
      }
      return `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
    });
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return s;
  }

  function parseTableCells(line) {
    return line
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((c) => c.trim());
  }

  function isTableSepLine(line) {
    return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line);
  }

  function renderMarkdownBlock(md, chapterLinks = false) {
    if (!md) return "";
    const lines = md.split(/\r?\n/);
    const blocks = [];
    let current = null;

    const flush = () => {
      if (current) {
        blocks.push(current);
        current = null;
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const rawLine = lines[i];
      const line = rawLine.trim();
      if (/^<details(?:\s+open)?>/i.test(line)) {
        flush();
        const isOpen = /\bopen\b/i.test(line);
        let summary = "See more";
        const innerLines = [];
        i++;
        while (i < lines.length && !/^<\/details>/i.test(lines[i].trim())) {
          const curTrim = lines[i].trim();
          const sumMatch = curTrim.match(/^<summary>(.*?)<\/summary>$/i);
          if (sumMatch && summary === "See more") {
            summary = sumMatch[1].trim();
          } else {
            innerLines.push(lines[i]);
          }
          i++;
        }
        blocks.push({ type: "details", summary, open: isOpen, body: innerLines.join("\n").trim() });
        continue;
      }
      if (/^```/.test(line)) {
        flush();
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) {
          codeLines.push(lines[i]);
          i++;
        }
        blocks.push({ type: "code", text: codeLines.join("\n") });
        continue;
      }
      if (!line) {
        flush();
        continue;
      }
      if (/^#{3,4}\s+/.test(line)) {
        flush();
        blocks.push({ type: "subhead", text: line.replace(/^#{3,4}\s+/, "") });
        continue;
      }
      if (line.includes("|") && i + 1 < lines.length && isTableSepLine(lines[i + 1].trim())) {
        flush();
        const headers = parseTableCells(line);
        const rows = [];
        i += 2;
        while (
          i < lines.length &&
          lines[i].trim().includes("|") &&
          !/^#{1,6}\s/.test(lines[i].trim())
        ) {
          rows.push(parseTableCells(lines[i].trim()));
          i++;
        }
        i--;
        blocks.push({ type: "table", headers, rows });
        continue;
      }
      if (/^>\s*/.test(line)) {
        const cleaned = line.replace(/^>\s*/, "");
        if (current && current.type === "quote") {
          current.lines.push(cleaned);
        } else {
          flush();
          current = { type: "quote", lines: [cleaned] };
        }
      } else if (/^[-*]\s+/.test(line)) {
        flush();
        current = { type: "ul-item", text: line.replace(/^[-*]\s+/, "") };
      } else if (/^\d+\.\s+/.test(line)) {
        flush();
        current = { type: "ol-item", text: line.replace(/^\d+\.\s+/, "") };
      } else if (current && current.type !== "quote") {
        current.text += " " + line;
      } else {
        flush();
        current = { type: "p", text: line };
      }
    }
    flush();

    const CALLOUT_LABELS = {
      TIP: { cls: "callout-tip", label: "Key takeaway" },
      IMPORTANT: { cls: "callout-important", label: "Important" },
      WARNING: { cls: "callout-warning", label: "Watch out" },
      CAUTION: { cls: "callout-caution", label: "Before you run this" },
      NOTE: { cls: "callout-note", label: "Note" },
    };

    let html = "";
    let listTag = null;
    const closeList = () => {
      if (listTag) {
        html += `</${listTag}>`;
        listTag = null;
      }
    };

    for (const b of blocks) {
      if (b.type === "details") {
        closeList();
        html += `
          <details class="md-details"${b.open ? " open" : ""}>
            <summary class="md-details-summary">${formatInline(b.summary)}</summary>
            <div class="md-details-body">${renderMarkdownBlock(b.body)}</div>
          </details>`;
      } else if (b.type === "code") {
        closeList();
        html += `<pre class="md-code"><code>${escapeHtml(b.text)}</code></pre>`;
      } else if (b.type === "subhead") {
        closeList();
        html += `<h4 class="md-subhead">${formatInline(b.text)}</h4>`;
      } else if (b.type === "quote") {
        closeList();
        const qLines = b.lines || [];
        const alertMatch = qLines.length
          ? qLines[0].match(/^\[!(TIP|IMPORTANT|WARNING|CAUTION|NOTE)\](?:\s+(.+))?$/i)
          : null;
        if (alertMatch) {
          const kind = alertMatch[1].toUpperCase();
          const meta = CALLOUT_LABELS[kind] || CALLOUT_LABELS.NOTE;
          const label = alertMatch[2] ? alertMatch[2].trim() : meta.label;
          const bodyMd = qLines.slice(1).join("\n").trim();
          html += `
            <div class="md-callout ${meta.cls}">
              <div class="md-callout-head">${formatInline(label)}</div>
              <div class="md-callout-body">${renderMarkdownBlock(bodyMd, kind === "CAUTION" || chapterLinks)}</div>
            </div>`;
        } else {
          html += `<blockquote class="md-callout callout-note"><div class="md-callout-body">${renderMarkdownBlock(qLines.join("\n"), chapterLinks)}</div></blockquote>`;
        }
      } else if (b.type === "table") {
        closeList();
        const headHtml = b.headers.map((h) => `<th>${formatInline(h)}</th>`).join("");
        const bodyHtml = b.rows
          .map((r) => `<tr>${r.map((cell) => `<td>${formatInline(cell)}</td>`).join("")}</tr>`)
          .join("");
        html += `<div class="table-wrap"><table class="md-table"><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`;
      } else if (b.type === "ul-item") {
        if (listTag !== "ul") {
          closeList();
          html += "<ul>";
          listTag = "ul";
        }
        html += `<li>${formatInline(b.text, chapterLinks)}</li>`;
      } else if (b.type === "ol-item") {
        if (listTag !== "ol") {
          closeList();
          html += "<ol>";
          listTag = "ol";
        }
        html += `<li>${formatInline(b.text, chapterLinks)}</li>`;
      } else {
        closeList();
        html += `<p>${formatInline(b.text, chapterLinks)}</p>`;
      }
    }
    closeList();
    return html;
  }

  function interpolate(text) {
    const env = (state.envAlias || "<YOUR_ENV_ALIAS>").trim() || "<YOUR_ENV_ALIAS>";
    const sol = (state.solutionName || "<YOUR_SOLUTION_NAME>").trim() || "<YOUR_SOLUTION_NAME>";
    const pfx = (state.publisherPrefix || "<YOUR_PREFIX>").trim() || "<YOUR_PREFIX>";
    return String(text || "")
      .replaceAll("<YOUR_ENV_ALIAS>", env)
      .replaceAll("<YOUR_SOLUTION_NAME>", sol)
      .replaceAll("<YOUR_PREFIX>", pfx);
  }

  function hasPlaceholders(text) {
    return /<YOUR_(?:ENV_ALIAS|SOLUTION_NAME|PREFIX)>/.test(String(text || ""));
  }

  async function copyText(text, label, buttonEl) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    showToast(label || "Copied");
    if (buttonEl) {
      const orig = buttonEl.getAttribute("data-orig-label") || buttonEl.textContent;
      buttonEl.setAttribute("data-orig-label", orig);
      buttonEl.textContent = "Copied";
      buttonEl.classList.add("copied");
      clearTimeout(buttonEl._copyTimer);
      buttonEl._copyTimer = setTimeout(() => {
        buttonEl.textContent = orig;
        buttonEl.classList.remove("copied");
      }, 1500);
    }
  }

  function updateProgress() {
    const doneCount = state.completed.length;
    const total = allChapters.length;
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

  // ── Sidebar Navigation ──────────────────────────────────────────────────────

  function renderNav() {
    const q = (state.search || "").toLowerCase().trim();
    navTree.innerHTML = "";

    if (manifest.welcome && (!q || "welcome overview intro tracks getting started".includes(q))) {
      const homeBtn = document.createElement("button");
      homeBtn.type = "button";
      homeBtn.className = `nav-home${state.activeId === "welcome" ? " active" : ""}`;
      homeBtn.textContent = "Overview";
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
          (ch.skills || "").toLowerCase().includes(q) ||
          sec.title.toLowerCase().includes(q)
        );
      });
      if (!matching.length) return;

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
        <span class="nav-group-title">${escapeHtml(shortSidebarSectionTitle(sec.title))}</span>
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
        ovBtn.textContent = "Section intro";
        ovBtn.addEventListener("click", () => navigateTo(secKey));
        metaRow.appendChild(ovBtn);

        if (sec.knowledge) {
          const guideKey = `guide:${sec.slug}`;
          const gdBtn = document.createElement("button");
          gdBtn.type = "button";
          gdBtn.className = `nav-meta-link${state.activeId === guideKey ? " active" : ""}`;
          gdBtn.textContent = "Knowledge guide";
          gdBtn.addEventListener("click", () => navigateTo(guideKey));
          metaRow.appendChild(gdBtn);
        }
        itemsWrap.appendChild(metaRow);
      }

      matching.forEach((ch) => {
        const isDone = state.completed.includes(ch.id);
        const row = document.createElement("div");
        row.className = `nav-row${ch.id === state.activeId ? " active" : ""}${isDone ? " done" : ""}`;

        const chk = document.createElement("button");
        chk.type = "button";
        chk.className = "nav-check";
        chk.setAttribute("role", "checkbox");
        chk.setAttribute("aria-checked", String(isDone));
        chk.setAttribute("aria-label", `Mark Lab ${ch.id} as ${isDone ? "incomplete" : "complete"}`);
        chk.textContent = isDone ? "✓" : "";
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
        link.innerHTML = `<span class="nav-id">${escapeHtml(ch.id)}</span><span class="nav-label">${escapeHtml(stripMarkdown(ch.title))}</span>`;
        link.addEventListener("click", () => navigateTo(ch.id));

        row.appendChild(chk);
        row.appendChild(link);
        itemsWrap.appendChild(row);
      });

      group.appendChild(itemsWrap);
      navTree.appendChild(group);
    });
  }

  // ── Visual Diagrams (Lab 3.3 & Knowledge Guides) ────────────────────────────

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
      <div class="flow-strip" aria-label="CMR end-to-end lifecycle">
        ${stages
          .map(
            (s) => `
          <div class="flow-step">
            <div class="flow-step-head"><span class="flow-step-num">${s.n}</span><strong>${s.t}</strong></div>
            <code class="flow-step-cmd">${s.cmd}</code>
            <span class="flow-step-sub">${s.sub}</span>
          </div>`
          )
          .join("")}
      </div>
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
      const stages = [
        { n: "1", t: "Copilot Cowork", cmd: "App skill (GA)", sub: "Describe in chat + M365 context" },
        { n: "2", t: "Copilot Code", cmd: "Frontier preview", sub: "Split Preview, Code & Canvas" },
        { n: "3", t: "Copilot Studio", cmd: "Apps (preview)", sub: "Q&A, Annotate & Data views" },
        { n: "4", t: "One portal", cmd: "managedapps.cloud.microsoft", sub: "Entra SSO + Pro-Dev handoff" },
      ];
      return renderFlowStrip(stages, "First-party CMR creation surfaces");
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
          { n: "30", t: "Days 0–30", cmd: "Learn & pilot", sub: "5–20 builders, weekly All apps review" },
          { n: "60", t: "Days 31–60", cmd: "Harden exceptions", sub: "Intake form, CSP Report-Only, sharing stance" },
          { n: "90", t: "Days 61–90", cmd: "Scale deliberately", sub: "Team env groups, offboarding, exec brief" },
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

  // ── Welcome View (calm, zero repetition) ────────────────────────────────────

  function renderWelcomeView() {
    const w = manifest.welcome;
    if (!w) {
      navigateTo(allChapters[0] ? allChapters[0].id : "1.1");
      return;
    }

    const firstCh = allChapters.find((c) => c.id === "1.1") || allChapters[0];
    const cliSec = manifest.sections.find((s) => s.slug.includes("cli-developer"));
    const howItWorksBlock = (w.blocks || []).find((b) => /^How It Works/i.test(b.heading || ""));
    const images = Array.isArray(w.images) ? w.images : [];
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${w.file}`;

    const trackRowsHtml = manifest.sections
      .map((sec) => {
        const num = String(sec.slug || "").slice(0, 2);
        const name = cleanSectionTitle(sec.title);
        const total = (sec.chapters || []).length;
        const done = (sec.chapters || []).filter((c) => state.completed.includes(c.id)).length;
        const cleanSummary = stripMarkdown(sec.summary || "");
        const firstSentence = cleanSummary.split(/(?<=[.!])\s+/)[0] || cleanSummary;
        const desc = truncateAtWord(firstSentence, 126);
        const statText = done > 0 ? `${done} of ${total} done` : `${total} ${total === 1 ? "lab" : "labs"}`;

        return `
          <button class="track-row" type="button" data-sec-slug="${escapeHtml(sec.slug)}">
            <span class="track-num">${escapeHtml(num)}</span>
            <span class="track-info">
              <span class="track-name">${escapeHtml(name)}</span>
              ${desc ? `<span class="track-desc">${escapeHtml(desc)}</span>` : ""}
            </span>
            <span class="track-stat">${escapeHtml(statText)}</span>
          </button>`;
      })
      .join("");

    chapterView.innerHTML = `
      <div class="page-meta-row">
        <span>Hands-on workbook</span>
        <span class="meta-time">${allChapters.length} chapters across ${manifest.sections.length} tracks</span>
      </div>
      <h1 class="page-title">Copilot Managed Runtime Lab</h1>
      <div class="page-lead">
        ${renderMarkdownBlock(interpolate(w.intro))}
      </div>
      <div class="hero-cta-row">
        <button id="welcomeStartBtn" class="btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)}</button>
        ${cliSec ? `<button id="welcomeCliBtn" class="btn-text" type="button">Jump to CLI developer track</button>` : ""}
      </div>

      <section class="canvas-section">
        <div class="canvas-section-head">
          <h2 class="section-h2">Choose a track</h2>
          <span class="section-sub">Each track is self-contained</span>
        </div>
        <div class="track-list">${trackRowsHtml}</div>
      </section>

      <div class="ref-list">
        ${
          howItWorksBlock
            ? `
          <details class="ref-item">
            <summary class="ref-summary">
              <span>How this lab works</span>
              <span class="ref-summary-meta"><span>4 steps</span>${CHEVRON_SVG}</span>
            </summary>
            <div class="ref-body prose">${renderMarkdownBlock(interpolate(howItWorksBlock.body), true)}</div>
          </details>`
            : ""
        }
        ${
          images.length
            ? `
          <details class="ref-item">
            <summary class="ref-summary">
              <span>Visual previews</span>
              <span class="ref-summary-meta"><span>${images.length} screenshots</span>${CHEVRON_SVG}</span>
            </summary>
            <div class="ref-body">${renderGalleryGrid(images)}</div>
          </details>`
            : ""
        }
      </div>

      <footer class="chapter-footer">
        <div class="footer-left"></div>
        <a class="footer-gh" href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View source on GitHub</a>
        <div class="footer-right"></div>
      </footer>
    `;

    const startBtn = document.getElementById("welcomeStartBtn");
    if (startBtn && firstCh) startBtn.addEventListener("click", () => navigateTo(firstCh.id));
    const cliBtn = document.getElementById("welcomeCliBtn");
    if (cliBtn && cliSec) cliBtn.addEventListener("click", () => navigateTo(`sec:${cliSec.slug}`));

    chapterView.querySelectorAll(".track-row").forEach((row) => {
      row.addEventListener("click", () => {
        const slug = row.getAttribute("data-sec-slug");
        if (slug) navigateTo(`sec:${slug}`);
      });
    });

    bindGalleryEvents();
    bindJumpLinks();
  }

  // ── Section Overview ────────────────────────────────────────────────────────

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
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${sec.readmeFile}`;

    const chaptersHtml = chapters
      .map((ch) => {
        const isDone = state.completed.includes(ch.id);
        return `
          <div class="track-ch-row${isDone ? " done" : ""}">
            <button class="nav-check chapter-check" type="button" data-check-id="${escapeHtml(ch.id)}" role="checkbox" aria-checked="${isDone}" aria-label="Mark ${ch.isGuide ? "Guide" : "Lab"} ${escapeHtml(ch.id)} as ${isDone ? "incomplete" : "complete"}">${isDone ? "✓" : ""}</button>
            <button class="track-ch-open" type="button" data-ch-id="${escapeHtml(ch.id)}">
              <span class="track-ch-left">
                <span class="track-ch-id">${escapeHtml(ch.id)}</span>
                <span class="track-ch-title">${escapeHtml(stripMarkdown(ch.title))}</span>
              </span>
              <span class="track-ch-time">${escapeHtml(ch.time || "")}</span>
            </button>
          </div>`;
      })
      .join("");

    const refBlocks = [];
    if (firstCh?.id === "3.1" && firstCh.prereq) {
      refBlocks.push({ title: "Prerequisites", body: renderMarkdownBlock(interpolate(firstCh.prereq), true) });
    }
    if (Array.isArray(sec.images) && sec.images.length) {
      refBlocks.push({
        title: "Visual previews",
        meta: `${sec.images.length} screenshot${sec.images.length > 1 ? "s" : ""}`,
        body: renderGalleryGrid(sec.images),
      });
    }
    (sec.introBlocks || []).forEach((b) => {
      if (b.heading && b.body) {
        refBlocks.push({
          title: b.heading,
          body: renderMarkdownBlock(interpolate(b.body), true),
        });
      }
    });

    chapterView.innerHTML = `
      <div class="page-meta-row">
        <div class="breadcrumb">
          <button id="crumbHome" class="crumb-btn" type="button">Overview</button>
          <span class="crumb-sep">/</span>
          <span>Section ${escapeHtml(String(sec.slug || "").slice(0, 2))}</span>
        </div>
        <span class="meta-time">${doneInSec} of ${chapters.length} done</span>
      </div>

      <h1 class="page-title">${escapeHtml(cleanSectionTitle(sec.title))}</h1>
      <div class="page-lead">${renderMarkdownBlock(interpolate(sec.intro || sec.summary), true)}</div>

      <div class="hero-cta-row">
        ${firstCh ? `<button id="startFirstChBtn" class="btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)}</button>` : ""}
        ${sec.knowledge ? `<button id="openKnowledgeBtn" class="btn-subtle" type="button">Read knowledge guide</button>` : ""}
      </div>

      <section class="canvas-section">
        <div class="canvas-section-head">
          <h2 class="section-h2">Chapters</h2>
          <span class="section-sub">${chapters.length} in this track</span>
        </div>
        <div class="chapter-list">${chaptersHtml}</div>
      </section>

      ${
        refBlocks.length
          ? `
        <div class="ref-list">
          ${refBlocks
            .map(
              (rb) => `
            <details class="ref-item">
              <summary class="ref-summary">
                <span>${escapeHtml(rb.title)}</span>
                <span class="ref-summary-meta">${rb.meta ? `<span>${escapeHtml(rb.meta)}</span>` : ""}${CHEVRON_SVG}</span>
              </summary>
              <div class="ref-body prose">${rb.body}</div>
            </details>`
            )
            .join("")}
        </div>`
          : ""
      }

      <footer class="chapter-footer">
        <div class="footer-left">
          ${prevSec ? `<button id="prevSecBtn" class="btn-text" type="button">Previous track</button>` : `<button id="backHomeBtn" class="btn-text" type="button">All tracks</button>`}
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

  // ── Knowledge Guide View ────────────────────────────────────────────────────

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

    const tocHtml =
      blocks.length > 2
        ? `
      <nav class="guide-toc" aria-label="Guide topics">
        <div class="guide-toc-head">
          <span>Topics in this guide</span>
          <button id="toggleAllDetailsBtn" class="btn-text-muted" type="button">Expand all details</button>
        </div>
        <div class="guide-toc-list">
          ${blocks
            .map((b, i) => {
              const title = String(b.heading || "").replace(/^\d+\.\s*/, "");
              return `<button type="button" class="guide-toc-link" data-guide-target="guide-sec-${i}"><span class="guide-toc-num">${String(i + 1).padStart(2, "0")}</span><span>${escapeHtml(title)}</span></button>`;
            })
            .join("")}
        </div>
      </nav>`
        : "";

    const blocksHtml = blocks
      .map((b, i) => {
        const cleanHeading = String(b.heading || "").replace(/^\d+\.\s*/, "");
        return `
          <section class="guide-block prose" id="guide-sec-${i}">
            <h3><span class="guide-num">${String(i + 1).padStart(2, "0")}</span><span>${formatInline(cleanHeading)}</span></h3>
            ${renderGuideVisual(sec.slug, b.heading)}
            ${renderMarkdownBlock(interpolate(b.body), true)}
          </section>`;
      })
      .join("");

    chapterView.innerHTML = `
      <div class="page-meta-row">
        <div class="breadcrumb">
          <button id="crumbSec" class="crumb-btn" type="button">${escapeHtml(cleanSectionTitle(sec.title))}</button>
          <span class="crumb-sep">/</span>
          <span>Knowledge guide</span>
        </div>
        <span class="meta-time">${blocks.length} topics</span>
      </div>

      <h1 class="page-title">${escapeHtml(k.title || "Knowledge guide")}</h1>
      <div class="page-lead">${renderMarkdownBlock(interpolate(k.intro || ""), true)}</div>

      <div class="hero-cta-row">
        ${firstCh ? `<button id="startFirstChBtn" class="btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)}</button>` : ""}
        <button id="backSecBtn" class="btn-text" type="button">Back to section overview</button>
      </div>

      ${tocHtml}
      ${Array.isArray(k.images) && k.images.length ? renderGalleryGrid(k.images) : ""}
      ${blocksHtml}

      <footer class="chapter-footer">
        <div class="footer-left">
          <button id="footerSecBtn" class="btn-text" type="button">Section overview</button>
        </div>
        <a class="footer-gh" href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View source on GitHub</a>
        <div class="footer-right">
          ${firstCh ? `<button id="footerStartBtn" class="btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)}</button>` : ""}
        </div>
      </footer>
    `;

    const crumbSec = document.getElementById("crumbSec");
    if (crumbSec) crumbSec.addEventListener("click", () => navigateTo(`sec:${sec.slug}`));
    const backSecBtn = document.getElementById("backSecBtn");
    if (backSecBtn) backSecBtn.addEventListener("click", () => navigateTo(`sec:${sec.slug}`));
    const footerSecBtn = document.getElementById("footerSecBtn");
    if (footerSecBtn) footerSecBtn.addEventListener("click", () => navigateTo(`sec:${sec.slug}`));
    const startFirstChBtn = document.getElementById("startFirstChBtn");
    if (startFirstChBtn && firstCh) startFirstChBtn.addEventListener("click", () => navigateTo(firstCh.id));
    const footerStartBtn = document.getElementById("footerStartBtn");
    if (footerStartBtn && firstCh) footerStartBtn.addEventListener("click", () => navigateTo(firstCh.id));

    bindGuideTocEvents();
    bindGalleryEvents();
    bindJumpLinks();
  }

  function bindGuideTocEvents() {
    chapterView.querySelectorAll(".guide-toc-link").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-guide-target");
        const el = targetId ? document.getElementById(targetId) : null;
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    const toggleAllBtn = document.getElementById("toggleAllDetailsBtn");
    if (toggleAllBtn) {
      let expanded = false;
      toggleAllBtn.addEventListener("click", () => {
        expanded = !expanded;
        chapterView.querySelectorAll(".md-details").forEach((d) => {
          d.open = expanded;
        });
        toggleAllBtn.textContent = expanded ? "Collapse all details" : "Expand all details";
      });
    }
  }

  // ── Prompt Grouping & Workbench ─────────────────────────────────────────────

  function buildPromptGroups(ch) {
    const rawList =
      Array.isArray(ch.prompts) && ch.prompts.length
        ? ch.prompts.map((p) => ({
            title: p.title || "Copy prompt",
            note: p.note || "",
            rawText: p.text || "",
          }))
        : ch.prompt
          ? [{ title: "Copy prompt", note: "", rawText: ch.prompt }]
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
      const m = /^(?:Step|Prompt)\s+(\d+)([A-Z])?\s*(?:\(Optional\))?\s*[—–-]\s*(.+)$/i.exec(cleanTitle);
      const isOptional = /\(optional\)/i.test(cleanTitle) || /^option\b/i.test(cleanTitle);

      if (m && m[2]) {
        const numKey = m[1];
        const letter = m[2].toUpperCase();
        const shortLabel = m[3].replace(/\s*\((?:Default|Optional)\)\s*/gi, "").trim();
        const isDefault = /\(default\)/i.test(cleanTitle);
        if (!byNum.has(numKey)) {
          const grp = {
            key: `step-${numKey}`,
            stepNum: numKey,
            tabLabel: `Step ${numKey}`,
            tooltip: "Choose one option",
            optional: false,
            isChoice: true,
            variants: [],
          };
          byNum.set(numKey, grp);
          groups.push(grp);
        }
        byNum.get(numKey).variants.push({
          choiceCode: `${numKey}${letter}`,
          choiceLabel: isDefault ? `${numKey}${letter} ${shortLabel} (Default)` : `${numKey}${letter} ${shortLabel}`,
          title: cleanTitle.replace(/\s*\(Optional\)\s*/gi, "").trim(),
          note: item.note,
          rawText: item.rawText,
          optional: isOptional,
        });
      } else {
        const stepNum = m ? m[1] : String(groups.length + 1);
        const actionTitle = m ? m[3].trim() : cleanTitle.replace(/\s*\(Optional\)\s*/gi, "").trim();
        groups.push({
          key: `g-${groups.length}`,
          stepNum,
          tabLabel: `Step ${stepNum}`,
          tooltip: actionTitle,
          optional: isOptional,
          isChoice: false,
          variants: [
            {
              choiceCode: "",
              choiceLabel: "",
              title: actionTitle,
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
        <div class="wb-tabs" role="tablist" aria-label="Prompt steps">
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
        </div>
        <button id="wbViewToggle" class="wb-view-toggle" type="button">
          ${viewAll ? "One step" : "Show all"}
        </button>
      </div>`
      : "";

    function renderGroupContent(g, gIdx, isAllMode) {
      const vIdx = ui.variantByGroup[g.key] || 0;
      const v = g.variants[vIdx] || g.variants[0];
      const livePrompt = interpolate(v.rawText);
      const hasNext = !isAllMode && gIdx < groups.length - 1;
      const hasPrev = !isAllMode && gIdx > 0;
      const counterLabel = g.optional
        ? "Optional"
        : multiGroup
          ? `Step ${gIdx + 1} of ${groups.length}`
          : "Single step";

      const choicesHtml =
        g.variants.length > 1
          ? `
        <div class="wb-choices" role="radiogroup" aria-label="Choose one option for step ${escapeHtml(g.stepNum)}">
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

      return `
        <div class="${isAllMode ? "wb-step-item" : "wb-body"}">
          <div class="wb-step-head">
            <h2 class="wb-step-title">${escapeHtml(interpolate(v.title))}</h2>
            <span class="wb-step-counter">${escapeHtml(counterLabel)}</span>
          </div>
          ${choicesHtml}
          ${v.note ? `<div class="wb-step-note">${renderMarkdownBlock(interpolate(v.note), true)}</div>` : ""}
          <pre class="prompt-pre">${escapeHtml(livePrompt)}</pre>
          <div class="wb-actions">
            <div class="wb-actions-left">
              <button
                class="btn-primary wb-copy-btn"
                type="button"
                data-copy-group="${gIdx}"
                data-copy-variant="${vIdx}"
              >Copy prompt</button>
            </div>
            <div class="wb-actions-right">
              ${hasPrev ? `<button class="btn-text-muted wb-prev-step" type="button" data-wb-goto="${gIdx - 1}">Previous step</button>` : ""}
              ${hasNext ? `<button class="btn-text wb-next-step" type="button" data-wb-goto="${gIdx + 1}">Next step</button>` : ""}
            </div>
          </div>
        </div>`;
    }

    const bodyHtml = viewAll
      ? `<div class="wb-step-list">${groups.map((g, i) => renderGroupContent(g, i, true)).join("")}</div>`
      : renderGroupContent(groups[ui.groupIdx], ui.groupIdx, false);

    const footerHtml = `
      <div class="wb-footer">
        <button id="wbShortcutBtn" class="btn-text-muted" type="button">Copy agent shortcut: Run Lab ${escapeHtml(ch.id)}</button>
        ${
          usesVars
            ? `<button id="wbCustomizeBtn" class="btn-text-muted" type="button">Customize values (${escapeHtml(state.envAlias || "default")})</button>`
            : ""
        }
      </div>`;

    return `<section class="workbench" aria-label="Prompt workbench">${railHtml}${bodyHtml}${footerHtml}</section>`;
  }

  // ── Chapter & Guide Rendering ───────────────────────────────────────────────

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

    // Concept / Best-Practice Guide chapters
    if (ch.isGuide) {
      const blocks = Array.isArray(ch.guideBlocks) ? ch.guideBlocks : [];
      const tocHtml =
        blocks.length > 2
          ? `
        <nav class="guide-toc" aria-label="Guide topics">
          <div class="guide-toc-head">
            <span>Topics</span>
            <button id="toggleAllDetailsBtn" class="btn-text-muted" type="button">Expand all details</button>
          </div>
          <div class="guide-toc-list">
            ${blocks
              .map((b, i) => {
                const title = String(b.heading || "").replace(/^\d+\.\s*/, "");
                return `<button type="button" class="guide-toc-link" data-guide-target="ch-guide-sec-${i}"><span class="guide-toc-num">${String(i + 1).padStart(2, "0")}</span><span>${escapeHtml(title)}</span></button>`;
              })
              .join("")}
          </div>
        </nav>`
          : "";

      const blocksHtml = blocks
        .map((b, i) => {
          const cleanHeading = String(b.heading || "").replace(/^\d+\.\s*/, "");
          return `
            <section class="guide-block prose" id="ch-guide-sec-${i}">
              <h3><span class="guide-num">${String(i + 1).padStart(2, "0")}</span><span>${formatInline(cleanHeading)}</span></h3>
              ${renderGuideVisual(ch.id, b.heading)}
              ${renderMarkdownBlock(interpolate(b.body), true)}
            </section>`;
        })
        .join("");

      chapterView.innerHTML = `
        <div class="page-meta-row">
          <div class="breadcrumb">
            <button id="secOverviewBadge" class="crumb-btn" type="button">${escapeHtml(cleanSectionTitle(ch.sectionTitle))}</button>
            <span class="crumb-sep">/</span>
            <span>Guide ${escapeHtml(ch.id)}</span>
          </div>
          <div class="meta-right">
            ${ch.time ? `<span class="meta-time">${escapeHtml(ch.time)}</span>` : ""}
            ${isDone ? '<span class="meta-done-tag">Read</span>' : ""}
          </div>
        </div>

        <h1 class="page-title">${escapeHtml(stripMarkdown(ch.title))}</h1>
        ${ch.intro ? `<div class="page-lead">${renderMarkdownBlock(interpolate(ch.intro), true)}</div>` : ""}

        ${tocHtml}
        ${Array.isArray(ch.guideImages) && ch.guideImages.length ? renderGalleryGrid(ch.guideImages) : ""}
        ${blocksHtml}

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

      bindGuideFooterAndToc(ch, prev, next);
      bindGuideTocEvents();
      bindGalleryEvents();
      bindJumpLinks();
      return;
    }

    // Hands-On Lab Chapter
    const checkedSet = new Set(
      Array.isArray(state.checkedVerify[ch.id]) ? state.checkedVerify[ch.id] : []
    );

    const refSections = [];
    if (ch.prereq) {
      refSections.push({
        title: "Prerequisites",
        body: renderMarkdownBlock(interpolate(ch.prereq), true),
      });
    }
    if (ch.lifecycle) {
      refSections.push({
        title: "Lifecycle and command reference",
        body: `${ch.id === "3.3" ? renderCmrGitLifecycleVisual() : ""}${renderMarkdownBlock(interpolate(ch.lifecycle), true)}`,
      });
    }
    if (ch.howItWorks) {
      const skillsLine = ch.skills
        ? `<p class="skills-caption"><strong>Skills and tools:</strong> ${formatInline(ch.skills)}</p>`
        : "";
      refSections.push({
        title: "How it works",
        body: `${skillsLine}${renderMarkdownBlock(interpolate(ch.howItWorks), true)}`,
      });
    }
    if (Array.isArray(ch.previewImages) && ch.previewImages.length) {
      refSections.push({
        title: "Visual preview",
        meta: `${ch.previewImages.length} screenshot${ch.previewImages.length > 1 ? "s" : ""}`,
        body: renderGalleryGrid(ch.previewImages),
      });
    }
    if (ch.expect) {
      refSections.push({
        title: "What to expect and approvals",
        body: renderMarkdownBlock(interpolate(ch.expect), true),
      });
    }
    if (ch.troubleshoot) {
      refSections.push({
        title: "Troubleshooting",
        body: renderMarkdownBlock(interpolate(ch.troubleshoot), true),
      });
    }

    chapterView.innerHTML = `
      <div class="page-meta-row">
        <div class="breadcrumb">
          <button id="secOverviewBadge" class="crumb-btn" type="button">${escapeHtml(cleanSectionTitle(ch.sectionTitle))}</button>
          <span class="crumb-sep">/</span>
          <span>Lab ${escapeHtml(ch.id)}</span>
        </div>
        <div class="meta-right">
          ${ch.time ? `<span class="meta-time">${escapeHtml(ch.time)}</span>` : ""}
          ${isDone ? '<span class="meta-done-tag">Completed</span>' : ""}
        </div>
      </div>

      <h1 class="page-title">${escapeHtml(stripMarkdown(ch.title))}</h1>

      ${ch.goal ? `<div class="page-lead">${renderMarkdownBlock(interpolate(ch.goal), true)}</div>` : ""}

      ${
        ch.studioPrep
          ? `
        <aside class="prep-callout prose">
          <h2 class="prep-callout-title">One-time studio prep</h2>
          ${renderMarkdownBlock(interpolate(ch.studioPrep), true)}
          ${Array.isArray(ch.studioPrepImages) && ch.studioPrepImages.length ? renderGalleryGrid(ch.studioPrepImages) : ""}
        </aside>`
          : ""
      }

      ${renderWorkbench(ch)}

      ${
        Array.isArray(ch.verifyItems) && ch.verifyItems.length
          ? `
        <section class="canvas-section">
          <div class="canvas-section-head">
            <h2 class="section-h2">Verify it worked</h2>
            <span class="section-sub">${checkedSet.size} of ${ch.verifyItems.length} checked</span>
          </div>
          <ul class="checklist">
            ${ch.verifyItems
              .map((item, i) => {
                const isChecked = checkedSet.has(i);
                return `
                  <li class="${isChecked ? "checked" : ""}">
                    <input type="checkbox" id="chk_${i}" data-verify-idx="${i}" ${isChecked ? "checked" : ""} />
                    <label for="chk_${i}">${formatInline(interpolate(item), true)}</label>
                  </li>`;
              })
              .join("")}
          </ul>
        </section>`
          : ""
      }

      ${
        refSections.length
          ? `
        <div class="ref-list" aria-label="Reference details">
          ${refSections
            .map(
              (rs) => `
            <details class="ref-item">
              <summary class="ref-summary">
                <span>${escapeHtml(rs.title)}</span>
                <span class="ref-summary-meta">${rs.meta ? `<span>${escapeHtml(rs.meta)}</span>` : ""}${CHEVRON_SVG}</span>
              </summary>
              <div class="ref-body prose">${rs.body}</div>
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
    bindVerifyEvents(ch);
    bindGuideFooterAndToc(ch, prev, next);
    bindGalleryEvents();
    bindJumpLinks();
  }

  function bindWorkbenchEvents(ch) {
    const groups = buildPromptGroups(ch);
    const ui = workbenchState.get(ch.id) || { groupIdx: 0, variantByGroup: {} };

    chapterView.querySelectorAll("[data-wb-group]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const idx = Number(tab.getAttribute("data-wb-group") || "0");
        state.viewAllSteps = false;
        ui.groupIdx = idx;
        workbenchState.set(ch.id, ui);
        saveState();
        renderChapter();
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

    chapterView.querySelectorAll("[data-wb-choice-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const gKey = btn.getAttribute("data-wb-choice-group");
        const oIdx = Number(btn.getAttribute("data-wb-choice-idx") || "0");
        ui.variantByGroup[gKey] = oIdx;
        workbenchState.set(ch.id, ui);
        renderChapter();
      });
    });

    chapterView.querySelectorAll("[data-wb-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetIdx = Number(btn.getAttribute("data-wb-goto") || "0");
        ui.groupIdx = Math.max(0, Math.min(groups.length - 1, targetIdx));
        workbenchState.set(ch.id, ui);
        renderChapter();
      });
    });

    chapterView.querySelectorAll(".wb-copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const gIdx = Number(btn.getAttribute("data-copy-group") || "0");
        const vIdx = Number(btn.getAttribute("data-copy-variant") || "0");
        const grp = groups[gIdx];
        const variant = grp && (grp.variants[vIdx] || grp.variants[0]);
        if (!variant) return;
        const text = interpolate(variant.rawText);
        const label =
          groups.length > 1
            ? `Copied Lab ${ch.id} step ${grp.stepNum}`
            : `Copied Lab ${ch.id} prompt`;
        copyText(text, label, btn);
      });
    });

    const shortcutBtn = document.getElementById("wbShortcutBtn");
    if (shortcutBtn) {
      shortcutBtn.addEventListener("click", () => {
        copyText(`Run Lab ${ch.id}`, `Copied "Run Lab ${ch.id}"`);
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

  function bindVerifyEvents(ch) {
    chapterView.querySelectorAll("[data-verify-idx]").forEach((input) => {
      input.addEventListener("change", () => {
        const idx = Number(input.getAttribute("data-verify-idx"));
        const cur = new Set(
          Array.isArray(state.checkedVerify[ch.id]) ? state.checkedVerify[ch.id] : []
        );
        if (input.checked) cur.add(idx);
        else cur.delete(idx);
        state.checkedVerify[ch.id] = Array.from(cur);
        saveState();
        const li = input.closest("li");
        if (li) li.classList.toggle("checked", input.checked);
        const sub = chapterView.querySelector(".canvas-section .section-sub");
        if (sub && Array.isArray(ch.verifyItems)) {
          sub.textContent = `${cur.size} of ${ch.verifyItems.length} checked`;
        }
      });
    });
  }

  function bindGuideFooterAndToc(ch, prev, next) {
    const secBadge = document.getElementById("secOverviewBadge");
    if (secBadge) secBadge.addEventListener("click", () => navigateTo(`sec:${ch.sectionSlug}`));
    const toggleDoneBtn = document.getElementById("toggleDoneBtn");
    if (toggleDoneBtn) {
      toggleDoneBtn.addEventListener("click", () => {
        toggleComplete(ch.id);
        renderChapter();
      });
    }
    const prevBtn = document.getElementById("prevBtn");
    if (prevBtn && prev) prevBtn.addEventListener("click", () => navigateTo(prev.id));
    const nextBtn = document.getElementById("nextBtn");
    if (nextBtn && next) nextBtn.addEventListener("click", () => navigateTo(next.id));
  }

  updateProgress();
  renderNav();
  renderChapter();
})();
