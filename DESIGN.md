---
name: Teja
description: Hand-coded portfolio of Christian Teja Pranata, laid like a cement-tile floor.
colors:
  oxide-red: "#b23a22"
  oxide-red-deep: "#962e19"
  slate-teal: "#1e4b55"
  slate-teal-deep: "#163a42"
  ochre: "#d89a2b"
  ochre-light: "#ecb957"
  bone: "#e4ddcf"
  bone-light: "#efe9dc"
  grout: "#bdb4a3"
  grout-dark: "#a39985"
  ink: "#1c1b18"
  ink-2: "#2a2824"
  ink-soft: "#4d483f"
  ink-rule: "#45413a"
  ink-field-stroke: "#5a554b"
  ink-faint: "#8d877b"
  ink-muted: "#c9c2b4"
  teal-muted: "#c8d3d1"
  ochre-ink: "#3a2d14"
typography:
  display:
    fontFamily: "Archivo, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.1rem, 10.8vw, 4.5rem); 900px+: clamp(3.25rem, 5.2vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Archivo, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.1rem, 5vw, 3.6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Archivo, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 115"
  title-sm:
    fontFamily: "Archivo, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 108"
  lead:
    fontFamily: "Archivo, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.25rem, 2.2vw, 1.6rem)"
    fontWeight: 550
    lineHeight: 1.35
  body:
    fontFamily: "Archivo, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 75"
  wordmark:
    fontFamily: "Archivo, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(4.5rem, 21vw, 15rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.05em"
    fontVariation: "'wdth' 125"
rounded:
  none: "0"
spacing:
  grout: "3px"
  chip-gap: "6px"
  gutter: "clamp(1.25rem, 5vw, 3rem)"
  section: "clamp(5rem, 11vw, 9rem)"
  wrap: "1200px"
components:
  button-red:
    backgroundColor: "{colors.oxide-red}"
    textColor: "{colors.bone-light}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.25rem"
    height: "48px"
  button-red-hover:
    backgroundColor: "{colors.oxide-red-deep}"
  button-red-lg:
    backgroundColor: "{colors.oxide-red}"
    textColor: "{colors.bone-light}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.6rem"
    height: "56px"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.25rem"
    height: "48px"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone-light}"
  button-line-light:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.25rem"
    height: "48px"
  tag:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.4rem 0.6rem"
  stack-chip:
    backgroundColor: "{colors.bone-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.65rem 0.9rem"
  input-field:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone-light}"
    rounded: "{rounded.none}"
    padding: "0.9rem 1rem"
    height: "52px"
  frame:
    backgroundColor: "{colors.bone-light}"
    rounded: "{rounded.none}"
    padding: "clamp(14px, 2vw, 22px)"
---

# Design System: Teja

## Overview

**Creative North Star: "The Tegel Floor"**

The site is laid like an Indonesian cement-tile (tegel) floor: small, hand-made square pieces that only make a pattern when they are set right. Pages stand on a bone cement ground; blocks are separated by grey grout rather than by shadow or rounding; colour arrives in whole tile fields of slate teal, ochre and ink. Pattern is literal: SVG tile motifs (band, star, petal, half, ring) are drawn on a 100-unit cell whose edge crossings land on each side's midpoint, so any tile reconnects to its neighbours whichever way it is turned.

The mood is crafted, warm and tactile, never glossy. Density is generous: sections breathe on a fluid rhythm, and type does the structural work through Archivo's width axis rather than through a second family. Oxide red is the one lit colour, and it belongs to actions. Motion is a quarter-turn: tiles are laid once in a sweep on load, turn 90 degrees on tap or hover, and project frames wipe open once.

The world refuses both the dark developer portfolio and the cream editorial portfolio; it is a floor you can touch.

**Key Characteristics:**
- Bone cement ground (#e4ddcf) with grout lines (#bdb4a3) as the separator for everything.
- Whole-section tile fields: slate teal, ochre and ink grounds, each opened by a repeating tile strip.
- Oxide red reserved for actions: primary buttons, link underlines, nav hover rules.
- One family, three widths: expanded heavy display, normal body, condensed uppercase labels.
- Square corners on every block and control; curves live only inside tile motifs.
- No shadows anywhere.
- Quarter-turn motion on an exponential ease-out (cubic-bezier(0.16, 1, 0.3, 1)).

## Colors

Pigmented cement: a warm bone ground, mineral teal and ochre fields, near-black ink, and a single oxide red for anything you can act on.

### Primary
- **Oxide Red** (`oxide-red`): primary buttons ("Hire me", "Start a project", "Send message"), the 2px underline on text links and the hover rule under nav links. Deepens to **Kiln Red** (`oxide-red-deep`) on hover. Also the focus-ring colour on the teal floor tiles.

### Secondary
- **Slate Teal** (`slate-teal`): the Services section field, the default tile ground, text selection, focus rings on light grounds, the "Teja." brand period and the project-kind label. **Deep Slate** (`slate-teal-deep`) is the alternate tile ground (checkered across the hero floor), the strip ground on the teal section and the portrait backing.

### Tertiary
- **Tegel Ochre** (`ochre`): the About section field and the figure colour of most tiles; the small square bullet dot. **Light Ochre** (`ochre-light`) carries labels, focus rings and the input caret on teal and ink grounds, where plain ochre is too dim.

### Neutral
- **Bone Cement** (`bone`): page ground, nav ground, theme colour, tile corner dots.
- **Light Bone** (`bone-light`): raised pieces on the bone ground (project frames, stack chips) and text on dark fields.
- **Grout** (`grout`): the 3px lines between hero tiles, project-frame borders, step rules, the scrolled-nav hairline.
- **Dark Grout** (`grout-dark`): tag outlines, timeline entry rules, resting link underlines, scrollbar thumb.
- **Ink** (`ink`): text, the Contact section field, footer, outline-button stroke, phone-frame bezel.
- **Ink Slab** (`ink-2`): the form and sent-state panels set on the ink field.
- **Soft Ink** (`ink-soft`): secondary text on bone (leads, descriptions, dates).
- **On-dark tints**: `ink-rule` (dividers on ink), `ink-field-stroke` (input borders), `ink-faint` (placeholders, resting icons), `ink-muted` (body text on ink), `teal-muted` (body text on teal), `ochre-ink` (body text on ochre).

### Named Rules
**The Lit Red Rule.** Oxide red is the only lit colour and means "act here". It is never a section field, a tile figure or a decorative accent.

**The Whole Field Rule.** Teal, ochre and ink appear as whole section grounds or tile fields, opened by a tile strip at the top edge, never as tinted cards on the bone ground.

## Typography

**Display Font:** Archivo, variable on weight (100-900) and width (62-125%), self-hosted (fallback system-ui, Segoe UI, Roboto, sans-serif)
**Body Font:** Archivo at normal width
**Label Font:** Archivo condensed (75% width)

**Character:** One grotesque played across its width axis: headlines stretch wide and heavy like stencilled tile-maker's lettering, labels pinch narrow and uppercase like a stamp on the back of a tile, body sits plain in between.

### Hierarchy
- **Display** (800, clamp(2.1rem, 10.8vw, 4.5rem), from 900px clamp(3.25rem, 5.2vw, 4.25rem), 0.95, 112% width): the hero headline only, set as three unbroken lines.
- **Headline** (800, clamp(2.1rem, 5vw, 3.6rem), 1, 118% width): section headings. About and Contact headings grow to clamp(2.6rem, 7vw, 4.75rem) with -0.035em tracking.
- **Title** (800, clamp(1.5rem, 3vw, 2.5rem), 1, 115% width): project names, experience roles, service names on desktop.
- **Title small** (750, 1.35rem, 1.15, 108% width): step and stack headings.
- **Lead** (550, clamp(1.25rem, 2.2vw, 1.6rem), 1.35): the About opener; the hero lead is regular weight at clamp(1.0625rem, 1.6vw, 1.25rem) in soft ink.
- **Body** (400, 1.0625rem, 1.6): paragraphs, kept to 32-42rem measures; `text-wrap: pretty`.
- **Label** (600, 0.8125rem, 0.08em, uppercase, 75% width): tags, project kinds, service stacks, dates, contact-link kinds, form labels, the floor note.
- **Wordmark** (900, clamp(4.5rem, 21vw, 15rem), 125% width): the footer "Teja." only.

### Named Rules
**The Width Axis Rule.** Hierarchy comes from Archivo's width and weight, not from a second family. Wide is for headings, condensed is for labels; body stays at 100%.

**The Brand Period Rule.** The "Teja." mark always carries its period in a field colour: teal on bone, ochre on ink.

## Layout

A centred 1200px wrap with a fluid side gutter (clamp(1.25rem, 5vw, 3rem)) and a fluid section rhythm (clamp(5rem, 11vw, 9rem)). Every layout stacks single-column on phones and splits at 900px into asymmetric two-column grids: 7fr/5fr for projects and About (alternating sides between projects), 5fr/7fr for Process with a sticky head, 3fr/9fr for the timeline, 1fr/1fr for the hero and Contact. Navigation collapses to a full-screen menu below 880px.

The hero's right half is the floor: a 4x4 square grid with 6px gaps on the bone ground, the portrait filling the top-right 3x3 block and seven flat geometric tiles wrapping it in an L. Section bands start with a 28-40px tile strip pinned to their top edge. Lists (services, steps, timeline, contact links) are ruled lists with grout or ink hairlines, not cards. Chips wrap with a 6px gap. Touch targets are at least 44px; buttons are 48px or 56px tall.

## Elevation & Depth

Flat. There is no `box-shadow` in the system. Surfaces separate the way a floor does: by grout lines (1-3px borders in grout, dark grout or ink rule), by a change of tile field, or by a lighter piece set into the ground (light bone frames on bone, ink slab panels on ink). The only layering is literal: a phone screenshot overlapping the corner of a desktop frame, and star tiles set over the frame corners.

### Named Rules
**The Grout Not Shadow Rule.** Separate with a line or a field change, never a shadow or blur.

## Shapes

Square module throughout: every block, button, chip, input, frame and panel has 0 radius. Curves belong to the tiles: quarter rings, diamonds, petals and quarter-dot corners drawn in SVG on a 100-unit cell, with edge crossings at side midpoints so turned tiles reconnect. Tiles are used as the brand mark (star, 30px), service markers (52-72px), step numerals (64-88px, numeral on a light bone square), frame corners and section strips. Two device-literal exceptions: the phone screenshot's bezel (18px radius, 6px ink border) and the circular live-status dot.

### Named Rules
**The Square Module Rule.** Containers and controls are square-cornered; roundness is reserved for pattern inside a tile.

## Components

### Buttons
Tactile, square, confident.
- **Shape:** square (0 radius), 2px border slot, 48px min height (56px large).
- **Primary (red):** oxide red ground, light bone text, weight 650 at 105% width; hover deepens to kiln red; disabled falls to soft ink with a progress cursor.
- **Line:** 2px ink stroke on transparent; hover fills ink with light bone text. **Line light** is the same on dark fields with a bone stroke, filling bone on hover.
- **Hover / Focus:** colour transitions 0.25s on the ease token; the trailing arrow nudges 3px right. Focus is a 3px teal outline at 3px offset (light ochre on teal and ink fields).

### Text links
- **Arrow link:** weight 650, 2px oxide-red underline at 0.3em offset, 44px min height; hover turns the text red and the up-right arrow lifts 2px diagonally.
- **Inline links:** dark grout underline at rest, turning red on hover.

### Chips
- **Tag:** condensed uppercase label in ink, 1.5px dark grout outline, no fill.
- **Stack chip:** light bone fill, 2px ink border, 600 weight; used on the ochre field.

### Cards / Containers
- **Project frame:** light bone piece with a 3px grout border and fluid padding, a star tile on each corner, holding the desktop screenshot (1px grout border) and an overlapping phone shot. Wipes open once on entering the viewport (clip-path, 1.1s), alternating direction.
- **Ink slab:** the form and sent panels, ink-2 ground with a 1px ink-rule border.

### Inputs / Fields
- **Style:** ink ground, light bone text, 1.5px stroke, 0 radius, 52px min height (textarea 140px), light-ochre caret.
- **Hover / Focus:** stroke lightens on hover; on focus it turns light ochre (the stroke is the focus indicator).
- **Error:** red-tinted panel with a 1px oxide red border and pale red text.

### Navigation
- **Bar:** sticky, bone ground; a grout hairline appears once scrolled. Brand is the star tile plus "Teja." at 850 weight, 120% width; the tile turns 90 degrees on hover.
- **Links:** 550 weight, 44px targets; a 2px red rule scales in from the left on hover. Red "Hire me" button on the right.
- **Mobile:** 48px square burger with a 2px ink border; opens a full-screen bone menu of large display-width links ruled in grout, staggered in, with a red WhatsApp button.

### Tile Floor (signature)
The hero's 4x4 grid: the portrait as a 3x3 block, wrapped by seven flat geometric tiles (quarter-disc, half-disc, diagonal, arch) in teal, deep slate, ochre, ink and light bone, one bold shape per tile and no ornament, so the floor reads modern rather than heritage. Tiles are laid in a sweep on load (0.7s, 45ms stagger) and turn 90 degrees on tap (0.6s). One tab stop for the floor; arrow keys move between tiles, Enter turns. Reduced motion shows the finished floor.

### Tile Strip
A 28-40px repeating band of star or band tiles across the top edge of every coloured section, with ground and figure chosen from that field's palette.

## Do's and Don'ts

### Do:
- **Do** separate surfaces with grout lines (1-3px in grout, dark grout or ink rule) or a change of field.
- **Do** keep oxide red (#b23a22) for actions only: primary buttons, link underlines, nav hover rules.
- **Do** open every coloured section with a tile strip, and draw any new motif on the 100-unit cell with edge crossings at side midpoints.
- **Do** build hierarchy with Archivo's width axis: wide and heavy for headings, 75% condensed uppercase for labels.
- **Do** keep blocks and controls square-cornered and touch targets at least 44px.
- **Do** animate in quarter-turns and single wipes on cubic-bezier(0.16, 1, 0.3, 1), and show the finished state under reduced motion.

### Don't:
- **Don't** add box-shadows, glows or blurs; this floor is flat.
- **Don't** round containers, buttons, chips or inputs; curves stay inside the tiles.
- **Don't** use oxide red as a section field, tile figure or decoration.
- **Don't** introduce a second typeface; vary Archivo's width and weight instead.
- **Don't** set colour as tinted cards on bone; colour arrives as whole fields.
- **Don't** drift into the dark developer portfolio or the cream editorial portfolio.
