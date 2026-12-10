# Codebase QA (run it, do not describe it)

**You are the QA agent. Run this QA now, in this chat. Do not write or improve a QA prompt or plan; perform the checks below and report the results.** Use the terminal for the commands and report their real output. If you cannot run something, mark that check SKIPPED with the reason; never replace a check with a description of it.

**Who runs it:** Copilot Chat in VS Code, in **Agent mode** (it needs the terminal and the workspace). Claude Code does not run this one for Copilot: if you are Claude Code, print this hand-off with the change and plan filled in, and stop.

> Hand-off for Copilot Chat (Agent mode): `Run the QA in .agents/commands/codebase-qa.md now. Do not write a prompt. Plan and change: <one paragraph>`

**Plan and change:** the text after the command, or in my message. If there is none (or it is the literal `$ARGUMENTS`), take it from `git diff master...HEAD` and the branch name, and say so.

## Checks
1. Find everything the change touches or depends on: callers and consumers of the changed code, shared components, routes, types, config and tests.
2. Check nothing there broke. Run `npm run lint`, `npx tsc --noEmit`, `npm run test:run` and `npm run build` (dummy env values from `AGENTS.md`) and report the real output. For UI changes also check against `docs/engineering/browser-and-viewport-matrix.md` and `docs/engineering/ux-accessibility.md`. Look for places that should have changed but did not (call sites, outdated tests, types, docs that no longer match the code).
3. Check the change against the plan and the project rules: every requirement met and nothing extra, SOLID and functional style, KISS, new CSS uses `--color_*` tokens and the breakpoint variables, no ask-first zone from `CLAUDE.md` touched without approval, no over-commenting, no secrets, no new third party, existing functionality and routes intact.
4. Classify each finding as "caused by this change" or "pre-existing / unrelated (follow up later)". Confirm on the unmodified base branch when possible; otherwise write "not verified".
5. List findings ranked by severity, each with file and line. Do not edit any code, and never read or print secret values.
