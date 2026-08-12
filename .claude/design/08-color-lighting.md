# 08 — Color & Lighting

## About this document

Everything visible is light. Colour is what light does when it reaches a
surface, and an interface is a set of surfaces arranged under an implied light.
Designers who think in *palettes* produce lists of colours that coexist.
Designers who think in *light* produce interfaces that have atmosphere, depth,
and a sense of physical place — which is most of what separates premium work
from adequate work.

This document treats colour as a light problem throughout. That framing is what
makes value structure, material behaviour, shadow logic, and atmosphere one
subject rather than five.

**Boundaries with earlier documents.** 01 established the *principle* that value
does the structural work; this document gives the method. 04 established
backgrounds and textures as *identity* devices; this document treats them as
*optical* devices — depth, atmosphere, and light behaviour. Where they touch,
they are different axes on the same decision.

**No colour codes appear here.** Colours are described perceptually — hue,
value, chroma, temperature — because a specification in those terms transfers to
any brand, and a hex list does not.

---

# Chapter 1 — Colour Philosophy

## Principle

Colour communicates before content is read, and it communicates whether or not
it was designed to. Its job is to **support comprehension** — to make hierarchy
visible, meaning consistent, and atmosphere appropriate. Anything beyond that is
decoration.

## Why It Matters

The emotional judgement a viewer forms in the first fraction of a second comes
mostly from value and colour: whether the page feels expensive or cheap, calm or
urgent, clinical or warm, trustworthy or not. That judgement then filters
everything read afterward. A palette that contradicts the message argues against
it in a channel the viewer processes faster than language.

Colour also carries the largest share of the *system* signal. A coherent palette
applied consistently reads as an organisation that is organised. An arbitrary one
reads as work assembled by people who were not talking to each other.

## The Three Questions

Every colour decision answers one of three questions. Knowing which one is being
answered prevents most palette failures.

1. **What must be felt?** The atmospheric question. Answered by the dominant
   values and temperature of the page — the largest areas, which set the mood.
2. **What must be found?** The navigational question. Answered by the accent and
   by contrast placement — the small areas that carry attention.
3. **What must be read?** The legibility question. Answered by tonal separation
   between text and its ground. Non-negotiable, and it outranks the other two.

Conflicts resolve in reverse order: legibility beats findability beats mood.

## Operational Rules

1. **Build the design in value first.** Establish hierarchy in greyscale, then
   apply hue. A design that works without colour will work with it; one that only
   works in colour is fragile.
2. **Colour must be redundant.** Any information carried by hue must also be
   carried by value, position, size, or label — for colour-blind viewers, poor
   screens, printing, and bright ambient light.
3. **Every colour has one meaning.** A hue used for the primary action must not
   also appear as decoration. Consistency of meaning is what makes colour
   navigational.
4. **Saturation is a budget.** Intense colour draws attention out of all
   proportion to its area. Spend it in a small number of places per view.
5. **Neutrals do the work.** Most of a premium interface is neutral. Colour is
   punctuation.
6. **Test by removal.** Convert to greyscale. If hierarchy survives, the
   structure is sound. If it collapses, the colour was compensating for a
   structural failure.

## Decision Framework

```
Making a colour decision:

Which question is this answering?
  FEEL   → it concerns large areas. Work in value and temperature.
  FIND   → it concerns small areas. Work in saturation and contrast.
  READ   → it concerns tonal separation. Non-negotiable; fix first.

Is the information carried by hue alone?
  YES → add a second carrier. Value, position, or label.

Is this the third saturated element in the view?
  YES → reduce one. The budget is spent.

Does the design still work in greyscale?
  NO → the structure is weak. Fix hierarchy, not colour.
```

## Common Mistakes

- **Palette-first design.** Choosing colours before hierarchy exists, then
  arranging the design around them.
- **Colour compensating for structure.** Using hue to create emphasis that
  composition failed to produce.
- **Hue-only information.** Status, category, or state indicated by colour alone.
- **Meaning drift.** The accent used for actions in one place and decoration in
  another.
- **Saturation everywhere.** No hierarchy, and a cheap appearance.

## Best Practices

- Design in greyscale until the hierarchy is settled, then introduce hue.
- Assign each colour a written meaning before using it.
- Keep a running count of saturated elements per view; three is usually the
  ceiling.

## Design Checklist

- [ ] Hierarchy was built in value before colour was applied.
- [ ] The design survives greyscale conversion.
- [ ] No information is carried by hue alone.
- [ ] Each colour has one documented meaning.
- [ ] Saturated elements are few per view.
- [ ] Legibility was resolved before mood.

---

# Chapter 2 — Colour Psychology

## Principle

Hue carries association, but **value and saturation modulate that association
more powerfully than hue itself.** A pale desaturated red is not urgent; a deep
saturated blue is not calm. Treating hue as the carrier of meaning is the most
common error in applied colour psychology.

## Why It Matters

Colour associations are real, reasonably consistent within a culture, and
routinely over-applied. Designers select a hue for its stated meaning and then
saturate or lighten it into a completely different register, producing a palette
that says the opposite of what was intended.

## The Hues

**Blue.** Competence, calm, distance, reliability, cleanliness.
*Deep and desaturated:* institutional, professional, secure — the most reliable
trust register available. *Bright and saturated:* technological, generic,
strongly associated with software products. *Pale:* clinical, cold, sometimes
weak.
*Caution:* blue is the category default for trust, which makes it safe and
unmemorable. Its overuse is the reason so many professional sites look alike.

**Green.** Safety, growth, nature, permission, health.
*Deep and desaturated:* established, natural, stable. *Bright:* environmental
claims, freshness, and — in interfaces — success and go-ahead. *Muted sage or
olive:* organic, considered, premium-natural.
*Caution:* green reads as an environmental claim whether or not one is intended.
Do not use it as a primary unless the claim is true.

**Red.** Urgency, alarm, energy, importance, appetite.
*Deep and desaturated:* traditional, authoritative, heritage. *Bright and
saturated:* alarm, error, urgency, and at scale, aggression.
*Caution:* the highest-risk hue. Large red areas raise arousal involuntarily,
which is wrong for anyone already anxious. As a small accent it is unmatched for
directing attention.

**Orange.** Warmth, activity, approachability, affordability.
*Saturated:* energetic, informal, and strongly associated with value-priced
offerings. *Burnt or earthy:* craft, warmth, materiality.
*Caution:* saturated orange rarely reads as premium. Useful precisely because it
is friendly without the alarm of red.

**Yellow.** Attention, optimism, caution.
*Saturated:* warning, hazard, high visibility. *Pale or sandy:* warmth, light,
softness.
*Caution:* yellow has the poorest legibility of any hue against white and the
strongest hazard association against black. Both limit its use severely.

**Purple.** Distinction, imagination, luxury, and — in deep values — authority.
*Deep and desaturated:* rich, considered, quietly expensive. *Bright:* creative,
contemporary, and heavily associated with a particular era of technology
branding.
*Caution:* purple is rarely a category default, which makes it a cheap route to
differentiation where it fits the register.

**Grey.** Neutrality, system, restraint, professionalism.
*Warm greys:* human, comfortable, editorial. *Cool greys:* technical, clinical,
distant.
*Note:* the temperature of the greys sets the entire atmosphere of an interface,
and it is the single most under-considered decision in most palettes.

**Black.** Authority, sophistication, weight, finality.
*Pure black:* harsh on screens, and rarely correct for large areas or body text.
*Near-black with a hue cast:* the professional choice — softer, richer, and
consistent with an implied light.
*Caution:* black is the default luxury signal and therefore an unremarkable one.

**White.** Clarity, space, cleanliness, honesty.
*Pure white:* bright, clinical, and harsh in dark viewing conditions.
*Off-white with warmth:* editorial, comfortable, paper-like.
*Note:* the choice between pure and tinted white determines whether an interface
feels clinical or humane, and costs nothing.

**Neutral palettes.** Restricted to greys, off-whites, and near-blacks with a
single accent. The most reliable premium register available: it forces hierarchy
into value and composition, where it belongs, and it never dates.

## Registers and Their Colour Requirements

- **Trust:** deep, desaturated, cool. Low chroma throughout. One accent.
- **Urgency:** high contrast, one saturated element. Not a saturated *palette* —
  urgency comes from contrast against calm, not from overall intensity.
- **Professionalism:** neutral-dominant, restrained chroma, systematic
  application.
- **Safety:** light grounds, cool neutrals, high legibility, no alarm hues at
  scale.
- **Luxury:** very low chroma, deep or very light values, extreme restraint,
  minimal accent.
- **Calm:** low contrast overall, cool or neutral temperature, generous light
  values, no saturation.
- **Confidence:** strong value contrast, few hues, decisive accent placement.

## Operational Rules

1. **Modulate before assigning.** Decide value and chroma before deciding hue.
2. **Never select a hue for its dictionary meaning alone.**
3. **Set grey temperature deliberately.** It governs atmosphere more than the
   accent does.
4. **Avoid pure black and pure white** for large areas; use near-values with a
   consistent cast.
5. **Do not use green as primary** unless an environmental claim is intended.
6. **Reserve red for genuine alarm** or use it only as a small accent.
7. **Check the category default** and decide deliberately whether to meet it.

## Decision Framework

```
Choosing a hue family:

What register is required?
  Trust / clinical      → cool blues, blue-greys, neutrals.
  Natural / health      → muted greens, warm neutrals.
  Authority / heritage  → deep desaturated reds, near-blacks, warm neutrals.
  Warmth / accessibility→ oranges, warm neutrals.
  Distinction           → deep purples, unusual neutrals, unexpected accents.
  Premium restraint     → neutrals only, one accent.

What is the category default?
  → Meeting it is safe and forgettable. Breaking it is the cheapest available
    differentiation, provided the register still fits.

Is the visitor anxious?
  → Reduce chroma. Raise value. Avoid red and yellow at scale.
```

## Common Mistakes

- **Hue chosen for its stated meaning**, then saturated into a different one.
- **Green used decoratively** in a category with no environmental claim.
- **Large red areas** in categories where visitors arrive anxious.
- **Pure black and white** for large surfaces.
- **Neutral temperature unconsidered**, producing an accidental atmosphere.
- **Category default adopted unexamined.**

## Best Practices

- Write the register first, then derive value and chroma, then choose hue.
- Decide grey temperature explicitly and apply it to every neutral.
- Where the category has a dominant hue, consider an adjacent one at the same
  register.

## Design Checklist

- [ ] Register was defined before hue.
- [ ] Value and chroma were set deliberately, not inherited from a swatch.
- [ ] Grey temperature is consistent and intentional.
- [ ] No pure black or pure white at scale.
- [ ] Alarm hues are absent or reserved for genuine alarm.
- [ ] The category default was considered and decided on.

---

# Chapter 3 — Brand Colour Systems

## Principle

A colour system is a set of **roles**, not a set of swatches. Each role has one
job, and every use of colour maps to a role. Systems fail when colours are chosen
for appearance and then assigned jobs afterward.

## Why It Matters

Role-based systems scale: new components inherit correct colour automatically
because the role already exists. Swatch-based systems drift, because every new
situation is a fresh aesthetic decision, and fresh decisions accumulate into
incoherence.

## The Roles

**Primary.** The brand's carrying colour. Appears in identity, key surfaces, and
occasionally in interactive elements. It should be a value that works as both a
large field and a small mark — a constraint that rules out most bright hues.

**Secondary.** A supporting colour used for large surfaces that need to differ
from the primary — alternate bands, deep panels, footer regions. Often a deeper
or shifted version of the primary rather than a different hue.

**Accent.** The attention colour. Reserved for the next step and for key
evidence. This is the single most abused role: an accent used decoratively
ceases to function as an accent, and there is then no way to direct attention at
all.

**Neutrals.** The largest part of the system. A scale of at least five steps
from near-white to near-black, all sharing one temperature. Most of the interface
is built from these.

**Success, warning, danger.** Semantic colours with fixed meanings. They must be
distinguishable from the brand palette — a brand whose primary is green cannot
use green for success without ambiguity — and must never be used decoratively.

**Background.** The base surface. Its value sets the entire atmosphere: light
grounds read open and honest; dark grounds read focused and dramatic.

**Surface.** Planes sitting above the background — panels, cards, raised areas.
Distinguished from the background by a small value step, not by a border, in
most systems.

**Interactive.** The colours of things that respond: links, controls, focus
indication. These must be visually distinct from static content and consistent
across every context. A colour used for links must not appear on non-interactive
text anywhere.

## Proportion

The system's proportions matter as much as its members. A workable default:

- **Neutrals: the large majority of the visible area.**
- **Primary and secondary: a modest share**, concentrated in identity and in
  structural bands.
- **Accent: a very small share** — a few percent of visible area at most.

Premium registers push neutrals higher and accent lower. Consumer and energetic
registers permit more colour, but the accent proportion should still remain
small; what changes is the primary's share, not the accent's.

## Hierarchy Through Colour

Colour creates hierarchy through three mechanisms, in descending reliability:

1. **Value contrast against the surrounding field.** Robust and works
   everywhere.
2. **Saturation against desaturation.** Very strong, very limited in supply.
3. **Hue difference alone.** Weak, unreliable, and inaccessible. Never use it as
   the sole mechanism.

## Operational Rules

1. **Define roles before colours.**
2. **Every colour in use maps to a role.** A colour with no role is a leak.
3. **One accent.** A second accent halves the effectiveness of the first.
4. **Semantic colours never appear decoratively.**
5. **Neutrals share one temperature.**
6. **Surface separation by value step**, not by border, unless the system's
   separation method is borders.
7. **Interactive colour is exclusive to interactive elements.**
8. **Five or six neutral steps** — enough for depth, few enough to be
   distinguishable.

## Decision Framework

```
Assigning a colour:

What is it doing?
  Carrying identity            → primary
  Filling a large alternate area → secondary
  Directing attention to an action or key evidence → accent
  Everything structural        → neutrals
  Communicating state          → semantic
  Indicating interactivity     → interactive

Is it doing more than one of these?
  → Split it. One colour, one job.

Is this the second accent?
  → Reject. Reduce the first's usage instead if emphasis is insufficient.

Does the palette exceed roughly six distinct hues including semantics?
  → Too many. Consolidate.
```

## Common Mistakes

- **Swatch-first systems** with roles assigned afterward.
- **Two accents.**
- **Accent used decoratively**, destroying its navigational function.
- **Semantic colours clashing with brand colours.**
- **Mixed neutral temperatures.**
- **Too many neutral steps**, none distinguishable from its neighbours.
- **Interactive colour appearing on static text.**

## Best Practices

- Write the role table before selecting any colour.
- Count accent instances per view; more than two or three means the budget is
  overspent.
- Derive the secondary from the primary rather than introducing a new hue.

## Design Checklist

- [ ] Roles were defined before colours.
- [ ] Every colour in use maps to a role.
- [ ] Exactly one accent.
- [ ] Semantic colours are distinct from brand colours.
- [ ] Neutrals share one temperature.
- [ ] Interactive colour is exclusive.
- [ ] Total distinct hues are few.

---

# Chapter 4 — Contrast

## Principle

Contrast is the mechanism by which every visual distinction is made. Accessibility
requirements are the **floor**, not the goal: a design that merely passes
minimum ratios can still have no hierarchy, no focus, and no depth.

## Why It Matters

Contrast determines where the eye lands, what is read first, what is grouped
with what, and how far things appear from the viewer. It is the most powerful
tool available and the most frequently spent uniformly — applied at the same
level everywhere, which produces a page where everything is equally emphatic and
therefore nothing is.

## The Contrast Types

**Value contrast.** Light against dark. The most robust: it survives greyscale,
poor screens, bright sunlight, and colour vision deficiency. All structural
hierarchy should be built here.

**Saturation contrast.** Intense against muted. Extremely strong per unit of
area, which is why a single saturated element in a desaturated field dominates
absolutely. Limited supply; spend carefully.

**Temperature contrast.** Warm against cool. Subtle, atmospheric, and highly
effective for depth — warm advances, cool recedes.

**Hue contrast.** Different colours at similar value. Weak for hierarchy,
unreliable for accessibility, useful for categorisation only when supported by
another mechanism.

**Area contrast.** A small element against a large field. Isolation is a form of
contrast and costs no colour at all.

**Textural contrast.** Detailed against plain, photographic against flat.
Separates categorically rather than by degree.

## The Five Jobs

**Visual focus.** The highest-contrast point in a view is where the eye lands.
This must be chosen, not inherited. If the highest-contrast element is
decorative, the composition has directed attention at nothing.

**Reading hierarchy.** Text contrast should step down through levels: primary
text at full separation, secondary at reduced, tertiary at further reduced.
Three levels is usually enough; more become indistinguishable. Body text must
never sit at a reduced level for aesthetic reasons — reduced-contrast body copy
is the single most common legibility failure in contemporary design.

**Action emphasis.** The primary action should be the highest-contrast
interactive element in its view, and visibly higher than the secondary. Where
both actions sit at similar contrast, the hierarchy has not been stated.

**Information grouping.** A shared background value groups more quietly and
more strongly than a border. Contrast between groups should exceed contrast
within them — the same principle as spacing, applied to tone.

**Depth.** Higher contrast advances; lower contrast recedes. This is the primary
mechanism of Chapter 10.

## The Contrast Budget

High contrast is finite in the same way saturation is. A view with many
high-contrast elements has no focal point.

**A workable distribution per view:** one element at maximum contrast; two or
three at high; everything else at moderate or low. If more than three elements
are competing at the top, the composition will read as noisy regardless of its
arrangement.

## Operational Rules

1. **Build structural hierarchy in value contrast.**
2. **One maximum-contrast element per view.**
3. **Body text at full separation, always.**
4. **Three text contrast levels maximum.**
5. **Group by shared value before reaching for borders.**
6. **Never rely on hue contrast alone.**
7. **Accessibility ratios are the floor**; design well above them for body text.
8. **Contrast between groups exceeds contrast within groups.**

## Decision Framework

```
Setting contrast:

Is this body text?
  → Maximum practical separation. No aesthetic reduction. Ever.

Is this the primary action?
  → Highest interactive contrast in the view, visibly above the secondary.

Is this supporting or metadata?
  → Reduced, but still comfortably legible. Two steps down at most.

Is this decorative?
  → Very low. It must never compete with content.

Is this creating depth?
  → Reduce contrast to recede; raise it to advance.

Are three or more elements competing at high contrast?
  → Reduce all but one.
```

## Common Mistakes

- **Low-contrast body text.** The most damaging and most fashionable error.
- **Uniform contrast** across a whole page.
- **Decorative elements at high contrast**, capturing attention pointlessly.
- **Primary and secondary actions at equal contrast.**
- **Too many text levels.**
- **Borders used where a value step would group more quietly.**
- **Passing minimums treated as sufficient.**

## Best Practices

- Squint at the composition; the elements that remain visible are the
  high-contrast set. Verify that it is the intended set.
- Reduce contrast on everything decorative before raising it on anything
  important.
- Check body text separation under bright ambient conditions, not only on a
  calibrated display.

## Design Checklist

- [ ] Structural hierarchy is carried by value.
- [ ] One maximum-contrast element per view.
- [ ] Body text is at full separation.
- [ ] No more than three text contrast levels.
- [ ] Primary and secondary actions differ visibly.
- [ ] No decorative element outranks content.
- [ ] Group contrast exceeds within-group contrast.

---

# Chapter 5 — Lighting Philosophy

## Principle

Every interface implies a light source, whether or not anyone decided on one.
Deciding on it — direction, quality, temperature, intensity — is what produces
coherent depth, believable materials, and the sense that the surfaces belong to
one physical space.

## Why It Matters

Perceived quality in digital work is largely a lighting phenomenon. The
difference between an interface that feels expensive and one that feels cheap is
usually not the palette; it is whether shadows, gradients, highlights, and
photography agree about where the light is coming from.

Inconsistent lighting produces a sense of wrongness the viewer cannot locate.
They report the design as "off" or "synthetic," and the cause is that the visual
system has detected physically impossible surfaces.

## The Lighting Model

Four decisions constitute a lighting model. They are made once and applied
everywhere, including in photography selection.

**Direction.** Where the light comes from. Overhead and slightly forward is the
conventional and safest choice, because it matches the physical world. Whatever
is chosen, every shadow, every gradient, and every photograph must agree with it.

**Quality.** Hard or soft. Hard light produces sharp shadows, high contrast, and
drama — industrial, energetic, severe. Soft light produces diffuse shadows,
gentle gradients, and calm — premium, clinical, humane.

**Temperature.** Warm or cool. Warm light reads as human, domestic, inviting.
Cool light reads as clinical, technical, precise. This decision affects the
neutrals, the shadows, and the photography grade simultaneously.

**Intensity.** How much separation exists between lit and unlit. Low intensity
produces flat, calm, editorial surfaces. High intensity produces dramatic,
sculptural ones.

## The Lighting Vocabulary

**Natural light.** Directional, slightly warm, with soft falloff. Reads as
honest, real, documentary. The default for categories where authenticity matters.

**Soft light.** Diffuse, low-contrast, minimal shadow. Reads as premium, calm,
clinical. The most broadly useful quality in interface work.

**Directional light.** A clear source producing consistent falloff across
surfaces. Creates form and depth. The basis of any convincing three-dimensional
impression.

**Ambient light.** Non-directional fill. Prevents unlit areas from going flat
and dead. In practice this is what keeps shadowed regions from reading as holes.

**Rim light.** A bright edge where a surface turns away from the viewer.
Separates a form from its background elegantly, and is the most sophisticated
separation device available. Effective in dark registers particularly.

**Glow.** Emitted rather than reflected light. Suggests energy, activity, or
technology. Heavily overused; reads as dated and as compensating for a weak
composition when applied broadly.

**Reflection.** Light returning from a surface. Communicates material — glossy,
metallic, wet. Requires consistency with the light direction or it destroys the
illusion it was meant to create.

**Highlight.** The brightest point where light strikes most directly.
Small, sharp highlights read as hard materials; broad soft ones read as matte.

**Shadow.** The absence of light. Covered fully in Chapter 6.

**Atmosphere.** Light interacting with the space between surfaces — haze, glow
falloff, gradient in the air rather than on an object. Creates depth and mood
simultaneously, and is the most under-used lighting device in interface work.

## Operational Rules

1. **Declare the lighting model before designing surfaces.**
2. **One direction, everywhere**, including in photograph selection.
3. **One quality.** Do not mix hard and soft shadows.
4. **One temperature**, applied to neutrals, shadows, and image grading.
5. **Shadows are never pure black.** They carry the ambient and the surface
   colour beneath.
6. **Highlights match the light temperature.**
7. **Glow only where emission is meaningful** — never as decoration.
8. **Photography must match the model** or be graded to match it.

## Decision Framework

```
Choosing a lighting model:

What register is required?
  Premium / clinical / calm   → soft, low intensity, cool or neutral.
  Documentary / authentic     → natural, moderate intensity, slightly warm.
  Industrial / energetic      → hard, high intensity, cool.
  Editorial / human           → soft, low intensity, warm.
  Dramatic / focused          → directional with strong falloff, dark register.

Is depth required?
  YES → directional plus ambient. Direction alone produces dead shadows.

Is the material claim glossy or matte?
  GLOSSY → sharp highlights, visible reflection.
  MATTE  → broad soft highlights, no reflection.

Is glow being considered?
  → Does something emit light in the concept? No → do not use it.
```

## Common Mistakes

- **No declared model.** Shadows and gradients that disagree.
- **Mixed directions.** The fastest signal of assembled work.
- **Mixed hard and soft shadows.**
- **Pure black shadows**, which read as holes rather than as shade.
- **Glow as decoration.**
- **Photography lit differently from the interface.**
- **Directional light with no ambient**, producing dead, flat shadow regions.

## Best Practices

- Write the four-decision model down and treat it as binding.
- Tint shadows with the surface beneath and the ambient temperature.
- Use rim separation instead of borders in dark registers.
- Grade all photography to the declared temperature.

## Design Checklist

- [ ] Direction, quality, temperature, and intensity are declared.
- [ ] One light direction throughout, including photography.
- [ ] Shadow quality is uniform.
- [ ] Shadows are tinted, never pure black.
- [ ] Highlights match light temperature.
- [ ] Glow is meaningful or absent.
- [ ] Ambient fill prevents dead shadow regions.

---

# Chapter 6 — Shadow Systems

## Principle

A shadow states a spatial relationship: this surface is above that one, by this
much. Shadows used for any other reason — to add interest, to separate things
that are not stacked, to make an element look finished — are noise with a
performance cost.

## Why It Matters

Shadow is the most abused element in interface design because it is the easiest
to add and appears to improve almost anything on first inspection. The result is
interfaces where everything floats, which means nothing floats, and the depth
information the shadows were meant to carry has been destroyed by its own
ubiquity.

## The Six Purposes

**Depth.** Establishing that surfaces occupy different planes. The fundamental
purpose; everything else derives from it.

**Elevation.** Communicating *how far* above. This requires a small set of
defined elevation levels — typically two or three — each with a consistent
shadow treatment. Arbitrary shadow values destroy the elevation language.

**Focus.** Raising one element above its neighbours to draw attention. Effective,
and limited to one element per view.

**Separation.** Distinguishing a surface from a background of similar value.
Legitimate, but usually better solved with a value step, which is quieter.

**Interaction.** Indicating response — a raised state on hover, a pressed state
on activation. See 05. This is shadow's most useful and least abused role.

**Hierarchy.** Higher elevation reading as more important. Works only if
elevation is used consistently; otherwise it is decoration that resembles
hierarchy.

## The Shadow Specification

A correct shadow system has:

**Two or three elevation levels.** Resting, raised, and floating. More levels are
not distinguishable and produce arbitrary variation.

**A consistent direction**, matching the lighting model. Every shadow offsets
the same way.

**A paired structure.** Real shadows have two components: a tight, darker
contact shadow close to the object, and a broad, softer ambient shadow further
out. A single-component shadow reads as a sticker. This is the single largest
quality difference between amateur and professional shadow work.

**Tint, not black.** Shadows carry the colour of the surface receiving them and
the ambient light. A pure black shadow over a coloured surface is physically
impossible and reads as such.

**Falloff proportional to elevation.** Higher elements cast larger, softer,
lighter shadows — not larger and darker. The most common error is increasing
opacity with elevation, which reads as heavier rather than higher.

## Alternatives to Shadow

Before using shadow, consider:

- **Value step.** A surface slightly lighter or darker than its background
  separates cleanly and quietly.
- **Space.** Separation by distance, which costs nothing and adds nothing.
- **Rim light.** An edge highlight, particularly effective in dark registers.
- **Border.** Explicit and flat, appropriate in systems whose separation method
  is borders.

Shadow should be reserved for genuine elevation. Using it as a general
separation device is what produces the floating-everything interface.

## Operational Rules

1. **Two or three elevation levels only.**
2. **One direction, matching the lighting model.**
3. **Paired shadows** — contact plus ambient.
4. **Tinted, never black.**
5. **Higher means larger and softer, not darker.**
6. **One focus elevation per view.**
7. **Never mix shadow with border** for the same separation job.
8. **Static elements at rest need no shadow** in most systems.

## Decision Framework

```
Should this have a shadow?

Is it genuinely above another surface?
  NO → no shadow. Use value, space, or border.
  YES → continue.

How far above?
  Slightly (resting card)   → level one.
  Clearly (menu, popover)   → level two.
  Above everything (modal)  → level three.

Is it responding to interaction?
  YES → elevation change on hover or press. This is shadow's best use.

Does it already have a border doing the same job?
  YES → remove one. They are alternative solutions.

Is the shadow being added to make it look finished?
  → Remove it. Fix the composition.
```

## Common Mistakes

- **Everything shadowed.** Depth information destroyed by ubiquity.
- **Single-component shadows.** The sticker effect.
- **Pure black shadows.**
- **Darker with elevation** instead of larger and softer.
- **Arbitrary values.** Many similar-but-different shadows.
- **Shadow plus border** solving one problem twice.
- **Mixed directions.**

## Best Practices

- Build the elevation set once, with paired components, and use only those
  values.
- Tint every shadow with the ambient temperature and the underlying surface.
- Try a value step first; adopt shadow only when genuine elevation exists.

## Design Checklist

- [ ] Two or three elevation levels, defined once.
- [ ] All shadows share one direction.
- [ ] Shadows are paired: contact plus ambient.
- [ ] Shadows are tinted, not black.
- [ ] Higher elevation is larger and softer, not darker.
- [ ] No element has both shadow and border for the same job.
- [ ] Resting elements are mostly unshadowed.

---

# Chapter 7 — Surface Materials

## Principle

A material is defined by **how it responds to light**. Choosing a material means
deciding its reflectivity, its texture at the micro scale, and how sharply it
transitions from lit to unlit. Document 04 covered materials as identity claims;
this chapter covers their optical behaviour.

## Why It Matters

Material consistency is what makes an interface feel like a single fabricated
object rather than a collage. A surface that reflects like metal beside one that
absorbs like paper, both lit from the same source, reads as two different worlds.

Materials also carry register: the same layout in glass, in paper, and in
concrete produces three entirely different products.

## The Materials and Their Light Behaviour

**Glass.** Transmits and refracts. Blurs what is behind, catches a bright edge
where it turns, and carries a faint surface reflection.
*Register:* contemporary, layered, technological, light.
*Cost:* legibility, when the content behind is busy. Requires a value shift
behind text to remain readable.

**Matte.** Absorbs and scatters. Broad soft highlights, no reflection, gentle
falloff.
*Register:* calm, premium, honest, quiet. The safest and most broadly useful
surface, and the one most often skipped in favour of something more visible.

**Metal.** Reflects directionally. Sharp narrow highlights, visible gradient
across the surface, cool cast.
*Register:* engineered, precise, industrial, cold.

**Paper.** Fine fibrous scatter, warm cast, slight irregularity, no reflection.
*Register:* editorial, traditional, crafted, permanent, human.

**Concrete.** Coarse scatter, uneven micro-texture, strong shadow retention in
its irregularities.
*Register:* solid, industrial, permanent, unrefined.

**Fabric.** Soft directional scatter with a woven micro-pattern; light falls off
gradually and unevenly.
*Register:* warm, domestic, tactile, comfortable.

**Stone.** Dense scatter with mineral variation, cool cast, hard edges.
*Register:* permanent, institutional, natural-authoritative.

**Organic.** Irregular scatter following natural growth patterns.
*Register:* living, environmental, imperfect, calm.

**Minimal.** No material at all — flat planes with no implied surface
properties.
*Register:* systematic, digital, honest about being a screen. Legitimate and
frequently the right answer.

**Premium.** Not a material but a treatment: very subtle material cues, extremely
restrained, detectable only on close attention. Achieved through slight
gradients, tinted shadows, and a barely-present grain rather than through
obvious surface effects.

## Restraint

One material family per project. A second appears only as a deliberate accent
with a stated reason.

Material intensity should sit at the threshold of perception. If a viewer notices
the material as a feature rather than as a property of the surface, it is too
strong. This is the same rule as texture intensity in 04, applied to light
response rather than to grain.

## Operational Rules

1. **One material family.**
2. **Material must agree with the lighting model.** Glossy materials need a
   defined light to reflect; matte materials need soft light to read as matte.
3. **Intensity at the threshold of perception.**
4. **Never place text on a material surface that competes with it.**
5. **Glass requires a value shift behind text.**
6. **Material must be consistent at every scale.** A grain that coarsens on
   larger surfaces reads as two materials.
7. **Minimal is a legitimate choice.** Do not add material to appear
   sophisticated; restraint reads as more sophisticated.

## Decision Framework

```
Choosing a material:

What is the register?
  Premium / calm          → matte, or minimal with subtle cues.
  Editorial / traditional → paper.
  Technical / engineered  → metal or minimal.
  Solid / protective      → concrete or stone.
  Contemporary / layered  → glass, sparingly.
  Warm / domestic         → fabric.
  Environmental           → organic.

Is text sitting on it?
  YES → reduce material presence to near-zero in that region.

Is the material visible as a feature?
  YES → too strong. Reduce.

Is a second material being considered?
  → Only as a deliberate accent, with a stated reason.
```

## Common Mistakes

- **Multiple materials.** Immediate incoherence.
- **Material too strong**, becoming a feature.
- **Glass over busy content**, destroying legibility.
- **Material contradicting the lighting model** — reflections with no light
  source.
- **Inconsistent scale.**
- **Material added to signal quality**, which achieves the opposite.

## Best Practices

- Default to matte or minimal; both are quiet, robust, and rarely wrong.
- Where glass is used, place a value shift behind any text on it.
- Keep material intensity constant regardless of surface size.

## Design Checklist

- [ ] One material family.
- [ ] Material agrees with the lighting model.
- [ ] Intensity is at the threshold of perception.
- [ ] Text regions have reduced material presence.
- [ ] Scale is consistent across all surfaces.
- [ ] The material claim matches the register.

---

# Chapter 8 — Gradients

## Principle

A gradient represents **light falling across a surface** or **atmosphere between
surfaces**. Gradients that represent neither are decoration, and decorative
gradients date faster than almost any other visual device.

## Why It Matters

Used as light, a gradient adds dimension and makes a flat plane read as a real
surface. Used as decoration, it signals a specific era and a specific level of
craft. The difference between the two is almost always the amount of hue shift:
light-derived gradients shift mostly in *value*; decorative ones shift in *hue*.

## The Types

**Linear.** A directional transition. Represents light falling across a plane.
The direction must match the lighting model — a gradient lightening toward the
bottom under an overhead light is physically wrong and reads as such.

**Radial.** Emanating from a point. Represents a light source or a focus. Useful
for creating a subtle centre of attention without adding an element.

**Mesh.** Multiple colour points blended into a soft field. Atmospheric and
contemporary. Strongly period-associated and therefore risky; requires a reason
beyond fashion.

**Layered.** Several gradients at different scales and opacities producing a
complex field. Can be genuinely sophisticated; can also become mud. Requires that
each layer be individually subtle.

**Ambient.** A very slight overall shift across a large area, barely perceptible.
Prevents large flat surfaces from reading as dead. The most useful and least
noticed gradient type.

**Directional.** A gradient used to lead the eye — brighter where attention
should land, darker where it should not. Functional rather than decorative, and
under-used.

**Subtle.** Not a type but a discipline: transitions within a narrow value range
and a narrow hue range. Nearly all professional gradient work is subtle.

**Editorial.** A gradient used as a compositional element — a large tonal field
behind or beneath content, functioning as a background plane rather than as
surface shading.

## When Gradients Strengthen Storytelling

- **Value progression across a page.** A page darkening or lightening as it
  descends supports an emotional arc structurally. See 03.
- **Directing attention** within a large field.
- **Creating depth** between planes without adding elements.
- **Softening a hard boundary** between two sections that should read as
  continuous.
- **Making a dark band feel lit** rather than flat, which is the difference
  between a dark section that reads as premium and one that reads as a black box.

## Operational Rules

1. **Gradients shift mostly in value**, minimally in hue.
2. **Direction matches the lighting model.**
3. **Narrow range.** Wide-range gradients read as decoration.
4. **One gradient logic per project.**
5. **Never place body text across a gradient** that changes its contrast
   relationship.
6. **No gradient on small elements.** Gradients on buttons and icons read as
   dated; they were a specific period's convention.
7. **Ambient gradients on large flat surfaces** are almost always an improvement.

## Decision Framework

```
Should this have a gradient?

Is it representing light on a surface?
  YES → linear or radial, direction matching the model, narrow range.

Is it representing atmosphere or depth?
  YES → ambient or layered, very subtle.

Is it directing attention?
  YES → directional, functional.

Is it making a large flat area less dead?
  YES → ambient, barely perceptible.

Is it adding visual interest?
  → No. That is decoration. Remove it.

Does text sit on it?
  YES → ensure contrast is adequate across the entire range, not just at one
        point.
```

## Common Mistakes

- **Hue-shifting gradients** across distant colours.
- **Direction contradicting the light.**
- **Gradients on small elements.**
- **Mesh gradients as a default**, reading as contemporary-generic.
- **Text across a changing contrast field.**
- **Multiple gradient logics** in one project.
- **Gradients replacing composition.**

## Best Practices

- Keep gradients within a narrow value band and a single hue family.
- Use ambient gradients on any large flat area; the improvement is reliable.
- Check text contrast at both ends of any gradient it crosses.

## Design Checklist

- [ ] Every gradient represents light or atmosphere.
- [ ] Direction matches the lighting model.
- [ ] Ranges are narrow in both value and hue.
- [ ] No gradients on small elements.
- [ ] Text contrast holds across the full gradient.
- [ ] One gradient logic project-wide.

---

# Chapter 9 — Background Atmosphere

## Principle

The background is the largest surface and therefore the largest contributor to
atmosphere. Its job is to establish mood and support depth while remaining
recessive. The moment it competes, it has stopped being a background.

## Why It Matters

Atmosphere is what makes an interface feel like a place rather than a document.
It is also where the temptation to decorate is strongest, because a large empty
area appears to be an opportunity. Usually it is not; usually it is the thing
that makes everything else read clearly.

## The Devices

**Ambient backgrounds.** A very slight tonal variation across a large area,
suggesting light without depicting it. Almost always beneficial on large flat
regions.

**Pattern overlays.** A repeating motif at very low contrast. Adds identity and
texture. One pattern, one scale, one intensity. See 04 for identity constraints.

**Noise.** Fine grain that removes digital flatness. The most broadly applicable
atmospheric device and the least intrusive. Correct intensity is the level at
which removing it is noticeable but its presence is not.

**Light beams.** Suggested shafts or falloff from an implied source. Strong
atmospheric effect; must agree with the lighting model. Effective in dark
registers, risky in light ones.

**Abstract graphics.** Large forms behind content. Must be constructed from the
identity's shape logic or they belong to nothing. Highest decoration risk in this
list.

**Environmental mood.** A photographic or tonal field suggesting a place —
daylight, interior, outdoor. Sets register instantly and requires heavy contrast
reduction to remain a background.

**Visual breathing room.** The absence of any treatment. Frequently the correct
answer, and the one requiring most confidence.

## The Governing Relationship

Background complexity and content density are **inversely related**. Dense
content requires a quiet background; sparse content can carry a richer one. Both
dense produces unreadability; both sparse produces vacancy unless the content is
exceptional.

## Operational Rules

1. **One background system per project.**
2. **Background contrast must stay well below content contrast.**
3. **Complexity inverse to content density.**
4. **Never let a background resolve into an identifiable subject.**
5. **Value changes between sections mark real structural divisions**, not
   arbitrary alternation.
6. **All atmospheric devices agree with the lighting model.**
7. **Test by removal.** If the composition is unchanged or improved, the
   treatment was noise.

## Decision Framework

```
Choosing a background treatment:

Is critical content sitting on it?
  YES → solid, or an ambient shift. Nothing more.

Is the section atmospheric or transitional?
  YES → richer treatment available.

Is there photography here?
  YES → the photograph is the background. Add nothing.

Does the section feel empty?
  → Do not fill it. Ask why it is empty; the content is probably thin.

Is a large flat area reading as dead?
  YES → ambient gradient or minimal noise. Both are reliable.

Does the page need structural marking here?
  YES → value change. The clearest and cheapest structural signal.
```

## Common Mistakes

- **A different background per section.**
- **Decoration filling thin content.**
- **Backgrounds competing with content.**
- **Arbitrary light-dark alternation** with no structural meaning.
- **Light beams contradicting the lighting model.**
- **Abstract forms with no derivation.**
- **Noise strong enough to be seen as a feature.**

## Best Practices

- Default to solid with an ambient shift; add complexity only with a reason.
- Use value change as the primary structural marker between sections.
- Reserve the richest treatment for one or two sections so it retains impact.

## Design Checklist

- [ ] One background system project-wide.
- [ ] Background contrast is well below content contrast.
- [ ] Complexity is inverse to content density.
- [ ] No background resolves into a subject.
- [ ] Value changes correspond to structure.
- [ ] Atmospheric devices agree with the lighting model.

---

# Chapter 10 — Depth Through Colour

## Principle

Depth in a flat medium is produced almost entirely by **contrast and
temperature**, not by shadow. Objects at distance lose contrast, lose saturation,
and shift cool. Reproducing that behaviour produces convincing depth without any
explicit depth effect.

## Why It Matters

This is atmospheric perspective, and it is the most reliable depth mechanism
available because the visual system applies it automatically. It is also nearly
free: it requires no additional elements, no shadows, and no performance cost.

Interfaces that rely on shadow alone for depth produce a stacked-paper effect —
flat objects at different heights. Interfaces that use atmospheric perspective
produce actual spatial impression.

## The Three Planes

**Foreground.** Highest contrast, fullest saturation, warmest temperature,
sharpest detail. Reserved for the primary content and the one element that should
feel closest.

**Midground.** Moderate contrast, moderate saturation, neutral temperature. The
main content plane where most of the interface lives.

**Background.** Low contrast, reduced saturation, cooler temperature, softest
detail. Everything atmospheric.

**The discipline:** each plane must be internally consistent. An element with
foreground contrast placed in the background plane collapses the depth for the
entire composition, because the visual system resolves the contradiction by
flattening everything.

## The Mechanisms

**Contrast reduction.** The strongest. Reducing the contrast between an element
and its surroundings pushes it back. Applied to backgrounds, it makes foreground
content advance without changing the foreground at all.

**Desaturation.** Distant things are less colourful. A muted background with a
saturated foreground element produces immediate separation.

**Temperature shift.** Cool recedes; warm advances. A subtly cooler background
under a neutral foreground creates depth that viewers perceive but cannot
identify.

**Value compression.** Distant planes occupy a narrower value range — no true
blacks, no true whites. This alone reads as distance.

**Detail reduction.** Softer edges and less texture at depth.

**Occlusion.** Covered in 02; the strongest single depth cue and free of colour
cost.

## Layer Separation Without Shadow

To separate two planes:

1. **Change the value** by a small step.
2. **Change the saturation** — the rear plane less saturated.
3. **Change the temperature** — the rear plane cooler.
4. **Reduce detail** on the rear plane.

Applying two or three of these produces cleaner separation than any shadow, and
it works at every scale and on every display.

## Operational Rules

1. **Assign every element to a plane.**
2. **Each plane has a defined contrast, saturation, and temperature range.**
3. **Nothing in the background plane exceeds midground contrast.**
4. **Background planes are compressed in value** — no extremes.
5. **Use contrast and temperature before reaching for shadow.**
6. **Saturation is reserved for the foreground.**
7. **Foreground is small.** If most of the interface is foreground, there is no
   depth.

## Decision Framework

```
Creating depth:

Which plane does this belong to?
  Primary content, the focal element     → foreground
  Main interface, most content           → midground
  Atmosphere, decoration, imagery fields → background

Is a background element high contrast?
  YES → reduce it. It is collapsing the depth.

Do two planes read as one?
  → Apply two or more: value step, desaturation, temperature shift, detail
    reduction.

Is shadow being used for depth?
  → Try atmospheric perspective first. It is cleaner and more convincing.

Is saturated colour appearing in the background?
  → Remove it. Saturation belongs in front.
```

## Common Mistakes

- **Uniform contrast across planes**, producing flatness.
- **Saturated backgrounds** pulling forward.
- **Shadow as the only depth mechanism.**
- **Foreground treatment on background elements.**
- **Too much foreground**, leaving nothing to be in front of.
- **Temperature ignored**, forfeiting the subtlest depth mechanism available.

## Best Practices

- Reduce background contrast before increasing foreground contrast; the effect
  is the same and the result is calmer.
- Cool the background slightly; almost no one does this and it works.
- Compress the background's value range so it contains no extremes.

## Design Checklist

- [ ] Every element is assigned to a plane.
- [ ] Planes differ in contrast, saturation, and temperature.
- [ ] Nothing in the background exceeds midground contrast.
- [ ] Background values are compressed.
- [ ] Saturation is concentrated in the foreground.
- [ ] Depth is achieved without relying on shadow.

---

# Chapter 11 — Colour Harmony

## Principle

Harmony is the relationship between hues in a palette. The relationships are
well defined and predictable, and choosing one deliberately is what prevents a
palette from feeling arbitrary.

## Why It Matters

Palettes assembled by picking attractive colours individually rarely cohere,
because coherence is a property of relationships rather than of members. A
harmony scheme supplies the relationship in advance.

## The Schemes

**Monochromatic.** One hue at many values and chroma levels.
*Reads as:* disciplined, calm, sophisticated, unified.
*Strength:* impossible to make incoherent; forces hierarchy into value, where it
belongs.
*Risk:* can become monotonous without strong value contrast. Needs one
foreign accent to avoid flatness — which technically makes it
monochromatic-plus-accent, the most reliable premium scheme available.

**Analogous.** Adjacent hues.
*Reads as:* natural, harmonious, comfortable, cohesive.
*Strength:* richer than monochromatic while remaining unified.
*Risk:* low contrast between members; needs value separation to produce
hierarchy.

**Complementary.** Opposite hues.
*Reads as:* dynamic, energetic, balanced, decisive.
*Strength:* maximum hue contrast, which makes the accent unmissable.
*Risk:* at equal saturation and area, the two fight. The correct application is
strongly unequal: one hue dominant and desaturated, the other tiny and
saturated.

**Triadic.** Three evenly spaced hues.
*Reads as:* vibrant, playful, balanced.
*Risk:* difficult to control; almost always too much colour for professional
registers. Requires two of the three to be heavily muted.

**Split complementary.** A hue plus the two adjacent to its opposite.
*Reads as:* dynamic but less confrontational than complementary.
*Strength:* the accent options are more flexible.

**Muted palettes.** Any scheme with chroma reduced across the board.
*Reads as:* mature, expensive, restrained, editorial.
*Strength:* the most reliable route to a premium impression. Low chroma makes
value do the work and makes a single saturated accent extremely powerful.

## Premium Restraint

The observable pattern across expensive-looking work:

- **Few hues.** Often one, plus neutrals, plus an accent.
- **Low chroma** across the majority of the palette.
- **Wide value range** — the contrast comes from light and dark, not from
  colour.
- **Small accent area.**
- **Consistent temperature** across all neutrals.

Cheap-looking work inverts each of these: many hues, high chroma, narrow value
range, large accent areas, mixed temperatures.

## Consistency

A harmony scheme must hold across the entire project, including photography,
illustration, and data visualisation. A palette that governs the interface but
not the imagery is not a palette.

## Operational Rules

1. **Choose a scheme deliberately.**
2. **Unequal application.** Never split area evenly between harmony members.
3. **Low chroma for the majority.**
4. **Wide value range.**
5. **One accent, small.**
6. **Extend the palette to imagery** through grading.
7. **Total hue count stays low** — one or two plus neutrals plus semantics.

## Decision Framework

```
Choosing a harmony scheme:

Premium, professional, or protective register?
  → Monochromatic or muted analogous, plus one accent.

Need maximum accent visibility?
  → Complementary, applied very unequally.

Category is crowded with one dominant hue?
  → Analogous shift, or an unexpected accent against neutrals.

Rich, natural, or environmental?
  → Analogous, muted.

Energetic consumer register?
  → Split complementary. Triadic only with two members heavily muted.

Uncertain?
  → Neutrals plus one accent. It is almost never wrong.
```

## Common Mistakes

- **No scheme.** Colours chosen individually.
- **Equal-area complementary**, producing visual conflict.
- **Triadic in professional registers.**
- **High chroma across the palette.**
- **Narrow value range**, leaving nothing to build hierarchy from.
- **Imagery outside the palette.**
- **Too many hues.**

## Best Practices

- Default to neutrals plus one accent until a reason for more appears.
- Reduce chroma across the whole palette; it makes the accent stronger for free.
- Grade all imagery into the palette's temperature and range.

## Design Checklist

- [ ] A harmony scheme is chosen and named.
- [ ] Members are applied unequally.
- [ ] Chroma is low across the majority.
- [ ] The value range is wide.
- [ ] One small accent.
- [ ] Imagery is graded into the palette.
- [ ] Total hue count is low.

---

# Chapter 12 — Pest Control Colour & Lighting

## Principle

The direction for this category is **clinical daylight**: even, bright, cool,
and calm. The visitor arrives anxious; every colour and lighting decision either
lowers that anxiety or raises it, and there is no neutral option.

## Why It Matters

The category's conventional treatment — dark backgrounds, red alarm accents,
dramatic lighting, high contrast — is precisely calibrated to increase the
emotional state the visitor already has too much of. It produces pages that look
like warnings, and warnings are not what someone wants when they are already
worried and slightly embarrassed.

The correct atmosphere is a professional survey: bright, methodical, unhurried,
documented.

## Recommended Palette

**Base: deep cool blue or blue-grey**, low chroma, dark value. Reads as
professional, clinical, and stable. Carries white text comfortably. Used for
authority bands, evidence sections, and the identity.

**Ground: very light cool neutral**, near-white with a slight cool cast. Clean
rather than warm — warmth reads domestic, and the claim here is competence, not
hospitality. This is most of the visible area.

**Neutral scale: five or six cool greys** spanning near-white to near-black,
sharing one temperature with the base.

**Accent: a single saturated warm colour**, used very sparingly. A warm accent
against a cool field provides the necessary contrast for actions and key evidence
without the palette becoming alarming. Its total area should be a few percent at
most.

**Semantics:** distinct from both base and accent. Because the accent is warm,
the danger colour must be clearly differentiated or the two will be confused —
this is a real constraint in this category and is usually overlooked.

**Proportion:** neutrals dominant, base for structural bands, accent minimal.

## What the Palette Must Avoid

- **Red as a large area or as a general theme.** Alarm register.
- **Yellow-and-black combinations.** Hazard signage association.
- **Green as primary** unless the offering is genuinely environmental — it
  implies a claim.
- **Warm domestic palettes.** They undercut the clinical competence claim.
- **High chroma anywhere except the accent.**
- **Dark overall register.** Reads as threat.

## Accent Strategy

One accent, one meaning: **the next step and the key evidence.** Every use is
either an action or a figure that carries the argument.

The accent must never appear decoratively. In a category where visitors are
scanning for the catch, a colour that sometimes means "act here" and sometimes
means nothing trains them to ignore it, which removes the only navigational
signal on the page.

## Lighting Direction

**Even, bright, cool, low intensity, from above.**

- **Quality: soft.** Diffuse shadows, gentle falloff. Hard light produces drama;
  drama produces threat.
- **Temperature: cool to neutral.** Consistent with the clinical claim and with
  the neutral scale.
- **Intensity: low.** Minimal separation between lit and unlit. The surfaces
  should read as evenly illuminated, like a well-lit workspace.
- **Direction: overhead, slightly forward.** Conventional and calm.

**Avoid entirely:** dramatic falloff, strong directional shadows, low-key
treatment, spotlights, glow. Each shifts the register toward threat.

## Photography Lighting

**Natural daylight, even, deep focus, eye level, neutral to slightly cool
grade.**

This is documentary photography, and documentary lighting is what makes it read
as real rather than staged. Shallow focus reads as styled; dramatic lighting
reads as advertising; both cost credibility in a category where credibility is
the purchase.

All images graded to one temperature, matching the interface.

## Background Atmosphere

- **Light cool neutral solid** for informational sections. The default and the
  majority.
- **Deep base-colour bands** for evidence and figures — weight where the
  argument peaks.
- **Ambient gradient** on large flat areas to prevent deadness.
- **Fine technical grid at very low contrast** on selected surfaces. The
  strongest atmospheric device for this category because it signals survey and
  measurement directly.
- **Minimal noise** to remove digital flatness.

**Avoid:** mesh gradients, dark atmospheric fields, light beams, organic forms,
abstract decorative shapes.

## Shadows

Two elevation levels only. Paired contact-plus-ambient. Tinted with the cool
neutral, never black. Soft and light, consistent with the low-intensity model.

Heavy shadow contradicts the even-daylight claim and reads as drama.

## Materials and Surface Treatment

**Matte, or minimal.** Both are quiet, honest, and consistent with the clinical
register.

**Avoid:** glass (contemporary-generic and legibility-costly), metal (cold and
industrial in the wrong way for a domestic service), organic textures
(contradict the clinical claim), heavy concrete (harsh).

Where a material cue is used, it should be barely perceptible — the surface of a
professional document rather than of an object.

## Gradients

**Ambient only, narrow range, value-shifting.**

Two legitimate uses: preventing large light areas from reading as dead, and
making the deep base-colour bands feel lit rather than flat. Both are subtle
enough to go unnoticed.

**Avoid:** hue-shifting gradients, mesh fields, gradients on small elements,
anything decorative.

## Depth

Achieved through atmospheric perspective, not shadow:

- Foreground: the primary content and the single accent element.
- Midground: the main interface at moderate contrast.
- Background: compressed value range, reduced saturation, slightly cooler.

This produces depth consistent with even daylight, where shadow-based depth
would not be.

## What to Avoid — Summary

- Red-dominant or alarm palettes.
- Hazard colour combinations.
- Dark overall registers.
- Dramatic or directional lighting.
- Glow, beams, spotlights.
- Warm domestic palettes.
- High chroma outside the accent.
- Glass and heavy material effects.
- Mesh gradients.
- Decorative accent usage.

## Decision Framework

```
Evaluating a colour or lighting decision in this category:

Does it raise arousal or anxiety?
  YES → reject. The visitor arrived anxious.

Does it read as even, bright, and methodical?
  YES → strong candidate.

Is it the accent?
  → Is this an action or key evidence?
      NO → reject. The accent has one meaning.

Does it introduce drama, threat, or urgency?
  YES → reject.

Would it appear in a well-lit professional workspace?
  YES → it belongs.
```

## Design Checklist

- [ ] Base is deep cool blue or blue-grey, low chroma.
- [ ] Ground is light cool neutral; neutrals share one temperature.
- [ ] One warm accent, used only for actions and key evidence.
- [ ] Danger semantics are clearly distinct from the accent.
- [ ] Lighting is soft, even, cool, low intensity, from above.
- [ ] Photography is daylight, deep focus, graded to the palette.
- [ ] Shadows are two levels, tinted, soft.
- [ ] Materials are matte or minimal.
- [ ] Gradients are ambient and value-shifting only.
- [ ] No red at scale, no hazard combinations, no dark register.
- [ ] Depth comes from atmospheric perspective, not shadow.

---

# Chapter 13 — Decision Framework

## Principle

Colour and lighting decisions follow from communication requirements. Given the
register, the barrier, and the content, most decisions are determined.

## Master Tree

```
IF trust is the priority
  → reduce accent colours to one; lower chroma across the palette; raise
    tonal separation for text; use cool neutrals; increase whitespace.
  → Restraint reads as confidence; colour reads as sales.

IF urgency is required
  → introduce controlled contrast: one high-contrast element against an
    otherwise calm field. Do not saturate the palette.
  → Urgency is a contrast relationship, not an intensity level.

IF professionalism is required
  → simplify the palette: neutrals plus one accent. Systematic application.
    No decorative colour anywhere.

IF readability decreases
  → increase tonal separation before adjusting hue. Value fixes legibility;
    hue rarely does.

IF the design feels cheap
  → reduce chroma, widen the value range, shrink the accent area, unify
    neutral temperature. In that order.

IF the design feels flat
  → apply atmospheric perspective: reduce background contrast, desaturate and
    cool the rear plane. Do not add shadows.

IF the design feels cold
  → warm the neutrals slightly. Do not add a warm hue; shift the greys.

IF the design feels chaotic
  → count the hues. Reduce to one plus neutrals plus one accent.

IF the accent is not working
  → it is overspent. Reduce its occurrences rather than intensifying it.

IF a dark section feels like a black box
  → add an ambient gradient and a rim or edge separation. Flat darkness reads
    as absence, lit darkness reads as premium.
```

## Register Tree

```
Setting palette and lighting by register:

PROTECTIVE   → deep cool base, light ground, one accent, soft even light.
PROFESSIONAL → neutral-dominant, low chroma, systematic, soft light.
PREMIUM      → very low chroma, wide value range, tiny accent, soft low light.
LUXURY       → near-monochrome, extreme restraint, minimal light variation.
CLINICAL     → cool neutrals, high legibility, bright even light, no drama.
FRIENDLY     → warm neutrals, moderate chroma, warm soft light.
INDUSTRIAL   → cool, high contrast, hard directional light, material surfaces.
EDITORIAL    → warm neutrals, paper material, soft natural light.
```

## Diagnostic Tree

```
Something is wrong but the cause is unclear:

Convert to greyscale.
  Hierarchy collapses      → structure was carried by hue. Rebuild in value.
  Hierarchy holds          → the problem is chroma or harmony, not structure.

Squint at the composition.
  Wrong element dominates  → contrast is misallocated.
  Nothing dominates        → no maximum-contrast element exists.

Count saturated elements.
  More than three per view → the accent budget is overspent.

Check shadow directions.
  Inconsistent             → no lighting model. Declare one.

Check neutral temperature.
  Mixed                    → unify. This alone resolves many "off" feelings.
```

## Operational Rules

1. **Diagnose before adjusting.**
2. **Fix value before hue.**
3. **Subtract before adding.**
4. **Address the actual symptom** — cheapness is a chroma problem, flatness is
   a contrast problem, chaos is a count problem.
5. **When uncertain, reduce.** The lower-chroma, higher-contrast, fewer-hue
   version is right more often than not.

## Design Checklist

- [ ] The register was named before the palette was built.
- [ ] Decisions were made by diagnosis, not preference.
- [ ] Value problems were fixed in value.
- [ ] The greyscale and squint tests were run.
- [ ] Saturated element count was checked per view.
- [ ] Neutral temperature is unified.

---

# Chapter 14 — Common Mistakes

## Too Many Colours

*Appearance:* four or more hues plus semantics.
*Why it weakens:* no colour can carry meaning when many are present, so the
palette stops functioning navigationally. It also reads as unsystematic, and
viewers extrapolate that to the business.
*Fix:* reduce to one hue plus neutrals plus one accent.

## Weak Contrast

*Appearance:* body text at reduced separation; adjacent elements at similar
values.
*Why it weakens:* it measurably slows reading and excludes viewers with lower
contrast sensitivity. It also destroys hierarchy, because hierarchy is contrast.
This is currently the most fashionable serious error in web design.
*Fix:* full separation for body text, always. Aesthetics do not override
legibility.

## Oversaturated Palettes

*Appearance:* high chroma across many elements.
*Why it weakens:* saturation is the visual signature of low-cost production;
viewers read it as cheapness directly. It also eliminates the accent's ability to
draw attention, since nothing stands out from an intense field.
*Fix:* reduce chroma across the majority; let one small accent carry the
intensity.

## Random Gradients

*Appearance:* gradients with inconsistent directions, wide hue shifts, applied
to arbitrary elements.
*Why it weakens:* they contradict the lighting model, so surfaces read as
physically impossible. Wide hue shifts also date rapidly, tying the work to a
specific period.
*Fix:* gradients shift in value, in the light's direction, within a narrow range.

## Glow Everywhere

*Appearance:* emitted-light effects on elements that do not emit light.
*Why it weakens:* it is decoration that mimics a physical phenomenon with no
cause, and it is strongly period-associated. It also raises the contrast of
things that should not be competing.
*Fix:* remove. Reserve emission for elements that genuinely represent emission.

## Heavy Shadows

*Appearance:* dark, single-component, high-opacity shadows on everything.
*Why it weakens:* everything floating means nothing floats, so depth information
is destroyed. Heavy black shadows are also physically wrong, producing the
sticker effect.
*Fix:* two or three elevation levels, paired components, tinted, mostly absent at
rest.

## Low Readability

*Appearance:* text over imagery without separation, across gradients, or at
reduced contrast.
*Why it weakens:* unread text is content that does not exist. The argument is
lost while appearing to be present, which makes the failure invisible in review.
*Fix:* guarantee separation everywhere text appears, under all conditions.

## Decorative Lighting

*Appearance:* beams, spotlights, and glows with no source and no function.
*Why it weakens:* it competes for attention, contradicts the lighting model, and
signals that visual interest was added rather than designed.
*Fix:* every lighting effect must have an implied source consistent with the
model.

## Generic Palettes

*Appearance:* the current default — a mid-blue or violet primary, a light grey
ground, a bright accent, soft shadows everywhere.
*Why it weakens:* it is the median of the training distribution rendered
literally, so the work is indistinguishable from thousands of others and signals
that no decision was made.
*Fix:* derive the palette from the register and the category barrier, and
consider the adjacent hue rather than the default one.

## Mixed Neutral Temperature

*Appearance:* warm greys beside cool greys.
*Why it weakens:* it produces a subtle wrongness viewers detect but cannot name,
and it makes the whole palette read as unresolved.
*Fix:* one temperature for every neutral in the system.

## Design Checklist

- [ ] Few hues.
- [ ] Body text at full contrast.
- [ ] Low chroma across the majority.
- [ ] Gradients shift in value, matching the light.
- [ ] No decorative glow or beams.
- [ ] Shadows are few, paired, and tinted.
- [ ] Text is legible under all conditions.
- [ ] The palette was derived, not defaulted.
- [ ] Neutral temperature is unified.

---

# Chapter 15 — Final Checklist

Execute before finalising any colour and lighting direction. Ordered by leverage.

## Foundation

- [ ] Hierarchy was built in value before colour was applied.
- [ ] The design survives greyscale conversion.
- [ ] The register was named before the palette was chosen.
- [ ] A harmony scheme was chosen deliberately.
- [ ] Total distinct hues are few.

## System

- [ ] Colour roles were defined before colours.
- [ ] Every colour maps to a role.
- [ ] Exactly one accent, with one documented meaning.
- [ ] Semantic colours are distinct from brand colours.
- [ ] Neutrals share one temperature.
- [ ] Interactive colour is exclusive to interactive elements.

## Contrast

- [ ] One maximum-contrast element per view.
- [ ] Body text is at full separation.
- [ ] Three text contrast levels at most.
- [ ] Primary and secondary actions differ visibly.
- [ ] No decorative element outranks content.
- [ ] Group contrast exceeds within-group contrast.

## Light

- [ ] Direction, quality, temperature, and intensity are declared.
- [ ] One light direction everywhere, including photography.
- [ ] Shadow quality is uniform.
- [ ] Shadows are tinted, paired, and few.
- [ ] Higher elevation is larger and softer, not darker.
- [ ] No glow without emission.

## Surface and Atmosphere

- [ ] One material family, at the threshold of perception.
- [ ] One background system project-wide.
- [ ] Background contrast is well below content contrast.
- [ ] Background complexity is inverse to content density.
- [ ] Gradients represent light or atmosphere, in narrow ranges.
- [ ] No background resolves into a subject.

## Depth

- [ ] Every element is assigned to a plane.
- [ ] Planes differ in contrast, saturation, and temperature.
- [ ] Background values are compressed.
- [ ] Saturation is concentrated in the foreground.
- [ ] Depth does not depend on shadow alone.

## The Whole

- [ ] Colour reinforces the brand rather than decorating it.
- [ ] The palette is emotionally appropriate to the visitor's arriving state.
- [ ] Hierarchy is obvious through value.
- [ ] Every shadow is intentional.
- [ ] Lighting strengthens atmosphere and is internally consistent.
- [ ] Contrast is allocated, not uniform.
- [ ] The interface reads as premium: low chroma, wide value range, small
      accent, unified temperature.
- [ ] Removing colour would reduce communication, not merely appearance.
- [ ] Nothing in this palette would suit a direct competitor unchanged.

---

## Closing note

Two habits separate professional colour work from the rest.

The first is **thinking in value before hue.** Almost every problem attributed to
colour — weak hierarchy, poor legibility, flatness, chaos — is a value problem
being addressed with hue, which is why it does not resolve. Build in greyscale,
verify in greyscale, and apply colour to a structure that already works.

The second is **thinking in light rather than in palette.** A palette is a list;
light is a system. Once a lighting model exists — one direction, one quality, one
temperature — shadows, gradients, materials, atmosphere, and photography all
follow from it and agree with each other automatically. That agreement is what
viewers perceive as craft, and its absence is what they perceive as synthetic
without being able to say why.

Restraint delivers the rest. Low chroma, wide value range, one small accent,
unified neutrals. It is a short list, it is not fashionable, and it is what
expensive work has in common.
