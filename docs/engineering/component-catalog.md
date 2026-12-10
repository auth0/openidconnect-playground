# Component catalog and traceability

> Load for any UI change. It records how the app looks today, so new or changed components reuse what exists. It is a record, not a design spec. Measured 2026-11-26 in the VS Code integrated browser (computed styles), light and dark, at 320, 375, 767, 768, 1024, 1280 and 1536 px, against a production build with dummy values. **Module** means a value read from the SCSS source, not measured. Not verified: other engines, real Safari and iOS, the OneTrust consent UI, hover, pressed, disabled and error states, and the real provider flow. Tokens and breakpoints: `design-system.md`. When a component, token or measured value here changes, the session must update this file in the same change (`ENTRY_POINT.md`, Docs sync). Rules for patterns, focus, targets and contrast: `ux-accessibility.md`.

## 1. Look and feel

Spacious around the hero, banners and reading column; dense inside the debugger (numbered rows, thin dividers, square code panels). Corners signal role: buttons 6 px, resource cards 12 px, mobile nav rows 16 px, debugger panel 8 to 24 px, configuration modal square. Brand gradients appear only in the castle art, CTA outlines and fills, and the 404. Light: white and pale gray surfaces. Dark: near-black surfaces with the same saturated art. The configuration modal is translucent with a shadow; the mobile bar and menu card have solid fills. Motion is limited to the menu icon, theme toggle and debugger expansion.

## 2. Typography (size / line-height / weight / tracking, CSS px)

| Role | Family and metrics | Color token |
| --- | --- | --- |
| Page title `/`, `/introduction` (`.heroTitle`) | Inter: below 768 **32/40/400/-0.5**; 768-991 **40/48/400/-1.28**; 992-1199 **32/40/400/-0.5**; 1200+ **56/64/400/-1**. The scale is not monotonic. | `fg_bold` |
| Page title `/nope` (`.title`) | Inter **32/40** at 320; **40/48** from 768 | `fg_bold` |
| Section title, introduction (`h2.title`) | Aeonik **24/32/500/-0.5** | `fg_bold` |
| Banner titles | Aeonik: Handbook **32/40/400**; Auth0 **24/27.36** at 320-1024, **56/63.84** at 1536 | `fg_bold` |
| Resource card link | Aeonik **16/24/500/+0.32** at 1536 (module 15/22 below 768); featured uses `fg_link_primary` | `fg_bold` |
| Body | Hero Inter **16/24/400**; article Aeonik **18/27/400** at 1536 (module 16/24 below 992) | `fg_default` |
| Caption | Footer copyright Inter **14/20/400**; toolbar title **14/20/500/+1.5**, uppercase | copyright `#ababab`; toolbar `fg_default` |
| Code | Roboto Mono **14/32/400/+0.15**; code header Aeonik **14/20/500**, uppercase | `fg_link` |
| Button | Aeonik **16/24/500/+0.2** (shared CSS sets metrics, not family) | default `#fbfbfb` |
| Nav link | Desktop Inter **14/32/500** at 768, **16/32/500** from 992; mobile Inter **16/500**, about 44 px row | desktop `fg_link`; mobile `fg_bold` |
| Form label | Aeonik **14/20**. Native input text is Arial 13.33 px, not Aeonik | `fg_bold` |

Colors are pairs light / dark: `fg_bold` `#191919 / #fbfbfb`, `fg_default` `#3e3e3e / #e5e5e5`, `fg_link_primary` `#3f59e4 / #b6c9ff`. Body text without a scoped color computes black in both themes (the invalid `collapse:` line in `globals.scss`).

## 3. Spacing and layout

| Measure | 320 | 375 | 767 | 768 | 1024 | 1280 | 1536 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `InnerContentGrid` width | 288 | 343 | 735 | 704 | 960 | 1152 | 1312 |
| Columns / gutter / outer rail | 6/16/16 | 6/16/16 | 6/16/16 | 12/16/32 | 12/16/32 | 12/16/64 | 12/32/112 |
| Footer resource group width | 272 | 327 | 719 | 680 | 928 | 960 | 1216 |
| Configuration modal width | 288 | 338 | 610 | 610 | 610 | 610 | 610 |

At 1536 the 1312 px cap centers the grid, so the real rail is 112 px, not 64.

| Area | Values (module unless noted) |
| --- | --- |
| Introduction | 60 px before the article, 120 after; 64 between sections, 24 within, 8 between cards; card padding 16, icon gap 24; text column 640 and card row 82 at 1536 (measured) |
| Debugger step panel | 32 between blocks; side inset 24 on mobile, 64 from 768; badge gap 12; 100 after the panel |
| Code block | 24 header padding and inset; 16 between number and value on line 1, then 32 |
| Configuration modal | heading padding 32; label 8 above input; fields 272x41 with 12x16 padding at 375 (measured) |
| Outliers | Footer 40 px group gap and 160 px wide rail, debugger 100 px trailing margin and modal 610 cap are not from the grid mixin. There is no shared spacing-token scale. |

## 4. Color roles (light / dark)

| Role | Token | Light | Dark |
| --- | --- | --- | --- |
| Page | `--color_bg_page` | `#fff` | `#111` |
| Header fill / nav text | `--color_bg_layer` / `--color_fg_link` | `#fff` / `#191919` | `#111` / `#fbfbfb` |
| Mobile active row | `--color_bg_layer_alternate-bold` | `#f1f1f1` | `#383838` |
| Debugger panel | `--color_bg_layer_alternate` | `#f6f6f6` | `#1e1e1e` |
| Resource and code surface | `--color_bg_light` | `rgba(250,250,250,.8)` | `#181819` |
| Modal panel | `--color_bg_modal` | `rgba(250,250,250,.8)` | gradient `rgba(24,24,25,.77)` to `.5` |
| Card / modal borders | `--color_border_modal_input` / `--color_border_light` | `#dcdde1` | `rgba(220,221,225,.36)` / `.16` |
| Featured card text / border | `--color_fg_link_primary` / `--color_border_selected` | `#3f59e4` | `#b6c9ff` / `#99a7f1` |
| Default button | `--sky` plus an SCSS foreground, not the semantic primary pair | `#3f59e4` / `#fbfbfb` | same |
| Transparent button / gradient-outline fill | `--color_fg_button_transparent` / `--color_bg_button_primary_hero` | `#3f59e4` / `#f1f1f1` | `#f1f1f1` / `#1a1a1a` |
| Picker focus | `--color_border_focus` | `#3f59e4` | `#99a7f1` |

Hard-coded (not tokens): hero and 404 gradient stops, the gradient button edge, Auth0 banner stops, handbook edge shadows, payload `#928eff`, modal veil `rgba(11,11,11,.25)`, error `#e74c3c`, consent fallback `#b42318`, and the global `.ace_*` literals. Complete literal census not verified.

## 5. Imagery and icons

Assets are in `public/images/`; sizes are rendered CSS px.

| Where | Asset and behavior |
| --- | --- |
| Header, footer, resource cards | `openid-logo.svg`: 36x36 header, 38x38 footer, 18x18 in a 48x48 shell; header alt "openid-connect logo"; resource copies decorative (empty alt) |
| Hero (`/`, `/introduction`) | `auth0-castle-mobile.svg`, `-tablet.svg`, `auth0-castle.svg` in `<picture>`; stacked on mobile, side by side from 768; 296x283 at 320, 360x299 at 767, 634x516 at 1536; alt "Castle" |
| Backgrounds | `bg-shape-mobile-dark.svg`, `bg-shape-tablet-dark.svg`, `bg-shape-dark.svg` plus CSS gradients; dark assets switch at 768 and 992; decorative |
| Handbook banner | `handbook-bg-pattern.svg` and `handbook-texture.svg` decorative; `handbook-cover.svg` alt "The OpenID Connect Handbook by Bruno Krebs"; cover 170x188 below 768, 252x278 above |
| Auth0 banner | `auth0-banner.svg` alt "Auth0 login form", 279x332 at 320, 364x433 at 1536, `contain`; layers `auth0-badge-rectangle-group.svg`, `auth0-banner-subtract.png` |
| Footer | `auth0-footer-logo-light.svg` / `-dark.svg`, 234x34 at 1536 |
| Glyphs | Burger and X are CSS bars; theme sun and moon (below 992 px the round theme button shows only the current mode's icon), button arrows (12 px below 768, 14 px above), picker chevron, gear, modal close and caution are component-rendered |

## 6. Components

Each folder has `<name>.component.tsx` and `<name>.module.scss`. Feature folders: `src/features/common/components/` (shared) and `src/features/debugger/components/` (debugger).

| Component (route) | Variants, states and geometry |
| --- | --- |
| `header` (all) | Fixed desktop bar from 768, z-index 100, 64 px row plus 16 px padding; active route has a 2 px underline; link hit areas 68/83/79x32 at 768 |
| `mobile-header` (all) | Floating bar below 768: fixed 8 px from the top and 16 px from the sides, 64 px tall, radius 32, 1 px `border_default`, solid `bg_layer`, z-index 100. Logo and title left; theme button and a 40x40 round menu button (burger, X when open) right. Open: a separate solid card fixed at 80 px, padding 8, radius 24, links min 44 px tall with radius 16, active and pressed fill `bg_layer_alternate-bold`. Escape closes and returns focus to the button; Tab stays inside the bar and card; closes and releases the scroll lock from 768. Focus ring `border_focus`; tap highlight off, pressed state instead |
| `theme-switcher` (all) | Native checkbox named "Toggle Theme" in both headers. Below 992: a 40x40 round button, 1 px `border_default`, `bg_layer_alternate` ring, 28 px `bg_layer` disc showing the sun (light) or moon (dark); pressed disc `bg_layer_alternate-bold`. From 992: the 44x24 sliding toggle, radius 12; track and thumb 300 ms, icons 500 ms. Focus ring `border_focus` at all widths; tap highlight off |
| `hero-jumbotron` (`/`, `/introduction`) | Title, text, castle and a local gradient-outline "Try it now" link (not the shared gradient button); stack on mobile, split from 768. Below 768 the section starts at the top of the page with 72 px of top padding, so its background and artwork continue behind the floating bar; the 404 does the same (padding and `min-height` adjusted) |
| `button` (via pages) | 12x32 padding, 8 gap, radius 6, 48 px tall; full width below 768, fit-content with 150 px minimum from 768. **Default** solid blue; **Transparent** 1 px neutral border; **Gradient** 1.5 px transparent border over layered gradients. Busy spinner 24 px, 2 s loop. No shared hover or pressed CSS found. Hero and Auth0 banner apply local treatments |
| `debugger-picker` (`/`) | React Select; one option; selected dot; blue edge when focused. 327x62, radius 4, padding 12x8 at 375; option row 326x40. Global and toolbar overrides both apply |
| `debugger-toolbar` (`/`) | Uppercase label, picker, configuration action; stacked on mobile, divided row from 768 |
| `steps` (`/`) | Numbered current, completed and upcoming states; shared `.content` panel: 0.5 px border, blur 40 px, radius 8 / 16 / 24 at base / 768 / 992; expand 32 px gap, 500 ms max-height |
| `step-one` to `step-four` (`/`) | Step 1 request and Start (code scrolls inside its panel at 320); step 2 Exchange; step 3 Verify and JWT.IO link; step 4 payload, Start Over, transparent Log Out (stacked below 768) |
| `codeblock` (`/`) | Square thin-bordered panel; 24 px insets; token and JSON wrap; request scrolls horizontally |
| `configuration-modal` (`/`) | Fixed backdrop z 1000, blur 15, 25% veil; square panel, 1 px border, shadow `0 16px 16px rgba(0,0,0,.1)`; native template select, inputs, caution note, Save, Close; scrollable. Focus trap and validation not verified |
| `handbook-banner`, `auth0-banner` (`/`, `/introduction`) | Stacked on mobile, paired from 768; the Auth0 banner has its own 1090 px layout rules and a local filled-gradient CTA |
| `footer`, `site-brand` (all) | Brand, three resource groups, legal and privacy control, theme-specific Auth0 mark; groups reflow at 768 and 992, wider rail from 1200; `site-brand` has its own `max-width: 420px` rule |
| `not-found` (`/nope`) | Gradient numeral and two recovery links (default and gradient buttons); stacked below 768 |
| `introduction-content` (`/introduction`) | Three article sections and four resource cards (radius 12, 1 px border, padding 16, gap 24, 82 px high at 1536); featured border and hover 200 ms |
| `cookie-consent-modal` | Conditional on OneTrust; not verified |

## 7. Responsive behavior (sampled on `/`, light)

| Boundary | Change |
| --- | --- |
| 320 | No page overflow on the three routes. Step 1's code scroller measured 270 px visible and 485 px of content, so long lines are clipped until scrolled |
| 575 to 576 | No step change measured |
| 767 to 768 | Mobile to desktop header; grid 6 to 12 columns, rail 16 to 32; hero stack to split; toolbar horizontal; buttons fit content; panel radius 8 to 16; step inset 24 to 64 |
| 991 to 992 | Desktop nav type 14 to 16 and gaps 24 to 32; hero title 40 to 32; step-title left edge 64 to 96; panel radius 24 |
| 1089 to 1090 | Nothing measured; Auth0 banner has three `$desktop` rules |
| 1199 to 1200 | Hero title 32 to 56; title edges 64 to 96; rail 64; header and footer use 160 px rails; article centers at a capped width |
| 1399 to 1400 | Grid gutter 16 to 32 |

## 8. Traceability

| Component | Parent and children | Tokens and breakpoints | Canonical shared pattern |
| --- | --- | --- | --- |
| Header, MobileHeader | layout, ThemeSwitcher | `bg_layer`, `fg_link`, `fg_bold`, `bg_layer_alternate-bold`; 768, 992, 1200 | **Nav link:** desktop `.headerItem > a`, mobile `.menuItemLink`; no shared link component |
| ThemeSwitcher | both headers | `bg_layer`, `bg_layer_alternate`, `bg_layer_alternate-bold`, `border_default`, `border_focus`; 992 | **Theme control:** `ThemeSwitcher`; theme applied by `app/layout.tsx` |
| Hero, 404 | page, art | `fg_bold`, `fg_default`, `bg_button_primary_hero`; 768, 992, 1200 | **Page container:** `ExtendedGrid`, `InnerContentGrid`, `InnerContentFlex` (header and footer use their own rails) |
| Toolbar, Steps | home, Picker, Step 1-4, Codeblock, Button | layer, light border, focus tokens; 768, 992, 1200 | **Debugger panel:** `.content` in `DebuggerSteps`; **code panel:** `Codeblock` |
| ConfigurationModal | debugger, native select, inputs, Button | `bg_modal`, `border_light`, `border_modal_input`; 768 | **Modal:** `ConfigurationModal` (separate from consent; native select, not React Select) |
| IntroductionContent | page, article sections, cards | `fg_bold`, `fg_default`, `bg_light`, `border_modal_input`, `border_selected` | **Resource card:** `.resourceCard`; **section heading:** `.title`; no generic card or heading component |
| Button | steps, banners, modal, 404 | `--sky`, `fg_button_transparent`, `bg_button_primary_hero`; 768 | **Button:** three variants; hero and banner overrides stay local |
| Banners, Footer | pages, SiteBrand | banner and footer text tokens; 768, 992, 1090, 1200 | Each banner is its own pattern; **footer lockup:** `SiteBrand` |

## 9. Header and mobile navigation (baseline for nav changes)

Measured on 2026-12-09 on `/` in Chromium, light theme (dark is identical in geometry). Rectangles are x, y, width, height. Closed bar: 16 px from the sides, 8 px from the top, 64 px tall, radius 32, z-index 100, solid `bg_layer`, 1 px `border_default`, no `backdrop-filter`.

| Width | Closed | Open |
| --- | --- | --- |
| 320 | bar `16,8,288,64`; theme button `207,20,40,40`; menu button `255,20,40,40` | card `16,80,288,150`; first link `25,89,270,44` |
| 375 | bar `16,8,343,64`; theme button `258,20,40,40`; menu button `306,20,40,40` | card `16,80,343,150`; first link `25,89,325,44` |
| 767 | bar `16,8,735,64`; theme button `650,20,40,40`; menu button `698,20,40,40` | card `16,80,735,150`; first link `25,89,717,44` |
| 768 | desktop nav; no menu button; inline links; theme button `704,28,40,40` | mobile bar and card are `display:none` |
| 991 | desktop nav; theme button `927,28,40,40` | n/a |
| 992 | desktop nav; sliding toggle `900,36,44,24` | n/a |

- **Card:** fixed at 80 px (8 px below the bar), solid `bg_layer`, 1 px `border_default`, padding 8, radius 24, scrolls inside when taller than the viewport (`100dvh` with a `100vh` fallback). Links: min 44 px tall, padding 12x16, radius 16, no text selection; the current page and the pressed link use `bg_layer_alternate-bold`. There is no "Switch Theme" row: the theme control lives in the bar.
- **Keyboard:** Escape closes the menu and returns focus to the menu button. Tab and Shift+Tab move focus manually and stay inside the bar and card (Safari skips buttons and links on Tab by default, so every move is computed). The menu closes and the scroll lock is released when the viewport reaches 768 px, and whenever the path changes (including browser Back and Forward, which never reopen a closed menu).
- **Page start below 768:** the first section (hero or 404) starts at the top with 72 px of top padding, so its background shows behind the bar. From 768, `main` has its old top margin (72 px, 104 px from 992).
- **Motion:** burger bars 200 ms and the card fade 200 ms, both only under `prefers-reduced-motion: no-preference`.
- **Shared with desktop:** logo asset, link destinations and `ThemeSwitcher`. Not shared: active treatment (filled row vs underline) and the separate nav module.

## 10. Rules for adding or changing a component

1. Name the existing component or mixin you reuse and check its route and purpose match.
2. Use existing `--color_*` roles, checked in both themes. Do not copy legacy literals or undefined tokens.
3. Match the neighbour's type role, not just its size. Check the hero at 768 and 992, where its scale reverses.
4. Use the grid mixins and breakpoint variables. Record component-specific rails separately.
5. Use the shared `Button` variant when it fits; the hero outline and Auth0 banner fill are local treatments, not variants.
6. Check 767 and 768 with the mobile menu closed and already open, and record the visible nav and the body scroll state.
7. Tab through every touched control; record focus visibility and measured hit bounds, including icon-only controls.
8. At 320, check page overflow and internal code scrolling separately.
9. Check changed overlays over real light and dark content: fill, blur, z-index, readability.
10. For picker or modal changes, test the React Select picker and the native template select separately, in normal, focused and open states.
11. For each changed state, record route, viewport, theme, selector, computed value and source owner.
