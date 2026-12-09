---
name: add-adr
description: Create an Architecture Decision Record in docs/decisions from the template in `docs/decisions/README.md`. Use when adding a dependency or framework, allow-listing a third party, changing a budget or rendering strategy, or deviating from the constitution.
---

# Add ADR

1. Read `docs/decisions/README.md` (rules and template).
2. Create `docs/decisions/YYYY-MM-DD-short-title.md` from the template in that README.
3. Fill context, drivers, at least two real options plus "do nothing", outcome, consequences, and **confirmation** (how we will verify it holds).
4. Set `status: proposed`; a human sets `accepted` on merge.
5. If it replaces an older ADR, set that one to `superseded by <file name>` and link both ways. Never rewrite an accepted decision.
