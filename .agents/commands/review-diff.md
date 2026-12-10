You did not write these changes. Review the diff in this repo (`git diff` for uncommitted changes; if there are none, `git diff master...HEAD`) against this plan and requirement (text or links): $ARGUMENTS
If that is empty or the literal `$ARGUMENTS`, ask me for the plan and requirement and wait. Do not review without them.
Review now; do not write a review prompt.
Read only the diff and the files it touches; do not scan the whole repo.
Look for bugs, requirements the plan asked for but the change misses, anything that breaks the CI security policies in CLAUDE.md, and changes the plan didn't ask for.
List findings ranked by severity, each with the file and line. Don't edit anything.
