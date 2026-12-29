# SVG Noise Lab — Master Plan

Product work, code debt, and the domain/email migration. The v70–v80 labels
below identify historical work; Git records the current version.

> **North star, 2026-11-15 (Robert): launch the finished site.** Work goes to
> the site's aesthetics and layout and to `PUNCH-LIST.md`. Harvest refinement
> is paused as a distraction: the source-matching follow-up and the Harvest
> half of video/audio wait until after launch. Harvest gets fixes only where
> a launch task is blocked by it. The two-site Netlify split is approved
> (HANDOFF — Netlify build cost, below).
>
> **Where work happens now.** Phases 1–3 are finished: the repository, the
> Netlify build, the CMS, and the Claude Code loop all exist and work. The
> current job is populating real work and improving the portfolio and Harvest
> together. **Start with CURRENT — Shared UX plan below** for the design and
> editor work. Codex owns strategy; Claude owns implementation.
>
> Everything that must be true **before the domain moves** has been pulled
> out into **`PUNCH-LIST.md`**, which is the gate. The launch phases below are
> kept for their reasoning; the punch list is what to actually work from, so
> nothing is tracked in two places.

Companion files: `AGENTS.md` (context for every agent — Codex reads it,
Claude Code imports it through `CLAUDE.md`),
`README.md` (plain-language operating instructions), `PUNCH-LIST.md` (the
pre-launch gate), `STRESS-TESTS.md` (the test list, run at Phase 4).

---

## STANDING RULES — the four ways to lose your email

These never change and apply at every phase below.

1. **Never change nameservers.** DNS stays at Squarespace; you edit individual
   records. "Use Netlify DNS" means recreating every MX and TXT by hand.
2. **Never put a CNAME on the apex domain.** A name with a CNAME can hold no
   other records — including MX. This is the single edit that kills mail.
3. **Never cancel the domain subscription.** It carries the MX records.
4. **Never touch Google Workspace.** In Squarespace's UI "cancel" means two
   different things and one of them suspends your inbox. Leave it alone.

---

## LEFT TO PUBLISH (running list, started 2026-12-21)

The launch set: the 15 projects in the 2025 PDF, plus Toner and Light Work.
Harvest's own project comes later. Each one: choose the pictures, name their
pages, draft the words from the PDF (`NOTES-PDF-HARVEST.md`), show Robert a
preview, publish on his yes. "Waiting" pictures are saved in the main working
copy and not committed.

**In the preview, waiting for his yes** (draft PR #67; filled in broad strokes
2026-12-21, styling and tuning come after)
- [ ] The landing page, the pages and dots, no dark mode
- [ ] Build: Karl Lagerfeld, The Calculated Curve, Alpha's Bet Is Not Over Yet,
      (Re)Generations, Book of Hov, Nature's Engineers Makerspace, Scaife
      Seating, Gay Harlem Renaissance, H&M, Hermes, Hall of Human Origins, Shaping the
      Future Through Tradition, James Casebere, Lexus ON/, Light Work, Maria
      Nila, Nike, Pieter Schoolwerth, Puma, State Street, VCA, Custom Hinge
- [ ] Design: Bus Stop, Canopy, Ping Pong Pergola, Loveseat, Picnic Basket,
      Picnic Table, Ring, SP Chair, Spaces, Vessels, Drafting Sketches, Objects,
      Graphics
- [ ] Art: Daily Shapes, Drawings, Misc, Movement, NOISE, Posters, Prompt,
      Prototype, Riso, Sketchbook, Surfaces, Toner, Vessels, West of the Sierras,
      Characters, On Film
- [ ] About, in the words from his Squarespace site

**Puma:** the photos come from folders named "not approved by client to use".
Robert said to use them anyway (2026-12-21).

**From his Photos library** (2026-12-26, he gave access): Hermes, Karl Lagerfeld,
Prototype, Lexus ON/, Light Work, Puma, Riso, Drawings, Drafting
Sketches, Surfaces, Movement, NOISE, Ping Pong Pergola, Bus Stop, SP Chair,
Spaces, Loveseat, both Vessels and West of the Sierras. Robert said to include Hermes, knowing the
repository is public. The H&M album is a 2022 job, not the 2024 one; unused.

**New projects he approved** (Robert, 2026-12-26): Objects, Characters, On Film,
Graphics. Design's Vessels became the wedding bowls, and its Picnic Basket
pictures moved to Objects. The 2020 drawings went into Misc. Left out by him:
the side table, fluted tiles, Type Loop, hex seat. Undecided: the 2020 lounge
chair, which he did not recognise from the name.

**From his saved Instagram posts** (Robert, 2026-12-26: "I need to use" them):
12 posts by TwoSeven, Darren S. Higgins, New Project and Tei Carpenter. None
were posted by Blamo, Carnegie or AMNH themselves. H&M used the full-size
originals in his studio folder; the rest are Instagram's copies. New page: Custom
Hinge, 2025 (his appendix's name for the Sho Shibuya job). Left out: a Dior
window that was a stray advert, and three workshop photos from June 2024 whose
project he does not know.

**Photo credits** (Robert, 2026-12-29: he has permission for all of them;
credit every photographer and contributor the way his appendix does). Names
come from the photo files and the posts: Bruce M. White, Katherine Marks, Paul
Lachenauer, Zachary Riggleman, Mario Gallucci, Maria Prieto, Darren S. Higgins,
Winston Williams.

**Video, once Cloudflare is set up:** the reel on his Squarespace site, and
other videos he will name.

**Otherwise only existing drafts get filled** (Robert, 2026-12-26).
Every picture on the Squarespace site was compared with the preview that day.
Left out on purpose: the Picnic Basket thesis's pages of plain text, the Light
Work logo and sponsor strip, and collages of pictures already used.

**Gaps he can fill**
- SP Chair: the words say aluminum frame, the parts drawing says 316L stainless
- H&M: the page says Times Square and SoHo (Robert, 2026-12-26). Most of its
  photos come from a folder named "5th AVENUE STORE", and New Project's own
  caption says Nolita (Broome Street pop-up), Broadway SoHo and 5th Avenue
- Photographers still unknown: the press-style pictures on Karl Lagerfeld and
  Lexus ON/, the other Scaife pictures, and VCA's older 5th Avenue windows.
  Their files name nobody
- Hermes: his role and the locations. "Production: TwoSeven" is read off the
  folder the project sits in
- Words: Gay Harlem Renaissance, State Street and Ping Pong Pergola have credits
  only. The other Build credits come from his 2026 appendix
- Dates read off file dates, not off anything he wrote: Sketchbook, Drafting
  Sketches, Misc, Prompt, Ping Pong Pergola. Riso, Movement and
  NOISE are dated by his Photos library
- Surfaces: some of the added paintings may not be acrylic on panel
- Vessels (Design): how to credit his collaborator on the bowls. The page says
  only "a collaboration" until he decides
- Graphics: no dates on the page. Robert: his own sketches, no clients
- Icons: any project showing a plain letter
- Larger originals: Scaife (two are under 820px), Alpha's Bet (two are 568px),
  VCA (two are 722px), Puma (1280px), and the Instagram copies in Alpha's Bet
  (568px), Scaife (619px) and Nature's Engineers (566px)

**Before the domain moves, his to give:** the contact address, the About text,
the favicon and the 404 page.

---

## CURRENT — Shared UX plan: portfolio + Harvest (2026-10-10)

**Requested by Robert:** make the site and Harvest follow one style guide,
with straightforward, legible interactions. The site's icon row and category
navigation are essentially settled; focus site work on the content area.
Harvest should become a strong desktop website editor, with clearer Collect /
Organize logic and logically placed toolbars.

**Ownership:** Codex is the strategist and reviewer; Claude implements.
The checklist below records the proposed direction from the UX review, not
completed work or blanket acceptance of every proposed pixel value. Claude
should work in the sequence below, show the concrete designs, and record
results against the same task IDs. Do not create a competing backlog.

Follow `AGENTS.md` → **Process for substantial UX changes** for the standing
workflow. The task-specific proof is the UX-1 sample in both themes, the
isolated BUS STOP journey in UX-6, and early validation of formatted-text
round trips and unsaved preview in UX-5. Prove these before broad rollout;
the sequence below is not permission to defer all validation to the end.

### Boundaries and handoff

- Preserve the icon row, category behavior, fixed-size/adaptive-count rule,
  permanent slugs, keyboard navigation, and no-WebGL fallback. These are not
  invitations to redesign navigation or introduce a runtime framework.
- Preserve the unpublished Harvest content, NOISE alt-text hold, and Robert's
  ownership of the favicon and 404 design. Testing uses isolated copies and
  scratch state, never his working content or running Harvest session.
- Keystatic remains the fallback and schema of record. Any new authoring
  field must work through Keystatic, Harvest, the build, and the site together.
- This plan does not authorize content publication, DNS changes, the second
  media domain, or the proposed Netlify split. Existing holds remain in force.
- Per implementation task, Claude records: task ID, scope, branch/commit,
  what changed, checks and visual evidence, remaining issues, and any decision
  that needs Robert. Codex reviews against this plan; Robert resolves design
  choices. Use separate worktrees when agents edit concurrently.

### Existing work this plan overlaps

| Existing record | Relationship to this plan |
|---|---|
| DONE: desktop text measure | Preserve the bounded reading width; UX-1 retunes typography, not the principle |
| Phase 4 / `STRESS-TESTS.md` | UX-6 adds editor journeys and runs the existing site regression checks |
| Phase 7 / `PUNCH-LIST.md` §1 | Real-copy layout tests and placeholder removal are shared work with UX-4, not a second content migration |
| `PUNCH-LIST.md` §0 and Keystatic setup notes | UX-3 addresses save/publish clarity and the existing pull-request requirement; no CMS replacement |
| NEXT: video/audio | Keep its existing hosting decision and backlog; future media controls follow UX-1 and fit UX-2/4 |
| HANDOFF: Netlify build cost | Separate infrastructure work; a redesigned editor or preview does not depend on splitting hosts |
| `AGENTS.md`: Harvest direction | UX-2/5 make that direction concrete; existing project fields already work and should be reorganized, not rebuilt blindly |

The punch list remains the launch gate. When a shared task passes, update its
existing launch/test entry with the evidence instead of creating another copy.
Old handoffs describe earlier states: verify implementation before treating
their unchecked items or old project counts as current blockers.

### UX-1 — Establish the shared style and interaction guide

**Finding:** there is a visual language in `AGENTS.md`, the design notes and
CSS, but no complete guide for hierarchy, controls, states, and placement.
Harvest largely uses 11px Light text and unpadded uppercase text buttons for
navigation, actions, and toggles alike. The shared secondary grey calculates
to about 2.78:1 on white versus 5.42:1 on black: light and dark are not equally
legible. Normal text should meet 4.5:1; decorative rules need not use the same
grey as readable labels. Reference: [W3C contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum).

- [x] Create `STYLE-GUIDE.md`: one visual identity with explicit portfolio
      and editor applications. Preserve PP Neue Montreal, monochrome themes,
      fine rules, left-aligned reading, and purposeful motion.
- [x] Prototype these starting values: editor text/controls 13–14px Book,
      portfolio body 14px, secondary labels 12px, spacing 4/8/12/20/32px.
      Judge at actual size with real copy before adopting. Reserve Light and
      uppercase for intentional roles; do not enlarge settled navigation by
      changing a global type rule indiscriminately.
- [x] Specify readable primary/secondary text, title/facts/body/caption
      hierarchy, primary/secondary actions, disabled states, selected states,
      hover, focus, validation errors, empty states, and background progress.
      Selection must have a persistent marker as well as tone; keyboard focus
      must be visibly different from hover. Give controls consistent hit areas.
- [x] Separate theme-aware text greys from decorative hairlines. This
      deliberately revisits the existing fixed-grey rule for legibility;
      document the measured reason and retain navigation geometry/behavior.
- [x] Choose one maintainable source for shared design values and matching
      preview styles. Verify drift without adding a runtime stylesheet request
      or an editor dependency to the shipped portfolio.

**Done when:** representative text, controls, forms, and states can be compared
side by side in both themes, and the guide explains their roles and placement.

**Record, 2026-10-10 — Claude.** Branch `ux-1-style-guide`.
- **Scope:** the guide and the specimen. **Nothing is adopted**; the site and
  Harvest look exactly as before. Adopting the values is gated on Robert's
  answers, the five questions at the end of `STYLE-GUIDE.md`.
- **What changed:** `STYLE-GUIDE.md` (roles, values, states, placement, where
  values live). `tools/specimen.html`, today next to proposed in both themes
  at actual size with LIGHT WORK's and BUS STOP's real copy, plus a size
  switch for the site body and the one-grey alternative. `tools/check-tokens.js`
  fails when page.css or keystatic.config.tsx disagrees with index.html on a
  shared value; check-harvest.js runs it. A `specimen` entry in
  `.claude/launch.json` serves the repository so the fonts load.
- **Measured:** today's grey is 5.42:1 on black and 2.78:1 on white, and the
  footer's is 2.29 and 1.68. Proposed `--text-2` is 5.44 / 5.52, `--edge`
  (lines, not text) 6.56 / 3.20. The only single grey that clears 4.5 on both
  is `rgb(117,117,126)`, at 4.60 / 4.56. The specimen measures these live.
- **Checks:** specimen viewed at 1024px and 375px, both themes, no sideways
  scroll, fonts loaded, no console errors; check-tokens passes on the repo and
  fails on a copy with a drifted colour and mark size.
- **Needs Robert:** the five questions. Once answered, 1, 2 and 5 ship on their
  own (a few lines of index.html, and the single-grey rule in `AGENTS.md`
  rewritten); the body size goes with UX-4; Harvest takes the editor values
  with UX-2.

**Record, 2026-10-10, second pass: Claude.** Branch `ux-1-decisions`.
- **Robert's answers:** (1) one fixed grey, (2) footer and copyright in it,
  (3) a zigzag under the chosen footer label, not a straight line, with 90°
  vertices, about the x-height tall, (4) site body 12px, (5) keyboard focus
  outlines on the site's controls. They are recorded in `STYLE-GUIDE.md`,
  Decisions.
- **Live in `index.html`:** words use `--text-2` `rgb(117,117,126)`, 4.60:1 on
  black and 4.56:1 on white. That covers the footer, the copyright, titles,
  labels, captions, the glyph controls, SEND, and the no-WebGL labels. Field
  underlines use `--edge` (3.20:1 or better). The seam, dividers and quote
  bars use `--rule`, the old `--accent-dim`, at the same value. Keyboard focus
  is a 1px ink outline on ×, ←, the caret, SEND, the footer, the field mark,
  the sibling row, links, and the icon keys. The icon row's shader grey is
  unchanged. `AGENTS.md` records the new rule.
- **Specimen, draft 2:** the decisions applied; the zigzag under the chosen
  label is drawn in both themes, with ABOUT open, and with keyboard focus.
- **Checks:** a local build of the site, in both themes and at 375px. The
  computed colours were read off the footer, copyright, title, close mark,
  form labels, field line and SEND. Keyboard focus was measured on × and the
  footer, and the ring was seen in a screenshot. The no-WebGL fallback was
  loaded, and the console showed no errors. check-tokens and check-harvest
  pass.
- **Open, needs Robert:** his look at the zigzag. Once approved it ships to
  the footer, and the footer's focus ring moves to 4px out so it clears the
  teeth. That closes UX-1. Body 12px is adopted with UX-4.

**Record, 2026-10-10, third pass: Claude. UX-1 DONE.** Branch `ux-1-zigzag`.
- **Robert's corrections:** the zigzag at half the height; keyboard focus on
  it drawn as a bold zigzag instead of an outline, as a field thickens its
  line; and the zigzag only in the site's footer (sections, ALL, ABOUT,
  CONTACT), nowhere else.
- **Live in `index.html`:** a 3px zigzag with 90° vertices and a tooth every
  6px, 1px in the label's ink, under the chosen footer label. Keyboard focus
  on any footer label draws it at 2px, and the footer has no outline (the
  browser's own ring is switched off there too). Narrow phones follow the
  6px padding.
- **Specimen, draft 3:** the same, plus a footer row in "Every state".
- **Checks:** a local build in both themes and at 375px. With real Tab
  presses, a focused label measured bold, in ink, with no outline, and the
  screenshot shows the bold zigzag beside the thin one. CSS braces and script
  syntax pass.
- **Seen in passing, not caused by this work:** after one Tab press the icon
  row showed only a few icons, with blank space to their right. The live site
  does the same. It is recorded as a separate task.
- **Next:** UX-2. Body 12px still waits for UX-4.

**Review, 2026-10-10 — Codex.** Reviewed `STYLE-GUIDE.md`,
`tools/specimen.html`, and the shared-value checker at main `128d067`.
UX-1 establishes a usable visual baseline; proceed to the isolated UX-2
prototype. Robert's fixed grey, footer zigzag/focus treatment, and 12px site
body decision stand. This accepts the foundation, not a completed Harvest
workflow or the final site content layouts.

- **Evidence:** served the specimen locally and inspected its rendered
  comparisons and DOM at a 1280px browser viewport. Fonts reported loaded,
  document width matched the viewport, and the displayed secondary-text
  ratios were 4.60 on black / 4.56 on white. `node tools/check-tokens.js`
  passed (3 shared names and 2 mark sizes). This review did not repeat
  Claude's mobile or deployed-site regression tests.
- [x] **Claude, carry into UX-2: keep disabled labels readable.** The guide
  says disabled controls stay readable, but its state table and the specimen
  use `--rule` for disabled quiet buttons, toggles, and list rows. That is
  the decorative grey (2.29 on black / 1.68 on white). Use `--text-2` for
  their words and distinguish unavailability through control treatment and
  an explanation where needed. Align the guide and specimen before copying
  these styles into Harvest. This is an internal legibility requirement,
  not a claim that disabled controls fail a contrast conformance rule.
- [x] **Claude, carry into UX-2: distinguish state drawings from keyboard
  proof.** The specimen says every state cell is live, but its footer anchors
  have no `href` or explicit `tabindex`, several list examples are static,
  and the clickable project rows have no keyboard activation handler.
  Pressing Enter on the first project row did not select it. Label static
  examples honestly or make the representative controls keyboard-operable.
  Prove focus, activation, selection, and field errors in the isolated UX-2
  workflow; drawn `.is-focus` examples alone are not that proof. This finding
  concerns the specimen, not Claude's separately recorded site Tab test.
- **Scope of the passing checker:** it compares names present in both
  stylesheets and sets of their values, plus custom-mark sizes. It does not
  prove theme assignment, missing shared tokens, preview fidelity, or
  interaction behavior. Extend coverage as UX-2 adopts the new tokens and
  UX-5 establishes preview parity; retain visual checks in both themes.

### UX-2 — Reorganize Harvest around the selected project

**Finding:** Collect has five competing columns (Folders, Projects, Pending,
Accepted, Rejected). Organize's wrapping toolbar mixes project settings,
image operations, view controls and panel toggles. Editing already happens
in both modes, making the boundary hard to understand.

- [x] Prototype **Collect / Edit** as two working modes, with Edit replacing
      Organize's label. They are revisitable workspaces, not mandatory wizard
      steps. Keep the selected project and sidebar position stable across them.
- [x] Keep Projects at the left in BUILD / DESIGN / ART order (in the
      footer's order since 2026-10-10, when sections became content and Add
      section arrived). Keep project creation and Add section there; move
      working titles and less frequent settings into the selected project's
      settings.
- [x] Collect answers “Which material belongs in this project?” Put folders
      and websites in its Sources area. Present one review workspace with
      Pending / Kept / Rejected filters and counts, Pending by default; do not
      permanently give rejected material an equal column. Preserve source
      provenance, individual/batch decisions, and the existing review history.
- [x] Clarify actions: Keep makes material available to Edit; Reject remembers
      an unwanted match; Reset decision permits reconsideration. Put less
      frequent queue housekeeping in a secondary menu, explicitly stating
      whether it hides an item or forgets a decision. Rename existing states
      carefully; do not discard history or change recrawl behavior accidentally.
- [x] Edit exposes **Content / Images / Layout**, with Project settings for
      grouping, working titles, and share/search information. Reuse existing
      fields and operations. Account for ABOUT, CONTACT and site settings as
      well, so “main editor” does not mean project editing only.
- [x] Use an image grid for overview and ordering; selection opens a stable
      details panel for caption, alt text, rotation, and alternate copies.
      Preserve list inspection, grouping/separation, moves, removed-item
      recovery, and comparison of copies without showing a large form per tile.
- [x] Apply this control placement consistently:

| Location | Scope |
|---|---|
| Application header | Collect/Edit, background activity, site-wide publishing review |
| Project header | Project name, saved state, Save project, Preview |
| Workspace toolbar | Search, grid/list, thumbnail size |
| Selection toolbar | Selection count, group/separate, move, remove |
| Details panel | Fields and actions for the selected object |

- [x] Show selection actions when applicable; keep their location stable.
      Put InDesign scanning beside source controls in Collect. Right-click
      menus accelerate visible actions rather than being their only entrance.
      Preserve keyboard operation and offer alternatives to drag-only actions.

**Done when:** a user can identify the selected project, current mode, affected
items, and next action without interpreting a tooltip or a wrapping button row.

**Record, 2026-10-10 — Claude.** Branch `ux-2-shell`. Scope: Harvest's page
(`tools/harvest/page.*`), two server messages, and the docs that name its
controls. No state, endpoint or recrawl behaviour changed.
- **What changed:** Collect / Edit in the application header, with Publish and
  the status line. The Projects list at the left in both modes, New project and
  Add section at its foot, and a note that ABOUT, CONTACT and the site's
  settings are edited in Keystatic. A project header with the name in both
  modes; in Edit, *Unsaved changes*, Preview and **Save project** (was Write to
  project — the same three writes). Collect is Sources (folders, websites,
  InDesign) beside ONE review list with Pending / Kept / Rejected and counts,
  a workspace toolbar (find, filters, order, **Clear and forget** menu that says
  for each item whether it hides or forgets) and a selection toolbar that is
  always there (Keep, Reject, Reset decision, Move to…). Edit is Content (title,
  detail lines, description, kept text), Images, Layout (layout, expand, icon,
  wordmark) and Settings (section, order, hold back, sub-project, client,
  working titles, share description). Images opens on a Grid with a details
  panel: click selects one work and shows its copies, alt text and caption;
  ⌘-click and Shift-click extend; List is kept as it was. Extract text and Show
  original are buttons there now, not right-click only. The style guide's
  editor values are live in Harvest: 13px Book, `--text-2` / `--edge` /
  `--rule`, three button kinds at 28px, tabs with a line, rows with a bar.
  Disabled controls keep readable words and turn dashed (guide and specimen
  aligned); the specimen says which state cells are drawings, and its project
  rows answer Return and Space.
- **Renamed on screen only:** Accept → Keep, Accepted → Kept, Undo → Reset
  decision, Organize → Edit, Write to project → Save project, As written → As
  saved. The server still stores `accepted`, `pending`, `rejected`, `written`.
- **Checks, on an isolated copy** (a scratch HOME, a worktree's content,
  fixture folders): crawl → keep seven pictures with the selection toolbar →
  Edit › Images groups them → Save stops at work 5 with its alt field marked
  (doubled ink line, square, sentence, focus in the field) → alt text typed,
  error gone → Save writes the two new works and nothing else (diff read) →
  keep a passage → place it in the description → *Unsaved changes* → switching
  project asks first and Cancel stays → Save → Preview shows the saved text.
  Keyboard with real keys: Return selects a project row, the focus ring is
  drawn; in the grid Return selects, Space adds, arrows move. Both themes, 1440
  and 1024 wide; at 1024 with Preview open the side panels give way instead of
  overlapping. Right-click menus on a card, a project and a work; Clear and
  forget; Reset decision in bulk; Move to…. `check-harvest` and `check-tokens`
  (now 6 shared names) pass. Test writes reverted.
- **Fixed in passing:** a card's right-click menu threw before it opened
  (`page` used before it was defined), so it had not worked at all.
- **Defaults I chose, for Robert to judge by using it:** Grid is Images'
  default (a new remembered key, so an old List preference does not hide the
  panel); a click on a work selects it alone, as Finder does, where it used to
  tick; Edit opens on Images and remembers its tab; Save and Preview show in
  Edit only, keeping his 2026-10-06 rule that Collect does not write.
- **Not done, and why:** ABOUT, CONTACT and the site's settings are listed,
  not editable — a real editor for them needs server endpoints and the build
  check, and is a task of its own. *Unsaved changes* covers the project's
  fields only; what is kept in Harvest but not yet saved to the file, and the
  publishing review, are UX-3's. At 1024 wide with Preview open the selection
  toolbar wraps to two lines.

**Follow-up, 2026-10-10 — Claude.** Robert asked for the site footer's
zigzag in Harvest: the chosen tab now carries it in place of the straight
underline (Collect / Edit, the Edit tabs, Pending / Kept / Rejected, Grid /
List, S M L, Preview's sources), bold under keyboard focus with no outline,
as in the footer. The two images are copied from `index.html` under the same
names, so `check-tokens.js` now compares 8 shared values. `STYLE-GUIDE.md`
and the specimen say the same.

### UX-2b — Edit ABOUT and CONTACT in Harvest

**Requested by Robert, 2026-10-10.** UX-2 left them listed in the Projects
column as "edited in Keystatic for now". Bring them into Harvest so the main
editor covers the whole site's copy, not only projects. Site settings are not
part of this task.

- [x] **Where:** ABOUT and CONTACT as rows of their own under SITE in the
      Projects column, replacing the note, chosen like a project (the bar at
      the left). Choosing one opens Edit with a single form and no Images,
      Layout or Settings tabs; Collect does not apply to them.
- [x] **Fields, exactly Keystatic's** (`keystatic.config.tsx`, singletons):
      ABOUT is `content/about.mdoc`: title, detail lines, and the description
      as the file's Markdoc body, with the same formatting toolbar as a
      project's description. CONTACT is `content/contact.json`: email address
      and intro copy. No new fields; Keystatic stays the schema of record.
- [x] **Saving:** one Save in the project header, written the way Keystatic
      writes these files (`.mdoc` with JSON frontmatter for ABOUT, plain JSON
      for CONTACT — `AGENTS.md`, "The CMS decides the content filenames").
      Send only the fields changed, catch up with GitHub first, and run
      build.js before and after as `/api/project` does; a save that breaks the
      build writes nothing. *Unsaved changes* and the ask-before-leaving rule
      apply as they do to a project.
- [x] **Publish and Preview:** a changed ABOUT or CONTACT counts toward
      Publish under its own name; Preview opens the site with ABOUT or the
      contact form showing.
- [x] **Done when:** both can be edited, saved, reopened and previewed in
      Harvest; the saved files open unchanged in Keystatic; `node build.js`
      passes. Test on isolated copies only. The real copy is Robert's: the
      placeholder email (`hello@studio.xyz`) and empty intro are content for
      him to fill, tracked in `PUNCH-LIST.md`, not something this task fills.

**Record, 2026-10-10 — Claude. UX-2b DONE.** Branch `ux-2b-about-contact`.
- **What changed:** ABOUT and CONTACT are rows under SITE at the foot of the
  Projects column, chosen like a project. Either opens Edit as one form with
  no tabs, and the header's button names it (Save ABOUT, Save CONTACT). ABOUT
  is Content's title, detail lines and description, without the kept text;
  CONTACT is email address and intro copy. The intro's help line says the
  contact form has no place for it yet — build.js carries it but the site
  does not show it. Choosing one switches to Edit; Collect shows its "pick a
  project" state. Server: `GET/POST /api/site`, written as Keystatic writes
  the files; the build check runs on a copy with every singleton and no
  projects (`throwaway()`, which `checkAlone()` now shares). Publish names
  them `about` and `contact`; Preview opens `#about` or `#contact`. A refused
  save marks the field build.js named, with a sentence saying what to do.
- **Checks, on an isolated copy:** an empty title and an invalid email are
  refused with the field marked and nothing written; a description edit and
  a CONTACT save write only the changed lines (diffs read, the rest
  byte-for-byte as Keystatic left it — an unchanged save reports nothing to
  save); reopening shows the saved values; leaving with unsaved changes asks
  first and Cancel stays, to a page or to a project; Preview points at
  `#about` / `#contact`; Return on the ABOUT row opens it with the focus
  ring drawn; a project opened afterwards has its own fields and tabs back.
  A project save still runs its build check, and still refuses a failing
  one. `node build.js` passed with the test edits in; they were reverted.
- **Not checked:** opening the saved files in Keystatic itself — inferred
  from the files being byte-identical in format to what it wrote.

**Review fixes, 2026-10-11 — Claude**, for Codex's two findings on PR #46.
Branch `ux-2b-review-fixes`.
- **P1, a slow answer overwrote the form.** A project's details arriving
  after ABOUT's filled the form with the project while the header said ABOUT,
  and Save went to the project. `loadProj()` now drops an answer for a
  project no longer selected, as `loadDoc()` already did; `loadOrg()` drops a
  stale answer for the works too, which had the same fault between two
  projects. Checked by holding answers back and releasing them late: project
  → ABOUT, CONTACT → project, and project → project all keep the selection,
  its fields and its works.
- **P2, an existing error hid a new one.** build.js stops at its first
  failure (sections, ABOUT, CONTACT, site settings), so with ABOUT already
  broken an invalid CONTACT email saved. A save of ABOUT or CONTACT is now
  checked with that file among minimal stand-ins for everything else
  (`STAND_IN` in harvest.js), so only it can fail. The stand-ins are built
  alone first; if build.js comes to want more than they hold, the save is
  refused with a message saying so, never passed. Checked: a broken ABOUT
  or a broken section no longer lets an invalid email through, valid saves
  still pass, a save that leaves ABOUT's own existing failure unchanged is
  still allowed (as for a project), and a deliberately broken stand-in
  refuses. Test edits reverted.

### Harvest follow-up — Match source artwork and reuse source text as image data

**Requested by Robert, 2026-10-10; backlog, not part of active UX-2b.**
**Deferred until after launch (Robert, 2026-11-15).**
DAILY SHAPES has generic JPEG names such as `IMG_0002.jpg`, while the
corresponding Illustrator filenames hold the intended title/date/time
(for example `Design 10-12-2016 23.01 PM.ai`). The screenshot shows a local
`2016/500px` JPEG at 500 × 281 and sibling `4k` and `ai` folders. Their
correspondence and higher-resolution contents have not yet been verified.

- [ ] **Preview and match source artwork to existing works.** Investigate
      thumbnail/render support for Illustrator sources, including files with
      and without PDF-compatible content. Show a source preview beside the
      JPEG and its full filename; allow manual linking, and offer visual-match
      candidates where reliable. Require review for uncertain matches; never
      infer correspondence from directory order or generic JPEG numbering.
      Keep a link to the source without adding a second published work.
- [ ] **Use the matched Illustrator filename as the work title.** Offer a
      reviewed action to use the filename without `.ai`, preserving its date
      and time as written. Do not substitute filesystem modification dates
      for creation dates or silently normalize ambiguous dates. Preserve
      existing authored titles and captions unless Robert chooses replacement.
      Verify where title belongs in the existing image schema and caption
      presentation; any new field must round-trip through Keystatic, Harvest,
      build and site. A title is not an alt-text substitute.
- [ ] **Check image quality separately from metadata.** Distinguish the
      source asset's pixel dimensions from its displayed thumbnail. Compare
      matching `4k` exports and original artwork against 500px copies; make
      it possible to choose a better rendition while retaining the work's
      title, caption, order and source link. Do not assume the folder name
      proves resolution or silently replace a chosen image. Flag insufficient
      resolution for the intended enlarged view; upscaling adds no detail.
- [ ] **Place selected kept text into image data.** Extend the existing
      passage-to-caption/alt workflow so a selected excerpt, rather than the
      whole passage, can supply a chosen work's title or caption/description
      and other supported metadata. Include PDF and other extracted text;
      retain the document/page reference where available. Show the destination
      work and field, allow editing before application, and make append versus
      replace explicit. Source text remains available; unrelated text and
      existing metadata must not be overwritten accidentally. Preserve the
      standing NOISE alt-text hold.
- [ ] **Prove on isolated DAILY SHAPES examples:** correctly match a dated
      Illustrator file to a generically named JPEG; show a clear fallback for
      unpreviewable/ambiguous sources; review filename-to-title; compare a
      higher-resolution copy; place only a selected PDF excerpt into the
      chosen image field; verify save/reopen preserves text, order and links.
      No real-content changes or publication as part of this planning task.

### UX-3 — Make saving and publishing states unambiguous

**Finding:** review decisions persist, image edits live in Harvest's state,
project details can remain only on screen, and Write to project executes
several writes that can partially succeed. Publish applies across projects,
even while a different project is selected.

- [x] Map the actual storage behavior before changing labels. Define visible
      states for unsaved edits, material kept in Harvest, saved local project
      files, and published content. Keep project visibility (held back) separate
      from whether edits are saved. Never describe every persisted state as
      “on the site.”
- [x] Provide one clearly scoped Save project action and persistent status.
      Preserve unsaved work across mode/project changes or explicitly offer
      save/discard/cancel. Show which parts saved if a later step fails;
      preflight applicable validation before writes where practical. Do not
      imply the current multi-step write is one all-or-nothing operation.
- [x] Surface missing requirements next to their fields and link a concise
      summary to the affected item. Keep NOISE's existing alt-text gate and
      hold unchanged; this task is not permission to fill or bypass it.
- [x] Design a site-wide publishing review that names included projects and
      changes, distinguishing saved work from newer unsaved edits. Reconcile
      Harvest's direct-push implementation with the required pull-request flow.
      Distinguish submitted/merged, deploying, deployed, and failure; a push
      alone is not evidence that visitors see the new content.
- [x] Keep publishing tests isolated while Harvest output is held. Provide
      actionable error recovery without losing local work or including unrelated
      edits. No real content publication is needed to complete this UX task.

**Done when:** switching projects, reopening the app, a validation failure, and
a failed publish all leave the user able to tell what was retained and where.

**Record, 2026-10-11 — Claude. UX-3 DONE.** Branch `ux-3-save-publish`.
Scope: Harvest (`tools/harvest.js`, `tools/harvest/page.*`) and the docs that
describe it. No content touched; nothing published.
- **The storage map, as found:** typed fields lived only in the page (lost on
  reload or quit; switching project asked "Discard them?"); review decisions,
  kept pictures and passages, and the works' order / alt / captions / turns /
  removals lived in Harvest's `state.json`, invisible as "not saved"; Save
  project wrote the files on this Mac; Publish committed and pushed straight to
  `main` — which the ruleset has refused since 2026-10-09, so **Publish could
  not have worked**, and a refused push would have left the commit stranded
  where the next Publish read "nothing new".
- **What changed.** The project header says where the chosen project's (or
  ABOUT's, CONTACT's) edits are, in both modes: *Not saved: …* naming the parts
  (edited fields, N new works, works taken off, changes to the works, kept
  pictures, kept passages), *Saved on this Mac, not published*, the publish
  stages, *Published*; and apart, *Held back: the site does not show it*. The
  Projects column says it in short under each name. On screen "draft" became
  "held back" everywhere: a draft is now also what unsaved fields are kept as.
  **Unsaved fields are kept** (`state.drafts`), so switching project or mode,
  reloading or quitting loses nothing and nothing asks; reopening puts back
  only the fields the draft changed. **Discard unsaved fields** in the header.
  **Save project checks before it writes**: every work without alt text is
  named in one summary with a link to each (tiles marked, the first opened),
  a turned GIF and pictures coming off the site are asked before the fields
  are written. A field build.js refuses on a project now opens its tab marked,
  as ABOUT and CONTACT already did. **Publish… opens a review**: what goes and
  what changed in each against GitHub's copy, what stays behind because it is
  not saved (flagged when newer than what goes), and how the last publish
  went. **Publish is a pull request**: commit content/ and images/ on main,
  rebase, build.js on exactly that commit in a worktree, push `harvest/<time>`,
  `gh pr create`, `gh pr merge --merge`; then the live page is fetched until
  it is byte-identical to that build (checked possible first: origin/main
  built locally matched the live page byte for byte). Ten minutes without a
  match says *not confirmed*, with the deploy preview's verdict if it failed.
  It refuses on another branch, or with a non-Harvest commit ahead of GitHub.
  Saves wait while a publish runs.
- **Checks, on an isolated rig** (a clone with a local bare repo as GitHub, a
  stub `gh` that opens and merges pull requests there and builds the merged
  main as the "live" page, a scratch HOME): edit BUS STOP's title, switch to
  CANOPY and back — kept, no prompt; restart the server — still there in
  Collect and Edit; Save — *Saved on this Mac, not published*; Discard —
  fields back; three kept pictures without alt text plus a field edit — Save
  wrote nothing (git status read), summary linked Work 1–3, links open each
  with its field focused; a two-character icon — Layout tab, field marked.
  Publish: review listed both projects and the newer CANOPY fields as staying
  behind; merge refused — PR left open, *Sent to GitHub, not merged*, commit
  kept; publish again — PR #2 carried the earlier commit, merged, *Published*;
  broken build, a clash with a "phone" commit, GitHub unreachable, another
  branch, a foreign commit ahead — each refused with nothing lost, commit
  undone, no conflict marks, worktree removed; deploy never appearing,
  Harvest reopened past ten minutes — *Merged, not confirmed live* with the
  preview's failure. Both themes at 1440. `check-harvest` passes. Read-only
  against Robert's real `state.json`: every project shown as not saved has
  real kept pictures waiting, none falsely.
- **Fixed in passing, found while testing:** a file's stray trailing space in
  alt text made untouched works read as changed (now compared trimmed, as
  Save writes them).
- **Not checked:** the real `gh` and SSH push from Harvest.app's environment —
  never exercised, since nothing may be published while his output is held.
  The first real Publish is the test; its failure messages say what to do.
- **Not done:** choosing which saved items go in one publish (all saved
  content goes; the review names it all); reverting the works to the file
  (Discard covers typed fields only).

**Review fixes, 2026-10-11 — Claude**, for Codex's two findings on PR #48.
Branch `ux-3-review-fixes`.
- **P1, a draft that could not be stored was lost on switching.** Leaving a
  project let go of the form at once, and a refused draft request was only
  said in the status line. The form is now let go only once Harvest holds the
  draft; if it cannot be stored, Harvest stays on that project, edits in the
  form, and says so. A pending or failed draft is sent again before leaving,
  and an answer for an older draft cannot mark a newer one stored. Checked
  in the browser with the draft request made to fail: clicking another
  project, and the right-click Project settings, both stayed with the edit
  intact; with storage back, the switch went through and the edit returned.
- **P2, a picture replaced at the same address was called live too soon.**
  The page alone stays byte-identical, so the OLD deploy matched. The live
  check now also compares every picture the publish adds or replaces. Checked
  on the rig: an SVG icon changed in place, page identical to the old deploy
  (compared), no deploy — still *deploying* after 20 s; the new build served
  — *Published* within 15 s.
- **In passing:** "Created X as a draft" now says "held back", like the rest.

### UX-4 — Refine the site's content layouts

**Finding:** Standard puts the image left and text right, then expanded viewing
moves the image right. Thumbnails consume roughly a quarter of content height;
titles have little emphasis. Grid uses cropped 16:9 cells. Missing imagery can
still silently produce placeholders. Some sparse pages also lack authored copy,
which styling alone cannot fix.

- [x] Prototype three understandable choices: **Project** (existing
      `standard`), **Collection** (`grid`), and **Text** (`text`). Keep existing
      stored values/URLs compatible; the contact form retains its own layout.
- [x] Project: keep the main image in a stable region across overview and
      expanded viewing. Keep title, close, and return controls predictable;
      preserve local return versus global close and history behavior.
- [x] Establish title → short project facts → description hierarchy. Try a
      bounded thumbnail strip instead of a fixed share of the content height,
      while preserving the established size caps and reading measure. Body
      text is decided at 12px (Robert, 2026-10-10; `STYLE-GUIDE.md`, Type).
- [x] Separate client identification from project imagery: a wordmark should
      not automatically displace the main photograph. If this needs a new
      authoring choice, carry it through the schema, editors, build, and site.
- [x] Collection: brief introduction plus image grid. Offer deliberate whole
      image versus crop behavior; respect portrait drawings and other aspect
      ratios. Keep text expansion local and restore the reader's position on
      return. Text layout retains a readable column and clear hierarchy.
- [x] Handle missing descriptions/images deliberately, without inventing copy
      or substituting fake artwork. Coordinate the existing placeholder-removal
      task in Phase 7 / `PUNCH-LIST.md` §1; verify usages before removal.

**Done when:** real sparse, long-copy, portrait-image, and many-image projects
work in desktop and phone views. Larger screens gain space without unbounded
images or lines; the settled navigation remains intact.

**Record, 2026-10-11 — Claude. UX-4 DONE, pending Robert's look.** Branch
`ux-4-content-layouts`. Scope: the window (`index.html`), the new `crop`
field through Keystatic, Harvest and build.js, and the docs. No content
touched; nothing published.
- **Names.** Keystatic and Harvest call the layouts **Project / Collection /
  Text**, with a one-line description. Stored values stay `standard` / `grid`
  / `text`, so no file or URL changed; the contact form keeps its own.
- **Project.** The first picture and every opened picture are drawn in ONE
  box from its top-left corner — the left column in landscape (it used to
  sit left and jump right), under the title in portrait (the phone had no
  picture until one was tapped). The picture view's title row is the
  overview's, so nothing moves: measured at 375px, the picture's box is
  35,73 306×219 in both views; with a three-line title, 114 in both. ← and ×
  keep their jobs, routes and history are untouched. The strip is a quarter
  of the window up to **96px** (it was ~155 on a laptop). Pictures cap at
  720×720; the column gap is 32px.
- **Hierarchy.** Title (12px, ink, .08em) → facts (detail lines, 11px grey)
  → description (12px Book, 1.7, .02em, adopted from Robert's decision).
  Empty parts are not drawn. The measure was re-counted: 33em held 71
  characters at 12px, so it is **31em = 66 characters**; the form's is 45em.
- **Wordmark.** No longer takes the picture's place: it opens the facts,
  160×24 at most, in ink, in every layout. No new field was needed.
- **Collection.** New `crop` field (Keystatic checkbox, Harvest's Layout tab,
  build.js): off by default = every picture whole at its own shape in rows
  160 tall; on = square cells 200 wide (2 columns on a phone). Both start at
  the left margin. The clamped introduction fades its last line instead of
  slicing it. The grid's scroll position is kept when the copy or a picture
  is opened and given back on return.
- **Missing content.** The placeholder generators (~120 lines: grey boxes,
  bar-code wordmarks, test icons) are deleted; no project used them except as
  filler. No pictures → Text layout; nothing is invented.
- **Checks.** JS syntax, CSS braces 1:1, `check-tokens`, `check-harvest`.
  Headless Chrome driven over the DevTools protocol (real WebGL, real
  frames) on the real-content build and on an isolated fixture copy (LIGHT
  WORK with 14 pictures, portrait and panorama, as a whole Collection; DAILY
  SHAPES cropped; SP CHAIR with a portrait first picture, wordmark and a long
  caption; COLOSSAL sparse with a wordmark, then with an over-long title):
  1280×800 and 1920×1080, 375×812, 812×375, 768×1024, light and dark,
  `?nogl`, ABOUT, CONTACT, the sibling row, Enter on a thumb, Tab focus on ←,
  Escape twice (picture, then window), the Collection's scroll kept through
  a picture and through the copy (122 → 122). No console errors. Harvest:
  `crop` saved through `/api/project` from a scratch home, file reverted,
  process stopped by PID.
- **Fixed in passing:** a long title ran under the ×.
- **For Robert to judge:** pictures anchored top-left (the alternative is
  sitting on the strip); the wordmark's place and size; 96px strip; 160px
  Collection rows (one landscape picture per row on a phone); square crops.
- **Content, not code:** most published projects have no pictures or copy
  yet, so they now open as a title alone — honest, and it shows what is
  missing. REGENERATIONS writes its facts as bold lines in the description;
  as detail lines they would take the facts' style.
- **Not done:** a long title can wrap one line more in the picture view than
  in the overview (the ← takes 21px), which moves a phone's picture down a
  line. The specimen still shows UX-1's before/after; its "proposed" site
  column is now what is live. Type sizes are not tokens yet — UX-5 adds them
  when Harvest's preview reads them.

**Review fix, 2026-10-11 — Claude**, for Codex's P2 on PR #50. Branch
`ux-4-filmstrip-wrap`. Opening a picture in a whole-picture Collection kept
the grid's `flex-wrap: wrap`, so the strip broke into rows hidden under its
96px and the later pictures could not be reached. The opened-picture strip
now sets `nowrap`. Checked with a 30-picture fixture: 1280×800 with WebGL,
scrollWidth 4072 / scrollHeight 96, last thumb scrolls fully into view;
375×812 `?nogl`, 3650 / 96; the cropped Collection, 944 / 96; back to the
grid, wrapping returns.

### UX-5 — Connect composition to an accurate preview

**Finding:** As written previews saved files, not all unsaved edits. The separate
description preview uses 13px type against the site's 11px and loads fewer font
styles. The editor can therefore show a different composition from the result.

- [x] Show formatted description editing directly, keeping the current Markdoc
      vocabulary and Keystatic compatibility. Select an editor approach on its
      merits; editor dependencies must not reach the public site. Preserve all
      supported marks, lists, links, quotes, and dividers through save/reopen.
- [x] Use the actual site rendering for page preview and distinguish **Editing
      preview**, **Saved preview**, and **Live**. An editing preview must include
      pending edits without silently saving them into the project or publishing.
      Until it exists, label the saved preview accurately.
- [x] Provide a large preview mode plus optional side-by-side viewing, desktop
      and phone sizes, and layout choices with useful visual examples. Changing
      the editor's pane width must not masquerade as a chosen device size.
- [x] Make selecting content and seeing its result a short round trip. Match
      fonts, formatting, image order, crop behavior, and layout with the site;
      remove competing approximate previews or identify their limited purpose.
- [x] Preserve the preview's separate origin and prevent editing previews from
      overwriting `dist/` used by another process. Check responsiveness during
      edits and project switches; do not rebuild expensively per keystroke.

**Done when:** save/reopen produces the composition shown in the editing preview,
and the interface never confuses pending edits, saved files, and the live site.

**Record, 2026-10-11 — Claude. UX-5 DONE, pending Robert's look.** Branch
`ux-5-editing-preview`. Scope: Harvest (`tools/`), one line of `build.js`
(it lends its description renderer to the new check when required, and runs
as before when run), the docs. The site's `index.html` is untouched; no
content touched; nothing published.
- **Description, formatted.** Edit › Content shows the description as the
  site sets it — PP Neue Montreal 12px / 1.7 / .02em at the 31em measure,
  the site's rules for every mark, list, quote, divider and link — and the
  toolbar formats it (pressed buttons carry the zigzag). Engine: ProseMirror,
  chosen because Keystatic is built on it (already installed, no new package;
  the two editors agree on what a description is) and because a hand-rolled
  contenteditable writes different markup per browser and breaks undo.
  Written with Markdoc's own `format()`, as Keystatic does, plus escaping
  (format() prints `*` and `{%` as typed). Served to the page from
  node_modules as browser modules — no bundler; nothing reaches the site.
  **Markdoc text** is one click away, and a description the editor cannot
  hold (inline code, a block-level tag) opens there with a note: nothing is
  dropped. An untouched description is never rewritten.
- **Three previews.** **Editing preview** = the site with the chosen
  project's (or ABOUT's) unsaved fields and its works as Images has them —
  order, removals, captions, turns, pictures not yet copied in (stand-ins);
  a held-back project is shown and labelled. **Saved preview** = the files on
  this Mac. **Live**. Both local ones build in a throwaway copy, so looking
  saves nothing, publishes nothing, and no longer rebuilds `dist/` in place.
  Each label says what it is in the message line.
- **Sizes.** Desktop 1280×800 and Phone 390×844, drawn at that size and
  scaled to fit (the line says the scale), so a narrow pane never passes for
  a phone. **Beside** (the pane) or **Large** (over the work, Projects kept).
- **Round trip.** The Editing preview rebuilds ~0.7 s after typing pauses —
  never per keystroke; a build is ~0.1 s. Picking a work in Images opens that
  picture in the preview without a build, and it stays open through rebuilds.
- **Layout** is three drawn choices (Project / Collection / Text), arrow keys
  included; the menu stays the stored value.
- **Removed:** the unused description-preview endpoint (`/api/preview`) and
  its copy of build.js's tags, the competing approximate preview.
- **Checks.** `check-harvest` (now also: the editor modules and every
  imported package served, and `check-description`), `check-tokens` (now
  also the body type and the mark sizes in Harvest's editor),
  `node tools/check-description.mjs`: every description in content/ (40
  files, ABOUT included; 5 have copy today) and fixtures (every mark, nested list, quote, divider, both line breaks,
  Markdown punctuation typed as words, whitespace at a mark's edge) render
  identically through build.js's own renderer and read back unchanged; the
  check was seen to fail with escaping disabled. In the in-app browser on a
  scratch Harvest from the worktree (scratch home, stopped by PID): typed,
  bolded, listed, numbered, quoted, linked, divided — the Markdoc in the
  file is right each time; Return in a list, Return out of an empty item,
  Shift-Return, a line starting with "-" escaped. **Save → the saved build
  is byte-for-byte the Editing preview's build** (DAILY SHAPES: description
  and layout edits); reopened, the editor shows the same Markdoc, not marked
  unsaved. BUS STOP: a turned HEIC moved first, a new JPEG, one work
  removed, a caption — the Editing preview showed that order and those
  shapes, and after Save the saved build had the same five pictures in the
  same order with the same shapes and caption (one ratio 0.714 vs 0.715: the
  1500px stand-in's rounding). Saved preview byte-identical to `node
  build.js`. 54 characters typed: no rebuild while typing, one after. Four
  project switches in a row land on the last. ABOUT's draft reached only the
  Editing preview; the file was untouched. Desktop and Phone, Beside and
  Large, light and dark. Test writes in the worktree reverted; no `dist/`
  created; Robert's Harvest (and his working copy) not touched.
- **For Robert to judge:** the default pane is 420px wide, where Desktop is
  drawn at about a third — Large is the way to read it; the layout
  drawings; Phone at 390×844 (iPhone size; Safari's bars take some of it).
- **Known limits.** In the editor two typed spaces show as two (ProseMirror
  needs `pre-wrap`); the site shows one. No button nests a list (a nested
  list from Keystatic opens and saves fine). Live is the deployed site, so
  in the Phone size it is a phone's width, not its touch. A loose list
  (blank lines between items, hand-typed) is written back tight — it looks
  the same on the site. Not yet tried in Harvest.app's WebKit itself, only
  the in-app browser: import maps and modules need Safari 16.4+, which macOS
  26 has.

**Review fixes, 2026-10-11 — Claude**, for Codex's two P2 findings on PR
#52. Branch `ux-5-review-fixes`.
- **P2, formatting at punctuation came back as asterisks.** Italic over
  "(aside)" in "before(aside)after" was written `before*(aside)*after`,
  which Markdown cannot read as italic (a `*` between a letter and
  punctuation neither opens nor closes). A sweep of every mark against
  every kind of neighbour found three such arrangements, now all handled
  without changing a word: punctuation inside and a letter outside — the
  letter is written as a character reference (`befor&#101;*(aside)*&#97;fter`;
  `&#101;` is "e", shown and read back as "e"); italic touching bold, which
  printed `***` — that italic is written with `_`; a line break at a mark's
  edge — moved outside it. Also found on the way: an empty line made with
  Shift-Return (it read as a new paragraph; now a backslash break), a break
  at the very end of a paragraph (left off: the site shows nothing there),
  and a line starting with spaces then "-" (it became a list). The check now
  runs 9,319 such edges, editor-made, plus the reported case rendered by
  build.js; with the fix switched off it fails. **Every edit is checked
  now, not only opening:** a formatting button whose result would not save
  as shown is refused with a note; typing that would is kept, with a
  warning — seen in the browser with a test hook forcing the failure
  (removed). The reported case, through the toolbar in the browser and a
  reload: `before<em>(aside)</em>after` both times, and the same in the
  Editing preview.
- **P2, an animated GIF from a website became a JPEG in the Editing
  preview.** The preview now takes a website picture the way Save does — the
  same download, named by its bytes — and keeps any JPEG, PNG, WebP or GIF as
  it is. Checked with a two-frame GIF served from a scratch web server as a
  website picture of BUS STOP: the preview's picture is that GIF, byte for
  byte.

### UX-6 — Sequence and acceptance journey

Implement in focused steps: **UX-1 guide → UX-2 shell with UX-3 state model →
UX-4 site layouts → UX-5 connected editing/preview → complete journey checks.**
Resolve save semantics while restructuring the editor, not after polishing it.

Before extending the prototype across the editor, record the sample/design
review, save/reopen and preview evidence, and difficult-case results here or
in the linked test record. Claude supplies concrete options with recommended
defaults; Codex reviews consistency and gaps; Robert judges material visual
choices. Remaining unknowns stay explicit rather than being called complete.

- [x] First prototype: one complete **BUS STOP** session on isolated content
      and state. Find material → keep it → edit text → order/select images →
      choose layout → preview → save → reopen → compare the saved result.
      Preserve source files and prior decisions. Test publishing failures without
      releasing Robert's held content.
- [x] Add long text (LIGHT WORK), a portrait work, a many-image collection,
      sparse content, and a held-back project. Use isolated fixtures where real
      content is incomplete; do not edit NOISE to manufacture a passing test.
- [x] Check both themes, keyboard focus and operation, readable labels and
      validation, selected/batch states, empty/loading/error states, narrow
      desktop windows, and phone previews. Measure long-session tasks such as
      repeated project switches and image reordering, including responsiveness.
- [x] Run applicable `STRESS-TESTS.md` checks for routing/history, image return,
      contact behavior, resize, keyboard/VoiceOver, and no-WebGL fallback.
      Extend that test record with these journeys rather than maintaining a
      second test log. Follow the Harvest skill for isolated tests and PID cleanup.
- [x] Update the guide and relevant operating instructions with final behavior;
      record completed task IDs and evidence here. Reconcile overlapping launch
      checklist items only when their actual acceptance checks pass.

**Record, 2026-10-11 — Claude. UX-6 DONE, pending Robert's look.** Branch
`ux-6-acceptance`. Scope: Harvest (`tools/`), a new test rig, the docs. The
site's `index.html` is untouched; no content touched; nothing published.
Evidence, case by case, is in `STRESS-TESTS.md`, **Editor journeys**.
- **The journey passed end to end** on an isolated rig — find (a "Wave
  House" folder, by working title) → keep → edit text → order, merge, turn,
  remove, alt text → layout → Editing preview → Save (stopped once for alt
  text, then the second click for a picture coming off) → quit and reopen →
  publish, refused at the pull request, refused at the merge, then live. The
  saved build, the Saved preview and the stand-in live page were
  byte-identical to the Editing preview; source files unchanged.
- **Fixed, found on the way:**
  - **Save project could not be clicked in a narrow window.** At 1024 wide
    with the Preview open, the project header ran 757px into a 480px column,
    under the Preview pane: a click on Save landed on Live, and the message
    line — where every error is said — was 0px wide. The header now wraps;
    Preview and Save stay put on its first line (`STYLE-GUIDE.md`).
  - **Harvest forgot everything at every quit.** Its port changed every
    launch, and the page's remembered choices (column widths, tabs, views)
    are kept per address. It now uses port 47321 (any free one if taken), and
    reopens on the mode and project you left.
  - **Opening a project the first time said "4 works taken off"** for the
    seconds the grouping took. The grouping is now stored only when done.
  - **"Same work as #1? Merge" on a new crop moved #1 to the crop's place**
    at the end. A merge now keeps the earlier place.
  - The Editing preview did not say "Held back" for an unsaved Hold back; the
    publish review said "held back — held back:".
  - Tooling: `tools/test-rig.sh` builds the rig (clone, stand-in GitHub, gh
    and Netlify) that UX-3 and UX-5 each built by hand.
- **Measured:** project switches 7–42 ms, a reorder 7–17 ms, a 13-picture
  crawl 0.5 s, Save of 13 new pictures 1.0 s.
- **Judged and done, 2026-10-11:**
  - **Phone, Project layout, tall first picture:** the description started
    below the fold with nothing to say the column scrolls. Robert: fade the
    last line. Now wherever the window's copy scrolls (Project, Text, ABOUT),
    its last visible line fades while there is more below, as the
    Collection's introduction does, and stops at the end. Checked at 390×844
    and 375×667 (fades, gone at the end), 1280×800, 812×375 and copy that
    fits (never there), after a project switch and a picture closed. Limit:
    when the cut lands in the blank under the picture there is no ink to
    fade — on a 375×667 phone with a tall portrait first.
  - **VoiceOver:** each character of the window copy was its own element,
    churn off or on. Robert was unsure; Claude's call: with churn off,
    `spanify()` splits nothing (AGENTS.md, system 4, reworded — the knob
    still restores the churn by itself). Every line of copy measured the
    same before and after at 390 and 1280; letters now kern as the typeface
    spaces them, a pixel or less. One VoiceOver listen on the iPhone left
    (`STRESS-TESTS.md`, Grid keyboard).
- **Not done:** VoiceOver itself, Harvest.app's own WebKit, the real `gh`
  and SSH push, a real WebGL failure. The `PUNCH-LIST.md` §3 items ran
  clean on a local build and stay unticked: their acceptance is the deploy
  preview.

---

## DONE

- [x] **Desktop text measure** — 66ch reading cap, 96ch form cap, `l-form`
      layout, landscape fill fix *(v70–v75)*
- [x] **Grid keyboard + screen reader** — listbox, roving tabindex, focus
      ≠ selection *(v72)*
- [x] **Footer copyright** — rotated into the right margin *(v73)*
- [x] **No-WebGL fallback** — shader is now an enhancement; the key layer
      becomes the visible menu; seam still follows the menu *(v76–v78)*
- [x] **Deep links + back button** — hash routing, title slugs, push/replace
      laddering, safe in sandboxed frames *(v79–v80)*

---

## PHASE 0 — Insurance

Do before anything else. No risk, ~20 minutes, removes the worst case.

- [ ] Google Takeout export of the Workspace mailbox
- [ ] Screenshot **every** DNS record in Squarespace — especially MX and all
      TXT (SPF, DKIM, DMARC). This is the restore point.
- [ ] Note which Squarespace subscriptions exist and their renewal dates
      (website / domain / Google Workspace are billed separately)

---

## PHASE 1 — Repository ✅ DONE

Everything else hangs off this. Deploying from a repo rather than dragging a
file in is what makes iterative updates possible at all.

- [x] GitHub account if you don't have one; create a repo (private is fine —
      Netlify can still deploy from it)
- [x] Rename the build to **`index.html`** — static hosts look for that name.
      Version numbers in the filename were a workaround for passing files
      through chat; Git handles history now.
- [x] Add the four companion docs to the repo root:
      `CLAUDE.md`, `TO-DO.md` (this file), `STRESS-TESTS.md`, and the
      system handoff
- [x] Commit and push

---

## PHASE 2 — Deploy from the repo ✅ DONE

No DNS changes. Live site and email untouched throughout.

- [x] Free Netlify account → **Add new site → Import from Git** → pick the repo
- [x] ~~No build command; publish directory is the repo root~~ — superseded by the CMS: `netlify.toml` now sets `node build.js` and `dist`
- [x] Confirm the `*.netlify.app` URL loads and the shader runs
- [x] Confirm **deploy previews** are on (usually the default) — this is what
      gives every pull request its own preview URL

---

## PHASE 3 — Claude tooling ✅ DONE

- [x] Connect GitHub to your Claude account (done — the
      `claude.ai/connect/github/callback` redirect *is* the confirmation)
- [x] Go to **claude.ai/code**, confirm `rmaciel-work` appears
- [x] Run one small task end to end: task -> sandbox -> pull request ->
      Netlify preview URL -> merge

Works the same from the browser and the Claude iOS app; sessions persist and
can be monitored from the phone. One door, both devices.

**Not needed:** the GitHub Actions route (`@claude` in issue comments). That
requires a workflow file and a separate API key with separate billing. The
account connection above supersedes it.

**Optional, later:** Claude Code locally on the MacBook, for long sessions.

**Update, 2026-10-10:** the shared instructions record an enforced
pull-request ruleset on `main`; this is no longer optional setup. UX-3 must
make Harvest's publishing flow agree with it. Keystatic's response to a
blocked save still needs verification; use a branch in the editor.

Known gap: routes share the **code and `AGENTS.md`, not conversation memory**.
Decisions that matter get written into `AGENTS.md` or the commit message, or
they don't survive. Truer still with two agents — see the last handoff below.

---

## PHASE 4 — Run the stress tests

Half the closed debt is only verifiable here. See `STRESS-TESTS.md`.

- [ ] Deep links, back button, forward, reload on a deep link
- [ ] `?nogl` fallback at four viewport sizes
- [ ] Real WebGL failure (Firefox `webgl.disabled=true`)
- [ ] Console clean on normal load — no silent degrade
- [ ] Keyboard nav, VoiceOver
- [ ] Fix whatever this surfaces before continuing

---

## PHASE 5 — Debt that needs a real host

> Tracked in `PUNCH-LIST.md`. Work from there; kept here for the reasoning.

- [ ] **Share + search metadata** — description, Open Graph tags, favicon,
      `<h1>`. The real `<title>` is already generated by `build.js` from
      `content/site.json` (verified 2026-10-10); do not redo that part.
- [ ] **404 page** — `404.html`, or the host serves its own, which won't be
      this site
- [ ] **Form endpoint** — replace the mailto with Netlify's native form
      handling. Consider a dirty-state confirm on `×`.
- [x] **`IMAGE_TRANSFORM`** — set to Netlify's Image CDN
      (`/.netlify/images?url=…&w=…`, no `fm`, so the browser's Accept header
      picks AVIF or WebP). Off on `file:` and localhost, where no CDN exists.
      The thumbnail width is MEASURED off the rendered box and rounded up to a
      rung of `WIDTH_STEPS`, so a stylesheet edit to `--car-h` or `--g-cell`
      carries the request width with it and there is no second number to keep
      in step. `MARK_W` / `HERO_W` / `EXPAND_W` stay constants because each is
      a ceiling its element cannot grow past.
      The expanded view was routed through it too at `EXPAND_W` 2048 — it used
      to ask for the camera original, which was harmless while the originals
      were placeholders and a 6.6 MB download once they were photographs.
      **Verify on the deploy preview**, not locally: the URL shape could not
      be tested from the sandbox, and the failure mode is a 404 per image.
- [ ] **Downsize the camera originals in `images/`** — the three Asia Society
      photographs are 4928x3264 / 6.6 MB each, straight off the card, and
      nothing on the site ever shows more than ~2500 px of one. The CDN means
      a visitor no longer downloads them, so this is repo weight and build
      time, not page speed. 2048 px on the long edge at q82 is the target, and
      the real fix is at the upload end: **export before uploading to
      Keystatic**, because the next upload will be full-size again otherwise.

---

## PHASE 6 — Remaining code debt

> Tracked in `PUNCH-LIST.md`. Work from there; kept here for the reasoning.

Host-independent; can run in parallel with Phase 3.

- [ ] **Throttle `resize()`** — currently reallocates the GPU backing store
      and forces two layout reads per resize event. Desktop-only symptom.

---

## PHASE 7 — Real content

> Tracked in `PUNCH-LIST.md`. Work from there; kept here for the reasoning.

The site should not go live on your domain showing placeholders.

- [ ] Icons, copy, images, wordmarks into `CONTENT`
- [ ] Client marks must be transparent with real counterforms — alpha is the
      shape. Request the mark, not the lockup.
- [ ] Every image record needs `ratio`
- [ ] **Combinatorial layout test with the real copy** — a one-line summary
      and an over-long title, every layout, both orientations. This is the
      class of bug placeholder copy hides. Implement alongside UX-4/6;
      record the shared launch result in `PUNCH-LIST.md` §1.
- [x] Delete the placeholder generators once dependencies on them are gone
      — shared with UX-4's deliberate empty-content handling, not a second pass.
      Done in UX-4.
- [ ] Verify hidden-strip images stay off the wire (devtools, real images)

---

## PHASE 8 — Cutover

> Tracked in `PUNCH-LIST.md`. Work from there; kept here for the reasoning.

Five minutes of actual work. Everything above should be finished first.

- [ ] In Netlify: add the custom domain, open **Check DNS configuration**,
      read the current record values off that panel
- [ ] Decide apex vs `www` as primary (apex reads better; the performance
      difference is negligible at 37KB)
- [ ] In Squarespace DNS: change **only** the apex record and the `www` CNAME
      - ALIAS/ANAME if offered → Netlify's apex load balancer
      - otherwise an A record → Netlify's load balancer IP
- [ ] Leave MX and TXT exactly as they are
- [ ] Wait for propagation (up to a day)

---

## PHASE 9 — Verify before celebrating

> Tracked in `PUNCH-LIST.md`. Work from there; kept here for the reasoning.

All four must pass.

- [ ] Site loads on apex **and** www
- [ ] HTTPS certificate issued
- [ ] Mail **to** your domain address from an outside account arrives
- [ ] Mail **from** your domain address delivers elsewhere

---

## PHASE 10 — Cleanup

> Tracked in `PUNCH-LIST.md`. Work from there; kept here for the reasoning.

Wait about a week after Phase 9.

- [ ] Cancel the Squarespace **website** subscription only
- [ ] Keep: domain subscription, Google Workspace subscription
- [ ] Confirm DNS management is still reachable afterwards

---

## NEXT — Video and audio players

Requested 2026-10-09; scope updated by Robert 2026-10-11. Not started.

**Requested scope:** video and audio support within Harvest, using a generic
player and **Cloudflare R2 hosting for both video and audio**. Give the
player a shared visual skin that matches Harvest and the website, following
`STYLE-GUIDE.md`. This extends the earlier video-only hosting decision.

- [ ] **Shared media player and skin:** use a generic, unbranded playback
      foundation in Harvest and on the website; style its controls to match
      both. Cover video and audio, both themes, keyboard operation, and phone
      and desktop sizes. The native HTML media elements below remain the
      default foundation.
- [ ] **Harvest: complete video and audio workflow:** collect/import, preview,
      edit media details, upload to R2, save, and reopen. Keep Editing preview,
      Saved preview, and Live distinct, including local media not yet uploaded.
- [ ] **R2: host both media types:** add upload handling and saved media
      references through Harvest, Keystatic, the build, and the site. Resolve
      the public delivery address under the existing domain/DNS holds below.

Separate follow-on work from CURRENT — Shared UX plan. The editor/layout
redesign can proceed without resolving media hosting. When these players are
implemented, use UX-1's control rules and UX-2/4/5's editing and preview model.

Two players, one design: the browser's own `<video>` and `<audio>` elements
with their built-in controls switched off, and the site's own controls drawn
over them. **No YouTube, no Vimeo, no third-party player, no branding
anywhere on screen.**

This clears the single-file rule because `<video>` and `<audio>` are part of
HTML: the player is code in `index.html`, not a dependency. The one thing that
would break the rule is adaptive streaming (HLS — the format that switches
quality mid-play to suit the connection), which outside Safari needs a player
library. **Default: plain MP4 (H.264 picture, AAC sound), no library.** It
plays in every browser as-is; what it gives up is the quality switching.

- [ ] **Decide where the video files live — the one real fork.** Pictures
      live in the repo; most video cannot. GitHub refuses any file over
      100 MB, and every committed file stays in the repo's history for good —
      the reason Harvest already refuses GIFs over 20 MB.
      - *In the repo, under a size cap* — simplest; fine for short clips.
      - *A storage bucket outside the repo* (Cloudflare R2, Bunny and the like,
        serving plain MP4 files) — no ceiling and still no branding, but a
        second account, and a second address the page loads from.
      The original choice depended on how long the real videos were.
      **Updated 2026-10-11: both video and audio belong on R2**, even when
      an audio file would fit in the repo.
      **Answered 2026-10-09: up to 2 minutes each.** Converted for the web
      that is roughly 40–60 MB a video (an estimate, from typical 720p–1080p
      bitrates — real sizes depend on the footage). Under GitHub's ceiling,
      but every one stays in the repo's history for good, and every play is
      bandwidth Netlify counts against the free plan.
      **Decided 2026-10-09: a Cloudflare R2 bucket, initially for video only;
      extended to audio on 2026-10-11.** Plays
      cost nothing: R2 has no egress charge (verified on Cloudflare's R2
      pricing page; free tier 10 GB stored a month). Images stay in
      `images/` — Keystatic uploads there, the build reads their sizes there,
      and Netlify's image CDN resizes them; moving them breaks all three for
      no gain. The site stays on Netlify: Cloudflare serves a bare domain
      only from its own nameservers, which is standing rule #1.
      **Catch, found after the decision — the bucket's public address.**
      - `r2.dev`, the free address every bucket gets, is throttled and
        documented as not for production. Ruled out.
      - A custom address (`media.rmaciel.work`) needs the domain added to
        Cloudflare: full setup moves the nameservers (standing rule #1);
        partial setup keeps them but is Business/Enterprise only (verified
        on Cloudflare's DNS docs). Ruled out.
      - **A second domain, only for media, entirely on Cloudflare.** No email
        on it, so moving its nameservers costs nothing. A yearly domain fee.
        **Recommended.**
      - A Cloudflare Worker (a small script Cloudflare runs) on a free
        `workers.dev` address, reading the bucket. Free, but code to keep,
        and it must answer byte-range requests itself — iPhone Safari will
        not play an MP4 from a server that does not.
      Awaiting Robert's go on the second domain.
- [ ] **Site: the video player.** Own play button, DRAWN in CSS like the caret
      — a typed ▶ is not in the typeface and would fall to a fallback font.
      Play/pause, a scrub bar, mute, fullscreen. **Controls never churn**,
      same as `×` and `←`. `playsinline`, so an iPhone plays it inside the
      window instead of jumping to its own full-screen player. A poster frame
      (a still from the video) shows until play is pressed.
- [ ] **Site: the audio player.** The same controls without the picture:
      play/pause, scrub bar, time.
- [ ] **An exception to the loading order.** The rule is that nothing is held
      back to save bytes — every picture is asked for early. Video cannot
      follow it: one clip can outweigh the whole site. Video fetches its
      poster and its length only (`preload="metadata"`) until play is
      pressed. Record the exception in the "loading order" comment in
      `index.html`, so it does not read as a mistake.
- [ ] **Build: `ratio` for video.** build.js reads each picture's size from
      the file so the layout never jumps; an MP4 records its frame size the
      same way, so the build can read that too.
- [ ] **CMS: a video field and an audio field** in Keystatic. Check whether
      Keystatic's upload to GitHub accepts a file that large before relying on
      it — only matters if the files live in the repo.
- [ ] **Harvest: video import details** (part of the video/audio workflow above).
      Today it skips video entirely; it
      only recognises picture extensions. Needs: recognise `.mov`, `.mp4`,
      `.m4v`; read size and length with `mdls`, since `sips` cannot read
      video (both built into macOS); a still for the review grid via
      `qlmanage` (also built in); play in the review page with a plain
      `<video>`. **Convert on the way in**, as it already downsizes pictures:
      an iPhone records HEVC `.mov`, which not every browser plays.
      `avconvert` (built into macOS — verify on the Mac) can write H.264 MP4.

---

## LATER — Instagram feed page (planned 2026-11-09, not started)

**The ask** (a handoff from another thread): a page that recreates the
Instagram feed as a photo grid, reached by a `&` on the right of the footer.
No likes, comments, follower counts or Instagram branding. Source: the
Instagram data export (JSON, high quality), every `posts_N.json` merged,
newest first. Captions sit in `title`, on the media item or on the post for
carousels; every string needs the export's encoding fix
(`s.encode('latin-1').decode('utf-8')`, skipped if it fails). Three tiles per
row at every width, about 3px apart, square crops. A small mark in the corner
for carousels and videos. A tap opens the picture at its own shape with the
caption (line breaks kept, links clickable, hashtags and @mentions plain) and
the date. Arrows or a swipe step through a carousel, Shift+arrows or buttons
go to the next post, Esc closes. Room for a header (name and short bio).
Re-running after a new export skips what is already done. Report the post
count and any entries that failed to read.

**How it fits — answered before building:**

- [ ] **Harvest is not involved.** Harvest curates loose files into
      projects; the feed was curated when it was posted. Thousands of posts
      through Harvest or Keystatic would make both slow. Instead: an import
      script run on the Mac for each new export, writing the post list and
      pictures into the repo; `build.js` makes the page from them.
- [ ] **The import runs on the Mac, not on Netlify.** Netlify publishes
      `dist/` from `build.js`, so the handoff's `build.py` and `./site/` do
      not fit. Netlify has no ffmpeg, and re-processing years of pictures on
      every deploy would use up the free plan's 300 credits a month.
- [ ] **No ready-made thumbnails or 2000px copies.** Netlify's image service
      already resizes and converts every picture when it is asked for
      (`IMAGE_TRANSFORM` in `index.html`). Instagram stores pictures about
      1080px wide, so a "2000px" copy would be the same picture saved again.

**What years of pictures means:**

- [ ] **It stays public.** The repo is public and 23 MB (2026-11-09). A few
      thousand pictures is probably 0.5–2 GB — a guess until the export is
      measured. Every file stays in GitHub's history for good: taking a post
      off the page does not take it off GitHub.
- [ ] **Slower deploys.** Every deploy downloads the whole repo and copies
      all of `images/` into `dist/`.
- [ ] **Videos wait for R2.** Videos go on Cloudflare R2, not in the repo
      (NEXT — Video and audio players, above), and R2 waits on the go for a
      second domain for media. Reels wait with it.
- [ ] **Loading on demand.** `loading="lazy"` is on the rejected list in
      `AGENTS.md` ("everything lands at once"). With thousands of tiles that
      rule cannot hold; this page needs the exception written down.
- [ ] **Private data.** The export also holds DMs, contacts and login
      history. It never goes inside the repo folder, and the import reads
      only the posts file and the media.

**To decide before building** (recommendation first):

- [ ] **Build system:** a Node import script feeding `build.js`, not Python
      plus `./site/`. One build.
- [ ] **Thumbnails:** Netlify's image service, not stored WebP copies.
- [ ] **Typeface:** PP Neue Montreal, not the handoff's system fonts — the
      style guide's one typeface.
- [ ] **Videos:** photos first; Reels once R2 is set up.
- [ ] **Separate page:** the feed at its own address, so `index.html` stays
      the one-file site and nothing the feed weighs reaches a visitor who
      never taps `&`.
- [ ] **Getting the export to the agent:** it cannot come through GitHub,
      because the repo is public. Either run the import on the Mac, or upload
      a copy holding only the posts file and the media.

---

## DEFERRED

Not now; revisit if the conditions appear.

- [ ] **Lazy section build** — only if the project list grows substantially.
      Currently ~4,700 DOM nodes and 33 icon bakes at boot.
- [x] **CMS** — done twice. Decap arrived, hit its formatting ceiling, and was
      replaced by Keystatic. The data contract was CMS-shaped exactly as
      predicted: `buildData()` never changed for either. What Decap's editorial
      workflow gave for free — a pull request per edit — did NOT survive the
      move; see `PUNCH-LIST.md` section 0 and `NOTES-CMS-DECISION.md`.
- [ ] **`<noscript>` block** — with JS off the page is blank. Six lines with
      your name and email would mean it's never truly empty.
- [ ] **Move domain registration off Squarespace** — a transfer, not a
      cancel, and a separate operation entirely. Much later, if ever.

---

## HANDOFF — Netlify build cost

### The loose end

The build rebuilds the editor on every deploy, including content-only edits.
Diagnosed with numbers, **not fixed**. A direction was recommended and Robert
asked what it costs; he has not yet said go.

### Why it surfaced

Netlify hit its free-plan limit. Published sites stay live; **production
deploys are paused until the cycle resets in ~3 weeks** (from 2026-08-05).
Robert does not want to upgrade.

**Update:** still on the free plan, still stalled. Robert may upgrade soon —
until then, no PR against this repo actually deploys once merged, including
#22 and #23 below.

**Update, 2026-10-04: deploys are running again.** `main` deploys to
`rmaciel-work.netlify.app` normally; the pause above is history. The build
cost below is still unfixed, which is why commits touching only `tools/` or
docs end with `[skip ci]`.

### The measurement

Taken in the build sandbox — ratios hold, absolute times will differ on
Netlify.

| | packages | size | time |
|---|---|---|---|
| What the site build needs | **2** (`@markdoc/markdoc` + 1) | 2.8 MB | ~1 s |
| What every deploy installs | **721** | 594 MB | 14–17 s |
| `astro build` (the editor) | | | 6.5–22 s |
| `node build.js` (the whole site) | | | **0.09–0.46 s** |

A one-word content edit costs ~30–40 s of build for ~1.5 s of real work.
**Root cause: all ten dependencies sit in `dependencies` in `package.json`,
so the site build cannot tell the editor's 719 packages from the one it
needs.**

### Recommended direction — approved by Robert, 2026-11-15

The blocker below still holds: nothing merges until a real deploy of each
site has run. Creating the second site is a step in his Netlify dashboard.

**Split into two Netlify sites.** Portfolio builds
`npm ci --omit=dev && node build.js` (two packages, seconds, no serverless
function). Editor becomes its own site, rebuilt only when its own files
change. Each needs an `ignore` rule scoping it to its own inputs.

Rejected alternative: one site plus a custom Netlify build plugin to cache
the editor's output. More moving parts, and the least verifiable option.

Costs stated to Robert: a second GitHub App callback URL; the editor's
address changes; a second dashboard to check when a build goes red; nine
deps move to `devDependencies`. **No extra money — both sites share one team
credit pool, so the saving is less work, not a second free allowance.** Side
benefits: the portfolio ships no function at all, the four secrets leave the
portfolio site, and it settles the punch-list question about `/keystatic`
being a login page on a portfolio.

### The blocker — read before building anything

1. **`netlify.toml` lives in the repo, so both sites read the same one.** No
   verified way yet to give them different build commands. This is the open
   technical question.
2. **Netlify's docs return 403 from the build sandbox** — the same wall
   recorded in `NOTES-CMS-DECISION.md`. The npm registry *is* reachable;
   `@netlify/cache-utils` 7.1.1 was read that way and its cache API
   confirmed (`save`/`restore`/`has`, default cache dir `.netlify/cache/`).
   Use that route to verify claims.
3. **Nothing can be tested until deploys resume.** Do not merge a build
   change that has not been run.

Agreed sequence: prepare the `package.json` split and both configs on a
branch now, resolve the `netlify.toml` question against a real deploy the
day the cycle resets, merge nothing until it has actually run.

### One measured finding worth keeping

An `ignore` rule skipping docs-only commits was tested against real
history: **only 1 of the last 6 commits would have been skipped**, and
roughly none of Robert's future Keystatic content saves. Small win, does not
address the main cost. Not shipped.

### Also worth carrying

Robert can keep writing in `/keystatic` now — saves commit to GitHub
normally, they just won't appear on the site until deploys resume, then
publish together.

### Not loose ends — already landed

PR #21 (`claude/debug-cleanup-l5z2y9`, two commits, pushed, open): the ABOUT
filename bug fixed on both sides, the authored slug made the URL at his
instruction (zero existing URLs changed), and the stale documentation
corrected. That work is complete and merge-ready; it just won't deploy
until the cycle resets.

---

## HANDOFF — Mobile scroll fix + optional `details`

Two unrelated fixes split onto their own branches so each gets a focused
PR, no template.

* **PR #22** — [mobile scroll fix](https://github.com/macielrobert/rmaciel-work/pull/22)
  (`astro.config.mjs`, `src/keystatic-mobile.css`). Fixes the iPhone
  Projects-list scroll bug (`100vh` → `100dvh` override, scoped to
  Keystatic's own `data-split-pane` attribute). Confirmed present in the
  built SSR output; **not yet tested in an actual mobile browser** — needs
  the deploy preview.
* **PR #23** — [details optional](https://github.com/macielrobert/rmaciel-work/pull/23)
  (`build.js`). `details` is now optional on projects (defaults to `[]`),
  matching Robert's batch-entry workflow. `about.json` still requires it.
  Confirmed `node build.js` gets past the `details` check now.

Both confirmed only by local build/grep checks, not a live deploy.

### Still blocking the live site — neither PR touches this

The build now stops on `icon_glyph`, required on **15 of 18 projects**,
none of which have it yet. Expected given the batching order (icons haven't
been done); left required deliberately since the WebGL grid has no
blank-icon fallback. Nothing saved through the CMS reaches the live site
until those are filled in, or the projects are marked `draft`.

### Loose ends for the next thread

1. Review and merge PR #22 and #23 (independent, either order) — but see
   the Netlify status update above: merging doesn't deploy until the free
   plan resets or Robert upgrades.
2. Get icons onto the 15 projects that need them, or mark them `draft`, to
   unblock the live build.
3. `claude/github-repo-overview-a3bbo3` still exists with both commits
   combined — now redundant since they're split into #22/#23. Fine to
   delete once those merge.
4. From the earlier debugging pass, still open per `PUNCH-LIST.md`:
   review-before-publish branch protection, `<title>` still `v80`,
   placeholder contact email, no favicon/OG/404,
   `big-deal-project.mdoc` test entry to delete.
5. `grid-motion` branch — parked, not touched.

---

## HANDOFF — Two agents, one repository (2026-10-10)

Codex joins Claude Code on this repository. What changed, what is left for
Robert, and where production picks up.

### Done

- **The repository lives at `~/Developer/rmaciel-work`**, out of iCloud.
  Copied rather than moved, then checked: the same 1,303 files, `git fsck`
  clean, `npm ci` and `npm run build` pass, Harvest.app rebuilt from the new
  path and launched (its page loaded), GitHub Desktop relinked.
- **`CLAUDE.md` became `AGENTS.md`**, the one file every agent reads. Codex
  reads it by that name; `CLAUDE.md` now only imports it. The rules that lived
  in Claude's private memory — the pull-request flow, the Harvest PID rule,
  the standing holds — moved into its "Working across agents" section, so
  Codex works under the same ones.
- **Codex on this Mac reads all of it.** Codex stops reading `AGENTS.md` at
  32 KiB unless told otherwise, and the file is ~41 KB, so
  `~/.codex/config.toml` now sets `project_doc_max_bytes = 65536`. That
  setting is on this Mac, not in the repository.
- Two statements about Keystatic writing straight to `main` were corrected:
  the repository is public and a ruleset now refuses direct pushes.

### Robert's next steps

1. Drag `rmaciel.work - site` off the Desktop into the Trash. Nothing uses
   it any more, and an edit made there reaches nothing.
2. Start Claude sessions from `~/Developer/rmaciel-work`.
3. Codex: open the ChatGPT app, go to Codex, and pick the same folder. First
   task, to prove the loop end to end: something small that ends in a merged
   pull request.
4. Never point Claude and Codex at the folder at the same time. If both are
   working, the second one asks for its own worktree.

### Known limits

- **Codex from the phone.** A cloud task does not have this Mac's
  `~/.codex/config.toml`, and is expected to read only the first 32 KiB of
  `AGENTS.md`. That cuts it partway through "Rejected alternatives", losing
  Conventions, Current state and Deployment. **Split the file before relying
  on Codex from the phone** — not done now, since nothing uses it there yet.
- **Keystatic and the ruleset — untested.** The ruleset has no bypass, so a
  Keystatic save to `main` should be refused. Branch first in the editor
  anyway, as `README.md` says.
- **Codex and pushing.** Expect Codex to ask before running `git push` or
  `gh`. Approve them for this repository; they are how work reaches the site.

### Production — where it picks up

**Updated 2026-10-10:** CURRENT — Shared UX plan now sequences the portfolio
and Harvest design work, with Codex on strategy and Claude on implementation.
The infrastructure decisions below remain separate and held as recorded.

- `PUNCH-LIST.md` is the gate before the domain moves. Section 1 (content)
  is the long pole.
- **NEXT — Video and audio players**, above: waiting on Robert's go for a
  second domain to serve the R2 bucket.
- **HANDOFF — Netlify build cost**, above: splitting into two Netlify sites,
  waiting on his go.
- Harvest: growing to cover every project field; its output stays held
  until he says so (`AGENTS.md`, standing holds).
