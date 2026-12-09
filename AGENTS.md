# Agent instructions

This repository contains **hands-on labs dedicated to Microsoft Copilot Managed
Runtime (CMR)** — testing Microsoft's official
[Copilot Managed Runtime plugin](https://github.com/microsoft/Copilot-Managed-Runtime)
(`@microsoft/cmr-cli` / `ms` CLI), optional `msagent` CLI, and full Maker,
Lovable, Developer, Admin & Governance, and Field Notes tracks in **GitHub
Copilot** (desktop app, VS Code, or CLI) or **Claude Code**.

It is a companion lab repo to
[`danieag/power-platform-cmr-setup`](https://github.com/danieag/power-platform-cmr-setup)
and
[`danieag/power-platform-cmr-labs`](https://github.com/danieag/power-platform-cmr-labs).

## Natural-language entry for learners

Most learners open this folder and paste either a short command or a chapter's
copyable prompt. Whenever the user sends a short lab-navigation prompt—such as
*"Start lab"*, *"Open lab guide"*, *"Begin labs"*, *"Next step"*, *"Continue
lab"*, *"Where am I?"*, *"Lab status"*, *"Reset lab"*, *"Run Lab 1.3"*, or
*"Jump to Section 1"*:

1. Load and follow `skills/lab-navigator/SKILL.md` immediately.
2. Check whether `~/.copilot/copilot-managed-runtime-lab-state.json` exists
   (Windows: `%USERPROFILE%\.copilot\copilot-managed-runtime-lab-state.json`) —
   this is the single authoritative local state file shared across sessions and
   worktrees (never mirror or create a separate `.lab-state.json` in the repo).
3. **Immediately open the interactive guide in the Copilot side pane on Turn 1**
   *(before asking any preflight questions)* whenever the `open_canvas` tool
   (`canvasId: "browser"`) is available:
   - Call `open_canvas` with `canvasId: "browser"`,
     `instanceId: "cmr-labs-guide-portal"`, and `input.url`:
     - **First-time learner (no saved state yet, `"Start lab"` / `"Open lab guide"`):**
       `https://danieag.github.io/copilot-managed-runtime-lab/?view=welcome`
     - **Resuming saved state (`"Start lab"` / `"Continue lab"` / `"Lab status"`):**
       `https://danieag.github.io/copilot-managed-runtime-lab/?lab=<currentChapter>&env=<envAlias>&sol=<solutionName>&prefix=<publisherPrefix>&done=<completedIdsOrRanges>`
     - **Explicit chapter jump (`"Run Lab X.Y"`):** target `?lab=X.Y` with any
       saved `env`/`sol`/`prefix`/`done` params.
   - This GitHub Pages portal is **100% public and unauthenticated**, so opening
     it in Copilot's embedded `browser` canvas is always safe (still never use
     the embedded `browser` canvas for authenticated Microsoft / Power Platform
     logins or live CMR apps). In hosts without `open_canvas` (VS Code, CLI,
     Claude Code), print the clickable URL instead.
4. Proceed with the requested command:
   - If the user says **"Reset lab"**, ALWAYS ask for explicit confirmation
     first (*"Progress from labs will be removed."*), then delete
     `~/.copilot/copilot-managed-runtime-lab-state.json` (plus any legacy
     `.lab-state.json` if present, without touching cloud CMR or Power
     Platform resources) and refresh `cmr-labs-guide-portal` with
     `?view=welcome&reset=1`.
   - If no saved state exists yet, ask which track the learner wants to start
     with (defaulting to **Section 1 · Maker Track** at **Lab 1.1**, or jumping
     straight to **Section 2 · Lovable**, **Section 3 · CLI Developer**,
     **Section 4 · Admin & Governance**, or **Section 5 · Field Notes** if
     requested) and recommend the section's short `KNOWLEDGE.md` guide first.
   - If saved state exists, read `envAlias`, `environmentUrl`, `environmentId`,
     `solutionName`, `publisherPrefix`, `routingMode`, and `completedChapters`
     from `~/.copilot/copilot-managed-runtime-lab-state.json` and substitute
     `<YOUR_ENV_ALIAS>`, `<YOUR_SOLUTION_NAME>`, and `<YOUR_PREFIX>`
     automatically into the chapter's prompt.
5. **Never bypass or reimplement the installed official plugins.** Always hand
   off cleanly to the installed `copilot-managed-runtime` skills (`/create-app`,
   `/init-app`, `/dev`, `/list-connectors`, `/add-dataverse`,
   `/add-office365-users`, `/add-office365`, `/add-teams`, `/add-backend`,
   `/state`, `/play`, `/deploy`, `/share`, `/share-link`, `/list-apps`,
   `/add-workiq`, `/add-mcscopilot`, `/add-data-source`, `/troubleshoot`,
   `/report-issue`, `/delete-app`). Never substitute Power Apps Code Apps
   (`pa` CLI / `power.config.json`) for CMR (`ms` CLI / `ms.config.json`).
6. **Preserve all safety and approval gates.** Confirm before creating/deleting
   CMR apps, deploying to live, modifying sharing/links, importing starter
   solutions, or running billable cloud agent evaluations. Never commit local
   state files, tokens, personal identities, tenant IDs, or private environment
   URLs into the repository.
7. **Keep local build artifacts isolated.** When a lab scaffolds or clones a
   local app or agent project, place it inside `workspaces/<lab-slug>/` (which
   is gitignored) so the lab documentation repo stays clean.
8. **After each verified chapter:** update
   `~/.copilot/copilot-managed-runtime-lab-state.json`, update the side-pane
   `browser` canvas (`cmr-labs-guide-portal`) to the next chapter's URL
   (`https://danieag.github.io/copilot-managed-runtime-lab/?lab=<nextId>&env=...&sol=...&prefix=...&done=<completedIds>`)
   when `open_canvas` is available, report what was verified, and present both:
   - Clickable Markdown link(s) to open the next chapter's guide (and Section
     `README.md` when starting a new section), and
   - The **full, personalized copyable prompt** for the next chapter (pre-filled
     with the learner's exact environment, solution, and prefix — **never** a
     bare opaque `Next step` box as the main handoff!).

## Maintaining this repository

- Markdown files under `labs/` are the single source of truth for chapter copy
  prompts and navigation.
- Mirror `skills/lab-navigator/SKILL.md` identically into
  `.github/skills/lab-navigator/SKILL.md` and
  `.claude/skills/lab-navigator/SKILL.md`.
- After editing any chapter under `labs/`, regenerate `docs/labs-data.js` with
  `.\scripts\Build-DocsManifest.ps1` and validate everything with
  `.\scripts\Test-Labs.ps1`.
- Never commit real environment URLs, tenant IDs, account emails, tokens, or
  local state files.
