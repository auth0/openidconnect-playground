# UX, usability and accessibility

> Load for every UI change, in phase 3 (design) and phase 4 (implementation). A UI change is not done until it passes this file, whatever the requirement says. Where the current app fails a rule, a change must not make it worse, and the part it touches must meet the rule. Standards: WCAG 2.2 AA, WAI-ARIA Authoring Practices. Measured baseline: `component-catalog.md`, `browser-and-viewport-matrix.md`.

## 1. Use the established pattern, not an invented one

Name the pattern before designing, and follow its keyboard and ARIA contract. Do not invent a new interaction when a standard one fits.

| Control | Pattern and contract |
| --- | --- |
| Mobile menu (burger) | Disclosure: a real `<button>` with an accessible name, `aria-expanded`, `aria-controls` pointing at the panel. Enter and Space toggle. Escape closes and returns focus to the button. A click outside or choosing a link closes it. Closed content is not focusable and not announced. Not a `role="menu"`: it is a list of links. |
| Modal (configuration) | Dialog: `role="dialog"`, `aria-modal`, a name, focus moves in on open, Tab stays inside, Escape closes, focus returns to the opener. |
| Theme switch | A labeled switch or checkbox with a state a screen reader announces; not color alone. |
| Navigation | `<nav>` with a label; the current page has `aria-current="page"`. |
| Links and buttons | A link navigates, a button acts. Do not use one for the other. |
| Picker (react-select) | Keep its built-in roles; test it separately from the native select. |

## 2. Accessibility rules (each is checked, not assumed)

1. **Keyboard:** every control reachable and operable with Tab, Shift+Tab, Enter, Space, Escape and arrows where the pattern requires them. Logical focus order. No keyboard trap, except inside an open modal.
2. **Focus visible:** an explicit `:focus-visible` style on every interactive element you touch, with 3:1 contrast against its surroundings. Do not rely on the default ring (the global `outline: none` removes it).
3. **Target size:** at least 24x24 CSS px (WCAG 2.2 AA); 44x44 for touch controls such as the burger.
4. **Contrast:** 4.5:1 for body text, 3:1 for large text, icons and control boundaries, in both themes and over any blurred or translucent background. Do not make readability depend on `backdrop-filter` alone.
5. **Names, roles, states:** icon-only controls have an accessible name; state is exposed (`aria-expanded`, `aria-current`, `aria-pressed`, `aria-checked`), never by color alone. Decorative images have empty alt; meaningful ones have real alt.
6. **Reflow and zoom:** no horizontal overflow at 320 px, usable at 200% zoom, and text still readable with larger text sizes. No fixed heights that clip text.
7. **Motion:** wrap new animation in `prefers-reduced-motion`; nothing flashes; no information only in motion.
8. **Scroll and focus management:** open overlays lock background scroll and release it on close and when the viewport crosses 768 px. Focus moves to a sensible place on open and returns on close.
9. **Semantics:** landmarks (`header`, `nav`, `main`, `footer`), one `h1`, headings in order, lists for lists, no `div` buttons.
10. **Language and messages:** plain labels; errors say what happened and how to fix it, next to the field, not by color alone.

## 3. Usability rules

- **Consistency:** same label, icon, order and behavior as the same control elsewhere in the app. Reuse the shared component before making a variant.
- **Visibility of state:** the user can always tell what is open, selected or current.
- **Reversibility:** every open state closes in an obvious way (button, Escape, outside tap). Destructive or irreversible actions are confirmed.
- **Touch ergonomics:** primary controls within thumb reach on phones; spacing between targets so a tap hits one; no hover-only behavior (touch has no hover).
- **Feedback:** every action shows a result within about 100 ms (state change, busy indicator, message).
- **Progressive disclosure:** show what the task needs first; do not add controls the requirement does not need (YAGNI).
- **Orientation and size:** works in portrait and landscape, from 320 px up, at 767 and 768 (the header handoff).

## 4. What to produce

- **Phase 3 (design):** name the pattern from section 1, list its states (closed, open, focus, active, disabled, error, empty) and the keyboard contract, and say which rules in sections 2 and 3 the change touches.
- **Phase 4 (verify):** run the checklist below on the real result. For each failed item, either fix it or record it as pre-existing with evidence. A control you touched must pass; it is never "pre-existing" just because it failed before.
- **Evidence:** keyboard walk-through (Tab order, Escape, focus return), computed contrast of text and focus rings in both themes, measured target sizes, screenshots at 320, 375, 767, 768 and 1280, and a screen reader name and state for each new control (read from the accessibility tree).

## 5. Checklist (copy into the plan's done check for any UI change)

- [ ] Pattern named; keyboard and ARIA contract followed (section 1)
- [ ] Tab, Shift+Tab, Enter, Space, Escape work; focus order logical; focus returns after close
- [ ] Focus ring visible on every touched control, both themes
- [ ] Targets at least 24x24 (44x44 for touch controls)
- [ ] Contrast met in both themes, with and without blur support
- [ ] Accessible name and state on every touched control (accessibility tree)
- [ ] No overflow at 320; usable at 200% zoom; 767 and 768 handoff clean
- [ ] Scroll lock released on close and on crossing 768
- [ ] `prefers-reduced-motion` respected for new motion
- [ ] Same behavior and wording as the existing equivalent control
- [ ] Safari and iOS Safari manual items listed
