# Grey Meridian: notes for Claude

- The owner does not code. Explain in Swedish, keep game text in English.
- All new image prompts must follow the style guide and prompt structure in
  `docs/art/ART_DIRECTION.md` (read it before writing one).
- Image prompts for this game (in `docs/art/ART_DIRECTION.md` or in chat) must
  always end with the line:
  `Match the style, framing and lighting of the reference image.`
  Backgrounds use `public/assets/master.jpg` as reference, portraits use
  `public/assets/por_okafor_lyle.jpg`.
- Approved concept sheets in `public/assets/sheets/` are canon (police
  uniforms, London, the Meridian Needle). New prompts must match them; see
  `docs/art/ART_DIRECTION.md` section 5.
- Images the owner sends are converted to JPG (backgrounds about 1672 px wide,
  portraits 512 px) and saved in `public/assets/` with the names listed in
  `public/assets/README.md`.
- Run `npm test` and `npx tsc --noEmit` before every push.
