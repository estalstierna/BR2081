// Case 81-1107: The Runaway Steward. The night at the river steps.

=== steps_confront ===
You wait in the dark under the last arch, where the steps go down into the water. The rain is soft tonight. The Needle breathes cyan across the river.
After an hour, a low boat slides out of the mist with no lights. A thin man at the tiller, oilskin, hood up.
Then footsteps on the stone. A young woman comes down the steps fast, a scarf over half her face. She sees you and stops dead.
Moll: Please.
+ [«COMPOSURE 2» Keep your voice low. Show her your empty hands.]
    { check("composure", 2):
        -> calm
    - else:
        Your voice comes out too loud, too much like a cop.
        -> runs
    }
+ [Draw your sidearm. "Met. Stay where you are."]
    -> gun
+ [«PERSUADE 3» Talk to the boatman first. Get him to back off.]
    { check("persuade", 3):
        Cutter: All right, Constable. All right. I'm just a man in a boat.
        He lets the boat drift back a few metres. Moll has nowhere to go.
        -> calm
    - else:
        Cutter: Run, love!
        -> runs
    }

= gun
Moll freezes, hands half raised. The boatman takes his hands off the tiller and puts them where you can see them.
Cutter: Easy. Nobody here is armed but you.
Your hand is shaking a little. You're not sure she noticed. You're not sure you did.
~ baseline(-3)
~ rel("moll", -10)
-> calm

= runs
She turns and runs, up the steps, into the arches.
+ [«ATHLETICS 2» Go after her.]
    { check("athletics", 2):
        You catch her on the gantry above the market. She slips on the wet metal and you both go down. She's lighter than you expected. She doesn't fight. She just shakes.
        ~ baseline(-3)
        ~ need("health", -5)
        -> calm
    - else:
        You slip on the wet stone. By the time you're up, she's gone into the steam of the arches, and the boat has gone into the mist.
        -> lost
    }
+ [Let her go.]
    You let her go. You stand on the steps and listen to her footsteps disappear into Bankside.
    -> lost

= lost
~ set_flag("outcome_escaped")
~ set_flag("case_resolved")
~ merit(-1)
~ note("Moll escaped. Report to the Chief Inspector.")
~ pass_time(1)
-> DONE

= calm
The boat bumps against the bottom step. The rain fills the silence.
Moll: My name is Molly Carver. I'm from Deptford. I'm not what they say I am.
The scarf has slipped. Under her left eye the skin is raw and shiny where a serial number used to be. A clinic dressing is still taped at the edge.
Every constable carries a handheld empathy kit. Yours is in your coat pocket.
* [Run the Empathy Interview.]
    -> interview
* [You don't need a machine. You can see the burn.]
    ~ set_flag("skipped_interview")
    -> chip

= interview
~ asked = 0
You hold the little lens up to her eye. She doesn't look away. #monitor:pulse=112;pupil=62;flush=50
- (q)
{ asked >= 3:
    -> verdict
}
* [Ask about her mother.]
    Moll: She had red hair. She burned the toast every morning and called it "well done". She died when I was nine. #monitor:pulse=96;pupil=48;flush=38
    { check("empathy", 2):
        EMPATHY: Every detail is perfect. Perfect like something written down.
    }
    ~ asked++
    -> q
* [Ask what she'd do if she saw a dog drowning in the floodwater.]
    Moll: I'd go in. I'd... no. I can't swim. I'd shout for someone. Why would you ask me that? #monitor:pulse=118;pupil=71;flush=12
    { check("empathy", 2):
        EMPATHY: Her pulse races, but her face doesn't flush. Fear without blood.
    }
    ~ asked++
    -> q
* [Ask her to describe Deptford.]
    Moll: The market. The church with the stone skulls on the gate. The ferry. #monitor:pulse=90;pupil=44;flush=30
    { check("investigation", 2):
        INVESTIGATION: Deptford has been under water since 2054. She's describing it from a picture, or a memory that isn't hers.
    }
    ~ asked++
    -> q
* [Ask when she last cried.]
    Moll: Two nights ago. When I burned my face. Isn't that obvious? #monitor:pulse=104;pupil=56;flush=72
    { check("empathy", 2):
        EMPATHY: That one was real. Whatever she is, that one was real.
    }
    ~ asked++
    -> q
* {got_evidence("harrow_note")} [Ask her about the birthday.]
    The needle jumps. Her whole body goes still. #monitor:pulse=140;pupil=88;flush=80
    Moll: How do you know about the birthday?
    ~ asked++
    -> q

= verdict
You lower the lens. The numbers sit on the little screen, waiting for you to tell them what they mean.
* [Log her as human.]
    ~ set_flag("logged_human")
    You type HUMAN. The kit beeps, satisfied. It believes whatever you tell it.
    Moll: You know I'm not.
    You: The machine says you are.
* [Log her as a replicant.]
    ~ set_flag("logged_replicant")
    You type REPLICANT. Moll watches you do it and doesn't argue. She looks very tired.
- -> chip

= chip
Moll: Before you decide anything. Look at this. Please.
She takes a memory chip out of her coat: Meridian grey, with a household seal. And a tiny cracked viewer, the kind children use for cartoons.
Moll: I took it from Mr Harrow's study. It's me. My memories, from before. They were going to wipe me and put these into someone else.
* [Look.]
    -> chip_view
* [«RESIST 3» Don't look. It's evidence, not your business.]
    { check("resist", 3):
        -> chip_refuse
    - else:
        You mean to look away. You don't.
        -> chip_view
    }

= chip_view
The viewer flickers.
A kitchen. Rain on a window. A birthday cake with seven candles, slightly crooked. Hands clapping. Somebody singing, off-key, laughing at themselves.
On the table, next to the cake: a {item_name()}.
Your {item_name()}. The same wear, the same small marks. All of it.
~ baseline(-8)
~ set_flag("saw_chip")
* [Say nothing. Your hands are shaking.]
    ~ origin(3)
    Moll looks at your hands. Then at your face.
* ["That's mine. That's... that's mine."]
    ~ origin(8)
    Moll looks at you differently now. Almost gently.
    Moll: Then they did it to you too.
* [Lots of people have one of those. It means nothing.]
    ~ origin(-4)
    You say it out loud, so that it becomes true.
- -> resolve

= chip_refuse
You look at the river instead. Whatever is on that chip, it stays on that chip.
~ set_flag("chip_unseen")
-> resolve

= resolve
Cutter: Tide's leaving, Constable. With her or without her.
{ flag("promised_wren"):
    You promised Wren you would listen. You have listened. Now you have to choose.
}
* [Arrest her. She goes back to Mr Harrow.]
    -> returned
* [Call the Tallymen.]
    -> tallymen
* [Let her go.]
    -> freed
* [Let her go, for a price. Cutter is offering ₥150 to look the other way.]
    ~ money(150)
    ~ rep("tide", 10)
    ~ baseline(-4)
    ~ set_flag("outcome_bribe")
    Cutter counts the scrip into your hand like a shopkeeper. Moll looks at the money and then at you, and says nothing.
    -> freed

= returned
~ set_flag("outcome_returned")
Moll doesn't fight. She holds out her wrists for the cuffs like someone who has done it before, in a memory that isn't hers.
Moll: They'll wipe me on Monday. You know that.
~ rep("met", 10)
~ rep("meridian", 10)
~ rep("lantern", -10)
~ merit(6)
~ baseline(-6)
{ flag("promised_wren"):
    ~ rel("wren", -20)
}
-> the_chip

= tallymen
~ set_flag("outcome_tallymen")
You call it in. The Tallymen's launch arrives in twelve minutes, black, silent, with no lights at all.
A tall man in a grey coat steps off before it touches the stone. Inspector Silas Crane. He looks at Moll the way a man looks at a broken umbrella.
Crane: Good instincts, Constable {player_name()}. I'll remember your name.
They take her. She doesn't look back at you. Somehow that's worse.
~ rep("meridian", 15)
~ rep("tallymen", 20)
~ rep("met", 5)
~ rep("lantern", -25)
~ merit(5)
~ baseline(-15)
~ set_flag("crane_noticed")
{ flag("promised_wren"):
    ~ rel("wren", -40)
- else:
    ~ rel("wren", -15)
}
{ flag("saw_chip") or flag("chip_unseen"):
    -> crane_chip
}
-> wrapup

= crane_chip
Crane holds out a gloved hand.
Crane: And whatever she gave you.
* [Hand him the chip.]
    ~ set_flag("chip_handed_crane")
    Crane: Thank you.
    He puts it in his pocket without looking at it.
* [«DECEIVE 3» "She had nothing. Just the scarf."]
    { check("deceive", 3):
        ~ set_flag("chip_kept")
        Crane looks at you for a long second, then nods.
    - else:
        Crane: Constable. He doesn't raise his voice. He doesn't need to.
        You give him the chip.
        ~ rep("tallymen", -10)
        ~ set_flag("chip_handed_crane")
    }
- -> wrapup

= freed
~ set_flag("outcome_freed")
You step back from the boat.
Moll: Why?
* {flag("promised_wren")} [Because Wren asked you to listen. You did.]
* [Because you don't know what you'd have done in her place.]
* [You don't know why.]
- She climbs into the boat. Cutter pushes off. In a few seconds the mist has them both, and there is only the rain on the river.
~ rep("lantern", 15)
~ rep("tide", 5)
~ baseline(5)
~ merit(-1)
{ flag("promised_wren"):
    ~ rel("wren", 20)
- else:
    ~ rel("wren", 10)
}
-> the_chip

= the_chip
{ not flag("saw_chip") and not flag("chip_unseen"):
    -> wrapup
}
{ flag("outcome_freed"):
    Moll leaves the chip on the bottom step as the boat pulls away. She doesn't want it any more. Or she wants you to have it.
- else:
    The chip is in your hand. You don't remember taking it from her.
}
* [Keep the chip.]
    ~ set_flag("chip_kept")
    You put it in the pocket with your {item_name()}.
* [Hand it in with your report.]
    ~ set_flag("chip_handed")
- -> wrapup

= wrapup
~ set_flag("case_resolved")
~ note("Case closed. Report to the Chief Inspector at Lambeth Station.")
You walk back through the arches. The market is shuttered. Somewhere a radio is playing a song you almost know.
~ pass_time(1)
-> DONE

=== case_runaway_failed ===
Saturday morning. A message is waiting on your terminal from the Retirement Section.
M4-7731 LOCATED. RETIRED. CASE CLOSED.
No signature. There never is.
~ merit(-3)
~ baseline(-5)
~ rep("met", -5)
{ flag("promised_wren"):
    ~ rel("wren", -10)
}
Varley finds you at your locker later and puts a cup of brew in your hand.
Varley: It's not on you, rookie. It's on all of us.
~ note("The Tallymen closed the case. Report to the Chief Inspector.")
-> DONE
