/* 3MC - play solo: the lines of the Guide. The Guide can be switched on and off.
   It explains a rule the first time it shows, counts your exact chances and says why a roll went the way it did.
   It never changes a roll or the game. At least three ways to say each thing, chosen by a NAMED draw from the seed. */
(function (root) {
  const G = {
    // ---- a rule, the first time it shows (once a game each)
    first_ways: [
      "Three ways past every obstacle. Each one rolls your d20 plus one score against the d20 of the ground plus its ceiling. The higher total wins, and a tie goes to the ground.",
      "How it works: pick a way, and your d20 plus that score meets the d20 of the ground plus its ceiling. You have to beat it, not match it.",
      "Every obstacle offers force, wits and words. Whichever you pick, it is your die and your score against the die of the ground and its ceiling. Ties go to the ground."
    ],
    first_clock: [
      "That was the clock. Each zone has one, with {max} ticks. A loss adds a tick, and so does choosing force. Full, it turns every roll of yours here into the worse of two.",
      "The clock of this zone just moved. Losses and fights fill it; a clean win by wits, by words or by your own move takes a tick off. Try not to let it fill.",
      "Meet the clock: {max} ticks to a zone. It fills when you lose or fight. At two it warns you. Full, the hazard comes."
    ],
    first_clean: [
      "A clean win is a win by {open} or more. By wits, by words or by your own move it takes a tick off the clock. By force it never does.",
      "Winning by {open} or more is called clean. It is the only thing that turns the clock back, and never by force.",
      "That margin, {open} or more, makes it a clean win. Clean wins by wits, by words or by your own move calm the clock by one tick."
    ],
    first_hazard: [
      "The clock is full, so the hazard is out. Until you leave this zone you roll two dice and keep the lower. Finish here quickly.",
      "Hazard: every roll of yours in this zone is now two dice, the lower kept. Your chances just dropped; the numbers under the buttons show by how much.",
      "With the clock full, each of your rolls here takes the lower of two dice. It lasts as long as you stay."
    ],
    first_fight: [
      "A fight goes by rounds, {rounds} at most. Attack: your blow, then its blow. Guard: no blow from you, and its blow takes the lower of two dice. Flee always works, for one tick.",
      "In a fight you choose each round: Attack, Guard or Flee. It ends when one side has no Health Points, when you flee, or after {rounds} rounds, when the side that lost the larger share of its Health Points gives ground.",
      "Fights last {rounds} rounds at most. If nobody falls, the side that lost the larger share of its Health Points backs off. At 0 Health Points the game is over, so keep an eye on yours."
    ],
    first_nat1: [
      "A natural 1: the die shows 1, and whoever acts fails, whatever the numbers add up to.",
      "That was a natural 1. For the side that acts it always fails. No score saves it.",
      "Natural 1. The rule is short: the one who acts fails."
    ],
    first_nat20: [
      "A natural 20: the die shows 20, and it wins unless the other side also shows 20.",
      "That was a natural 20. It beats any total, unless a natural 20 answers it.",
      "Natural 20. It wins on the spot, unless the answer is a natural 20 too."
    ],
    first_again: [
      "Using the same score twice in one encounter costs 5. A third time costs 5 and takes the lower of two dice. The other scores are fresh.",
      "A score you already used here rolls at 5 less. Another score does not carry that.",
      "The same score again means 5 less on the roll; a third use adds a disadvantage die. That is the game nudging you elsewhere."
    ],
    first_own: [
      "Your own move: the words are yours, the score decides. It rolls like the other ways and uses a try. A clean win takes a tick off, a loss adds one.",
      "Nothing here judges your words. The score you pick rolls against the die on the other side, and the same score again here costs 5.",
      "A move of your own is one roll of the score you pick. Body and its scores count with force, Mind with wits, Spirit with words, when the ending is chosen."
    ],
    first_look: [
      "Looking around is Awareness against the ground, once an encounter. It never costs a try. A win gives your next roll here two dice, the higher kept; a loss adds a tick.",
      "A look around is a small bet: one tick if it fails, the higher of two dice on your next roll here if it works. It is not one of your tries.",
      "You look with Awareness, once an encounter. Won, your next roll here keeps the better of two dice. Lost, the clock moves by one."
    ],
    first_power: [
      "Your abilities do what the rulebook says, as far as this game can play it. The strip at the top shows what is left of each pool.",
      "An ability costs what its text asks: a cast, miracle levels, a use. A night of rest brings it all back.",
      "Each ability in the list says what it does here. The grey ones say why they do not work now."
    ],
    first_edge: [
      "An edge is an advantage die: two dice on the next roll that fits, the higher kept. You get one edge in each encounter, so choose it well.",
      "One edge an encounter. It waits for the first roll with a score it fits, and then it is used, won or lost.",
      "That is an edge: your next fitting roll keeps the better of two dice. There is one for each encounter."
    ],
    first_luck: [
      "A Fortune Die rolls your lost d20 again, with an advantage die. Each point of Luck is one. One die for each roll, no more.",
      "You may spend a Fortune Die on a roll you just lost. The other side keeps its die, and you roll yours again, two dice, the higher kept.",
      "Luck comes after the dice: spend a Fortune Die, and your d20 is thrown again with advantage. Used dice come back slowly, at night."
    ],
    first_rest: [
      "A night gives back half your full Health Points and every pool, and it adds a tick to the clock of the next zone. A breather gives back less, and costs nothing.",
      "Sleep heals and fills your pools, but the next zone stirs while you sleep: one tick. Ten minutes of rest cost no tick, once between two nights.",
      "Three choices on the road: go on, ten minutes, or a night. Only the night costs a tick, and only the night brings back your casts and miracles."
    ],
    first_door: [
      "This is Allure: how a place takes you on sight. It rolls once, never above 25, and you must beat it with Charisma or Conviction and your outfit. It costs no try.",
      "A place judges you before you speak, once for each zone. Beat its total and you are welcome; by {open} or more you are admired. Lose by {open} or more and the clock gains a tick.",
      "Pick what you show: Charisma or Conviction. A welcome tells you one true thing, admiration adds a helper for your next roll, an affront costs a tick. Slipping in unseen does nothing at all."
    ],
    first_wonder: [
      "You are a wonder here: no middle result. Beat the place and you are admired. Lose, and your Charisma is tested against the Nerve of the {beast} before the affront.",
      "A place that has never seen your kind either admires you or takes fright. Win the nerve test after a loss and the clock gains no tick.",
      "For a wonder there is only admired or affront, with one last chance between them: your Charisma against the Nerve of the {beast}."
    ],
    // ---- why a roll of yours went the way it did
    why_door: [
      "To be welcome you needed {need} or more on the die, and rolled {die}.",
      "The place would have taken you in at {need} or better. The die showed {die}.",
      "Against that roll of the place you had to show {need} or more. You showed {die}."
    ],
    why_door_any: [
      "Any die of yours would have pleased this place. You rolled {die}.",
      "The place rolled so low that you could not lose. Your die: {die}.",
      "Your look was enough here, whatever the die. It showed {die}."
    ],
    why_nerve: [
      "To hold its eyes you needed {need} or more on the die, and rolled {die}.",
      "The nerve test asked for {need} or better. You rolled {die}.",
      "It would have given way at {need} or more. The die showed {die}."
    ],
    why_nerve_any: [
      "The {beast} had no nerve at all: any die would have done. You rolled {die}.",
      "Its roll was so low that nothing could go wrong. Your die: {die}.",
      "No die of yours could have lost that nerve test. You rolled {die}."
    ],
    why_nerve_none: [
      "No die of yours could have stared that down. You rolled {die}.",
      "The nerve of the {beast} was out of reach this time. Your die: {die}.",
      "Its total was higher than you can go. You rolled {die}."
    ],
    why_need: [
      "You needed {need} or more on the die, and rolled {die}.",
      "The die had to show {need} or better. It showed {die}.",
      "Your target on the die was {need} or more. You got {die}."
    ],
    why_any: [
      "Only a natural 1 could lose that one. You rolled {die}.",
      "Anything but a 1 on the die was enough. You rolled {die}.",
      "Your numbers had it won before the die landed, bar a natural 1. The die: {die}."
    ],
    why_only20: [
      "Against that roll, only a natural 20 would have done it. You rolled {die}.",
      "The numbers were out of reach this time: you needed a natural 20, and rolled {die}.",
      "Nothing short of a natural 20 beats that total. The die: {die}."
    ],
    why_foe20: [
      "The other side rolled a natural 20. Nothing gets past that.",
      "A natural 20 answered you. No die of yours wins against it.",
      "That was a natural 20 against you. It holds against anything."
    ],
    // ---- why a blow at you landed or not
    hold_need: [
      "To hold, you needed {need} or more on the die, and rolled {die}.",
      "Your die had to show {need} or better to stop that. It showed {die}.",
      "Stopping that blow took {need} or more. You got {die}."
    ],
    hold_any: [
      "It rolled a natural 1. Its blow fails whatever you roll.",
      "A natural 1 for the {beast}: nothing to stop.",
      "The die of the {beast} showed 1. That blow was never going to land."
    ],
    hold_easy: [
      "Any die of yours would stop that one. You rolled {die}.",
      "Its total was too low to reach you, whatever your die. You rolled {die}.",
      "That blow could not land on these numbers. Your die: {die}."
    ],
    hold_only20: [
      "Only a natural 20 of yours would have stopped that. You rolled {die}.",
      "That blow needed a natural 20 to answer. The die gave you {die}.",
      "Out of reach: nothing under a natural 20 holds against that. You rolled {die}."
    ],
    // ---- one line of advice
    adv_best: [
      "By {way} is your best chance here: {pct}.",
      "The numbers favour {way}: {pct} to win.",
      "If you ask the dice: {way}, at {pct}."
    ],
    adv_own: [
      "For a move of your own, {score} is your best number here: {pct}.",
      "If you do it your own way, do it with {score}: {pct}.",
      "Your own move is safest with {score}, at {pct}."
    ],
    adv_door_best: [
      "Meet them with {score}: {pct} to be welcome or better.",
      "{score} suits this place better: {pct} to be welcome at the least.",
      "Of the two, show {score}. It is welcome {pct} of the time."
    ],
    adv_door_tie: [
      "Charisma and Conviction stand equal here, at {pct} to be welcome. Take the one you like telling.",
      "The same chance either way, {pct} to be welcome. Choose the face that suits you.",
      "No difference between the two here: {pct} to be welcome with either."
    ],
    adv_door_slip: [
      "Slip in unseen. Your best is {pct} to be welcome, against {bad} to give an affront.",
      "The back way is wiser: an affront ({bad}) is likelier here than a welcome ({pct}).",
      "Better not to be seen: {score} is your best, and still {bad} for an affront against {pct} for a welcome."
    ],
    adv_tie: [
      "By wits and by words stand equal here, at {pct}. Take your pick.",
      "Wits or words: the same chance, {pct}. Choose the one you like telling.",
      "No difference between wits and words here: {pct} each."
    ],
    adv_used: [
      "You already used that score here, so it rolls at 5 less. The chance shown counts it.",
      "That score was used before in this encounter: 5 less, already counted in the chance.",
      "It is a second use here, at 5 less. The number shown knows."
    ],
    adv_force_deadly: [
      "Not force: the hardest blow of the {beast} is {maxdmg}, and you have {hp} Health Points.",
      "Leave force alone here. One good blow of the {beast} ({maxdmg}) is all the Health Points you have ({hp}).",
      "Force could end the game: the {beast} can strike for {maxdmg}, you hold {hp} Health Points."
    ],
    adv_force_tick: [
      "Mind that force adds a tick, and the clock is already at {ticks} of {max}.",
      "Force costs a tick at once, with the clock at {ticks} of {max}.",
      "The clock stands at {ticks} of {max}, and a fight would push it one further."
    ],
    adv_fight_flee: [
      "Flee. The hardest blow of the {beast} ({maxdmg}) would take the {hp} Health Points you have left. One tick is cheaper than the game.",
      "Time to go: it can strike for {maxdmg} and you hold {hp} Health Points. Fleeing costs a tick; staying could cost everything.",
      "Get out. Another good blow ({maxdmg}) ends it, and you have {hp} Health Points. Flee always works."
    ],
    adv_fight_guard: [
      "Last round, and you are ahead. Guard: its blow takes the lower of two dice, and you keep your lead.",
      "You have hurt it more than it hurt you, and this is the last round. Guard and let the count stand.",
      "Ahead with one round to go. Guard: a blow of yours adds little now, a blow of its own could turn it."
    ],
    adv_sure: [
      "{Ability} is a sure thing here. It needs no roll at all.",
      "Look at your abilities: {ability} settles this without a die.",
      "No dice needed: use {ability}."
    ],
    adv_heal: [
      "You have {hp} of {hpmax} Health Points, and {ability} can give some back.",
      "Before anything else, think of {ability}: you stand at {hp} of {hpmax} Health Points.",
      "You are badly hurt ({hp} of {hpmax}). {Ability} would help."
    ],
    adv_spell: [
      "{Ability} hits harder than your blow: about {dmg} against {blow} a round, with {pct} to land.",
      "Use {ability}: {pct} to land, and about {dmg} a round counting the misses. Your blow gives about {blow}.",
      "The numbers favour {ability} over a blow: about {dmg} a round against {blow}. It lands {pct}."
    ],
    adv_luck: [
      "A Fortune Die has {pct} to turn this into a win.",
      "Spend a die and the chance is {pct}. Let it stand and it is lost for sure.",
      "The other side keeps its die, so the count is simple: {pct} with a Fortune Die."
    ],
    adv_rest_night: [
      "Sleep. You have {hp} of {hpmax} Health Points, and the night gives back half of the full number for one tick.",
      "Take the night: {hp} of {hpmax} Health Points is too few to walk on with. It costs one tick.",
      "The night is worth its tick: you hold {hp} of {hpmax} Health Points."
    ],
    adv_rest_breather: [
      "Take the ten minutes. They cost no tick, and you have {hp} of {hpmax} Health Points.",
      "A breather is free, and you are hurt: {hp} of {hpmax} Health Points.",
      "Sit down for ten minutes: some Health Points back, and no tick."
    ],
    adv_rest_go: [
      "Go on. You need nothing that a night would give you, and a night costs a tick.",
      "Nothing to mend. Walk on, and leave the clock alone.",
      "You are fit enough. Go on at once."
    ],
    // ---- the full fight: a rule, the first time it shows
    first_full_fight: [
      "A full fight goes turn by turn. You have three actions a turn, each told at once. You may also talk, frighten it, hide or flee: most beasts are easier to scare than to kill.",
      "Three actions a turn, one choice at a time. A blow is only one of them. Words, a threat or a step back can end this too.",
      "Turn by turn now: three actions for you, three for it. Nobody has to die here. Nerve breaks sooner than bones."
    ],
    first_full_turn: ["The three marks at the top are your actions. End your turn whenever you like: up to two actions you did not use are held for later.", "Three marks, three actions. What you do not use is held: a reaction, or +5 on your next roll."],
    first_full_kind_Charger: ["A Charger runs in, strikes once and runs past. When its charge misses, its nerve is tested. Something hard behind you helps."],
    first_full_kind_Prowler: ["A Prowler creeps in and strikes unseen. It only Evades, and that tires: a second and a third blow in one turn find it slower."],
    first_full_kind_Juggernaut: ["A Juggernaut Absorbs, and that never tires. Its nerve is tested at half its Health Points, and at the first blow to a leg."],
    first_full_kind_Herbivore: ["A Herbivore wants to run. It stays for its young. Leave it a way out, or keep away without striking, and it goes."],
    first_full_kind_Ambusher: ["An Ambusher waits for you to come close, bites, and tries to hold you. If its first strike misses, its nerve is tested."],
    first_full_kind_Scavenger: ["A Scavenger bites once and jumps back. It Evades, always with a way out. It would rather leave than bleed."],
    first_full_repeat: ["The second attack of a turn rolls at 5 less, the third at 5 less and with the lower of two dice. Three attacks a turn at most.", "The same action again in a turn: 5 less, then 5 less and the worse of two dice. Another kind of action is fresh."],
    first_full_guard: ["Guard: the next attack against you rolls two dice and keeps the lower. It lasts until your next turn."],
    first_full_hold: ["What you hold is a reaction before your next turn ends, or +5 on your next roll. Two held actions also give two dice, the higher kept."],
    first_full_winded: ["From round 6 everyone is Winded: 5 less on every roll of your own turn. Your answers are not touched. Catch your breath takes a whole turn."],
    first_full_open: ["A win by {open} leaves the loser open: the next blow of the winner rolls two dice and keeps the higher. It works both ways."],
    first_full_crit: ["A natural 20 that would have won anyway is a critical hit: the dice of the weapon are rolled twice. Most weapons also leave Bleeding."],
    first_kinds: ["Each kind of blow bites one thing. Slash: skin and cloth. Chop: hide and mail. Crush: shell and plate. Pierce: an opening."],
    first_opening: ["An opening is whoever lies down, is held, stands open, is surprised, or came at you since your last turn."],
    first_momentum: ["Each hit in a row moves the die of a flowing weapon one step up, three at most. A miss stops it."],
    first_level_die: ["From level 10 the dice of every weapon are rolled once more, for you and for them. What is added stays the same."],
    first_tech: ["A technique of your weapon stands under Use an ability. Some of them go with every blow, without a button."],
    full_adv_tech: ["{Ability} fits here: {pct}.", "This is a moment for {ability}: {pct}."],
    first_full_nerve: ["Its nerve is tested for free at first blood, at half its Health Points, and when things go wrong for its kind. Charisma against its Nerve. Lost by {open}, it runs."],
    first_full_two: ["Two beasts: each has its own turn, and your Evade and your Deflect tire faster. Turn to the other one for no action."],
    first_full_hidden: ["A hidden beast cannot be struck. Look for it: Awareness, two dice, the higher kept. From hiding its blow is hard to stop."],
    first_full_talk: ["Talking costs one action: your Charisma against its Nerve. One win makes it unsure, two wins or a win by {open} end the fight in peace."],
    first_full_scare: ["A threat costs one action: Charisma against its Nerve. Won, it is Frightened; frightened twice, or beaten by {open}, it runs."],
    first_full_grapple: ["A beast that you hold cannot Evade and cannot move. It must spend an action on every try to break free."],
    first_full_hide: ["Hidden, you cannot be struck, and your next blow rolls two dice. The beast must spend an action to look for you."],
    first_full_own: ["Your own move costs one action, two if it is big. The score you pick decides, and the same score again in this turn rolls at 5 less."],
    first_full_rage: ["A rage adds damage for the Health Points you miss. It feeds on blood: too many rounds without a wound, and it leaves you Spent."],
    first_cond_Bleeding: ["Bleeding: 1d4 for each level, at the start of every turn. Bind the wound for two actions, or heal; either ends it."],
    first_cond_Held: ["Held: no Move and no Evade until the hold is broken. Breaking free is one action, Strength or Agility against its Strength."],
    first_cond_Stunned: ["Stunned: two of the next three actions are lost, nothing can be held, and attacks roll two dice, the higher kept."],
    first_cond_Dazed: ["Dazed: two actions instead of three, for one turn, and nothing can be held."],
    first_cond_Frightened: ["Frightened: it rolls the lower of two dice on everything and cannot come closer. At the end of its turn it may find its courage again."],
    first_cond_Weakened: ["Weakened: 5 less on every roll of the body."],
    first_cond_Crippled: ["A broken leg: down on the ground, and hardly able to move."],
    first_cond_Dismembered: ["A limb is gone: it falls, it bleeds, and it cannot follow you."],
    first_cond_Burning: ["Burning: 1d6 for each Spell Level at the start of its turn. Then it spends an action to put the fire out."],
    first_cond_Freezing: ["Freezing: it loses Health Points at the start of each of its turns."],
    first_cond_Bound: ["Bound: no Move, no Evade, and its blows roll the lower of two dice. It takes two actions to get loose."],
    first_cond_Choking: ["Choking: it loses Health Points each turn, and after as many turns as its Stamina it goes limp. Breaking a choke takes two won rolls."],
    first_cond_Paralysed: ["Paralysed: no action, and no answer but Absorb."],
    // ---- one plain advice a turn in a full fight
    full_adv_attack: ["Attack. It lands {pct}.", "Strike now: {pct} to land.", "A clean blow first: {pct}."],
    full_adv_again: ["Attack again. Even now it lands {pct}.", "Once more: {pct} to land.", "Keep at it, {pct} is still good."],
    full_adv_guard: ["Guard now. Another blow would hardly land.", "Raise your guard: its next blow takes the lower of two dice.", "Enough blows. Guard with what is left."],
    full_adv_end: ["End your turn. What is left is held for a reaction.", "Nothing more to gain now. End your turn and hold the rest."],
    full_adv_close: ["Close in: the {beast} is out of your reach.", "You are too far to strike. Close in first.", "Go to it. From here you reach nothing."],
    full_adv_talk: ["Talk to it: {pct}. That may be shorter than killing it.", "Try words: {pct} to reach it, and nobody bleeds.", "Your voice is the better weapon here: {pct}."],
    full_adv_scare: ["Frighten it: {pct}. A beast is easy to scare.", "A threat has {pct}, and fear ends fights.", "Shout. {pct} to break its nerve."],
    full_adv_wait: ["It is listening. Strike now, and you lose what you won. Wait for its turn.", "Do not strike a beast that hesitates. Let it think.", "One word has reached it. Hold still until its turn is over."],
    full_adv_letgo: ["It is afraid, and it wants to go. Let it.", "Give it room now: a frightened beast runs by itself.", "Do not corner it. Let it run."],
    full_adv_flee: ["Flee. It can take {maxdmg}, and you have {hp} Health Points.", "Get out while you can: {hp} Health Points against a blow of up to {maxdmg}.", "This one goes against you. A tick is cheaper than your life."],
    full_adv_bind: ["Bind the wound first. You lose more each turn than you win.", "Two actions, and the bleeding stops. Do it now."],
    full_adv_heal: ["Use {ability}: you have {hp} of {hpmax} Health Points.", "Heal now. {Ability} gives some of it back."],
    full_adv_stand: ["Stand up. On the ground every blow finds you.", "Get up first: one action."],
    full_adv_free: ["Break free: {pct}. Held, you cannot Evade.", "Get out of its hold first, {pct}."],
    full_adv_sense: ["Look for it: {pct}. You cannot strike what you do not see.", "Find it first: {pct}."],
    full_adv_ploy: ["There is a way without blows: {ploy}.", "Try what works on this kind: {ploy}."],
    full_adv_spell: ["{Ability} does the most here: {pct}.", "Use {ability}: {pct}, and it hits harder than your blow."],
    full_adv_spell1: ["{Ability} with one hand: {pct}, for one action.", "One hand is enough here: {ability}, {pct}."],
    full_adv_power: ["{Ability} costs you no action. Use it first.", "Start with {ability}: it takes no action."],
    full_adv_answer: ["{answer} stands best: {pct}.", "Take {answer}: {pct} to stand.", "Your best answer is {answer}, {pct}."],
    full_adv_react: ["Strike: it lands {pct}, for one action of your next turn.", "Take the opening: {pct}."],
    full_adv_react_no: ["Let it be. You will need your next turn whole.", "Not now: keep the action for yourself."],
    // ---- a fight that stands alone, and people as foes: a rule, the first time it shows. {who}, {he}, {him}, {his} are the person you face
    first_folk_full_fight: [
      "A fight with a person goes turn by turn, three actions each. People can also give up: call on them, offer something, or knock the weapon out of the hand.",
      "Three actions a turn. This one can speak, yield and be spared. Nobody has to die here."
    ],
    first_folk_style_line: ["{Who} holds the line: two blows a turn, and the last action on guard. {He} does not run after you."],
    first_folk_style_back: ["{Who} goes for your back: out of sight first, then one blow that you do not see coming. Awareness helps."],
    first_folk_style_hard: ["{Who} hits hard once and steps away. A Guard before that blow is worth more than two blows of your own."],
    first_folk_style_far: ["{Who} hangs back and shoots or throws. Only a shield turns that aside. Close in, or get behind cover."],
    first_folk_order: ["{Who} obeys an order. Three things loosen it: your face and name up close, a leader who is not here, and one comrade who refuses."],
    first_folk_yield: ["Calling on a person to yield is one action: Charisma against {his} nerve. Afraid, disarmed or half beaten, {he} gives up; otherwise {he} is only frightened."],
    first_folk_talk: ["A word to somebody who fights you rolls at 5 less and with the lower of two dice. Lost, that door is closed until something changes."],
    first_folk_pay: ["Money moves most people one step. What it costs is settled when the fight is over."],
    first_folk_disarm: ["You strike at the arm, at 5 less. If it lands, it does no harm and the weapon falls; {he} needs an action to pick it up."],
    first_folk_flat: ["With the flat, your last blow leaves a person alive. It changes no number."],
    first_folk_deal: ["This one thinks for {himself}, and bargains when the nerve goes. Take it, and the fight is over. What was promised comes after."],
    first_folk_full_nerve: ["A person's nerve is tested for free at first blood and at half the Health Points. Lost by {open}, {he} yields or runs."],
    first_folk_full_guard: ["Guard: the next attack against you rolls two dice and keeps the lower. It lasts until your next turn."],
    first_folk_full_two: ["Two at once: each has a turn, and your Evade and your Deflect tire faster. Turn to the other one for no action."],
    first_folk_full_hidden: ["You cannot strike somebody you do not see. Look: Awareness, two dice, the higher kept. A blow from hiding is hard to stop."],
    first_folk_full_hide: ["Hidden, you cannot be struck, and your next blow rolls two dice. They must spend an action to look for you."],
    first_folk_full_grapple: ["Whoever you hold cannot Evade and cannot move. Every try to break free costs an action."],
    first_folk_cond_Frightened: ["Frightened: the lower of two dice on everything, and no step closer. At the end of the turn courage may come back."],
    first_folk_cond_Bleeding: ["Bleeding: 1d4 for each level, at the start of every turn. Binding the wound takes two actions; healing ends it too."],
    first_folk_cond_Burning: ["Burning: 1d6 for each Spell Level at the start of the turn. Then an action goes into putting the fire out."],
    first_folk_cond_Freezing: ["Freezing: Health Points are lost at the start of each turn."],
    first_folk_cond_Bound: ["Bound: no Move, no Evade, and blows that roll the lower of two dice. It takes two actions to get loose."],
    first_folk_cond_Choking: ["Choking: Health Points lost each turn, and after a few turns no strength at all. Breaking a choke takes two won rolls."],
    first_folk_cond_Weakened: ["Weakened: 5 less on every roll of the body."],
    first_folk_cond_Dismembered: ["A limb is gone. Nobody goes on fighting well after that."],
    first_folk_cond_Crippled: ["A broken limb: down on the ground, and hardly able to move."],
    // ---- the advice against a person, where a beast would need other words
    folk_adv_talk: ["Offer a word: {pct}. It costs one action and no blood.", "Talk: {pct}. People stop for less than you think."],
    folk_adv_pay: ["Offer money: {pct}. That is cheaper than a wound.", "Try the purse: {pct}."],
    folk_adv_yield: ["Call on {him} to yield: {pct}.", "Ask {him} to give up now: {pct}. {He} is ready to hear it."],
    folk_adv_yield1: ["Call on {him} to yield: {pct}. Fear comes first, and the next call may end it.", "Tell {him} to stop: {pct}. Won once {he} is afraid, won twice {he} gives up."],
    folk_adv_name: ["{He} obeys an order. Let {him} see your face and hear your name.", "Say your name, close by. An order is easier to obey against a stranger."],
    folk_adv_close: ["Close in: {who} is out of your reach.", "You are too far to strike. Close in first."],
    folk_adv_letgo: ["{He} is afraid and wants to go. Let {him}.", "Give {him} room now, and {he} runs."],
    folk_adv_wait: ["{He} is thinking about it. Hold still.", "Do not strike now."],
    folk_adv_guard: ["Guard now. Another blow would hardly land.", "Raise your guard: the next blow takes the lower of two dice."],
    folk_adv_free: ["Break free: {pct}. Held, you cannot Evade."],
    folk_adv_sense: ["Look for {him}: {pct}. You cannot strike what you do not see."],
    folk_adv_flee: ["Flee. {Who} can take {maxdmg}, and you have {hp} Health Points.", "This one goes against you. Leave, or give up: people take prisoners."],
    folk_adv_disarm: ["Strike at the weapon: {pct}. Empty hands hit half as hard."],
    folk_adv_deal: ["Take the bargain. The fight is won, and you may hear something.", "A bargain ends it at once. Refuse only if you want more than that."],
    adv_fight_attack: [
      "Attack. Your blow lands {hit}; its blow lands {foe}.",
      "Keep hitting: {hit} for your blow, {foe} for its own.",
      "Nothing says stop yet. Attack: your blow {hit}, its blow {foe}."
    ]
  };
  if (typeof module !== 'undefined') module.exports = G; else root.PLAYGUIDE3MC = G;
})(typeof window !== 'undefined' ? window : globalThis);
