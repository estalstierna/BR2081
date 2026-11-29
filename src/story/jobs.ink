// Patrol jobs from the duty board. Each knot is one job.
// A job ends with ~ pass_time(1) and -> DONE.
// A Standoff: a line tagged #standoff:<opponent>><knot.stitch>, then -> DONE.
// The result arrives in standoff_result: talked, subdued, shot, fled, escaped or beaten.

=== function overtime(base) ===
~ return base + rank() * 10

// ---------------------------------------------------------------------------
=== job_pickpocket ===
~ goto("market")
DUTY BOARD: Theft reported, Arches Market. Suspect: juvenile, fast.
The market is packed. A shout from a fruit stall: "Thief! The little rat's got my purse!" A small figure in an oversized hoodie ducks under a tarp and is gone into the steam.
+ [«ATHLETICS 2» Go after the kid.]
    { check("athletics", 2):
        You weave through the crowd, vault a crate of onions and get a hand on the hood.
        -> caught
    - else:
        You skid on the wet cobbles and go down hard. When you get up there's only steam and laughing stallholders.
        ~ need("health", -5)
        -> lost
    }
+ [«INVESTIGATION 2» Don't chase. Watch where the crowd parts.]
    { check("investigation", 2):
        You stand still and watch. The crowd parts around one spot, then closes again: a stack of crates behind Bisi's stall, trembling slightly.
        -> caught
    - else:
        The crowd moves like water. Whatever you were looking for, it's gone.
        -> lost
    }

= caught
A girl, nine or ten, clutching the purse to her chest. Human, Bankside born, ribs showing through the hoodie.
Pip: Please don't. Me mum'll kill me. Or the Meridian school will. They send you to the farms.
+ [Arrest her. A theft is a theft.]
    You return the purse and walk Pip to the station. She doesn't cry until the cell door closes.
    ~ merit(2)
    ~ rep("met", 2)
    ~ baseline(-3)
    ~ money(overtime(25))
+ [Return the purse and let her go with a warning.]
    Pip: Thanks, Constable. Won't happen again.
    It will. But maybe not today.
    ~ merit(1)
    ~ baseline(2)
    ~ money(overtime(15))
+ {cash() >= 10} [Return the purse, then give her a few scrip for food.]
    ~ money(-10)
    She stares at the scrip as if it might bite her, then it's gone, and so is she.
    Bisi watches from her stall. She doesn't say anything. She doesn't need to.
    ~ rel("bisi", 6)
    ~ baseline(5)
    ~ merit(1)
    ~ set_flag("pip_friend")
- ~ pass_time(1)
-> DONE

= lost
You write it up as "suspect not located". The stallholder tells you what he thinks of the Met, at length.
~ pass_time(1)
-> DONE

// ---------------------------------------------------------------------------
=== job_domestic ===
~ goto("bunk")
DUTY BOARD: Disturbance, Lower Marsh Stacks, gantry 12. Neighbours report shouting.
On the gantry, a big man in a Guild docker's jacket is yelling at a huge, silent figure in a Porter's overalls. A red serial under the Porter's left eye. A teenage boy hovers in a doorway.
Doyle: He took them! Our ration cards, a whole month. Skins take everything else, why not that?
The Porter says nothing. He looks at the floor as if he's been told to.
+ [Ask the Porter his side.]
    Ox: I didn't take them, sir. I lodge here. I pay. I don't take.
    -> decide
+ [«EMPATHY 2» Watch the boy in the doorway.]
    { check("empathy", 2):
        EMPATHY: The boy can't stop looking at the Porter, and every time he does, he flinches. That isn't fear. It's guilt.
        ~ mark_today("domestic_saw_boy")
    - else:
        The boy looks bored. Teenagers usually do.
    }
    -> decide

= decide
+ [Arrest the Porter for theft.]
    The Porter holds out his wrists before you ask. Doyle spits on the gantry.
    ~ merit(1)
    ~ rep("guild", 5)
    ~ rep("meridian", 2)
    ~ rep("lantern", -5)
    ~ baseline(-5)
    ~ money(overtime(20))
+ {today("domestic_saw_boy")} [Ask the boy, quietly, what he did with the cards.]
    The boy breaks at once. He sold them on the black market to pay off a Tide runner. Doyle goes white, then red, then very quiet.
    Doyle: Get inside, Liam. Now.
    Doyle doesn't apologise to the Porter. He doesn't look at him at all.
    ~ merit(3)
    ~ rep("guild", -2)
    ~ rep("lantern", 3)
    ~ baseline(4)
    ~ money(overtime(30))
    ~ set_flag("doyle_met")
+ {not today("domestic_search")} [«INVESTIGATION 3» Search the flat yourself.]
    ~ mark_today("domestic_search")
    { check("investigation", 3):
        Under the boy's mattress: a Tide token and an empty ration-card wallet. Doyle sees it at the same moment you do.
        ~ merit(3)
        ~ rep("lantern", 3)
        ~ baseline(3)
        ~ money(overtime(30))
        ~ set_flag("doyle_met")
    - else:
        Nothing but damp and dirty laundry. Doyle is getting louder.
        -> decide
    }
- ~ pass_time(1)
-> DONE

// ---------------------------------------------------------------------------
=== job_missing ===
~ goto("market")
DUTY BOARD: Missing person. Dev Kaur, 19. Last seen two days ago. Reported by his mother.
Mrs Kaur is waiting at Bisi's stall, holding a photo printed on cheap plastic.
Kaur: He's a good boy. He's been talking about the colonies again. The posters, the recruiters. He thinks he can earn enough out there to buy us a flat with clean air.
+ [«INVESTIGATION 2» Ask around the market.]
    { check("investigation", 2):
        A stallholder remembers him: "Off-World man's been buying drinks at the Duck all week. Signing up kids."
        -> pub
    - else:
        Nobody has seen anybody. In Bankside that's usually a lie, but it's a firm one.
        ~ pass_time(1)
        -> pub
    }
+ [Ask Bisi.]
    Bisi: The Kaur boy? He was here yesterday with a man in a clean coat. Too clean. They went towards the Duck.
    -> pub

= pub
~ goto("pub")
In the corner of the Drowned Duck, a man in an immaculate grey coat slides a tablet across the table to a thin young man. The recruiter's smile is very white.
Dev Kaur looks up and sees your uniform.
Dev: I'm nineteen. I can sign what I want.
+ [«PERSUADE 2» Tell him what the contract really means.]
    { check("persuade", 2):
        You read him the small print aloud: fifteen years, no return passage, wages paid in colony scrip. Dev goes quiet. The recruiter stops smiling.
        Dev: I'll... I'll talk to Mum first.
        ~ merit(2)
        ~ baseline(4)
        ~ money(overtime(25))
    - else:
        Dev: You sound like her. Everyone sounds like her.
        He signs. The recruiter shakes his hand. You'll have to tell Mrs Kaur.
        ~ baseline(-4)
        ~ merit(1)
        ~ money(overtime(15))
    }
+ [It's his life. Tell his mother where he is and let them sort it out.]
    Mrs Kaur arrives within the hour. You leave them shouting at each other, which is a kind of love.
    ~ merit(1)
    ~ money(overtime(20))
- ~ pass_time(1)
-> DONE

// ---------------------------------------------------------------------------
=== job_eviction ===
~ goto("bunk")
DUTY BOARD: Escort duty. Meridian Housing bailiff, Lower Marsh Stacks, capsule 4-031. Debt enforcement.
The bailiff is a thin man with a clipboard and a Meridian lanyard. Mr Sallow. Behind the capsule door: a woman, two small children, and everything they own in three plastic bags.
Sallow: Eleven weeks in arrears, Constable. I just need you to stand there and look official.
+ [Stand there and look official.]
    The family leaves. The youngest child waves goodbye to the capsule. Sallow changes the door code before they reach the stairs.
    ~ merit(2)
    ~ rep("meridian", 5)
    ~ baseline(-6)
    ~ money(overtime(25))
+ [«PERSUADE 3» Find a reason for the paperwork to wait a week.]
    { check("persuade", 3):
        You find a mistake on the order: a wrong date, a missing stamp. Sallow sighs and makes a note.
        Sallow: One week. And I'll remember your number, Constable.
        ~ rep("meridian", -5)
        ~ baseline(5)
        ~ money(overtime(10))
    - else:
        Sallow: Nice try. Stand aside, please.
        The family leaves. The woman looks at you as if you were part of the door.
        ~ rep("meridian", -2)
        ~ baseline(-6)
        ~ money(overtime(10))
    }
+ {cash() >= 50} [Pay ₥50 of their arrears yourself.]
    ~ money(-50)
    Sallow takes your scrip with two fingers, as if it were damp.
    Sallow: That buys them a fortnight. You do know it won't help, in the end?
    The woman doesn't thank you. She can't. She just holds your hand for a moment.
    ~ baseline(8)
    ~ rep("meridian", -2)
    ~ set_flag("kind_to_eviction")
- ~ pass_time(1)
-> DONE

// ---------------------------------------------------------------------------
=== job_guild ===
~ goto("market")
DUTY BOARD: Assault in progress, railway arches behind the market.
Three men in Guild jackets have a Porter pinned against the brick. He isn't fighting back. Porters are built not to. The biggest man, Harry Doyle, has his fist raised.
Doyle: Two hundred more of these at the wharf this week. Two hundred men out of work. You want to stop me, Constable? Then stop Meridian.
+ {player_bg() == "guild"} [Tell him whose niece you are.]
    Doyle stops. He knows your aunt. Everyone in the Guild knows your aunt.
    Doyle: ...She'd skin me. Fine. Fine! Come on, lads.
    -> after_talked
+ [Step in and order them to stop.]
    Doyle turns to face you. The other two spread out. #standoff:doyle>job_guild.after
    -> DONE

= after
{ standoff_result:
- "talked":
    -> after_talked
- "subdued":
    Doyle is on the cobbles, breathing hard. His mates have melted away. You cuff him.
    ~ merit(3)
    ~ rep("guild", -10)
    ~ rep("lantern", 5)
    ~ rep("met", 2)
    ~ money(overtime(30))
- "shot":
    The gunshot echoes off the arches for a long time. Doyle is down, clutching his leg, screaming for his mother.
    The market has gone silent. People are looking at you the way they look at the Tallymen.
    ~ merit(1)
    ~ rep("guild", -25)
    ~ rep("met", -3)
    ~ rep("meridian", 3)
    ~ baseline(-10)
    ~ set_flag("shot_doyle")
- "fled":
    You back away. Behind you, the beating starts again.
    ~ baseline(-8)
    ~ rep("met", -3)
- "escaped":
    Doyle and his mates scatter into the market. The Porter slides down the wall, still not making a sound.
    ~ merit(1)
    ~ money(overtime(15))
- else:
    You wake up on the wet cobbles. The Guild men are long gone. The Porter is sitting next to you, holding your hat, waiting for you to wake.
    Ox: I'm sorry, Constable. I'm not allowed to hit people.
    ~ baseline(-6)
    ~ rep("lantern", 3)
}
~ pass_time(1)
-> DONE

= after_talked
Doyle lowers his fists. His friends drift away into the market. The Porter straightens slowly, wipes his face, and nods to you once.
Ox: Thank you, Constable.
~ merit(2)
~ rep("guild", 2)
~ rep("lantern", 4)
~ baseline(4)
~ money(overtime(25))
~ set_flag("doyle_met")
~ pass_time(1)
-> DONE

// ---------------------------------------------------------------------------
=== job_knife ===
~ goto("market")
DUTY BOARD: Armed robbery in progress, Arches Market. Suspect has a blade.
The market is closing. Under the last arch, a man in a filter mask holds a long knife to a stallholder's throat while he empties her cash tin into a bag.
The stallholder sees you. So does he.
Mugger: Back off, copper. Back off or she bleeds. #standoff:mugger>job_knife.after
-> DONE

= after
{ standoff_result:
- "talked":
    The knife clatters on the cobbles. The man sits down in a puddle and starts to cry. He's younger than you thought. He owes the Tide, of course. Everybody owes the Tide.
    ~ merit(4)
    ~ rep("met", 3)
    ~ baseline(4)
    ~ money(overtime(40))
- "subdued":
    He hits the ground hard and the knife skitters away. The stallholder kicks it into the gutter and then, for good measure, kicks him.
    ~ merit(4)
    ~ rep("met", 3)
    ~ money(overtime(40))
- "shot":
    The shot is enormous under the arches. When the echo dies, he isn't moving. The stallholder is screaming. Then the whole market is.
    ~ merit(2)
    ~ rep("met", 1)
    ~ rep("meridian", 3)
    ~ baseline(-15)
    ~ set_flag("killed_on_duty")
- "fled":
    You step back. He runs with the cash tin. The stallholder looks at you with total contempt.
    ~ baseline(-6)
    ~ rep("met", -3)
- "escaped":
    He shoves the stallholder at you and is gone into the steam with the cash. At least she's alive.
    ~ merit(1)
    ~ money(overtime(15))
- else:
    You wake up in the gutter with the taste of blood and the sound of rain. The stallholder is pressing a rag to your side.
    Bisi has sent for Wren. Of course she has.
    ~ baseline(-6)
    ~ rel("bisi", 3)
}
~ pass_time(1)
-> DONE

// ---------------------------------------------------------------------------
=== job_contraband ===
~ goto("steps")
DUTY BOARD: Anonymous tip-off. Unlicensed goods being landed at the River Steps.
Two Tide boats at the bottom of the steps. Men passing crates hand to hand. One crate splits as you watch: oranges. Real oranges, bright as lamps, rolling down the stone into the river.
Cutter: Evening, Constable. Lovely night for fruit.
+ [Seize the cargo.]
    -> seize
+ [Take the "landing fee" Cutter is already holding out. ₥60.]
    ~ money(60)
    Cutter: Pleasure doing business. Mind the step.
    ~ rep("tide", 6)
    ~ baseline(-3)
    ~ set_flag("took_tide_money")
    -> done
+ [Take a bag of oranges for Auntie Bisi, and look the other way.]
    Cutter fills a paper bag himself and hands it over with a little bow.
    Bisi will cry when she sees them. She'll pretend it's the onions.
    ~ rep("tide", 3)
    ~ rel("bisi", 10)
    ~ baseline(3)
    -> done

= seize
Cutter sighs. Behind him, a broad man with a knife in his belt puts down his crate.
+ [«INTIMIDATE 3» Make it very clear that this is not worth it.]
    { check("intimidate", 3):
        Cutter: All right, all right. Take the fruit. Plenty more where that came from.
        -> seized
    - else:
        The heavy draws his knife and steps up onto the stone. #standoff:tide_heavy>job_contraband.after
        -> DONE
    }
+ [«PERSUADE 2» Tell Cutter you'll write it up as "found abandoned". No names.]
    { check("persuade", 2):
        Cutter: Found abandoned. I like that. Very tidy.
        -> seized
    - else:
        Cutter: Afraid not, Constable. Bill?
        The heavy draws his knife. #standoff:tide_heavy>job_contraband.after
        -> DONE
    }

= after
{ standoff_result:
- "talked":
    The heavy looks at Cutter. Cutter shrugs. The knife goes away.
    -> seized
- "subdued":
    The heavy is face-down on the wet stone. Cutter's boats are already in the mist, minus six crates.
    -> seized
- "shot":
    The heavy goes into the river and doesn't come up. Cutter's boats vanish into the mist.
    You'll be explaining this for a long time. So will the Tide.
    ~ rep("tide", -25)
    ~ baseline(-12)
    ~ merit(2)
    ~ set_flag("killed_on_duty")
    -> done
- "fled":
    You back up the steps. Laughter follows you from the boats.
    ~ baseline(-5)
    ~ rep("tide", 2)
    -> done
- "escaped":
    The heavy jumps back into the boat. They leave in a hurry, but they leave the split crate behind.
    ~ merit(1)
    -> done
- else:
    You come round on the steps with your head bleeding into a puddle full of orange peel.
    ~ baseline(-6)
    ~ rep("tide", 2)
    -> done
}

= seized
Six crates of oranges, logged and sealed. By morning, half of them will have gone missing from the evidence room. That's Bankside.
~ merit(3)
~ rep("tide", -10)
~ rep("meridian", 3)
~ rep("met", 2)
~ money(overtime(30))
-> done

= done
~ pass_time(1)
-> DONE

// ---------------------------------------------------------------------------
=== job_curfew ===
~ goto("bunk")
DUTY BOARD: Curfew patrol, Lower Marsh. Report all synthetic personnel on the street after 22:00.
Two in the morning. Rain. A huge figure in Porter's overalls walks quickly under the gantries, head down. The red serial under his eye catches your torch.
Ox: Constable. I know. I know what time it is. The wharf kept us late. Overtime. They don't let us leave until the ship is empty.
+ [«EMPATHY 2» Look at him properly.]
    { check("empathy", 2):
        EMPATHY: His hands are shaking. Not cold. Terror. A third curfew strike means recall. Recall means a wipe.
        ~ mark_today("ox_third_strike")
    - else:
        He's big and wet and in a hurry. That's all you see.
    }
    -> decide
+ [Ask for his Labour Card.]
    -> decide

= decide
+ [Book him. Curfew is curfew.]
    He hands over his Labour Card without a word. When your scanner beeps, he closes his eyes.
    ~ merit(2)
    ~ rep("meridian", 3)
    ~ rep("lantern", -6)
    ~ baseline(-5)
    ~ money(overtime(20))
    { today("ox_third_strike"):
        ~ baseline(-5)
    }
+ [Let him go. Nobody else is out here.]
    Ox: Thank you. Thank you, Constable.
    He's gone before you can change your mind.
    ~ rep("lantern", 4)
    ~ baseline(3)
    ~ money(overtime(10))
+ [Walk him home, so anyone who stops him sees he's with a cop.]
    You walk in silence through the rain to the Porter dormitory on Waterloo Road. At the door he turns.
    Ox: My name is Ox. They gave me a number. I gave myself the name.
    ~ rep("lantern", 6)
    ~ baseline(5)
    ~ set_flag("ox_friend")
    ~ money(overtime(10))
- ~ pass_time(1)
-> DONE
