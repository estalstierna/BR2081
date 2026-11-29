// Day one: waking up, the intake interview and the briefing.

=== intro ===
Monday. Day one.
It has rained for nineteen days.
You wake at six to the sound of it on the capsule roof, and for a moment you don't know where you are. Then the room comes back: the shelf, the hook, the new uniform coat with its reflective strips still stiff from the packet.
On the shelf, your {item_name()}. You don't remember taking it out last night.
* [Pick it up.]
    It's cold, then warm in your hand. You turn it over twice, the way you always do, and put it in your pocket.
* [Leave it. You can't be late on your first day.]
    You leave it where it is. It will still be there tonight. It always is.
- Probationary Constable {player_name()}. Lambeth Station. Report at eight.
You pull on the coat and step out onto the gantry, into the rain.
~ goto("station")
-> intake

= intake
Lambeth Station smells of wet wool and burnt brew. Before you can find your locker, a man in a very good suit steps into your path. His smile arrives a moment before the rest of his face.
Pryce: Constable {player_name()}? Halloran Pryce, Meridian liaison. Welcome to Lambeth. Before your first shift there's a small formality. Intake Baseline. Ten minutes, no more.
He leads you to a side room with no windows. A chair. A lamp. A small machine with a lens that turns, by itself, to look at your eye.
Pryce: Just answer naturally. There are no wrong answers. #monitor:pulse=72;pupil=40;flush=30
Pryce: Tell me about your mother.
* [Describe her singing while she cooked. Always the same song.]
    You describe the song, the steam, the way she turned the radio down when the news came on. It comes easily. #monitor:pulse=68;pupil=36;flush=22
    ~ origin(6)
* [Admit you can't quite picture her face any more.]
    You try. There is a coat, a voice, a hand on your hair. The face won't come. #monitor:pulse=84;pupil=55;flush=48
    ~ origin(-5)
* [Tell him your mother is none of Meridian's business.]
    Pryce: Of course. Although everything is Meridian's business, Constable. That's rather the point of us. #monitor:pulse=90;pupil=50;flush=44
    ~ origin(-1)
- Pryce: You're walking by the river. A child hands you a gull with a broken wing and asks you to make it better.
* [Tell the child the truth: the gull is going to die.]
    The child cries. You stay until the crying stops. #monitor:pulse=80;pupil=46;flush=40
    ~ origin(-3)
* [Tell the child it'll be fine, and take the gull away.]
    You'd find a bin somewhere out of sight. The child would never know. #monitor:pulse=70;pupil=38;flush=26
    ~ origin(4)
* [Sit with the child and hold the gull until it dies.]
    Pryce writes something down. It takes him a long time. #monitor:pulse=86;pupil=58;flush=52
    ~ origin(-6)
- Pryce: Last one. When did you last cry?
* [You can't remember.]
    Pryce: Nobody can, these days. It's the weather. #monitor:pulse=71;pupil=37;flush=20
    ~ origin(6)
* [Last week. On the gantry. For no reason at all.]
    Pryce: For no reason. #monitor:pulse=88;pupil=54;flush=58
    Pryce: How very human of you.
    ~ origin(-5)
* [Pass.]
    Pryce: Passing is an answer too. #monitor:pulse=78;pupil=44;flush=34
    ~ origin(2)
- The lens turns away from your eye. Pryce reads the little screen and smiles again.
Pryce: Within tolerance. Barely a ripple. Meridian is very glad to have you, Constable.
-> briefing

= briefing
Chief Inspector Okafor-Lyle's office is a glass box in the middle of the open floor, so that everyone can see her and she can see everyone. She doesn't look up when you come in.
Okafor: Sit. You've met Mr Pryce. Everyone meets Mr Pryce.
Okafor: I'll be brief, because I'm always brief. You're on probation. You do what Sergeant Varley tells you, you do it well, and in six months you're a constable. Or you're not.
A broad man with a scar through one eyebrow leans in the doorway, holding two cups of brew. He hands you one.
Varley: Morning. Don't look so worried. She says that to everyone.
Okafor: And I have a job for you both. A runaway. M4 Steward, serial M4-7731, calls herself Moll. Left a household in the Square Mile three nights ago. The owner is Mr Julian Harrow, Risk Director, Meridian Holdings.
Okafor: Her Labour Card pinged at the Arches market on Saturday. Then nothing. If she's not found by the end of Friday, the case goes to the Tallymen.
* [Ask what happens then.]
    Varley: Then they find her. And then there's nothing left to find.
* [Nod. You know what happens then.]
    Okafor watches you nod. Something in her face closes, gently, like a door.
- Okafor: Find her. Bring her in. Quietly. Mr Harrow wants this kept off the feeds.
Varley: The file's on the terminal. Start at the market, if you want my advice. Everyone in Bankside eats at Bisi's sooner or later.
Varley: I'm on desk today. Find me at the Duck in the evening if you get stuck. I'm usually stuck there myself.
~ set_flag("case_active")
~ evidence("casefile")
~ note("New case: The Runaway Steward. Deadline: end of Friday (day 5).")
~ pass_time(1)
-> DONE
