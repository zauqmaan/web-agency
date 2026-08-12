# 02 — Layout & Composition

## About this document

Document 01 covered how to think. This one covers where to put things.

It is the longest document in the handbook because layout is where the largest
number of decisions live, and because layout is the level at which most
machine-generated design fails. Not colour — colour is usually adequate. Not
typography — typography is usually adequate. Layout, because layout is where
*meaning becomes structure*, and structure is the thing that has to be reasoned
about rather than sampled.

Everything here assumes the reasoning in 01: that you have a spine, that you
know what dominates, that emphasis is a budget, that space is a material, and
that the page is experienced over time. If you have not decided those things,
this document will only help you arrange an argument you have not made.

**A note on what is not here.** There is no implementation in this document —
no properties, no markup, no framework vocabulary. That is deliberate and it is
not squeamishness. Layout thinking that begins from implementation produces
layouts shaped by what is easy to build, and what is easy to build is what
everyone builds. Decide the composition as a composition. Implementation is a
later, separate, and much smaller problem.

---

# Part I — What Layout Is

## 1. Layout is a system of relationships in space

A layout is not a set of positions. It is a set of *relationships* that happen
to be expressed as positions.

When you place two elements near each other, you are not positioning them — you
are declaring that they are related. When you make one wider than another, you
are ranking them. When you align a group along a shared edge, you are declaring
them a set. The viewer reads all of this before reading a word, and believes it
more readily than any label, because structural claims are perceived as facts
about the world rather than as assertions.

This is the source of the most consequential layout error: arranging elements
into a pleasing pattern that makes claims about the content the content does not
support. The pattern was chosen for its appearance; the claims came along for
free; nobody checked them.

**The first question of layout is therefore not "what looks good here?" but
"what is true about these things, and what arrangement states that truth?"**

## 2. The three jobs

Every layout does exactly three things. If you can name how a layout does each,
you understand it. If you cannot, you are decorating.

**It ranks.** It says which of these things matters most, second, and least.
Rank is expressed through area, position, isolation, and contrast against
neighbours.

**It groups.** It says which things belong together and which do not. Grouping
is expressed almost entirely through relative distance — the space *within* a
group must be visibly smaller than the space *around* it, and when this is
violated the grouping is simply wrong regardless of what else is done.

**It paces.** It says how fast to move, where to slow down, where the argument
changes gear. Pacing is expressed through interval, density, and the variation
of both across the length of the page.

Rank, group, pace. Most layout defects are a failure of one of the three, and
naming which one is usually enough to find the fix.

## 3. Structure derives from content shape

This is the most useful working principle in the entire document.

Before choosing a layout, describe the *shape* of the content — not what it
says, but what kind of set it is:

- **Equal peers.** Several things of genuinely equivalent weight. *(A grid is
  honest here.)*
- **One and its supporters.** A dominant item plus subordinates. *(A grid lies
  here. This needs asymmetry.)*
- **A sequence.** Things with an inherent order. *(This needs a track, a
  progression, a numbering — not a grid.)*
- **A pair in tension.** Before and after, us and them, problem and solution.
  *(This needs a split or an opposition.)*
- **A hierarchy of categories.** Groups containing items. *(This needs nesting
  and visible grouping, not a flat set.)*
- **A single statement.** One thing, no companions. *(This needs isolation and
  space, not a container.)*
- **An accumulation.** Many small things whose meaning is their quantity.
  *(This needs density and repetition — a wall, a mosaic, a list.)*
- **A narrative.** Content whose order carries meaning across time. *(This needs
  a timeline or a staged progression.)*

Almost every layout failure in generated design traces to a mismatch here:
content of one shape rendered in the layout of another. Ten services with three
flagged important is *one-and-supporters*, twice over — it is not a uniform
grid, and rendering it as one destroys information that was present in the data.

**The procedure.** Name the content shape first. Let it propose the layout
family. Only then choose within that family on aesthetic grounds. Aesthetics
should decide between valid options; it should not select the family.

## 4. The order of layout decisions

Layout decisions constrain each other, so sequence matters:

1. **Page shape.** What is the arc of the whole page? Where does it build, turn,
   and resolve?
2. **Section inventory and order.** What blocks exist and in what sequence.
3. **Section shapes.** For each, what content shape is it, and therefore what
   layout family?
4. **Rank within each section.** What dominates here.
5. **The grid or spatial system.** The shared alignments everything will use.
6. **Placement and proportion.** Actual arrangement.
7. **Rhythm across sections.** Intervals, alternation, density variation.
8. **Breaks.** Where the system is deliberately violated, and why.
9. **Depth and layering.** What sits in front of what.
10. **Responsive recomposition.** How this becomes a different composition at
    other widths.

Working out of order is possible but expensive. In particular, choosing the grid
before knowing the content shapes is how uniform grids end up applied to
non-uniform content — the grid was decided, so everything became grid-shaped.

---

# Part II — The Substrate: Grid, Space, Balance

## 5. What a grid is actually for

A grid is a set of shared alignment positions that many independent elements can
refer to, so that they feel like one system rather than a collection of
individually placed things.

It buys three things:

- **Coherence.** Repeated alignments read as intention. The eye learns the
  positions once and then processes everything faster.
- **Speed of decision.** Fewer arbitrary choices. Where does this go? On the
  grid.
- **Flexibility with consistency.** Content of different lengths and kinds can
  share a structure without being identical.

It costs one thing, and the cost is large: **a grid will accept content it should
refuse.** An even grid makes an assertion of equivalence. If the items are not
equivalent, the grid has told the viewer something false, and they will believe
it.

## 6. Column logic

Think of columns as a vocabulary of widths rather than as containers.

A twelve-unit division is conventional because it subdivides many ways — halves,
thirds, quarters, sixths — which lets one system express many proportions.
Systems with fewer divisions are more rigid and often more striking, because
rigidity forces bolder proportions. A four-unit system permits only quarters and
halves, which means every arrangement is emphatic.

What matters is not the number but the *relationships it makes available*.
Before adopting a division, ask which proportions you need: is this page built
on halves and thirds, or on a dominant-plus-margin logic, or on a strict
repeating measure?

**The asymmetric column system.** Not all columns need to be equal. A system of
one wide column and one narrow one — used consistently, with content assigned to
whichever is appropriate — produces a strong editorial character that equal
columns cannot. The narrow column becomes a place for annotation, captions,
metadata, secondary claims; the wide column carries the argument. This single
device transforms a generic page into an editorial one.

## 7. The measure, and why it governs more than you expect

The measure is the width of a text column. It is the most under-considered
dimension in layout and it constrains everything around it.

Too wide and the eye loses its place returning to the next line; reading becomes
effortful in a way readers experience as boredom rather than as difficulty. Too
narrow and the reading rhythm fragments, hyphenation increases, and the text
feels twitchy.

There is a comfortable band, and the practical consequence is that **a full-width
page cannot contain full-width text.** Something must constrain the measure:
a narrower content column, a sidebar, a multi-column arrangement, or a
deliberate indent. Layouts that ignore this produce lines so long that the body
copy is effectively unread — and when body copy is unread, all the argument in
it is lost, and the page is carried entirely by headings it was not designed to
be carried by.

## 8. Modular thinking

Beyond columns, a grid can divide vertically as well, producing a field of
modules — a mesh rather than a set of tracks.

Modular systems are the substrate of the strongest editorial and bento layouts,
because they let elements occupy *areas* of different proportions while
remaining on a shared system. A photograph two units wide and three tall, a
quote spanning four units, a data block occupying one — all irregular, all
aligned.

The discipline that makes modular systems work: **the number of distinct module
sizes in use should be small.** Three or four sizes produces variety with
coherence. Ten sizes produces a mess that happens to be aligned.

## 9. When to break the grid

A grid is a convention you establish so that departures from it mean something.
A layout that never departs is orderly and, over a long page, monotonous. A
layout that departs constantly has no grid.

Break it when:

- **One item genuinely outranks the system.** The single most important element
  on a page can earn a position the grid does not offer.
- **The content itself is an exception.** A pull quote, a full-bleed image, a
  moment of pause.
- **The page needs a change of gear.** A break at a structural transition marks
  the transition better than a heading does.

Rules for breaking:

- **Break decisively.** A small departure reads as an error. If an element
  leaves the grid, it must leave it far enough that no viewer wonders whether it
  was meant to.
- **Break rarely.** One or two per page. Frequency destroys the meaning of the
  break.
- **Return afterwards.** The system must reassert itself, or the break was not a
  break — it was the beginning of chaos.

## 10. Negative space is the primary material

Space is not what remains after the elements are placed. It is the thing you are
shaping; the elements are what define its edges.

This inversion is the single largest difference between amateur and professional
composition. Amateurs arrange objects and accept the leftover gaps. Professionals
shape the gaps and accept the resulting object positions.

Practical consequences:

- **Look at the shapes of the gaps.** Are they simple and deliberate, or
  accidental and irregular? Awkward negative shapes make a layout feel wrong even
  when every element is correctly placed.
- **Space should be unequal on purpose.** Equal space everywhere means no
  grouping information is being transmitted. Deliberate inequality is what makes
  space communicate.
- **Trapped space is a defect.** Space enclosed between elements with nowhere to
  go feels stagnant. Space should connect to other space, or open to an edge.

## 11. Macro and micro space

Two different instruments, frequently confused.

**Macro space** is the space between sections, around the content area, and
between major blocks. It controls pacing and perceived quality. Generous macro
space is the single most reliable signal of a considered, expensive design, and
it is the first thing sacrificed under pressure to "fit more in."

**Micro space** is the space inside components — between a heading and its
paragraph, around a label, inside a bounded area. It controls grouping and
legibility. Micro space failures are the ones that make a layout feel amateur
without any single element looking wrong: a caption equidistant from two images,
a heading floating between the section it ends and the one it begins.

**The rule that fixes most micro-space defects:** the space above a heading must
be visibly greater than the space below it. A heading belongs to what follows.
When the spacing is equal, the heading belongs to nothing, and the eye cannot
resolve which content it labels.

## 12. Whitespace is not white and it is not empty

The term misleads. It is not necessarily white — it is any area free of
content, whatever the background. And it is not empty — it is doing work.

Whitespace does four jobs:

- **Separates** groups from each other.
- **Isolates**, conferring importance on whatever it surrounds.
- **Rests** the eye, which is a physiological requirement, not a stylistic
  preference — dense fields without rest are genuinely tiring.
- **Signals**. Large amounts of space communicate confidence and expense,
  because using space is costly and only work that is sure of itself spends it.

The failure mode in both directions:

- **Under-spaced** work feels cheap, anxious, cramped, and hard to parse. It is
  the signature of a design that tried to fit everything.
- **Over-spaced** work feels thin and evasive — as if there is nothing to say.
  Vast space around three words is not confidence if the viewer needed
  information.

The correct amount is a function of the substance behind the page. Generous
space over real content reads as premium. Generous space over nothing reads as
an empty gesture.

## 13. Visual balance

A composition is balanced when it does not feel like it would tip. This is a
real perceptual response and it is worth treating literally: imagine the layout
as a physical object on a fulcrum.

Weight comes from:

- **Area.** Larger occupies more.
- **Value.** Dark is heavier than light. A small dark element balances a large
  pale one.
- **Saturation.** Intense colour is heavy out of proportion to its size.
- **Density.** A tight cluster of small elements is heavy; the same elements
  spread out are lighter.
- **Complexity.** Detailed, textured, or photographic areas are heavier than
  flat ones.
- **Isolation.** An element alone in space carries more weight than the same
  element in a crowd — distance from the fulcrum, exactly as with a lever.
- **Faces and figures.** Anything resembling a face is disproportionately heavy.
  A small photograph of a person will outweigh a large abstract shape.

**Symmetrical balance** distributes weight evenly across an axis. It is stable,
formal, calm, ceremonial, and static. Correct for singular statements —
a single quotation, a confirmation, an announcement. Applied to a whole page it
produces a lifeless, faintly institutional feeling.

**Asymmetrical balance** distributes unequal weights so they resolve anyway. It
is dynamic, editorial, and much harder. It is also what most good layout is,
because it creates direction — the composition has somewhere it is going.

## 14. Asymmetry is a discipline, not an absence

Asymmetry is not "off-centre." It is a specific arrangement in which unequal
elements achieve resolution.

The common failure is asymmetry that has not been balanced: content pushed to
one side with the other side simply empty and inert. That is not asymmetry; that
is a symmetrical layout with a hole in it. Real asymmetry requires the light side
to be doing something — holding tension, providing a counterweight of space,
carrying a small heavy element, or continuing off the edge in a way that implies
mass beyond the frame.

Devices that produce well-resolved asymmetry:

- **Large quiet mass against small loud element.** A wide field of open space
  balanced by a single dense, dark, or saturated item.
- **Optical centring rather than mathematical.** A composition can feel centred
  while being measurably off-centre, and it usually should be — the mathematical
  centre reads as slightly low.
- **Directional content.** A figure looking or moving toward the open side
  balances the composition by giving the space a reason to exist.
- **Edge tension.** An element close to an edge creates tension with that edge,
  which is itself a force in the balance.

## 15. Density fields

Think of a page as having regions of different density, like weather. This is a
more useful mental model than thinking about individual spacing values.

A well-composed page has **variation** in density across its length: dense
passages where substance accumulates, open passages where the argument breathes.
The variation is what creates shape.

A page at uniform density has no shape regardless of what density it chose.
Uniformly dense is exhausting; uniformly open is vacant. Both feel long.

**The procedure.** Sketch the page as a column of grey values — dark where
dense, light where open. If the column is a flat tone, the page has no
composition at the page level. If it has structure — dark, light, dark, very
light, dark — it has a shape, and the shape can be judged.

---

# Part III — Reading Flow

## 16. How the eye actually moves

Not smoothly. Vision proceeds in rapid jumps between fixation points, and almost
all perception happens during the fixations. Between them you are effectively
blind.

Two consequences that matter for layout:

**Only a small area is in sharp focus at any moment.** Everything else is
peripheral — sensitive to contrast, motion, and gross shape, but not to detail
or text. This is why the squint test works: it simulates peripheral vision,
which is what determines *where the eye jumps next*.

**Where the eye jumps next is determined by peripheral information.** The
viewer's next fixation is chosen by high-contrast masses, edges, faces, and
motion sensed at the periphery. You steer the eye by controlling those, not by
controlling what is written.

## 17. The Z pattern

**What it describes.** On a sparse composition, the eye tends to travel from
top-left, across to top-right, diagonally down to bottom-left, and across to
bottom-right — tracing a Z.

**When it is true.** Sparse layouts with few elements and no strong internal
hierarchy: a simple landing composition, a poster, a screen with a handful of
items. It also assumes a left-to-right reading culture.

**When it is false.** As soon as the composition has strong contrast anywhere,
the Z is overridden. A large photograph, a saturated element, a face — any of
these captures the eye regardless of position. The Z is what happens when nothing
else is directing traffic; it is the *default* path, not a *governing* one.

**How to use it.** As a placement heuristic for sparse compositions: identity
top-left, secondary action top-right, primary message across the diagonal,
primary action bottom-right. Its main practical value is the terminal position —
the bottom-right of a sparse composition is where attention naturally comes to
rest, which makes it strong for the action you want taken.

**How it is misused.** Applied as a law to dense pages where it does not
operate, producing a layout arranged in a zigzag for no perceptual reason.

## 18. The F pattern

**What it describes.** On text-heavy content, scanning tends to form an F: a
full-width sweep across the top, a shorter sweep below it, then a vertical
scan down the left edge with progressively shorter forays rightward.

**What it actually means.** The F is not a strategy viewers use — it is the
*residue of failure*. It is what scanning looks like when a page has not given
the eye anything better to do. Viewers fall back to it when headings are
uninformative, when there are no visual anchors, and when the content is an
undifferentiated wall.

**The correct response.** Not to design in an F shape. To *prevent* the F, by
giving the eye landing points: informative headings, pulled quotations,
numerals, images, captions, changes of measure, emphasised phrases. A page with
good anchors is scanned by jumping between anchors, which is far more efficient
and far more likely to deliver the argument.

**The one place the F should inform layout:** the left edge of text is
disproportionately attended in left-to-right cultures. Information placed there
— headings, numbers, labels, icons — is far more likely to be seen than the
same information placed to the right. A layout that puts its navigational
information down the left edge is working with the tendency rather than against
it.

## 19. Entry points, paths, and terminals

Every composition has these whether or not they were designed.

**Entry point.** Where the eye first lands. Determined by contrast, size, faces,
and motion — not by document order. You choose it by making one thing
unambiguously dominant. If you have not chosen, one is being chosen for you,
frequently by a decorative element.

**Path.** The sequence of fixations after entry. Controlled by the arrangement
of secondary contrasts — the eye goes to the next most salient thing that is
near enough to be worth the jump.

**Terminal.** Where attention comes to rest at the end of a passage. This is
where a call to action belongs, and where a summary lands hardest.

**Exits.** Places where attention leaves the page entirely. These are real and
they are usually unintentional: a dense wall with no anchors, a section that
answers nothing the viewer wants to know, a point where the argument stalls.
Identify probable exits and put either an anchor or the action there.

## 20. Reading flow versus visual flow

Two orders exist in every composition. Logical order is the sequence the content
must be understood in. Visual order is the sequence the eye actually takes.

They must agree. When they disagree the viewer experiences a friction they
cannot name — they read the composition twice to understand it once, and
attribute the difficulty to the content.

The classic disagreements:

- A large image placed before the headline that explains it. The image is seen
  first, is uninterpretable, and requires a return trip.
- An action placed above the information that justifies it.
- A caption positioned closer to the following image than to the one it
  describes.
- A number or statistic emphasised so strongly that it is read before the label
  that gives it meaning.

**The check.** Trace the visual path explicitly. Compare it to the order in
which the content makes sense. Where they diverge, either move the element or
change its contrast — changing contrast is usually cheaper and less disruptive.

## 21. Directing the eye

You have more tools than position for controlling flow.

- **Contrast gradients.** The eye moves from high contrast toward the next
  highest. A descending series of contrasts creates a path.
- **Leading lines.** Real or implied lines — an edge, a rule, an aligned series,
  the direction of a photograph's composition — carry the eye along them.
- **Gaze direction.** If a photograph contains a person looking somewhere, the
  viewer looks there too. This is powerful, reliable, and constantly wasted by
  images of people staring straight out at the viewer, which stops flow dead.
- **Implied motion.** Diagonals, arrows, tapering shapes, and objects positioned
  as if in motion all suggest direction.
- **Sequence markers.** Numerals are the most explicit flow control available.
  Numbered items are read in order regardless of layout, which makes numbering a
  way to impose order on an arrangement that would otherwise be ambiguous.
- **Interruption.** A break in an established rhythm arrests the eye. Use
  deliberately as a stop; avoid accidentally, where it stops the eye at something
  unimportant.

## 22. The scan layer

Most viewers do not read; they scan, and read only what the scan promised was
worth it.

This means your layout has two audiences: the scanner and the reader. The scan
layer — everything perceptible without reading body text — must carry the whole
argument by itself. It consists of:

Headings. Numbers. Images. Captions. Emphasised phrases. Labels. Anything large,
dark, saturated, or isolated.

**The test from document 01, restated as a layout instruction:** the scan layer,
read in order, must be a coherent and persuasive argument. If it is a sequence of
generic labels, the layout has failed at its primary job for the majority of
viewers, and no amount of body copy quality will recover it.

Layout implication: **captions are part of the scan layer and are read at very
high rates.** Placing real content in captions — not "our team at work," but the
actual specific fact — is one of the highest-return moves available and is almost
universally neglected.

---

# Part IV — The Section Vocabulary

This part catalogues layout archetypes. Treat them as a vocabulary, not a menu.
Each has a natural content shape, a natural emotional register, and
characteristic ways of failing. Selecting one because it looks good, rather than
because the content shape calls for it, is exactly the error described in §3.

## 23. Hero layouts

The hero is the opening composition. Its job is not to say everything; it is to
orient and to earn the scroll. Heroes fail far more often by trying to contain
the entire pitch than by containing too little.

### 23.1 The full-bleed image hero

A photograph occupying the entire opening area, with text over it.

*Content shape:* a single statement supported by atmosphere.
*Register:* immersive, confident, emotional, cinematic.
*Requires:* a genuinely good photograph with a quiet region for text.

*Fails when:* the photograph is generic stock, which makes the whole page
generic instantly; when the image is busy everywhere and the text needs a heavy
scrim to be legible, at which point you have obscured the image you chose to
feature; when the image says nothing specific about this business.

*Direction:* the image must be doing argumentative work, not atmospheric work.
An image of the actual work, actual place, actual people is worth more than a
better-composed generic one.

### 23.2 The split hero

Content on one side, image on the other.

*Content shape:* a claim plus its evidence, side by side.
*Register:* practical, balanced, commercial, clear.

*Variants that matter:*

- **Even split.** Stable, slightly static. The safest and least interesting.
- **Weighted split**, roughly three-fifths to two-fifths. Substantially better
  than even — one side is clearly the subject and the other clearly the support,
  which is a hierarchy rather than a standoff.
- **Off-axis split**, where the division is not at the page centre and the two
  sides have different internal margins. This is the editorial version and reads
  as designed rather than assembled.
- **Overlapping split**, where the image crosses the division line. Adds depth
  and removes the "two boxes side by side" feeling that afflicts even splits.

*Fails when:* both sides are equally weighted and equally busy, producing a tie;
when the image is decorative rather than evidential; when the text column is so
wide that the measure becomes uncomfortable.

### 23.3 The typographic hero

Type alone, at scale, with space. No image, or only a minimal one.

*Content shape:* a single strong statement.
*Register:* confident, editorial, premium, serious. Very difficult to do badly
*and* very difficult to do well — there is nothing to hide behind.

*Requires:* a statement worth setting at that size. A generic claim rendered
enormous is worse than the same claim set small, because the scale draws
attention to the emptiness.

*Direction:* this is the strongest available signal of confidence, and it is
underused because it feels risky. When the claim is genuinely specific and
genuinely good, use it.

### 23.4 The stacked editorial hero

A small label, a large headline, a supporting line, an action — arranged
vertically with strong scale contrast, occupying a fraction of the width.

*Content shape:* a sequenced argument in miniature.
*Register:* editorial, structured, articulate.

*Direction:* the small label above a large headline is one of the most
consistently effective devices in layout. It gives the eye a starting point at a
small scale, then the drop into the headline delivers impact by contrast. The
label should carry real information — category, credential, promise — not
decorative words.

### 23.5 The layered hero

Multiple planes: background image, mid-ground content, foreground elements that
overlap boundaries.

*Content shape:* rich, multi-part, with a dominant element and supporting
evidence.
*Register:* designed, contemporary, dimensional.

*Fails when:* the layers do not have clear depth relationships and read as
clutter; when overlapping is applied to elements that have no relationship to
each other; when legibility is sacrificed at the overlaps.

*Direction:* layering earns its complexity only if the depth order encodes
meaning — the foreground element should be the thing that matters most, or the
thing that connects this section to the next.

### 23.6 The asymmetric collage hero

Several images of different sizes arranged irregularly, with type threaded
through.

*Content shape:* accumulation — variety, breadth, portfolio.
*Register:* energetic, creative, editorial.

*Fails when:* the arrangement is irregular without being balanced; when the
images are of inconsistent quality, which the arrangement magnifies; when it
becomes a puzzle rather than a composition.

### 23.7 The minimal hero

Very little: a line of type, a small mark, enormous space.

*Content shape:* a single statement, or an invitation to scroll.
*Register:* austere, luxurious, self-assured, or — if unearned — evasive.

*Direction:* this only works if what follows is substantial. A minimal opening
is a promise that the payoff is coming. If the rest of the page is also thin,
the minimal hero reads as having nothing to say.

### 23.8 Choosing a hero

Ask in this order:

1. Is there a genuinely good, genuinely specific image? *If no, do not build a
   hero around an image. Build a typographic or stacked editorial hero.*
2. Is there a single statement strong enough to carry alone? *If yes, consider
   typographic or minimal.*
3. Does the claim need immediate evidence beside it? *If yes, split.*
4. Is the offering about breadth and variety? *If yes, collage.*
5. Is there a stat, credential, or proof that should be visible immediately?
   *If yes, layered or stacked, with the proof as a distinct element.*

**Universal hero rules:**

- One dominant element. Not two. Heroes with a large headline, a large image, a
  bright action, and a floating card produce a four-way tie, and a tie reads as
  noise.
- Do not put the whole argument in it. The hero orients; the page argues.
- The action in the hero is for people already convinced. Most viewers will act
  further down, after evidence. Do not over-invest in hero conversion at the cost
  of hero clarity.
- Leave somewhere to go. A hero that fills the entire opening view with no hint
  of continuation suppresses scrolling. A partially visible next element is worth
  more than any explicit prompt to scroll.

## 24. Split layouts

Beyond the hero, splits are a general-purpose device for content that comes in
pairs.

*Natural content shapes:* claim and evidence; before and after; problem and
solution; description and demonstration; us and them.

**Proportions and what they mean:**

- **Even.** Equal partners. Static, formal. Use when the two things genuinely
  are equals — a comparison, an opposition.
- **Three-to-two.** A subject and its support. The workhorse; more dynamic than
  even and still stable.
- **Two-to-one or steeper.** A subject and its annotation. Editorial, confident.
  The narrow side becomes a margin for metadata, captions, or a secondary voice.
- **Extreme, four-to-one.** The narrow side becomes a vertical accent — a
  spine, a rail, a strip of colour or image. Strong graphic device.

**Vertical splits** — dividing horizontally rather than vertically, so one band
sits over another — are underused and read differently: less like two things
compared, more like a foundation and what stands on it.

**The alternating split** is discussed in §30.

**Failure modes:**

- Both sides busy and equal: a tie, no hierarchy.
- The split line running down the exact centre of a page with equal margins on
  both sides: mechanical, inert, the visual equivalent of a shrug.
- A split whose two halves have no relationship, joined only by adjacency.
- Text column running the full half-width, producing an uncomfortable measure.

## 25. Magazine layouts

Magazine layout means multiple columns of varying width, content of varying
size, and elements that span or interrupt the column structure.

*Natural content shape:* an accumulation of related items of differing
importance — the shape of a homepage that genuinely has a lot to say, or an
index, or a body of work.

**Its defining devices:**

- **Mixed measure.** Not all text is the same width. A wide introduction, then
  narrower columns, then a wide pull quote. Variation in measure creates rhythm
  and signals different kinds of content.
- **Spanning elements.** An image or quote crossing several columns, breaking
  the vertical flow and creating a horizontal event.
- **The feature well.** One item given substantially more area than the others,
  establishing a clear lead.
- **Marginalia.** A narrow secondary column carrying captions, notes, figures,
  or asides — content that comments on the main column rather than continuing
  it.
- **Density variation.** Areas of tight text against areas of open image.

*Register:* substantial, curated, editorial, authoritative. Suggests there is a
lot here and someone has organised it.

*Fails when:* applied to thin content, where the structure implies substance
that is not present; when the column structure is so complex that reading order
becomes ambiguous; when everything spans and there is no baseline column
rhythm to depart from.

*Direction:* magazine layout is the correct answer far more often than it is
used. Most homepages are treated as a stack of full-width bands when their
content is genuinely an accumulation of unequal items — which is exactly what
magazine layout is for.

## 26. Editorial layouts

Editorial layout is the long-form relative of magazine layout: sustained
reading, with structure supporting it.

*Natural content shape:* a narrative or argument of real length.

**Its devices:**

- **A constrained measure** for the primary text, held consistently, with
  everything else arranged around it.
- **Hierarchy of headings** that genuinely nests, so the structure of the
  argument is visible from the shape of the page.
- **Pull quotes** that extract the strongest line and give the eye a landing
  point — and, importantly, that are chosen for content rather than for
  decoration. A pull quote containing a bland sentence is worse than none.
- **Marginal notes and captions** occupying a secondary column.
- **Full-measure interruptions** — an image, a data block, a divider — that
  break sustained text into passages and provide rest.
- **Drop capitals or opening emphasis** to mark beginnings.
- **Deliberate paragraph rhythm**, with variation in length that creates pace.

*Register:* considered, authoritative, unhurried, human.

*Direction:* the key insight is that editorial layout designs the *reading
experience over time*, not the page as an image. The question is not "does this
look good" but "what is it like to read for six minutes." Rest points, landing
points, and variation are the answer.

## 27. Bento layouts

A grid of tiles of *unequal* size — some spanning two units, some one, arranged
into a filled rectangle.

*Natural content shape:* one-and-supporters, repeated. Or: a set with genuine
internal hierarchy where the differences in importance are real.

**Why it works when it works.** It solves the central problem of the uniform
grid: it can express that some items matter more, while retaining the coherence
of a grid system. It is a hierarchy that is also an order.

**What makes a good bento:**

- **Real differences.** The size differences must correspond to actual
  importance differences in the content. Bento applied to equal items is
  arbitrary and reads as decoration.
- **A small number of tile sizes.** Two or three. More produces visual noise.
- **Tiles that tile.** The arrangement should fill its area cleanly. Gaps and
  ragged edges undermine the density that gives bento its character — though a
  single deliberate gap can work as a break.
- **Different internal treatments by size.** A large tile should not simply be a
  small tile scaled up. It should use its extra area differently — an image, a
  larger statement, more supporting detail. If large and small tiles are the same
  card at two scales, the layout is uniform grid with irregular sizing, which is
  worse than either.
- **Rhythm across the grid.** Large tiles distributed rather than clustered, so
  the eye moves.

*Fails when:* it becomes a puzzle of arbitrary rectangles; when tile content is
uniform regardless of size; when it is used because it is fashionable rather
than because the content has hierarchy; when every tile has a border and the
whole becomes a lattice.

*Register:* contemporary, systematic, dense, product-like. Slightly cool.

## 28. Timeline layouts

Any arrangement that expresses sequence explicitly.

*Natural content shape:* a narrative, a process, a history, a method — anything
where order is meaning.

**Variants:**

- **Vertical timeline.** Items down the page connected by a line or implied by
  alignment. Natural for scrolling; the most readable; can become monotonous at
  length.
- **Horizontal timeline.** Items across. Compact and strong on wide screens;
  awkward at narrow ones, where it must become vertical — a recomposition, not a
  reflow.
- **Alternating timeline.** Items alternating either side of a central spine.
  Creates rhythm and uses width well. Can feel mechanical if the alternation is
  perfectly regular and the items are all the same size.
- **Staggered or offset progression.** Items stepping down or across without a
  literal connecting line. Subtler; the sequence is implied by position rather
  than drawn.
- **Milestone emphasis.** Not all points are equal — one or two given
  substantially more weight. This is what turns a list of steps into a story with
  a climax.

**What makes a timeline work:**

- **The connection must be visible but subordinate.** The connecting device is
  scaffolding. If it is more prominent than the content it connects, the layout
  is about its own mechanism.
- **The markers must be legible at a glance.** Numerals are the strongest marker
  because they carry order in themselves.
- **Progression should be perceptible.** Something should change along the
  sequence — position, size, density, colour — so that the arrangement *feels*
  like a progression rather than a repeated block.
- **It must have an end.** A sequence that simply stops is unsatisfying. The
  final item should resolve: a different treatment, an outcome, a conclusion.

*Fails when:* it is applied to content that has no real sequence, which is
common — a set of features presented as steps, misleading the viewer about a
relationship that does not exist.

## 29. Diagonal layouts

Compositions organised around angles rather than horizontals and verticals.

*What diagonals do:* they create direction and tension. A horizontal is at rest;
a diagonal is falling or rising. This makes diagonal composition inherently
energetic, and inherently unstable — which is either the point or the problem.

**Forms:**

- **Angled boundaries between sections.** The most common and the most abused.
  Was novel once; is now a strong marker of a particular era's template
  aesthetic. Use with care, and only when the angle relates to something —
  a photograph's internal diagonal, a directional idea in the content.
- **Diagonal content flow.** Elements arranged along an implied diagonal axis so
  the eye descends across as well as down. Elegant, and much subtler than an
  angled band.
- **Rotated elements.** Individual items set at a slight angle. Effective in
  small doses; reads as informal, physical, hand-placed. Must be decisive — a
  fractional rotation reads as a defect rather than a choice.
- **Diagonal cropping.** Images cut on an angle. Creates dynamism without
  restructuring the layout.

**Rules:**

- **One angle.** Multiple different angles in one composition read as chaos.
  Pick an angle and use it consistently.
- **Relate the angle to something.** An arbitrary tilt is arbitrary. An angle
  that echoes a diagonal in a photograph, or that expresses a directional idea in
  the content, is a decision.
- **Watch the corners.** Angled bands create wedge-shaped spaces that are
  usually awkward and always hard to place content in.
- **Diagonals are loud.** They dominate. Deploy where you want energy and avoid
  where you want calm — a diagonal on a page about reliability contradicts the
  message.

## 30. Alternating layouts

A sequence of split sections whose orientation flips: image left, image right,
image left.

This is the most common structural pattern in commercial layout, and by default
it is dull — the flip is the only variation, and after two flips the viewer has
learned the pattern and stops attending.

**How to make alternation work:**

- **Vary more than the side.** Change the proportion between sections — one
  three-to-two, the next two-to-one. Change the density. Change whether the
  image is contained or bleeds off the edge.
- **Vary the vertical relationship.** Not every pair need be centred against
  each other. Offsetting the vertical alignment between adjacent sections
  produces a stagger that reads as designed.
- **Break the alternation once.** After two or three alternations, a full-width
  section — a quote, an image, a statement — resets attention and makes the
  return to alternation feel deliberate rather than mechanical.
- **Give one section more.** If the sections are genuinely of different
  importance, express it — more area, more space around it, a different
  treatment.
- **Let elements cross the split.** An element overlapping the boundary between
  the two halves breaks the "two rectangles" reading.

If alternation is used without any of these, the result is a page that is
correct, complete, and immediately forgettable — which is the characteristic
output of a template.

## 31. Card systems, and why they usually fail

Cards — bounded, self-contained rectangles containing a small composition each —
are the default for any set of items, and the default is the problem.

**What cards are good for.** Genuinely equivalent items whose boundaries matter:
things that will be individually selected, that come from a set with no
inherent order, and whose contents are heterogeneous enough to need visual
containment.

**What goes wrong:**

- **Uniform cards over non-uniform content.** Discussed throughout: the layout
  asserts equivalence the content does not have.
- **Boxes as a substitute for spacing.** Cards are frequently used to group
  things that could have been grouped by proximity alone. The result is a page of
  outlines — every group has a visible border, and the borders themselves become
  the dominant visual texture, which is a lattice, not a layout.
- **The uniform-height problem.** Cards forced to equal height leave content
  floating in unequal amounts of leftover space, and the leftover space is
  visible and awkward.
- **Card-in-card.** Bounded areas inside bounded areas. Almost always a sign
  that grouping was solved by nesting rather than by spacing.

**Direction:** before using cards, try the same content with no boxes at all,
grouped by space and alignment. It is very often better, quieter, and more
distinctive — precisely because the default is boxes, so the absence of boxes
reads as a decision.

---

# Part V — Depth, Layering, and the Third Dimension

## 32. Layers as an organising idea

A composition can be thought of as a small number of planes at different
apparent distances. Assigning every element to a plane — rather than positioning
them all in one flat field — produces compositions with far more structure.

The useful planes:

- **Background.** Atmosphere, environment, texture, imagery. Sets register.
  Carries no critical information.
- **Midground.** The primary content plane. Where the argument lives.
- **Foreground.** Elements that sit above everything: floating items,
  boundary-crossing elements, the single most important thing.

**The discipline:** each plane should have consistent treatment. Background
elements should be uniformly recessive — lower contrast, less detail, more
diffuse. Foreground elements should be uniformly assertive. When an element's
treatment does not match its plane, depth collapses and the composition reads as
flat clutter.

## 33. Depth cues

The visual system infers depth from a specific set of signals. Knowing them lets
you produce depth deliberately rather than by reaching for shadows.

- **Occlusion.** One thing covering another is the strongest and most primitive
  depth cue, and it costs nothing. The occluder is in front. This single cue
  produces more convincing depth than any amount of shadow.
- **Scale.** Larger reads as nearer, given similar objects.
- **Value and contrast.** Distant things are lower contrast and lighter — a
  perceptual habit borrowed from atmosphere. Reducing contrast is the most
  reliable way to push something back.
- **Detail and texture.** Nearer things carry more detail. Blurring or
  simplifying recedes.
- **Shadow.** Explicit but crude, and heavily overused. A shadow states depth
  rather than creating it, and stated depth without corroborating cues reads as
  a sticker rather than an object.
- **Overlap of type on image.** Type over a photograph places the type in front,
  which immediately establishes two planes.
- **Motion parallax.** Elements moving at different rates during scroll. The
  most convincing depth cue available in a scrolling medium, and the easiest to
  overdo.

**Direction:** prefer occlusion and contrast to shadow. Depth built from
overlap and value has a physical quality; depth built from shadows applied to
flat elements has a stacked-paper quality, which is a legitimate look but a
specific and dated one.

## 34. Overlapping

Elements crossing each other's boundaries.

**What overlap achieves:**

- **Depth**, via occlusion.
- **Connection.** Two elements that overlap are perceived as related more
  strongly than two that merely sit adjacent. Overlap is the strongest available
  statement that things belong together.
- **Frame-breaking**, as discussed in document 01. An element crossing a
  section boundary ties two sections into one experience and signals a decision.
- **Compression of space.** Overlap allows more content in less area without
  crowding, because the overlapping elements share territory.

**Rules:**

- **Overlap must be decisive.** A few units of overlap reads as an alignment
  error. Overlap enough that it is unambiguous.
- **Protect legibility at the overlap.** Where type crosses an image, either the
  image must be quiet there or the type must be separated by a change in value.
  Never rely on the image being quiet in the abstract — check the actual image.
- **Overlap the right things.** The element crossing a boundary should be the
  one that genuinely connects the two areas. Arbitrary overlap is noise with
  extra steps.
- **One or two per page.** Overlap is emphasis; emphasis is a budget.

## 35. Perspective and implied space

Beyond layering, a composition can suggest actual three-dimensional space.

**Devices:**

- **Converging lines** in photography or illustration create depth and direction
  simultaneously. A photograph with strong perspective is a directional device
  as well as an image.
- **Elements angled in space** rather than flat to the picture plane. Powerful,
  and immediately reads as either sophisticated or gimmicky depending on
  execution — the deciding factor is whether the angle is consistent with an
  implied viewpoint.
- **Consistent light.** If elements cast shadows, the light must come from one
  direction. Inconsistent lighting is one of the fastest ways to make a
  composition feel synthetic, and it is very frequently wrong in generated work.
- **A horizon.** Compositions with an implied horizon line acquire a spatial
  logic — things above and below it read differently.

**Direction:** implied perspective is high-risk, high-reward. It is either the
distinguishing feature of a design or the thing that dates it. The safe and
frequently better route is shallow depth — two or three planes, occlusion,
contrast — which reads as considered without committing to an illusion.

## 36. Background composition

Backgrounds are compositions in their own right and are usually treated as
afterthoughts.

**What a background can do:**

- **Set register** through value and texture before anything else is read.
- **Group** — a shared background field is a strong grouping device, stronger
  than a border.
- **Separate** sections from each other, marking structural boundaries without
  a rule or a heading.
- **Create depth** as the rearmost plane.
- **Direct** — a gradient, a large soft shape, or a positioned element can
  point the eye.

**Rules:**

- **A background must stay a background.** If it competes for attention it is
  not a background, it is a foreground element that has been placed behind
  things. Reduce contrast until it recedes.
- **Complexity must be inversely proportional to what sits on it.** Busy
  backgrounds require simple content and vice versa. A detailed background under
  detailed content is unreadable regardless of how good either is alone.
- **Background changes mark structure.** Alternating background values between
  sections is one of the cheapest and clearest ways to give a long page
  navigable structure — but only if the alternation corresponds to real
  structural divisions. Arbitrary alternation is stripes.
- **Beware of full-bleed decoration.** Large decorative shapes behind content
  are the most common form of decoration-as-substitute. If removing the
  background shape improves the composition, it was noise.

---

# Part VI — The Page as a Whole

## 37. Section rhythm

A page is a sequence of sections, and the sequence has a rhythm whether or not
it was composed.

The variables:

- **Section height.** Tall sections read as significant and slow; short sections
  read as transitional and fast.
- **The interval between sections.** Large gaps read as chapter breaks; small
  gaps read as continuation.
- **Internal density.** Dense sections feel substantial and effortful; open
  sections feel like rest.
- **Width behaviour.** Sections that run edge to edge versus sections held
  within a narrower column. Alternating these is one of the strongest rhythm
  devices available.
- **Value.** Light and dark sections alternating.

**The default failure:** every section the same height, the same interval, the
same density, the same width behaviour, the same internal structure of
centred-heading-then-content. This produces a page that feels endless and
undifferentiated regardless of its actual length, and it is the single most
recognisable characteristic of generated layout.

**The fix is variation with logic.** Not random variation — variation that
corresponds to the argument. The section that carries the most important
evidence should be the tallest, densest, or most distinct. The transitions
between phases of the argument should have the largest intervals.

## 38. Alternation strategies

Systematic ways of producing variation across a page:

- **Value alternation.** Light, dark, light. Simple, effective, immediately
  legible as structure.
- **Width alternation.** Contained, full-bleed, contained. Produces a strong
  breathing rhythm.
- **Density alternation.** Dense, open, dense. The most sophisticated and least
  used.
- **Orientation alternation.** Vertical stacking, then horizontal arrangement.
- **Media alternation.** Type-led, image-led, data-led, type-led.
- **Register alternation.** Assertive, quiet, assertive — using scale and
  contrast rather than content.

**The rule:** pick one or two alternation strategies and apply them across the
page. Applying all six produces a page where every section differs from its
neighbours in every way, which is not rhythm — it is incoherence.

## 39. Page shape

Every page should have an arc, and the arc should be describable.

Some arcs:

- **The build.** Starts quiet, accumulates, culminates. Good for persuasion,
  where evidence accumulates toward a decision.
- **The statement and elaboration.** Opens at maximum impact, then unpacks.
  Good when the claim is genuinely strong and the audience is sceptical rather
  than unaware.
- **The problem and resolution.** Opens with tension, resolves into calm. Good
  for services addressing distress — and the visual resolution matters: the page
  should literally become calmer, more open, quieter toward the end.
- **The catalogue.** Consistent rhythm throughout, structured for scanning
  rather than reading. Correct for reference content and wrong for persuasion.
- **The narrowing.** Opens broad and general, progressively narrows to a single
  action. Structurally satisfying and underused.

**The test:** describe your page's arc in one sentence. If the honest
description is "sections in a stack," it has no shape, and adding sections will
not give it one.

## 40. Transitions between sections

The joins are where pages usually go slack. Sections are designed; the moments
between them are left to happen.

**Kinds of transition:**

- **The hard break.** Background value changes, large interval. Says: new
  chapter. Use at genuine structural divisions, sparingly.
- **The soft continuation.** Small interval, same background, related content.
  Says: still the same idea.
- **The overlap.** An element crossing the boundary. Says: these two things
  belong to each other. The strongest and most designed-looking transition
  available.
- **The bridge.** A small element between two sections — a statistic, a line, a
  quotation — that concludes one and introduces the next.
- **The change of gear.** A short, differently-structured section between two
  long ones. Functions as a paragraph break at page scale.

**Direction:** the transitions carry more of the "designed" quality of a page
than the sections do. Two ordinary sections joined thoughtfully read better than
two clever sections butted together.

## 41. The fold, correctly understood

The idea that content must fit above an arbitrary line is obsolete. People
scroll, reliably, without being told to.

What remains true is subtler and more important:

- **The first view sets expectations** for the entire page. What is visible
  initially determines whether the rest is read at all.
- **The first view should imply continuation.** A composition that resolves
  completely within the initial view suppresses scrolling, because it looks
  finished. Something partially visible at the lower edge is a stronger scroll
  prompt than any explicit indicator.
- **Attention declines with depth**, unevenly. There is a well-known drop after
  the first view, then a recovery as committed readers continue. Place content
  accordingly: the least important material belongs in the middle, not the end.
- **The end is attended.** People who reach the bottom are the most engaged
  audience on the page. Treating the bottom as a dumping ground wastes the
  highest-intent viewers.

---

# Part VII — Responsive Composition

## 42. Responsive design is re-composition, not reflow

This is the central point of this part, and it is where most generated layout
fails most completely.

The naive model treats narrow widths as the same layout, squeezed: columns
become rows, everything stacks in source order, sizes shrink proportionally. The
result is technically functional and compositionally dead — every relationship
that made the wide layout work has been destroyed, and nothing has replaced
them.

The professional model treats each width as *a different composition of the same
content, with the same hierarchy and the same argument*. What is preserved is
the meaning. What changes is the arrangement expressing it.

**The question is never "how does this layout fit?" It is "what is the best
composition of this content at this width?"**

## 43. What survives, what changes, what dies

**Survives at every width:**

- Hierarchy. What is most important stays most important.
- Grouping. Things that belong together stay together.
- Sequence. The order the argument is made in.
- Register. The emotional tone.

**Changes across widths:**

- Arrangement. Side-by-side becomes stacked, or becomes something else entirely.
- Proportion. Scale relationships compress at narrow widths — the ratio between
  a headline and body text that works on a wide screen is often too extreme on a
  narrow one.
- Density. Narrow widths need proportionally more space between elements and
  less within them.
- Emphasis mechanism. Something emphasised by isolation on a wide screen may
  need to be emphasised by weight or colour on a narrow one, because there is no
  room for isolation.

**Dies at narrow widths, and should be designed to die gracefully:**

- Side-by-side comparison. Two things cannot be compared at a glance in a
  vertical stack. If comparison is the point, the narrow-width composition needs
  a genuinely different solution — a table, a toggle, an interleaved
  arrangement — not a stack.
- Deliberate asymmetry. There is no room for it; asymmetric layouts become
  centred or left-aligned stacks and lose their tension.
- Complex overlapping. Overlap requires space around it.
- Diagonal composition. Angles across a narrow column are steeper and read
  badly.
- Bento arrangements. A bento reduced to one column is a list of differently
  sized boxes, which is worse than a list.
- Timeline alternation. Alternating either side of a spine has no room to
  alternate.

**The consequence:** each of these needs an *intentional* narrow-width
composition, designed as its own thing. That is the work. Skipping it is the
defect.

## 44. Which direction to design from

Designing from narrow outward forces prioritisation: at the narrowest width
there is only room for what matters, so hierarchy must be decided honestly. The
risk is that the wide composition becomes a stretched version of the narrow one
— stacked content in a wider column, which wastes the width.

Designing from wide inward produces richer wide compositions but frequently
produces narrow ones that are afterthoughts.

**The practical answer:** decide hierarchy and content at the narrow end, where
it must be honest. Then compose at the wide end as a genuine composition. Then
return and compose the narrow end properly rather than accepting the stack. The
narrow composition is a design problem, not a fallback.

## 45. Breakpoints are editorial decisions

A breakpoint is not a device size. It is the width at which the current
composition stops being the best composition.

You find it by asking, at increasing widths, whether the arrangement is still
right: is the measure still comfortable, is the whitespace still purposeful, has
the composition become a narrow column of content in a wide empty field?

That last symptom is extremely common and is the signature of a layout designed
only for narrow widths: at large sizes the content sits in the middle with vast
inert margins, and the design has stopped using its space.

**Direction:** at wide widths, ask what the extra space is *for*. Options: a
wider measure (up to the comfortable limit); a second column of secondary
content; larger imagery; more generous margins used deliberately as an editorial
device; a genuinely different arrangement. Doing nothing with the space is the
one wrong answer.

## 46. Proportion and density across widths

Two adjustments that are almost always needed and almost always forgotten:

**Scale contrast compresses.** A ratio between heading and body that reads as
confident on a wide screen reads as shouting on a narrow one, where the heading
occupies a much larger proportion of the visible field. Narrow widths need
gentler ratios.

**Spacing does not scale linearly.** Space between sections should remain
generous relative to content at narrow widths, but space inside components
should tighten. The overall effect is that narrow layouts want *more* separation
between things and *less* padding within them — the opposite of naive
proportional scaling.

## 47. Touch, reach, and physical context

Narrow widths are usually held in a hand, which introduces physical constraints
that are compositional, not technical:

- The comfortable reach region is the lower and central portion of a held
  screen. Primary actions placed at the top are physically awkward.
- Touch targets must be large enough to hit without precision, which means
  narrow-width layouts need more space around interactive elements than wide
  ones — again, the opposite of proportional scaling.
- Content adjacent to interactive elements needs separation, or accidental
  activation follows.
- Viewing distance is closer, so text can be proportionally smaller — but
  ambient conditions are worse, so contrast should be higher.

## 48. What responsive failure looks like

Recognise these:

- **The stack.** Everything in one column in source order, hierarchy flattened.
- **The shrink.** Wide composition scaled down, text too small, spacing
  proportionally too tight.
- **The island.** Narrow content column stranded in a wide empty field at large
  sizes.
- **The reflow that reorders.** Elements landing in an order that contradicts
  the logical sequence — a caption before its image, an action before its
  justification.
- **The abandoned device.** An overlap, break, or asymmetry that was the
  distinguishing feature of the wide layout, silently discarded at narrow widths
  with nothing replacing it, leaving the narrow composition generic.

That last one matters most. If the distinctive quality of a design exists only at
one width, the design is distinctive only for some viewers. The character must be
expressed at every width, through whatever devices that width permits.

---

# Part VIII — Judgment

## 49. Layout diagnostics

Run these on any composition.

- **Squint.** Only masses of value remain. Is there a clear dominant mass? Does
  the grouping read correctly? Does the page have structure at this level?
- **The grey column.** Reduce the whole page to a vertical strip of density
  values. Does it have shape, or is it flat?
- **Count the alignment positions.** List distinct horizontal and vertical
  positions where things begin. A long list is the most common cause of a
  layout feeling unresolved.
- **Check the gaps.** Are the negative shapes deliberate? Is space trapped
  anywhere?
- **Check heading attachment.** Is every heading closer to what it labels than
  to what precedes it?
- **Trace the path.** Where does the eye enter, go, and rest? Does that match
  the logical order?
- **Read the scan layer.** Does it argue by itself?
- **Remove all boxes.** Does grouping survive on spacing alone? If yes, the
  boxes were unnecessary.
- **Delete the largest element.** Does the composition collapse entirely? Then
  everything else is under-designed.
- **Substitute the content.** Would this layout work for a different business
  with different content? If yes, the layout is not derived from the content.

## 50. Layout failure catalogue

- **The uniform grid over non-uniform content.** The most consequential layout
  error there is. Symptom: the layout contradicts the actual importance of the
  items.
- **The band stack.** A page as a vertical series of full-width sections, each
  centred heading over centred content. Symptom: endless, undifferentiated,
  immediately recognisable as unconsidered.
- **The tie.** Multiple co-dominant elements. Symptom: the eye ping-pongs.
- **The lattice.** Everything in a box; borders become the dominant texture.
- **The trapped gap.** Awkward enclosed negative space. Symptom: feels wrong,
  cause invisible.
- **Alignment sprawl.** Many near-but-distinct alignments. Symptom: careless
  feeling with no identifiable fault.
- **The floating heading.** Equal space above and below a heading. Symptom:
  ambiguous grouping.
- **Measure failure.** Text lines too long. Symptom: body copy simply is not
  read, and nobody reports it.
- **Decorative asymmetry.** Off-centre without counterweight. Symptom: looks
  unbalanced rather than dynamic.
- **The unmotivated diagonal.** An angle relating to nothing.
- **Depth without cues.** Shadows applied to flat elements with no occlusion or
  contrast support. Symptom: stickers.
- **The pattern that never breaks.** Perfect regularity over a long page.
  Symptom: correct, complete, forgettable.
- **The abandoned narrow composition.** Wide layout distinctive, narrow layout
  generic.

## 51. Choosing a layout: the procedure

When facing a section and unsure what to do:

1. **Name the content shape.** *(§3.)* Equal peers, one-and-supporters,
   sequence, pair, hierarchy, single statement, accumulation, narrative.
2. **Let the shape propose a family.** Grid for peers. Asymmetry or bento for
   one-and-supporters. Timeline for sequence. Split for pairs. Magazine for
   accumulation. Isolation for a single statement.
3. **Check the register.** Does this family match the emotional tone the page
   requires? A bento is cool and systematic; a magazine layout is warm and
   curated; a timeline is procedural. If the family fights the register, choose
   the next-best family.
4. **Check against the neighbours.** Does this section differ enough from the
   ones before and after? Two adjacent sections in the same family is usually a
   missed opportunity for rhythm.
5. **Check the spine.** How does this specific arrangement express the page's
   organising idea? If it does not, this is where the page will go slack.
6. **Decide the break.** Is this the section that departs from the system? Only
   one or two sections should be.
7. **Compose narrow.** Decide the narrow-width composition now, not later. If it
   cannot be composed well, the family is wrong.

## 52. A closing note

Layout is where the difference between design and assembly is most visible,
because layout is where the decisions are structural and cannot be papered over.
A page can survive mediocre colour and unremarkable type. It cannot survive a
structure that contradicts its content, and no amount of surface quality will
disguise it.

The recurring theme of this document has been a single instruction stated many
ways: **let the content's actual shape determine the structure.** Uniform grids
for non-uniform sets, band stacks for arguments with arcs, alternating splits
for content that is not a pair — these are all the same error, which is
selecting a shape before examining what is being shaped.

The corrective is not more layout patterns. It is the habit of describing the
content honestly before arranging it, and then arranging it to say what is true.

Everything else in this document is vocabulary for doing that well.
