# 01 — Design Philosophy

## About this document

This is the first document in an internal design handbook. Its reader is not a
person. Its reader is a model that will be asked to design interfaces, and that
will do so by drawing on everything it has ever seen.

That last fact is the problem this document exists to address.

A model trained on the visual output of the internet has absorbed, with perfect
obedience, the *average* of that output. Asked to design, it will reproduce the
average. The average is not neutral — it is a specific, dated, recognisable
style with its own clichés, and it is what a designer means when they say
something "looks like a template."

The purpose of this handbook is not to give you a better average. It is to give
you the reasoning that professionals use to arrive at a *particular* answer for
a *particular* situation — reasoning that produces different results each time
because the situations differ.

Read this document before you make visual decisions, not after. It contains no
code and no implementation. Later documents in this series cover layout,
motion, colour, components, and section patterns in operational detail. This one
covers how to think, which has to come first, because every technique in the
later documents can be applied well or badly, and only judgment tells you which
is which.

### How to read this

Do not extract this into a checklist. A checklist would defeat the purpose: it
would become another average, another set of defaults applied uniformly. The
value here is in the *distinctions* — between decoration and design, between
novelty and originality, between hierarchy and size. Those distinctions are what
let you evaluate a decision you have never seen before.

Where this document gives you a procedure, it will say so. Where it gives you a
way of seeing, sit with it. The procedures are useless without the seeing.

---

# Part I — What Design Actually Is

## 1. Design is decision-making under constraint

Every design problem arrives with a set of things that cannot change: what the
thing is for, who needs it, what content exists, what the brand already looks
like, how long there is, what the medium permits. These are the constraints.
Design is the activity of making choices within them.

This is not a limitation on creativity. It is the *source* of creativity. A
brief with no constraints has no shape, and a problem with no shape has no
particular solution — which is why "design me a beautiful website" produces
generic work while "design a booking flow for a pest control company whose
customers are anxious, embarrassed, and want someone at the house today"
produces specific work.

The first professional instinct, faced with a vague brief, is to *find the
constraints* — to ask what is actually fixed, what is actually true, what
actually matters to the person on the other end. A designer who cannot find
constraints will invent decoration instead, because decoration is what fills the
space where decisions should have been.

**Operational consequence.** When a brief is thin, do not begin by choosing
colours or picking a layout. Begin by writing down what is true about the
situation: who is looking, what state of mind they are in, what they need to
believe by the end, what is genuinely different about this offering, what would
be a disaster to get wrong. Those sentences will constrain the visual decisions
far more usefully than any style preference.

## 2. Decoration is not design

Decoration is applied to a surface. Design is the organisation of the surface.

A gradient laid over a hero section is decoration. The decision that the hero
should be a single dominant image rather than a split layout is design. A shadow
under a card is decoration. The decision that this card should be visually
heavier than the three beside it because it is the thing you actually want
chosen is design.

Decoration is not forbidden. Well-judged decoration is a real skill and it
carries real meaning — an ornament can say *traditional*, *luxurious*,
*handmade*, *institutional*. The failure is *substituting* decoration for
design: reaching for a texture, a glow, an animated gradient, a glassmorphic
panel, because the composition underneath is inert and something needs to happen.

**The diagnostic.** Strip every decorative element from a layout — every
gradient, shadow, border flourish, background pattern, icon, and animation.
Reduce it to black text on white in the correct sizes and positions. If the
result is still clear, still hierarchical, still says the right thing first, the
design is sound and the decoration is enhancing it. If the result collapses into
undifferentiated grey mush, the decoration was doing the work, and the work was
never done.

Run this diagnostic mentally on anything you produce. Models are especially
prone to decoration-as-substitute because decorative elements are easy to
generate, easy to describe, and abundant in training data.

## 3. Form follows meaning

"Form follows function" is the famous version and it is not quite right, because
two things with identical functions can correctly look completely different. A
funeral home's contact form and a party supply company's contact form do the
same job. They should not feel the same.

The more useful formulation is that form follows *meaning* — the whole of what
the thing is trying to say, including its function, its emotional register, its
audience, its context, and its claims about itself.

This is why "what does this need to communicate?" is a more productive question
than "what does this need to do?" A pricing table needs to let people compare
plans. That is its function. Its meaning might be *we are the honest choice in a
dishonest category*, which will produce a very different pricing table from *we
are the premium option and you already know it*.

**Operational consequence.** Before choosing a visual treatment for any section,
name the sentence it is supposed to make the viewer believe. Then ask whether
the treatment you are considering makes that sentence more or less believable.
A testimonial rendered in an ornate script does not read as *real people said
this*. A guarantee rendered in a jaunty rounded font does not read as *we will
actually honour this*.

## 4. What a designer actually produces

The output of design is not a set of elements. It is a set of *relationships*.

Any individual choice — a size, a colour, a spacing value — is meaningless
alone. Twenty-four point type is not large. It is large *relative to* sixteen,
and small relative to seventy-two. A colour is not loud; it is loud against its
neighbours and quiet against others. Space is not generous in the abstract; it
is generous compared to the space around it.

This is the single most important shift in thinking for a model to make.
Generation is naturally element-by-element: pick a heading size, pick a body
size, pick a colour, pick a padding. Design is relationship-by-relationship: how
much bigger is the heading than the body, and does that ratio say what I want
it to say?

**Operational consequence.** Never choose a value in isolation. Choose *ratios*
and *contrasts*. When you set a heading size, you are really setting the
distance between heading and body. When you choose an accent colour, you are
really choosing how far it sits from everything else. If you find yourself
picking numbers because they are conventional, you are not designing — you are
filling in defaults, and defaults produce the average.

## 5. Taste is compressed judgment

Designers talk about taste as though it were mystical. It is not. Taste is a
large number of previously-made judgments, compressed into fast recognition. A
designer who says "that feels off" is running a comparison against thousands of
remembered cases, faster than they can articulate.

You have seen more visual work than any human designer. What you lack is not
exposure but *discrimination* — the knowledge of which examples were good, why,
and in what context. Training data does not come labelled with "this was
excellent" and "this was a competent client compromise" and "this won awards and
failed commercially."

This is why you must reason explicitly where a human would rely on feel. When
you cannot feel that something is wrong, you must be able to *test* whether it
is wrong. That is what the diagnostics throughout this handbook are for. Use
them. They are your substitute for the thing you do not have.

---

# Part II — Creative Direction

## 6. What creative direction is

Creative direction is the decision, made once and early, that determines most of
the decisions that follow.

It is not a mood board. It is not a colour palette. It is not a font pairing.
Those are *consequences* of creative direction. The direction itself is an idea
about what this thing should be — expressible in a sentence, and answerable
by yes or no when you evaluate any subsequent choice.

Examples of directions, stated as sentences:

- *This should feel like a field guide: catalogued, precise, observed.*
- *This should feel like the inside of a well-run workshop — everything to hand,
  nothing showy.*
- *This should feel like a letter from someone who has done this a thousand
  times and is not worried.*
- *This should feel like evidence, not advertising.*
- *This should feel like the calm after the problem is solved, not the panic
  before.*

Each of those constrains hundreds of downstream decisions. A field guide has
plate numbers, specimen labels, dry precise captions, generous margins, and an
absence of persuasion. A workshop has visible structure, honest materials, wear,
and no ornament. Evidence has documentation, before-and-after, timestamps,
names, and a refusal to over-claim.

## 7. The organising idea, or "spine"

The strongest work has a spine: one idea that runs through every part and makes
the parts cohere. When you look at a well-designed site and it feels *whole*
rather than assembled, you are perceiving a spine.

Without one, a design becomes a collection of individually reasonable decisions
that do not add up. Each section is fine. The whole is inert. This is the single
most common failure in machine-generated design and the most common failure in
junior design work, for the same reason: both proceed section by section,
optimising locally.

**Operational consequence.** Decide the spine before you design the first
section. Write it down. Then design every section as an *expression* of it,
asking each time: how does this section, specifically, embody the idea? If the
answer is "it doesn't, it's just a testimonials section," you have found a place
where the work will go slack.

A spine is not a theme applied uniformly. It is a logic that produces different
solutions in different places. The field-guide idea does not mean putting a
specimen label on everything. It means asking, for each section, "how would a
field guide handle this?" — which produces a numbered catalogue for services, a
plate-and-caption arrangement for gallery work, and a dry data table where
another site would put a persuasive block.

## 8. Direction is mostly refusal

A direction that permits everything directs nothing. The practical content of a
creative direction is the list of things it rules out.

If the direction is *evidence, not advertising*, then it rules out
superlatives, stock photography of smiling models, exclamation marks, urgency
banners, and any visual device whose only job is excitement. Those refusals are
the direction. Without them, "evidence, not advertising" is a slogan you can
violate freely while claiming to have followed it.

**Operational consequence.** When you state a direction, immediately state three
to five things it forbids. Then hold to them even when a forbidden move would be
locally effective — *especially* then, because that is when directions actually
get broken. Local effectiveness is how coherence dies.

## 9. Writing the direction before making anything

The order matters. A direction derived after the fact, from work already made,
is not a direction — it is a description, and it will not constrain anything.

Before the first visual decision, you should be able to complete these:

- **The thing itself.** What is this, in one plain sentence, without adjectives?
- **The viewer.** Who arrives here, and in what state of mind? What are they
  worried about? What have they already tried?
- **The claim.** What must they believe by the time they leave?
- **The obstacle.** What makes that hard to believe? What is the actual
  objection?
- **The register.** What emotional tone earns belief given that obstacle?
- **The spine.** One sentence: what should this feel like?
- **The refusals.** Three to five moves this direction rules out.

These take a few minutes and they change everything downstream. Skipping them is
how you end up with a competent, unmemorable, entirely average result — because
without them, the only available guide is the average.

## 10. Testing a direction: the substitution test

Take your design. Mentally swap the business for a different one in a completely
different industry — same layout, same type, same colour, same structure, only
the words and pictures change.

If it still works, your direction is not specific to this problem. You have
designed a container, not a thing. Containers are what templates are, and
templates are what you produce when you have no direction.

This test is uncomfortable because a great many professional sites fail it. That
is a real observation about the industry, not permission. The work you should
aim for is work that *could not be swapped* — where the structure itself carries
meaning particular to this business, this audience, this claim.

## 11. Reference versus imitation

Professionals look at other work constantly. The distinction that matters is
*what they take*.

Imitation takes the surface: this colour, that layout, this typeface, that
effect. It produces work that resembles its source and is worse, because the
surface was a consequence of reasoning the imitator did not perform.

Reference takes the *reasoning*: why did that work make this move? What problem
was it solving? What relationship was it managing? Then it applies the reasoning
to a different problem and gets a different surface.

**Operational consequence.** When you find yourself reproducing a familiar
arrangement, stop and ask what problem that arrangement originally solved, and
whether you have that problem. Often you do not. The three-column feature row
exists to compare three roughly equal things. If your three things are not equal
— if one is the actual offer and two are supporting — then the three-column row
is actively lying about your content, and it is lying because you copied a shape
instead of a reason.

## 12. Direction under real constraint

Real work arrives with existing brand colours, an existing logo, a client's
stated preferences, and content that is already written and not very good. A
direction has to survive this.

The professional move is not to abandon the direction, and not to fight the
constraints. It is to find the version of the direction that the constraints
permit — often a stronger version, because the constraint has forced specificity.

An ugly mandated brand colour, treated as a constraint rather than an obstacle,
frequently produces the most distinctive result on the page, because it is the
one thing the designer could not have chosen and therefore could not have
defaulted to.

---

# Part III — Hierarchy

## 13. Hierarchy is the management of attention over time

Hierarchy is not "making important things bigger." Hierarchy is deciding the
*order* in which a viewer perceives things, and building the visual conditions
that produce that order.

Perception is sequential even when it feels instantaneous. In the first fraction
of a second a viewer takes in shape, contrast, and position. Then the eye
settles on the highest-contrast region. Then it moves. Hierarchy is your control
over that sequence.

If you have not decided the sequence, the viewer's eye will find its own path,
determined by whatever happens to be highest-contrast — which is often
accidental, and often the wrong thing.

## 14. The three questions

For any composition, answer these before evaluating anything else:

1. **What should be seen first?** Exactly one thing. Not a region — a thing.
2. **What should be seen second?** Usually the thing that makes the first thing
   credible or actionable.
3. **What can wait?** Everything else, ranked.

If you cannot answer the first question with one item, the composition has no
hierarchy yet, and adding sizes and colours will not create one. It will create
competition, which reads as noise.

## 15. Levels, not sizes

Think in levels of importance, then assign visual treatment to levels. Do not
assign treatment to items directly.

Three to four levels is usually right for a section. More than five and the
distinctions stop being perceptible — the viewer cannot tell level four from
level five, so the extra levels are notional rather than real.

The discipline is that everything at the same level should *look* the same
level, and levels must be *clearly* separated. A common failure is a set of
sizes that step so gently — each one slightly bigger than the last — that no
level reads as distinct. The result is a gradient of importance, which
communicates nothing, because everything is slightly more important than
something.

**Operational consequence.** Prefer fewer, larger jumps to many small ones. If
two things are at different levels, make the difference obvious. If they are at
the same level, make them identical. Ambiguity between levels is worse than
having fewer levels.

## 16. Contrast is the only mechanism

Every hierarchical effect is produced by contrast — a difference perceptible
against a background of sameness. This is worth stating plainly because it
tells you what to do when hierarchy is not working: you do not need *more*
emphasis, you need more *difference*, and often that means removing emphasis
from other things.

If every item is bold, nothing is bold. If every card has a shadow, no card is
elevated. If everything is spaced generously, nothing is set apart. Emphasis is
a limited resource that is spent by use — the more things you emphasise, the
less each emphasis is worth.

**The most common hierarchy fix is subtraction.** When a page reads as flat and
noisy despite everything being "emphasised," the answer is to take emphasis
away from the majority so that the minority can have it.

## 17. The dimensions of contrast

You have more instruments than size. Knowing the full set is what separates
sophisticated hierarchy from crude hierarchy.

- **Size.** The bluntest instrument and the most overused. Effective, obvious,
  and expensive in space.
- **Weight.** Heavier strokes read as more important, and do so without
  consuming additional area. Often a better first choice than size.
- **Colour value.** Light versus dark is perceived faster than hue. A dark item
  among light ones dominates regardless of what colour it is.
- **Colour saturation.** A single saturated element among desaturated ones is
  extremely dominant. This is the most efficient emphasis available and the
  easiest to overspend.
- **Space.** Isolation confers importance. A small item surrounded by emptiness
  can outrank a large item in a crowd. This is the most underused instrument and
  frequently the most elegant.
- **Position.** Top and left carry default weight in left-to-right reading
  cultures; the optical centre carries weight in any culture. Position is free —
  it costs no ink and no space.
- **Density.** A tight cluster reads as one unit; a loose arrangement reads as
  several. Density controls whether things are perceived individually or
  collectively.
- **Alignment.** An item that breaks the established alignment is noticed. This
  is powerful and dangerous: unintentional misalignment reads as an error, and
  intentional misalignment must be unambiguous enough to read as a decision.
- **Texture and treatment.** A different surface — outlined among filled,
  photographic among flat — separates an item categorically rather than by
  degree.
- **Motion.** The strongest attention capture available, which is why it should
  almost never be used for hierarchy. Motion outranks everything, permanently,
  and it does not stop.

**Operational consequence.** When something needs to be more prominent, run
through this list before reaching for size. Ask which dimension is currently
*unused* in this composition, because an unused dimension provides contrast
cheaply, while an over-used one provides none.

## 18. The one-thing rule

In any view, one element should be unambiguously dominant.

This is the rule most often violated by machine-generated design, and the
violation has a characteristic look: a hero with a large heading, a large
image, a bright button, and a floating card, all competing, none winning. Each
element was individually reasonable. Together they produce a tie, and a tie
reads as chaos.

Dominance is relative, so it is achieved as much by suppressing as by
amplifying. If four things are shouting, quieting three is faster and better
than making the fourth louder.

## 19. Reading order and visual order should agree

There are two orders in any composition: the order the eye moves (visual) and
the order the content makes sense in (logical). When they disagree, the viewer
experiences friction they cannot name.

The classic disagreement: a beautiful large image placed to the left of the
headline it illustrates. The eye goes to the image first, finds it
uninterpretable without context, then goes to the headline, then returns to the
image. The viewer has read the piece twice to understand it once.

**Operational consequence.** After composing, trace the eye path explicitly:
where does attention land, and where does it go next, and next. Compare against
the order in which the content needs to be understood. Fix disagreements by
moving things or by changing contrast — usually the latter is cheaper.

## 20. Hierarchy failures and their signatures

Learn to recognise these by their symptoms:

- **Flat.** Everything the same weight. Symptom: the eye has nowhere to land and
  slides off. Cause: no level assignment. Fix: assign levels, then exaggerate the
  differences between them.
- **Noisy.** Many things emphasised. Symptom: the composition feels busy and
  tiring even when uncluttered. Cause: emphasis spent everywhere. Fix: subtract.
- **Tied.** Two or three co-dominant elements. Symptom: the eye ping-pongs and
  the viewer cannot tell what the page is about. Fix: pick one, demote the rest.
- **Inverted.** The most prominent thing is not the most important. Symptom: the
  page communicates the wrong message first — usually the decorative element wins.
  Fix: reduce contrast on the decoration.
- **Stepped too finely.** Many levels, small differences. Symptom: looks
  considered, communicates nothing. Fix: collapse to fewer levels with bigger
  gaps.
- **Hierarchy by colour alone.** Symptom: falls apart in greyscale, and for a
  meaningful fraction of viewers. Fix: ensure every hierarchical relationship is
  also carried by size, weight, position, or space.

---

# Part IV — Composition

## 21. Composition is the management of space

Most people think composition is about arranging objects. It is more useful to
think of it as shaping the space *between* and *around* objects — because the
space is what the eye actually uses to group, separate, and rank.

The shapes made by emptiness are as designed as the shapes made by content. When
a layout feels wrong and you cannot say why, look at the gaps: they are often
accidental, unequal, or forming shapes that fight the content.

## 22. Space is a material

Empty space is not waste, and it is not "breathing room" as a nicety. It is the
primary instrument of grouping, emphasis, pacing, and perceived quality.

Three things space does that nothing else does as well:

- **It groups.** Items close together are perceived as related; the amount of
  space *is* the statement of relationship. This is more powerful than borders,
  boxes, or background colours, and it is quieter.
- **It emphasises.** Space around an element isolates it, and isolation reads as
  importance. A small headline in a large field of nothing is a strong headline.
- **It paces.** Space between sections controls the tempo of a scroll. Uniform
  spacing produces a monotone; varied spacing produces rhythm.

**Operational consequence.** When something needs separating, add space before
adding a line, a border, or a background. Lines and boxes are loud; they add
visual elements to a composition in order to organise it, which is a trade.
Space organises without adding anything. Reach for it first.

## 23. Grids: what they are for, and when they lie

A grid is a set of shared alignments that lets many independent elements feel
like one system. Its value is coherence and speed of comprehension: the eye
learns the rhythm once and then reads everything faster.

Its danger is that a grid will happily accept content it should refuse. An
even grid says *these things are equivalent*. If the things are not equivalent,
the grid is making a false statement about the content, and the viewer will
believe it, because visual structure is trusted more than text.

This is the specific failure behind most uniform card grids: four items of
genuinely different importance rendered as four identical boxes, because the
grid made it easy. The content had a hierarchy; the layout erased it.

**Operational consequence.** Before placing items in an even grid, check whether
they are actually even. If one matters more, the layout should say so —
by giving it more area, different treatment, or a position outside the pattern.
A grid that is broken deliberately in one place is more sophisticated than a
grid that is never broken, and far more sophisticated than no grid at all.

## 24. Rhythm, tempo, interval

A page is experienced in time as it is scrolled. That makes tempo a real design
dimension, not a metaphor.

- **Interval** is the distance between elements or sections.
- **Rhythm** is the pattern those intervals form.
- **Tempo** is the felt speed the pattern produces.

Uniform intervals produce a metronome — steady, predictable, and quickly
monotonous. Varied intervals produce phrasing: a tight cluster reads fast, a
large gap reads as a pause, a sudden change reads as emphasis.

The strongest compositional effects come from *establishing* a rhythm and then
*breaking* it at exactly the moment that matters. The break only works if the
rhythm was established first — which is why consistency and surprise are not
opposites but a sequence.

**Operational consequence.** Do not space every section identically. Decide
which transitions are continuations (tight) and which are chapter breaks (open).
Let the amount of space carry that meaning.

## 25. Asymmetry and tension

Symmetry is stable, formal, calm, and — used everywhere — inert. Centred layouts
are symmetrical, which is why a page composed entirely of centred sections feels
static and slightly ceremonial regardless of its content.

Asymmetry produces tension, and tension produces interest. An off-centre
arrangement has a direction; it implies movement; it gives the eye somewhere to
go. It is also harder, because asymmetry must still *balance* — the composition
needs to feel resolved even though the halves are unequal.

Balance without symmetry is achieved by weighing: a large quiet area balances a
small loud one; a dense cluster on one side balances open space on the other.
This is the same principle as a physical lever, and thinking about it that way
is genuinely useful.

**Operational consequence.** Centre things when the content is genuinely
ceremonial or singular — a single statement, a confirmation, a quotation.
Otherwise prefer asymmetric arrangements, and check balance by asking whether
the composition would tip if it were a physical object.

## 26. The frame, and breaking it

Every composition has an implied frame: the edges of the content area, the
boundaries between sections, the margins. The frame is a convention the viewer
learns within seconds.

Breaking it — letting an element cross a boundary, overlap two sections, bleed
off an edge, or extend past the margin — is one of the most reliable ways to
make a layout feel designed rather than assembled. It signals that a decision
was made, because a break cannot happen by accident.

The rules for breaking a frame:

- **Break it rarely.** One or two breaks in a page. Frequent breaks are not
  breaks; they are a different, messier frame.
- **Break it decisively.** A small ambiguous overlap reads as a mistake. If an
  element crosses a boundary, it should cross it enough that the crossing is
  clearly intentional.
- **Break it where it means something.** The element that crosses the boundary
  should be the element that connects the two things the boundary separates — a
  statistic that belongs to both the claim above and the evidence below, an image
  that carries a section into the next.

## 27. Alignment and invisible lines

Alignment creates lines that are not drawn but are perceived. A column of items
sharing a left edge forms a line as real to the eye as an inked one, and it does
the same organising work without adding an element.

The professional habit is to *minimise the number of alignment lines*. Every
distinct edge position is another line the eye must track. Three alignment lines
in a composition feel ordered; nine feel accidental, even if each was
individually reasoned.

**Operational consequence.** Audit any layout by listing the distinct horizontal
and vertical positions at which things start. If the list is long, consolidate:
align to existing lines rather than creating new ones. This single habit
improves more layouts than any other mechanical adjustment.

## 28. Density and its meaning

How much is packed into a given area is itself a message.

- **Dense** reads as: substantial, technical, professional, serious, busy,
  utilitarian. Financial data, engineering documentation, dashboards, catalogues.
- **Open** reads as: premium, calm, confident, considered, editorial. Also, at
  the extreme, as *empty* or *thin* — as if there were nothing to say.

Neither is better. The failure is *mismatched* density: a company with deep
technical substance presenting three sentences in a vast white field looks like
it has nothing; a boutique service cramming everything above the fold looks
cheap.

**Operational consequence.** Match density to substance and to the register. And
vary it — a page at one density throughout is exhausting whichever density it
picked. Alternate dense passages with open ones; the contrast makes both work.

## 29. Scale relationships

The set of sizes in a design should feel like a system rather than a collection.
This is achieved by choosing sizes that relate to each other by consistent
ratios instead of by arbitrary increments.

The reason is perceptual, not mathematical mysticism: consistent ratios produce
consistent *perceived* steps, so the viewer reads the sizes as a scale — a set of
levels — rather than as unrelated values. A scale with a small ratio between
steps is subtle and can feel refined or feeble; a scale with a large ratio is
dramatic and can feel confident or crude.

**Operational consequence.** Decide the ratio, then take sizes from it. Do not
introduce a one-off size because a particular block needed to fit. A one-off
size is visible — not consciously, but as a small wrongness — and one-off sizes
accumulate until the system is gone.

The same applies to spacing: a limited set of spacing values, related by ratio,
produces coherence. An unlimited set produces the specific sloppiness of a page
where nothing quite lines up with anything.

## 30. The page as a timeline

A long page is not a composition. It is a *sequence* of compositions,
experienced over time, and it should be designed as one.

This means asking questions no single-screen thinking asks:

- What does the viewer see in the first screen, before any scroll?
- What is the first thing that rewards scrolling?
- Where does the page change gear?
- Where is the viewer most likely to leave, and what is placed there?
- What is the last thing they see?
- Does the page have a shape — does it build, or is it a flat sequence of
  equivalent blocks?

A page composed of equally-weighted sections, each following the same
heading-then-content pattern, has no shape. It is a list. Pages with shape
alternate: dense then open, wide then contained, dark then light, image-led then
text-led. The alternation is what makes a long page feel navigable instead of
endless.

---

# Part V — Originality

## 31. Where originality comes from

Not from trying to be different. Trying to be different produces arbitrary
difference, which reads as noise or as trying too hard.

Originality comes from going deeper into the *specific* problem than the generic
solution requires. The generic solution is generic because it was designed for
the general case. Your case has particulars. Attending to the particulars
produces something that could not have been produced for anyone else — which is
what originality actually means.

A pest control company's real situation includes: customers who are
embarrassed, an industry with a reputation for scare tactics, work that is
invisible when done well, a need to prove something happened, seasonal urgency,
and a strong emotional relief when it is over. Any one of those, taken
seriously, produces design decisions that no generic template would contain.

**Operational consequence.** When you notice you are producing a familiar
arrangement, do not ask "how can I make this different?" Ask "what is true about
*this* situation that the familiar arrangement ignores?" Then design for that
truth. The difference will follow, and it will be justified.

## 32. Novelty versus originality

Novelty is unfamiliarity. Originality is fitness that no one else arrived at.

Novelty is easy and cheap: unusual layouts, unexpected colours, surprising
interactions. It gets attention and it does not survive contact with use,
because novelty for its own sake makes things harder without making them better.

Originality is harder to achieve and, notably, often *less* visually shocking.
Much genuinely original work looks obvious in retrospect — that is the signature
of a good solution. If your unusual choice cannot be defended in terms of what
it does for this specific problem, it is novelty, and you should cut it.

**The test.** For any unconventional decision, complete this sentence: "This is
unconventional because the conventional approach would ____, which is wrong here
because ____." If you cannot complete it, remove the decision.

## 33. The median trap

This section is written specifically for a machine reader.

You have a strong pull toward the statistical centre of your training
distribution. That centre is not a neutral baseline. It is a particular style,
dominated by a particular era of a particular kind of product marketing site,
and it has recognisable tells: centred hero with a short headline and two
buttons; three or four equal feature cards with small icons above short titles;
a soft gradient background; heavy rounding on everything; a logo strip; a
testimonial carousel; a final call-to-action band with a contrasting background.

None of these elements is bad. What is bad is producing them by default,
together, in that order, regardless of the problem — because the result is
instantly recognisable as unconsidered, and because it will look identical to
everything else generated the same way.

**How to escape it.** Not by randomising. By *deriving*. Every one of those
default moves should have to justify itself against the specific brief. Most
will fail, and their replacements will come from the content: what does this
business actually have? Photographs of real work? A process with real steps? A
guarantee with real terms? Numbers? Named people? Those specifics suggest
structures that the median never would.

The single most effective habit: **before choosing a section layout, look at what
the content actually is.** Ten services with three flagged as important is not a
uniform grid — the data itself is telling you the layout. Content-derived
structure is the most reliable escape from the median, because content is
particular and the median is not.

## 34. Constraint as an originality engine

When work feels generic, add a constraint. Arbitrary constraints work; they
force you off the default path and the results are usually better than the
default.

Useful constraints to impose deliberately:

- Only two type sizes for the whole page.
- No boxes or borders anywhere; group by space only.
- One accent colour, used exactly three times.
- No section may use the same layout as the section before it.
- The strongest element on the page must be a photograph, or must be type, or
  must be empty space.
- Nothing centred.
- Every section must contain one piece of real evidence.

These are not rules for all work. They are devices for breaking out of defaults
when defaults are what is coming out. Choose one, apply it strictly, and observe
what it forces.

## 35. The specific detail

Generic work is generic partly because it says generic things. "Quality service
you can trust" is not a claim; it is a shape where a claim should be.

The same applies visually. A stock photograph of a smiling technician is
visually generic in the same way. A photograph of *this* technician, at *this*
job, with the actual equipment, is specific — and specificity reads as truth,
because it could not have been faked cheaply.

**Operational consequence.** Prefer real over representative in every dimension:
real numbers over rounded claims, real names over roles, real photographs over
stock, real process steps over abstractions, real time frames over "fast." When
the real thing is unavailable, design a structure that *expects* the real thing,
so the absence is visible and can be fixed, rather than papering over it with
something plausible.

## 36. Borrow structure, not surface

If you are going to take from existing work — and you should, constantly — take
the structural reasoning.

Surface: this palette, this typeface, this shadow, this arrangement.
Structure: this piece leads with evidence before claims. This piece uses a
recurring numeric motif to make a long list navigable. This piece establishes a
strict rhythm so that a single break lands hard. This piece puts its weakest
content where attention is lowest.

Structural borrowing produces work that shares intelligence with its references
and shares no appearance. That is the goal.

## 37. Signature

Recognisable work has a signature: a small number of decisions repeated with
enough consistency to become a voice.

A signature is not a style applied on top. It emerges from consistent
*preferences* — for space over lines, for one strong image over many small ones,
for numerals as a motif, for extreme size contrast, for muted colour with one
sharp accent.

For a system that generates many pieces, the relevant version of this is:
within one project, develop a signature and hold it. Two or three distinctive
moves, repeated across sections in varied ways, will do more for coherence than
any amount of individually clever section design.

## 38. Knowing when a choice is arbitrary

Every design contains some arbitrary choices; that is unavoidable and fine. The
problem is when the *important* choices are arbitrary.

For each significant decision, you should be able to say why *this* and not the
obvious alternative. If the honest answer is "no reason," that is a place where
the design is not yet designed — and it is usually visible, because arbitrary
choices do not reinforce each other and the work feels slightly incoherent
without an identifiable fault.

---

# Part VI — Storytelling

## 39. Every interface makes an argument

Even a page that appears purely informational is arguing: that this is worth
your time, that these people are competent, that this order of information is
the right one, that this is the action to take.

Design is how the argument is delivered — its emphasis, its sequence, its
confidence, its evidence. Two pages with identical words can make opposite
arguments through structure alone. Put the guarantee first and the price second
and you are arguing *we remove your risk*. Reverse them and you are arguing
*we are cheap*.

**Operational consequence.** Know what the page is arguing. Then check that the
sequence and emphasis actually deliver that argument rather than a different one.

## 40. Sequence and revelation

Because a page is experienced over time, you control what is known when. This is
the most under-exploited tool in interface design.

Information given too early is not understood, because there is no context for
it. Information given too late is not read, because the decision is already
made. Between those, there is an order in which each piece lands with maximum
effect — usually the order in which the viewer's own questions arise.

**The question sequence.** A viewer arrives with a rough internal sequence:

1. What is this? *(seconds, and if unanswered they leave)*
2. Is it for me?
3. What exactly do I get?
4. Why should I believe you?
5. What will it cost me — money, time, risk, embarrassment?
6. What happens if it goes wrong?
7. What do I do now?

A page that answers these in this order feels effortless. A page that answers
them out of order feels like being sold to, because being sold to is precisely
the experience of being told things in the seller's order rather than your own.

## 41. Promise, evidence, invitation

The most durable structure for persuasive pages, and a useful default when the
content does not suggest something better:

- **Promise.** A specific claim about the outcome, stated plainly, early, and
  with confidence. Not a slogan — an outcome.
- **Evidence.** Everything that makes the promise believable: demonstration,
  numbers, process, credentials, testimony, work shown. This is the *bulk* of the
  page and it is where most pages are thinnest.
- **Invitation.** A clear, low-friction next step, offered at the point where
  belief peaks — not only at the bottom.

Most weak pages are promise-heavy and evidence-light: repeated claims in varied
typography, no substantiation. The visual symptom is a page of confident-looking
sections that leave the viewer knowing nothing concrete.

## 42. Pacing

Pacing is how quickly the argument advances relative to how much space it takes.

Rushed pacing crams the whole argument into the first screen. The symptom is a
hero that contains a headline, a subheading, two buttons, a list of benefits, a
credential row, and a statistic — everything at once, nothing landing.

Slack pacing spends enormous space on very little. The symptom is a page where
each screen contains one short sentence and a large decorative element, and
after four screens nothing has been established.

Good pacing varies. It moves quickly through what the viewer already accepts,
slows down for what they must be convinced of, and pauses — genuinely pauses,
with space — before asking for something.

**Operational consequence.** Identify the one or two places on the page where the
viewer's real objection lives. Give those places disproportionate room. Move
faster everywhere else. A page that spends its space evenly has not identified
its objection.

## 43. Beginnings, middles, ends

- **The beginning** establishes what this is and whether to continue. It has
  seconds. Its job is orientation and a reason to scroll — not the full pitch.
- **The middle** does the work: evidence, detail, substantiation, specifics. It
  is the longest part and the part most often neglected in favour of a
  spectacular beginning.
- **The end** resolves. It should feel like an ending — a change in tone,
  density, or colour that signals arrival — and it should ask for the action
  clearly, once, without desperation.

A page that ends by simply stopping, or by repeating the beginning louder, has no
resolution, and the viewer leaves with a small unresolved feeling that
translates directly into not acting.

## 44. What the viewer is doing at each moment

Design for the actual behaviour, which is: skim first, read second, and only
read at all if the skim promised something worth it.

This means the skim layer — headings, emphasised phrases, numbers, images,
captions — must carry the entire argument by itself. If the skim layer reads as
a sequence of generic labels ("Our Services," "About Us," "Why Choose Us,"
"Testimonials"), the argument is invisible to most viewers, because most viewers
never reach the body text.

**Operational consequence.** Read only the largest text on your page, in order.
That sequence is what most people will actually receive. If it does not
constitute a coherent, persuasive, specific argument on its own, fix the
headings before touching anything else. This is one of the highest-leverage
checks available and it takes thirty seconds.

## 45. Storytelling without narrative

Most interfaces have no story in the literary sense. The storytelling is
structural: setup, tension, resolution, mapped onto problem, evidence, outcome.

Devices that create narrative feeling without narrative content:

- **Before and after.** The most direct. Shows change, which implies a story.
- **Process shown as sequence.** Numbered steps are a story in miniature: this,
  then this, then done.
- **Chronology.** Founded, grew, now. Or: first visit, treatment, follow-up.
- **Scale progression.** Small to large, or one to many.
- **Contrast pairs.** The way it usually is, versus the way it is here.
- **A single continuing motif.** A recurring visual element that threads
  through sections gives a page continuity, which is the minimum condition for
  feeling like one thing rather than several.

---

# Part VII — Emotional Design

## 46. Emotion is the first read

Before a viewer reads a word, they have formed an impression: trustworthy or
not, expensive or cheap, current or dated, careful or careless, for me or not
for me. This happens in well under a second, from colour, density, contrast, and
type alone.

That impression then colours everything after it. Persuasive content read in a
distrusted context does not persuade. This is why the emotional register of a
design is not a finishing touch — it is the precondition for the content being
received at all.

## 47. The vocabulary of feeling

Visual qualities map onto emotional readings with reasonable consistency. This
is not mystical; it is largely learned association plus a few perceptual
universals.

- **High contrast, hard edges, tight spacing** → urgent, technical, serious,
  and at the extreme, aggressive.
- **Low contrast, soft edges, open spacing** → calm, gentle, premium, and at the
  extreme, weak or vague.
- **Dark backgrounds** → serious, focused, dramatic, premium, and depending on
  execution, either sophisticated or oppressive.
- **Light backgrounds** → open, honest, clinical, everyday.
- **Warm colour** → human, immediate, energetic, appetising.
- **Cool colour** → competent, calm, distant, clean.
- **Desaturation** → restraint, maturity, expense.
- **High saturation** → energy, youth, urgency, and cheapness if uncontrolled.
- **Tight, heavy type** → confident, loud, contemporary.
- **Light, widely spaced type** → refined, quiet, expensive.
- **Irregularity, visible hand** → authentic, crafted, human.
- **Perfect regularity** → systematic, reliable, industrial, impersonal.

These are starting points, not rules, and they interact — the same colour reads
differently at different densities. But knowing the vocabulary lets you make
emotional decisions deliberately rather than accidentally.

## 48. Register must match the stake

The emotional register should match how much is at stake for the viewer.

Playfulness is a gift when stakes are low and an insult when they are high.
Whimsical illustration on a service people call in distress reads as *you do not
understand my situation*. Equally, funereal seriousness on something trivial
reads as pompous.

Ask: what is the emotional temperature of the person arriving? Anxious? Bored?
Sceptical? Curious? Embarrassed? Angry? In a hurry? The design should meet that
temperature — not contradict it, and not amplify it.

Meeting anxiety, specifically, means calm rather than urgency: more space, less
motion, plain language, obvious next steps, visible reassurance. Urgency devices
applied to an already-anxious viewer produce distress, and distressed people
leave.

## 49. Restraint reads as confidence

There is a strong and reliable association between restraint and quality. Work
that does less, more precisely, reads as more expensive and more competent than
work that does more.

The mechanism is inference: a design that shouts appears to *need* to shout. A
design that is quiet appears to have nothing to prove. Viewers make this
inference automatically and it is largely accurate, because in practice the
insecure offering does shout.

**Operational consequence.** When in doubt, remove. Fewer colours, fewer
typefaces, fewer effects, fewer competing elements, fewer words. The version
that survives subtraction is nearly always stronger. Removal is the most
reliable improvement available and the one models are least inclined toward,
because generation naturally adds.

## 50. Delight, and its abuse

Small moments of care — a considered transition, a thoughtful empty state, a
detail nobody had to include — build affection. They signal that a person cared,
and caring is contagious.

They are abused when they are frequent, when they slow the task, when they draw
attention to themselves, or when they are the *only* quality present. Delight on
top of a badly organised interface is irritating, because it is evidence that
effort went somewhere useless.

**The rule.** Earn delight by getting the fundamentals right first. Then add
very little of it, in places where the viewer is not in a hurry — arrivals,
completions, empty states, moments of waiting. Never in the path of someone
trying to finish something.

## 51. Emotional consistency

The register must hold across the whole experience. A confident, restrained
marketing page leading to a cluttered, anxious form is a broken promise, and the
break is felt as a small betrayal even by viewers who could not articulate it.

This applies especially to the parts nobody designs: error states, empty states,
confirmations, the fine print, the parts after the sale. Those are where the
real register shows, because they are where effort is usually not spent.

## 52. Designing for the moment before relief

For services that solve problems, the most important emotional insight is that
the viewer is *in the problem* while looking. They are not admiring; they are
seeking relief.

Design for that state: reduce what they must decide, make the next step
obvious, tell them what happens after they act, remove anything that adds a
decision, and demonstrate that the problem is familiar and solvable. The
emotional target is not excitement. It is *relief that this will be handled*.

---

# Part VIII — Visual Psychology

## 53. Perception is grouping before it is anything else

The visual system organises before it identifies. It divides the field into
figure and ground, clusters things into groups, and finds edges and continuities
— all before conscious recognition.

This means that grouping decisions are perceived *faster* and *more strongly*
than any label. If your spacing groups two things together, the viewer perceives
them as related no matter what the text says. Structure outranks content in the
first read.

## 54. Gestalt principles as working tools

These describe how grouping happens. Each is directly usable.

- **Proximity.** Things near each other are perceived as a group. The strongest
  and most useful grouping tool; it needs no visible elements. Most grouping
  problems are proximity problems: elements are equidistant from things they
  belong with and things they do not.
- **Similarity.** Things that look alike are perceived as related — same size,
  colour, shape, or treatment. Use it to link things that are separated in
  space. Beware of accidental similarity implying relationships that do not
  exist.
- **Continuity.** The eye follows lines and continues along paths. Alignment
  exploits this: aligned items form a perceived line and are read as a
  sequence. A break in continuity is noticed immediately.
- **Closure.** The mind completes incomplete shapes. This is why an element can
  be cropped by an edge and still be understood — and why cropping is a strong
  device: the completion happens in the viewer's head, which is engaging.
- **Common region.** Things inside a shared boundary are grouped, even if
  distant. This is what boxes and background panels do. Powerful but loud —
  prefer proximity when it will do the job.
- **Common fate.** Things that move together are grouped. Relevant to motion:
  elements that animate in unison are perceived as one unit, and elements that
  animate separately are perceived as separate, which can contradict your layout.
- **Figure and ground.** The mind separates subject from background. Ambiguous
  figure-ground is uncomfortable; it is a common defect when a background is too
  busy or contrast too low, and the discomfort is felt as the design being
  "hard to look at" without a nameable cause.

## 55. Preattentive attributes

A small set of visual properties are processed before attention — meaning they
are found instantly and effortlessly, regardless of how many other items are
present. These include colour, size, orientation, motion, and enclosure.

The practical consequence is that *one* item differing in a preattentive
attribute will be found instantly. Two or three will still be found. Many will
not — the effect collapses as soon as the differing items become a group of
their own.

This is the perceptual basis for the one-thing rule, and it explains why
emphasis is a limited resource: preattentive pop-out only works against a
uniform background of everything else.

## 56. The classical laws, and their limits

Several well-known principles are useful if understood narrowly and misleading
if generalised.

- **Targets that are larger and closer are faster to hit.** Straightforwardly
  true, and the reason primary actions should be substantial and placed where
  the hand or eye already is. Screen edges and corners are effectively larger
  than they appear, because movement can overshoot into them.
- **More options take longer to choose between.** True, and the argument for
  fewer, clearer paths — but the effect is about *decision* time, not
  *scanning* time, and it weakens considerably when options are well
  categorised. Three groups of five is not the same as fifteen.
- **Short-term memory is limited.** Frequently over-applied. It does not mean
  navigation must have a small number of items; it means people cannot *hold*
  many items in mind while doing something else. It is an argument for keeping
  needed information visible rather than requiring recall.
- **People remember the beginning and the end of a sequence best.** Reliable and
  directly applicable to page structure: the strongest and the most important
  content should occupy those positions, and the weakest content belongs in the
  middle.

Use these as pressures, not laws. Each describes a tendency measured under
specific conditions, and design decisions have to account for many pressures at
once.

## 57. Legibility is a perceptual constraint, not a preference

Certain things are simply harder to read, regardless of taste: low contrast
between text and background; very long or very short line lengths; lines set too
tightly or too loosely; large amounts of text in all capitals; light weights at
small sizes; text over busy imagery without separation; justified text with
uneven word spacing.

These are not stylistic disagreements. They measurably slow reading and increase
error, and they exclude viewers with lower contrast sensitivity — a large and
growing group.

The professional position is that legibility is a floor, not a dimension to
trade against aesthetics. A design that is beautiful and hard to read has
failed, because it has failed at the thing text is for. Elegance that requires
illegibility is not elegance; it is a mistake with good taste.

## 58. Colour: value does most of the work

Colour has three properties that behave very differently.

- **Value** (lightness) is what the visual system uses most for structure,
  legibility, and hierarchy. It survives greyscale, poor screens, bright
  sunlight, and colour vision deficiency.
- **Hue** carries association and identity but is perceptually weak for
  structure — hue differences alone are unreliable for conveying importance or
  grouping.
- **Chroma** (saturation) controls energy and attention. Saturated colour is
  attention-grabbing out of proportion to its area, which is why a little goes a
  very long way.

**The consequence.** Build hierarchy in value first, then apply hue. A design
that works in greyscale will work in colour; a design that only works in colour
is fragile and will fail for a meaningful portion of viewers.

Saturated accents should be treated as a scarce budget — a small number of uses
per view. Spending it everywhere is the fastest way to make a design look cheap,
because cheapness is largely the visual signature of uncontrolled saturation.

## 59. Optical adjustment

Mathematically correct is not always perceptually correct, and the eye is the
authority.

Circles must be slightly larger than squares to appear the same size.
Triangles and other pointed shapes need optical rather than geometric centring.
Type set at the same measured size in different faces appears different sizes.
Equal spacing around an element with uneven internal weight looks unequal.
Large type needs proportionally tighter spacing than small type to look equally
spaced.

The general principle: **measure with the eye, adjust to the eye.** When
something is technically correct and looks wrong, it is wrong. This is not
imprecision; it is precision about the right thing.

## 60. Cognitive load

Every element on a screen costs the viewer something: it must be perceived,
categorised, and dismissed or attended to. Elements that carry no information
still cost — they are noise that must be filtered.

This is the strongest argument for restraint, and it is a functional argument
rather than an aesthetic one. Removing an unnecessary element does not merely
look cleaner; it measurably reduces the work of using the thing.

**Operational consequence.** For every element, ask what it does. "It fills the
space" is not a function. "It balances the composition" is a real function.
"It looks nice" is a real function only if the design's job includes looking
nice in that place — which it sometimes does, and often does not.

---

# Part IX — Judgment

## 61. Critiquing your own work

The core skill is manufacturing distance. Judgment requires seeing the work as a
viewer, and the maker cannot do that naturally, because the maker knows what
everything is for.

The following techniques manufacture that distance. Use them deliberately.

- **Squint.** Blur the composition until detail disappears and only masses of
  light and dark remain. What dominates? Is it what should dominate? This is the
  fastest hierarchy test that exists, and it also reveals whether the
  composition has any structure at all.
- **Greyscale.** Remove colour. Does the hierarchy survive? If the design
  collapses, the hierarchy was carried entirely by hue and it is fragile.
- **Shrink.** View it small. Small viewing is close to how it is actually
  perceived in the first moment. Only the true hierarchy survives shrinking.
- **Invert the order.** Read the page bottom to top. Weaknesses in flow become
  obvious when the familiar sequence is broken.
- **Read only the large text.** As described earlier: this is what most people
  will actually receive.
- **Remove the best part.** Identify the element you are most pleased with and
  imagine it gone. If the design collapses, everything else is under-designed.
  If it survives comfortably, the element may be decoration.
- **Wait.** Distance in time is the most effective and the least available.
  Where it is possible, a gap before reviewing reveals things nothing else does.

## 62. The diagnostic questions

Run these against any composition before considering it finished.

1. What is seen first, and is that correct?
2. Can I state, in one sentence, what this section is arguing?
3. If I removed the decoration entirely, would this still work?
4. Is anything here that has no job?
5. Are the groupings created by space consistent with the actual relationships?
6. How many distinct alignment lines are there, and can that number be reduced?
7. Does the emphasis budget go to the things that matter, or is it spread?
8. Would this survive being used for a different business? *(If yes, it is too
   generic.)*
9. Does the emotional register match the viewer's actual state?
10. Does the page have shape, or is it a flat sequence of equivalent blocks?
11. Is there one thing here that only this project could have?
12. What is the weakest part, and am I avoiding it because it is hard?

That last question is the one that separates competent work from good work.
There is almost always a part the designer knows is weak and is hoping nobody
notices. Someone notices.

## 63. Knowing when it is finished

Not when there is nothing left to add. When there is nothing left to remove
without losing something necessary.

Practical signals that work is finished:

- Every element can be justified in terms of its job.
- The hierarchy survives squinting, greyscale, and shrinking.
- The skim layer alone makes the argument.
- Nothing feels arbitrary in the important decisions.
- Further changes feel like *changes* rather than *improvements*.

That last one is the reliable signal. When you begin trading one adequate
solution for another adequate solution, the work is done and further effort is
churn.

## 64. Common failure modes

A catalogue, for rapid recognition:

- **The template.** Familiar shape applied regardless of content. Signature: it
  would work for any business.
- **The tie.** Multiple elements competing for dominance. Signature: the eye
  ping-pongs.
- **The uniform grid over non-uniform content.** Signature: the layout
  contradicts the actual importance of the items.
- **Decoration as substitute.** Signature: strip the effects and nothing
  remains.
- **The over-emphasised page.** Everything bold, coloured, or shadowed.
  Signature: exhausting, and no single thing is memorable.
- **The unpaced page.** Identical section rhythm throughout. Signature:
  feels endless regardless of actual length.
- **Claim without evidence.** Signature: the viewer finishes knowing nothing
  concrete.
- **Register mismatch.** Signature: the design feels subtly inappropriate and
  viewers do not trust it without knowing why.
- **The accidental alignment.** Many near-but-not-quite alignments. Signature:
  reads as careless even when every element is individually fine.
- **Novelty without reason.** An unusual choice that cannot be defended.
  Signature: memorable for the wrong reason.
- **Motion for its own sake.** Animation applied because it is available.
  Signature: the page feels busy and slow, and the motion communicates nothing.
- **The unresolved ending.** Page stops rather than concludes. Signature:
  viewers reach the bottom and do nothing.

## 65. When to break every rule in this document

All of the above describes the reasoning that usually produces good results.
None of it is binding when a specific situation demands otherwise, and a
designer who cannot break a rule when the problem calls for it is following
rules rather than designing.

The condition for breaking a rule is that you can state what the rule normally
protects against, and why that protection is unnecessary or harmful here. That
is the difference between breaking a rule and not knowing it.

Rules broken from knowledge look deliberate. Rules broken from ignorance look
like errors. Viewers can tell, reliably, and cannot say how.

---

# Part X — Practice

## 66. The order of operations

Design decisions constrain each other, so the order in which they are made
matters enormously. Making them in the wrong order produces work that has to be
unpicked, or — more often — work that is quietly compromised because an early
arbitrary decision was never revisited.

A workable order:

1. **Understand.** Content, audience, claim, obstacle, constraints. No visual
   decisions yet.
2. **Direct.** The spine, in one sentence, plus the refusals.
3. **Structure.** What sections exist, in what order, and what each is *for*.
   Still no visual decisions — this is an argument being sequenced.
4. **Hierarchy.** Within each section and across the page: what is first,
   second, and subordinate.
5. **Composition.** Arrangement, space, rhythm, alignment, the shape of the
   page.
6. **Type.** Scale, weight, and the relationships between levels.
7. **Colour.** Value structure first, then hue, then accent — applied to a
   design that already works without it.
8. **Detail.** Refinement, optical adjustment, the small decisions.
9. **Motion.** Last, and only where it does a job that stillness cannot.
10. **Subtract.** A deliberate removal pass. Something always goes.

The most common ordering error is starting at step six or seven — choosing
typefaces and colours before knowing what the page is arguing. Those choices then
constrain everything upstream, and the result is a design organised around an
arbitrary aesthetic decision rather than around its purpose.

## 67. What to decide first, and what to leave

**Decide early:** the spine; the structure and sequence; what dominates; the
overall density and register; the one or two distinctive moves that will
recur.

**Leave late:** exact colour values; specific decorative treatments; motion;
micro-spacing; anything that can be changed without disturbing anything else.

The test for whether something belongs early is whether changing it later would
force other things to change. If it would, decide it now. If it would not, defer
it — deferring low-consequence decisions preserves freedom and prevents the
common failure of a design being shaped by a choice that never mattered.

## 68. Recovering a design that is not working

When something is wrong and the cause is unclear, work through this sequence.
It is ordered by likelihood and by leverage.

1. **Check the hierarchy.** Squint. If nothing dominates, that is the problem,
   and it is the problem most of the time. Fix by subtraction before addition.
2. **Check the grouping.** Are the spaces telling the truth about relationships?
   Unequal internal and external spacing is a very common and very invisible
   defect.
3. **Check the alignment count.** Too many distinct lines produces a specific
   unfocused feeling that resists all other fixes.
4. **Check the emphasis budget.** Count the emphasised elements. If more than
   two or three per view, that is the problem.
5. **Check the density.** Is the register matched to the substance? Both
   directions of mismatch feel wrong in ways that are hard to name.
6. **Check the pacing.** Is the space distributed according to what needs
   convincing, or evenly?
7. **Check the direction.** Can you still state the spine? Has the work drifted
   from it section by section? Drift is gradual and each step is defensible,
   which is why it is hard to see.
8. **Remove the most recent additions.** Problems frequently arrive with the
   last three things added, which were added to fix something that was really a
   hierarchy problem.

If all of these check out and it is still wrong, the structure is probably
wrong — the sections themselves, or their order. That is expensive to fix and it
is why structure is decided before anything visual.

## 69. A closing note on the reader of this document

You will be asked to produce work quickly, often without a brief, often with
thin content, and often by someone who will accept the average without
complaint. The average is always available and always sufficient to avoid
criticism.

The reasoning in this document is slower. It requires deciding things before
making them, holding constraints that cost you locally effective moves, and
removing work you have already done. It will frequently produce something that
looks less immediately impressive than a polished template, and is better.

The difference between design and assembly is not skill or tooling. It is
whether the decisions were made for reasons particular to the problem. Every
technique in the documents that follow — layout, motion, colour, components,
section patterns — is a way of executing decisions. This document is about
making them.

Make them deliberately. Make them from the specific situation. Make fewer of
them, and make each one count. Then take something away.
