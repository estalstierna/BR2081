// Grey Meridian: shared declarations.
// Lines like "Varley: text" are shown as that character speaking.
// "You: text" is the player. "EMPATHY: text" is a skill voice.
// A choice starting with «SKILL N» is shown as a skill check of difficulty N.

EXTERNAL flag(name)
EXTERNAL set_flag(name)
EXTERNAL clear_flag(name)
EXTERNAL today(name)
EXTERNAL mark_today(name)
EXTERNAL rep(faction, amount)
EXTERNAL rel(who, amount)
EXTERNAL relation(who)
EXTERNAL money(amount)
EXTERNAL cash()
EXTERNAL merit(amount)
EXTERNAL baseline(amount)
EXTERNAL need(which, amount)
EXTERNAL check(skill, difficulty)
EXTERNAL evidence(id)
EXTERNAL got_evidence(id)
EXTERNAL evidence_count()
EXTERNAL pass_time(phases)
EXTERNAL sleep_now()
EXTERNAL origin(amount)
EXTERNAL phase()
EXTERNAL day()
EXTERNAL player_name()
EXTERNAL player_item()
EXTERNAL player_bg()
EXTERNAL rank()
EXTERNAL attr(name)
EXTERNAL has_mask()
EXTERNAL goto(location)
EXTERNAL promote()
EXTERNAL note(text)

VAR asked = 0
VAR standoff_result = ""

-> DONE

=== function item_name() ===
{ player_item():
- "photo":
    ~ return "faded photograph"
- "music_box":
    ~ return "music box"
- "watch":
    ~ return "wind-up watch"
- "tin_horse":
    ~ return "tin horse"
- else:
    ~ return "pressed daisy"
}
