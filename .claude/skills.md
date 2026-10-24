# Project skills and reviewer

## Safe project changes
- Definition: [skills/sitegen-change/SKILL.md](skills/sitegen-change/SKILL.md).
- Purpose: trace affected code, preserve product/data contracts, implement focused fixes, and verify outcomes.
- Use for builder, image, template, publishing, payment, API, or bot changes.
- In Claude Code, invoke `/sitegen-change` with the task, or request the workflow in natural language.
- Other tools may read the skill file directly; automatic discovery depends on the tool.

## Read-only project review
- Definition: [agents/reviewer.md](agents/reviewer.md).
- Purpose: inspect code and report prioritized, evidence-backed findings without editing files.
- In Claude Code, ask to use the `sitegen-reviewer` agent for the selected scope.
- The reviewer has file-inspection tools, not a shell. It proposes verification commands and cannot claim to have executed tests.
- The implementing agent runs approved checks and can request a follow-up review.

## Maintaining this guidance
- Keep shared policy in [AGENTS.md](../AGENTS.md), not duplicated in every skill.
- Put reusable procedures in `skills/<name>/SKILL.md` with `name` and `description` frontmatter.
- Keep project facts and test commands in [architecture.md](architecture.md) and [testing.md](testing.md).
- Illustrative review-only scenarios are stored in [evals.json](skills/sitegen-change/evals/evals.json). They are proposed skill checks, not evidence of completed agent benchmarks.
- Do not add hooks or permission overrides as part of documentation maintenance.
