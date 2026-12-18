# Chalk & Gravity — Applied Math: Calculus & Physics

**Pitch.** A night observatory drawn in chalk: every idea arrives as a figure you can move, measure, and rub out. Calculus is motion, physics is force made visible, and the interface demonstrates the concepts instead of illustrating them.

## Why this world

Applied Math is where Raygen's hands and equations meet. An engineer's math isn't recited, it's checked against reality. So the world is an instrument: a slate, a coordinate system, a pendulum, an orbit. Every line is a construction line, every color carries a mathematical role, every number comes from a running simulation. The one paper object is a correction slip — the engineer's habit of marking what the first attempt got wrong.

## Palette

| Token        | Hex       | Role                                                            |
| ------------ | --------- | --------------------------------------------------------------- |
| `--slate`    | `#0C1210` | Ground. Blackboard green-black, not neutral black.              |
| `--panel`    | `#131B17` | Raised panels.                                                  |
| `--chalk`    | `#EFEBDF` | Text and line work. Warm chalk, never white.                    |
| `--dust`     | `#9AA79E` | Secondary text, captions.                                       |
| `--graphite` | `#26332D` | Grid, rules, hairlines.                                         |
| `--area`     | `#E9B44C` | Amber = **accumulation**: area, integrals, the bob.             |
| `--rate`     | `#E2603F` | Vermilion = **rate of change**: velocity, tangents, error.      |
| `--rub`      | `#5E6B64` | Rubbed-out chalk: ghosts, prior attempts, disabled.             |

Chalk on slate ≈ 15:1, dust ≈ 7:1, `--rate` ≈ 5.5:1 — vermilion only for figures and labels ≥16px semibold, never body copy. Amber never marks a rate; vermilion never fills an area.

## Typography (Fontsource)

- **Instrument Serif 400 + italic** — display. High-contrast, faintly astronomical. `clamp(3rem, 11vw, 10.5rem)`, line-height 0.86, tracking -0.02em.
- **Newsreader variable 400/500 + italic** — body and Raygen's voice. 19px/1.62 desktop, 17px/1.6 mobile. Italic is reserved for reflection and captions.
- **IBM Plex Mono 400/500** — the instrument layer: plate numbers, axes, units, dates, readouts. 11–12px, uppercase, tracking 0.14em. **STIX Two Text italic** for inline variables (`r`, `θ`, `dA/dt`).

No rounded cards, no shadows except the errata slip, 1px hairlines.

## Layout

A sticky **figure rail** (desktop, left edge): `01 ORBIT · 02 PLATES · 03 BENCH · 04 NOTEBOOK · 05 ERRATA`, current item vermilion with a 16px tick.

**1. Hero — the orbit.** 100svh sticky inside a 150vh scroll region. Full-bleed slate; 24px graph grid at 0.05 plus a 120px major grid at 0.09. One ellipse, rotated -12°, drawn as two offset chalk strokes (2px at 0.9, 1px offset 1.5px at 0.35) so it reads as dragged across slate. Mass at one focus: 8px dot, three hatch marks. Planet: 6px chalk dot, amber halo at 0.12, twelve-segment fading trail. Scroll scrubs the planet with the real area law (`dθ/dt ∝ 1/r²`) — it speeds at periapsis while an amber wedge fills behind it. Title overlaps the empty upper-left quadrant: **Chalk** / **& Gravity**, the ampersand italic in `--rate`. Mono subtitle above, one italic Newsreader line below (Raygen's sentence — placeholder). Readout bottom-right: `r 1.42 · v 0.87 · dA/dt 0.087 · const.`; at p=1, `A = πab`. Scrolling *is* the integral.

**2. The Problem Wall.** Three to five **plates**, 7/5 split: figure left, write-up right. Mono header: `PLATE II · [problem] · [date]`. Each figure is a bespoke SVG of that problem — free-body diagram, Riemann sum, velocity graph, circuit — never stock art. Mono caption with the actual numbers. An evidence slot under the text holds a notebook photo or screenshot, marked `[photo needed]`. Hover or keyboard focus reveals the figure's **construction lines** (tangent, normal, helper arcs, the ghost of the wrong first attempt) at 0.45: "show your work" as interaction. Slots: I a problem solved by hand; II a lab or measurement; III a model built or broken. Requests, not claims.

**3. The Bench** (signature). Full-bleed `--panel`. A pendulum hangs from a pivot, bob in amber; behind it a dashed vermilion one runs the small-angle approximation. One slider: amplitude 5°–65°. Readout: `T exact 2.041 s · T ≈ 2.006 s · drift +1.7%`. As amplitude rises the bobs separate: the formula everyone learns is only true if the swing is small. Drag it until it isn't. Native `<input type="range">`, 44px thumb, arrow steps of 1°, `aria-valuetext` with period and error. Motion is velocity-Verlet on `θ″ = −(g/L)sinθ`; the approximation is exact SHM, same clock and start, honest drift. Below: a `<details>` text alternative with current values, the series expansion, and a table at 15/30/45/60°.

**4. The Notebook.** Dated entries down a ruled margin with tick marks. Mono date and number, a 120px artifact, two or three sentences, occasional struck-through corrections in `--rub`. Four to eight entries, one per unit or week. Process, not results.

**5. Growth.** Competencies are **margin notes with leader lines** in vermilion, attached to the plate or entry that proves them: a coach's note in the margin, not a badge. On mobile they become footnotes with a 2px vermilion left rule. Closing strip, "What this added up to": four rows, competency in mono caps, 1–2 sentences in Newsreader italic, arrow to the growth map.

**6. Errata** — the "what I'd do differently" moment. A chalk-white paper slip, rotated 1.5°, pasted over the slate: one line of Raygen's voice in italic, prefixed `ERRATA —` in mono. The only light object on the page. Reveal is an 8px drop and fade, 400ms; no rotation animation.

**7. Next room** — shared footer, inverted to slate.

## Motion

Tokens: `--ease-chalk: cubic-bezier(.22,1,.36,1)` for drawing, `--ease-swing: cubic-bezier(.37,0,.63,1)` for physical things; draw 1400ms, rise 700ms, hover 260ms.

- Load: grid fades 600ms → ellipse draws via `stroke-dashoffset` 1400ms at 150ms → mass scales in 300ms → title mask-wipes 700ms → mono labels fade up 8px.
- Scroll: hero `requestAnimationFrame` with a 0.12 lerp; pause via `IntersectionObserver` and `document.hidden`. No text parallax.
- Hover/focus: construction layer 0→0.45, 260ms; 2px lift, no shadow.
- Bench: 1:1 drag, no easing, like a real knob.
- Reduced motion: no rAF. Hero renders one frame at p=0.62 with a fixed wedge; plates show construction lines at rest; Bench holds two still pendulums at 45° with its table open; reveals are instant. A `<noscript>` SVG shows the full orbit.

## Mobile (<700px)

Hero orbit turns vertical, cropped at the bottom; title stacks to three lines at 15vw; readout drops to two values. Figure rail becomes a 2px progress hairline under the top bar with `03/05` in mono. Plates stack figure (4:3) over text. Bench puts the slider full-width under the pendulum, 2×2 readouts, one slider. Grid squares shrink to 16px at 0.035 to avoid moiré. Errata unrotates and goes full-bleed.

## Competency presentation — **confirm, do not assume**

Proposed pending Raygen: **Applied Mathematics** (the math itself), **Scientific Inquiry** (measurement and model-building), **Critical Thinking** (when the model fails), **Reflection** (the errata). The margin-note form asks for one specific moment per competency, not a summary. Different competencies reattach without redesign.

## Three alternatives

1. **The Observatory** — the whole page is a sky chart; growth becomes a constellation. Too narrow for non-orbital work.
2. **The Blueprint Set** — light graph paper, cyanotype blue, every section a fold-out technical plate. Collides with Outside-school builds.
3. **The Continuous Roll** — one horizontal chalkboard, a single derivation building across the term. Horizontal scroll is a usability tax.

## Content gaps (need Raygen)

- Term, dates, coach, Headrush module name.
- Real topics covered: limits, derivatives, integrals, kinematics, Newton's laws, energy, momentum, circular motion?
- 3–5 actual problems or projects: prompt, what Raygen did, result, what was hard. Labs, problem sets, a final project, paper, or presentation.
- Photos: notebook pages, whiteboard, lab setup, code or spreadsheet screenshots, coach feedback.
- The hero line and the errata line, in Raygen's words.
- Competency confirmation and a 1–2 sentence note per competency.
- Whether real numbers from their work may be shown.
- The Bench is a designed explainer, not a claim of coursework — confirm Raygen wants it.

## Why this is unmistakably Applied Math

It's the only dark room, the only one with a coordinate system, the only one navigated by numbered figures. Its interface is its subject: scrolling integrates area, dragging breaks an approximation, hovering reveals the construction, and the correction is physically pasted on. Color carries meaning, every number is computed, not typed. No other experience could wear this.
