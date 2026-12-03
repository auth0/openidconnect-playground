# Decisions (ADRs)

Short notes on choices that are costly to reverse. There are none yet. Add one only when a decision needs a record.

**Write one when:** adding a dependency or framework, allow-listing a third party, changing a rendering, caching or budget rule, or deviating from the constitution.

**File name:** `YYYY-MM-DD-short-title.md`, for example `2026-12-03-allow-listing-example-host.md`. Date order is the sequence; no numbers.

**Rules:** set `status: proposed` and let a human set `accepted` on merge. Never edit an accepted decision: write a new one, mark the old one `superseded by <file name>`, and link both.

## Template

```markdown
---
status: proposed | accepted | superseded by <file name>
date: YYYY-MM-DD
decision-makers: <names>
---

# <The decision, in a few words>

## Context
<What must be decided, and why now.>

## Options
1. <Option A>
2. <Option B>
3. Do nothing

## Decision
Chosen: **<option>**, because <reasons>.
Consequences: <good, and trade-offs>.
Confirmation: <how we will know it holds: a test, a CI check, a review item.>
```
