# GREY MERIDIAN — Game Design Document

> Repo: `BR2081`. Version: design draft 0.2 (2026-11-29)

A noir survival-RPG set in London, 2081, inspired by the world of *Blade Runner*.
You start with nothing in a drowning city owned by a corporation, and you build
yourself up through reputation, relationships and what you own. You may also
find out that you are not who you think you are.

---

## 1. Vision

**One-line pitch:** *Fallout 4's freedom and Mount & Blade: Bannerlord's
start-from-nothing rise, in a rain-soaked, half-flooded corporate London,
where any memory might be a lie, including yours.*

**What the player does all the time:**
Picks how to spend each part of the day (work, survive, investigate, socialise,
build), talks to people, and makes choices that move their standing with the
city's factions.

### Design pillars

1. **Start with nothing, earn everything.** A bunk, a badge, a debt. Power
   comes from reputation, contacts, rank and property. It is never handed out.
2. **The city goes on without you.** Districts, factions and people change over
   time whether or not the player acts (Bannerlord-style world sim).
3. **Every choice costs something.** Survival pressure (rent, food, air, sleep)
   makes moral choices hurt. Doing the right thing is often expensive.
4. **What is human?** Replicants are legal, needed and crushed. The player's
   own humanity is never certain.
5. **Noir melancholy.** Quiet, sad, beautiful. Rain, neon, old stone, the
   tide. Violence is rare, sudden and has consequences.

### Inspirations
| Source | What we take |
|---|---|
| Fallout 4 | Character creation, free roaming between locations, faction quests, choices with consequences, building a base |
| Mount & Blade: Bannerlord | Rising from nobody, reputation and relationships with key people, recruiting a crew, a living map where factions compete |
| Disco Elysium | Dialogue-driven role-play, skills that comment on situations, failure as story |
| Papers, Please / This War of Mine | Everyday survival pressure, hard little choices |
| Blade Runner (film world) | Tone, replicants, empathy tests, megacorps, off-world colonies |

> **IP note:** For a private fan project, references to the film world are
> fine. To release publicly, the game uses **its own** companies, characters
> and terms (Meridian, Tallymen, the Empathy Interview, etc.) and never film
> characters or brand names. This document already follows that rule.

---

## 2. Setting: London, 2081

### 2.1 Timeline

Real-world events up to 2019 happen as in the films, more or less. From there
on, this is our own history.

| Year | Event |
|---|---|
| 2019 | Replicants are used off-world. Earth-side replicants are illegal. |
| 2022 | **The Blackout.** A worldwide electronic collapse wipes most digital records. Paper, memory and testimony matter again. |
| 2023 | Replicant production banned worldwide. |
| 2031 | **The Long Summer.** A crop collapse in Europe. Britain begins rationing. |
| 2036 | The ban is lifted for "obedient" new-generation replicants. |
| 2039 | **Meridian Holdings** forms in the City of London from merged insurers, banks and the old water companies. It buys a replicant manufacturing licence. |
| 2044 | The Thames Barrier is overrun in a winter storm surge. The East End starts to drown. |
| 2048 | Britain goes bankrupt. Meridian takes over the national debt in exchange for "administrative partnership". |
| 2051 | The Metropolitan Police is privatised as **the Met-Meridian Constabulary** ("the Met"). |
| 2054 | **The Second Surge.** Docklands, Canary Wharf, Greenwich and Thamesmead go under for good. |
| 2056 | Riots in Lambeth and Southwark. Meridian replicant troops end them. |
| 2057 | **The monarchy is abolished** in a referendum Meridian paid for. The royal palaces are sold. Buckingham Palace becomes Meridian's luxury hotel. |
| 2060 | The **Labour Accords**: replicants become a legal, registered workforce with an "indenture term" (12–20 years) and no citizenship. |
| 2066 | **Hollow Week.** A replicant strike at the protein farms. 1,400 replicants are "retired" in seven days. The Met's Retirement Section, the **Tallymen**, becomes famous. |
| 2072 | Off-world emigration from Heathrow Ascension peaks. Anyone healthy and able to pay leaves. |
| 2079 | Rumours of replicants whose indenture never ends, and of replicants who don't know what they are. |
| **2081** | **The game begins.** November. It has rained for nineteen days. |

### 2.2 The state of things

- **Meridian Holdings** owns the water, the air filters, the housing, the
  debt and the replicant licences. Its motto: *"Every hour, accounted for."*
- **The Republic of Britain** still exists on paper. The **Westminster
  Assembly** sits in a glass hall on stilts over the flooded Parliament Square.
  It passes laws written by Meridian lawyers. Tourists from off-world come to
  watch the debates like theatre.
- **The Met** works under a Meridian contract. Officers are paid partly in
  Meridian scrip, live in Meridian housing and are rated on "productivity".
  Most are honest people stuck in a crooked system. Some are not.
- **Replicants** are everywhere: dockers, nurses, builders, sewer workers,
  soldiers, companions. They carry a **serial tattoo** under the left eye,
  must keep a **Labour Card**, have a curfew and may not own property, marry
  or vote. Slang for them: *lodgers* (polite-ish), *skins* (cruel).
- **People** are poor, tired and coughing. Real food is a luxury. Most eat
  protein loaf and "garden" (algae paste). Off-world posters promise a new life.

### 2.3 Britishness in 2081

- **Pubs survive.** Many are half underwater, entered by the first floor.
  The pub is still where deals happen and news travels.
- **Class is worse than ever.** It is now measured by your **Meridian Credit
  Grade** (A to F) instead of accent. Accents still matter.
- **Weather and tea** are national obsessions. Real tea costs a day's wage.
  "Brew" (synthetic) is everywhere.
- **Monarchists** still exist as a romantic, slightly ridiculous and sometimes
  dangerous underground: **the Restoration**.
- Language mixes Cockney, Caribbean London, Polish, Bengali, Cantonese and
  corporate speak. The street language is **"Tidetalk"**.

### 2.4 Districts

The map is a stylised view of London, divided into districts. Each district has
**locations** you can visit, **people** who live there, and **simulation
values** (see 5.6).

| # | District | Real London | Mood | Who rules |
|---|---|---|---|---|
| 1 | **The Square Mile** | City of London | A sealed arcology of glass under a dome of filtered air. Clean, silent, threatening. The **Meridian Needle**, a 1200 m tapering spire of dark glass, stands where St Paul's once was; the cathedral's dome is kept inside its glass base as a "heritage feature". | Meridian |
| 2 | **Bankside** | Southwark, Lambeth, Waterloo | Markets, flats in stacks, noodle bars under railway arches. The Met's **Lambeth Station** is here. **Starting district.** | The Met (barely) |
| 3 | **Westminster Shallows** | Westminster, Whitehall | Knee-deep water, gondola taxis, the Glass Assembly, the empty palace-hotel. Tourists and lobbyists. | The Assembly (for show) |
| 4 | **The Drowned East** | Docklands, Canary Wharf, Isle of Dogs | Towers sticking out of the water, linked by rope bridges and boats. Stilt villages, smugglers, refugees. | The Tide (gang) |
| 5 | **The Deep Lines** | The old Underground | Abandoned tube lines used as homes, markets and hiding places. Some replicants live here who aren't on any register. | The Lantern / no one |
| 6 | **Thamesmead Barrier** | The ruined Thames Barrier | Rusted gates in the estuary. Pirates, scrap divers, a lighthouse cult. | No one |
| 7 | **The Green Belt Farms** | Former outer London / Kent | Grey glasshouses and protein farms worked by replicants. Fog. | Meridian Agri |
| 8 | **Heathrow Ascension** | Heathrow | The off-world launch port. Queues of emigrants, recruitment offices, rich travellers. | Meridian Off-World |

**v0.1** contains only Bankside. The rest are added step by step.

### 2.5 Factions

Every faction has a **reputation** with the player (−100 to +100) and goals of
its own in the world sim.

| Faction | What they want | How they see the player at the start |
|---|---|---|
| **Meridian Holdings** | Control, order, profit. Keep replicants obedient and humans indebted. | Neutral, an asset |
| **The Met** (Met-Meridian Constabulary) | Survive, meet targets, keep some pride. Split between the honest and the bought. | Rookie, low trust |
| **The Tallymen** (Retirement Section) | Hunt "irregular" replicants: runaways, expired, unregistered. Elite and feared. | Interested in you. Too interested? |
| **The Lantern** | Replicant underground: hide runaways, forge Labour Cards, dream of freedom. Some want peace, some want blood. | Hostile (you are a cop) |
| **The Tide** | Smuggling gang in the Drowned East. Real food, filters, people. Has its own code. | Neutral, for sale |
| **The Guild of Hands** | An old human trade union. Hates that replicants take human jobs. Some cells are violent. | Friendly to working-class cops |
| **The Restoration** | Romantic monarchists who want a "true Britain" back. Rich patrons, strange rituals, occasional bombings. | Unknown |
| **The Assembly** | Politicians with no power who would love some. Good for favours and secrets. | Neutral |

### 2.6 Key characters (first draft)

- **Chief Inspector Adaeze Okafor-Lyle**, head of Lambeth Station. Tired,
  principled, close to retiring. Your first superior. Protects you up to a point.
- **Sergeant Tom Varley**, your training officer. Funny, warm, in debt to the
  Tide. A good first "test" of loyalty.
- **"Wren"**, a replicant nurse (M6 model) at the night clinic under the
  Waterloo arches. Secretly works with the Lantern. A possible companion and
  romance.
- **Auntie Bisi**, runs a noodle stall under the Waterloo arches. Nigerian-
  Londoner, sixties, sees everything, feeds rookies on credit, gossips for a
  living.
- **Halloran Pryce**, Meridian "liaison officer" at Lambeth Station. Polite,
  helpful, always in the room. Knows more about you than you do.
- **Mother Agnes Tull**, leader of the Tide. Runs the Drowned East from a
  sunken cathedral of glass (the old Canary Wharf station).
- **Inspector Silas Crane**, a Tallyman with a perfect record. Recruits the best
  young officers. Wants you.
- **Dr. Imogen Vos**, a memory designer who disappeared ten years ago. Her name
  keeps coming up in case files. Central to the main story.

### 2.7 Replicant models (Meridian licence)

| Model | Purpose | Notes |
|---|---|---|
| M2 "Porter" | Heavy labour, docks, sewers | Strong, short indenture (12 years) |
| M4 "Steward" | Service, care, households | Gentle, made to please |
| M6 "Warden" | Medicine, technical work | Very smart, closely watched |
| M8 "Sentinel" | Security, military | Rare, dangerous, serials are often classified |
| **??** "Unlisted" | Rumour only | Replicants with implanted memories who believe they are human |

---

## 3. Story

### 3.1 Structure: a story inside a sandbox

- A **main story** (the Vos Case) is told in acts that unlock with rank and
  reputation. The player can ignore it for a long time and just live.
- **Faction storylines** (3–5 cases each) pull the player towards one side.
- **Procedural cases and jobs** (patrols, small investigations, smuggling
  runs, favours) fill the days and earn money and reputation.
- **The world sim** creates events: strikes, raids, floods, fires, elections.

### 3.2 The main story (outline, spoilers)

**Act I: First Shift.** The player joins Lambeth Station as a Probationary
Constable. A routine case, *a runaway M4 Steward*, leads to a dead replicant
with someone else's memory chip. The chip has a fragment of a child's birthday
party. The player recognises the room.

**Act II: Rising Water.** As they rise in rank, the player follows the memory
chip trail to Dr. Imogen Vos and a Meridian programme called **MERIDIAN
CONTINUITY**: replicants with full human life stories, placed in key jobs
(police, Assembly, unions) to watch society from inside. The Tallymen try to
recruit the player. The Lantern tries to reach them.

**Act III: Low Tide.** The truth about the player comes out. Depending on the
hidden **Origin** (see 4.3) and the player's choices, endings include:

- **The Badge.** Stay in the Met, rise to Chief Inspector, keep the city
  running. Order at a cost.
- **The Tally.** Become a Tallyman. Hunt your own kind, or the kind you fear
  you are.
- **The Lantern.** Expose Continuity and start a replicant uprising.
- **The Tide.** Disappear into the Drowned East and build your own small kingdom.
- **Ascension.** Buy, steal or fake a ticket off-world. Leave it all.
- **The Needle.** Take a seat inside Meridian. Become the system.

Every ending is shaped by *who you are* (Origin), *who you kept close*
(companions) and *what the city looks like* (world sim).

---

## 4. The player

### 4.1 Character creation

1. **Name, appearance, pronouns** (portrait chosen from a set; more added over
   time).
2. **Background**: the memory you *believe* you have. Gives starting bonuses,
   contacts and dialogue options.

   | Background | Bonus | Starting contact |
   |---|---|---|
   | **Bankside Born** | +Silver, knows the streets | A market auntie who feeds you |
   | **Wharf Orphan** | +Grit, can swim and pilot boats | An old Tide smuggler |
   | **Off-World Returnee** | +Edge, came back broken from the colonies | A veteran who drinks too much |
   | **Meridian Washout** | +Wits, knows corporate systems | An ex-colleague still inside the Needle |
   | **Guild Family** | +Nerve, union upbringing | Your aunt, a Guild organiser |

3. **Attributes**: 5 attributes, values 1–5, with points to spend.
4. **One personal item**: a photo, a music box, a watch, a toy horse made of
   tin, a pressed flower. (It matters later.)

### 4.2 Attributes and skills

| Attribute | Covers | Example skills |
|---|---|---|
| **Grit** | Body, toughness, enduring | Endurance, Athletics, Intimidate |
| **Nerve** | Calm under pressure, will | Composure, Interrogation, Resist |
| **Wits** | Observation, reasoning, tech | Investigation, Tech, Medicine |
| **Silver** | Charm, lies, reading people | Persuade, Deceive, Empathy |
| **Edge** | Reflexes, weapons, driving | Firearms, Melee, Piloting |

Skills grow by **use** (Bannerlord-style). Using Investigation makes you
better at Investigation. Attributes rise at **milestones** (rank, story).

Skills also get a **voice** at times, short inner comments in dialogue
(Disco Elysium-style), e.g. *EMPATHY: She's not lying. She's terrified.*

### 4.3 Origin: human or replicant? (hidden)

The player's **Origin** is decided by **chance and by the player's own
answers**, without the player knowing it is happening.

- At character creation the game rolls a hidden **Continuity score**
  between 35 and 65 (0 = certainly human, 100 = certainly replicant).
- During the game, certain answers move the score a little: the intake
  interview on day one, the weekly Baseline Interviews, how the player reacts
  to memories that feel "too perfect", to the personal item turning up in
  strangers' memories, and to questions about childhood, family and pain.
  Each answer moves it only 2–10 points, and the player is never shown it.
- At the end of Act II the score is **locked**: the game rolls once more,
  with the score as the chance of being a replicant. Below 50 tends towards
  human, above 50 towards replicant, but nothing is certain until then.
- Clues appear for both outcomes all through the game, and some clues lie.

Rules:
- Both outcomes must feel equally possible for most of the game.
- Neither outcome is "better". Each opens and closes different endings.
- A game option lets players choose their Origin themselves, for replaying.

### 4.4 Baseline

Met officers take a **Baseline Interview** (an emotional stability test) every
week. The player has a **Baseline** value (0–100, starts at 80).

- Trauma, violence, guilt, being called "skin" by a suspect, and seeing
  certain memories make it **drift**.
- Rest, friends, music, the personal item and small kindnesses **steady** it.
- Under 40: warnings. Under 20: suspension and a "special review" by Meridian.

Baseline is both a mental-health system and a hint at the Origin mystery.

### 4.5 Career: from Constable to ...

**Met ranks (v0.1–v0.3):**
Probationary Constable → Constable → Detective Constable → Detective Sergeant
→ Detective Inspector → Chief Inspector.

Each rank gives more pay, better housing, more authority (orders, warrants,
officers under you) and harder cases. Promotion needs **Merit** (from cases)
and **Standing** (reputation with the Met and Meridian).

**Other paths (later):** Tallyman, Lantern organiser, Tide lieutenant,
Restoration agent, Meridian executive, independent "fixer". Changing path
usually means leaving the Met, voluntarily or not.

---

## 5. Game systems

### 5.1 Time

- A day has **4 phases**: Morning, Afternoon, Evening, Night.
- Most actions take **one phase** (a shift, a visit, an investigation step,
  sleeping). Short actions (a chat, buying something) take no time.
- A **week** has 7 days. Rent is paid weekly. The world sim updates once a day
  and in more detail once a week.
- Night is dangerous and full of opportunities. Curfew applies to replicants.
- Weather: rain (almost always), fog, storm surge (flooding closes
  locations), rare clear night (morale bonus).

### 5.2 Survival needs

| Need | Drops from | Restored by | If it hits 0 |
|---|---|---|---|
| **Health** | Injury, illness, bad air | Clinic, rest, medkits | Hospital or death (with *Permadeath* on) |
| **Hunger** | Time passing | Food (loaf, noodles, real food) | Health loss, worse skills |
| **Fatigue** | Shifts, night actions | Sleep (better with better housing) | Mistakes, collapse |
| **Lungs** | Bad-air districts, smoke | Filter masks, clean-air rooms | Chronic illness |
| **Baseline** | See 4.4 | See 4.4 | Suspension |

**Money:** Meridian Scrip (₥). Rent, food, filters, bribes, gear and debt
interest all cost scrip. The player starts with a **Meridian housing debt**
of ₥ 2,400 from their "relocation".

### 5.3 Reputation and relationships

- **Faction reputation** (−100..+100), shown as a word: *Hated, Hostile,
  Wary, Neutral, Known, Trusted, Honoured.*
- **Personal relationships** with named characters (−100..+100) plus
  flags (friend, rival, lover, owes you, you owe them).
- Some actions move several factions at once (arresting a Lantern forger:
  Met +, Meridian +, Lantern −−, Guild +).
- **Renown** (0..∞) is how well-known you are in the city overall. It unlocks
  doors, attracts companions and enemies.

### 5.4 Cases (investigations)

Cases are the main content. Each case is a small story with:

1. **A brief** (a report, a body, a missing person).
2. **Leads** at locations: search a place, talk to people, check records,
   use a skill.
3. **Evidence**, collected into the **Case Board**: link evidence to theories.
4. **Pressure**: a time limit in days, or the trail goes cold, or someone
   else gets there first.
5. **A resolution** that is always a choice: arrest, let go, take a bribe,
   cover it up, hand it to the Tallymen, retire (kill) the replicant, or help
   them escape. Each resolution changes reputation, Merit, Baseline and the
   world.

**The Empathy Interview** (our version of the replicant test): a dialogue
minigame. The player asks questions from a set, reads responses (text,
portrait expression, pupil/pulse indicators) and decides: *Human* or
*Replicant*. Skills (Empathy, Interrogation) give extra hints. Wrong calls
have big consequences.

### 5.5 Building up: housing, gear and crew

**Housing** (one at a time, upgradable):
Capsule bunk in a stack (start) → Shared flat → Own flat in Bankside →
Houseboat in the Drowned East / Penthouse in the Shallows / Safehouse in the
Deep Lines. Better housing = better sleep, storage, a place to meet people,
safety.

**Holdings** (from mid-game): own or control places that bring income and
influence, e.g. a noodle bar, a forgery workshop, a boat, a clinic, a pub.
Bannerlord's "workshops" in a noir city.

**Crew** (Bannerlord party / Fallout companions):
- Recruit named **companions** (Varley, Wren, others), each with their own
  story, opinions and loyalty. They comment on your choices and may leave.
- Later, recruit **contacts and agents** (informants, hired hands) and send
  them on jobs: gathering information, smuggling, protecting a holding.

### 5.6 The living city (world sim)

Each district has values, updated every day:

| Value | Meaning |
|---|---|
| **Control** | How much each faction controls the district (shares that add to 100%) |
| **Unrest** | Risk of riots, strikes, raids |
| **Prosperity** | Prices, jobs, what is for sale |
| **Water** | Flood risk (rises in storm season) |
| **Heat** | Police and Tallyman presence |

Factions take actions each week (raids, smuggling, propaganda, strikes,
bribes) based on their goals and the district values. The player's actions
push the values. Over time this changes the map: a district can fall to the
Tide, be locked down by Meridian or rise up.

### 5.7 Combat: the Standoff

Combat is rare and lethal. It plays as a short, turn-based **Standoff**:

- 1–4 rounds. Choose an action each round: *Talk down, Take cover, Aim,
  Shoot, Rush, Flee, Use item*.
- Attributes and skills set the odds. Cover, distance and wounds matter.
- Anyone can die in 1–2 hits. Injuries last for days.
- There is often a way to avoid violence, and that way is usually harder.

### 5.8 Difficulty

Chosen at the start, can be changed later (except Permadeath).

| Level | Needs drop | Prices and rent | Notes |
|---|---|---|---|
| **Drizzle** | Slowly | Low | For the story. Mistakes are forgiven. |
| **Downpour** (default) | Normal | Normal | The intended experience. Money is always a little short. |
| **Surge** | Fast | High | Every choice hurts. Intended with Permadeath. |

### 5.9 Romance

Some companions can become **partners**: in v0.1 the seeds are planted with
**Wren** and **Sergeant Varley**, more come later. Romance grows out of the
relationship value and shared choices, never from a single "romance" button.
It is low-key and adult in tone (scenes fade out), and it has consequences: a
partner can be used against you, can leave because of your choices, and has
opinions about your Origin when the truth comes out.

### 5.10 Failure and death

- **Standard mode:** losing a Standoff or collapsing sends you to a clinic,
  costs money and days, and things happen without you.
- **Permadeath mode (optional):** death is the end. The city keeps a memorial.
- Failing a case is part of the story, not a game over.

---

## 6. Presentation

### 6.1 Look

Illustrated 2D, like a moving graphic novel:

- **City map**: a dark, stylised London map with glowing districts and the
  Thames as a black mirror. Click a district → its locations.
- **Location scenes**: a painted background image per location, with
  characters shown as **portraits**.
- **Dialogue**: text panel at the bottom with portrait, skill voices in
  colour, choices with skill checks marked (e.g. `[SILVER 3] Lie about the
  warrant`).
- **UI**: a worn police terminal, amber/cyan monochrome, scan lines, rain on
  glass. All UI built in code (sharp at any size, easy to translate).

See `docs/art/ART_DIRECTION.md` for the style guide and image prompts.

### 6.2 Sound (later)

Low synth drones, rain, distant ship horns, a lonely saxophone or trumpet in
the pubs. Free/royalty-free sources or AI-generated music.

### 6.3 Movement

The player moves by clicking: **city map → district → location**. Inside a
location the player chooses from actions and people present. Travel inside a
district takes no time, travel between districts takes one phase (or less,
with a boat or a car). Later versions may add clickable spots in the scene
pictures (point-and-click style), but walking around is not planned: the
time goes into story and systems instead.

### 6.4 Tone and content

- Noir and melancholy first. Humour is dry and rare, mostly from tired people
  (Varley, Auntie Bisi).
- Violence is sudden, short and has consequences. It is described, not
  dwelled on. No gore for its own sake.
- Politics is shown through people's daily lives, not speeches. The game
  never tells the player what to think about Meridian or replicants.
- Hard themes (debt, grief, addiction, exploitation) are allowed but treated
  seriously. No sexual violence.

### 6.5 Language

All game text in **English**. Narrative voice: short, concrete sentences, in
the second person ("You").

---

## 7. Technology

| Area | Choice | Why |
|---|---|---|
| Platform | Browser (desktop first, works on phone) | Easy to play and share |
| Hosting | **GitHub Pages**, built by GitHub Actions | Free, automatic on every push |
| Language | **TypeScript** | Fewer bugs as the game grows |
| Build | **Vite** | Fast, simple |
| UI | **React** | Lots of screens and menus, stays organised |
| Dialogue/story | **Ink** (`inkjs`) | A writing language for branching stories, made by inkle (*80 Days*, *Heaven's Vault*). Writers can work in it without touching code |
| Content | Data files (JSON/TypeScript) for districts, locations, characters, items, factions | New content without new code |
| Save | Browser storage (`localStorage`), several save slots, export/import of a save file | No server needed |
| Tests | Vitest for game rules (needs, time, reputation, sim) | The sim stays correct as it grows |

**Architecture (short):**

```
src/
  engine/      game rules: time, needs, reputation, world sim, standoff, save
  content/     data: districts, locations, characters, factions, items, cases
  story/       .ink files: dialogue and case scripts
  ui/          React screens: map, scene, dialogue, case board, character
assets/        images (backgrounds, portraits, map), sound
docs/          this document, art direction
```

Game state is one object (`GameState`) that the rules change. The UI only
shows it and sends player actions. This makes saving, testing and adding
features easy.

---

## 8. Roadmap

| Version | Name | Contents |
|---|---|---|
| **v0.1** | **First Shift** | Character creation. Bankside district with ~6 locations (Lambeth Station, your capsule bunk, the Arches market, the night clinic, the *Drowned Duck* pub, the river steps). Day/night phases, survival needs, money and rent. 3 named characters. 1 complete case: *The Runaway Steward*, incl. the Empathy Interview. Met reputation and Merit. Save/load. Live on GitHub Pages. |
| v0.2 | Rising Water | Westminster Shallows and Drowned East. All factions' reputation. 2 companions. Procedural patrol jobs. Standoff combat. First promotion. |
| v0.3 | Holdings | Housing upgrades, first holdings, recruiting agents. The Case Board in full. Baseline Interviews. |
| v0.4 | The Living City | Full world sim: district values, faction actions, map changes. Deep Lines and Thamesmead. |
| v0.5 | Continuity | Act II of the main story. Tallyman path. Hidden Origin clues in full. |
| v1.0 | Low Tide | All 8 districts, Act III and all endings, sound and music, polish. |

---

## 9. Decisions log

| Date | Decision |
|---|---|
| 2026-11-29 | Title: **Grey Meridian**. |
| 2026-11-29 | Romance: yes (5.9). |
| 2026-11-29 | Difficulty: three levels, Downpour by default, optional Permadeath (5.8). |
| 2026-11-29 | Origin: random start, moved by the player's answers, locked at end of Act II (4.3). |
| 2026-11-29 | Movement: click-to-visit locations (6.3). |
| 2026-11-29 | Tone and content rules (6.4). |
| 2026-11-29 | v0.2 split in three steps. Step 1 built: duty board with 8 patrol jobs (max 2 a day, 4-day cooldown), the Standoff (talk, threaten, cover, aim, shoot, rush, back off; 4 rounds), shift pay by rank (₥55 + ₥15 per rank), a flat on Roupell Street offered at the first promotion (₥220 a week, better sleep). |
| 2026-12-01 | Concept sheets approved as canon: patrol and tactical police, London 2081, the Meridian Needle (now a tapering glass spire). Shown in the game's Dossier. |
| 2026-12-01 | Five more sheets approved: replicant models, factions and symbols, people of the city, vehicles, technology and props. Added to the Dossier with unlocks. |
| 2026-12-01 | Propaganda and signage sheet approved; in the Dossier after day one. |

## 10. Open questions

- Should the player be able to start as a replicant who *knows* it (a
  different start in a later version)?
- Free asset sources for sound and music.
