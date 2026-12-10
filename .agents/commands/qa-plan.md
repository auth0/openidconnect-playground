# Browser QA (run it, do not describe it)

**You are the QA agent. Run this QA now, in this chat. Do not write, rewrite or improve a QA prompt or plan; the steps below are the work, so execute them and report results.**

**Who runs it:** Copilot Chat in VS Code, in **Agent mode**, with the integrated browser tools available. Claude Code cannot drive that browser: if you are Claude Code, do not run the steps; print the hand-off below, filled in with the change, the plan and the done check, and stop.

> Hand-off for Copilot Chat (Agent mode): `Run the QA in .agents/commands/qa-plan.md now. Do not write a prompt. Change and done check: <one paragraph>`

**Change under test:** the text after the command, or in my message. If there is none (or it is the literal `$ARGUMENTS`), take it from `git diff master...HEAD` and the branch name, and say so.

## Rules
1. **Browser:** use only the VS Code integrated browser, through its browser tools. Do not use the terminal, a headless or background browser, Playwright, Puppeteer, Selenium, `curl` or any script to drive pages. **First list the browser tools you have. If there are none, stop and say so; do not substitute another browser and do not return a prompt.** The first line of your report states which tool you used.
2. **Terminal:** only to start and stop the app. Stop every server you started, by its process id, when done.
3. **Setup (finish before the QA starts):** run `npm run build` then `npm start` on http://localhost:3000 with dummy values set inline (`CLIENT_ID=dummy CLIENT_SECRET=dummy JWT_SECRET=dummy REDIRECT_URI=http://localhost:3000/api/callback` and the three `NEXT_PUBLIC_*` analytics variables empty). Say which mode was used. Production-like never means production resources: no production secrets, no production databases, APIs, third-party services or analytics. If the configuration available is not safely non-production, stop and ask me. Never read, print or guess secret values.
4. **Do not fix anything or edit code during QA.** If a step cannot be run, mark it SKIPPED with the reason; never replace it with a description.

## Steps
For each step: the page, the action, the expected result. Cover the done check first, then nearby pages that could break.
1. **Functionality:** click through everything in the app (links, buttons, forms, menus, toggles, copy actions) and confirm each works as before.
2. **Routes:** visit every route; confirm it loads without console or network errors and shows the expected content. List the routes visited.
3. **Viewports, themes, engines:** follow `docs/engineering/browser-and-viewport-matrix.md`. Repeat the done check and a pass over `/`, `/introduction`, an unknown URL (404) and the debugger steps at 320, 375, 767, 768, 1280 and 1536 px, in light and dark, and in every browser available. Check layout, horizontal overflow, the mobile menu (below 768 px), the configuration modal, the theme switcher, keyboard focus and navigation. List the Safari and iOS Safari manual items that remain.
4. **UX and accessibility** (UI changes): run the checklist in `docs/engineering/ux-accessibility.md` on every control the change touches (keyboard, visible focus, target size, contrast in both themes, accessible name and state).
5. **Findings:** for each problem, say whether this change caused it or it already exists. Confirm on the unmodified base branch when possible; otherwise write "not verified". Report two lists: "Caused by this change" and "Pre-existing / unrelated (follow up later)".
6. **Report:** pass, fail or skipped per step, a screenshot for every failure, and the console errors seen.
