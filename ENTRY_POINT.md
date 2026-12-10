# ENTRY_POINT.md

Interactive session, started automatically for every work request (`AGENTS.md`, Session start); no trigger phrase needed.

**Route first.** Read my message in natural language and match it to a row of the table below. Do the preflight (read-only), then. Until phase 1 starts, begin every reply with `Routing · waiting for: <what you need>` (never `Phase 1/10` before a requirement exists):

- **One clear match:** say one line, `Reading this as: <row #, name>. Say a number to change it.`, then continue with that row's "Then" column: the Q2 questions I have not already answered, or its first phase. Do not ask Q1.
- **Spans several rows** (for example a UI change plus a dependency security update): say so, list the rows, and recommend one change per session, one PR each, with the order. Ask which to start with, as options; offer "both in one session" **only** when one cannot ship without the other (for example a UI change that needs a new dependency); otherwise offer just the separate sessions, one option per change. Stop.
- **No clear match, or too vague:** show the Q1 table and ask which row. Stop.
- Never skip a gate because the match was automatic. Nothing is edited before "implementation" begins in phase 4 and its earlier gates pass; routing only chooses the path.
- Do not re-ask what my message already answered (requirement source, areas, browser scope).

How to ask: one question at a time, as numbered options with `AskUserQuestion`. If that tool is unavailable, print the numbered options as text, **end your turn**, and wait for my reply. Never answer your own question. Load only the files my answers point to.

Where things are: skills `.agents/skills/<name>/SKILL.md`, roles `.agents/agents/<name>.md`, commands `.agents/commands/<name>.md`. If a skill or command is not registered (`.claude/` links missing), read the file directly and tell me once how to link it (`docs/README.md`).

## Preflight (before routing, silently, read-only)

1. `git branch --show-current`: if it is `master`, `production` or `development`, stop and ask me to create a feature branch. If it is the docs branch `chore/add-ai-engineering-docs` and the task is not about the docs, ask me for a new branch.
2. `git status --short`: if the tree is dirty, tell me and ask whether to continue.

## Q1. What do you want? (the routing table; show it only when the request is unclear)

| # | I want to | Then |
| --- | --- | --- |
| 1 | Build something new (route, feature, debugger mode) | Q2, then phases 1 to 10 |
| 2 | Fix a bug or tweak one component | Q2, then phases 1+2 together, 4 to 10; bug: failing test first |
| 3 | Change a typo, copy or link | Goal and done check in two lines, then phases 4, 5, 6, 9, 10 |
| 4 | Redesign or re-theme | Load skill `redesign-microsite`; Q2; phases 1 to 10 plus an ADR (`add-adr`) |
| 5 | Remove legacy or unused code | Q2, then phases 1 to 10 for **this one change**. No audit: in phase 2 prove each file is unused (imports, `next.config`, `tsconfig`, ESLint, workflows, `vercel.json`, README, docs) and list the files. Legacy files and dependencies are ask-first zones; dependencies are a separate change |
| 6 | Upgrade a dependency or Node, or run a health check (audit) | Load skill `maintenance-audit`; ask-first zones: stop and ask |
| 7 | Triage dependency PRs (Dependabot) | Read-only `gh`: `pr list`, `pr view`, `pr diff`, `pr checks`, `run view`. Per PR: package, version jump (flag majors), files changed, overlap with other PRs bumping the same packages, whether the app uses the package (`npm ls`, imports), lockfile `resolved` URLs still `registry.npmjs.org`, age of the CI result. `test` is the meaningful check: `Deploy-Preview` fails on every Dependabot PR because the Vercel token secret is not available to Dependabot, so it is noise. Output a table: merge, don't merge or close, with evidence. Never merge, close, approve or comment; `package.json` and the lockfile are ask-first, so I act |
| 8 | Handle a CI failure | I paste the raw log; `/ci-failure`; Vercel install error: `fix-vercel-npm-e401`; Semgrep or Copilot findings: `fix-semgrep-findings` |
| 9 | Handle PR review comments | Load skill `address-pr-review` |
| 10 | QA or review a change that already exists | Phase 5 or 7: `/qa-plan`, `/codebase-qa`, `/review-diff` |
| 11 | Resume a session | I give the ticket or issue link, the PR link and the last plan; continue at the first gate not passed |

## Q2. Requirement and scope

Ask these in order, skipping any I already answered:

1. **Requirement source:** (a) I have a Jira ticket (I paste the link or text) · (b) No ticket: draft GitHub issue text for me to create · (c) Not needed (trivial).
2. **Areas touched** (multi-select): UI pages or styles · API routes or cookies · analytics or consent · theme · dependencies, CI or deploy · images or fonts · docs only · not sure. API, analytics, theme, dependencies, CI and deploy are ask-first zones (`CLAUDE.md`): stop and ask before planning them.
3. **Browser scope** (if UI): (a) quick: 320, 768, 1280 px, Chromium · (b) full matrix: both themes, Chromium, Firefox, WebKit.

What to load by area: UI `ux-accessibility.md` + `design-system.md` + `component-catalog.md` + `browser-and-viewport-matrix.md` · API, cookies, analytics `security.md` · images, fonts `assets.md` · always `constitution.md`, `architecture.md` for phases 2 and 3.

## Phases

One at a time. Start every reply with `Phase N/10 · <name> · waiting for: <what you need>`. At every gate offer: **1 Approve** (I type the gate phrase) · **2 Change something** · **3 Stop here**. Only my own words approve; ambiguous or mixed with a change request means not approved.

| # | Phase | Load | You produce (in the chat) | Gate phrase |
| --- | --- | --- | --- | --- |
| 1 | Requirement | skill `new-spec`, `docs/specs/requirements-guide.md` | User story with INVEST, from the Jira ticket or as a draft GitHub issue | "requirement written" |
| 2 | Plan | role `architect` | Approach, one alternative, risks, rollback, done check | "plan approved" |
| 3 | Design | role `architect`, area docs from Q2 | Design and small tasks, each with its check. UI: name the UX pattern, its states and keyboard contract (`ux-accessibility.md`) | "design approved" |
| 4 | Implementation | role `implementer`, `principles.md`, skill `local-browser-verify` | Code; run lint, `npx tsc --noEmit`, `npm run test:run`, `npm run build`; browser check and the `ux-accessibility.md` checklist; show output; then the **docs sync** below. Repeat for every round of changes | "implementation approved" |
| 5 | QA | `quality-gates.md`, matrix (UI), `/qa-plan` | Evidence; findings split into caused by this change vs pre-existing; a `/review-diff` prompt with the plan inside | "QA passed" |
| 6 | CI | skill `pr-description`, commit gate | Staged files, suggested message, PR description | "CI is green" |
| 7 | Copilot review | `/qa-plan`, `/codebase-qa`, skill `address-pr-review` | The hand-off lines for `/qa-plan` and `/codebase-qa`, which I run in Copilot Chat in Agent mode (they execute the QA, they are not prompts to improve); then the PR comments weighed. The GitHub code review is optional: if I have no Copilot access on GitHub, I say so and you skip it | "Copilot review done" |
| 8 | Final commit | commit gate | Staged fixes and a message (skip if none) | "committed and pushed" |
| 9 | Final check | none | Checklist: phases, follow-ups, decisions, docs in sync with the final diff, UX and accessibility checklist | "everything looks good" |
| 10 | Close | none | Summary, evidence, follow-ups; then stop | I close |

## Iterating (UI work is rarely one pass)

I often change a UI several times before I am happy, or edit it myself or with another tool. Phase 4 is a loop, not a step:

- After each round (my "change something", or edits I made myself): re-run the affected checks and screenshots, then the docs sync below. Read `git diff` and `git status` for what changed; do not rely on your memory of the plan.
- The docs describe the **final** state, not the history: after the last round, re-read each doc you touched against the final diff and fix values that earlier rounds changed.
- A fix after a gate (QA, CI, Copilot or PR comments) reopens phase 4 for that fix: same checks, same docs sync, then back to the gate.
- If I tell you I changed code outside the session, run the docs sync and the checks on the real diff before anything else.

## Docs sync (mandatory)

The docs must always match the code. This is not a question and not optional. At the end of every round in phase 4, before any later gate if code changed, and in phase 9:

1. Compare the actual diff with the docs it could make stale (table below).
2. Update every stale doc in this same change. Edit values, not just prose: tokens, sizes, measurements, states, routes, commands.
3. Show me the doc diff (file and lines), and list it in the PR description.
4. Do not move on, and do not ask for a gate phrase, until the docs match. "Docs later" is not allowed.

The only question allowed: if the code and a doc disagree and you cannot tell which is right (the change may be a mistake), ask which one is correct. Do not ask whether to update.

| The change touches | Doc to update |
| --- | --- |
| Colors, tokens, themes, breakpoints, fonts, global overrides | `docs/engineering/design-system.md` |
| A component, its sizes, spacing, imagery, states or interaction pattern, or how components relate | `docs/engineering/component-catalog.md` (and `ux-accessibility.md` if a pattern or rule changes) |
| Routes, viewports, browser results, manual Safari items | `docs/engineering/browser-and-viewport-matrix.md` |
| API routes, data flow, environments, deploy, external services | `docs/engineering/architecture.md` (and `security.md`, by category only) |
| Commands, CI, gates, Node version, lint baseline | `AGENTS.md` commands, `docs/engineering/quality-gates.md` |
| A new ask-first area, rule or CI policy | `CLAUDE.md` |
| A hard-to-reverse decision | a new ADR (`add-adr`) |

A design tweak such as a title color counts: tokens and their computed values are documented. If no doc is stale, say so in one line and name what you checked.

## Rules

- **One change per session.** If phase 1 produces several issues, ask me which one this session covers and wait. The others are follow-ups. Never pick one for me, and never reorder them by yourself.
- A gate phrase never answers an open question. If I approved but left a question unanswered, ask it again and stay in the same phase.
- If the plan ends in "do nothing", ask me before closing the session.
- Stop means end your turn. Never continue to the next phase, question or edit in the same reply as a gate or a question.
- Unknowns: mark `[NEEDS CLARIFICATION]` and ask one question, as options when possible.
- Plan, design, tasks and the checklist stay in the chat and the PR description. Nothing per-change is committed.
- Follow `CLAUDE.md`. Local runs use dummy env values (`AGENTS.md`); never production secrets or services.

## Commit gate

1. Stage by explicit path (never `git add -A` or `.`; never `.env*` or ignored files).
2. Show `git status --short` and a short summary. Flag anything unexpected.
3. Suggest a message in the repo style, `type: sentence.` (`git log --oneline -15`).
4. Stop. I commit and push. You never commit or push, force-push, amend, rebase or use `--no-verify`, and never push to `master`, `production` or `development` (a push to `master` or `production` deploys to production).
