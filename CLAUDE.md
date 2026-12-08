# Claude Code workspace instructions

Read and follow [`AGENTS.md`](AGENTS.md) and
[`skills/lab-navigator/SKILL.md`](skills/lab-navigator/SKILL.md) before guiding
a learner through these labs.

Treat short prompts (*"Start lab"*, *"Continue lab"*, *"Lab status"*,
*"Reset lab"*, *"Run Lab 1.3"*) and pasted chapter prompts as immediate triggers
for `lab-navigator`: open/link the active chapter Markdown guide so the learner
can read what each step does and which installed skills run, resume saved
progress across days/worktrees from
`~/.copilot/copilot-managed-runtime-lab-state.json`, delegate all real
implementation work to the installed official `copilot-managed-runtime` skills
(never substituting Power Apps Code Apps / `pa` CLI), and after each verified
chapter always output the **full, personalized Copy Prompt** for the next
chapter (never an opaque `Next step` box). Always confirm before executing
`"Reset lab"` (*"Progress from labs will be removed."*).
