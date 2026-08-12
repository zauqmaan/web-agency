# 06 — Component Rules

## About this document

Documents 01–05 covered thinking, structure, sequence, identity, and change over
time. This one covers the **parts** — what a component is for, what goes inside
it, how it relates to the components around it, and what makes a set of them
feel designed rather than assembled.

Document 02 covered how components are arranged on a page. This document covers
their interiors and their relationships. Where the two touch, this one assumes
the layout reasoning is already settled.

**The distinction that governs the document:** a template is a set of components
that exist independently and are dropped in as needed. A designed system is a
set of components that were shaped by each other. The difference is visible
immediately and is almost impossible to fake with surface polish.

---

# Chapter 1 — Component Philosophy

## Principle

A component is a **communication device**, not a reusable container. It exists
to make one specific thing understood, believed, or acted upon. Its shape should
follow from that job.

## Why It Matters

Component-first thinking — choosing from an inventory of familiar boxes and
filling them — produces pages where every part is competent and the whole argues
nothing. This is the dominant failure mode in generated design, and it happens
because components are the most convenient unit to generate.

Components also carry meaning independently of their contents. A bounded box
says *these things belong together and are separate from everything else*. A
uniform grid of them says *these are equivalent*. If those statements are false,
the component has contradicted the content, and structural claims are believed
more readily than written ones.

## Operational Rules

1. **Never design a component in isolation.** Design it against its neighbours,
   the section it sits in, and the argument it advances.
2. **The job precedes the form.** Name what the component must accomplish before
   choosing what kind of component it is.
3. **A component must be justified twice** — once for existing, once for the
   form it takes. "We need to show services" justifies existence. It does not
   justify a three-column card grid.
4. **Containment is a claim.** Only bound content that genuinely forms a unit.
5. **Emphasis inside a component must agree with the component's emphasis on the
   page.** A subordinate component containing a dominant element is incoherent.
6. **Variants, not new components.** When a component needs to behave
   differently, it is a variant of the existing one. Parallel near-identical
   components are how systems decay.

## Decision Framework

```
Before creating a component:

What must the viewer understand, believe, or do here?
  → Cannot answer? The component has no job. Stop.

Do these items genuinely form a unit?
  NO  → do not bind them. Group by space instead.
  YES → continue.

Are the items equivalent in importance?
  NO  → a repeating uniform component is wrong. Use mixed emphasis.
  YES → a repeating component is honest.

Does an existing component do this job?
  YES → use it, or add a variant. Do not create a parallel component.
```

## Common Mistakes

- **Inventory assembly.** Building from available components rather than from
  the argument.
- **Containment without unity.** Boxing things that are merely adjacent.
- **Uniformity over non-uniform content.** The most consequential component
  error.
- **Parallel components.** Two components doing nearly the same job, drifting
  apart over time.
- **Interior emphasis contradicting page emphasis.**

## Best Practices

- Write the job of every component in one sentence before designing it.
- Build one component fully, extract its decisions, and derive the rest from
  those decisions rather than designing each fresh.
- When a new component seems necessary, first try a variant of an existing one.

## Design Checklist

- [ ] Every component has a stated job.
- [ ] No component was chosen from an inventory.
- [ ] Containment reflects genuine unity.
- [ ] Uniform components hold genuinely equivalent content.
- [ ] No two components perform the same job.
- [ ] Interior emphasis agrees with page emphasis.

---

# Chapter 2 — Component Relationships

## Principle

Components exist in **dependency chains**. Each one prepares the next, and each
derives part of its meaning from what precedes it. A component removed from its
chain loses most of its function.

## Why It Matters

The canonical chain — headline, supporting copy, visual, action — is not a
layout convention. It is an order of comprehension. The headline makes a claim;
the copy substantiates it; the visual demonstrates it; the action follows from
having been persuaded. Reorder these and the same content argues less well.

Relationships also determine emphasis. A component cannot be evaluated as
"prominent enough" alone — only relative to its neighbours. Most components that
feel wrong are correctly designed and incorrectly weighted against what surrounds
them.

## The Dependency Chain

**Headline → Supporting copy.** The headline makes the claim; the copy delivers
the specifics. The copy must not restate the headline in longer form, which is
the most common failure. If the copy could replace the headline, one of them is
redundant.

**Supporting copy → Visual.** The visual demonstrates what the copy described.
It must arrive *after* the claim it illustrates, or the viewer encounters an
uninterpretable image and must return.

**Visual → Action.** The action follows from the demonstration. It is the
conclusion of the chain, not an element placed nearby.

**Across the chain:** each link should be shorter and denser than the last. Long
headline, long copy, and a large visual together produce a section where nothing
leads.

## Operational Rules

1. **Order by comprehension, not by appearance.**
2. **Each component in a chain must add.** If a component only restates, remove
   it.
3. **Weight components relative to each other**, never in isolation.
4. **One dominant component per chain.** Usually the headline or the visual —
   never both.
5. **Visuals follow the claims they support.**
6. **Actions terminate chains.** An action mid-chain interrupts comprehension.
7. **Proximity states dependency.** Components that depend on each other must be
   closer to each other than to anything else.

## Decision Framework

```
Assembling a component chain:

What is the claim?          → headline
What makes it specific?     → supporting copy
What demonstrates it?       → visual or evidence
What follows from it?       → action

Does any element restate another?
  YES → remove one.

Which element is dominant?
  → Exactly one. If two compete, demote one.

Does the visual precede its explanation?
  YES → reorder, or make the visual self-explanatory.
```

## Common Mistakes

- **Copy restating the headline.**
- **Visuals before their explanation.**
- **Two dominant elements in one chain.**
- **Actions placed before evidence.**
- **Equal spacing throughout a chain**, which erases the dependency structure.
- **Chains broken across a boundary**, separating elements that depend on each
  other.

## Best Practices

- Read the chain as a sentence: claim, specifics, proof, conclusion. If it does
  not read as one, the order is wrong.
- Tighten spacing within a chain and open it between chains.
- Give the chain one dominant element and make everything else visibly
  subordinate.

## Design Checklist

- [ ] Every chain follows comprehension order.
- [ ] No element restates another.
- [ ] Exactly one dominant element per chain.
- [ ] Visuals follow their explanations.
- [ ] Internal spacing is tighter than external spacing.
- [ ] Actions terminate rather than interrupt.

---

# Chapter 3 — Buttons

## Principle

A button's appearance states its **rank**. The visual system of buttons across a
page must correspond exactly to the actual priority of the actions, because
viewers read button prominence as instruction.

## Why It Matters

Buttons are where hierarchy failures cost most directly. Two equally prominent
actions in one view split intent, and a split intent frequently produces no
action at all. A page with four primary-styled buttons has told the viewer that
four things are equally the thing to do, which is the same as telling them
nothing.

## The Button Hierarchy

**Primary.** Filled, highest contrast, one per view. The action the page wants.
Its prominence should be unambiguous at a glance and from across the room.

**Secondary.** Outlined or lower-contrast fill. The reasonable alternative for
someone not ready for the primary. One per view, at most.

**Ghost.** Minimal treatment, visible only on interaction or as a subtle
container. For tertiary actions that must exist but should not compete.

**Outline.** A secondary variant. Useful over imagery where a filled button
would obscure, and where two actions must sit together without one appearing
disabled.

**Text.** A styled link acting as a button. For low-commitment actions inside
dense content — "learn more," "see details." Must be distinguishable from body
copy without being loud.

**Icon.** Icon only, no label. Permitted only for universally understood
actions — close, play, next. Everything else requires a label. Icon-only buttons
are the most common accessibility failure in commercial interfaces.

**Floating.** Persistent, positioned over content. Justified only when the
action is relevant at every scroll position and the page is long. It occupies
attention permanently, so the bar is high.

**Sticky.** Attached to a bar that persists on scroll. Better than floating for
service sites, because it can carry a label and contextual information without
obscuring content. Appropriate when the primary action is a call or a booking
and the page is long.

## Emphasis, Placement, Spacing, Grouping

**Emphasis** comes from fill, contrast, and size in that order. Increasing size
is the crudest method and should be the last used; a filled button at the same
size as an outlined one already reads as dominant.

**Placement** follows the argument. A button belongs immediately after the
evidence that justifies it. Buttons placed by layout convenience — bottom of a
section, corner of a card — sit apart from their reasoning and convert worse.

**Spacing:** a button needs more space above it than below it when it terminates
a chain, and it must be visually attached to the content it concludes. A button
equidistant from the block above and the block below belongs to neither.

**Grouping:** two buttons together must differ in rank. Two primaries side by
side is the single most common button error. Three or more buttons together is
almost always a navigation problem disguised as an action problem.

**Order within a group:** primary first in reading order on wide layouts;
primary first in the stack on narrow ones. Never bury the primary below the
secondary.

## CTA Psychology

- **Specific beats generic.** A label naming the outcome outperforms one naming
  the mechanism. "Book a free inspection" states what happens; "Submit" states
  what the interface does.
- **Size the ask to the stage.** See 03. An early button asking for a large
  commitment converts worse than no button.
- **State what follows.** A short line beneath the button describing the next
  step measurably reduces hesitation. It is the cheapest improvement available
  and it is usually absent.
- **Remove risk adjacent to the ask.** A guarantee, a "no obligation," or a
  response-time commitment placed beside the button does more than any change to
  the button itself.

## Operational Rules

1. **One primary per view.** Not per page — per view.
2. **Never two same-rank buttons together.**
3. **Labels name outcomes, not mechanisms.**
4. **Icon-only buttons only for universal actions.**
5. **Buttons follow their justifying evidence.**
6. **All states defined:** rest, hover, focus, pressed, busy, disabled. See 05.
7. **Consistent shape and treatment per rank** across the entire project.
8. **Disabled states must explain themselves.** A disabled button with no
   indication of what would enable it is a dead end.

## Decision Framework

```
Choosing a button treatment:

Is this the action the page exists for?
  YES → primary. One per view.
  NO  → continue.

Is it a genuine alternative for the same visitor?
  YES → secondary. One per view.
  NO  → continue.

Is it a low-commitment side path?
  YES → text or ghost.

Is it over imagery?
  → outline or filled with sufficient separation. Never low-contrast.

Is the action relevant at every scroll position on a long page?
  YES → sticky bar, with a label.
  NO  → do not float it.

Are there three or more actions here?
  → This is a navigation problem. Restructure.
```

## Common Mistakes

- **Multiple primaries in one view.**
- **Two same-rank buttons side by side.**
- **Generic labels.** "Submit," "Click here," "Learn more" everywhere.
- **Icon-only buttons for non-universal actions.**
- **Buttons detached from their justification.**
- **Missing busy state**, producing repeat submissions.
- **Disabled buttons with no explanation.**
- **Inconsistent treatment** — the same rank styled differently in different
  sections.

## Best Practices

- Audit every view for exactly one primary before anything else.
- Write labels as outcomes, then check that each is different from every other
  label on the page.
- Place a one-line "what happens next" beneath every significant action.
- Put risk-reversal copy adjacent to the ask rather than in a distant section.

## Design Checklist

- [ ] One primary per view.
- [ ] No two same-rank buttons adjacent.
- [ ] Every label names an outcome.
- [ ] Every button follows its justifying evidence.
- [ ] All six states are defined for every rank.
- [ ] Treatment is consistent per rank across the project.
- [ ] Icon-only buttons are universal actions only.
- [ ] Significant actions state what happens next.

---

# Chapter 4 — Cards

## Principle

A card asserts that its contents form a **discrete, self-contained, equivalent
unit**. Use it only when all three are true.

## Why It Matters

Cards are the default response to any set of items, and the default is the
problem. A uniform card grid is the single most recognisable signature of
template-generated design, because it is what happens when a set of items is
rendered without anyone examining whether the items are actually equivalent.

The grid also destroys information. If three of ten services are the important
ones, that fact exists in the data and is erased by uniform presentation.

## When Cards Are Correct

- Items are genuinely equivalent in importance.
- Each will be individually selected or navigated to.
- The set has no inherent order.
- Contents are heterogeneous enough that boundaries aid comprehension.
- The number is small enough to scan.

## When Cards Are Wrong, and What to Use Instead

**One item matters more than the others** → **large-first layout.** The lead item
receives substantially more area and a different internal treatment; the rest are
compact. The size difference must correspond to real importance.

**The items form a sequence** → **timeline.** Order is meaning; a grid discards
it.

**Two items are being compared** → **split or comparison layout.** Cards
side-by-side invite comparison but provide no structure for it.

**The content is discursive** → **editorial blocks.** Text that wants to be read
does not belong in a bounded box with a fixed height. Editorial treatment —
generous measure, headings, images at varying sizes, no boundaries — reads as
substance.

**Items differ in kind, not just content** → **mixed hierarchy.** Different
treatments for different types, rather than one treatment flattening the
distinction.

**One thing needs demonstrating** → **feature highlight.** A single item given a
full section with an image, a claim, and detail. Far stronger than the same
content compressed into a card.

**Depth or grouping matters** → **panels or layered content.** Related items
sharing a surface, separated by space rather than by individual boundaries.

**Content is a transformation** → **before and after.** The strongest available
structure where the outcome is visible.

## Card Interior Rules

When a card is genuinely correct:

- **One dominant element inside.** Usually the title or the image.
- **Consistent internal spacing** across all cards, derived from the spacing
  scale.
- **Equal heights require equal content.** If contents vary in length, either
  clamp them to a common length or abandon equal heights. Uneven leftover space
  inside a fixed-height card is visible and reads as unfinished.
- **The whole card is the target** when the card leads somewhere. A card with a
  small link inside it wastes the affordance and frustrates.
- **No nested containment.** A bounded area inside a bounded area indicates that
  grouping was solved by nesting rather than by spacing.
- **Boundaries are a choice, not a default.** A card can be defined by space and
  alignment alone. On a page where everything else has borders, the absence of
  them reads as deliberate.

## Operational Rules

1. **Test the set for genuine equivalence before choosing a grid.**
2. **Where importance varies, the layout must show it.**
3. **Try the content with no boxes first.** It is frequently better.
4. **Never more than one card treatment per project.**
5. **Large cards must use their area differently**, not merely scale up the
   small-card contents.
6. **Equal height only with equal content.**
7. **One dominant element per card.**

## Decision Framework

```
Should this be cards?

Are the items genuinely equal in importance?
  NO → large-first, bento, or mixed hierarchy.
  YES → continue.

Do they have an inherent order?
  YES → timeline or numbered sequence.
  NO  → continue.

Is the content discursive?
  YES → editorial blocks.
  NO  → continue.

Are there exactly two, in opposition?
  YES → split or comparison.
  NO  → continue.

Would space and alignment alone group them adequately?
  YES → drop the boundaries. Quieter and more distinctive.
  NO  → cards are correct.
```

## Common Mistakes

- **Uniform grids over non-uniform content.**
- **Cards used to group what proximity would group.**
- **Border lattices.** Every group boxed; borders become the dominant texture.
- **Equal heights with unequal content.**
- **Large cards as scaled small cards.**
- **Nested containment.**
- **Multiple card styles** in one project.
- **Cards for long-form text.**

## Best Practices

- Before building any card set, write down which items matter more. If any do,
  the grid is wrong.
- Design the borderless version first and add boundaries only if grouping fails
  without them.
- Give the lead card genuinely different internal composition, not more padding.

## Design Checklist

- [ ] Card contents are genuinely equivalent.
- [ ] Importance differences are expressed in the layout.
- [ ] Only one card treatment exists in the project.
- [ ] Large variants use their area differently.
- [ ] No nested containment.
- [ ] Equal heights only where content is equal.
- [ ] The borderless alternative was considered.

---

# Chapter 5 — Navigation

## Principle

Navigation exists to answer two questions continuously: **where am I** and
**where can I go**. Everything else it does is secondary and must not compromise
those two.

## Why It Matters

Navigation is the most-encountered component on a site and the one where
decorative ambition costs most. It is also where businesses most often impose
their internal structure on visitors — a menu organised by department rather
than by what people are looking for.

## Header Hierarchy

A header has at most three levels of emphasis:

1. **Identity.** The mark. Left in most reading cultures. Should be the smallest
   thing that is still unmistakable — an oversized logo signals insecurity.
2. **Navigation.** The paths. Uniform weight; nothing in the set should dominate
   another.
3. **Primary action.** One, visually distinct from the navigation. This is the
   only element in the header permitted to be prominent.

For service businesses, a fourth element frequently earns its place: **direct
contact** — a phone number or a booking action, visible without interaction.
Where the visitor may be in distress, this outranks conventional navigation.

## Density

Navigation should hold **five to seven** top-level items. Beyond that, scanning
degrades and the header becomes a wall.

More items means one of two things: the structure is wrong, or some items are
not top-level. Both are fixed by restructuring, not by making the text smaller.

## Mega Menus

Justified when there are genuinely many destinations that benefit from being
seen at once — a large catalogue, many service lines, multiple locations.

**Rules:** grouped with visible headings; groups of comparable size; opening on
intent, not on incidental hover; escapable without precision; never containing
the primary action.

**Not justified** for fewer than roughly fifteen destinations. Below that, a mega
menu is a large panel presenting a short list, which reads as compensating for a
thin site.

## Sticky Navigation

Justified on long pages where navigation or contact is repeatedly useful.

**Rules:** it must shrink after the initial view — a full-height header
persisting on scroll consumes a significant proportion of a small screen; it
must not obscure content the user has scrolled to; it should carry the primary
action once the original one has scrolled past. That last point is the strongest
argument for sticky navigation on service sites.

## Breadcrumbs, Section Navigation, Mobile

**Breadcrumbs** answer "where am I" in a hierarchy. Useful on deep sites,
pointless on shallow ones, and never a substitute for a clear page title.

**Section navigation** — an in-page index for long documents — is valuable and
under-used. It must indicate current position, not merely list destinations, and
it should appear only where the page is long enough to warrant it.

**Mobile navigation** is a different composition, not the same menu collapsed.
The rules: the primary action and contact must be reachable without opening the
menu; the menu must be dismissible in more than one way; items must be
comfortably targetable; nesting should be shallow, because deep nesting behind a
single entry point is where mobile navigation fails.

## Operational Rules

1. **Five to seven top-level items.**
2. **One prominent element in the header.**
3. **Labels are destinations, not categories.** "Termite treatment" is a
   destination; "Solutions" is a category and communicates nothing.
4. **Current location always indicated.**
5. **Contact reachable without opening a menu**, in service categories.
6. **Sticky headers shrink and carry the action.**
7. **Mobile navigation is designed, not collapsed.**
8. **Never hide the primary action inside a menu.**

## Decision Framework

```
Structuring navigation:

How many genuine top-level destinations?
  ≤ 7   → simple horizontal navigation.
  8–14  → restructure. Something is not top-level.
  ≥ 15  → mega menu, grouped with headings.

Is the page long?
  YES → sticky header that shrinks and carries the action.

Is the visitor potentially in distress?
  YES → contact visible at all times, outside the menu.

Is the site hierarchy deeper than two levels?
  YES → breadcrumbs.
  NO  → omit them.
```

## Common Mistakes

- **Too many top-level items.**
- **Category labels instead of destinations.**
- **No current-location indication.**
- **Mega menus for small sites.**
- **Full-height sticky headers.**
- **Contact buried in a menu** in an urgent category.
- **Mobile menus that are desktop menus stacked.**
- **Oversized identity marks.**

## Best Practices

- Write navigation labels as the words a visitor would use, not the words the
  business uses.
- Put the phone number in the header for any service where visitors may need
  someone today.
- Design the mobile composition first; it forces honest prioritisation.

## Design Checklist

- [ ] Five to seven top-level items.
- [ ] Labels are destinations in visitor language.
- [ ] One prominent element in the header.
- [ ] Current location is always indicated.
- [ ] Contact is reachable without opening a menu.
- [ ] Sticky headers shrink and carry the primary action.
- [ ] Mobile navigation is separately composed.

---

# Chapter 6 — Hero Components

## Principle

The hero orients and earns the scroll. Its component set should be the minimum
required to do that — not a compressed version of the entire page.

Layout taxonomy for heroes is covered in document 02. This chapter covers what
goes inside.

## Why It Matters

The hero is where the tie described in document 01 most often occurs: a large
headline, a large image, a bright action, a floating statistic, and a badge row,
all competing. Each was individually reasonable; together they produce a
four-way tie that reads as noise at the precise moment clarity matters most.

## The Component Set

**Headline.** The dominant element in most heroes. It should state what this is
and for whom, specifically. Length matters more than most designers allow: a
headline long enough to be specific beats one short enough to be punchy, because
specificity is what answers "is this for me."

**Supporting copy.** One or two lines. Its job is to add the specifics the
headline could not carry — scope, location, qualification, timeframe. If it
merely restates the headline more slowly, remove it.

**Visual.** Either the dominant element or clearly subordinate — never
co-equal with the headline. If the image is the strongest asset, let the headline
be small and let the image lead. If the claim is the strongest asset, let the
image be atmospheric.

**Badges.** Credentials, certifications, licences. Small, factual, unobtrusive.
Their value is that they exist and are verifiable, not that they are noticed. A
row of large badge graphics is decoration; a single line of licence text is
evidence.

**Trust indicators.** One is enough in a hero. A years-in-business figure, a
licence number, a coverage statement, a guarantee mention. Its job is to begin
trust before the page formally addresses it.

**Statistics.** At most one figure in a hero, and only if it is genuinely
striking. Multiple statistics belong in a dedicated section where they can be
framed.

**Action group.** One primary, optionally one secondary. In service categories
the secondary is frequently a phone number, which should be a real, tappable
contact rather than a styled label.

**Media.** Video or motion backgrounds must be subordinate to the text, must not
loop distractingly, and must not delay the content. See 05.

**Social proof.** A rating, a review count, a client indication. One line. It
belongs in a hero only when it is strong enough to be a differentiator.

## Making Heroes Differ

Heroes converge because the component set is treated as fixed. To differentiate:

- **Vary which element dominates.** Type-led, image-led, data-led, or
  proof-led heroes look fundamentally different.
- **Vary the count.** A hero with a headline and an action only is a legitimate
  and distinctive choice.
- **Vary the register.** A hero that opens quietly reads entirely differently
  from one that opens loudly.
- **Let content decide.** A business with exceptional photography should have an
  image-led hero. One with a striking figure should lead with it. One with
  neither should lead with type and space.

## Operational Rules

1. **One dominant element.** Decide which before composing.
2. **Maximum five component types.** Headline, one supporting element, one
   visual, one trust element, one action group.
3. **No more than one statistic.**
4. **Badges are small and factual.**
5. **The primary action must be usable immediately** — no entrance animation.
6. **Leave visible evidence that the page continues.**
7. **Specificity outranks brevity in the headline.**

## Decision Framework

```
Composing a hero:

What is the strongest asset?
  A striking claim        → type-led. Large headline, minimal else.
  Exceptional photography → image-led. Small headline over the image.
  A remarkable figure     → data-led. The figure dominates.
  Strong credentials      → proof-led. Trust element elevated.
  None of these           → type and space. Do not compensate with decoration.

Is the visitor potentially urgent?
  YES → contact action visible immediately; compress everything else.

Is there a genuine trust signal available?
  YES → include exactly one.
  NO  → omit rather than inventing one.
```

## Common Mistakes

- **The four-way tie.**
- **The whole pitch compressed into the hero.**
- **Multiple statistics.**
- **Large decorative badge rows.**
- **Generic headline.** "Quality service you can trust" answers nothing.
- **Supporting copy restating the headline.**
- **A hero that resolves completely**, suppressing scroll.
- **Animated primary actions.**

## Best Practices

- Choose the dominant element explicitly and demote everything else visibly.
- Write the headline to answer "is this for me," not to sound impressive.
- Include exactly one trust element, and make it verifiable.
- Let the hero be smaller than instinct suggests; the argument happens below it.

## Design Checklist

- [ ] One dominant element.
- [ ] No more than five component types.
- [ ] At most one statistic.
- [ ] Exactly one trust element, verifiable.
- [ ] The headline is specific, not merely short.
- [ ] Supporting copy adds rather than restates.
- [ ] The primary action is immediately usable.
- [ ] Continuation is visible.

---

# Chapter 7 — Service Presentation

## Principle

Services are the substance of a service business, and the default treatment —
a grid of icon cards — is the weakest available presentation of them. It reduces
distinct offerings to interchangeable tiles and communicates nothing about
scope, difficulty, or fit.

## Why It Matters

This is where visitors decide whether the business does what they need. A
presentation that lists service names without describing what happens leaves the
visitor unable to picture the transaction, and people do not commit to
transactions they cannot picture.

The icon card grid also actively erases the most useful information in the data:
which services matter most, which are related, and which the visitor is likely
looking for.

## The Alternatives

**Editorial.** Each service given real space: a heading, substantive
description, an image, and specifics. Fewer services, more depth. Correct when
services are complex or high-value, and when the visitor needs to understand
before choosing.

**Timeline or sequence.** Services presented as stages of a longer relationship —
inspection, treatment, monitoring, renewal. Correct when the offerings are
genuinely sequential, and powerful because it reframes a list as a relationship.

**Comparison.** A structured comparison of two or three options across shared
criteria. Correct when visitors are choosing between tiers and the differences
matter. Requires that the criteria be genuinely comparable across options.

**Interactive.** Filtering or selection by problem, property type, or situation.
Correct when the catalogue is large and the visitor's need is specific. The value
is that it turns a browsing problem into a matching problem.

**Split layouts.** Each service as an alternating pair — description and
demonstration. Correct for a small number of substantial services.

**Before and after.** Where outcomes are visible. The strongest presentation
available when it is available at all, because it is simultaneously explanation
and evidence.

**Illustrated.** Technical or isometric illustration showing what the service
does, particularly where the work is invisible. See 04.

**Story-driven.** Each service framed as a situation and its resolution.
Correct when visitors identify by problem rather than by service name — which is
most of the time in domestic service categories.

**Mixed emphasis.** The honest default. A large treatment for the primary
services, compact treatment for the rest. Corresponds to the data and produces
a composition with hierarchy.

## Content Rules

Regardless of presentation:

- **Name the service in visitor language.** People search for their problem, not
  for the industry term.
- **Describe what happens**, not what it is called. A service description that
  does not say what occurs is a label.
- **State scope.** What is included, what is not, how long it takes.
- **Indicate cost shape** even where exact pricing is impossible — a range, a
  starting point, a basis. Absence of any cost information is read as
  concealment.
- **Distinguish the services from each other.** If two descriptions are
  interchangeable, the visitor cannot choose.

## Operational Rules

1. **Never present unequal services as equal tiles.**
2. **Every service description says what happens.**
3. **Icons are labels, never explanation.** See 04.
4. **Lead services get different treatment**, not merely larger tiles.
5. **Order by visitor demand**, not by internal categorisation.
6. **Link every service to a fuller explanation** where one exists.
7. **Include cost information in some form.**

## Decision Framework

```
Choosing a service presentation:

How many services?
  1–3   → editorial or split. Give each real space.
  4–8   → mixed emphasis. Lead items large, others compact.
  9+    → interactive filtering, or grouped with mixed emphasis.

Are they sequential stages?
  YES → timeline.

Are visitors choosing between tiers?
  YES → comparison.

Are outcomes visible?
  YES → before and after.

Is the work invisible?
  YES → illustrated, technical or isometric.

Do visitors identify by problem rather than service name?
  YES → story-driven framing.

Are all services genuinely equal?
  YES → a uniform grid is honest. This is rare.
```

## Common Mistakes

- **Icon card grids** as the default.
- **Service names without descriptions.**
- **Interchangeable descriptions.**
- **Industry terminology** the visitor does not use.
- **Equal treatment for unequal services.**
- **No cost information at all.**
- **Ordering by internal structure.**
- **Icons carrying the explanation.**

## Best Practices

- Write what happens during each service before choosing any presentation; the
  content will suggest the form.
- Identify the two or three services that matter most and give them genuinely
  different treatment.
- Where the work is invisible, invest in illustration rather than photography.
- Include a scope statement — what is and is not included — for each service.

## Design Checklist

- [ ] Presentation was chosen from content shape, not convention.
- [ ] Every description states what happens.
- [ ] Descriptions are distinguishable from each other.
- [ ] Lead services receive different treatment.
- [ ] Names use visitor language.
- [ ] Scope and cost shape are stated.
- [ ] No icon carries explanatory weight.

---

# Chapter 8 — Forms

## Principle

A form is a negotiation. Every field asks the visitor to give something before
receiving anything, and the exchange must feel proportionate at the moment it is
requested.

## Why It Matters

Forms are where intent converts to outcome, and where most of it is lost. The
losses are rarely motivational — they are mechanical: too many fields, unclear
requirements, errors that appear too late, no indication of what happens next.

Forms also carry disproportionate trust weight. A form that behaves precisely
suggests an organisation that behaves precisely.

## Form Types and Their Asks

**Contact.** The smallest ask. Name, contact method, message. Three fields is
usually sufficient. Every additional field reduces completion.

**Quote.** A moderate ask, justified because the visitor receives something
specific. Fields must be visibly connected to producing an accurate quote — a
field whose relevance is not obvious reads as data harvesting.

**Booking.** A larger ask, justified by a concrete outcome. Requires date, time,
and location handling. The critical decision is whether to confirm immediately or
to promise confirmation; immediate confirmation converts substantially better
and requires more behind it.

**Inspection or assessment.** The characteristic form of survey-based services.
Should be framed as low-commitment: property type, location, availability,
contact. Explicitly not a commitment to treatment.

**Lead generation.** The most abused. Justified only where the visitor receives
genuine value. A gate in front of thin content damages trust more than the lead
is worth.

## Structure

**Field count is the primary variable.** Every field costs completion. The
correct number is the minimum required to deliver what was promised — not the
maximum the business would find useful.

**Group by the visitor's mental model.** About you, about the property, about
timing. Grouping by database structure produces forms that feel bureaucratic.

**Progressive disclosure** — revealing fields in stages — reduces perceived
effort on long forms. Requirements: progress must be visible; steps must be
navigable backward; nothing already entered may be lost; step count must be
stated up front. A multi-step form with unknown length is worse than a long
single-page one.

**Optional fields should be marked**, not required ones — most fields should be
required, so marking the exception is less noise. Better still: remove the
optional fields.

**Field order matters.** Easy and unthreatening first. Contact details before
detailed questions establishes commitment early; asking for detailed
qualification before anything else reads as interrogation.

## Validation, Success, and Trust

**Validation** timing is the whole design problem — see 05. Validate on leaving a
field, never during typing. Errors must be specific, adjacent to the field, and
must not shift layout. State what is required, not merely that something is
wrong.

**Success** must confirm what happened and what follows: what was received, when
a response will come, and by what means. A success message saying only "thank
you" wastes the highest-attention moment in the entire interaction.

**Trust indicators** belong adjacent to the form, not in a distant section: what
happens to the data, whether contact will be sales-oriented, response time, and
any relevant guarantee. A single line stating "we will call within one working
hour; we do not pass your details to anyone" outperforms most changes to the form
itself.

## Operational Rules

1. **Minimum viable fields.** Justify each one against what the visitor
   receives.
2. **Group by visitor mental model.**
3. **Multi-step forms state their length.**
4. **Validate on exit, never during typing.**
5. **Errors are specific and adjacent, and never shift layout.**
6. **Success states what happens next, specifically.**
7. **Trust copy sits adjacent to the form.**
8. **Never lose entered data**, at any point, for any reason.

## Decision Framework

```
Designing a form:

What does the visitor receive?
  → This determines how much may be asked. No return, minimal ask.

For each field: would omitting it prevent delivery?
  NO → remove it.

How many fields remain?
  ≤ 5   → single page.
  6–10  → single page, grouped.
  11+   → progressive disclosure, with stated length.

Is the visitor potentially urgent?
  YES → offer a direct contact alternative beside the form.

Is the ask large for this stage?
  YES → reduce it, or move the form later in the page.
```

## Common Mistakes

- **Fields for internal convenience.**
- **Validation during typing.**
- **Errors that shift layout.**
- **Generic success messages.**
- **Unknown-length multi-step forms.**
- **No direct alternative** for urgent visitors.
- **Trust copy far from the form.**
- **Data loss on error or navigation.**
- **Required-field marking on every field.**

## Best Practices

- Remove fields until the form breaks, then add back only what is essential.
- Put a phone number beside every form; some visitors will never fill one in.
- Write the success message first — it clarifies what the form must capture.
- State response time explicitly. It reduces abandonment more than any visual
  change.

## Design Checklist

- [ ] Every field is essential to delivery.
- [ ] Fields grouped by visitor mental model.
- [ ] Multi-step forms state their length and allow return.
- [ ] Validation fires on exit only.
- [ ] Errors are specific, adjacent, and non-shifting.
- [ ] Success states what happens next and when.
- [ ] Trust copy is adjacent to the form.
- [ ] A direct contact alternative exists.

---

# Chapter 9 — Testimonials

## Principle

Testimony is evidence, and evidence must be **specific and attributed** to
function. Generic praise from an unidentified source carries no information and
occupies space that could carry some.

## Why It Matters

Testimonials are the most under-designed high-value content on most sites. The
default — a slider of three short quotes with initials — is nearly worthless: it
is unattributed, non-specific, hides most of its content behind interaction, and
is recognised by visitors as curated.

## Formats

**Quote layouts.** The base form. Value comes entirely from content: a named
person, their situation, their doubt, and the outcome. A long specific quote
outperforms three short vague ones by a wide margin.

**Video.** The highest-credibility format available, because it is the hardest
to fabricate. Requires: a still frame that communicates without playing, a
transcript or summary in text, and no autoplay. Most value is lost when video is
the only carrier of the content.

**Case studies.** The strongest written format. Situation, complication, action,
result. Correct where the purchase is considered and the visitor wants evidence
resembling their own case.

**Review highlights.** Aggregated third-party ratings. Value comes from the
source's independence, so the source must be named and the volume stated. A
rating without a count is not information.

**Success stories.** Narrative form, longer, with detail. Correct where the
transformation is the product.

**Metrics.** Outcomes as figures. Strongest when attached to a named case rather
than aggregated across an unnamed population.

**Customer journey.** The full arc from problem to resolution, in the customer's
words. Rare and effective, because it simultaneously demonstrates the process and
proves it works.

## Composition Rules

**Distribute rather than cluster.** Testimony placed adjacent to the claim it
supports is substantially more effective than the same testimony in a distant
block. A quote about punctuality beside the process section proves the process
section.

**Each testimonial does a different job.** Three saying "professional and
reliable" is one testimonial repeated. Assign a job before selecting: this one
proves competence, this one proves the process, this one proves the failure case
was handled.

**Attribution is mandatory** and should be as specific as permission allows:
name, location, service, date. Each element of specificity adds credibility.

**Do not curate to uniformity.** Uniformly perfect testimony reads as selected,
because it is. Range is more credible than perfection.

**Avoid sliders for primary content.** Anything behind an interaction is seen by
a minority. If the testimony matters, show it.

## Operational Rules

1. **Every testimonial is attributed.**
2. **Every testimonial does a distinct job.**
3. **Specific content over positive content.** A quote describing a situation
   beats one describing a feeling.
4. **Distribute beside the claims they support.**
5. **Never place testimony before the visitor understands the service.**
6. **Video requires a text equivalent.**
7. **Ratings require counts and named sources.**

## Decision Framework

```
Choosing a testimonial format:

Is the purchase considered and high-value?
  YES → case studies. Situation, complication, action, result.

Is the outcome visible?
  YES → pair testimony with before-and-after evidence.

Is credibility the primary barrier?
  YES → video, or named case detail. Maximum fabrication cost.

Are there many reviews on independent platforms?
  YES → aggregate with source and count, plus two or three full quotes.

Is the process the differentiator?
  YES → testimony about the experience of the process, beside the process
        section.
```

## Common Mistakes

- **Unattributed quotes.**
- **Generic praise.**
- **Sliders hiding content.**
- **Clustered in one block**, far from the claims.
- **Placed before understanding.**
- **Uniformly perfect.**
- **Ratings without counts.**
- **Video with no text equivalent.**

## Best Practices

- Assign each testimonial a job before selecting it.
- Choose quotes that mention a doubt and its resolution; they are the most
  persuasive form of testimony.
- Place at least one testimonial adjacent to the process and one adjacent to the
  guarantee.
- Show full quotes rather than truncating to fit a uniform card.

## Design Checklist

- [ ] All testimony is attributed as specifically as permitted.
- [ ] Each does a distinct job.
- [ ] Content is situational, not merely positive.
- [ ] Testimony is distributed beside relevant claims.
- [ ] None appears before the service is understood.
- [ ] No primary testimony is hidden behind interaction.
- [ ] Ratings carry sources and counts.

---

# Chapter 10 — Statistics

## Principle

A number is evidence only when it is **framed**. An unframed figure is
decoration that resembles evidence, which is worse than no figure at all,
because it teaches the visitor that this page presents decoration as proof.

## Why It Matters

Statistics carry more persuasive weight per word than any other content type,
and they are routinely wasted on decorative counter strips: four round numbers
in a row, disconnected from any argument, meaning nothing.

## Framing

Every figure needs four things:

1. **The number**, precise rather than round. Odd numbers read as measured;
   round numbers read as estimated or invented.
2. **The unit**, unambiguous.
3. **The frame** — over what period, compared to what, measured how. This is what
   converts a figure into information.
4. **The relevance** — why the visitor should care. A figure that does not
   connect to a visitor concern is trivia.

"Over 1,000 satisfied customers" has a number and a unit and fails the other two.
"1,847 properties treated across the region since 2011, with a 3% callback rate"
has all four.

## Formats

**Counters.** A figure revealed or counted on entry. Effective precisely because
it is rare — animate one figure on a page, not four. See 05.

**Comparison.** Two figures set against each other: before and after, us and
industry average, treated and untreated. The most persuasive statistical form,
because comparison supplies the frame automatically.

**Progress.** A figure shown against a target or a whole. Communicates
completeness and scale.

**Achievements.** Cumulative totals — years, projects, certifications. Weakest
form; establishes longevity but proves nothing about quality.

**Highlights.** A single figure given substantial space and treatment. Correct
when one number genuinely carries the argument. Far stronger than four figures
sharing a row.

## Hierarchy and Placement

**One dominant figure.** A row of four equal statistics has no hierarchy and
therefore no message. If one matters most, it should be visibly larger and the
others compact.

**Place figures where they answer questions.** A statistic in a decorative band
between sections is disconnected. The same statistic beside the claim it supports
is evidence.

**Do not repeat a figure.** Once used, it is spent.

## Operational Rules

1. **Every figure is framed.**
2. **Precise, not round.**
3. **One dominant figure per group.**
4. **Statistics sit beside the claims they support.**
5. **Never invent or estimate a figure.** A fabricated statistic is the most
   damaging content type available if detected.
6. **Animate at most one figure per page.**
7. **Cite the source where one exists.**

## Decision Framework

```
Presenting a figure:

Can it be framed — period, comparison, method?
  NO → do not present it. It is decoration.

Is one figure clearly the strongest?
  YES → highlight treatment. Give it a section or a dominant position.
  NO  → are they genuinely equivalent?
          NO  → mixed hierarchy.
          YES → a uniform group is acceptable, but ask whether all are needed.

Does a comparison exist?
  YES → use it. Comparison supplies its own frame.

Does the figure answer a visitor question?
  NO → it is trivia. Remove it.
```

## Common Mistakes

- **Round numbers.**
- **Unframed figures.**
- **Decorative counter strips.**
- **Four equal statistics.**
- **Figures disconnected from claims.**
- **Every figure animated.**
- **Irrelevant achievements** — internal milestones presented as visitor value.
- **Repeated figures.**

## Best Practices

- Write the frame before the figure; if you cannot, the figure is not usable.
- Prefer one well-framed statistic to four decorative ones.
- Use comparison wherever the data supports it.
- Place figures adjacent to arguments, not in dedicated bands.

## Design Checklist

- [ ] Every figure has period, comparison, or method stated.
- [ ] Figures are precise, not round.
- [ ] One dominant figure per group.
- [ ] Figures sit beside the claims they support.
- [ ] No figure is repeated.
- [ ] At most one animated figure.
- [ ] Every figure answers a visitor question.

---

# Chapter 11 — Process Components

## Principle

A process component converts an abstract capability into an **imaginable
sequence**. It is the strongest available trust instrument for service
businesses and the one most often rendered generically.

## Why It Matters

Visitors commit to things they can picture. A process component that says
"consult, execute, deliver" describes every business and therefore describes
none — it occupies the space where the most persuasive content on the page could
have been.

The specificity of a process is self-authenticating. Real processes have odd
details, exact durations, and named artifacts. Invented ones do not.

## Formats

**Timeline.** Steps along a track, vertical or horizontal. The default and
correct for most sequences. See 02 for spatial handling.

**Steps.** Numbered items without a connecting track. Simpler, appropriate when
the sequence is short and the connection is obvious.

**Journey.** The sequence from the visitor's perspective rather than the
business's — what *they* experience, not what the company does. Substantially
more persuasive and rarely used.

**Workflow.** Branching where the process genuinely branches. Correct when
different situations produce different paths, and honest in a way linear
presentation is not.

**Inspection process.** The characteristic form for survey-based services: what
is examined, in what order, with what, producing what. Detail here is the
expertise demonstration.

**Service flow.** The full relationship over time, including what happens after
the initial service. Answers the recurrence question implicitly.

**Transformation.** The process framed by its outcome at each stage rather than
its activity — what has changed after each step.

## Content Rules

- **Name what happens**, not what it is called.
- **State duration** per step where known. Time is the visitor's primary
  unknown.
- **Name the artifact.** What the visitor receives or sees at each stage — a
  report, a plan, a certificate, a photograph.
- **Identify who does it.** A named role, or better, a named person.
- **State what the visitor must do**, if anything. Preparation requirements are
  a common unstated anxiety.
- **Three to six steps.** Fewer is uninformative; more becomes a manual.
- **The final step resolves.** A sequence that stops rather than concludes is
  unsatisfying; the last step should be an outcome, not an activity.

## Operational Rules

1. **Every step says what actually happens.**
2. **Durations stated where known.**
3. **Artifacts named.**
4. **Three to six steps.**
5. **The last step is an outcome.**
6. **Sequence must be visually unambiguous** — numbering is the strongest
   device.
7. **Never present non-sequential content as a process.**

## Decision Framework

```
Choosing a process format:

Is the sequence linear?
  NO  → workflow with visible branches.
  YES → continue.

Does the process differ by situation?
  YES → show the variants rather than averaging them.

Is the visitor's experience different from the company's activity?
  YES → journey format. Show their side.

Is assessment the core of the service?
  YES → inspection process, with method detail.

Does the relationship continue after delivery?
  YES → service flow, extending past the initial work.

Is the outcome the point at each stage?
  YES → transformation framing.
```

## Common Mistakes

- **Generic three-step processes.**
- **Company activity instead of visitor experience.**
- **No durations.**
- **No artifacts named.**
- **Too many steps.**
- **Non-sequential content presented as sequential.**
- **A sequence with no resolution.**
- **Connector devices more prominent than the content.**

## Best Practices

- Write the process from the visitor's chair: what they see, hear, receive, and
  must do.
- Include one odd, specific detail per step; specificity is what makes it read
  as real.
- State durations even when approximate.
- Make the final step the outcome the visitor wanted.

## Design Checklist

- [ ] Each step says what actually happens.
- [ ] Durations are stated where known.
- [ ] Artifacts are named.
- [ ] Three to six steps.
- [ ] The final step is an outcome.
- [ ] The process could not describe a competitor.
- [ ] Sequence is visually unambiguous.

---

# Chapter 12 — FAQ

## Principle

An FAQ is **structured objection handling**. Its questions should be the ones
that stand between the visitor and action — including the ones the business would
prefer not to answer.

## Why It Matters

FAQs are usually a dumping ground: content that did not fit elsewhere, phrased
as questions nobody asked. This wastes the component's real value, which is that
question-and-answer format lowers resistance. A claim in an answer reads as
responsive; the same claim in a paragraph reads as promotional.

## Structure

**Order by decision impact**, not by topic. The question most likely to block
action goes first.

**Group only when there are many.** Under about eight questions, grouping adds
navigation cost without benefit. Above that, group by the visitor's concern —
cost, safety, timing, process — not by department.

**Progressive disclosure** is appropriate here, and it is one of the few places
where hiding content is correct: the visitor scans questions and opens only what
concerns them. Requirements: questions must be fully legible closed; opening must
not shift the questions below unpredictably; more than one may be open at once.

**Answer length matters.** Two to four sentences. An answer that runs long
belongs in the body of the page; an answer of one line suggests the question was
invented.

## Content Rules

- **Real questions in real language.** Taken from what customers actually ask,
  phrased as they phrase it.
- **Include the uncomfortable ones.** Price, exclusions, failure cases,
  comparisons with alternatives, why someone might not need the service. These
  are the highest-value entries and they are almost always absent.
- **Answer directly first**, elaborate second. An answer that qualifies for three
  sentences before answering reads as evasion.
- **Never use it to restate marketing claims** as questions. "Why choose us?" is
  not a question anyone asked.

## Trust and Action Integration

The FAQ sits late on the page, immediately before the final action — it is the
last obstacle-clearing. Two consequences:

**Trust reinforcement belongs here.** The answers about guarantees, safety, and
what happens if something goes wrong are trust instruments, positioned at the
moment they matter.

**The action follows immediately.** A visitor who has just had their last
objection answered is at peak readiness. An FAQ followed by unrelated content
wastes that. A single action placed directly after — not inside the accordion,
not competing — converts.

## Operational Rules

1. **Order by decision impact.**
2. **Include at least two questions the business would rather avoid.**
3. **Answer directly in the first sentence.**
4. **Two to four sentences per answer.**
5. **Questions fully legible when closed.**
6. **Opening must not displace content unpredictably.**
7. **The primary action follows immediately.**
8. **Never invent questions to restate claims.**

## Decision Framework

```
Building an FAQ:

What actually blocks the decision?
  → These are the questions. Order by blocking severity.

Is a question uncomfortable to answer?
  YES → include it. These carry the most credibility.

How many questions?
  ≤ 8  → single ungrouped list.
  9+   → group by visitor concern.

Is an answer running long?
  YES → the content belongs in the page body; summarise here and link.

What follows the FAQ?
  → The primary action. Nothing else.
```

## Common Mistakes

- **Marketing claims as questions.**
- **Content dumped here** because it did not fit elsewhere.
- **Uncomfortable questions omitted.**
- **Ordered by topic** rather than by decision impact.
- **Answers that evade before answering.**
- **Layout shift on expansion.**
- **No action following.**
- **Grouping applied to short lists.**

## Best Practices

- Source questions from actual enquiries, sales calls, and support records.
- Deliberately include price, exclusions, and the failure case.
- Answer in the first sentence, then elaborate.
- Place a single clear action directly after the last question.

## Design Checklist

- [ ] Questions come from real enquiries.
- [ ] Ordered by decision impact.
- [ ] At least two uncomfortable questions included.
- [ ] Answers lead with the answer.
- [ ] Questions legible when closed.
- [ ] No unpredictable layout shift.
- [ ] The primary action follows immediately.

---

# Chapter 13 — CTA Components

## Principle

A call to action is the conclusion of an argument, not a component placed at
intervals. Its effectiveness is determined mostly by what precedes it and by how
large an ask it makes relative to the visitor's readiness.

## Why It Matters

The most common CTA failures are structural rather than visual: an ask too large
for the stage, an ask disconnected from evidence, or the same ask repeated
identically until it reads as pressure. No amount of button design corrects
these.

## The Components

**Primary CTA.** The main ask. Appears after the strongest evidence and again at
the end. Visually dominant in its view. See Chapter 3.

**Secondary CTA.** The alternative for visitors not ready. A smaller commitment —
a question, a callback, a download, a coverage check. Its purpose is to capture
intent that the primary ask would lose.

**Urgency.** Only where real: seasonal windows, scheduling capacity, progressive
worsening of a problem, expiring conditions. State it as information with a
timeframe. Manufactured urgency is detected reliably and destroys accumulated
trust — and it is particularly damaging in categories already suspected of
pressure selling.

**Trust elements.** Adjacent to the ask: guarantee, licence, response time,
no-obligation statement. These do more for conversion than the button itself.

**Reassurance.** What happens next, how long it takes, what it does not commit
the visitor to. One line. Its absence is the most common gap in CTA design.

## Placement and Repetition

**Placement:** immediately after the evidence that justifies the ask. This is the
governing rule. A CTA at the bottom of a page whose strongest evidence appeared
in the middle has asked in the wrong place.

**Repetition:** two to four instances on a long page, at different commitment
levels, each phrased for the visitor's state at that point. Never identical
copies. See 03 for the escalation ladder.

**Decision timing:** the strongest position is directly after the moment of peak
belief, which is usually after evidence or after the final objection is cleared —
not at the end of the page by default.

**One ask per view.** Two competing actions split intent. A secondary is
permitted only when it is clearly subordinate and serves a different readiness
state.

## Operational Rules

1. **Every CTA follows its justifying evidence.**
2. **One primary ask per view.**
3. **No two CTA instances are phrased identically.**
4. **Every CTA states what happens next.**
5. **Trust and reassurance sit adjacent, not in a distant section.**
6. **Urgency only where real, stated as information.**
7. **The ask size matches the visitor's stage.**
8. **A low-commitment alternative exists** for visitors who are not ready.

## Decision Framework

```
Placing a CTA:

Has the visitor just received strong evidence?
  YES → primary ask belongs here.

Has an objection just been cleared?
  YES → primary ask belongs here.

Is this the top of the page?
  → Only a micro-commitment, or contact for urgent visitors.

Is there genuine urgency?
  YES → state the timeframe and the reason. Once.
  NO  → do not manufacture it.

Is the visitor likely undecided at this point?
  YES → offer the secondary, lower-commitment path alongside.
```

## Common Mistakes

- **The single bottom-of-page CTA.**
- **Identical repeated CTAs.**
- **Manufactured urgency.**
- **Ask too large for the stage.**
- **No statement of what happens next.**
- **Trust elements in a distant section.**
- **Two competing primary actions.**
- **CTA disconnected from evidence.**

## Best Practices

- Identify the page's peak-belief moment and place the primary ask there.
- Write each instance separately, phrased for that point in the argument.
- Attach a one-line reassurance to every significant ask.
- Provide a low-commitment path for the undecided rather than repeating the
  large ask.

## Design Checklist

- [ ] Every CTA follows its justifying evidence.
- [ ] One primary ask per view.
- [ ] No two instances are identical.
- [ ] Every ask states what happens next.
- [ ] Trust and reassurance are adjacent.
- [ ] Urgency is real or absent.
- [ ] A low-commitment alternative exists.

---

# Chapter 14 — Supporting Components

## Principle

Small components carry disproportionate credibility weight and disproportionate
risk. Each one either supplies verifiable information or adds noise; there is
very little middle ground.

## The Components

**Badges.** Small labels marking status or category. Must carry information —
"licensed," "24-hour response." Decorative badges that say "quality" are noise.
Limit to one per element.

**Tags.** Classification markers, used for filtering or grouping. Must be
consistent in vocabulary and must be functional; decorative tags that do nothing
train visitors to ignore all tags.

**Alerts.** Status messages. Three kinds only: informational, warning, error.
Each must state what happened and what to do. Alerts that cannot be dismissed
must be genuinely persistent in relevance.

**Trust badges.** Certifications, accreditations, memberships. Value comes from
recognisability and verifiability. Most industry marks are unrecognised by
consumers, so a small line of text naming the credential frequently outperforms
the logo. Rows of unexplained logos are decoration.

**Guarantees.** The highest-value supporting component. Must state terms —
duration, conditions, what triggers it, what the visitor receives. A guarantee
without terms is read as marketing, correctly.

**Logos.** Client or partner marks. Only valuable when the names are recognised
by this audience. Unrecognised logos communicate nothing and occupy prominent
space.

**Awards.** Only where the awarding body is known and the year is stated. An
undated award reads as old.

**Availability indicators.** Current capacity, next available slot, response
time. Genuinely useful in service categories and under-used. Must be accurate; a
stale indicator is worse than none.

**Contact chips.** Compact, persistent contact affordances — phone, message,
location. In urgent categories these are among the highest-value components on
the page and belong outside menus.

**Floating actions.** Persistent overlaid controls. High cost: they occupy
attention permanently and obscure content. Justified only for a single action of
continuous relevance. Never more than one.

**Status indicators.** Progress, state, or system condition. Must be
self-explanatory without a legend and must distinguish states by more than
colour.

## Operational Rules

1. **Every supporting component carries information or is removed.**
2. **Credentials are named in text**, not left as unrecognised marks.
3. **Guarantees state terms.**
4. **Awards carry dates.**
5. **Availability indicators are accurate or absent.**
6. **One floating action maximum**, or none.
7. **Status is never conveyed by colour alone.**
8. **Consistent treatment per component type** across the project.

## Decision Framework

```
Should this supporting component exist?

Does it carry verifiable information?
  NO → remove it.

Will the audience recognise it?
  NO → replace the mark with named text.

Does it state terms, dates, or specifics?
  NO → add them, or remove the component.

Does it occupy persistent attention?
  YES → is it relevant at every scroll position?
          NO → remove it.
```

## Common Mistakes

- **Badge walls.** Rows of unexplained logos.
- **Decorative badges** with no information.
- **Guarantees without terms.**
- **Undated awards.**
- **Unrecognised client logos.**
- **Multiple floating actions.**
- **Colour-only status.**
- **Stale availability indicators.**
- **Non-functional tags.**

## Best Practices

- Replace credential logos with a single line of specific text naming the
  credential and its number where one exists.
- State guarantee terms in full adjacent to the ask.
- Use availability and response-time indicators; they are cheap and effective.
- Keep contact chips visible in urgent categories.

## Design Checklist

- [ ] Every supporting component carries information.
- [ ] Credentials are named, not merely marked.
- [ ] Guarantees state terms.
- [ ] Awards carry dates and known bodies.
- [ ] At most one floating action.
- [ ] Status uses more than colour.
- [ ] Treatment is consistent per type.

---

# Chapter 15 — Component Consistency

## Principle

Every component must derive from the same primitives established in document 04.
Consistency is produced by derivation, not by remembering to match.

## Why It Matters

Component-level inconsistency is the most visible form of assembled work: three
corner radii, four spacing values, two shadow depths, buttons that differ between
sections. None is individually noticeable; together they produce the specific
sloppiness of a system nobody governed.

## The Consistency Dimensions

**Spacing.** One ratio-based scale. Internal component spacing derived from it,
consistently. The most common failure is components with individually reasonable
internal spacing that does not match each other.

**Scale.** One type scale. Component text sizes drawn from it, never
one-off values chosen to fit a particular block.

**Corner treatment.** One value. Applied to every bounded element — cards,
buttons, inputs, images, panels.

**Borders.** One weight, one colour treatment. Where a second is needed, it must
be systematic — for example, one hairline and one emphatic, each with a defined
role.

**Shadows.** One or two depths, consistent direction and softness, or none.
Mixing shadow depths arbitrarily is a common and visible failure.

**Typography.** Consistent role assignment: labels always the same treatment,
titles always the same, metadata always the same, across every component.

**Icons.** One family, one weight, one size relationship to adjacent text. See
04.

**Motion.** One duration set, one easing set, one interaction pattern per element
class. See 05.

**States.** Every interactive component defines rest, hover, focus, active,
disabled, loading, error, and empty. Missing states are where systems fail in
production.

**Visual language.** Every component expresses the same personality. A playful
component in a protective system is a defect regardless of its individual
quality.

## The Empty and Extreme States

A component is not designed until it has been designed for:

- **Empty.** No content. Must be intentional, not a collapsed shell.
- **One item.** Layouts designed for three frequently break at one.
- **Many items.** Twenty where three were assumed.
- **Long content.** A title of fifteen words instead of three.
- **Short content.** A description of four words in a space designed for forty.
- **Missing optional content.** No image, no price, no description.

These are where template-generated components fail most visibly, because they
are designed against idealised content.

## Operational Rules

1. **All values derive from the declared scales.**
2. **One corner treatment, one border weight, one shadow set.**
3. **Typography roles are consistent across components.**
4. **Every interactive component defines all eight states.**
5. **Every component is designed for empty, one, many, long, and short.**
6. **No one-off values.** A value used once is a system leak.
7. **One treatment per component type** across the entire project.

## Decision Framework

```
Adding or modifying a component:

Does every value come from a declared scale?
  NO → replace with the nearest scale value.

Does an existing component already do this?
  YES → use it or add a variant.

Are all states defined?
  NO → define them before proceeding.

Has it been checked at empty, one, many, long, and short?
  NO → check. This is where most components break.

Does it express the same personality as the rest?
  NO → correct it.
```

## Common Mistakes

- **Near-miss values.** Multiple similar radii, spacings, or weights.
- **One-off type sizes.**
- **Mixed shadow depths.**
- **Undefined states**, particularly empty and loading.
- **Components designed only for ideal content.**
- **Inconsistent typography roles.**
- **Parallel components** doing the same job differently.

## Best Practices

- Build one component fully — every state, every content extreme — and derive
  the rest from its decisions.
- Audit by listing every distinct value in use; collapse near-duplicates.
- Test every component with deliberately awkward content before considering it
  finished.

## Design Checklist

- [ ] All values derive from declared scales.
- [ ] One corner treatment, border weight, and shadow set.
- [ ] Typography roles are consistent across components.
- [ ] All eight states defined for interactive components.
- [ ] Empty, one, many, long, and short all handled.
- [ ] No one-off values.
- [ ] Every component expresses the same personality.

---

# Chapter 16 — Pest Control Components

## Principle

Components in this category must express **method, coverage, and control**.
Every component is an opportunity to demonstrate systematic competence, and
every novelty component is an opportunity to undermine it.

## Why It Matters

The visitor is anxious, embarrassed, and suspicious of the category. Components
that read as playful, promotional, or improvised confirm the suspicion.
Components that read as professional documentation dissolve it.

## The Component Set

**Inspection booking.** The primary conversion component. Rules: it is the
*small* ask, and must be framed as such — no obligation to treat. Required
fields: property type, location, contact, availability preference. It must state
what the inspection involves, how long it takes, whether it costs anything, and
what the visitor receives afterward. A booking component that does not say what
happens is asking a stranger into a home without explanation.

**Emergency contact.** Persistent, visible without interaction, outside any
menu. Should state availability honestly — hours, response time, whether
out-of-hours exists. In this category a visible phone number frequently
outperforms every other component on the page.

**Coverage area.** Answers "do you come to me," which is a disqualifying question
— visitors who cannot resolve it leave. Should be specific: named areas,
not a vague radius. A list of named localities is more credible and more useful
than a map graphic.

**Service guarantee.** Terms stated in full: duration, what triggers it, what the
visitor receives, what is excluded. Placed adjacent to the recurrence discussion
and adjacent to the ask. Vague guarantees are read as marketing in a category
already suspected of it.

**Treatment process.** The expertise demonstration. Must include: what is
examined, what is applied, safety handling, duration, disruption, preparation
required, re-entry timing, and what the visitor receives as documentation. This
is where household practicalities — children, pets, food, asthma — are answered.
Their absence is the most common content gap in the category.

**Protection plans.** Ongoing arrangements. Requires clear comparison: what each
level includes, visit frequency, response commitments, cost basis. Correct
component: comparison, not cards. The visitor is choosing between tiers, which is
exactly what comparison structures are for.

**Before and after.** Difficult in this category because the outcome is
invisible. The honest substitutes are documentation-based: monitoring records
over time, inspection reports, treated-area plans, activity readings before and
after. Never fabricated visual pairs.

**Safety checklist.** A structured list of what the visitor and household need to
do and know. High-value, rarely present, and directly reduces the anxiety that
blocks booking.

**Trust indicators.** Licence number, insurance, certification, years operating,
technicians named. Text-first, verifiable, distributed rather than clustered.

**Certification blocks.** Named in text with numbers where they exist, not
presented as an unexplained logo row.

## What to Avoid

- **Playful or novelty components.** Mascots, animated pests, gamified elements,
  humour.
- **Pest imagery** in any component.
- **Urgency devices.** Countdown timers, scarcity indicators, pressure banners.
- **Icon card grids** for services or benefits.
- **Vague guarantees.**
- **Unexplained certification logos.**
- **Coverage maps without named areas.**
- **Booking components that hide what happens.**

## Operational Rules

1. **The primary ask is the inspection, never the treatment.**
2. **Contact is persistent and outside menus.**
3. **Coverage is stated as named areas.**
4. **Guarantee terms are always explicit.**
5. **Household safety questions are answered in the process component.**
6. **Protection plans use comparison structure.**
7. **All credentials are text-first and verifiable.**
8. **No component is playful.**

## Decision Framework

```
Evaluating a component for this category:

Does it reduce uncertainty?
  YES → high value. This is the category's core need.

Does it demonstrate method or documentation?
  YES → strong candidate.

Would it appear in a professional survey report?
  YES → it belongs.

Is it playful, novel, or promotional?
  YES → reject.

Does it depict the pest?
  YES → reject.

Does it ask for more than an inspection?
  YES → reduce the ask.
```

## Common Mistakes

- **Treatment as the primary ask.**
- **Contact buried in navigation.**
- **Generic three-step process.**
- **Safety questions unanswered.**
- **Protection plans as identical cards.**
- **Guarantee without terms.**
- **Logo rows instead of named credentials.**
- **Any playful component.**

## Best Practices

- Make the inspection booking the most refined component on the site.
- Answer children, pets, food, and re-entry timing explicitly in the process
  component.
- Name the technicians who will enter the property.
- Use documentation — reports, records, plans — as the substitute for invisible
  before-and-after evidence.

## Design Checklist

- [ ] Inspection is the primary ask, framed as no-obligation.
- [ ] Contact is persistent and visible.
- [ ] Coverage lists named areas.
- [ ] Guarantee terms are explicit and adjacent to the ask.
- [ ] Household safety questions are answered.
- [ ] Protection plans use comparison structure.
- [ ] Credentials are text-first with numbers.
- [ ] No pest imagery, no urgency devices, no playful components.

---

# Chapter 17 — Decision Framework

## Principle

Component selection follows from content shape and communication need. It is a
diagnostic act, never a preference.

## Master Tree — Choosing a Component

```
What is the content?

A SET OF EQUIVALENT ITEMS
  → uniform grid. Verify equivalence first; it is rare.

A SET WITH ONE OR MORE LEADS
  → mixed emphasis or large-first. Never a uniform grid.

A SEQUENCE
  → timeline or numbered steps.

A PAIR IN OPPOSITION
  → split or comparison.

TIERS BEING CHOSEN BETWEEN
  → comparison with shared criteria.

A SINGLE SUBSTANTIAL THING
  → feature highlight with real space. Not a card.

DISCURSIVE TEXT
  → editorial blocks. No containment.

EVIDENCE
  → attributed testimony, framed statistics, or documentation.

OBJECTIONS
  → FAQ, ordered by decision impact.

AN ACTION
  → CTA following its justifying evidence.
```

## Communication Need Tree

```
IF information is complex
  → timeline or process. Sequence makes complexity navigable.

IF comparison is needed
  → comparison component with shared criteria across options.

IF trust is low
  → proof components: attributed testimony, named credentials, documented
    results, explicit guarantees. Not more claims.

IF the action is urgent
  → prioritise CTA hierarchy: persistent contact, compressed argument,
    immediate availability of the ask.

IF the offering is invisible
  → illustrated or documentation-based components. Photography cannot show it.

IF the visitor is choosing between providers
  → differentiation components: what is specific, what is excluded, what the
    guarantee actually says.

IF the visitor does not understand the category
  → process and explanation components. Evidence cannot land yet.

IF the page feels flat
  → do not add components. The hierarchy is weak. Fix emphasis.
```

## Emphasis Tree

```
How much emphasis should this component receive?

Is it the narrative peak of the page?
  YES → the dominant component. Largest area, strongest treatment.

Is it evidence supporting the peak?
  YES → second tier. Substantial but subordinate.

Is it context or reassurance?
  YES → compact. Present, unobtrusive.

Is it navigation or metadata?
  YES → minimal.

Are two components at the same tier competing in one view?
  YES → demote one. Ties read as noise.
```

## Operational Rules

1. **Diagnose the content shape before selecting.**
2. **Address the actual barrier.** Proof does not fix a comprehension problem.
3. **Verify equivalence before any uniform treatment.**
4. **One dominant component per view.**
5. **When uncertain, choose the simpler component.**

## Design Checklist

- [ ] Content shape was named before component selection.
- [ ] Equivalence was verified before any uniform treatment.
- [ ] The component addresses the actual barrier.
- [ ] One dominant component per view.
- [ ] No component was chosen by convention.

---

# Chapter 18 — Common Mistakes

## Equal Cards

*Appearance:* a uniform grid of identical cards over items of differing
importance.
*Why it reduces quality:* it erases information present in the data and makes a
false claim of equivalence. It is also the most recognisable signature of
template generation, so it signals unconsidered work before any content is read.
*Fix:* mixed emphasis. Lead items treated differently, not merely larger.

## Too Many Buttons

*Appearance:* three or more actions in one view; multiple primaries.
*Why it reduces quality:* competing actions split intent, and split intent
frequently produces no action. It also indicates that the page has not decided
what it wants.
*Fix:* one primary per view; restructure anything with three or more actions.

## Weak CTA Hierarchy

*Appearance:* all actions styled similarly; the important one indistinguishable.
*Why it reduces quality:* the visitor must decide what the page wants, which is
work they will not do.
*Fix:* one unmistakable primary; everything else visibly subordinate.

## Random Icons

*Appearance:* mixed styles, weights, and metaphor levels.
*Why it reduces quality:* icons are small, repeated, and adjacent, so
inconsistency is maximally visible. It signals individual sourcing rather than
system design.
*Fix:* one family, one specification. See 04.

## Inconsistent Spacing

*Appearance:* similar components with different internal spacing; arbitrary
gaps.
*Why it reduces quality:* spacing is the primary grouping signal, so
inconsistency produces ambiguous grouping and a diffuse sense of carelessness.
*Fix:* one ratio-based scale; derive all internal spacing from it.

## Visual Clutter

*Appearance:* too many components, borders, and treatments in one view.
*Why it reduces quality:* every element must be perceived and dismissed, so
clutter taxes the visitor directly. It also destroys hierarchy — with everything
present, nothing is prominent.
*Fix:* subtract. Group by space rather than by boundary.

## Meaningless Statistics

*Appearance:* round numbers in a decorative band with no frame.
*Why it reduces quality:* it presents decoration in the form of evidence, which
teaches the visitor to discount the page's real evidence.
*Fix:* frame every figure or remove it.

## Generic Feature Cards

*Appearance:* an icon, a two-word title, and a sentence of abstraction, repeated
three times.
*Why it reduces quality:* it contains no information. It occupies the position
where the argument should be and delivers nothing, and it is interchangeable with
every competitor.
*Fix:* replace with specifics — what happens, what is included, what it costs,
what the visitor receives.

## Component Repetition

*Appearance:* the same component structure used for every section.
*Why it reduces quality:* the page has no rhythm, so it reads as endless
regardless of length; and repetition of form implies repetition of content, so
visitors stop attending.
*Fix:* vary component type by content shape; no two adjacent sections share a
structure.

## Undefined States

*Appearance:* components that break at empty, one item, many items, or long
content.
*Why it reduces quality:* these states occur constantly in production, so the
failure is visible to real users even when it was invisible in design.
*Fix:* design every component against its extremes before considering it
finished.

## Design Checklist

- [ ] No uniform grid over non-uniform content.
- [ ] One primary action per view.
- [ ] One icon family.
- [ ] One spacing scale.
- [ ] Every view survives subtraction.
- [ ] Every figure is framed.
- [ ] No generic feature cards.
- [ ] No two adjacent sections share a structure.
- [ ] All components handle empty, one, many, and long.

---

# Chapter 19 — Final Checklist

Execute before generating any component set. Ordered by leverage.

## Purpose

- [ ] Every component has a stated job in one sentence.
- [ ] No component was chosen from an inventory.
- [ ] Every component advances the argument.
- [ ] Containment reflects genuine unity.
- [ ] No two components perform the same job.

## Hierarchy

- [ ] One dominant component per view.
- [ ] One primary action per view.
- [ ] Interior emphasis agrees with page emphasis.
- [ ] Uniform treatment only over verified-equivalent content.
- [ ] Lead items receive different treatment, not merely more area.

## Relationships

- [ ] Component chains follow comprehension order.
- [ ] No element restates another.
- [ ] Visuals follow their explanations.
- [ ] Actions terminate chains rather than interrupting them.
- [ ] Internal spacing is tighter than external spacing.

## Content Integrity

- [ ] Every service description states what happens.
- [ ] Every process step names an activity, a duration, and an artifact.
- [ ] Every statistic is framed and precise.
- [ ] All testimony is attributed and situational.
- [ ] Every guarantee states terms.
- [ ] Every credential is named in text.

## Interaction

- [ ] All eight states defined for interactive components.
- [ ] Forms request the minimum viable fields.
- [ ] Validation fires on exit, errors are adjacent and non-shifting.
- [ ] Success states say what happens next and when.
- [ ] Every significant action states what follows.

## Consistency

- [ ] All values derive from declared scales.
- [ ] One corner treatment, border weight, and shadow set.
- [ ] One icon family, one motion specification.
- [ ] Typography roles consistent across components.
- [ ] One treatment per component type project-wide.
- [ ] No one-off values.

## Resilience

- [ ] Every component handles empty, one, many, long, and short.
- [ ] No component depends on ideal content.
- [ ] No layout shift during interaction.

## The Whole

- [ ] No two adjacent sections share a component structure.
- [ ] Every component reinforces trust rather than decorating.
- [ ] Nothing here would suit a competitor unchanged.
- [ ] The set reads as one system.
- [ ] This would be recognised as custom-designed, not template-assembled.

---

## Closing note

The difference between handcrafted and template-generated components is not
polish. Templates are often well-polished. The difference is whether the
components were shaped by the content they hold and by each other.

A component chosen because the content demanded it, weighted against its
neighbours, designed for its awkward states, and derived from the same
primitives as everything around it, will read as custom work — even when it is
visually conventional.

A component chosen from an inventory and filled will read as a template — even
when it is visually elaborate.

The decision is made before anything is drawn.
