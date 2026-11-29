// Lambeth Station: people, case file, report.

=== station_casefile ===
The terminal wakes with a cough of cyan light.
CASE 81-1107. RUNAWAY. INDENTURED SYNTHETIC LABOUR.
Serial M4-7731. Model M4 Steward, domestic. Given name: "Moll". Incept 2074. Indenture remaining: nine years.
Owner: J. Harrow, Risk Director, Meridian Holdings. Residence: Level 88, the Square Mile.
Last contact: Labour Card ping, Arches Market, Bankside. Saturday, 19:42.
{ got_evidence("harrow_note"):
    Attached is the deleted note you recovered. "Unit showing memory instability. Asks about a birthday. Recommend recall."
}
* {not flag("casefile_dug")} [«TECH 3» Look for anything that's been deleted from the file.]
    ~ set_flag("casefile_dug")
    -> dig
+ [Close the file.]
    -> DONE

= dig
{ check("tech", 3):
    Under the official file is the ghost of an older one. Someone deleted a note from Mr Harrow's household manager.
    "Unit showing memory instability. Asks about a birthday. Recommend recall."
    A recall is a memory wipe. The Steward comes back with the same face and a new life.
    ~ evidence("harrow_note")
- else:
    The system locks you out with a polite message about access levels. Somewhere, a log records that you tried.
    ~ rep("meridian", -2)
}
-> DONE

=== okafor_talk ===
{okafor_talk == 1:Okafor-Lyle looks up from three screens at once.|Okafor-Lyle doesn't look up.}
Okafor: {~Constable.|Make it quick.|Yes?}
- (opts)
* {flag("promotion_ready")} [Ask whether you've earned your next step.]
    -> promotion
* [Ask how long she's been at Lambeth.]
    Okafor: Thirty-one years. I joined when the Met was still the Met. I've watched it be sold, rebranded, audited and optimised. The cells still leak.
    Okafor: Fourteen months to retirement. Don't make them interesting.
    ~ rel("okafor", 3)
    -> opts
* {flag("case_active") && not flag("case_resolved")} [Ask if there's anything else on Moll.]
    Okafor: Mr Harrow called twice this morning. Not about the Steward. About the press. When a man cares more about the press than his property, Constable, ask yourself what the property knows.
    -> opts
* [Ask what she thinks of Mr Pryce.]
    Okafor: I think Mr Pryce is very good at his job. I would like you to think about what his job is.
    -> opts
+ [Leave her to it.]
    -> DONE

= promotion
Okafor: You've been working. People notice. I notice.
{ promote():
    She signs something on her screen without reading it.
    Okafor: Congratulations, Constable. Same pay grade for a month while Meridian processes it. Welcome to the Met.
    ~ baseline(5)
    ~ rep("met", 5)
- else:
    Okafor: There's nothing above you that I can give. Take it up with Meridian.
}
-> DONE

=== varley_talk ===
Varley: {~Rookie! Pull up a chair, mind the leak.|You look like you've been rained on. Oh, wait.|What can I do for you?|If anyone asks, I'm doing a stock check.}
- (opts)
* {flag("case_active") && not flag("case_resolved") && evidence_count() < 2} [Ask where to start on the runaway.]
    Varley: Bisi's stall, under the arches. She sees everyone. If you're nice to her, she'll tell you. If you're not, she'll tell everyone else.
    -> opts
* {got_evidence("burn_gel") && not got_evidence("boat")} [Tell him about the burn gel.]
    Varley: Burn gel. So she's trying to get the serial off. Poor thing. Only place in Bankside that'd treat that is Wren's, under the arches. Opens at dusk.
    Varley: Go easy on Wren. She's patched up half this station, me included.
    -> opts
* [Ask how he got the scar.]
    Varley: Riots, '56. A Guild man with a brick. Nice lad, actually. We had a drink about it later.
    Varley: The ones who did the real damage came off a Meridian transport with no faces. Replicant troops. They didn't use bricks.
    ~ rel("varley", 3)
    -> opts
+ [Get back to it.]
    Varley: Mind how you go.
    -> DONE

=== pryce_talk ===
Pryce is always somewhere near, with a tablet and a smile.
Pryce: {~Constable! How are you settling in?|Constable. Sleeping well?|Ah. The rookie.}
- (opts)
* [Ask what a Meridian liaison actually does.]
    Pryce: I liaise. Meridian pays for this station, the coats, the brew, the lights. I make sure the investment is... healthy.
    Pryce: Think of me as a friend who keeps very good records.
    -> opts
* [He asked if you're sleeping well. Tell him about the dreams.]
    Pryce: Dreams? How interesting. What sort?
    ** [A kitchen. Rain on the window. You're small.]
        ~ origin(4)
        Pryce: Childhood. Very normal. Very healthy.
    ** [Nothing. You never remember your dreams.]
        ~ origin(2)
        Pryce: Most people don't. It's a mercy, really.
    ** [Water. Always water, rising.]
        ~ origin(-3)
        Pryce: You and everyone east of Tower Bridge.
    - - He makes a note. It's the second note he's made about you today.
    -> opts
* {flag("case_active") && not flag("case_resolved")} [Ask about Mr Harrow.]
    Pryce: A valued colleague. Very upset. Very private. The Steward was with the family for seven years; it's like losing a piece of furniture you're fond of.
    { got_evidence("harrow_note"):
        Pryce: I'm told you were looking at deleted records, Constable. Deleted records are deleted for a reason.
    }
    -> opts
+ [Excuse yourself.]
    Pryce: Of course. Do take care of yourself. We've invested in you.
    -> DONE

=== station_report ===
~ set_flag("case_reported")
Okafor-Lyle reads your report twice, then turns the screen face down.
{ flag("case_failed"):
    -> failed
}
{ flag("outcome_returned"):
    Okafor: Returned to owner. No fuss, no feeds. Mr Harrow is pleased. Mr Pryce is pleased. I'm told she'll be recalled on Monday.
    Okafor: Good work, Constable. You'll find that sentence gets easier to hear.
    ~ merit(3)
}
{ flag("outcome_tallymen"):
    Okafor: You called the Tallymen. Inspector Crane sent me a note about you. He never sends notes.
    Okafor: I hope you know what you've started.
    ~ merit(2)
}
{ flag("outcome_freed"):
    Okafor: "Trail went cold at the river."
    She looks at you over the top of her glasses for a long time.
    Okafor: Rivers do that. I'll sign it. Don't make me sign another one like it.
    ~ rel("okafor", 5)
    ~ rep("meridian", -5)
}
{ flag("outcome_escaped"):
    Okafor: You had her on the steps and you lost her. It happens. Once.
    ~ merit(-1)
}
{ flag("chip_kept"):
    -> chip_question
}
{ flag("chip_handed"):
    Pryce appears at your shoulder before you leave the glass box, as though summoned.
    Pryce: The chip. Thank you, Constable. That was never meant to leave the house.
    ~ rep("meridian", 5)
}
-> wrap

= chip_question
Pryce is waiting outside the glass box.
Pryce: One small thing. A memory chip went missing from Mr Harrow's study. Grey, household seal. You didn't come across one, I suppose?
* [«DECEIVE 3» "No. She had nothing on her but the scarf."]
    { check("deceive", 3):
        Pryce: Pity. Thank you, Constable.
        He believes you. Or he wants you to think he does.
    - else:
        Pryce: Of course. He smiles. You can see him decide to remember this.
        ~ rep("meridian", -10)
        ~ set_flag("pryce_suspicious")
    }
* [Hand it over.]
    ~ clear_flag("chip_kept")
    ~ set_flag("chip_handed")
    Pryce: Thank you. Honesty is so refreshing.
    ~ rep("meridian", 5)
- -> wrap

= failed
Okafor: The Tallymen closed it on Saturday. You know what that means. It means the paperwork is very short.
~ merit(-1)
-> wrap

= wrap
{ flag("promotion_ready"):
    Okafor: One more thing. You've done the shifts and you've closed a case. That's what I need.
    ~ promote()
    Okafor: Constable {player_name()}. Congratulations. Go and get wet.
    ~ baseline(5)
- else:
    Okafor: Keep doing shifts. Merit adds up. So do mistakes.
}
END OF FIRST SHIFT. The story of version 0.1 ends here, but Bankside goes on. Work, survive, and get to know the people under the arches. More of London is coming.
~ note("End of v0.1 story. You can keep playing in Bankside.")
-> DONE
