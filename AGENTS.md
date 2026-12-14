# Repository instructions

Read and follow `CLAUDE.md` before changing this repository. Its instructions apply to the entire repository, including the section **主題美術與設計品質鐵則（整個 repo 適用）**. Visual acceptance is separate from functional checks; use actual rendered sizes and visible motion evidence. For `event/` work, also read `.claude/skills/event-workflow/SKILL.md`.

For every character or mascot animation task, read and follow `.claude/skills/character-motion-rabbit/SKILL.md`. Respect the current event’s production method. For Christmas Star anticipation, follow the user’s December 7 direction to use the original Rabbit whole-pose bidirectional optical-flow process. Use the verified Rabbit source for its historical workflow; do not substitute detached limb rigs or static-image micro-motion and claim the same process. Record native pose count separately from interpolated output frames.

Do not delegate to subagents unless the user explicitly authorizes delegation for the current task.

Read and follow `docs/ASSET_STANDARD.md` before adding, moving, replacing, or removing any art/media. Use `ASSET_MANIFEST.json` and `docs/ASSETS.md` for IDs, purposes and specifications; run `python3 tools/assets.py check`. Respect recorded public/runtime path contracts and existing deployment roots; do not create fake assets or empty media directories.

Before starting work, read `HANDOFF.md` for project status, branch/deployment contracts, and Codex/Claude collaboration. Update its work log, validation evidence, blockers, and next steps at the end of each task.

All work follows the central-core + six-department process in `docs/DEPARTMENTS.md` (central core splits the request into modules and work orders; departments: design system, layout, interaction/function, art incl. GPT image hand-off, content/i18n, QA). QA must independently re-check before anything is reported done. The same process applies to all four mootech-asia repos.
