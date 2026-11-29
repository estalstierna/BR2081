# LOW TIDE — Art Direction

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

## 2. The master image

Generate this first. Make 4–8 versions, choose the best one, and save it as
`assets/art/master.png`. Use the widest format the tool allows (16:9).

### Master prompt

```
Wide cinematic key art, painterly digital illustration in the style of moody
graphic-novel concept art, visible brush strokes. London in the year 2081, at
night, in heavy rain. View from the south bank of the Thames looking north
across black, rain-pocked floodwater. Old Victorian brick railway arches in
the foreground, half-flooded, with warm amber light spilling from a noodle
stall and a small pub under the arches; a rusted red telephone box stands in
ankle-deep water. A lone police officer in a long dark raincoat with faint
reflective strips stands with their back to us on wet stone steps leading
down into the water, holding an old umbrella, looking at the city. Across the
river, the old London skyline drowned to its lower floors: the dome of
St Paul's enclosed inside a colossal, monolithic, dark glass corporate tower
that rises into low clouds, thin cyan light lines running up its sides; giant
blurred holographic advertisements in cyan and magenta reflected on the
water; small boats and gondola taxis with lanterns. Fog, steam, light rays
through the rain. Colour palette: blue-black and slate grey base, sodium
amber and cold cyan accents, a tiny red light. Melancholic, quiet, lonely,
noir atmosphere. Highly detailed environment, cinematic composition, rule of
thirds, 16:9.
```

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

### 4.1 Backgrounds (16:9, no people in focus)

| File | Prompt (add the style text) |
|---|---|
| `bg_lambeth_station.png` | Interior of an old Victorian London police station turned into a cramped corporate precinct, wet coats on hooks, flickering cyan terminals, amber desk lamps, rain on tall arched windows, a faded blue police lamp outside. |
| `bg_capsule_bunk.png` | Inside a tiny stacked capsule apartment in a London tower block, a narrow bed, a small window with rain and neon outside, a kettle, a few personal belongings, a filter mask hanging on a hook. |
| `bg_arches_market.png` | A crowded night market under Victorian railway arches in Southwark, steaming food stalls, hanging lanterns, puddles, people in raincoats and masks, cables everywhere. |
| `bg_night_clinic.png` | An improvised medical clinic in a brick railway arch, curtains between beds, old and new medical equipment, a single warm lamp, quiet and tired. |
| `bg_drowned_duck_pub.png` | Interior of an old London pub, half the ground floor flooded, people drinking on the raised part, dark wood, brass, amber light, a holographic football match flickering. |
| `bg_river_steps.png` | Stone steps leading down into the flooded Thames at night, boats tied up, a view of the drowned city and the giant dark corporate tower across the water. |
| `map_london.png` | Top-down stylised map of London as a dark, painted city map, the Thames as a black glossy river, districts as glowing shapes, a giant tower in the City, flooded areas in the east shown as water with tower tops. Minimal, no text. |

### 4.2 Portraits (square 1:1 or 3:4, head and shoulders, dark background)

| File | Prompt (add the style text) |
|---|---|
| `por_okafor_lyle.png` | Portrait of a Black British woman in her late fifties, a police chief inspector, short grey hair, tired intelligent eyes, dark uniform coat, warm amber side light. |
| `por_varley.png` | Portrait of a white British man in his forties, police sergeant, stubble, crooked friendly smile, scar on eyebrow, rain-damp hair, raincoat with reflective strips. |
| `por_wren.png` | Portrait of a young woman of South Asian descent, a replicant nurse, calm gentle face, a small red serial number tattoo under her left eye, scrubs under a worn cardigan, cyan clinic light. |
| `por_pryce.png` | Portrait of a polished corporate man in his thirties, perfect hair, thin smile, expensive dark suit with a subtle cyan pin, cold light. |
| `por_player_01` … `por_player_08` | Eight player portraits: police officers of different ages, genders and ethnicities, wearing a police raincoat, neutral expression, same lighting and framing on each. |

### Tips

- Keep **the same framing** for all portraits (same crop, same lighting).
- Make a few extra versions of each portrait with different expressions
  (neutral, angry, sad, scared) if possible. Name them e.g.
  `por_wren_sad.png`.
- Save images as PNG or WebP, max ~1920 px wide for backgrounds and ~768 px
  for portraits, to keep the game fast.
