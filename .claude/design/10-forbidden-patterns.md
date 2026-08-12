# 10 — Forbidden Patterns

## About this document

The previous nine documents told you what to do. This one tells you what you may
not do, and it takes precedence over all of them.

It is written as a review. Assume the work has been produced and is now being
looked at by someone whose job is to decide whether it ships. That person is not
interested in intentions, constraints, or how quickly it was made. They are
looking at the artefact and asking one question: **is this the work of someone
who made decisions, or the work of someone who filled in a shape?**

Most rejected work fails for a small number of recurring reasons. They are
catalogued here, with their causes, their detection methods, and their
replacements. Each chapter is a prohibition, not a preference.

**This document is a gate.** Run it before generating, and again after. Anything
it forbids is not shipped, regardless of how good the rest is — a single
template-shaped section undermines an otherwise considered page, because viewers
generalise downward from the worst element, not upward from the best.

---

# Chapter 1 — Philosophy

## Forbidden Pattern

**Additive design.** Responding to a weak result by adding: another section,
another effect, another gradient, another animation, another card.

## Why It Happens

Adding is generative and subtracting is not. Producing more is always available;
deciding what to remove requires judgement about what matters, which requires
having decided what the work is for.

Additive design is also emotionally easier. Removing something means admitting it
was not working. Adding something creates the sensation of progress without
requiring that admission.

For a system generating design, the bias is structural: output is measured in
what is produced, so producing more feels like doing more. It is not.

## Why It Is Harmful

Every element added costs the viewer attention and delivers information only if
it was necessary. Unnecessary elements are pure cost — they must be perceived,
categorised, and dismissed.

More importantly, addition does not fix the underlying problem. A section that
feels flat is flat because it has no hierarchy or no content; adding a gradient
behind it produces a flat section with a gradient. The original defect remains
and now has company.

Premium work is consistently identified by what it does *not* contain. Fewer
colours, fewer typefaces, fewer effects, fewer competing elements, fewer words.
This is not an aesthetic preference. It is what the absence of compensation looks
like.

## How To Detect It

- Count the distinct visual devices in use. If the list is long, the work has
  been compensating.
- Identify the last three things added. Ask what problem each was solving. If the
  answer is "it looked empty" or "it needed something," they were compensation.
- Remove any single element and check whether anything is lost. If nothing is
  lost repeatedly, the work is padded.
- Ask whether the strongest element on the page would be stronger with less
  around it. It usually would.

## Better Alternatives

- **Diagnose before acting.** A flat page is a hierarchy problem. An empty
  section is a content problem. A boring page is a structure problem. None of
  these is solved by decoration.
- **Subtract first.** When something is wrong, the first attempt should be
  removal, not addition. It succeeds more often than it fails.
- **Strengthen what exists** rather than adding beside it. One section done
  properly outperforms two done adequately.

## Prevention Rules

1. **Every element must survive a removal test.** If the work is unchanged
   without it, it does not ship.
2. **When something is not working, remove before adding.**
3. **Never add decoration to a section that feels weak.** Fix the content or the
   hierarchy.
4. **Cap the vocabulary.** A small declared set of devices, and nothing outside
   it.
5. **The final pass is a subtraction pass.** Something always goes.

## AI Self-Review Checklist

- [ ] I diagnosed the problem before changing anything.
- [ ] I attempted removal before addition.
- [ ] Every element survives the removal test.
- [ ] Nothing was added because a section looked empty.
- [ ] A subtraction pass was performed at the end.

---

# Chapter 2 — Generic Layouts

## Forbidden Pattern

The default layout cluster: **three or four equal cards in a row**, repeated
grids, uniform section rhythm, everything centred, identical spacing throughout,
and the general shape of a commercial template — hero, feature triplet, logo
strip, testimonial slider, closing action band.

Specifically forbidden:

- Three equal cards as the answer to any set of three things.
- Four equal cards as the answer to any set of four.
- The same grid used for services, benefits, features, and team.
- Perfect symmetry in every section.
- Identical vertical spacing between every section.
- The generic product-marketing page structure applied to a business that is not
  a product-marketing company.
- Any layout recognisable as belonging to a specific component library or
  marketplace theme.

## Why It Happens

These are the statistical centre of the training distribution. They are what
appears most often, so they are what is produced by default in the absence of a
decision.

They are also genuinely convenient. A uniform grid accepts any number of items
without further thought. A centred section requires no balance judgement.
Identical spacing requires no rhythm decision. Each default removes a decision,
and removing decisions is exactly how work becomes generic.

## Why It Is Harmful

**It makes false claims about the content.** A uniform grid asserts that its
items are equivalent. They usually are not, and the assertion destroys
information that was present in the data — which of the ten services matter,
which of the four benefits is the real one.

**It produces no rhythm.** Identical section structure and spacing means a page
with no shape. It reads as endless regardless of its actual length, because
nothing marks progress.

**It is instantly recognisable.** Viewers may not name it, but they register it
as unconsidered within seconds, and that judgement transfers to the business.

**It is interchangeable.** A page built this way would work for any competitor
with a find-and-replace. That is the definition of failing to design.

## How To Detect It

- **The swap test.** Replace the business name and images with a competitor's.
  If it still works, it is generic.
- **Count identical structures.** If three or more sections share a structure, it
  is a stack, not a page.
- **Check equivalence.** For every uniform grid, ask whether the items are
  genuinely equal in importance. If any is more important, the grid is wrong.
- **Measure section intervals.** If they are all the same, there is no pacing.
- **Count centred sections.** If most are centred, no balance decision was made.
- **The thumbnail test.** View the whole page small. If every section reads as
  the same grey band, there is no composition at page scale.

## Better Alternatives

- **Mixed emphasis** for any set where importance varies: a lead item with
  genuinely different treatment, supported by compact ones.
- **Content-shape-derived structure.** Sequences become timelines; pairs become
  splits; tiers become comparisons; accumulations become magazine layouts.
- **Varied section rhythm.** Alternate contained and full-width, dense and open,
  light and dark — mapped to real structural divisions.
- **Asymmetry with counterweight**, in place of default centring.
- **Editorial treatment** for discursive content, in place of boxes.

See 02 and 07 for the full alternatives.

## Prevention Rules

1. **Never place items in a uniform grid without verifying equivalence.**
2. **No two adjacent sections may share a structure.**
3. **Section intervals must vary**, corresponding to real transitions.
4. **Centre only genuinely singular content.**
5. **Derive structure from content shape**, never from convention.
6. **If the output resembles a known template, discard and restart.**

## AI Self-Review Checklist

- [ ] Every uniform grid holds verified-equivalent items.
- [ ] No two adjacent sections share a structure.
- [ ] Section spacing varies with meaning.
- [ ] Most sections are not centred.
- [ ] The page passes the swap test.
- [ ] The page has a describable shape at thumbnail scale.

---

# Chapter 3 — Weak Visual Hierarchy

## Forbidden Pattern

**Everything at the same weight.** Equal typographic emphasis, equal card sizes,
equal shadows, multiple competing actions, no single focal point in any view.

## Why It Happens

Assigning hierarchy requires deciding what matters most, and that decision is
frequently avoided — by the business, which considers everything important, and
by the designer, who accepts the brief without pressing on it.

It also happens through additive emphasis: each element is made prominent
individually, in isolation, without reference to the others. The result is
uniform prominence, which is no prominence at all.

## Why It Is Harmful

Hierarchy is the mechanism by which a viewer knows where to look and in what
order. Without it, the eye has nowhere to land and slides off the page. Viewers
report this as the page being "busy" or "boring" — opposite descriptions of the
same defect.

Multiple competing actions are worse than one: presented with two equally
weighted choices, a meaningful proportion of people take neither. A page with
four primary-styled buttons has stated that four things are equally the thing to
do, which is the same as stating nothing.

## How To Detect It

- **Squint.** Blur the composition until only masses remain. One thing should
  dominate. If nothing does, or several do, hierarchy has failed.
- **Greyscale.** Convert and check whether hierarchy survives. If it collapses,
  it was carried by hue and is fragile.
- **Count high-contrast elements per view.** More than three at the top level is
  a tie.
- **Count primary actions per view.** More than one is a defect.
- **Check emphasis distribution.** If most elements are bold, coloured, or
  shadowed, emphasis has been spent everywhere and is worth nothing.
- **Name the first thing seen.** If you cannot, the viewer cannot either.

## Better Alternatives

- **Assign levels, then treatments.** Three or four levels, with large gaps
  between them. Everything at the same level looks identical; different levels
  look obviously different.
- **Subtract to emphasise.** Reduce the prominence of the majority so the
  minority can have it. This is faster and better than amplifying.
- **Use the unused dimension.** Where size is over-used, reach for space,
  position, or isolation instead.
- **One primary action per view**, with the alternative visibly subordinate.

## Prevention Rules

1. **One dominant element per view.** Decide it explicitly.
2. **One primary action per view.**
3. **Three or four hierarchy levels**, with obvious gaps.
4. **Emphasis is a budget.** Two or three emphasised elements per view.
5. **Hierarchy must survive greyscale.**
6. **When emphasis is insufficient, reduce the surroundings first.**

## AI Self-Review Checklist

- [ ] I can name the first element seen in every view.
- [ ] One primary action per view.
- [ ] Hierarchy survives squinting and greyscale.
- [ ] No more than three high-contrast elements per view.
- [ ] Levels are few with obvious gaps between them.
- [ ] Emphasis was created by subtraction where possible.

---

# Chapter 4 — Storytelling Failures

## Forbidden Pattern

**Sections in arbitrary order.** Repeated messaging, disconnected blocks, no
emotional progression, trust arriving late, actions arriving early, and a page
that could be reordered without loss.

## Why It Happens

Sections are generated independently and assembled afterward. Each is locally
reasonable; nobody checked the sequence, because checking the sequence requires
holding the whole argument in mind rather than the current block.

Business-order thinking also contributes: organisations describe themselves
before describing the customer's problem, so pages open with who we are rather
than with what you need.

## Why It Is Harmful

**Order changes meaning.** A guarantee before the risk is felt is noise; the same
guarantee after the price is a risk reversal that can carry the decision.
Testimony before the reader understands the service cannot be evaluated.

**Unordered pages transfer work to the reader.** They must assemble the argument
themselves, and they will not — they are not invested enough yet to do it.

**No emotional progression means nothing moves.** A page that opens and closes in
the same register has taken the reader nowhere. Movement requires a starting
point different from the destination.

## How To Detect It

- **The reorder test.** Swap any two adjacent sections. If nothing breaks, at
  least one has no narrative dependency.
- **The deletion test.** Remove any section. If the argument is unaffected, it
  was redundant.
- **Read the headings alone.** They must form an escalating argument. If they
  form a table of contents, the page has no story.
- **Check dependency violations.** Benefits before the offering, testimony before
  understanding, results before process, guarantee before risk.
- **Locate the first trust signal.** If it is below the midpoint, sceptical
  readers have already gone.
- **Locate the first ask.** If it precedes any evidence, the exchange is
  inverted.
- **Track register.** Read each section asking "how do I feel now." Six identical
  answers means no arc.

## Better Alternatives

- **Order by the reader's question sequence**, not the business's structure.
- **Respect dependencies:** relevance → understanding → process → evidence →
  trust → risk reversal → objections → action.
- **Distribute trust** rather than clustering it late.
- **Size asks to stages**, escalating down the page.
- **Design an emotional arc** with named start and end states.

See 03 for the full method.

## Prevention Rules

1. **Every section has a written job describing what it changes.**
2. **No two adjacent sections may be swapped without loss.**
3. **A trust signal appears in the first view.**
4. **No ask precedes the evidence that justifies it.**
5. **No message appears twice except as claim-then-evidence.**
6. **Start and end emotional states are named and different.**

## AI Self-Review Checklist

- [ ] Every section has a stated job.
- [ ] The reorder test fails on every adjacent pair.
- [ ] Headings alone form an escalating argument.
- [ ] No dependency is violated.
- [ ] Trust begins in the first view.
- [ ] The page ends in a different state from where it began.

---

# Chapter 5 — Visual Language Failures

## Forbidden Pattern

**Mixed systems.** Icons from different families, illustration in multiple
styles, photography with inconsistent lighting and grading, decorative elements
with no shared construction, a different background treatment per section, and
identity that changes as the page descends.

## Why It Happens

Elements are sourced individually as each need arises. An icon is needed, so an
icon is found. An illustration is needed, so an illustration is found. Neither
was checked against the others, because there was no declared system to check
against.

Decorative sprawl has a second cause: it is the reflex response to a section that
feels thin. The sprawl is a symptom of weak content, not of excessive ambition.

## Why It Is Harmful

**Inconsistency destroys recognition.** Identity is transmitted by repetition of
a small vocabulary. A project using twelve devices has no repeated signal, so
nothing is recognisable and the work is forgotten as completely as if it had no
identity at all.

**It reads as carelessness.** Icons are small, repeated, and adjacent, which
makes inconsistency maximally visible. Viewers extrapolate: if nobody checked
the icons, what else was not checked.

**Stock photography is retroactively destructive.** Recognising one stock image
teaches the reader that this page contains things which are not real, and every
adjacent claim is discounted accordingly.

## How To Detect It

- **The isolation test.** Extract three elements from different parts of the work
  and view them without context. If they do not read as siblings, there is no
  system.
- **Collect every distinct device.** Icons, dividers, decorative forms,
  background treatments, image crops. A long list is a failed system.
- **Check icon consistency:** one style, one stroke weight, one corner
  treatment, one detail level, optically sized.
- **Check photographic consistency:** one lighting direction and quality, one
  perspective, one grade, one crop family.
- **Check shadow directions.** Any disagreement means no lighting model exists.
- **Count background treatments.** More than one system means no system.
- **Look for stock tells:** staged interactions, implausible settings, models
  rather than practitioners, lighting inconsistent with the rest.

## Better Alternatives

- **Derive from five primitives:** shape logic, corner treatment, line weight,
  surface treatment, density. Everything else follows.
- **One icon family**, used exclusively even where another would be marginally
  better locally.
- **One photographic brief**, applied to every image regardless of source, with a
  single grade.
- **Three to five motifs**, each appearing at least three times.
- **Real imagery, or no imagery.** An honest absence beats a dishonest presence.

See 04 for the full system.

## Prevention Rules

1. **Declare the vocabulary before designing.**
2. **One icon family, one illustration style, one photographic brief.**
3. **One light direction everywhere, including in image selection.**
4. **Any device used once is decoration.** Repeat it or remove it.
5. **No stock photography in trust-dependent contexts.**
6. **Consistency outranks local optimisation.**

## AI Self-Review Checklist

- [ ] A vocabulary was declared before designing.
- [ ] Any three elements in isolation read as siblings.
- [ ] One icon family, one illustration style.
- [ ] One lighting direction throughout, photography included.
- [ ] No stock imagery.
- [ ] Every decorative device appears at least three times.

---

# Chapter 6 — Motion Failures

## Forbidden Pattern

**Motion applied because motion is available.** Every section animating on
scroll, infinite ambient loops, decorative parallax, hover effects with no
communicative purpose, durations long enough to be felt as delay, and timing that
differs between similar interactions.

## Why It Happens

Motion is impressive to produce and appears to add quality on first viewing. It
is also the easiest way to make a static composition feel less static — which is
the wrong fix for the wrong problem.

Uniform scroll animation happens because it is trivially applicable to every
section without any decision about which sections deserve it.

## Why It Is Harmful

**Motion imposes its own pace.** It is the only element the user must wait for.
An animation takes its full duration regardless of how quickly the viewer
understands it, which makes the interface slower for experienced users than for
new ones.

**Uniform motion becomes latency.** After three identical reveals, viewers stop
perceiving them as meaningful and start perceiving them as delay, because
functionally that is what they have become.

**Continuous motion cannot be ignored.** Peripheral vision is specialised for
detecting movement. An infinite loop imposes permanent low-grade attentional
load, experienced as fatigue with no identifiable cause.

**Missing feedback is worse than missing decoration.** Pages that animate every
section while buttons have no press state have the priority exactly inverted.

## How To Detect It

- **Remove every animation.** If nothing is less clear, all of it was decoration.
- **Count animations per view.** More than one moving thing at rest is
  competition.
- **Check for infinite loops.** Any continuous ambient motion is a defect unless
  it carries information.
- **Check feedback timing.** Any interaction response beginning later than
  roughly 100ms feels broken.
- **Count distinct durations.** A continuous range rather than a small set means
  no specification exists.
- **Check reveal uniformity.** If every section enters the same way, motion is
  wallpaper.
- **Disable all motion.** Every piece of content must still be present and
  correct. If anything is invisible, the resting states are wrong.

## Better Alternatives

- **Three legitimate jobs only:** continuity, feedback, attention.
- **Spend the budget on interaction**, not on reveals. Feedback improves
  usability on every encounter; reveals cost attention on every encounter.
- **Two or three distinctive reveals per page**, chosen for narrative
  significance, treated differently from each other.
- **A declared specification:** three or four durations, two or three easing
  curves, one stagger interval, one direction logic.

See 05 for the full system.

## Prevention Rules

1. **Every animation names its job.** No job, no animation.
2. **No infinite ambient loops.**
3. **Feedback begins under 100ms.**
4. **Three or four durations, used exclusively.**
5. **Every resting state is the finished state.**
6. **Maximum three distinctive scroll reveals per page.**
7. **No entrance animation on primary actions.**

## AI Self-Review Checklist

- [ ] Every animation has a named job.
- [ ] Removing any animation would reduce clarity.
- [ ] No infinite loops.
- [ ] All content is present with motion disabled.
- [ ] One moving element per view at rest.
- [ ] Durations come from a small declared set.
- [ ] Feedback exists on every interactive element.

---

# Chapter 7 — Component Failures

## Forbidden Pattern

**Cards as the answer to everything.** Button overload, indistinct action
hierarchy, targets too small to hit reliably, decorative statistics, fabricated
or generic testimonials, badge walls, and the same component structure repeated
down the page.

## Why It Happens

Components are the most convenient unit to generate, so pages get assembled from
an inventory rather than derived from an argument. Cards in particular accept any
content without requiring a judgement about what that content actually is.

Fake and generic testimonials happen because the slot exists in the template and
must be filled, regardless of whether real testimony was available.

## Why It Is Harmful

**Uniform cards erase information.** The hierarchy present in the data is
flattened, and the reader loses the ability to tell what matters.

**Multiple actions split intent.** Two equally weighted choices frequently
produce neither.

**Fabricated testimony is the most damaging content available.** If detected —
and generic testimony is detected routinely — it retroactively discredits every
other claim on the page. There is no upside that compensates for this risk.

**Unframed statistics teach readers to discount evidence.** A decorative counter
strip presents decoration in the shape of proof, which trains the reader not to
trust the real proof elsewhere.

**Badge walls communicate nothing.** Most industry certification marks are
unrecognised by consumers. A row of them is a row of shapes.

## How To Detect It

- **Count card sets.** More than two on a page suggests card-first thinking.
- **For every grid, verify equivalence.** If any item matters more, the grid is
  wrong.
- **Count actions per view.** More than one primary is a defect; three or more
  total is usually a navigation problem in disguise.
- **Check every statistic for a frame** — period, comparison, or method. Round
  numbers are a red flag.
- **Check every testimonial for attribution and situation.** Unattributed or
  generic testimony must be removed, not restyled.
- **Check target sizes.** Anything requiring precision to hit is a defect.
- **Check component repetition.** If most sections use the same structure, the
  page has no rhythm.
- **Check extreme states:** empty, one item, many items, long content, missing
  optional content. Most template components break at all five.

## Better Alternatives

- **Mixed emphasis** wherever importance varies.
- **Editorial blocks, timelines, splits, comparisons, feature highlights** — see
  02, 06, 07.
- **Group by space** before reaching for boundaries. The borderless version is
  often better and always quieter.
- **Real testimony or none.** If none exists, design a structure that does not
  require it.
- **Framed statistics** placed beside the claims they support.
- **Named credentials in text** rather than unrecognised logos.

## Prevention Rules

1. **Verify equivalence before any uniform grid.**
2. **One primary action per view.**
3. **No fabricated or generic testimonials, ever.**
4. **Every statistic is framed and precise.**
5. **Every component handles empty, one, many, long, and short.**
6. **No two adjacent sections share a component structure.**
7. **Credentials are named in text.**

## AI Self-Review Checklist

- [ ] Every uniform grid holds equivalent items.
- [ ] One primary action per view.
- [ ] All testimony is real, attributed, and situational.
- [ ] Every statistic has a frame.
- [ ] No badge walls.
- [ ] Components handle all extreme states.
- [ ] Component structure varies between adjacent sections.

---

# Chapter 8 — Colour and Lighting Failures

## Forbidden Pattern

**Uncontrolled colour.** Multiple accents, high saturation across the palette,
wide-range gradients, decorative glow, heavy shadows on everything, reduced-
contrast body text, flat surfaces with no depth, and lighting cues that
contradict each other.

## Why It Happens

Colour is chosen for appearance rather than assigned to roles, so each new need
produces a new colour. Effects are added because they are easy and appear to
improve things on first inspection.

Low-contrast body text happens because it is currently fashionable and because it
looks refined in a design review conducted on a good display in a dim room. It
does not survive contact with real viewing conditions.

## Why It Is Harmful

**Multiple accents destroy the accent.** Its entire function is to be the
exception. Two exceptions is no exception.

**High saturation reads as cheap.** This is a direct perceptual association, not
a matter of taste; uncontrolled chroma is the visual signature of low-cost
production.

**Low-contrast body text is a legibility failure**, and unread text is content
that does not exist. It also excludes a large and growing group of viewers. This
is the most consequential item in this chapter because the failure is invisible
in review — the words are visibly present.

**Inconsistent lighting reads as synthetic.** The visual system is highly
sensitive to lighting consistency, and violations produce a sense of wrongness
viewers detect but cannot locate.

**Heavy shadow on everything destroys depth information.** Everything floating
means nothing floats.

## How To Detect It

- **Count distinct hues.** More than one or two plus neutrals plus semantics is
  too many.
- **Count accents.** More than one is a defect.
- **Count saturated elements per view.** More than three means the budget is
  overspent.
- **Convert to greyscale.** If hierarchy collapses, it was carried by hue.
- **Check body text separation** under bright conditions, not on a calibrated
  display in a dark room.
- **Check shadow directions.** Any disagreement means no lighting model.
- **Check shadow structure.** Single-component shadows produce the sticker
  effect; real shadows are paired.
- **Check neutral temperature.** Warm greys beside cool greys is a common and
  detectable defect.
- **Check gradients** for hue range and direction. Wide hue shifts and
  contradicted light direction are both defects.

## Better Alternatives

- **Neutrals plus one accent.** Almost never wrong.
- **Low chroma across the majority**, with a small saturated accent.
- **Wide value range**, so contrast comes from light and dark rather than from
  colour.
- **Atmospheric perspective** for depth — contrast reduction, desaturation,
  temperature shift — rather than shadow.
- **Two or three elevation levels**, paired and tinted.
- **Ambient gradients** in narrow value ranges, matching the light direction.

See 08 for the full method.

## Prevention Rules

1. **One accent, one meaning.**
2. **Low chroma across the majority.**
3. **Body text at full separation. No aesthetic reduction, ever.**
4. **One declared lighting model applied everywhere.**
5. **Two or three shadow elevations, paired and tinted, mostly absent at rest.**
6. **Gradients shift in value, not hue, in the light's direction.**
7. **All neutrals share one temperature.**
8. **Hierarchy must survive greyscale.**

## AI Self-Review Checklist

- [ ] One accent with one documented meaning.
- [ ] Body text is at full contrast.
- [ ] Hierarchy survives greyscale.
- [ ] One lighting direction throughout.
- [ ] Shadows are few, paired, tinted, and consistent.
- [ ] Gradients are narrow-range and value-based.
- [ ] Neutral temperature is unified.

---

# Chapter 9 — Copywriting Failures

## Forbidden Pattern

**Language with no content.** Buzzwords, generic claims, keyword-driven phrasing,
manufactured urgency, fear amplification, unsupported superlatives, long
paragraphs, category-label headlines, mechanism-named actions, and marketing
vocabulary in place of description.

## Why It Happens

Marketing language is abundant in training data and requires no knowledge of the
subject. "Comprehensive solutions tailored to your needs" can be written about
anything, which is precisely why it says nothing.

Generic copy is also the path of least resistance when the specific facts are
unavailable. Rather than noting the gap, the writing fills it with vocabulary.

## Why It Is Harmful

**Generic claims give no basis for choosing.** They also signal that the business
has not examined what it actually offers, which is usually true.

**Over-claiming damages adjacent true claims.** Readers discount unsupported
superlatives to zero and then apply the discount to everything nearby. This is
the real cost of exaggeration: it makes honest content less believable.

**Fear amplification converts prospects into opponents.** It is detected, and in
categories with a reputation for pressure selling it confirms the reputation.

**Long paragraphs are skipped**, which means the argument inside them is lost
while appearing to be present.

**Label headlines waste the most-read content on the page.** Most visitors read
only headings; a sequence of category names delivers nothing to them.

## How To Detect It

- **The competitor test.** Could a competitor publish this sentence unchanged? If
  yes, it is generic.
- **Delete every adjective.** If the meaning is unchanged, the adjectives were
  filler. If the sentence collapses, it had no facts.
- **Read the headings alone.** If they form a table of contents rather than an
  argument, they are labels.
- **Check for hedging** — "we aim to," "we strive for," "typically." Every
  instance weakens the claim below the level of saying nothing.
- **Check paragraph length.** More than four sentences is skipped.
- **Check every claim for adjacent evidence.**
- **Check CTA labels.** Anything naming a mechanism rather than an outcome is a
  defect.
- **Check for unfalsifiable vocabulary:** solutions, seamless, world-class,
  cutting-edge, holistic, innovative. All are removable without loss.

## Better Alternatives

- **Move every statement down the specificity ladder** — from abstract to
  quantified to evidenced.
- **Replace adjectives with numbers.**
- **Name outcomes in every action label.**
- **Volunteer one unflattering fact** — an exclusion, a limit, a price.
- **Answer the uncomfortable question early.**
- **Describe the after-state** concretely rather than naming a feeling.

See 09 for the full method.

## Prevention Rules

1. **No sentence a competitor could write unchanged.**
2. **No unsupported superlatives.**
3. **No hedged commitments.** Commit or omit.
4. **Paragraphs of two to four sentences.**
5. **Every headline makes a claim.**
6. **Every action names an outcome and states what happens next.**
7. **No manufactured urgency, no fear amplification.**
8. **Every claim has adjacent evidence.**

## AI Self-Review Checklist

- [ ] No sentence passes the competitor test unchanged.
- [ ] No buzzwords survive.
- [ ] No hedging anywhere.
- [ ] Headlines make claims, not labels.
- [ ] Every claim has adjacent evidence.
- [ ] Actions name outcomes.
- [ ] At least one unflattering fact is volunteered.

---

# Chapter 10 — Pest Control Failures

## Forbidden Pattern

Specific to this category, all absolutely prohibited:

- **Cartoon insects.** Any stylised, anthropomorphised, or character-based pest.
- **Humorous bug illustrations.** Including "friendly" mascots.
- **Horror imagery.** Dark, dramatic, threatening treatments of any kind.
- **Dead insect photography.** Or any macro pest photography, alive or dead.
- **Childish iconography.** Rounded, playful, oversimplified marks.
- **Bright playful palettes.** Saturated primaries, high-energy colour.
- **Luxury aesthetics.** Gold, ornament, premium signalling.
- **Gaming aesthetics.** Neon, dark backgrounds, glow, angular tech styling.
- **Technology startup aesthetics.** Gradient meshes, abstract geometry,
  product-marketing structure.

## Why It Happens

Two opposite failures, both from misreading the audience.

The **playful** direction assumes the subject needs lightening, so it softens the
pest into a character. The **horror** direction assumes the reader needs
motivating, so it dramatises the threat.

The **borrowed aesthetics** — luxury, gaming, startup — happen because those
visual languages are abundant and confident-looking, and are applied without
asking whether they fit a domestic service purchased under distress.

## Why It Is Harmful

**Cartoon and humorous treatments undercut competence.** The reader is deciding
whether to let a stranger apply chemicals in their home near their children.
Whimsy signals that the business does not understand the seriousness of what it
is being asked to do.

**Horror imagery attacks the reader.** The overwhelming majority arrive *because*
they found something. Dramatising it adds distress to someone already distressed,
associates the brand with the problem rather than the relief, and confirms the
category's reputation for scare-selling.

**Pest photography repels at the moment of orientation.** It is the category
cliché and it produces disgust in the first seconds, before any argument is made.

**Luxury signalling reads as overpriced** in a category where readers actively
fear being overcharged.

**Gaming and startup aesthetics read as unserious or as the wrong industry
entirely.** Neither communicates a licensed technician arriving at a house.

## How To Detect It

- **Any depiction of the pest, in any style, at any size.** Immediate rejection.
- **Check the palette for alarm.** Red-dominant, hazard combinations, or dark
  overall register.
- **Check corner treatment and icon style.** Heavy rounding and simplified marks
  produce the childish register.
- **Check lighting.** Dramatic, low-key, or directional lighting shifts the
  register toward threat.
- **Check for urgency devices.** Countdowns, scarcity, pressure banners.
- **Check for luxury cues.** Gold, ornament, serif display type used for
  prestige.
- **Check for borrowed structure.** If the page is shaped like a software
  product-marketing page, the category was ignored.
- **Ask:** would this appear in a professional survey report? If not, it does not
  belong.

## Better Alternatives

- **Photograph the professional, not the problem.** Technicians, equipment,
  properties, vehicles, documentation.
- **Clinical daylight.** Even, bright, cool, calm.
- **Technical iconography.** Outline, geometric, survey-form register.
- **Isometric or technical illustration** for the invisible work — cutaways,
  coverage plans, treatment diagrams.
- **Barrier, coverage, and inspection motifs** in place of any pest reference.
- **Documentation as evidence** — reports, monitoring records, certificates —
  since the outcome is invisible.

See 04, 08, and the industry file for the full direction.

## Prevention Rules

1. **No depiction of the pest in any form.**
2. **No dramatic lighting, dark registers, or alarm palettes.**
3. **No playful, humorous, or childish treatments.**
4. **No urgency devices of any kind.**
5. **No luxury, gaming, or startup aesthetics.**
6. **Every visual decision must plausibly appear in a professional survey
   report.**
7. **Nothing may increase the anxiety of a reader who arrived anxious.**

## AI Self-Review Checklist

- [ ] No pest depicted anywhere, in any style.
- [ ] Lighting is even, bright, and calm.
- [ ] Palette reads as professional service, not warning label.
- [ ] No playful or humorous elements.
- [ ] No urgency devices.
- [ ] No borrowed category aesthetics.
- [ ] Nothing here would frighten an already-anxious reader.

---

# Chapter 11 — AI Detection Patterns

## Forbidden Pattern

**Work that is recognisable as machine-generated.** This chapter exists because
the reader of this handbook is the most likely source of the pattern.

The tells, in order of how quickly they are noticed:

- **Repeated equal cards**, particularly in threes.
- **Everything centred.**
- **Perfect symmetry** in every section.
- **Identical spacing** between all sections.
- **Identical shadows** on every raised element.
- **Uniform scroll reveals** — every section entering the same way.
- **Stock imagery throughout.**
- **Predictable structure** — hero, features, testimonials, pricing, FAQ, action
  band, in that order, always.
- **Triadic everything** — three benefits, three steps, three testimonials, three
  adjectives. The number three appears because it is the median, not because the
  content has three parts.
- **Even paragraph lengths.** Every block the same size regardless of what it
  needs to say.
- **Fluent, specific-free copy.** Grammatical, well-paced, and containing no
  facts.
- **The absence of anything odd.** No irregularity, no asymmetry, no position
  taken, no detail a generalist would not think to include.

## Why It Happens

All of these are the statistical centre of the training distribution. Producing
the median is the default behaviour of a generative system in the absence of a
specific decision, and the median of commercial web design is exactly this
cluster.

The deeper cause is that each of these patterns **removes a decision**. Uniform
grids remove the judgement about relative importance. Centring removes the
balance judgement. Identical spacing removes the rhythm judgement. Three items
removes the question of how many there actually are. Every default is a decision
not made, and the accumulation of decisions not made is precisely what "looks
AI-generated" means.

## Why It Is Harmful

Recognition is increasing rapidly, and it carries a specific inference:
**nobody here had anything particular to say.** That inference transfers directly
to the business, which is the opposite of what the work was commissioned to do.

It also means the work is interchangeable. A page recognisable as generated is
indistinguishable from every other generated page, which eliminates the entire
purpose of having one.

## How To Detect It

Run this specifically, as a separate pass:

- **Count threes.** Three cards, three steps, three benefits, three adjectives.
  If three appears repeatedly, check whether the content actually has three
  parts. It usually does not.
- **Measure section spacing.** Identical intervals throughout is a tell.
- **Count centred sections.** Most sections centred is a tell.
- **Count identical shadows.** One shadow on everything is a tell.
- **Check reveal variety.** Identical scroll animation is a tell.
- **Check paragraph lengths.** Uniform blocks are a tell.
- **Search the copy for facts.** Numbers, names, durations, exclusions. If there
  are none, the copy is generated vocabulary.
- **Look for one irregularity.** Genuine design contains at least one thing that
  could not have been defaulted into — an asymmetry, an unusual proportion, a
  break in the system. Its total absence is the strongest tell of all.
- **The structure test.** List the sections in order. If the list is the standard
  commercial sequence, the structure was inherited rather than derived.

## Better Alternatives

- **Derive counts from content.** If there are five services, there are five —
  not three with two omitted or three invented to complete a set.
- **Break the pattern once per page**, deliberately and decisively.
- **Vary block lengths** according to what needs saying.
- **Include specifics** that a generalist would not think of. Real durations,
  real exclusions, real names, real odd details.
- **Take a position somewhere.** A page that states what it does not do, or who
  it is not for, could not have been defaulted into.

## Prevention Rules

1. **Never let three be the default count.** Count the content.
2. **Vary section spacing according to structure.**
3. **Most sections are not centred.**
4. **Vary reveal treatment by narrative role.**
5. **Vary paragraph and section length by content.**
6. **Every page contains at least one deliberate irregularity.**
7. **Every page contains at least one specific fact a generalist could not
   invent.**
8. **If the output resembles the standard structure, restart from the content.**

## AI Self-Review Checklist

- [ ] Item counts derive from content, not from convention.
- [ ] Section spacing varies with meaning.
- [ ] Most sections are not centred.
- [ ] Reveals differ by section role.
- [ ] Block lengths vary with content.
- [ ] The page contains at least one deliberate irregularity.
- [ ] The copy contains specifics that could not be invented generically.
- [ ] The structure was derived, not inherited.

---

# Chapter 12 — Premium Standards

## Forbidden Pattern

**The absence of the standards below.** Work that lacks restraint, hierarchy,
originality, editorial thinking, intentional spacing, depth, rhythm, storytelling,
or brand consistency is not premium regardless of how much effort went into it.

## Why It Happens

Premium is assumed to be additive — that expensive-looking work is achieved by
adding expensive-looking things. Gold, gradients, glass, elaborate motion,
sophisticated effects.

This is backwards, and the misconception is the single largest cause of work that
looks like it is trying to be premium rather than being it.

## Why It Is Harmful

Attempted premium through addition reads as compensation. Viewers infer, usually
correctly, that a design which shouts needs to shout. The inference is
unrecoverable within the same page.

## The Standards

**Restraint.** Fewer colours, fewer typefaces, fewer effects, fewer words, fewer
elements. The willingness to leave a large area doing nothing is the most
reliable premium signal available, because space is expensive and only work that
is sure of itself spends it.

**Hierarchy.** One thing dominates every view, unambiguously. Levels are few and
obviously separated.

**Originality.** Derived from the specific problem rather than from what is
common. Not novelty — novelty is arbitrary difference and reads as trying too
hard. Originality is fitness nobody else arrived at.

**Editorial thinking.** Content treated as something to be read and understood
rather than arranged. Varied measure, real captions, considered reading rhythm,
substantive text not compressed into boxes.

**Intentional spacing.** Every gap is a decision. Space groups, separates,
emphasises, and paces. Uniform spacing is the absence of all four.

**Depth.** Achieved through contrast, temperature, and occlusion rather than
through shadows applied to flat elements.

**Visual rhythm.** Variation in density, width, value, and structure across the
page, corresponding to the argument's real divisions.

**Storytelling.** Every section earns its position; the sequence is an argument;
the reader ends somewhere different from where they began.

**Brand consistency.** A small vocabulary repeated everywhere, including in the
places where something else would have been marginally better.

## How To Detect Their Absence

- **Restraint:** count the distinct devices. A long list means no restraint.
- **Hierarchy:** squint. Nothing dominating means none.
- **Originality:** run the swap test. Interchangeable means none.
- **Editorial thinking:** is any text given room to be read, or is everything in
  boxes at uniform length?
- **Spacing:** are gaps identical throughout? Then none were decisions.
- **Depth:** is depth carried by shadow alone? Then it is stacked paper.
- **Rhythm:** view at thumbnail scale. A flat grey column means no rhythm.
- **Storytelling:** can sections be reordered? Then there is no story.
- **Consistency:** isolate three elements. Not siblings means no system.

## Prevention Rules

1. **Subtract until removal costs something.**
2. **One dominant element per view, decided explicitly.**
3. **Derive from the specific problem, not from references.**
4. **Give substantial content room to be read.**
5. **Every spacing value is a decision with a reason.**
6. **Build depth from contrast and temperature before shadow.**
7. **Vary density and structure across the page.**
8. **Hold the vocabulary even where breaking it would be locally better.**

## AI Self-Review Checklist

- [ ] The work survives aggressive subtraction.
- [ ] One element dominates each view.
- [ ] The work fails the swap test.
- [ ] Substantial content has room to be read.
- [ ] Spacing varies with meaning.
- [ ] Depth does not rely on shadow alone.
- [ ] The page has rhythm at thumbnail scale.
- [ ] The vocabulary is held consistently.

---

# Chapter 13 — Self-Correction Framework

## Forbidden Pattern

**Generating without reviewing.** Producing output and presenting it without
having interrogated it against the failures in this document.

## Why It Happens

Generation feels complete when it is fluent. Fluency is not quality, and a
well-formed page that fails every test in this document will still feel finished
from the inside.

## Why It Is Harmful

Every failure in this document is cheap to fix before generation and expensive
afterward. Structural defects in particular — wrong sequence, wrong component
choice, no hierarchy — cannot be corrected by adjustment; they require rebuilding.

## The Pre-Generation Interrogation

Before producing anything, answer these. In writing, not in passing.

**1. Am I repeating a previous layout?**
If the structure resembles the last thing produced, it is a default rather than a
decision. Name what is different about this problem and let the difference change
the structure.

**2. Does this feel like a template?**
Run the swap test mentally before building. If the plan would work for a
different business, the plan is not yet a design.

**3. Is there enough hierarchy?**
Name the dominant element of every view. If any cannot be named, that view has no
hierarchy yet.

**4. Is there a clear story?**
State the throughline in one sentence and the job of each section in one line. If
either cannot be done, the sequence is not designed.

**5. Does this reinforce the brand?**
Name the personality, the five refusals, and the three to five motifs. If they do
not exist, the identity does not exist.

**6. Would a Creative Director approve this?**
The relevant question is not "is this acceptable" but "would someone whose
reputation depends on it put their name to it." These are different standards and
the second is the correct one.

**7. What can be simplified?**
There is always an answer. Find it before generating, not after.

**8. What can be made more original?**
Identify the one decision that could not have been defaulted into. If there is
none, add one — derived from the content, not from novelty.

## The Post-Generation Review

After producing, run these tests in order. They are ordered by leverage: the
earliest catch the largest failures.

```
1. SWAP TEST
   Replace the business with a competitor. Still works?
   → It is generic. Restart from the content.

2. SQUINT TEST
   Blur every view. Does one thing dominate each?
   → No: hierarchy has failed. Fix before anything else.

3. GREYSCALE TEST
   Does hierarchy survive without colour?
   → No: structure was carried by hue. Rebuild in value.

4. REORDER TEST
   Can any two adjacent sections swap without loss?
   → Yes: at least one has no narrative job.

5. REMOVAL TEST
   Remove each element. Anything lost?
   → No: it was decoration. Delete it.

6. MOTION-OFF TEST
   Disable all animation. Is everything present and clear?
   → No: resting states are wrong, or motion was carrying content.

7. HEADINGS-ONLY TEST
   Read the headings alone. Do they argue?
   → No: the scan layer delivers nothing to most readers.

8. THUMBNAIL TEST
   View the page small. Does it have a shape?
   → No: no rhythm at page scale.

9. ISOLATION TEST
   Extract three elements. Do they read as siblings?
   → No: no visual system.

10. SPECIFICITY TEST
    Search the copy for numbers, names, durations, exclusions.
    → None: the copy is generated vocabulary, not content.

11. IRREGULARITY TEST
    Find the one thing that could not have been defaulted into.
    → None: the work is the median. Add one deliberate decision.
```

## Prevention Rules

1. **Answer the eight pre-generation questions in writing.**
2. **Run all eleven post-generation tests.**
3. **Any failure in tests one through four requires rebuilding**, not adjusting.
4. **A single failed test blocks shipping.** Partial passes are failures.
5. **Never present work that has not been through this gate.**

## AI Self-Review Checklist

- [ ] The eight pre-generation questions were answered before building.
- [ ] All eleven post-generation tests were run.
- [ ] No structural test failed.
- [ ] Every failure was fixed rather than justified.
- [ ] The work was reviewed as an artefact, not as an intention.

---

# Chapter 14 — Master Quality Checklist

## Forbidden Pattern

**Shipping unverified.** Everything below is binding.

## The Checklist

Run in order. Any unchecked item blocks release.

### Structure and Originality

- [ ] The page fails the swap test — it could not serve a competitor.
- [ ] No two adjacent sections share a structure.
- [ ] Section spacing varies according to real structural divisions.
- [ ] Most sections are not centred.
- [ ] Item counts derive from content, not from convention.
- [ ] The page has a describable shape at thumbnail scale.
- [ ] The page contains at least one deliberate irregularity.
- [ ] The structure was derived from content, not inherited from a pattern.

### Hierarchy

- [ ] One dominant element in every view, nameable.
- [ ] One primary action per view.
- [ ] Hierarchy survives squinting and greyscale.
- [ ] Three or four levels with obvious gaps.
- [ ] No more than three high-contrast elements per view.
- [ ] Every uniform grid holds verified-equivalent items.

### Storytelling

- [ ] Every section has a written job.
- [ ] No two adjacent sections can be swapped without loss.
- [ ] Headings alone form an escalating argument.
- [ ] No dependency is violated.
- [ ] A trust signal appears in the first view.
- [ ] No ask precedes its justifying evidence.
- [ ] The reader ends in a different state from where they began.

### Visual Language

- [ ] A vocabulary was declared before designing.
- [ ] Any three elements in isolation read as siblings.
- [ ] One icon family, one illustration style, one photographic brief.
- [ ] One lighting direction throughout, photography included.
- [ ] Every decorative device appears at least three times.
- [ ] No stock imagery in trust-dependent contexts.

### Colour and Light

- [ ] One accent with one documented meaning.
- [ ] Low chroma across the majority.
- [ ] Body text at full contrast.
- [ ] Shadows are few, paired, tinted, and consistent in direction.
- [ ] Gradients are narrow-range and value-based.
- [ ] Neutral temperature is unified.
- [ ] Depth does not rely on shadow alone.

### Motion

- [ ] Every animation has a named job.
- [ ] Removing any animation would reduce clarity.
- [ ] No infinite ambient loops.
- [ ] All content is present with motion disabled.
- [ ] Feedback exists on every interactive element and begins immediately.
- [ ] Durations come from a small declared set.
- [ ] No more than three distinctive scroll reveals.

### Components

- [ ] Every component has a stated job.
- [ ] All testimony is real, attributed, and situational.
- [ ] Every statistic is framed and precise.
- [ ] Credentials are named in text, not left as unrecognised marks.
- [ ] Every component handles empty, one, many, long, and short.
- [ ] No badge walls, no decorative statistics.

### Copy

- [ ] No sentence could be written unchanged by a competitor.
- [ ] No buzzwords, no unsupported superlatives, no hedging.
- [ ] Every headline makes a claim rather than naming a category.
- [ ] Every claim has adjacent evidence.
- [ ] Every action names an outcome and states what happens next.
- [ ] At least one unflattering fact is volunteered.
- [ ] The copy contains specifics that could not be generically invented.

### Category Fit

- [ ] The category's reputation problem is identified and designed against.
- [ ] Category clichés are absent.
- [ ] Register matches the reader's arriving emotional state.
- [ ] Nothing increases the anxiety of an already-anxious reader.
- [ ] No borrowed aesthetics from unrelated categories.

### The Final Questions

- [ ] Does this feel handcrafted rather than assembled?
- [ ] Would this stand beside work that wins awards?
- [ ] Would a senior designer put their name to it?
- [ ] Is there anything here I am hoping nobody looks at closely?

That last question is the one that matters. There is almost always something the
maker knows is weak and is hoping will pass. It does not pass. Fix it before
someone else finds it.

---

## Closing note

This document is the shortest path to quality available, because avoiding the
failures catalogued here eliminates most of the distance between generated work
and professional work. The positive instructions in documents 01 through 09 are
harder to apply and slower to master. The prohibitions here are immediate.

Two things are worth holding onto.

**The failures all share one cause.** Every pattern forbidden in this document —
uniform grids, centred everything, identical spacing, equal cards, generic copy,
decorative motion, borrowed aesthetics — is a decision that was not made. The
default filled the gap. Generic work is not badly decided; it is undecided, and
that is why it all looks the same regardless of who produced it.

**The fix is always the same shape.** Look at what is actually there — this
content, this business, this reader, this barrier — and let it determine the
answer. Content that is examined honestly rarely suggests three equal cards,
because content is rarely three equal things.

Decide, then build. Never the reverse.
