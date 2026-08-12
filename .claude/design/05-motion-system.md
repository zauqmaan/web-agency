# 05 — Motion System

## About this document

Documents 01 through 04 covered thinking, structure, sequence, and identity.
This one covers **change over time**.

Motion is the only design element with a duration. Every other decision is
received at whatever pace the viewer chooses; motion imposes its own pace, and
the viewer must wait for it. That single asymmetry governs the entire
discipline: motion spends the user's time, so it must return something worth the
expenditure.

The prior documents established that motion is the strongest attention-capture
mechanism available, that it should be decided last, and that it must mark
transitions rather than decorate them. This document is the operational system
behind those claims.

**Durations in this document are design specifications, not implementation
details.** They are stated in milliseconds because motion cannot be discussed
without magnitude, in the same way that type cannot be discussed without size.

---

# Chapter 1 — Motion Philosophy

## Principle

Motion exists to **explain change**. When something appears, disappears, moves,
grows, or responds, motion tells the viewer what happened, where it came from,
and what caused it.

Motion has exactly three legitimate jobs:

1. **Continuity** — preserving the viewer's understanding of where things are
   and how they relate when something changes.
2. **Feedback** — confirming that the system received an action and is
   responding.
3. **Attention** — directing the eye to a change that matters.

Anything that is not doing one of these is decoration, and decoration in motion
is more costly than decoration anywhere else, because it consumes time and
captures attention involuntarily.

## Why It Matters

**Motion cannot be ignored.** Peripheral vision is specialised for detecting
movement — it is the oldest attention system we have. A viewer can look past a
static decorative element; they cannot look past a moving one. Every animation
therefore makes an involuntary claim on attention, and if it delivers nothing,
that claim was theft.

**Motion cannot be skimmed.** Text can be scanned at the reader's pace. A
600-millisecond animation takes 600 milliseconds regardless of how quickly the
viewer understands it. Motion is the only element that makes the interface
slower for experienced users than for new ones.

**Motion is judged as craft.** Timing quality is perceived immediately and
attributed to the overall product. Well-timed motion reads as expensive; badly
timed motion reads as amateur more decisively than almost any static error,
because the viewer feels it in their body rather than seeing it.

## Operational Rules

1. **Every animation must name its job.** Continuity, feedback, or attention.
   No third category exists.
2. **Motion is decided last.** After structure, hierarchy, and composition are
   resolved. Motion applied to fix a weak composition fixes nothing.
3. **The removal test governs.** Remove the animation. If nothing is less clear,
   it was decoration — delete it permanently.
4. **Motion never carries information alone.** Anything communicated by movement
   must also be communicated statically, because the viewer may look away, may
   have reduced motion enabled, or may arrive after the animation has run.
5. **Default to none.** Motion is opt-in per element, justified individually. The
   correct number of animations on most pages is small.
6. **Never animate to demonstrate capability.** Motion that exists to show that
   motion is possible is the clearest signal of an inexperienced designer.

## Decision Framework

```
Should this element animate?

What changes here?
  NOTHING → do not animate. Ambient motion on a static element is decoration.

Is the change caused by the user?
  YES → feedback. Animate, fast (under 200ms). Mandatory, not optional.
  NO  → continue.

Does the change move, replace, or reorganise something on screen?
  YES → continuity. Animate, standard duration. The viewer must follow it.
  NO  → continue.

Does the change matter and might it be missed?
  YES → attention. Animate, once, minimally.
  NO  → do not animate.
```

## Common Mistakes

- **Motion as visual interest.** Applied because a section feels static. The
  section is not static; it is empty. Motion will not fill it.
- **Motion as capability display.** Complexity for its own sake.
- **Motion carrying sole information.** Content that only exists during an
  animation.
- **Motion applied uniformly.** Every section entering the same way, which
  converts a communication tool into wallpaper.
- **Motion added before layout is resolved.** Guarantees that both are wrong.

## Best Practices

- Write the job — continuity, feedback, or attention — beside every animation in
  planning.
- Build the entire page without motion first. Add only where the static version
  is genuinely unclear.
- Treat the animation count as a budget. Fewer, better-timed animations beat
  many adequate ones.

## Design Checklist

- [ ] Every animation has a named job.
- [ ] No animation exists for visual interest alone.
- [ ] Removing any animation would reduce clarity.
- [ ] No information exists only within an animation.
- [ ] Motion was decided after composition, not during.

---

# Chapter 2 — Motion Psychology

## Principle

Motion perception is governed by mechanisms that are involuntary, fast, and
consistent across viewers. Designing motion well means working with those
mechanisms rather than against them.

## Why It Matters

Motion decisions that feel arbitrary — how long, how far, what curve — are not
arbitrary. There are perceptual thresholds that determine whether an animation
reads as responsive or sluggish, caused or coincidental, natural or synthetic.
Working from these thresholds produces motion that feels right for reasons the
viewer cannot articulate.

## The Mechanisms

### Attention

Movement in peripheral vision triggers involuntary orientation. This is
pre-conscious and cannot be suppressed by intention.

**Consequences:** motion outranks every other emphasis method absolutely. A
small moving element defeats a large static one. Two things moving
simultaneously compete and both lose. Continuous motion produces continuous
low-grade attentional load, which is experienced as fatigue.

**Operational threshold:** one moving element per view at rest. Not two.

### Expectation

Viewers extrapolate trajectories automatically. Given something moving in a
direction, the visual system predicts where it will be next.

**Consequences:** motion that violates prediction — reversing, stopping
abruptly, changing direction without cause — registers as wrong. Objects that
leave in one direction should return from that direction. A panel that enters
from the right must exit to the right.

### Cause and effect

Two events separated by less than roughly **100 milliseconds** are perceived as
causally linked. Beyond about **300 milliseconds** the link is inferred rather
than perceived, and the interaction feels indirect.

**Consequences:** feedback must begin within 100ms of the user's action to feel
caused by it. This is the single most important number in interaction motion.
Delay beyond 300ms and the user begins to doubt whether the action registered.

### Feedback and response thresholds

Three well-established bands:

- **Under 100ms** — perceived as instantaneous. The system feels direct.
- **Up to about 1 second** — perceived as a response. Flow is maintained, but
  the delay is noticed.
- **Beyond about 10 seconds** — attention is lost entirely.

**Consequences:** any operation under 1 second needs acknowledgement but not a
progress display. Anything longer needs a determinate indication of progress,
because indeterminate waiting feels roughly twice as long as it is.

### Momentum

Real objects have mass. They accelerate, decelerate, and cannot change direction
instantly. Motion that ignores this reads as mechanical.

**Consequences:** linear motion — constant speed from start to stop — appears
artificial in almost every context. Objects should ease. Elements entering
should decelerate as they arrive; elements leaving should accelerate as they go.

### Comfort

Large-area motion, rapid movement, rotation, and depth changes can produce
genuine physical discomfort, including nausea, in a significant minority of
people. This is a vestibular response, not a preference.

**Consequences:** amplitude is the primary risk factor. Small movements are safe
almost regardless of frequency; large ones are not. Parallax, zoom, and rotation
are the three highest-risk patterns.

### Recognition and object permanence

When something moves continuously from one state to another, the viewer
understands it as the same object changing. When it disappears and reappears
elsewhere, they understand it as two objects.

**Consequences:** this is the mechanism that makes transitional motion valuable.
Animating an element from its old position to its new one preserves identity;
cutting between states destroys it and forces re-orientation.

### Common fate

Elements that move together are perceived as a group, regardless of their
position or appearance.

**Consequences:** motion grouping overrides visual grouping. Elements that
animate in unison will be read as one unit even if the layout separates them —
and elements that animate separately will read as separate even if the layout
groups them. Stagger a group and you are stating that the items are individually
significant; move them together and you are stating that they are one thing.

### Visual memory

Motion improves recall of spatial relationships. A viewer who watches a panel
slide out from a control remembers where it came from and how to dismiss it.

**Consequences:** transitional motion has a lasting usability benefit beyond the
moment it occurs. This is the strongest argument for animating navigation and
disclosure changes.

## Operational Rules

1. **Feedback begins within 100ms.** Non-negotiable.
2. **One moving element per view at rest.**
3. **Never use linear timing** except for continuous rotation of a loading
   indicator.
4. **Entrances decelerate; exits accelerate.**
5. **Preserve identity through motion** wherever an element changes position or
   size.
6. **Keep amplitude small.** Distance is where discomfort comes from.
7. **Animate a group together or stagger it — deliberately.** The choice states
   whether the items are one thing or many.

## Decision Framework

```
How long should this take?

Is it direct feedback on a user action?
  → Begin under 100ms. Complete under 200ms.

Is it a state change the user initiated?
  → 200–350ms. Long enough to follow, short enough not to wait.

Is it an element entering the viewport for the first time?
  → 350–500ms. This is a presentation, not a response.

Is it a large-area or full-screen transition?
  → 400–600ms, and question whether it is needed at all.

Is it ambient or continuous?
  → Reconsider. Continuous motion has a permanent attentional cost.
```

## Common Mistakes

- **Feedback slower than 100ms to begin.** The interface feels broken.
- **Linear easing.** Reads mechanical everywhere.
- **Multiple simultaneous animations.** Competing attention; nothing is seen.
- **Large-amplitude movement.** The primary cause of motion discomfort.
- **Cutting between states.** Destroys object identity and forces
  re-orientation.
- **Accidental common fate.** Unrelated elements animating together and reading
  as a group.

## Best Practices

- Set the feedback threshold first and treat it as a hard constraint.
- Prefer smaller distances with slightly longer durations to large distances
  with short ones — it reads as more expensive and is more comfortable.
- Use stagger deliberately to signal that items are individually meaningful.
- When in doubt about duration, shorten it. Motion that is slightly too fast is
  barely noticed; motion that is slightly too slow is felt on every encounter.

## Design Checklist

- [ ] All direct feedback begins under 100ms.
- [ ] No linear timing except continuous indicators.
- [ ] Entrances decelerate, exits accelerate.
- [ ] One moving element per view at rest.
- [ ] Movement distances are small.
- [ ] Position and size changes preserve object identity.
- [ ] Grouping by motion matches grouping by layout.

---

# Chapter 3 — Motion Hierarchy

## Principle

Motion is a scarce resource governed by the same budget logic as emphasis. Not
every element deserves it, and the elements that deserve it most are rarely the
ones that receive it.

## Why It Matters

When everything animates, motion stops carrying information — it becomes
background texture, and the one animation that genuinely needed to be noticed is
lost among the decorative ones. Motion hierarchy is what preserves the signal.

There is also a cost asymmetry: animation on interactive elements improves
usability on every encounter, while animation on decorative elements costs
attention on every encounter. The budget should follow that asymmetry.

## The Four Tiers

**Tier 1 — Interaction feedback. Always animate.**
Buttons, form controls, toggles, links, anything the user acts on directly.
These animations are mandatory because their absence makes the interface feel
broken. They are also cheap: small, fast, and only triggered by intent.

**Tier 2 — State and structure changes. Usually animate.**
Menus opening, panels expanding, accordions, tabs, modals, content replacing
other content, items being added or removed. These preserve continuity, which is
the highest-value job motion performs.

**Tier 3 — Entrance and reveal. Selectively animate.**
Sections appearing on scroll, key statistics counting, primary content arriving.
Justified only where the reveal serves the narrative. Applied uniformly it
becomes wallpaper.

**Tier 4 — Ambient and decorative. Rarely animate.**
Background elements, floating shapes, continuous loops, parallax layers. Almost
always a net cost. Requires an exceptional justification and should never appear
near content the user needs to read.

## Priority by Element

Ordered by return on motion investment:

1. **Primary action.** Deserves the most refined feedback on the page — press
   response, hover response, loading state, success state. This is where craft is
   most visible and most valuable.
2. **Forms.** Validation, focus, submission, error, success. Motion here directly
   reduces user error and anxiety. Systematically under-invested.
3. **Navigation.** Menus, disclosure, and page transitions. Motion preserves
   spatial understanding, which has a lasting benefit.
4. **Interactive components.** Accordions, tabs, carousels, filters. Continuity
   is the whole point of animating them.
5. **Key statistics.** One or two figures, counted or revealed. Effective
   precisely because it is rare. Animating every number destroys it.
6. **Hero.** One entrance, restrained. The hero is seen once; heavy animation
   here delays the content the viewer came for.
7. **Section reveals.** Selective. See Chapter 5.
8. **Background elements.** Lowest priority. Usually correct to omit.

## Operational Rules

1. **Tier 1 is mandatory; Tier 4 is exceptional.** Most motion budget belongs at
   the top of the list.
2. **One primary animated moment per view.** Whatever else happens must be
   subordinate.
3. **The most important element gets the most refined motion**, not the most
   motion.
4. **Interactive beats decorative.** If the budget is constrained, spend it on
   feedback and cut reveals entirely.
5. **Never animate two things at the same hierarchy level simultaneously.**
6. **Motion emphasis must agree with visual emphasis.** If the compositional
   peak and the motion peak are different elements, one is wrong.

## Decision Framework

```
Allocating motion to a page:

FIRST   — every interactive element gets feedback. Non-negotiable.
SECOND  — every state change gets a transition that preserves continuity.
THIRD   — the single most important moment on the page gets one distinctive
          animation.
FOURTH  — two or three section reveals, chosen for narrative significance,
          each treated differently.
FIFTH   — nothing else.

If time or budget is limited, cut from the bottom.
```

## Common Mistakes

- **Reveals prioritised over feedback.** Every section animating in while
  buttons have no press state. Exactly inverted.
- **Decorative motion near critical content.** Background movement beside text
  the user must read.
- **Uniform reveals.** Every section entering identically.
- **Competing simultaneous animations.**
- **Heavy hero animation.** Delaying orientation to perform.
- **Every statistic animated.** The device loses all impact.

## Best Practices

- Audit interactive feedback before adding a single reveal.
- Choose one moment on the page to be the distinctive motion and make it the
  narratively important one.
- Where a section reveal is uncertain, omit it. Absence is invisible; excess is
  not.

## Design Checklist

- [ ] Every interactive element has feedback.
- [ ] Every state change preserves continuity.
- [ ] One primary animated moment per view.
- [ ] Motion emphasis matches visual emphasis.
- [ ] No two same-level animations run simultaneously.
- [ ] Decorative motion is absent or exceptional.

---

# Chapter 4 — Motion Timing

## Principle

Timing is the substance of motion design. Duration, easing, delay, and sequence
determine whether motion reads as responsive, considered, sluggish, or cheap —
and these are perceived far more precisely than designers expect.

## Why It Matters

Viewers cannot describe timing but they judge it instantly and consistently. The
difference between 200 and 400 milliseconds on a hover response is the
difference between "crisp" and "laggy," and neither viewer will name the cause.

Timing is also where consistency is most valuable and most often absent.
A project with five different durations for the same class of interaction feels
unreliable in a way no static inconsistency achieves.

## The Duration Bands

**Instant — under 100ms.**
Direct feedback: press states, hover changes on small elements, focus
indication. At this speed motion is felt rather than seen. Anything the user
triggers repeatedly belongs here.

**Fast — 100 to 200ms.**
Hover transitions, small state changes, toggles, tooltip appearance. Fast enough
to feel immediate, slow enough to be followed.

**Standard — 200 to 350ms.**
The workhorse band. Dropdowns, accordions, tab changes, small panels, elements
entering or leaving within a local area. Most interface motion belongs here.

**Deliberate — 350 to 500ms.**
Larger transitions, modals, drawers, significant content replacement, first-time
section reveals. Long enough to read as considered; approaching the limit of
patience for a triggered action.

**Dramatic — 500 to 800ms.**
Full-screen transitions, hero entrances, orchestrated multi-element sequences.
Acceptable only for moments the viewer encounters once. Never for repeated
interactions.

**Cinematic — beyond 800ms.**
Almost never justified in an interface. Reserved for a single deliberate moment,
if at all. At this length the viewer is waiting rather than watching.

## The Distance–Duration Relationship

Duration should scale with distance travelled, but **sub-linearly**. Doubling
the distance does not mean doubling the time; it means increasing it by roughly
half.

A small element moving a short distance in 300ms feels slow. A large panel
crossing the screen in 300ms feels rushed. Same duration, different perceived
speed, because perceived speed is a function of distance over time.

**The practical rule:** keep distances short. Short distances permit short
durations, and short durations feel expensive. Elements entering with large
travel distances are the most common cause of motion that feels cheap and slow
simultaneously.

## Easing

Easing communicates physics, and physics communicates intent.

**Decelerating (fast start, slow finish).** The default for entrances and for
anything arriving. Reads as an object settling into place under control. This is
the correct curve for the large majority of interface motion.

**Accelerating (slow start, fast finish).** For exits and dismissals. The object
leaves and its departure does not need to be watched. Never for entrances — it
reads as something being thrown at the viewer.

**Symmetric (slow, fast, slow).** For elements moving between two positions that
both matter — repositioning, reordering, resizing. Reads as controlled
transportation.

**Spring or overshoot.** For direct manipulation and for playful registers. The
element overshoots slightly and settles. Communicates responsiveness and
physicality. Must be subtle: a small overshoot reads as quality, a large one
reads as toy-like and is inappropriate in professional and protective
registers.

**Linear.** Only for continuous rotation of an indeterminate loading indicator.
Everywhere else it reads as mechanical.

## Delays

Delay is a precision instrument and a common source of frustration.

**Legitimate uses:** preventing accidental triggering on hover-intent
(50–150ms before opening a menu); sequencing a group; preventing a loading
indicator from flashing on fast responses (suppress for the first 300–500ms).

**Illegitimate uses:** delaying feedback on a user action, for any reason;
delaying content the user is waiting for; staggering a group so long that the
last item arrives noticeably late.

**Rule:** no delay on anything the user triggered. Delay only what the user did
not ask for.

## Sequencing and Stagger

When multiple elements enter together, staggering them by a small interval reads
as orchestrated rather than mechanical.

**The interval:** 40–80ms between items. Below 40ms the stagger is imperceptible
and the group reads as simultaneous. Above 100ms the sequence becomes a
performance and the last item feels late.

**Total sequence duration matters more than per-item duration.** A stagger of
eight items at 80ms adds 560ms before the last item begins. Cap the total: no
orchestrated sequence should exceed roughly 800ms from first movement to final
rest.

**For long lists, stagger only the first few items** and let the remainder
appear together. The perceptual effect of stagger is established within three or
four items; beyond that it is only delay.

## Rhythm

A project should have a small set of durations used consistently — typically
three or four values, not a continuous range. This produces a rhythm that
viewers perceive as coherence even though they never notice the values
themselves.

**A workable set:** one instant value, one fast, one standard, one deliberate.
Every animation uses one of these. Anything requiring a fifth value should be
questioned.

## Operational Rules

1. **Declare three to four durations and use only those.**
2. **Declare two to three easing curves and use only those.**
3. **Feedback under 200ms, always.**
4. **Keep travel distances short.**
5. **Entrances decelerate; exits accelerate; repositioning is symmetric.**
6. **No delay on user-triggered feedback.**
7. **Stagger at 40–80ms; cap total sequence at 800ms.**
8. **Scale duration with distance, sub-linearly.**

## Decision Framework

```
Setting a duration:

Did the user just do something?
  YES → instant or fast. Under 200ms. No delay.
  NO  → continue.

Is the element moving a short distance within a local area?
  YES → standard. 200–350ms.

Is it a large or full-screen change?
  YES → deliberate. 350–500ms. Question whether it is necessary.

Will the user see this repeatedly?
  YES → use the shortest duration that remains legible.
  NO  → a longer duration is permissible, once.

Choosing easing:
  Arriving      → decelerating
  Leaving       → accelerating
  Moving between→ symmetric
  Direct drag   → spring, subtle
  Loading spin  → linear
```

## Common Mistakes

- **Uniform duration everywhere.** One value applied to feedback and to
  full-screen transitions alike; one of them is always wrong.
- **Too many durations.** A continuous range instead of a set.
- **Long travel distances.** Cheap and slow simultaneously.
- **Delayed feedback.** The interface feels broken.
- **Over-long stagger.** The last item arrives after attention has moved on.
- **Heavy overshoot in serious registers.** Reads as toy-like.
- **Linear easing.** Mechanical.

## Best Practices

- Write the duration and easing sets as a short specification before animating
  anything.
- Halve any duration that feels correct on first attempt; it is usually still
  correct and reads as more responsive.
- Reduce distance before reducing duration when motion feels sluggish.
- Test repeated interactions repeatedly. Motion that is pleasant once becomes
  intolerable on the twentieth encounter.

## Design Checklist

- [ ] Three to four durations are declared and used exclusively.
- [ ] Two to three easing curves are declared and used exclusively.
- [ ] All feedback completes under 200ms.
- [ ] Travel distances are short.
- [ ] No delay precedes user-triggered feedback.
- [ ] Stagger is 40–80ms with a capped total.
- [ ] Repeated interactions use the shortest legible duration.

---

# Chapter 5 — Scroll Storytelling

## Principle

Scroll-triggered motion should mark **narrative events**, not arrivals. A
section entering the viewport is not itself significant; what the section
contributes to the argument may be.

## Why It Matters

Uniform scroll animation — every section fading up identically — is the most
common motion failure on modern sites. It converts a communication tool into
wallpaper: after three identical reveals the viewer stops perceiving them as
meaningful and begins perceiving them as latency, because functionally that is
what they have become.

It also actively harms scanning. A viewer moving quickly down a page encounters
content that is not yet visible, which forces them to slow to the animation's
pace rather than their own.

## The Reveal Discipline

**Reveal once.** Content that re-animates every time it re-enters the viewport is
disorienting and makes returning to previous content feel unstable.

**Trigger early.** The animation should begin before the element is fully
visible, so that it completes as the element arrives rather than after. Content
that is still animating when it is fully in view reads as slow.

**Keep it small.** Short distances, standard durations. A reveal is a
punctuation mark, not an event.

**Never gate content on scroll position.** Anything essential must be present
regardless of whether the animation has run. A viewer who scrolls fast, uses
find-in-page, or has reduced motion enabled must still receive the content.

## Varying by Narrative Role

Not every section deserves the same treatment, and identical treatment is the
error. Assign reveal style by the section's role in the argument (see 03):

- **Orientation sections** — minimal or no reveal. The viewer needs the content
  immediately.
- **Explanation sections** — sequential reveal, where sequence carries meaning:
  process steps arriving in order, a diagram assembling.
- **Evidence sections** — a single distinctive reveal on the strongest figure.
  This is the right place to spend the page's most memorable motion.
- **Trust sections** — restrained, quiet motion. Elaborate animation on
  testimonials undercuts their credibility.
- **Resolution sections** — calm, slow, opening. Motion should feel like
  settling.
- **Action sections** — no reveal on the action itself. The primary action must
  be immediately present and immediately usable.

**The rule:** at most two or three sections on a page should have a distinctive
reveal. Everything else appears without ceremony.

## Progressive Disclosure

Where content is genuinely sequential — a process, a build-up, a comparison —
revealing it in order reinforces the sequence.

**Requirements:** the order must carry meaning; the total sequence must stay
within the 800ms cap; the content must be complete and readable if the sequence
does not run.

**Failure mode:** progressive disclosure applied to non-sequential content,
which implies an order that does not exist and makes the viewer wait for
information they could have read at once.

## Scene Transitions

A scene transition marks a structural change — a shift from one phase of the
argument to another. Where the narrative has a genuine chapter break, a stronger
transition is justified: a change in background, a full-width element crossing,
a shift in motion register.

**Rule:** one or two per page, aligned with the real structural divisions
identified in the narrative. A scene transition at every section is not a
transition; it is a rhythm, and a monotonous one.

## Layer Movement and Depth

Elements moving at different rates during scroll create depth. This is the most
convincing depth cue available in a scrolling medium and the easiest to abuse.

**Rules:**
- **Small differentials.** The moving layer should travel a fraction of the
  distance the content travels. Large differentials produce discomfort and
  read as a gimmick.
- **Background only.** Foreground content must never move at a different rate
  than the scroll. Reading text that drifts independently is genuinely
  unpleasant.
- **Two planes maximum.** Three or more differentials produce visual confusion
  rather than depth.
- **Never near text.** Differential movement adjacent to reading content
  degrades legibility.
- **High vestibular risk.** This is among the most likely patterns to cause
  discomfort. It must be removed entirely under reduced-motion preferences.

## Operational Rules

1. **Reveal once, never repeatedly.**
2. **Trigger before full visibility.**
3. **At most two or three distinctive reveals per page.**
4. **Vary reveal style by narrative role.**
5. **Content is never gated on animation.**
6. **Parallax: background only, small differential, two planes, away from text.**
7. **No reveal on the primary action.**
8. **Fast scrolling must not produce a queue of pending animations.**

## Decision Framework

```
Should this section have a scroll reveal?

Is it the first view?
  YES → no scroll reveal. Content must be immediate.

Is it a primary action?
  YES → no reveal. It must be usable on arrival.

Does the section contain the page's strongest evidence?
  YES → one distinctive reveal. This is where to spend it.

Is the content genuinely sequential?
  YES → progressive disclosure, capped at 800ms total.

Is this a structural chapter break in the argument?
  YES → a scene transition is justified. One or two per page.

Otherwise
  → no reveal, or the minimal shared one. Most sections belong here.
```

## Common Mistakes

- **Uniform reveals.** Every section identical; motion becomes latency.
- **Re-triggering on re-entry.** Disorienting on scroll-back.
- **Late triggers.** Content still animating when fully visible.
- **Large travel distances.** Sluggish and uncomfortable.
- **Content gated on animation.** Invisible to fast scrollers and to
  reduced-motion users.
- **Parallax on foreground text.**
- **Animation queues.** Fast scrolling produces a backlog that plays after the
  viewer has moved on.
- **Progressive disclosure on non-sequential content.**

## Best Practices

- Build the page with no scroll motion, then add reveals only where a narrative
  event justifies one.
- Give the strongest evidence section the page's most distinctive motion, and
  nothing else that distinctive.
- Trigger reveals early enough that they complete on arrival.
- Verify behaviour under fast scrolling and under a jump to the bottom.

## Design Checklist

- [ ] Reveals fire once only.
- [ ] Triggers occur before full visibility.
- [ ] No more than three distinctive reveals on the page.
- [ ] Reveal style varies by narrative role.
- [ ] All content is present without animation.
- [ ] Parallax is background-only, small, and away from text.
- [ ] The primary action has no entrance animation.
- [ ] Fast scrolling produces no animation backlog.

---

# Chapter 6 — Hover Philosophy

## Principle

Hover communicates **affordance** — that an element responds — and
**targeting** — which element will receive the action. It is not an opportunity
for expression.

## Why It Matters

Hover is the interface's answer to the question "can I click this, and is it
this one?" A hover state that fails to answer clearly creates hesitation on
every encounter. A hover state that answers with an elaborate performance
creates delay on every encounter.

Hover is also the most-repeated interaction on a page. Motion tolerable once
becomes irritating at the fiftieth repetition, which is why hover is the place
where restraint pays the highest return.

## Rules by Element

**Buttons.** Immediate, unmistakable, minimal. A change in value or fill,
possibly a very small lift. Under 150ms. No large movement, no scaling beyond a
few percent, no rotation. The button must not move enough to shift under the
cursor.

**Cards.** A small lift and shadow increase, or a border change. The lift must be
small — a few pixels — and must not affect neighbours. The most common error is
scaling the card, which pushes it over its neighbours and reads as cheap.

**Images.** A slow, small scale inside a fixed frame. The frame does not move;
the image grows slightly within it. Never scale the container. Duration can be
longer here (300–500ms) because the effect is atmospheric rather than
functional.

**Icons.** Colour change only, in most cases. Icon animation on hover — rotation,
morphing, bouncing — is almost always decoration. The exception is an icon whose
movement communicates its function, such as an arrow shifting in the direction it
points.

**Links.** A change in the underline or the colour. Underline behaviour that
expands from one side is acceptable and distinctive; it should be fast, under
200ms. Inline links must never change size, weight, or spacing, because that
reflows surrounding text.

**Forms.** Fields should indicate focusability on hover with a subtle border or
background change. This is distinct from focus state, which must be stronger and
must never be replaced by hover styling.

**Navigation.** Consistent, fast, minimal. Navigation is scanned rapidly; heavy
hover response produces a cascade of animations as the cursor crosses items.
Under 150ms, small changes only. Any dropdown triggered by hover requires a short
intent delay to prevent accidental opening, and a forgiving exit path.

## Universal Hover Rules

1. **Never change layout on hover.** Anything that shifts neighbours or reflows
   text is disqualified regardless of how it looks.
2. **Never move the element out from under the cursor.**
3. **Under 200ms**, except for atmospheric image effects.
4. **Hover reveals nothing essential.** Information available only on hover is
   unavailable to touch users and to keyboard users.
5. **Hover is not focus.** Keyboard users need an equally strong and separately
   defined focus indication.
6. **Consistent within a class.** Every card hovers identically; every button
   hovers identically.
7. **Assume it may not exist.** Touch devices have no hover. The interface must
   be fully comprehensible without it.

## Decision Framework

```
Designing a hover state:

Is the element interactive?
  NO → it must not have a hover state. Hover on non-interactive elements
       creates false affordance and is a usability defect.

Is it a primary action?
  YES → the clearest, most immediate response on the page.

Will the cursor cross many of these in sequence?
  YES → minimal and fast. Navigation and list items.

Is the element large and atmospheric?
  YES → a slower, subtler effect is acceptable. Images and feature panels.

Does the proposed effect move the element or its neighbours?
  YES → reject.

Does it reveal information?
  YES → that information must also be available without hover.
```

## Common Mistakes

- **Scaling cards.** Overlaps neighbours; reads as cheap.
- **Layout shift on hover.** Text reflow, neighbour displacement.
- **Elements escaping the cursor.** Movement large enough to break the hover.
- **Hover on non-interactive elements.** False affordance.
- **Hover-only information.** Inaccessible to touch and keyboard.
- **Hover replacing focus.** Keyboard users left without indication.
- **Elaborate icon animation.** Decoration in a functional slot.
- **Inconsistent hover across similar elements.**

## Best Practices

- Define one hover treatment per element class and apply it without exception.
- Prefer value and colour change to movement; it is faster, calmer, and never
  causes layout problems.
- Where a lift is used, keep it to a few pixels and pair it with a shadow change
  so the lift reads as depth rather than displacement.
- Design the focus state at the same time and make it at least as visible.

## Design Checklist

- [ ] Only interactive elements have hover states.
- [ ] No hover state changes layout.
- [ ] No element moves out from under the cursor.
- [ ] All hover responses complete under 200ms except atmospheric effects.
- [ ] No essential information is hover-only.
- [ ] Focus states are separately defined and equally visible.
- [ ] Hover is consistent within each element class.
- [ ] The interface is fully usable with no hover at all.

---

# Chapter 7 — Micro Interactions

## Principle

A micro interaction is a small, contained exchange: the user does something, the
system responds. Its four parts are **trigger**, **feedback**, **rules**, and
**resolution** — what starts it, what the user perceives immediately, what
happens while it runs, and how it ends.

Micro interactions are where perceived quality is manufactured. They are also
where most projects invest least.

## Why It Matters

These interactions are encountered constantly. A button pressed forty times, a
field validated on every entry, an accordion opened repeatedly. Small
improvements compound; small failures compound faster.

They also carry emotional weight disproportionate to their size. A form that
responds precisely feels trustworthy; a form that responds sluggishly or
ambiguously feels unreliable, and the user transfers that judgement to the
business behind it.

## The Catalogue

**Buttons.** Three states beyond rest: hover, pressed, and busy. The pressed
state must be immediate — under 100ms — and must be perceptible even on a very
short press. The busy state must appear if the response exceeds roughly 400ms,
and must prevent repeat submission. On completion, a brief success indication
before returning to rest.

**Checkboxes and toggles.** The state change should be visible and slightly
satisfying — this is one of the few places where a small overshoot is
appropriate. Under 200ms. The mark should draw or scale in rather than appear
instantly; the difference is felt as quality. Toggles should move the control and
change the track simultaneously.

**Accordions.** Height changes must be animated or the content jumps and the
viewer loses their position. Standard duration. Any indicator must rotate in
sync with the expansion, not before or after. Content inside should not
separately animate — one motion, not two.

**Tabs.** The indicator should travel between tabs rather than disappearing and
reappearing; travel preserves the relationship between the tabs. Content should
cross-fade quickly or replace instantly. Sliding content horizontally is
acceptable only if the tabs represent a genuine sequence.

**Inputs.** Focus must be immediate and unmistakable. Labels that move to a
smaller position above the field should do so smoothly, and the transition must
not obscure the text being typed. Character counts and helper text should appear
without shifting the field's position.

**Dropdowns and menus.** Open from the control, not from an arbitrary direction —
the panel should feel attached to the thing that spawned it. Standard duration,
decelerating. Close faster than they open. Options should not stagger; a
staggered menu is slower to use.

**Success states.** Brief, clear, and self-dismissing. A success indication that
requires dismissal adds work to a completed task. The indication should confirm
what succeeded, not merely that something did.

**Loading states.** Three cases. Under 300ms: show nothing — an indicator that
flashes is worse than none. 300ms to a few seconds: an indeterminate indicator.
Longer: a determinate progress indication with a sense of remaining time. Where
the shape of the incoming content is known, a placeholder matching that shape is
better than a spinner, because it sets expectations and reduces the perceived
wait.

**Validation.** Timing is the whole design problem. Validate on leaving a field,
not on every keystroke — validating while typing tells users they are wrong
before they have finished being right. Errors should appear without shifting the
layout below them, which otherwise displaces content the user is reading.
Success confirmation on individual fields is usually unnecessary noise.

**Notifications.** Enter from a consistent edge, remain long enough to read at
normal reading speed, exit in the direction they arrived. Never stack more than
a few. Anything requiring action must not auto-dismiss.

**Focus states.** Mandatory, distinct from hover, and visible against every
background they may appear on. The transition should be instant — a focus
indicator that fades in is a focus indicator that is briefly absent. Focus must
never be suppressed for aesthetic reasons.

## Operational Rules

1. **Every interactive element has a visible response within 100ms.**
2. **Every element that can be busy has a busy state.**
3. **Errors and status changes never shift layout.**
4. **Loading indicators are suppressed below 300ms.**
5. **Validation fires on exit, not on keystroke.**
6. **Focus is immediate, distinct, and never removed.**
7. **Success is confirmed specifically, not generically.**
8. **Panels open from their trigger and close faster than they open.**

## Decision Framework

```
Designing a micro interaction:

What is the trigger? — user action, system event, or state change.
What confirms receipt? — must be visible within 100ms.
What happens during? — busy state if longer than 400ms.
How does it end? — success, error, or return to rest. All three must exist.

Does the response shift anything on screen?
  YES → redesign. Layout shift during interaction is a defect.

Can the interaction fail?
  YES → the failure state must be designed. Most are not.

Will the user repeat this frequently?
  YES → strip it to the minimum. Charm becomes irritation with repetition.
```

## Common Mistakes

- **No pressed state.** The most common and most damaging omission.
- **No busy state.** Users submit repeatedly.
- **Flashing loaders.** Indicators appearing and vanishing within 200ms.
- **Validation while typing.** Users told they are wrong mid-word.
- **Layout shift on error.** Content displaced while being read.
- **Focus suppressed.** Keyboard navigation rendered unusable.
- **Generic success.** "Done" without saying what was done.
- **Charming interactions on repeated actions.** Delightful once, intolerable
  by the tenth time.
- **Undesigned failure states.**

## Best Practices

- Design rest, hover, focus, pressed, busy, success, and error for every
  interactive element before considering any decorative motion.
- Use placeholders shaped like the incoming content rather than spinners.
- Confirm specifically: name what succeeded.
- Test every micro interaction twenty times in succession. Anything that becomes
  irritating should be reduced.

## Design Checklist

- [ ] Every interactive element responds within 100ms.
- [ ] Pressed, busy, success, and error states all exist.
- [ ] No interaction causes layout shift.
- [ ] Loading indicators are suppressed under 300ms.
- [ ] Validation fires on exit, not on keystroke.
- [ ] Focus indication is immediate and never suppressed.
- [ ] Success messages are specific.
- [ ] Frequently repeated interactions are minimal.

---

# Chapter 8 — Motion Patterns

## Principle

A pattern is a recognised way of moving with an established meaning. Choosing
the right one is a communication decision: each pattern says something specific,
and using one for its appearance rather than its meaning produces motion that
contradicts the content.

## The Catalogue

**Fade.** Opacity change only.
*Says:* this is appearing or leaving without spatial origin.
*Use for:* content replacement, overlays, anything where position is not
meaningful. The safest pattern and the correct default.
*Fails when:* used for something that has a clear spatial source, where it
discards useful information.

**Slide.** Movement along an axis.
*Says:* this came from somewhere and can return there.
*Use for:* panels, drawers, sequential content, anything with an off-screen
home.
*Rule:* it must exit the way it entered.

**Scale.** Size change.
*Says:* this is emerging from or collapsing into a point.
*Use for:* elements originating from a specific control — a menu from a button,
a modal from a trigger.
*Fails when:* applied to elements with no origin point, where it reads as
zooming for its own sake. Keep the range small; large scale changes are a
vestibular risk.

**Rotate.** Angular change.
*Says:* state has flipped, or something is processing.
*Use for:* disclosure indicators, loading spinners, small state marks.
*Fails when:* applied to content. Rotating text or images is almost never
justified and is uncomfortable at scale.

**Mask reveal.** Content revealed through a moving aperture, the content itself
stationary.
*Says:* this is being uncovered.
*Use for:* headline entrances, image reveals, premium editorial moments.
*Note:* one of the most sophisticated-feeling patterns because the content does
not move — only the window onto it. Reads as expensive and is not overused.

**Clip reveal.** Content revealed by an expanding boundary.
*Says:* this is being drawn or constructed.
*Use for:* diagrams, lines, progressive graphics, technical illustration.
*Note:* closely related to mask reveal; clip suits geometry, mask suits imagery.

**Morph.** One shape becoming another.
*Says:* this is the same object in a different state.
*Use for:* icon state changes where the two states are related — a menu becoming
a close mark.
*Fails when:* the two shapes are unrelated, where the morph implies a
relationship that does not exist.

**Parallax.** Differential scroll rates.
*Says:* these elements are at different depths.
*Use for:* background layers only. See Chapter 5 for the constraints.
*Highest vestibular risk in this catalogue.*

**Floating.** Slow continuous drift.
*Says:* this is weightless and ambient.
*Use for:* very little. It is continuous motion, which carries permanent
attentional cost.
*Fails when:* placed near content. Almost always decoration.

**Magnetic.** Element drawn toward the cursor as it approaches.
*Says:* this is targetable and responsive.
*Use for:* a single primary action, at most.
*Fails when:* applied broadly, where it makes targeting harder rather than
easier — an element that moves as you approach is a moving target.

**Elastic.** Overshoot and settle.
*Says:* this has physical mass and responds to force.
*Use for:* direct manipulation, playful registers, small confirmations.
*Fails when:* the register is professional, protective, or premium, where
bounce reads as unserious. Keep any overshoot small.

**Layer reveal.** Stacked planes appearing in depth order.
*Says:* this has structure and the structure has an order.
*Use for:* compositions where depth carries meaning; assembling a diagram.

**Stack expansion.** A collapsed group opening into its members.
*Says:* these were together and are now individually visible.
*Use for:* grouped items, collections, filtered results.
*Note:* strong for showing that a set has contents without listing them
initially.

**Depth movement.** Movement along the viewer's axis rather than across the
plane.
*Says:* this is approaching or receding.
*Use for:* rare, deliberate emphasis.
*Vestibular risk: high.* Small ranges only.

**Perspective.** Elements angled in implied three-dimensional space.
*Says:* this composition has spatial depth.
*Use for:* product presentation, spatial content.
*Fails when:* applied to text or interface controls, where it degrades
legibility and usability.

**Ripple.** Expansion outward from the point of contact.
*Says:* your action registered exactly here.
*Use for:* touch and click feedback on large targets.
*Note:* one of the clearest possible feedback devices because it originates at
the point of contact, confirming both that the action registered and where.

**Spotlight.** Illumination following attention or the cursor.
*Says:* focus is here.
*Use for:* rare, atmospheric emphasis; guided walkthroughs.
*Fails when:* continuous, where it becomes a distraction that follows the user.

**Glass reflection.** A highlight travelling across a surface.
*Says:* this surface is material and lit.
*Use for:* a single moment on a single element, at most.
*Fails when:* looped, where it becomes a repetitive attention magnet with no
information.

**Cursor interaction.** The pointer itself changing form or gaining a companion
element.
*Says:* this is a designed environment with a distinct character.
*Use for:* portfolio, editorial, and expressive registers.
*Fails when:* it obscures content, lags behind the real pointer, or replaces the
system cursor in a way that impairs precision. Inapplicable on touch.

## Operational Rules

1. **Choose the pattern by meaning, not appearance.**
2. **Two or three patterns per project.** More produces incoherence.
3. **One distinctive pattern is the signature.** Repeat it; do not add others.
4. **Continuous patterns — floating, glass, spotlight — are almost never
   justified.**
5. **High-risk patterns — parallax, depth, rotation, scale — must be removed
   entirely under reduced motion.**
6. **Reversibility:** entrance and exit must be inverses of each other.

## Decision Framework

```
Choosing a pattern:

Does the element have a spatial origin?
  YES → slide (from an edge) or scale (from a control).
  NO  → fade.

Is content being uncovered rather than moved?
  YES → mask or clip reveal. Mask for imagery, clip for geometry.

Is one state becoming another related state?
  YES → morph.

Is this confirming a point of contact?
  YES → ripple.

Is this ambient with no information?
  → Do not animate.

Is the register professional or protective?
  → Exclude elastic, magnetic, floating, and cursor patterns entirely.
```

## Common Mistakes

- **Pattern chosen for novelty.** Meaning contradicted by movement.
- **Too many patterns.** No motion identity.
- **Continuous loops.** Permanent attentional cost, zero information.
- **Non-reversible transitions.** Enters from one side, exits to another.
- **Expressive patterns in serious registers.** Bounce and magnetism in
  protective categories.
- **Large-range scale and depth.** Discomfort.
- **Cursor effects that impair precision.**

## Best Practices

- Default to fade; upgrade only where a different pattern carries meaning the
  fade would lose.
- Select one distinctive pattern as the project's signature and use it in three
  or four places.
- Prefer mask and clip reveals for premium registers — they read as considered
  and are not saturated by overuse.
- Verify every entrance has a matching, inverse exit.

## Design Checklist

- [ ] Every pattern was chosen for meaning.
- [ ] Two or three patterns across the project.
- [ ] One signature pattern, repeated.
- [ ] No continuous ambient loops.
- [ ] Entrances and exits are inverses.
- [ ] Expressive patterns are absent from serious registers.
- [ ] High-risk patterns are removable.

---

# Chapter 9 — Motion and Storytelling

## Principle

Motion should follow the narrative arc established in document 03. Its
intensity, character, and frequency are not constant across a page; they change
as the emotional register changes.

## Why It Matters

A page whose motion is uniform contradicts a narrative that is not. If the
argument moves from concern to relief, but every section animates identically at
the same speed with the same character, the motion is asserting that nothing has
changed — and motion is believed, because it is felt rather than read.

Motion is also the only design element that can express *change itself*, which
makes it uniquely suited to narrative. Used well it is the most direct
expression of the story available.

## The Motion Arc

**Problem — restraint.** Little or no motion. Stillness reads as seriousness.
Animating a problem statement trivialises it, and motion here also risks
reading as alarm, which is the wrong register in most distress categories.

**Solution enters — the first significant motion.** This is where the page's
first deliberate animated moment belongs: something arriving, uncovering, or
resolving. It should be the clearest motion on the page so far, and it should
feel like relief rather than excitement.

**Understanding — sequential and explanatory.** Motion that carries information:
process steps in order, a diagram assembling, a coverage area expanding. This is
the one place where longer, orchestrated sequences are justified, because the
sequence itself is the content.

**Evidence and trust — quiet and precise.** Restrained. A single figure
resolving, a fine line drawing itself. Elaborate motion on testimony and
credentials undermines them, because visible effort reads as persuasion and
persuasion reads as doubt.

**Resolution — calm and opening.** Slow, gentle, settling. Motion should feel
like arrival. This is where a slightly longer duration is appropriate, because
the emotional goal is deceleration.

**Action — none, except feedback.** The primary action must be present and
usable immediately. All motion here is response to the user, and it should be
the most refined feedback on the page.

## Motion Intensity Curve

Plotted across the page, motion should form a shape rather than a flat line:

Low at the opening. Rising to a peak at the point where the solution or the
strongest evidence appears. Falling through trust and resolution. Near-zero at
the action, apart from interaction feedback.

**This curve is inverted on most pages built without narrative intent**, where
motion peaks at the hero — the moment the viewer least wants to wait — and
disappears by the point where emphasis would be most valuable.

## Character by Register

Motion has a personality, and it must match the identity established in
document 04.

- **Protective, professional, reliable** — precise, controlled, symmetric.
  Nothing bounces, nothing drifts, nothing overshoots. Motion is measured.
- **Premium, luxury** — slow, minimal, smooth. Very few animations, each
  refined. Restraint is the signal.
- **Friendly** — gentle overshoot permitted, warmer timing, slightly more
  frequent.
- **Modern** — crisp, fast, geometric. Short durations, decisive easing.
- **Innovative** — one genuinely unusual pattern, used repeatedly, everything
  else conventional.
- **Traditional** — minimal motion. Stillness reads as permanence.

## Operational Rules

1. **Motion intensity follows the emotional arc.**
2. **The motion peak coincides with the narrative peak.**
3. **The hero is not the motion peak.**
4. **Explanatory sections may use sequence; persuasive sections may not.**
5. **Trust content receives the least motion on the page.**
6. **The action has no entrance animation.**
7. **Motion character matches the identity's personality.**

## Decision Framework

```
What motion does this section deserve?

Is this the problem or opening?
  → Minimal. Stillness is the correct register.

Is this where the solution or strongest evidence appears?
  → The page's most distinctive motion. Spend here.

Is this explanatory with genuine sequence?
  → Orchestrated reveal, capped at 800ms.

Is this trust content — testimony, credentials, guarantees?
  → Quiet. Restraint is credibility.

Is this the resolution?
  → Slow and settling. Deceleration is the message.

Is this the action?
  → No entrance. Refined feedback only.
```

## Common Mistakes

- **Motion peak at the hero.** Delays the content the viewer came for and
  leaves nothing for the argument's climax.
- **Uniform intensity.** Contradicts a non-uniform narrative.
- **Elaborate motion on testimonials.** Visible effort undermines credibility.
- **Animated entrances on primary actions.** Delays usability at the decisive
  moment.
- **Motion character contradicting personality.** Bounce in a protective
  identity.
- **Sequenced reveals on non-sequential content.**

## Best Practices

- Draw the intended motion intensity curve before animating anything.
- Identify the single most important narrative moment and reserve the page's
  best motion for it.
- Let trust sections be the quietest on the page.
- Make the page get calmer as it descends.

## Design Checklist

- [ ] Motion intensity follows the emotional arc.
- [ ] The motion peak is the narrative peak, not the hero.
- [ ] Trust content has the least motion.
- [ ] The primary action has no entrance animation.
- [ ] Motion character matches the declared personality.
- [ ] Sequence is used only where content is sequential.

---

# Chapter 10 — Motion for Pest Control

## Principle

The motion language for this category expresses **method, coverage, and
control** — the visual behaviour of a professional survey, not of a threat.

It follows directly from the identity in document 04: the subject is the
professional, not the pest. Motion that depicts, suggests, or dramatises the
pest is excluded absolutely.

## Why It Matters

The visitor arrives anxious. Motion is felt in the body more directly than any
static element, which makes it the fastest way to either calm or escalate that
anxiety. Rapid, erratic, or scuttling motion produces a physical response
appropriate to the category's subject matter and entirely wrong for its purpose.

Conversely, slow deliberate motion communicates the exact quality being sold:
methodical competence.

## The Motion Devices

**Inspection scan.** A measured sweep across a surface or plan, once, on entry.
Slow, even, linear in path but eased at the ends. Reads as survey equipment
passing over an area.
*Use:* one hero moment. Not repeated, not looped.

**Shield activation.** An enclosing form assembling or completing around content.
Deliberate, decelerating, arriving at rest.
*Use:* the guarantee or protection section. Once.

**Protection barrier.** A dashed or solid perimeter line drawing itself around a
boundary. Directly expresses the treated perimeter — the category's most
meaningful metaphor.
*Use:* section dividers, coverage diagrams, the process sequence. The signature
device.

**Detection pulse.** A single expanding ring from a marked point, fading as it
grows. One pulse, not a loop.
*Use:* marking an identified point on a plan or property diagram. Sparingly.

**Blueprint reveal.** Technical linework drawing itself in sequence — a plan
constructing itself.
*Use:* the diagnosis or method section. This is the strongest explanatory motion
available in the category, because it shows the invisible being made visible.

**Safe zone expansion.** A treated area growing outward from a point or edge to
cover a plan.
*Use:* coverage explanation. Communicates the outcome directly.

**Threat elimination.** A marked area resolving — a highlighted region returning
to neutral, an indicator clearing.
*Use:* before-and-after or outcome sections. Must be abstract: a region
resolving, never a creature disappearing.

**Progress visualisation.** A determinate indication moving through defined
stages — inspection, treatment, monitoring, clear.
*Use:* the process section and any status display. Reinforces the systematic
claim.

**Professional precision.** Not a single device but a quality applied to all
motion in the category: exact timing, symmetric easing, no overshoot, no
bounce, no drift. Every animation should feel calibrated.

## Timing Direction

Slower than a consumer default, but never sluggish. Standard interactions at the
upper end of the standard band; reveals in the deliberate band. Easing symmetric
or decelerating — never elastic, never springy.

The intended perception is *deliberate*, not *slow*. The distinction is that
deliberate motion moves at a constant considered pace and arrives precisely;
slow motion simply takes longer.

## What to Avoid

- **Any animation depicting an insect or animal.** Including abstract
  suggestions of scuttling, swarming, or crawling.
- **Fast, erratic, or darting motion.** Physically reminiscent of the subject.
- **Bounce, elastic, or springy easing.** Reads as playful; contradicts the
  protective register.
- **Alarm behaviour.** Flashing, pulsing warnings, urgency counters,
  attention-demanding loops.
- **Floating decorative elements.** Ambient drift contradicts the clinical
  claim.
- **Dramatic full-screen transitions.** Theatrical rather than professional.
- **Continuous loops of any kind.** Sustained motion reads as unresolved, which
  is the opposite of the emotional destination.
- **Parallax.** Vestibular risk applied to an audience that is already
  uncomfortable.

## Decision Framework

```
Evaluating a motion idea in this category:

Does it depict or evoke the pest?
  YES → reject.

Is it fast, erratic, or repeating?
  YES → reject. All three evoke the subject.

Does it express measurement, coverage, or method?
  YES → strong candidate.

Would it appear in a professional survey or inspection report?
  YES → it belongs.

Does it bounce, drift, or overshoot?
  YES → reject. Wrong register.

Does it resolve to a settled state?
  NO  → reject. Unresolved motion contradicts the promise.
```

## Best Practices

- Make the barrier line the signature device and repeat it in three or four
  places.
- Use blueprint reveal for the diagnosis section — it converts the category's
  central communication problem into an advantage.
- Keep every animation resolving to a settled, still end state. The emotional
  promise is resolution, and motion that never settles contradicts it.
- Apply the same calibrated timing everywhere so the whole experience feels
  measured.

## Design Checklist

- [ ] No animation depicts or evokes the pest.
- [ ] No fast, erratic, or darting motion.
- [ ] No bounce, elastic, or spring easing.
- [ ] No continuous loops.
- [ ] No alarm or urgency behaviour.
- [ ] Motion expresses method, coverage, or measurement.
- [ ] Every animation resolves to a settled state.
- [ ] The barrier device recurs at least three times.
- [ ] Timing is uniform and calibrated throughout.

---

# Chapter 11 — Motion Consistency

## Principle

Motion is part of the identity system defined in document 04. Like corner
treatment or line weight, it is specified once and applied everywhere. A project
with inconsistent motion feels unreliable regardless of how good any individual
animation is.

## Why It Matters

Viewers learn an interface's motion language within a few interactions and then
predict it. Consistency means those predictions succeed, which produces a sense
of reliability. Inconsistency means predictions fail repeatedly, which produces a
low-grade unease that users experience as the product being unfinished.

## The Motion Specification

Seven decisions, made once:

**Duration set.** Three or four values. Every animation uses one.

**Easing set.** Two or three curves: one for arrivals, one for departures, one
for repositioning. Every animation uses one.

**Distance scale.** A small set of travel distances, related to the spacing
scale. Elements do not travel arbitrary amounts.

**Direction logic.** A rule governing where things come from and go to. Panels
from their trigger; page content from below; dismissals reversing their
entrance. Stated once and applied without exception.

**Stagger interval.** One value, 40–80ms, used wherever groups are sequenced.

**Interaction style.** One hover treatment per element class, one press
behaviour, one focus treatment. Defined once.

**Hierarchy allocation.** Which tiers animate and which do not, per Chapter 3.

## Operational Rules

1. **Same element class, same motion, everywhere.** All cards behave
   identically. All buttons behave identically.
2. **Same interaction type, same duration.** Every accordion opens at the same
   speed.
3. **Direction is logical and consistent.** Never arbitrary.
4. **Entrance and exit are inverses.** Always.
5. **One stagger interval.**
6. **No section-specific motion.** A section requiring unique motion needs a
   reason; without one it breaks the system.
7. **Motion character matches identity personality**, uniformly.

## Decision Framework

```
Adding a new animation:

Does an existing specification cover this case?
  YES → use it exactly.
  NO  → continue.

Is this genuinely a new interaction class?
  NO  → it belongs to an existing class. Use that class's motion.
  YES → define it once, add it to the specification, and apply it to every
        instance of that class across the project.

Does it need a duration outside the declared set?
  → Almost certainly not. Use the nearest declared value.
```

## Common Mistakes

- **Per-section motion.** Each section given its own animation character.
- **Duration drift.** Similar interactions at slightly different speeds.
- **Arbitrary direction.** Elements entering from wherever seemed appropriate.
- **Asymmetric enter and exit.**
- **Multiple hover treatments** for the same element class.
- **Mixed motion character.** Springy in one place, precise in another.

## Best Practices

- Write the seven-point specification before animating anything.
- Build one component fully, extract its motion values, and apply them
  everywhere.
- Audit by listing every duration in use; near-duplicates should collapse to one
  value.
- Review the whole experience in sequence, watching only for motion character
  changes.

## Design Checklist

- [ ] Three to four durations, used exclusively.
- [ ] Two to three easing curves, used exclusively.
- [ ] One distance scale.
- [ ] Direction logic stated and applied consistently.
- [ ] One stagger interval.
- [ ] One hover, press, and focus treatment per element class.
- [ ] Entrances and exits are inverses everywhere.
- [ ] Motion character is uniform across the project.

---

# Chapter 12 — Accessibility and Comfort

## Principle

A meaningful proportion of users experience physical discomfort from motion —
nausea, dizziness, disorientation, headache. For some, certain motion is
genuinely disabling. Respecting a stated preference for reduced motion is not an
enhancement; it is a requirement.

## Why It Matters

Vestibular disorders are common, and the response is physiological rather than
aesthetic. Someone who experiences nausea from a parallax background cannot
choose not to. Users who have set a reduced-motion preference have done so
because motion has caused them problems before.

There is also a competence dimension: a site that respects the preference
demonstrates care, and one that ignores it demonstrates that no one considered
it.

## What Triggers Discomfort

Ordered by risk:

1. **Large-area movement.** Anything occupying a substantial portion of the view
   and moving. The single largest risk factor.
2. **Parallax and differential scroll.** Conflicting depth signals.
3. **Zoom and depth movement.** Motion along the viewer's axis.
4. **Rotation**, particularly of large elements.
5. **Rapid or erratic movement.**
6. **Continuous loops.** Cumulative rather than acute; produces fatigue.
7. **Autoplaying content.** Movement the user did not initiate and cannot
   predict.

**Amplitude is the primary variable.** Small movements are safe almost
regardless of type; large ones are risky almost regardless of type.

## The Reduced-Motion Response

The preference does not mean "remove all animation." It means "remove motion
that could cause discomfort, while preserving the communication motion
provides."

**Remove entirely:** parallax, large-area movement, zoom and depth changes,
rotation of significant elements, continuous loops, autoplay, dramatic
transitions, elaborate reveals.

**Keep, reduced:** feedback on interaction — this aids usability and involves
negligible movement. Colour and opacity changes. Small state transitions.

**Substitute:** where a movement conveyed information, replace it with a
non-movement equivalent — a fade instead of a slide, an instant change instead
of a transition, a static indication instead of an animated one.

## The Critical Principle: Default to the Finished State

**The most common and most damaging accessibility error in motion design is
building an animation whose starting state is invisible, then removing the
animation under reduced motion — leaving the content permanently invisible.**

An element that begins transparent and fades in becomes permanently transparent
if the animation never runs. An element that begins off-screen and slides in
stays off-screen. A line drawn by an animation is never drawn.

**The rule:** the resting, un-animated state of every element must be its
*finished* state. Animation moves the element *from* an altered state *to* the
default, not from the default to a visible one. Under reduced motion, no
animation runs and everything is simply already correct.

This applies equally to users with animation disabled, to fast scrollers who
outrun the trigger, to search and find-in-page, and to anyone whose animation
fails for any reason.

## Additional Requirements

- **Never rely on motion alone to convey state.** Anything indicated by movement
  must also be indicated statically.
- **Autoplaying motion must be pausable** if it runs longer than a few seconds.
- **Avoid rapid flashing.** Repeated flashing can trigger seizures; this is a
  hard safety limit, not a comfort preference.
- **Focus indication must never be animated away** or delayed.
- **Motion must not be required to complete a task.** No interaction should
  depend on an animation finishing.
- **Respect the preference everywhere**, including decorative and background
  motion, which is precisely the motion most likely to cause problems.

## Decision Framework

```
Assessing an animation for comfort:

Does it move a large area?
  YES → remove under reduced motion. Consider removing entirely.

Does it involve parallax, zoom, depth, or rotation?
  YES → remove under reduced motion, unconditionally.

Does it loop continuously?
  YES → remove under reduced motion. Reconsider its existence.

Is it interaction feedback with small movement?
  → Keep. It aids usability and poses minimal risk.

If this animation never ran, would the content be correct?
  NO → the design is broken. Fix the resting state before anything else.
```

## Common Mistakes

- **Invisible default states.** The critical error described above.
- **Reduced motion ignored** for background and decorative motion.
- **Reduced motion treated as "remove everything,"** stripping useful feedback
  and leaving an interface that feels broken.
- **Motion-only state indication.**
- **Unpausable autoplay.**
- **Content that fast scrollers never see** because the trigger was outrun.
- **Large-amplitude reveals** applied site-wide.

## Best Practices

- Design the static version first and completely. Animation is then an
  enhancement applied on top of a design that already works.
- Verify by disabling all motion: every piece of content must be present,
  correct, and usable.
- Keep amplitudes small as a default. It reduces risk and reads as more
  refined.
- Preserve interaction feedback under reduced motion; removing it makes the
  interface feel unresponsive for no benefit.

## Design Checklist

- [ ] Every element's resting state is its finished state.
- [ ] With all motion disabled, all content is present and usable.
- [ ] Parallax, zoom, depth, and rotation are removed under reduced motion.
- [ ] Interaction feedback is preserved under reduced motion.
- [ ] No state is conveyed by motion alone.
- [ ] No rapid flashing anywhere.
- [ ] Autoplaying motion is pausable.
- [ ] Movement amplitudes are small by default.
- [ ] Fast scrolling never leaves content unrevealed.

---

# Chapter 13 — Decision Framework

## Principle

Motion decisions are determined by purpose. Given what needs to be communicated,
the animation — whether it exists, how long it lasts, what pattern it uses — is
largely determined.

## Master Tree — Should This Animate?

```
What is happening here?

USER PERFORMED AN ACTION
  → Micro interaction. Mandatory.
  → Begin under 100ms, complete under 200ms. No delay. No exceptions.

SOMETHING IS APPEARING, MOVING, OR BEING REPLACED
  → Continuity. Animate.
  → Standard duration, decelerating, short distance.
  → Preserve object identity where the element persists.

A NEW SECTION IS ENTERING THE VIEWPORT
  → Reveal — but selectively.
  → Is this section narratively significant?
      NO  → no reveal, or the minimal shared treatment.
      YES → one distinctive reveal. Maximum three per page.

SOMETHING CHANGED THAT THE USER MIGHT MISS
  → Attention. Animate once, minimally, then stop.

NOTHING IS CHANGING
  → Do not animate. This is the case most often got wrong.
```

## Purpose Tree

```
IF the user needs feedback
  → micro interaction, instant, small, mandatory.

IF a new section is being introduced
  → reveal, but only if the section is narratively significant.

IF trust is being established
  → subtle motion, or none. Restraint is credibility; visible effort reads as
    persuasion.

IF urgency is genuinely warranted
  → increase motion contrast rather than motion quantity — one faster, sharper
    animation against an otherwise calm page.

IF something must be explained
  → sequential or constructive motion. Reveal in the order of understanding.

IF the emotional register is calm
  → longer durations, smaller distances, decelerating easing, less frequency.

IF the register is energetic
  → shorter durations, crisper easing, slightly more frequency. Never larger
    distances.

IF the page feels static
  → do not add motion. The composition is weak. Fix the composition.
```

## Register Tree

```
Setting motion character by personality:

PROTECTIVE / RELIABLE → precise, symmetric, settling. No overshoot, no drift.
PROFESSIONAL          → controlled, minimal, consistent. Feedback-focused.
PREMIUM / LUXURY      → slow, sparse, refined. Very few animations.
MINIMAL               → feedback only. Nothing else.
FRIENDLY              → gentle overshoot permitted, warmer timing.
MODERN                → fast, crisp, geometric.
INNOVATIVE            → one unusual pattern repeated; everything else standard.
TRADITIONAL           → near-stillness. Permanence is the message.
```

## Constraint Tree

```
Before finalising any animation:

Does it have a named job — continuity, feedback, or attention?
  NO → remove it.

Would removing it reduce clarity?
  NO → remove it.

Does it use a declared duration and a declared easing curve?
  NO → change it to use one.

Does its entrance have a matching inverse exit?
  NO → define one.

Does it work correctly if it never runs?
  NO → fix the resting state.

Is it comfortable at large amplitude, or is the amplitude small?
  NEITHER → reduce the distance.

Will the user encounter it repeatedly?
  YES → shorten it. Test it twenty times.
```

## Operational Rules

1. **Purpose determines existence.** No purpose, no animation.
2. **Register determines character.** The identity governs how motion feels.
3. **Frequency determines duration.** Repeated interactions get the shortest
   legible timing.
4. **Narrative determines placement.** Motion peaks where the argument peaks.
5. **When uncertain, omit.** Absent motion is rarely noticed; excess motion
   always is.

## Design Checklist

- [ ] Every animation passed the master tree.
- [ ] Motion character matches the declared personality.
- [ ] Repeated interactions use the shortest legible durations.
- [ ] Motion placement follows the narrative arc.
- [ ] Every animation passed the constraint tree.

---

# Chapter 14 — Common Mistakes

## Animating Everything

*Appearance:* every element with an entrance, every section with a reveal.
*Why it weakens:* motion's value is entirely contrastive. When everything moves,
movement carries no information, and the one animation that mattered is
invisible among the rest. It also converts the whole page into a queue of
waiting.
*Fix:* remove all motion, then reintroduce only where the static version is
genuinely unclear.

## Slow Interfaces

*Appearance:* durations in the 500–800ms range applied to routine interactions.
*Why it weakens:* the user waits on every encounter. Motion that is pleasant
once becomes an obstacle by the tenth repetition, and users experience it as the
product being slow rather than as the animation being long — so the blame lands
on the whole product.
*Fix:* halve all interaction durations. Reserve long durations for once-seen
moments.

## Random Effects

*Appearance:* different patterns in different places with no logic.
*Why it weakens:* motion becomes unpredictable, so users cannot form
expectations. Unmet expectations produce unease that is felt as unreliability.
*Fix:* two or three patterns, applied by rule.

## Inconsistent Timing

*Appearance:* similar interactions at slightly different speeds.
*Why it weakens:* the inconsistency is below conscious detection but is felt.
The product reads as assembled by several people who did not talk to each other,
which is frequently accurate.
*Fix:* declare a duration set and use it exclusively.

## Infinite Distracting Loops

*Appearance:* floating elements, continuous glows, repeating sweeps.
*Why it weakens:* peripheral vision cannot ignore movement, so a continuous loop
imposes permanent low-grade attentional load. Users report pages like this as
tiring without identifying the cause. Adjacent to text, it measurably slows
reading.
*Fix:* remove. Continuous ambient motion is almost never justified.

## Large Unnecessary Movements

*Appearance:* elements travelling long distances to arrive.
*Why it weakens:* large travel requires long duration, so it is slow; it is the
primary trigger for motion discomfort; and it reads as cheap, because
distance-heavy animation is the signature of unrefined work.
*Fix:* reduce distances substantially. Short travel with precise timing reads as
expensive.

## Animation Without Meaning

*Appearance:* movement that communicates nothing about what changed.
*Why it weakens:* it consumes time and attention while returning nothing. It
also teaches users to ignore motion, which disables it as a communication tool
for the cases that need it.
*Fix:* apply the removal test to every animation.

## Decorative Motion

*Appearance:* motion added to make a section more interesting.
*Why it weakens:* it treats a structural problem as a surface problem. A section
that needs motion to be interesting has a content or composition failure that
motion cannot fix — and the motion adds cost on top of the existing problem.
*Fix:* fix the composition or the content. Then reassess whether motion is
needed; usually it is not.

## Motion Without a Static Fallback

*Appearance:* content that only exists after its animation runs.
*Why it weakens:* invisible to reduced-motion users, to fast scrollers, and
whenever the animation fails. This is the most consequential motion error
because it removes content rather than merely degrading experience.
*Fix:* every resting state is the finished state.

## Feedback Slower Than Perception

*Appearance:* interaction responses beginning after 100ms.
*Why it weakens:* the causal link between action and response is broken, so the
interface feels unresponsive or broken. Users repeat actions, causing duplicate
submissions.
*Fix:* all feedback begins under 100ms, without exception.

## Design Checklist

- [ ] Motion is the exception, not the default.
- [ ] All interaction durations are short.
- [ ] Two or three patterns, applied by rule.
- [ ] One declared duration set.
- [ ] No continuous loops.
- [ ] Travel distances are small.
- [ ] Every animation survives the removal test.
- [ ] No section relies on motion for interest.
- [ ] Every resting state is the finished state.
- [ ] All feedback begins under 100ms.

---

# Chapter 15 — Final Checklist

Execute before adding motion to any project. Ordered by leverage.

## Purpose

- [ ] Every animation has a named job: continuity, feedback, or attention.
- [ ] Removing any animation would reduce clarity.
- [ ] No animation exists for visual interest.
- [ ] No section relies on motion to feel finished.
- [ ] Motion was decided after composition, not during.

## Specification

- [ ] Three to four durations declared and used exclusively.
- [ ] Two to three easing curves declared and used exclusively.
- [ ] One distance scale.
- [ ] One stagger interval, 40–80ms.
- [ ] Direction logic stated and applied without exception.
- [ ] Two or three motion patterns, one of them a repeated signature.

## Hierarchy

- [ ] Every interactive element has feedback.
- [ ] Every state change preserves continuity.
- [ ] One primary animated moment per view.
- [ ] Motion emphasis agrees with visual emphasis.
- [ ] No two same-level animations run simultaneously.
- [ ] Decorative motion is absent or exceptional.

## Timing

- [ ] All feedback begins under 100ms and completes under 200ms.
- [ ] No delay precedes any user-triggered response.
- [ ] Travel distances are short.
- [ ] Entrances decelerate; exits accelerate; repositioning is symmetric.
- [ ] No linear easing except continuous indicators.
- [ ] Orchestrated sequences are capped at roughly 800ms.

## Interaction

- [ ] Rest, hover, focus, pressed, busy, success, and error states all exist.
- [ ] No hover state changes layout.
- [ ] No element moves out from under the cursor.
- [ ] No essential information is hover-only.
- [ ] Focus is immediate, distinct, and never suppressed.
- [ ] No interaction causes layout shift.
- [ ] Frequently repeated interactions are minimal.

## Scroll

- [ ] Reveals fire once only.
- [ ] Triggers occur before full visibility.
- [ ] No more than three distinctive reveals per page.
- [ ] Reveal style varies by narrative role.
- [ ] Parallax is background-only, small, and away from text.
- [ ] The primary action has no entrance animation.
- [ ] Fast scrolling produces no animation backlog.

## Storytelling

- [ ] Motion intensity follows the emotional arc.
- [ ] The motion peak is the narrative peak, not the hero.
- [ ] Trust content has the least motion on the page.
- [ ] Motion character matches the declared personality.
- [ ] Sequence is used only where content is genuinely sequential.
- [ ] The page becomes calmer as it descends.

## Accessibility

- [ ] Every element's resting state is its finished state.
- [ ] With all motion disabled, all content is present and usable.
- [ ] Parallax, zoom, depth, and rotation are removed under reduced motion.
- [ ] Interaction feedback is preserved under reduced motion.
- [ ] No state is conveyed by motion alone.
- [ ] No rapid flashing.
- [ ] Autoplaying motion is pausable.
- [ ] Amplitudes are small by default.

## The Whole

- [ ] Motion is consistent across every element class.
- [ ] Every entrance has a matching inverse exit.
- [ ] The experience is faster with the motion than without it, or the motion
      is justified by clarity gained.
- [ ] Motion strengthens trust rather than performing.
- [ ] Removing all motion would leave a design that still works — and a
      noticeably less clear one.

---

## Closing note

Motion is the only design element the user must wait for. That single fact
should govern every decision in this document.

The two failure modes are asymmetric. Too little motion produces an interface
that is slightly harder to follow — a modest, recoverable cost. Too much motion
produces an interface that is slower on every interaction, tiring to inhabit,
uncomfortable for some users, and unusable for a few. The costs are not
equivalent, and the default should reflect that.

The best motion in commercial work is largely invisible: feedback so immediate
it is felt rather than seen, transitions that preserve understanding without
announcing themselves, and one moment somewhere on the page that is genuinely
memorable because everything around it was restrained.

Spend the budget there.
