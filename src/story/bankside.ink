// Bankside people: Bisi, Wren, Varley at the pub, Dougie. Plus small scenes.

=== bisi_talk ===
{~Auntie Bisi ladles broth without looking up.|Auntie Bisi is arguing with a supplier about the price of onions.|Auntie Bisi waves you over with her ladle.}
{ player_bg() == "bankside":
    Bisi: Look who it is! You've still got your mother's chin. Still too thin, too.
- else:
    Bisi: {~New face in a uniform. Sit, sit.|Constable. You look like you need feeding.|The rain will stop on Thursday. It never stops on Thursday.}
}
- (opts)
+ {flag("case_active") && not got_evidence("burn_gel") && not today("bisi_ask")} [Ask about a young woman who might have come by on Saturday night.]
    -> moll_question
* [Ask how business is.]
    Bisi: Business? Meridian put the stall rent up again. Twenty percent. "Water infrastructure levy." I said to the man, what water? We are standing in it.
    ~ rel("bisi", 3)
    -> opts
* {relation("bisi") >= 15} [Ask her what Bankside was like before the Second Surge.]
    Bisi: Before '54? Same, but drier. My husband had a shop on Lower Marsh, real fabric from Lagos. Then the water came, and then the levy came, and then he went off-world to earn the money back.
    Bisi: He writes every Christmas. Short letters. Off-world, everything costs by the word.
    ~ rel("bisi", 5)
    ~ baseline(2)
    -> opts
+ [Leave.]
    Bisi: Eat something!
    -> DONE

= moll_question
~ mark_today("bisi_ask")
Bisi: A woman. Many women come here, Constable. I am a noodle stall, not a register.
+ [«EMPATHY 2» She's protecting someone. Tell her you're trying to keep the woman alive.]
    { check("empathy", 2):
        -> tells
    - else:
        -> refuses
    }
+ [«INTIMIDATE 2» Remind her the stall licence is checked at Lambeth Station.]
    { check("intimidate", 2):
        Bisi's mouth goes very thin.
        ~ rel("bisi", -15)
        -> tells
    - else:
        Bisi: You threaten an old woman with paperwork? In front of my customers? Your mother would be ashamed.
        ~ rel("bisi", -10)
        -> bisi_talk.opts
    }
+ {cash() >= 10} [Leave ₥10 on the counter for "the next bowl".]
    ~ money(-10)
    -> tells
+ {player_bg() == "bankside"} [Remind her you grew up two arches down.]
    Bisi: Hm. Yes. You ate my noodles before you had teeth.
    -> tells
+ [Let it go for now.]
    -> bisi_talk.opts

= tells
Bisi leans in. Her voice drops under the hiss of the pots.
Bisi: Saturday night. A young woman, very polite. "Thank you kindly, madam." Who says madam in Bankside? A scarf over half her face, like this.
She touches her own left cheek, just under the eye.
Bisi: She bought nothing to eat. She wanted burn gel, after dark, no questions. I sent her to the night clinic. To Wren.
Bisi: She was shaking, Constable. Whatever she is, she was shaking.
~ evidence("burn_gel")
~ rel("bisi", 5)
-> bisi_talk.opts

= refuses
Bisi: I see nothing. I am an old woman. I see broth.
She turns her back on you to stir a pot that doesn't need stirring. Maybe tomorrow.
-> bisi_talk.opts

=== wren_talk ===
~ set_flag("met_wren")
{ wren_talk == 1:
    A woman in scrubs and a worn cardigan looks up from a sterilising tray. Small, calm. A red serial number under her left eye that she makes no effort to hide.
    Wren: You're Varley's new rookie. Sit down before you fall down.
    Wren: I'm Wren. I don't do statements. I do stitches.
- else:
    Wren: {~Constable.|You again.|You look worse than yesterday. That's not a compliment.|Kettle's on. It's always on.}
}
- (opts)
+ {flag("case_active") && not flag("case_resolved") && got_evidence("burn_gel") && not got_evidence("boat") && not today("wren_ask")} [Ask about the woman with the burned cheek.]
    -> moll
+ {flag("case_active") && not flag("case_resolved") && not got_evidence("burn_gel") && not today("wren_ask0")} [Ask if she's seen a runaway Steward.]
    ~ mark_today("wren_ask0")
    Wren: I see a lot of people. I don't look at their serial numbers. Funny, that.
    -> opts
* [Ask about the serial under her eye.]
    Wren: M6 Warden, clinical model. Eleven years left on my indenture, if you're counting. Everyone else is.
    Wren: The clinic is licensed to a doctor who hasn't been here since 2077. I do the work, he takes the money. It's a very Meridian arrangement.
    ~ rel("wren", 4)
    -> opts
* {relation("wren") >= 8} [Ask why she works nights.]
    Wren: Curfew says I can't be on the street after ten. It says nothing about being inside, working. So I work inside all night, and in the morning I'm allowed to go home.
    Wren: It isn't a complaint. It's a timetable.
    ~ rel("wren", 6)
    -> opts
* {relation("wren") >= 20} [Stay a while and help her fold bandages.]
    -> stay
+ [Leave.]
    Wren: Mind the step. Everyone trips on the step.
    -> DONE

= stay
You fold. She sterilises. Neither of you says much. The rain gets louder, then softer.
The kettle clicks off. She hands you a cup without asking how you take it, and gets it right.
Wren: You have steady hands, Constable. For a cop.
* [Tell her she does too. For anyone.]
    She almost smiles. It's the nearest thing to a smile you've seen on her.
    ~ rel("wren", 10)
    ~ set_flag("wren_romance_seed")
* [Say nothing. Just drink the tea.]
    The silence is comfortable. That's rare in Bankside.
    ~ rel("wren", 6)
- ~ baseline(6)
~ pass_time(1)
-> DONE

= moll
~ mark_today("wren_ask")
Wren's hands stop moving.
Wren: Bisi sent you. Bisi talks too much.
+ [«EMPATHY 3» Tell her you're trying to find Moll before the Tallymen do.]
    { check("empathy", 3):
        -> open_up
    - else:
        Wren: Everyone's trying to help. That's how people end up on the Tallymen's list. Goodnight, Constable.
        ~ rel("wren", -3)
        -> DONE
    }
+ [«INTIMIDATE 2» Point out that an unlicensed clinic run by a replicant is easy to close.]
    { check("intimidate", 2):
        Her face doesn't change. Only her hands, which go white on the edge of the tray.
        Wren: The river steps. A Tide boat, after midnight. Now get out of my clinic.
        ~ rel("wren", -30)
        ~ rep("lantern", -10)
        -> got_boat
    - else:
        Wren: Close it, then. And the next time you're bleeding in an alley, see who stitches you.
        ~ rel("wren", -20)
        -> DONE
    }
+ [«DECEIVE 3» Tell her quietly that you're Lantern too. Undercover.]
    { check("deceive", 3):
        She studies you for a long moment.
        Wren: Then you know the river steps. After midnight. Don't look at me like that. I'm trusting you.
        ~ set_flag("lied_to_wren")
        -> got_boat
    - else:
        Wren laughs, not unkindly.
        Wren: The Lantern doesn't recruit rookies in new coats. Goodnight, Constable.
        ~ rel("wren", -5)
        -> DONE
    }
+ [Leave it for tonight.]
    -> DONE

= open_up
She looks at you for a long time, the way she'd look at a wound.
Wren: If you take her in, Harrow sends her for recall. They'll wipe her. Everything she is. She'll be a new person with the same face, folding somebody's shirts.
Wren: If you don't, the Tallymen find her on Saturday and there won't be a person at all.
Wren: Promise me you'll listen to her before you decide.
* [Promise.]
    ~ set_flag("promised_wren")
    ~ rel("wren", 15)
    Wren: She tried to burn her serial off with a soldering iron. I fixed what I could. She's going east. The Tide runs boats from the river steps, after midnight.
* [Make no promises.]
    Wren: At least you're honest.
    Wren: The river steps. A boat, at night. That's all I'll say.
    ~ rel("wren", 3)
- -> got_boat

= got_boat
~ evidence("boat")
~ evidence("burned_serial")
-> DONE

=== varley_pub ===
{ varley_pub == 1:
    Varley is in the corner booth with a man in a dripping oilskin. When the man sees your uniform he finishes his drink in one go and climbs out of the window to the boats below.
    Varley waves you over as if nothing happened.
- else:
    Varley lifts his glass at you from the corner booth.
}
Varley: {~Sit down, rookie. First one's on me. Second one's on you.|They put the price up again. Nine scrip and your dignity.|Rookie! Just in time to hear me complain.}
- (opts)
* {varley_pub == 1} [Ask who the man in the oilskin was.]
    -> oilskin
* {flag("case_active") && not flag("case_resolved") && not got_evidence("boat")} [Ask how a runaway would get out of Bankside.]
    Varley: Out? North is the Square Mile, and that's a wall. West is Westminster, all cameras. So, east. On the water.
    Varley: The Tide runs boats from the river steps after midnight. Nobody asks to see a Labour Card on a Tide boat.
    Varley: You didn't hear that from me.
    ~ evidence("boat")
    -> opts
* [Ask how long he's been a cop.]
    Varley: Twenty-two years. Since before the Met was Meridian's. I remember when the badge meant something.
    Varley: I mean, it didn't. But it felt like it did.
    ~ rel("varley", 5)
    -> opts
* {relation("varley") >= 25} [Stay for one more round. Just the two of you.]
    -> one_more
+ [Call it a night.]
    Varley: Mind how you go. Mind the window, mostly.
    -> DONE

= oilskin
Varley: Who? Oh. Him. Old friend.
* [«EMPATHY 2» He's lying, and he's scared. Push, gently.]
    { check("empathy", 2):
        -> debt
    - else:
        Varley: Leave it, rookie. Some things are just Bankside.
        -> varley_pub.opts
    }
* [Let it go. It's his business.]
    Varley: Good instinct. Keep it.
    ~ rel("varley", 3)
    -> varley_pub.opts

= debt
Varley looks into his glass for a long time.
Varley: My girl's got the lung. Same as half of Bankside. The Meridian treatment costs more than I make in a year, so I borrowed from the Tide. Three thousand.
Varley: That man was reminding me it's due. They're polite about it. Until they're not.
* [Tell him his secret is safe with you.]
    Varley: Ta. I mean it.
    ~ rel("varley", 20)
    ~ set_flag("varley_secret_kept")
* [Tell him he should go to Okafor-Lyle before the Tide makes it her problem.]
    Varley: Maybe. Maybe I will.
    He won't.
    ~ rel("varley", -5)
* [Tell him you'll have to report it.]
    His face goes flat and polite, the way people look at Meridian auditors.
    Varley: Course you will. You're a good little constable.
    ~ rel("varley", -40)
    ~ rep("met", 5)
    ~ set_flag("varley_reported")
- -> varley_pub.opts

= one_more
One round becomes two. Varley tells a story about a pigeon, a Meridian auditor and a flooded lift. You laugh harder than you've laughed in a long time.
Varley: You're all right, you know. For a rookie.
He walks you to the end of the gantry, then stands there in the rain a moment longer than he needs to.
~ rel("varley", 8)
~ baseline(6)
~ set_flag("varley_romance_seed")
~ pass_time(1)
-> DONE

=== dougie_talk ===
Dougie: {~What'll it be?|Constable. You're dripping on my floor. Well, my ceiling.|Evening.}
- (opts)
* [Ask what's new in Bankside.]
    Dougie: {~The Guild's meeting upstairs on Thursdays again. Dockers are angry. Meridian brought in another two hundred Porters at the wharf.|Somebody painted a crown on the wall of the Assembly ferry stop. Restoration lot. Posh kids with paint pots.|Tide boats came in heavy last night. Real oranges in the market tomorrow, you watch.}
    -> opts
* [Ask about the pub.]
    Dougie: Built 1832. Survived the Blitz, survived the Blackout, survived the water. Meridian offered to buy it twice. I said, you'll have to drown me first.
    Dougie: They're working on it.
    ~ rel("dougie", 4)
    -> opts
* {relation("dougie") >= 4} [Ask if he's heard anything strange lately.]
    Dougie: Strange? There's a story going round the docks. Replicants who don't know what they are. Who think they had mothers, and birthdays.
    Dougie: Fairy story, I reckon. But the Porters believe it. You can see them looking at each other, wondering.
    ~ origin(1)
    -> opts
+ [That's all.]
    -> DONE

=== keepsake ===
You take out your {item_name()}.
{ player_item():
- "photo":
    The woman at the kitchen window. You've looked at her so often you could draw her with your eyes closed. You have never been able to remember her name.
- "music_box":
    Four bars, the same four bars. You hum the fifth and the sixth, though you've never heard them played.
- "watch":
    Four minutes slow. Four minutes a day that you don't have to account for to anyone.
- "tin_horse":
    Your thumb finds the worn place on its back. It fits exactly, as if it was made for it.
- else:
    A real daisy, from a real field. You don't remember the field. You remember the smell of it.
}
~ baseline(6)
{ flag("saw_chip"):
    And now, every time, the kitchen. The cake. Seven crooked candles.
    ~ baseline(-2)
}
-> DONE

=== hospital ===
You wake under a warm lamp. The ceiling is curved brick. Someone is holding your wrist, counting.
Wren: Don't sit up. You collapsed on the gantry. A Porter carried you here. He wouldn't leave his name.
Wren: Eat. Sleep. Stop doing whatever you were doing.
~ rel("wren", 3)
-> DONE

=== baseline_weekly ===
~ goto("station")
Monday. A message on your terminal: WEEKLY BASELINE. ROOM 3. NOW.
The windowless room. The lamp. The lens turning to look at you. Mr Pryce isn't here this time, only a recorded voice that sounds a bit like him.
{ baseline_weekly % 2 == 1:
    -> set_a
- else:
    -> set_b
}

= set_a
VOICE: Describe the house you grew up in. #monitor:pulse=74;pupil=42;flush=30
+ [Every room, every detail. The crack in the bathroom tile.]
    ~ origin(5)
+ [A few rooms, out of order. It's blurry.]
    ~ origin(-4)
+ [You moved too often to have one house.]
    ~ origin(0)
- VOICE: Your partner is bleeding. A suspect is escaping. Choose.
+ [The partner. Always.]
    ~ origin(-2)
+ [The suspect. That's the job.]
    ~ origin(3)
- -> result

= set_b
VOICE: Something you love is behind glass and you cannot reach it. How do you feel? #monitor:pulse=80;pupil=48;flush=40
+ [Nothing. It's only glass.]
    ~ origin(4)
+ [Angry. You'd break the glass.]
    ~ origin(-3)
+ [Sad, in a way you can't explain.]
    ~ origin(-1)
- VOICE: Name your first pet.
+ [Answer straight away.]
    ~ origin(4)
+ [You have to think about it.]
    ~ origin(-3)
- -> result

= result
The lens turns away.
{ attr("nerve") >= 3:
    ~ baseline(3)
}
VOICE: Thank you. Your results will be reviewed. Have a productive week.
-> DONE
