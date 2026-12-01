# GREY MERIDIAN — Art Direction

All images should look like they come from **one** illustrated world. To get
that, we first make **one master image** that sets the style. Every later
image is generated with the same style text and, where the image tool allows
it, with the master image as a **style reference**.

---

## 1. Style in short

- **Medium:** painterly digital illustration, like a moody graphic novel or
  concept art. Visible brush strokes, not a photo, not 3D render, not anime.
- **Light:** dark scenes lit by neon, sodium street lights and screens.
  Strong light through rain, fog and steam. Deep shadows.
- **Colours:** blue-black and wet slate grey as the base. Two accent colours:
  **amber/sodium orange** (old London, warmth, humans) and **cyan/teal**
  (Meridian, screens, cold). Small touches of **red** for danger and replicant
  serials.
- **Weather:** always wet. Rain, puddles, reflections, mist on the river.
- **London 2081:** old British architecture (brick terraces, Victorian
  railway arches, Georgian stone, red phone boxes rusted green, tube signs)
  under and next to huge brutalist megastructures and holographic ads.
  Water in the streets.
- **People:** tired, real faces. Layered worn clothing, raincoats, filter
  masks, police coats with reflective strips.
- **Mood:** melancholy, lonely, beautiful. Never cheerful, rarely action.

---

### The Meridian Needle (canonical shape)

Decided 2026-12-01 from the concept sheets (`public/assets/sheets/`):
the Needle is a **tapering glass pyramid-spire**. A wide, square glass base
that flares out at ground level and encloses the whole dome of St Paul's
Cathedral; four sides that narrow steadily into a slim, blunt top lost in
the clouds; a fine grid of dark smoked glass panels; a thin cyan light line
up each of the four corners; small red aircraft lights near the top. It is
roughly 1200 m tall, about twelve times the height of Big Ben. Not a straight
box, not a twin-pronged spire, no cables or spikes.

Short version for prompts:

```
the Meridian Needle: a colossal tapering skyscraper of dark smoked glass,
a wide square glass base flaring out at ground level and enclosing the
whole lit dome of St Paul's Cathedral, four sides narrowing into a slim
blunt top lost in the clouds, a thin cyan light line up each corner, small
red aircraft lights near the top
```

The master image (title screen) shows an earlier, straighter version. That
is fine at that distance; all new images use the shape above.

## 2. The master image

Generate this first. Make 4–8 versions, choose the best one, and save it as
`public/assets/master.png`. Use the widest format the tool allows (16:9).

### Master prompt (detailed, for ChatGPT / DALL·E, Gemini, Flux, Ideogram)

Copy everything in the box. It is long on purpose: the more exact the
description, the more consistent the result.

```
Create a wide cinematic key-art illustration, 16:9 landscape, for a noir
role-playing game called "Grey Meridian", set in London in the year 2081.

MEDIUM AND STYLE
Painterly digital illustration, like high-end film concept art or a
moody graphic novel painted by hand. Visible, confident brush strokes and
soft painted edges in the distance; sharper detail in the foreground.
Not a photograph, not a 3D render, not anime, not a cartoon. Think of the
atmosphere of classic 1980s science-fiction noir films and the painted
matte paintings of that era, combined with modern concept-art lighting.

TIME, WEATHER, ATMOSPHERE
Deep night, heavy steady rain falling at a slight diagonal angle. The air is
thick with mist and drifting steam. Rain streaks catch the light. Every
surface is wet and reflective. Low, heavy clouds glow faintly from the
city's light pollution. Quiet, lonely, melancholic mood: the city is huge
and the person in it is small. No action, no explosions.

CAMERA AND COMPOSITION
Eye-level view from the south bank of the River Thames, looking north
across the river. Slightly wide lens. Rule of thirds: the lone figure on
the lower left third, the giant tower on the right third. Clear depth in
three layers: foreground (south bank), middle ground (the river), background
(the drowned city and the tower).

FOREGROUND: THE SOUTH BANK
- A row of old Victorian red-brick railway arches, soot-stained and wet,
  partly flooded with ankle-deep black water.
- Inside one arch, a small noodle stall with steam rising from pots, a
  hand-painted sign (no readable text), strings of warm bulbs and paper
  lanterns. Two or three silhouetted customers on stools wearing raincoats
  and cloth filter masks.
- Inside another arch, the glowing window of a tiny traditional British pub,
  warm amber light through old glass.
- A classic red British telephone box, rusted and faded towards green,
  standing in the water, its interior light flickering.
- Thick black cables hang between the arches. A small holographic police
  notice flickers in cyan above a doorway.
- Wide, worn stone steps lead from the arches straight down into the river.

THE MAIN FIGURE
A single police officer stands on the stone steps with their back mostly to
the viewer, three-quarter rear view, face not visible. Gender-neutral build.
Long, dark, heavy waterproof police coat reaching below the knees, with thin
faint reflective strips on the sleeves and back, collar turned up. Holding
an old black umbrella slightly tilted. Rain bouncing off the umbrella. The
figure looks out across the river at the tower. A faint amber light from
the arches rims the edge of the coat. The figure is small in the frame,
about one sixth of the image height.

MIDDLE GROUND: THE RIVER
The Thames is wide, black and glossy, with rain rings across its surface.
Long, smeared reflections of the city's lights stretch across the water in
amber, cyan and magenta. A few small boats and narrow gondola-like water
taxis glide on the river, each with a single hanging lantern. Floating
debris. Low mist hangs over the water.

BACKGROUND: THE DROWNED CITY
- The old London skyline, flooded up to the lower floors: Georgian stone
  buildings and Victorian rooftops rising out of the water, with lit windows
  only on their upper floors. Makeshift walkways and rope bridges between
  buildings.
- THE MERIDIAN NEEDLE: one colossal tapering corporate skyscraper of dark
  smoked glass, far taller than anything else. A wide square glass base
  flares out at ground level, and inside it, visible through the glass like
  a museum object, sits the whole lit dome of St Paul's Cathedral. The four
  sides narrow steadily into a slim blunt top that vanishes into the clouds.
  A thin, precise cyan light line runs up each corner. A small cluster of
  red aircraft warning lights near the top.
- Brutalist concrete megastructures and towers of stacked housing in the
  distance, dotted with tiny lit windows.
- Two or three enormous, softly blurred holographic advertisements floating
  between buildings: a calm, serene giant face of a woman looking down, and
  abstract shapes, in cyan and magenta. No readable text on them.
- A flying vehicle with small lights crossing far in the distance, tiny.

LIGHT AND COLOUR
Base palette: blue-black, deep navy, wet slate grey, charcoal.
Accent 1: warm sodium amber and orange (old London, the arches, the pub,
human warmth), concentrated on the left side of the image.
Accent 2: cold cyan and teal (the corporation, the tower, screens),
concentrated on the right side of the image.
Accent 3: a few very small touches of deep red (warning lights, the
telephone box).
Strong contrast between warm left and cold right. Soft volumetric light rays
through the rain and mist. Deep but readable shadows: details stay visible.

MUST NOT CONTAIN
No readable text, letters, numbers, logos or signatures anywhere. No other
people in focus except the officer. No bright daylight, no sun, no blue sky.
No cheerful mood. No cartoon or anime style. No frame or border.
```

### Shorter version (for Midjourney or tools with a length limit)

```
cinematic key art, painterly concept art, visible brush strokes, London 2081
at night in heavy rain, view from the flooded south bank of the Thames:
Victorian red-brick railway arches with a steaming noodle stall and a warm
amber pub window, a rusted red telephone box standing in black water, a lone
police officer in a long dark raincoat with faint reflective strips holding
an umbrella on stone steps leading into the river, back to viewer; across
the black glossy river a drowned Georgian skyline, and a colossal dark glass
corporate tower rising into the clouds with the dome of St Paul's enclosed
inside its base, thin cyan light lines, giant blurred holograms in cyan and
magenta, lantern-lit water taxis, mist, volumetric light through rain,
blue-black and slate palette, warm amber left, cold cyan right, tiny red
lights, melancholic noir, no text
--ar 16:9 --style raw
```

### Tips for the image tool

- **ChatGPT / Gemini:** paste the long prompt. If something is wrong, ask for
  a change in plain words, e.g. *"Keep everything, but make the tower taller
  and the dome more visible inside it."*
- **Midjourney:** use the short version. When you have the master, add
  `--sref <link to master>` to all later prompts.
- **Stable Diffusion / Flux:** use the long prompt and the negative prompt
  below, CFG around 5–7.
- If the dome inside the tower comes out strange, generate without it first
  and then ask for it as an edit.

### Negative prompt (if the tool has one)

```
photo, photorealistic, 3D render, CGI, anime, cartoon, chibi, bright daylight,
sunny, cheerful, clean, text, letters, logo, watermark, signature, frame,
border, blurry, low quality, deformed hands, extra limbs
```

### What to check in the chosen image

- It looks clearly like London (arches, phone box, St Paul's dome) and like the future.
- Amber vs. cyan contrast is clear.
- No readable text or logos (we add all text in the game itself).
- It is dark but you can still see shapes and details.

---

## 3. Style text for all other images

Add this to the end of **every** prompt after the master:

```
Painterly digital illustration, moody graphic-novel concept art, visible
brush strokes, London 2081, rainy night, blue-black and slate grey palette
with sodium amber and cold cyan accents, noir, melancholic, cinematic
lighting through rain and fog, no text, no logos.
```

If the tool supports a style reference / image reference, give it
`master.png` every time.

---

## 4. Image list for v0.1

Every prompt below is **complete**: copy one box and paste it. The style text
from section 3 is already included. **Always upload a reference image** with
the prompt: `master.jpg` for backgrounds, the Okafor-Lyle portrait for
portraits. Every prompt ends with *"Match the style, framing and lighting of
the reference image."*, and every new prompt written for this game must too.

### 4.1 Backgrounds

**Rules for all backgrounds**

- Format **16:9**, as large as the tool allows (at least 1920 × 1080).
- The game shows backgrounds as a **wide strip** (about 16:7), cutting a bit
  off the top and bottom. Keep the important things in the **middle band**.
- The name of the place is written over the **bottom-left corner**. Keep that
  corner fairly dark and simple.
- **No people in focus.** Characters are shown as portraits on top. Distant,
  blurred silhouettes are fine where the prompt says so.
- Same world as the master image: rain, wet surfaces, amber versus cyan.

#### `bg_capsule_bunk.png`: your capsule

```
Wide 16:9 environment illustration for a noir role-playing game set in
London in 2081. Painterly digital illustration, moody graphic-novel concept
art, visible brush strokes, not a photo, not 3D, not anime.

SUBJECT
The inside of a tiny "capsule" apartment in a stacked housing block in
South London: a space about two metres long and one and a half metres high,
seen from the open doorway with a slightly wide lens.

DETAILS
- A narrow bed with a thin grey blanket, slightly unmade, along the left wall.
- A curved, yellowed plastic ceiling with a faint water stain and one bare
  LED strip, turned off.
- A small shelf above the bed: a chipped mug, an electric kettle, a folded
  towel, a cheap radio, and one small empty space as if something is often
  placed there.
- On a hook by the door: a long dark police raincoat with thin reflective
  strips on the sleeves, still dripping. A cloth filter mask hangs beside it.
- At the far end, a small square window streaked with rain. Through it, only
  a few metres away, the wall of the opposite stack: rows of other capsule
  windows, some lit warm amber, some cold blue, laundry on a gantry.
- Outside, a huge neon advertisement (not readable) paints the ceiling with
  cyan and pink light through the window.
- Cables and a ventilation grille. Condensation on the walls.

LIGHT AND MOOD
Night. The only light is the cyan and pink neon from the window and a small
warm amber glow from the radio's display. Cramped, lonely, but lived in.
Quiet melancholy.

COLOUR
Blue-black and slate grey base, sodium amber and cold cyan accents, a touch
of magenta from the neon.

COMPOSITION
Keep the main details in the middle horizontal band. The bottom-left corner
stays dark and simple (the bed's shadow). No people.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No people. No daylight.
No cartoon style. No frame or border.

Match the style, framing and lighting of the reference image.
```

#### `bg_lambeth_station.png`: Lambeth Station

```
Wide 16:9 environment illustration for a noir role-playing game set in
London in 2081. Painterly digital illustration, moody graphic-novel concept
art, visible brush strokes, not a photo, not 3D, not anime.

SUBJECT
The main open floor of an old Victorian London police station, built in the
1880s and cheaply refitted by a powerful corporation. Seen from just inside
the entrance at eye level.

DETAILS
- High ceilings with old plaster mouldings, cracked and water-stained.
  Exposed cable trays and ventilation ducts bolted on later.
- Tall arched Victorian windows on the right with rain running down them.
  Through the glass, the blurred blue glow of an old-fashioned police lamp
  outside.
- Walls covered in cream and dark green glazed tiles up to waist height.
- Rows of worn wooden desks with modern slim terminals glowing cyan.
  Stacks of paper files (after a historic data collapse, paper matters again).
- In the middle of the floor, a glass-walled office box for the chief
  inspector, lit by one warm desk lamp.
- Wet raincoats with reflective strips hanging on a row of brass hooks.
  Umbrellas dripping into a bucket.
- At the back, the iron bars of the holding cells in shadow.
- A burnt pot of coffee on a hot plate, steam rising. A dead potted plant.
- Two or three distant, blurred officer silhouettes at desks, out of focus.

LIGHT AND MOOD
Evening. The overhead lights are dimmed to save money. Pools of warm amber
from desk lamps against the cold cyan of the screens. Tired, institutional,
slightly crooked.

COLOUR
Blue-black and slate grey base, tiled green, sodium amber and cold cyan
accents.

COMPOSITION
Keep the glass office and the desks in the middle band. The bottom-left
corner stays dark (the shadow of a desk). No one in focus.

MUST NOT CONTAIN
No readable text, letters, numbers or logos on signs, screens or files.
No daylight. No cartoon style. No frame or border.

Match the style, framing and lighting of the reference image.
```

#### `bg_arches_market.png`: the Arches Market

```
Wide 16:9 environment illustration for a noir role-playing game set in
London in 2081. Painterly digital illustration, moody graphic-novel concept
art, visible brush strokes, not a photo, not 3D, not anime.

SUBJECT
A crowded night market under the old Victorian brick railway arches near
Waterloo, London. The camera looks along a row of arches with a slightly
wide lens, at the height of a person.

DETAILS
- Soot-black red-brick arches, wet and shining, with rusty iron girders
  above. An elevated railway line on top, a few lit train windows passing.
- In the foreground on the left, a small noodle stall built into an arch:
  a wooden counter, four stools, big steaming pots, ladles, bowls stacked,
  hanging paper lanterns, a hand-painted sign (no readable text).
- Further along: stalls selling second-hand filter masks hanging from the
  roof like bats, old electronics, synthetic fruit, umbrellas, real spring
  onions in a crate.
- Strings of warm bulbs and coloured lanterns zig-zag between arches. Thick
  black cables everywhere.
- The ground is cobblestones with deep puddles reflecting all the lights.
- Steam and smoke drifting through the scene.
- Distant blurred crowd silhouettes in raincoats, hoods and cloth masks.
  No faces in focus.

LIGHT AND MOOD
Evening, busy. Mostly warm: amber, orange and red lanterns, with cold cyan
from a few screens and one holographic advert. Lively but tired, crowded but
lonely.

COLOUR
Blue-black and slate base, dominant sodium amber and orange, small cyan
accents, a little red.

COMPOSITION
Keep the stalls and arches in the middle band. The bottom-left corner stays
fairly dark (puddle in shadow). No people in focus.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No daylight. No cartoon style.
No frame or border.

Match the style, framing and lighting of the reference image.
```

#### `bg_night_clinic.png`: the Night Clinic

```
Wide 16:9 environment illustration for a noir role-playing game set in
London in 2081. Painterly digital illustration, moody graphic-novel concept
art, visible brush strokes, not a photo, not 3D, not anime.

SUBJECT
An improvised, unlicensed medical clinic inside a single brick railway arch
in South London. Seen from the entrance, looking into the curved arch.

DETAILS
- A curved red-brick ceiling, painted white long ago, now peeling. A
  half-raised metal shutter at the entrance with rain falling beyond it.
- Three or four hospital beds separated by pale green curtains on rails,
  some drawn, some open. Folded blankets.
- A mix of old and new equipment side by side: an old steel trolley, a
  modern cyan-glowing monitor, an oxygen bottle, an IV stand, a
  second-hand scanner held together with tape.
- A sterilising tray with instruments on a small table.
- A kettle on a camping stove, steaming, and a few mismatched mugs.
- A handwritten paper sign taped to the brick (no readable text).
- One warm lamp with a fabric shade hanging low over a treatment chair in
  the middle, the brightest point of the image.
- Rain dripping through one crack into a bucket.

LIGHT AND MOOD
Night. Warm amber from the hanging lamp, soft cyan from the monitors.
Calm, quiet, caring, tired. A safe place in a hard city.

COLOUR
Blue-black and slate base, warm amber in the centre, cool cyan and pale
green accents.

COMPOSITION
Keep the lamp and the treatment chair in the middle band. The bottom-left
corner stays dark and simple. No people.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No blood or gore. No daylight.
No cartoon style. No frame or border.

Match the style, framing and lighting of the reference image.
```

#### `bg_drowned_duck_pub.png`: the Drowned Duck

```
Wide 16:9 environment illustration for a noir role-playing game set in
London in 2081. Painterly digital illustration, moody graphic-novel concept
art, visible brush strokes, not a photo, not 3D, not anime.

SUBJECT
The inside of a traditional London pub built in 1832, whose ground floor
has been flooded for decades. The pub now lives on its first floor. Seen
from near the window that is used as the entrance.

DETAILS
- Dark wood panelling, a long wooden bar with brass beer taps and a brass
  foot rail, old mirrors behind the bar, bottles catching the light.
- In the floorboards, a large square opening with an old railing around it.
  Through it you see the flooded ground floor below: black still water,
  old tables and chairs half under water, a few floating bottles.
- A tall window on the left wall serves as the entrance. Outside it, rain
  and a small wooden boat tied to the frame.
- Worn leather corner booths. Low tables with half-finished pints.
- Above the bar, a flickering holographic football match in soft cyan
  (players are blurred shapes, no text).
- Framed old photographs on the walls (blurred, no faces readable).
- Distant blurred drinkers' silhouettes at the bar, out of focus.

LIGHT AND MOOD
Evening. Warm, deep amber from old pub lamps, brass glowing, a little cyan
from the hologram and reflected in the water below. Cosy but worn, a last
refuge.

COLOUR
Blue-black base, dominant warm amber and brown wood, cyan accents.

COMPOSITION
Keep the bar and the opening to the water in the middle band. The
bottom-left corner stays dark (shadow of the floor). No one in focus.

MUST NOT CONTAIN
No readable text, letters, numbers, logos or brand names. No daylight.
No cartoon style. No frame or border.

Match the style, framing and lighting of the reference image.
```

#### `bg_river_steps.png`: the River Steps

```
Wide 16:9 environment illustration for a noir role-playing game set in
London in 2081. Painterly digital illustration, moody graphic-novel concept
art, visible brush strokes, not a photo, not 3D, not anime.

SUBJECT
Wide old stone steps on the south bank of the River Thames, leading straight
down into the black water. Seen from the top of the steps, looking down and
out across the river.

DETAILS
- Worn, wet, mossy stone steps with iron mooring rings. The lowest steps
  disappear under the water.
- Two or three small wooden boats tied up at the bottom, rocking. One
  lantern on a post at the water's edge.
- On the left edge, the end of a Victorian brick railway arch with faint
  amber light from inside.
- Across the wide black river, the drowned city: Georgian and Victorian
  buildings flooded up to their lower floors, lit windows only higher up.
- Rising above everything on the right, the Meridian Needle: a colossal
  tapering skyscraper of dark smoked glass, its wide square glass base
  enclosing the whole lit dome of St Paul's Cathedral, its four sides
  narrowing into a slim top lost in the clouds, a thin cyan light line up
  each corner.
- A giant, softly blurred hologram of a calm woman's face looking down over
  the city, in cyan.
- Lantern-lit water taxis on the river. Mist low on the water. Rain rings on
  the surface.

LIGHT AND MOOD
Deep night. Cold cyan from the tower and hologram, long reflections on the
water, a little warm amber from the lantern and the arch. Still, wide,
lonely. A place to think, or to disappear.

COLOUR
Blue-black and slate base, dominant cold cyan, small amber accents, tiny red
aircraft warning lights on the tower.

COMPOSITION
Keep the river, the tower and the boats in the middle band. The bottom-left
corner stays dark (the shadow of the steps). No people.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No people. No daylight.
No cartoon style. No frame or border.

Match the style, framing and lighting of the reference image.
```

### 4.2 Portraits

**Rules for all portraits**

- Format **square 1:1**, at least 1024 × 1024.
- **The same framing every time:** head and shoulders, face in the upper
  middle, eyes about one third from the top, looking slightly to the side
  of the camera.
- **Dark, almost black background** with only a hint of the place behind.
- **One warm key light** from one side and **one cold cyan rim light** from
  the other, unless the prompt says otherwise. That is what makes them look
  like one set.
- Make 4–8 versions of each and keep the one that looks most like the
  same painter made all of them.
- The reference image can "leak" details such as clothing or rank
  insignia into the new portrait. If something is copied that should not be,
  name it in the prompt's *MUST NOT CONTAIN* part (as the player template
  does for rank insignia).
- **Style reference:** use the finished Okafor-Lyle portrait
  (`public/assets/por_okafor_lyle.jpg`) as the reference image for every
  other portrait, not the master image. The line *"Match the style,
  framing and lighting of the reference image."* is already at the end of
  every prompt.
- Paste **only** the character's prompt. The negative prompt is only for
  tools with a separate negative field (Stable Diffusion, Leonardo); in
  ChatGPT or Gemini the *MUST NOT CONTAIN* part is enough.

#### `por_okafor_lyle.png`: Chief Inspector Adaeze Okafor-Lyle

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking slightly
past the viewer. Dark, almost black background with a faint hint of a glass
office wall and blurred cyan screens behind her.

CHARACTER
A Black British woman in her late fifties, the chief inspector of a run-down
London police station, thirty-one years in the job, close to retirement.
Short natural grey hair, cut close. Reading glasses on a thin chain around
her neck. Tired, intelligent, steady eyes that have seen everything. A firm
mouth that rarely smiles but is not unkind. Fine lines on her forehead.
She wears a dark navy police officer's coat with a high collar, thin cyan
corporate piping on the shoulders, and a small silver rank badge.

LIGHT
Warm amber light from a desk lamp on her left side. Cold cyan rim light from
screens on her right. Deep shadows.

MOOD
Authority, exhaustion, integrity. A good person running a compromised system.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No cartoon style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_varley.png`: Sergeant Tom Varley

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking slightly
past the viewer. Dark, almost black background with a hint of a pub's dark
wood and amber lights behind him.

CHARACTER
A white British man in his mid-forties, a police sergeant with twenty-two
years on the job. Broad, solid build. Short brown hair, damp from the rain,
going grey at the temples. Two days of stubble. A pale scar cutting through
his left eyebrow. A crooked, warm, friendly half-smile, but tired, worried
eyes, as if he owes someone money. He wears a long dark police raincoat with
thin reflective strips, collar up, rain drops on the shoulders, and a
loosened dark tie.

LIGHT
Warm amber pub light from his left. Faint cold cyan rim light from his
right. Rain drops catching the light.

MOOD
Funny, kind, reliable on the surface, with a secret underneath.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No cartoon style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_wren.png`: Wren, the night-clinic nurse

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking calmly
almost straight at the viewer. Dark, almost black background with a faint
hint of a curved brick ceiling and a pale green curtain.

CHARACTER
A woman of South Asian descent who looks about thirty, small and slight.
She is an artificial human, a replicant nurse, but looks fully human. Dark
hair tied back in a practical low knot, a few loose strands. A calm,
composed, gentle face, steady dark eyes, no make-up. Under her left eye, a
small neat line of tiny red tattooed marks like a serial code (not
legible), which she does not try to hide. She wears pale blue medical
scrubs under a worn, oversized grey knitted cardigan with the sleeves pushed
up, and a stethoscope around her neck.

LIGHT
Soft warm amber lamp light from her left. Cold cyan monitor light from her
right, catching the red marks under her eye.

MOOD
Quiet strength, compassion, guardedness. Someone who has stitched up half
the neighbourhood and trusts almost no one.

MUST NOT CONTAIN
No readable text, letters or logos. No cartoon or anime style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_pryce.png`: Halloran Pryce, Meridian liaison

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking directly
at the viewer. Dark, almost black background with a faint, clean cyan
gradient, unlike everyone else's warm surroundings.

CHARACTER
A white British man in his mid-thirties, a corporate liaison officer.
Perfectly combed sandy-blond hair, clean-shaven, smooth skin, no marks at
all. A polite, thin, practised smile that does not reach his pale grey eyes.
He is the only person in the city who is completely dry. Expensive
charcoal suit, crisp white shirt, slim dark tie, and a small glowing cyan
pin on his lapel, a simple geometric meridian-line symbol.

LIGHT
Clean, cold, even cyan-white light, almost clinical, with only a tiny touch
of warm amber on one cheek.

MOOD
Friendly on the surface, unsettling underneath. A man who keeps very good
records about you.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No cartoon style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_bisi.png`: Auntie Bisi

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking slightly
past the viewer as if about to tell you off. Dark background with steam and
blurred paper lanterns behind her.

CHARACTER
A Nigerian-British woman in her mid-sixties who runs a noodle stall under
the railway arches. Round, strong face, high cheekbones, laughter lines and
sharp, shrewd, warm eyes. A colourful patterned head wrap in deep orange and
indigo. Reading glasses pushed up onto the wrap. Small gold earrings. A
padded, quilted dark coat with a stained cooking apron over it, and a
wooden ladle resting on her shoulder.

LIGHT
Warm amber and orange lantern light from her left, steam glowing around
her. A faint cold cyan rim light from the right.

MOOD
Sees everything, says a lot, feeds everyone. Warmth with a hard edge.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No cartoon style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_moll.png`: Moll, the runaway Steward

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking straight
at the viewer, pleading. Dark background with a hint of black river water
and a lantern behind her.

CHARACTER
A young woman who looks about twenty-two. She is an artificial human, a
domestic servant replicant who ran away, but looks fully human. Light
brown hair, wet from the rain, sticking to her forehead. A gentle, pretty,
frightened face, wide eyes, lips pressed together. A dark scarf she has just
pulled down from her face. Under her left eye, a raw, shiny burn where she
tried to burn off a serial number, partly covered by a small white clinic
dressing taped at the edge. Under a stolen, too-large man's overcoat, the
neat white collar of a household servant's uniform.

LIGHT
Cold cyan light from the river on her right, a little warm amber from a
lantern on her left. Rain drops on her face and hair.

MOOD
Fear, dignity, exhaustion, hope. Not a victim and not a threat: a person.

MUST NOT CONTAIN
No gore. No readable text, letters, numbers or logos. No cartoon or anime
style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_cutter.png`: Cutter, the Tide boatman

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking sideways
at something off-camera. Dark background with mist and black water.

CHARACTER
A thin, weathered man in his fifties, a smuggler who runs boats on the
flooded Thames. Gaunt face, hollow cheeks, deep lines, grey stubble, a
thin mouth. Watchful, narrow eyes that miss nothing. A dark, heavy oilskin
coat with the hood up, rain running off the edge. A faded knitted scarf. A
small brass earring.

LIGHT
Lit from below by a warm amber lantern, harsh shadows on his face. A thin
cold cyan rim light from behind. Mist in the air.

MOOD
Quiet, practical, dangerous if needed. Does business, not favours.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No cartoon style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_dougie.png`: Dougie, landlord of the Drowned Duck

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking slightly
past the viewer. Dark background with a hint of brass beer taps, bottles and
a dark wood bar.

CHARACTER
A white British pub landlord in his early seventies. Bald on top with a
fringe of white hair, a big grey walrus moustache, red-veined cheeks,
twinkling but tired blue eyes. A white shirt with sleeves rolled up, a
dark waistcoat, braces, and a bar towel over one shoulder. Big, worn hands.

LIGHT
Deep warm amber pub light from his left, brass reflections. A faint cyan
glow from a hologram on his right.

MOOD
Stubborn, funny, proud of his pub, has seen the city drown and refuses to
leave.

MUST NOT CONTAIN
No readable text, letters, numbers, logos or brand names. No cartoon style.
No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_crane.png`: Inspector Silas Crane, the Tallymen

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking straight
through the viewer. Pure dark background, almost no detail.

CHARACTER
A tall, gaunt white man in his mid-forties, an elite hunter of runaway
replicants with a perfect record. Close-cropped steel-grey hair, sharp
cheekbones, a long straight nose, thin lips. Very pale grey eyes with no
expression at all. An immaculate long grey coat with a high collar,
buttoned to the throat, rain beading on the shoulders. Black leather gloves.

LIGHT
Cold, hard cyan rim light from behind and the side. Almost no warm light at
all, only the faintest amber touch on one eye.

MOOD
Patient, polite, absolutely without mercy. The most frightening person in
the room, and he knows it.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No weapons in frame. No cartoon
style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_player_01.png` … `por_player_08.png`: player portraits

The eight portraits the player chooses from in character creation. Use the
template and replace `[SUBJECT]` with one line from the list. All eight must
look like a matching set: same framing, same coat, same light.

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking slightly
past the viewer. Dark, almost black background with a faint blur of rain and
distant amber and cyan city lights.

CHARACTER
[SUBJECT]
They are a brand-new probationary police constable, the lowest rank, in a
run-down, corporate-owned police force.
They wear a plain, long dark police raincoat with the collar turned up and
two thin reflective strips around the upper sleeves only. The shoulders are
completely plain: no epaulettes, no rank insignia, no badges, no pins, no
stripes or piping on the shoulders. Rain drops on the fabric and in the hair.
Calm, neutral, slightly guarded expression, as if they are not sure the
memories in their head are their own.

LIGHT
Warm amber light from the left, cold cyan rim light from the right, rain
drops catching both.

MOOD
Tired, determined, alone in a big city.

REFERENCE IMAGE
Use the reference image only for the painting style, framing and lighting.
Do not copy the person, the clothing, the rank insignia or the background
details from it.

MUST NOT CONTAIN
No rank insignia, epaulettes or shoulder badges. No readable text, letters,
numbers or logos. No cartoon or anime style. No frame.

Match the style, framing and lighting of the reference image.
```

| File | `[SUBJECT]` |
|---|---|
| `por_player_01.png` | A white woman in her mid-twenties with short dark hair, freckles and grey-green eyes. |
| `por_player_02.png` | A Black man in his early thirties with close-cropped hair and a short neat beard. |
| `por_player_03.png` | An East Asian woman in her thirties with a straight black bob and a small scar on her chin. |
| `por_player_04.png` | A South Asian man in his late twenties with neat dark hair and a thin moustache. |
| `por_player_05.png` | A white man in his fifties with grey stubble, a weathered face and a broken nose. |
| `por_player_06.png` | A Black woman in her forties with long braids tied back and a calm, direct look. |
| `por_player_07.png` | An androgynous person in their twenties of mixed heritage, with shaved sides and a short dark crest of hair. |
| `por_player_08.png` | A woman of Middle Eastern heritage in her forties with dark hair in a low bun and fine lines around her eyes. |

### 4.3 The district map

#### `map_bankside.png`: map of Bankside

The map in the side panel (desktop) and the *Map* tab (phone). The game draws
the place names and the glowing dots on top, so the image must have **no
text**. The places should be roughly where the prompt says; Claude moves the
dots to match the finished image.

```
Square 1:1 illustrated district map for a noir role-playing game set in
London in 2081. Painterly digital illustration, moody graphic-novel concept
art, visible brush strokes, not a photo, not 3D, not anime, not a clean
vector map.

SUBJECT
A top-down, slightly tilted bird's-eye view of one small South London
district called Bankside (around Waterloo and Lambeth), at night in the rain,
painted like an old detective's map that has come to life. The River Thames
runs along the top edge.

LAYOUT (positions as percent from the left and from the top)
- Top edge, about the top fifth of the image: the wide black River Thames,
  glossy with rain, a few lantern-lit boats, long cyan reflections. Across
  the river at the top right, only the base of a colossal dark glass tower
  with thin cyan lines, cut off by the top edge.
- About 30% left, 22% down, at the riverbank: wide stone steps going down
  into the water, a single warm lantern, small boats tied up.
- About 50% left, 33% down: an old pub with a flooded ground floor, warm
  amber windows, a boat moored at a first-floor window.
- About 76% left, 44% down: one brick railway arch with a half-raised
  shutter and a soft warm lamp glow inside (a small clinic).
- About 38% left, 58% down: a Victorian police station, a solid brick and
  stone building with tall arched windows and a blue police lamp outside.
- About 60% left, 69% down: a long row of Victorian railway arches with a
  busy market under them, lanterns, steam and stalls, an elevated railway
  line on top running diagonally.
- About 18% left, 80% down: tall stacked housing towers made of capsule
  apartments, tiny lit windows, gantries and laundry lines.
- In between: narrow wet cobbled streets, rooftops, chimneys, cables,
  puddles, flooded patches reflecting light. Darker, quieter areas towards
  the edges and corners.

LIGHT AND MOOD
Night. Each of the seven places glows softly (mostly warm amber, the river
and tower cold cyan) so they stand out from the dark streets around them.
Rain streaks over everything. Quiet, lonely, melancholic.

COLOUR
Blue-black and slate grey base, sodium amber and cold cyan accents, tiny red
lights.

COMPOSITION
Keep the seven places clearly separated with dark space between them, so
the game can put a small label under each. Keep the four corners dark.

MUST NOT CONTAIN
No text, labels, letters, numbers, street names, compass rose, legend or
logos. No people in focus. No daylight. No cartoon style. No frame or border.

Match the style, framing and lighting of the reference image.
```

Reference image: `master.jpg`.

### 4.4 Later

| File | Prompt idea |
|---|---|
| `map_london.png` | Top-down stylised map of London as a dark, painted city map, the Thames as a black glossy river, districts as glowing shapes, a giant tower in the City, flooded areas in the east shown as water with tower tops. Minimal, no text. (For v0.2, when more districts arrive.) |

### 4.5 New in v0.1.1: patrol jobs

Characters from the patrol jobs and the flat you can move to after your first
promotion. Use the Okafor-Lyle portrait as reference for the portraits.

#### `por_pip.png`: Pip, the market kid

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking up at
the viewer warily. Dark background with blurred market lanterns and steam.

CHARACTER
A thin girl of about ten, human, born in the South London slums. Grubby
face, sharp clever eyes, chapped lips, short choppy dark-blonde hair under the
hood of a much-too-big grey hoodie. One sleeve is torn. She clutches the
hood's drawstrings with a small dirty hand.

LIGHT
Warm amber lantern light from the left, cold cyan rim light from the
right. Rain drops on the hood.

MOOD
Defiant, hungry, ready to run. A survivor, not a victim.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No cartoon style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_ox.png`: Ox, the M2 Porter

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking down
and slightly away from the viewer. Dark background with wet brick and gantries.

CHARACTER
A huge, broad man who looks about forty: an artificial human built for
heavy dock labour, but fully human in appearance. Shaved head, heavy brow,
kind and very tired brown eyes, a broken nose. Under his left eye, a small
line of tiny red tattooed marks like a serial code (not legible). Faded
orange work overalls over a thermal shirt, a dock worker's hook on a strap
over one shoulder.

LIGHT
Cold cyan light from a torch on the right, a faint warm amber glow from
the left. Rain on his scalp and shoulders.

MOOD
Gentle, obedient, frightened of breaking a rule. Strength he is not
allowed to use.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No cartoon style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_doyle.png`: Harry Doyle, Guild docker

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, glaring
straight at the viewer. Dark background with blurred railway arches.

CHARACTER
A white British dock worker in his late forties, thick neck, heavy jaw,
broken veins on the cheeks, cropped greying ginger hair, a split lip.
A worn waxed union jacket with a small embroidered union badge of two
clasped hands (no text), a flat cap pushed back.

LIGHT
Warm amber light from the left, cold cyan rim light from the right.

MOOD
Angry, proud, frightened for his job and his family. Not a villain:
a man with nowhere to put his anger.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No cartoon style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_kaur.png`: Mrs Kaur, the worried mother

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking
pleadingly past the viewer. Dark background with market steam.

CHARACTER
A Punjabi-British woman in her late forties, tired face, dark circles
under her eyes, grey streaks in black hair tied back under a damp dupatta.
She holds a small cheap plastic photo against her chest. A worn padded coat.

LIGHT
Warm amber lantern light from the left, faint cyan rim from the right.

MOOD
Worry, exhaustion, stubborn love.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No cartoon style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_dev.png`: Dev Kaur, wants to go off-world

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking
defiantly at the viewer. Dark pub background with brass and amber lamps.

CHARACTER
A thin Punjabi-British young man of nineteen, sharp cheekbones, a faint
moustache he is proud of, wet black hair pushed back. A cheap jacket
with a bright, glossy off-world recruitment pin (abstract planet shape,
no text).

LIGHT
Warm amber pub light from the left, cold cyan glow from a tablet below.

MOOD
Hope, impatience, about to make a terrible decision.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No cartoon style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_sallow.png`: Mr Sallow, Meridian Housing bailiff

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking down
at something below the frame. Dark background with a stairwell.

CHARACTER
A thin, pale, balding man in his fifties, rimless glasses, pinched mouth.
A grey waterproof suit, a corporate lanyard with a blank cyan card, a
clipboard held against his chest.

LIGHT
Cold cyan light, almost no warm light.

MOOD
Bored, precise, untouched by anything. Paperwork as a weapon.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No cartoon style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_mugger.png`: The masked man

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, eyes locked on
the viewer. Dark background, rain, the edge of a railway arch.

CHARACTER
A man in his twenties whose face is hidden behind a dirty cloth filter
mask and a dark hood; only wide, desperate, bloodshot eyes are visible.
A long kitchen knife held up near his face, catching the light.

LIGHT
Harsh warm amber light from below and left, cold cyan rim from the right.

MOOD
Desperate and dangerous. More frightened than you are.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No cartoon style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `por_heavy.png`: Bill, the Tide heavy

```
Square 1:1 character portrait for a noir role-playing game set in London
in 2081. Painterly digital illustration, moody graphic-novel concept art,
visible brush strokes, not a photo, not 3D, not anime.

FRAMING
Head and shoulders, centred, eyes one third from the top, looking at the
viewer without expression. Background of black river and mist.

CHARACTER
A big, bearded smuggler in his thirties, shaved head, a tattooed wave on
his neck (no text), a heavy dark oilskin and a thick rope over one shoulder.
A knife handle at his chest.

LIGHT
Warm lantern light from below, cold cyan rim from behind.

MOOD
Calm, patient, paid to be frightening.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No cartoon style. No frame.

Match the style, framing and lighting of the reference image.
```

#### `bg_flat.png`: your flat on Roupell Street

```
Wide 16:9 environment illustration for a noir role-playing game set in
London in 2081. Painterly digital illustration, moody graphic-novel concept
art, visible brush strokes, not a photo, not 3D, not anime.

SUBJECT
A small one-room flat on the first floor of an old Victorian brick terrace
in South London. Seen from the door, slightly wide lens.

DETAILS
- A real double bed with a heavy wool blanket, a small kitchenette with a
  two-ring stove, a dented kettle and a few real plates.
- A tall sash window that opens, rain on old glass, and outside a wet
  cobbled street with gas-style lamps and the dark terrace opposite.
- An old cast-iron radiator, a worn armchair by the window, a shelf with a
  few books and one small empty space for a keepsake.
- A long dark police raincoat on a hook by the door, a filter mask beside it.
- Peeling wallpaper with a faded floral pattern, a damp stain in one corner.

LIGHT AND MOOD
Evening. A warm amber table lamp, cold cyan light from the street through
the window. For the first time, a place that feels like home. Quiet,
tired, a little hopeful.

COLOUR
Blue-black and slate base, warm amber dominant inside, cyan from outside.

COMPOSITION
Keep the bed, window and armchair in the middle band. The bottom-left
corner stays dark and simple. No people.

MUST NOT CONTAIN
No readable text, letters, numbers or logos. No people. No daylight.
No cartoon style. No frame or border.

Match the style, framing and lighting of the reference image.
```

Reference image: `master.jpg`.

### Where to put the images

Save each image in the folder **`public/assets/`** in the repository, with
exactly the file name in the tables above (e.g. `public/assets/por_wren.png`).
The master image goes in as `public/assets/master.png` and becomes the title
screen. You can upload files on github.com: open the folder, click
**Add file → Upload files**. The game picks them up automatically; until
then it shows drawn placeholders.

### Tips

- Keep **the same framing** for all portraits (same crop, same lighting).
- If a portrait comes out with the wrong mood, ask for a change in plain
  words, e.g. *"Same person, same light, but more tired and less smiling."*
- The easiest way: **send the images to Claude in the chat**. Claude names
  them, shrinks them to JPG (about 350 kB each) and puts them in the game.
  The file names above end in `.png`; in the game the backgrounds and the
  master image are stored as `.jpg` (see `public/assets/README.md`).
- Extra expressions (angry, sad, scared) are planned for a later version.
  Save good extra versions if you get them, e.g. `por_wren_sad.png`, but the
  game does not use them yet.

---

## 5. Concept sheets (reference art)

### Approved sheets

These are canon. Use them as reference images for anything they show. They
are also shown in the game, in the **Dossier**.

| File | Shows | Use as reference for |
|---|---|---|
| `public/assets/sheets/sheet_police_patrol.jpg` | Patrol uniform, kit, rank patches | Any ordinary police officer |
| `public/assets/sheets/sheet_police_tactical.jpg` | Tactical unit, armour, HUD scan | Raids, riots, sweeps |
| `public/assets/sheets/sheet_london.jpg` | City map, civic buildings, infrastructure, palette | Any new district or building |
| `public/assets/sheets/sheet_needle.jpg` | The Meridian Needle from every side | Anything with the Needle in it |
| `public/assets/sheets/sheet_replicants.jpg` | The four replicant models, serial, Labour Card, curfew band | Any replicant |
| `public/assets/sheets/sheet_factions.jpg` | Emblems, graffiti, a typical member and colours for each faction | Faction members, graffiti, icons |
| `public/assets/sheets/sheet_people.jpg` | Eight kinds of Londoner, masks, credit grades, rain gear, food | Any civilian |
| `public/assets/sheets/sheet_vehicles.jpg` | Boats, aircars, the tram, the off-world shuttle | Any vehicle |
| `public/assets/sheets/sheet_props.jpg` | Labour Card, memory chip, scrip, keepsakes and other objects | Any object or item icon |
| `public/assets/sheets/sheet_signage.jpg` | Posters, graffiti, street, pub and checkpoint signs | Any wall, poster or sign in a scene |

For a new image, upload the relevant sheet **and** the style reference
(`master.jpg` for scenes, the Okafor-Lyle portrait for portraits).

### Prompts

Concept sheets lock down how things look, so every later image agrees. They
are used as **reference images** for new art, and can be shown in the game
later (a codex or gallery).

Rules that differ from the rest of the guide:

- Sheets **may** have short labels and headings. Keep every label to one to
  four words and write the exact words in the prompt; image tools garble
  long text. If a label comes out misspelt, ask the tool to fix that label
  only.
- Light grey-blue paper background with dark panels, like an art bible page.
- Our own designs only. If you upload another game's sheet as a layout
  reference, the prompt says to copy the **layout** only.
- **No crowns anywhere**, except as the emblem of the Restoration (the
  monarchist faction). The monarchy was abolished in 2057. The Met's badge
  is the Meridian mark (a thin vertical cyan line through a ring) with the
  word MET.

### 5.1 `sheet_police_patrol.png`: the Met patrol constable

```
Wide 3:2 character concept sheet (art bible page) for a noir role-playing
game set in London in 2081. Painterly digital concept art with crisp
technical layout, visible brush strokes on the figures. Light grey-blue
textured paper background, dark slate header bar and panel frames.

HEADER (exact text)
"MET-MERIDIAN CONSTABULARY — PATROL UNIFORM"
A small round badge in the top-left corner: a thin vertical cyan line
through a silver ring.

MAIN AREA: TURNAROUND
The same police constable shown three times, full body, standing straight:
front view, side view, back view. Gender-neutral build, face visible in the
front view: tired, calm, ordinary. The uniform:
- A long dark navy waterproof greatcoat reaching below the knee, double-
  breasted, high stand-up collar, heavy and wet-looking, a short shoulder
  cape for the rain.
- Two thin silver-white reflective bands around each upper sleeve and one
  around the hem of the coat.
- On the back of the coat, in silver-grey block letters: "MET".
- A modernised British police custodian helmet in dark navy, rounded, with
  a small badge on the front: the cyan line through a silver ring. No crown.
- Plain shoulders (rank is shown on the sleeve).
- A black leather duty belt over the coat with pouches, a holstered pistol
  on the right hip, a radio clipped to the left shoulder with a coiled cord.
- A cloth-and-carbon filter mask hanging around the neck.
- Dark trousers, heavy black waterproof boots.
- In the side view, a long black umbrella hooked on the belt.

RIGHT COLUMN: DETAIL PANELS (each with a short label)
1. "COLLAR BADGE": the cyan-line-in-ring badge on the collar.
2. "SLEEVE BANDS": the reflective bands, close up, wet.
3. "RANK": three small sleeve patches side by side: blank (constable),
   three chevrons (sergeant), one silver bar (inspector).
4. "FILTER MASK": the cloth filter mask, close up.
5. "HELMET": the custodian helmet from the side.

BOTTOM ROW: EQUIPMENT (each with a short label)
"SIDEARM" (a compact old-fashioned service pistol in a holster),
"EMPATHY KIT" (a small handheld device with a single lens on a short arm
and a tiny cyan screen), "NOTEBOOK" (a battered paper notebook and pencil:
paper matters again), "HANDCUFFS", "UMBRELLA" (a long black service umbrella).

PALETTE STRIP (bottom right, five swatches with labels)
"NAVY #1A2433", "SLATE #2C3644", "SILVER #A9B2BC", "SODIUM #F0A64A",
"CYAN #5FD6E0".

LIGHT AND MOOD
Even studio light on the figures with a faint warm amber key from the left
and cool cyan rim from the right. Rain beads on the coat. Worn, practical,
underpaid, very British.

MUST NOT CONTAIN
No crowns. No gas-mask helmets, no armbands. No other text than the labels
listed. No cartoon or anime style.

REFERENCE IMAGE
Use the reference image for painting style, light and mood. If a concept
sheet from another game is uploaded, copy only its layout, never its designs.

Match the style, framing and lighting of the reference image.
```

Reference image: `master.jpg` (and optionally a concept sheet for layout).

### 5.2 `sheet_police_tactical.png`: the Met tactical unit

```
Wide 3:2 character concept sheet (art bible page) for a noir role-playing
game set in London in 2081. Painterly digital concept art with crisp
technical layout, visible brush strokes on the figures. Light grey-blue
textured paper background, dark slate header bar and panel frames.

HEADER (exact text)
"MET-MERIDIAN CONSTABULARY — TACTICAL UNIT"
A small round badge in the top-left corner: a thin vertical cyan line
through a silver ring.

MAIN AREA: TURNAROUND
The same tactical officer shown three times, full body: front view, side
view, back view. Used for riots, raids and Labour Card sweeps; paid for by
Meridian, heavier and far better equipped than the ordinary police. Big,
bulky, armoured, faceless. The kit:
- An angular, armoured full helmet in dark gunmetal: a narrow horizontal
  smoked visor slit across the eyes, layered plates over the jaw and the
  back of the head, two short swept-back fins on the sides holding thin
  radio antennas. A dark knitted hood or balaclava under the helmet, pulled
  up around the neck. A thin cyan light line along the visor edge.
- Heavy segmented body armour in matte navy-black and gunmetal: layered
  chest plates, large rounded shoulder plates, armoured forearms and thick
  armoured gloves, worn over a dark tactical jacket with a high collar.
- A white rectangular patch on the chest with black block letters: "MET".
- One small red strobe light on the right shoulder plate and one blue strobe
  light on the left.
- Thin silver reflective bands around the upper arms with a cyan line next
  to them, so it still belongs with the patrol uniform.
- On the back plate, in silver-grey block letters: "MET TACTICAL".
- Armoured thigh plates and knee guards, heavy boots.
- A short black carbine on a sling across the chest, an extending baton,
  a transparent riot shield in the side view with the cyan-line-in-ring
  mark in its centre.
- Rain beads and streaks of water on all the armour.

RIGHT COLUMN: DETAIL PANELS (each with a short label)
1. "VISOR": the helmet from the front, the narrow smoked visor slit, rain on
   the plates, the antennas.
2. "SHOULDER LIGHTS": the red and blue strobes on the shoulder plates,
   glowing in the rain.
3. "CHEST PATCH": the white "MET" patch, worn and wet.
4. "BACK PLATE": the "MET TACTICAL" lettering, scratched.
5. "HUD SCAN": what the officer sees through the visor: a floating cyan
   holographic overlay of a suspect's skeleton and brain, with a pulse line
   and a small red warning box (tiny unreadable text only). Used to spot
   replicants and check Labour Cards.

BOTTOM ROW: EQUIPMENT (each with a short label)
"CARBINE", "BATON", "FLASH CHARGE" (a small grenade-like canister),
"RESTRAINTS" (heavy plastic cuffs), "SCANNER" (a rugged handheld Labour
Card scanner with a cyan screen).

PALETTE STRIP (bottom right, five swatches with labels)
"NAVY #1A2433", "GUNMETAL #2A2F36", "SILVER #A9B2BC", "CYAN #5FD6E0",
"WARNING RED #E05A5A".

LIGHT AND MOOD
Colder than the patrol sheet: mostly cyan rim light, only a little warm
amber, red and blue strobe glints. Intimidating, anonymous, corporate, the
fist of Meridian inside a police uniform.

MUST NOT CONTAIN
No crowns. No gas-mask faces, no armbands, no animal ears. No other text
than the labels listed. No cartoon or anime style.

REFERENCE IMAGE
Use the reference image for painting style, light and mood. If a concept
sheet from another game is uploaded, copy only its layout, never its designs.

Match the style, framing and lighting of the reference image.
```

Reference image: the finished patrol sheet, so both uniforms belong together.

### 5.3 `sheet_london.png`: London 2081, visual identity

```
Wide 16:9 world concept sheet (art bible page) for a noir role-playing game
set in London in 2081. Painterly digital concept art in neat panels with
short labels. Light grey-blue textured paper background, dark slate header
bar and panel frames with a thin cyan line under the header.

HEADER (exact text)
"LONDON 2081 — VISUAL IDENTITY"
Subtitle: "MASTER SHEET — THE CITY"

PANEL 1, LARGE, TOP LEFT: "CITY MAP"
A painted top-down map of London with the River Thames as a wide dark band
running through the middle. Districts outlined in thin white lines, each
with a short label:
"SQUARE MILE" (north bank, a sealed dome of glass and the tower),
"WESTMINSTER SHALLOWS" (west, half under water),
"BANKSIDE" (south bank, opposite the tower),
"DROWNED EAST" (east, tower tops sticking out of the water, hatched in blue),
"DEEP LINES" (dotted lines of old underground tunnels),
"THAMES BARRIER" (ruined gates far east),
"HEATHROW ASCENSION" (far west, a launch tower).
A tiny north arrow. The flooded areas are clearly shown as water.

PANEL 2, TALL, RIGHT: "THE MERIDIAN NEEDLE"
A colossal tapering skyscraper of dark smoked glass, far taller than
anything else: a wide square glass base flaring out at ground level and
enclosing the whole lit dome of St Paul's Cathedral, four sides narrowing
into a slim blunt top in the clouds, a thin cyan light line up each corner,
red aircraft lights near the top. A height scale on the left with labels "0 m", "400 m", "800 m",
"1200 m".

PANEL 3, ROW OF THREE: "CIVIC"
"LAMBETH STATION" (a Victorian brick police station with tall arched
windows and a blue police lamp), "GLASS ASSEMBLY" (a glass hall on stilts
over flooded Parliament Square, Big Ben's tower behind it half in water),
"MERIDIAN HOUSING" (tall stacks of capsule apartments with gantries and
laundry).

PANEL 4, ROW OF FIVE SMALL: "INFRASTRUCTURE"
"FILTER TOWER" (a rusted air-filter chimney), "CHECKPOINT" (a Labour Card
scanner gate), "HOLO BILLBOARD" (a giant calm woman's face in cyan),
"FLOOD GATE" (a steel gate on an old canal), "WATER TAXI" (a narrow boat
with a lantern).

PANEL 5, ROW OF THREE: "THE EDGES"
"DROWNED EAST" (towers in the water with rope bridges), "DEEP LINES" (an
old Underground entrance with its round sign, half flooded, no readable
station name), "THAMES BARRIER" (rusted barrier gates in the estuary).

RULE LINES under panels (exact text, small):
"THE RIVER DIVIDES THE CITY · THE NEEDLE STANDS ABOVE IT"
"OLD BRICK BELOW · MERIDIAN GLASS ABOVE"

PALETTE STRIP (bottom right, six swatches with labels)
"NIGHT #07090D", "SLATE #2C3644", "BRICK #6B3A2E", "SODIUM #F0A64A",
"MERIDIAN CYAN #5FD6E0", "WARNING RED #E05A5A".

LIGHT AND MOOD
Every illustration at night in the rain, warm amber for old London, cold
cyan for Meridian. Melancholic, grand, drowning.

MUST NOT CONTAIN
No crowns. No alien or sci-fi metal on old buildings: Meridian is glass,
black stone and cyan light only; everything else is old brick, stone and
rust. No other text than the labels listed. No cartoon style.

REFERENCE IMAGE
Use the reference image for painting style, light and mood. If a concept
sheet from another game is uploaded, copy only its layout, never its designs.

Match the style, framing and lighting of the reference image.
```

Reference image: `master.jpg`.

### 5.4 `sheet_needle.png`: the Meridian Needle, structural reference

```
Wide 3:2 architecture concept sheet (art bible page) for a noir
role-playing game set in London in 2081. Painterly digital concept art in
neat panels with short labels. Light grey-blue textured paper background,
dark slate header bar and panel frames.

HEADER (exact text)
"THE MERIDIAN NEEDLE — STRUCTURAL REFERENCE"

THE BUILDING
The headquarters of Meridian Holdings in the City of London. One colossal
tapering skyscraper of dark smoked glass, square in plan. A wide glass base
flares out at ground level and encloses the whole real dome of St Paul's
Cathedral, kept inside like a museum object, warm light on the old stone.
The four sides narrow steadily into a slim blunt top lost in the clouds,
about 1200 m up. A fine grid of glass panels. A thin, precise cyan light
line runs up each of the four corners. Small clusters of red aircraft
lights. Floodwater laps at the outer
plaza. Not alien, not organic: clean, corporate, monumental.

PANELS (each with a short label)
1. "FRONT ELEVATION" (large, left): the whole tower in the rain with a
   height scale "0 m", "400 m", "800 m", "1200 m", the top in the clouds.
2. "SIDE ELEVATION": a narrow side view.
3. "PLAN VIEW": seen from above, the square tower and the round dome inside
   its base, the river below.
4. "BASE — ST PAUL'S": the dome inside the glass atrium, tiny people for
   scale, warm light on stone, cold cyan on glass.
5. "CORNER LINES": close-up of a corner with the cyan light line and rain
   running down the glass.
6. "IN CONTEXT": the tower seen from the flooded South Bank across the
   Thames, Victorian railway arches in front.
7. "SCALE": a small silhouette row: "LAMBETH STATION", "BIG BEN",
   "THE NEEDLE". The Needle is about twelve times taller than Big Ben.

PALETTE STRIP (bottom, four swatches with labels)
"SMOKED GLASS #1B2230", "BLACK STONE #0E1116", "MERIDIAN CYAN #5FD6E0",
"PORTLAND STONE #B8B2A3".

LIGHT AND MOOD
Night and dusk, heavy rain, low clouds glowing from below. Silent power.

MUST NOT CONTAIN
No spikes, no twin prongs, no alien metal, no cables hanging off it. No
crowns. No other text than the labels listed. No cartoon style.

REFERENCE IMAGE
Use the reference image for painting style, light and mood. If a concept
sheet from another game is uploaded, copy only its layout, never its designs.

Match the style, framing and lighting of the reference image.
```

Reference image: `public/assets/sheets/sheet_needle.jpg` (the approved sheet).

### 5.5 `sheet_replicants.png`: replicant models

```
Wide 3:2 character concept sheet (art bible page) for a noir role-playing
game set in London in 2081. Painterly digital concept art with crisp
technical layout, visible brush strokes on the figures. Light grey-blue
textured paper background, dark slate header bar and panel frames.

HEADER (exact text)
"MERIDIAN LICENSED LABOUR — REPLICANT MODELS"
A small round badge in the top-left corner: a thin vertical cyan line
through a silver ring.

MAIN AREA: LINE-UP
Four artificial humans (replicants) standing side by side, full body, front
view, against a faint height chart. They look completely human. Each has a
small line of tiny red tattooed marks like a serial code under the left eye
(not legible). A short label under each figure:
1. "M2 PORTER": a huge, broad man built for heavy dock and sewer labour,
   shaved head, faded orange work overalls, thermal shirt, a dock hook on a
   strap, heavy boots. Patient, tired.
2. "M4 STEWARD": a slim, graceful young woman for household service, neat
   hair pinned up, a dark grey servant's dress with a crisp white collar and
   apron, gloves. Gentle, eager to please.
3. "M6 WARDEN": a calm person in their thirties for medicine and technical
   work, pale blue scrubs under a long grey lab coat, a tablet, a stylus
   behind the ear. Intelligent, watchful.
4. "M8 SENTINEL": a tall, lean, very still figure for security and military
   work, close-cropped hair, a plain black high-collared uniform without
   insignia, black gloves. Cold, alert, dangerous.

RIGHT COLUMN: DETAIL PANELS (each with a short label)
1. "SERIAL": a close-up of an eye with the red serial marks beneath it.
2. "LABOUR CARD": a worn plastic ID card on a lanyard with a photo, a
   holographic cyan strip and a red band (tiny unreadable text only).
3. "CURFEW BAND": a thin grey wristband with a small cyan light.
4. "BURNED SERIAL": the same eye area with a raw, healing burn where a
   serial was removed, a small clinic dressing at the edge. No gore.
5. "INCEPT": an empty, softly lit glass pod in a clean white room, cyan
   light, mist on the floor.

BOTTOM ROW (short labels)
"INDENTURE: 12–20 YEARS", "NO VOTE · NO PROPERTY · NO MARRIAGE",
"CURFEW 22:00".

PALETTE STRIP (bottom right, five swatches with labels)
"WORK ORANGE #B8612E", "SERVICE GREY #3A3F47", "CLINIC BLUE #9DB8C9",
"SERIAL RED #C8323A", "MERIDIAN CYAN #5FD6E0".

LIGHT AND MOOD
Even, slightly clinical light with a faint warm amber key from the left and
cool cyan rim from the right. Quiet, sad, dignified. They are people who
are treated as property.

MUST NOT CONTAIN
No robots, no visible machinery, no glowing eyes, no barcodes on foreheads.
No gore. No crowns. No other text than the labels listed. No cartoon style.

REFERENCE IMAGE
Use the reference image for painting style, light and layout only. If a
concept sheet from another game is uploaded, copy only its layout.

Match the style, framing and lighting of the reference image.
```

Reference images: `public/assets/sheets/sheet_police_patrol.jpg` (layout) and
the Wren portrait `public/assets/por_wren.jpg` (how a replicant looks).

### 5.6 `sheet_factions.png`: factions and symbols

```
Wide 16:9 graphic identity sheet (art bible page) for a noir role-playing
game set in London in 2081. Painterly digital concept art in neat panels
with short labels. Light grey-blue textured paper background, dark slate
header bar and panel frames.

HEADER (exact text)
"LONDON 2081 — FACTIONS & SYMBOLS"

FIVE COLUMNS, ONE PER FACTION. Each column, top to bottom:
a clean emblem on a dark round badge, the faction name as a short label,
the same symbol as rough spray-painted graffiti on wet brick, one small
painted figure of a typical member, and two colour swatches.

1. "MERIDIAN": emblem a thin vertical cyan line through a silver ring.
   Graffiti: none; instead the emblem glowing on a clean glass wall.
   Member: an executive in a perfect charcoal suit with a cyan lapel pin,
   completely dry under a transparent umbrella. Colours: cyan, charcoal.
2. "THE TIDE": emblem a stylised breaking wave inside a ring of rope.
   Graffiti: the wave in white on a flooded wall at waterline.
   Member: a smuggler in an oilskin with a rope over one shoulder and a wave
   tattoo on the neck, a lantern. Colours: deep teal, oilskin brown.
3. "THE LANTERN": emblem a small old-fashioned lantern with a single flame.
   Graffiti: a tiny lantern chalked low on a tunnel wall, easy to miss.
   Member: a replicant in a hooded coat with the serial under the eye
   covered by a scarf, holding a lantern. Colours: warm flame amber, soot.
4. "GUILD OF HANDS": emblem two clasped hands inside a cog.
   Graffiti: the clasped hands in red paint on a dock gate.
   Member: a dock worker in a waxed union jacket and flat cap with the
   embroidered badge. Colours: union red, waxed green.
5. "THE RESTORATION": emblem an old-fashioned crown above crossed oak
   leaves, in faded gold (this faction wants the abolished monarchy back).
   Graffiti: a crown in gold paint on a boarded-up palace railing.
   Member: a young aristocrat in a long velvet coat with a gold pin and a
   silk scarf over the mouth. Colours: faded gold, royal purple.

BOTTOM STRIP (exact text, small)
"THE MET SERVES MERIDIAN · EVERYONE ELSE SERVES THEMSELVES"

LIGHT AND MOOD
Night, rain, each column lit in its faction's own colour. Graphic and
readable: each symbol must work as a small game icon.

MUST NOT CONTAIN
Crowns only in THE RESTORATION column. No real-world political symbols, no
real company logos. No other text than the labels listed. No cartoon style.

REFERENCE IMAGE
Use the reference image for painting style, light and layout only.

Match the style, framing and lighting of the reference image.
```

Reference image: `public/assets/sheets/sheet_london.jpg`.

### 5.7 `sheet_people.png`: the people of London 2081

```
Wide 16:9 costume concept sheet (art bible page) for a noir role-playing
game set in London in 2081. Painterly digital concept art with crisp
technical layout, visible brush strokes on the figures. Light grey-blue
textured paper background, dark slate header bar and panel frames.

HEADER (exact text)
"LONDON 2081 — PEOPLE OF THE CITY"

MAIN AREA: A LINE-UP OF EIGHT FIGURES
Full body, front view, standing in a row on wet pavement, each with a short
label underneath. Mixed ages, genders and ethnicities, as in real London.
1. "DOCKER": heavy waxed jacket, hi-vis strips faded to grey, flat cap,
   cloth filter mask, work gloves.
2. "MARKET TRADER": quilted coat, patterned head wrap, apron, fingerless
   gloves, a ladle or scales.
3. "STACK DWELLER": layered second-hand clothes, a plastic rain poncho over
   a hoodie, a cheap filter mask, a child on the hip.
4. "OFFICE CLERK": a cheap grey suit, a Meridian lanyard, a folding
   umbrella, a tired face lit by a handheld screen.
5. "MERIDIAN EXECUTIVE": a perfect charcoal suit and long coat, completely
   dry, a transparent umbrella, a cyan lapel pin.
6. "OFF-WORLD TOURIST": bright, expensive, clean weatherproof clothes, a
   camera, a clear breathing mask, slightly too healthy.
7. "STREET KID": a much-too-big hoodie, bare ankles, scavenged boots,
   sharp eyes.
8. "PENSIONER": an old wool coat, a flat cap or rain bonnet, a shopping
   trolley, a real paper newspaper.

RIGHT COLUMN: DETAIL PANELS (each with a short label)
1. "FILTER MASKS": four masks side by side, from a cloth rag to a sleek
   clear executive mask.
2. "CREDIT GRADE": a small card in six colours from "A" (gold) to "F"
   (grey), showing that class is now a credit rating.
3. "RAIN GEAR": umbrellas, ponchos, oilskins and plastic bags on heads.
4. "STREET FOOD": a bowl of noodles, a grey protein loaf, a cup of brew.

PALETTE STRIP (bottom right, five swatches with labels)
"WET WOOL #3B3A3E", "FADED HI-VIS #8E8A5C", "PONCHO #4F6B73",
"EXECUTIVE CHARCOAL #22252B", "SODIUM #F0A64A".

LIGHT AND MOOD
Night, rain, sodium street light from the left, cyan from screens on the
right. Tired, ordinary people in an extraordinary city.

MUST NOT CONTAIN
No crowns. No police or replicant serials on these figures. No readable
text except the labels listed. No cartoon style.

REFERENCE IMAGE
Use the reference image for painting style, light and layout only.

Match the style, framing and lighting of the reference image.
```

Reference image: `public/assets/sheets/sheet_police_patrol.jpg`.

### 5.8 `sheet_vehicles.png`: vehicles and transport

```
Wide 16:9 vehicle concept sheet (art bible page) for a noir role-playing
game set in London in 2081. Painterly digital concept art in neat panels
with short labels. Light grey-blue textured paper background, dark slate
header bar and panel frames.

HEADER (exact text)
"LONDON 2081 — VEHICLES & TRANSPORT"

PANELS, each vehicle shown in a three-quarter view plus a small side
silhouette, with a short label. All of them wet, worn and lived-in.
1. "WATER TAXI": a long narrow boat like a Venetian gondola rebuilt from
   scrap, a canvas canopy, a single lantern on a pole, a small electric
   motor, a boatman in an oilskin.
2. "MET PATROL LAUNCH": a fast dark navy police boat, low and sharp, a
   searchlight, the cyan-line-in-ring badge and "MET" on the hull, silver
   reflective stripes.
3. "TIDE RUNNER": a low black smuggling boat with no lights, patched hull,
   crates under tarpaulin, a wave symbol painted small near the bow.
4. "MERIDIAN FLYER": a sleek private aircar for executives, smooth dark
   glass and black panels, four ducted fans, thin cyan light lines, landing
   on a rooftop pad in the rain.
5. "MET AIR UNIT": a heavier police aircar, boxy and armoured, navy with
   silver stripes, a searchlight and loudspeaker, rain streaming off it.
6. "TRAM": an old London double-decker tram converted to run on a rail
   above the flood, rust, warm lit windows, packed with commuters.
7. "OFF-WORLD SHUTTLE": a huge white launch vehicle on the pad at
   Heathrow Ascension, floodlights, steam, tiny people queuing below.

BOTTOM: SCALE STRIP
All seven as small silhouettes in a row next to a human figure, labelled
"SCALE".

PALETTE STRIP (bottom right, five swatches with labels)
"HULL BLACK #121418", "MET NAVY #1A2433", "RUST #6B4A35",
"MERIDIAN CYAN #5FD6E0", "LANTERN #F0A64A".

LIGHT AND MOOD
Night, heavy rain, searchlights and lanterns, reflections on water.

MUST NOT CONTAIN
No crowns. No designs copied from existing films or games. No readable text
except the labels and "MET" on the police vehicles. No cartoon style.

REFERENCE IMAGE
Use the reference image for painting style, light and layout only.

Match the style, framing and lighting of the reference image.
```

Reference image: `public/assets/sheets/sheet_london.jpg`.

### 5.9 `sheet_props.png`: technology and props

```
Wide 3:2 prop concept sheet (art bible page) for a noir role-playing game
set in London in 2081. Painterly digital concept art: each object painted
on its own small panel, like an inventory catalogue, with a short label.
Light grey-blue textured paper background, dark slate header bar and panel
frames.

HEADER (exact text)
"LONDON 2081 — TECHNOLOGY & PROPS"

GRID OF TWELVE PANELS (each with a short label)
1. "LABOUR CARD": a worn plastic replicant ID card on a lanyard, photo,
   cyan holographic strip, red band (tiny unreadable text only).
2. "MEMORY CHIP": a small grey chip with a household seal, the size of a
   fingernail, in a scratched case.
3. "CHIP VIEWER": a tiny cracked handheld viewer, like a child's toy,
   showing a blurred warm image of a birthday cake.
4. "EMPATHY KIT": a handheld device with a single lens on a short arm and
   a small cyan screen showing three bars.
5. "MERIDIAN SCRIP": banknotes and thin coins with the cyan-line-in-ring
   mark and the symbol "₥", worn and folded.
6. "FILTER MASK": a cloth-and-carbon filter mask with a round metal filter.
7. "SERVICE PISTOL": a compact, old-fashioned police pistol in a holster.
8. "BURN GEL": a dented tube of medical gel and a roll of clinic tape.
9. "RATION CARD": a paper ration card with punched holes and stamps.
10. "PROTEIN LOAF": a grey loaf in clear plastic wrap, with a single slice
    cut off.
11. "NOTEBOOK": a battered paper police notebook with a pencil and a
    rubber band.
12. "KEEPSAKES": a tin horse, a music box, a faded photograph, a wind-up
    watch and a pressed daisy laid out together.

PALETTE STRIP (bottom right, five swatches with labels)
"PLASTIC GREY #8A9399", "SCRIP GREEN #4E6B5A", "BRASS #A07B3B",
"MERIDIAN CYAN #5FD6E0", "SERIAL RED #C8323A".

LIGHT AND MOOD
Each object lit like a museum catalogue, with a warm amber key light and a
cool cyan rim, a few rain drops, worn and used. Objects that each tell a
small story.

MUST NOT CONTAIN
No crowns. No real brand names or logos. No readable text except the labels
and the "₥" symbol. No cartoon style.

REFERENCE IMAGE
Use the reference image for painting style, light and layout only.

Match the style, framing and lighting of the reference image.
```

Reference image: `public/assets/sheets/sheet_police_patrol.jpg` (the
equipment row there shows the right style for props).

### 5.10 `sheet_signage.png`: propaganda and street signs

```
Wide 3:2 graphic design concept sheet (art bible page) for a noir
role-playing game set in London in 2081. Painterly digital concept art:
each poster or sign painted on its own panel as it looks in the street,
wet, worn, half torn, with a short label above. Light grey-blue textured
paper background, dark slate header bar and panel frames.

HEADER (exact text)
"LONDON 2081 — PROPAGANDA & SIGNAGE"
A small round badge in the top-left corner: a thin vertical cyan line
through a silver ring.

TOP ROW: POSTERS (each with a short label; poster text exactly as written)
1. "MERIDIAN": a clean corporate poster on a glass wall, a calm woman's face
   in cyan and white, the cyan-line-in-ring mark, the slogan
   "EVERY HOUR, ACCOUNTED FOR."
2. "OFF-WORLD": a glowing recruitment poster with a bright alien sunrise
   over green fields and a white shuttle, the slogan "A NEW LIFE AWAITS",
   small text "HEATHROW ASCENSION". Peeling at one corner.
3. "LABOUR NOTICE": an official grey-and-red public notice pasted on brick,
   the heading "CURFEW 22:00" and below it "REPORT IRREGULAR LABOUR".
4. "THE MET": a faded police recruitment poster, a constable in the long
   navy greatcoat under an umbrella, the slogan "JOIN THE MET", torn,
   with graffiti scribbles over it.

MIDDLE ROW: STREET WALL
5. "THE WALL": one long stretch of wet Victorian brick covered in layers of
   torn posters, a red Guild flyer reading "HUMAN HANDS FOR HUMAN WORK",
   a gold spray-painted crown with "IT WILL RETURN" beneath it, a tiny
   chalked lantern low near the ground, a white painted wave at the
   waterline. Rain running down everything.

BOTTOM ROW: SIGNS (each with a short label; sign text exactly as written)
6. "STREET SIGN": a classic London black-and-white enamel street sign on
   brick, "ROUPELL STREET SE1", rusted screws, a newer Meridian cyan tag
   stuck beside it.
7. "PUB SIGN": a hanging painted wooden pub sign of a duck swimming in
   floodwater, the name "THE DROWNED DUCK", wet, swinging slightly.
8. "FLOOD MARK": a stone wall with painted flood-level lines and years
   "2044", "2054", the highest line far above head height.
9. "CHECKPOINT": a steel sign with a cyan screen above a scanner gate,
   "LABOUR CARDS READY".
10. "UNDERGROUND": an old Underground roundel sign, red ring and blue bar,
    the bar left blank, half under water, a rope tied to it.

PALETTE STRIP (bottom right, five swatches with labels)
"POSTER WHITE #E4E1D8", "MERIDIAN CYAN #5FD6E0", "NOTICE RED #C8323A",
"ENAMEL BLACK #15171B", "SODIUM #F0A64A".

LIGHT AND MOOD
Night, rain, posters lit by street lamps and the glow of screens. The city
talks to its people all the time, and the people talk back in paint.

MUST NOT CONTAIN
Crowns only in the gold graffiti. No real brands, real political parties
or real company logos. No text except the labels and the words written in
quotes above. No cartoon style.

REFERENCE IMAGE
Use the reference image for painting style, light and layout only.

Match the style, framing and lighting of the reference image.
```

Reference images: `public/assets/sheets/sheet_factions.jpg` and
`public/assets/sheets/sheet_props.jpg`.

Tip: this sheet has a lot of text. If words come out wrong, fix one panel
at a time: *"Keep everything, but make the poster in panel 2 read
'A NEW LIFE AWAITS'."*
