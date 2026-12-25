/* 3MC - coop by link: the words that name a player. Everything about the land, the places and the endings comes from play_text.js.
   In the tale "you" is always the whole party; one player is always named. Words in {braces} are filled in by coop.js.
   Three or more lines of each kind, so that nothing is told twice in a row. */
(function (root) {
  const T = {
    FORMAT: 1,
    // ---- where the party starts (0 to 5, in the order of the start table)
    start: [
      ["You have a roof, a meal and a table to yourselves.", "You sit in a warm room, with food in front of you."],
      ["You stand at a landmark that everyone here knows.", "You sit by a fire, at a place people remember."],
      ["You are prisoners, waiting to hear your sentence.", "You sit in the same cell, and nobody has told you why."],
      ["You are passengers, bound for a new start.", "You travel with a crowd toward a place you have never seen."],
      ["You are newcomers in a house of learning.", "You are new here, in a hall where others come to be taught."],
      ["You are wanderers, with the road for a home.", "You travel together and sleep where the day ends."]
    ],
    start_other: ["You arrive as strangers."],
    together: ["You are in this together: {names}.", "This is the tale of {names}.", "The road belongs to {names} today."],
    plays: "{name} plays {who}, level {level}, with {hp} Health Points.",
    plain: "{name} is level {level}, with {hp} Health Points.",
    // ---- the ways of play_text.js as acts of one player: first as told when it works, then as told after "tries to"
    act: {
      Recovery: {
        force: [["fights the {beast} for what you came for", "fight the {beast} for what you came for"], ["drives off the {beast} and seizes what you came for", "drive off the {beast} and seize what you came for"]],
        wits: [["slips past the {beast} and takes what you came for", "slip past the {beast} and take what you came for"], ["waits until the {beast} turns away, then grabs what you came for", "wait for the {beast} to turn away, then grab what you came for"]],
        words: [["talks the locals into fetching what you came for", "talk the locals into fetching what you came for"], ["faces the {beast} down and walks out with what you came for", "face the {beast} down and walk out with what you came for"]]
      },
      Protection: {
        force: [["stands and fights the {beast} to hold this ground", "stand and fight the {beast} to hold this ground"], ["meets the {beast} head on, before it reaches what you guard", "meet the {beast} head on, before it reaches what you guard"]],
        wits: [["lays false tracks and leads the {beast} away", "lay false tracks to lead the {beast} away"], ["blocks the approach, and the {beast} cannot get through", "block the approach so that the {beast} cannot get through"]],
        words: [["rallies the locals to stand guard with you", "rally the locals to stand guard with you"], ["shouts the {beast} back from what you guard", "shout the {beast} back from what you guard"]]
      },
      Investigation: {
        force: [["fights the {beast} to clear the ground for a search", "fight the {beast} to clear the ground for a search"], ["beats the {beast} back, and you search in peace", "beat the {beast} back so that you can search"]],
        wits: [["searches the ground quietly while the {beast} is busy", "search the ground quietly while the {beast} is busy"], ["studies the tracks from cover until they make sense", "study the tracks from cover until they make sense"]],
        words: [["asks the locals what they saw here", "ask the locals what they saw here"], ["gets the people nearby to tell what happened", "get the people nearby to tell what happened"]]
      },
      Elimination: {
        force: [["fights the {beast} to the end", "fight the {beast} to the end"], ["attacks the {beast} and finishes it", "attack the {beast} and finish it"]],
        wits: [["sets a trap, and the ground finishes the {beast}", "set a trap and let the ground finish the {beast}"], ["lures the {beast} to where the ground finishes it", "lure the {beast} to where the ground will finish it"]],
        words: [["faces the {beast} down until it leaves for good", "face the {beast} down until it leaves for good"], ["rouses the locals to drive the {beast} out", "rouse the locals to drive the {beast} out"]]
      },
      Escape: {
        force: [["fights a way out past the {beast}", "fight a way out past the {beast}"], ["breaks through the {beast} to the way out", "break through the {beast} to the way out"]],
        wits: [["finds the way out that the {beast} does not watch", "find the way out that the {beast} does not watch"], ["leads you out while the {beast} looks elsewhere", "lead you out while the {beast} looks elsewhere"]],
        words: [["calls to the people outside for a way out", "call to the people outside for a way out"], ["bluffs the {beast} and leads you out, slowly and proudly", "bluff the {beast} and lead you out, slowly and proudly"]]
      },
      Negotiation: {
        force: [["beats the {beast} first, so that your word carries weight", "beat the {beast} first, so that your word carries weight"], ["shows the {beast} your strength before the talk begins", "show the {beast} your strength before the talk begins"]],
        wits: [["learns what the other side wants before anyone speaks", "learn what the other side wants before anyone speaks"], ["finds the weak point in what the other side demands", "find the weak point in what the other side demands"]],
        words: [["makes your offer plainly and holds to it", "make your offer plainly and hold to it"], ["talks until both sides can say yes", "talk until both sides can say yes"]]
      }
    },
    act_other: { force: [["fights the {beast}", "fight the {beast}"]], wits: [["finds a clever way around the {beast}", "find a clever way around the {beast}"]], words: [["talks a way through", "talk a way through"]] },
    // ---- the lines that say what a player chose
    you: { ways: "{name}, {way}: {act}.", own: "{name} makes a move of their own, with {score}: {own}", look: "{name} looks around first.", attack: "{name} strikes at the {beast}.", guard: "{name} guards.", flee: "{name} runs from the fight.",
      seen: "{name} steps into sight, with {score}.", unseen: "{name} slips in unseen." },
    // ---- after a roll
    tries: "{name} tries to {act}.",
    fail: {
      force: ["The ground does not give.", "{name} is thrown back.", "It holds against {name}.", "It brings nothing but bruises."],
      wits: ["{name} is noticed too soon.", "A noise gives {name} away.", "{name} misjudges the ground and must pull back.", "It does not go as planned."],
      words: ["The words of {name} change nothing.", "The voice of {name} does not carry.", "It makes no difference.", "Nobody listens to {name} today."]
    },
    own: {
      win: ["It works. The {beast} sees it too late.", "{zone} gives way to {name}, and the {beast} does not stop it.", "The {beast} did not expect that of {name}. It works.", "It is a wild idea, and it holds {at}."],
      clean: ["It could not go better. Even the {beast} lets you all pass.", "{name} does it so well that {zone} hardly stirs.", "Not a thing goes wrong {at}. The {beast} has no answer to {name}."],
      loss: ["It does not work. The {beast} is still there, and so is your task.", "{zone} does not play along, and {name} pulls back.", "The {beast} is in the way before {name} is done.", "It was worth a try. It fails {at}."]
    },
    scout: {
      edge: ["{name} knows the ground now. The next roll of {name} here is the higher of two dice.", "That helps. On the next roll here, {name} keeps the higher of two dice.", "Now {name} has the measure of it: two dice next time, and the higher counts."],
      loss: ["{name} looks too long, and something looks back.", "{name} learns nothing {at}, and is seen.", "All that {name} finds is the {beast}, looking back.", "A stone slips under the foot of {name}. {zone} hears it."]
    },
    left: ["{name} has no try left here.", "{name} has one try left here.", "{name} has two tries left here."],
    lost: ["You have used every chance here. You leave {zone} with the task undone.", "It cannot be done today. You go on without it.", "Every try has failed. You must leave {zone} as it is.", "You give this one up, all of you, and take the road again."],
    // ---- what the last encounter left, told at the start of the next
    thread: {
      force: ["{prev} is behind you: {name} won there by force, against the {pbeast}.", "In {prev} the {pbeast} was beaten, and {name} led the fight.", "You left {prev} after a hard fight, won by {name}."],
      wits: ["{prev} is behind you: {name} won there by wits.", "In {prev} it was {name} who saw the way, by wits alone.", "You left {prev} without a fight, thanks to the wits of {name}."],
      words: ["{prev} is behind you: {name} won there by words.", "In {prev} it was {name} who found the right words.", "You left {prev} with an agreement, thanks to the words of {name}."],
      own: ["{prev} is behind you, won by a move of {name}: {own}", "You left {prev} as winners, by a move of {name}: {own}", "In {prev} one move of {name} did it: {own}"],
      own_plain: ["{prev} is behind you, won by a move of {name}.", "In {prev} one move of {name} did it."],
      lost: ["In {prev} you failed, and the task there stays undone.", "{prev} is behind you, and you failed there.", "You left {prev} with nothing: you failed there."],
      badly: ["{name} is badly hurt.", "{name} has lost more than half of all Health Points.", "The wounds of {name} are deep."],
      down: ["{name} is still down and must be carried.", "{name} cannot stand yet and only watches."]
    },
    // ---- a fight of the whole party against one beast
    fight: {
      start: ["{name} goes for the {beast}, and the fight is on for all of you.", "{name} attacks. The {beast} turns to face you all.", "There is no more hiding: {name} runs at the {beast}, and you follow."],
      hit: ["The blow of {name} lands. The {beast} loses {dmg} Health Points.", "{name} hits the {beast} for {dmg}.", "{name} strikes true: {dmg} to the {beast}."],
      miss: ["The blow of {name} misses the {beast}.", "The {beast} turns the blow of {name} aside.", "{name} strikes, and the {beast} is not there."],
      guard: ["{name} holds a steady guard and watches the {beast}.", "{name} does not strike, but waits behind a raised guard.", "{name} stands firm and waits for the blow."],
      flee: ["{name} runs from the {beast} and is out of this fight.", "{name} breaks off and gets clear of the {beast}.", "{name} turns and runs. The {beast} does not follow far."],
      aim_last: ["The {beast} goes for {name}, who hit it last.", "The {beast} has not forgotten the blow of {name}.", "Now the {beast} turns on {name}, who hurt it."],
      aim_any: ["Nobody has hurt the {beast} yet. It picks {name}.", "The {beast} looks from one to the next, and goes for {name}.", "The {beast} chooses, and it chooses {name}."],
      foe_hit: ["Its blow lands: {name} loses {dmg} Health Points.", "{name} is hit for {dmg}.", "It strikes {name} for {dmg}."],
      foe_miss: ["It strikes at {name} and misses.", "{name} avoids the blow.", "It attacks, and {name} is not there."],
      down: ["{name} has no Health Points left, and falls.", "The last blow was too much: {name} goes down.", "{name} falls, and can only watch now."],
      last: ["{name} lands the last blow.", "It is {name} who ends it.", "One more blow from {name}, and it is over."],
      own_win: ["It works. The {beast} does not strike this round.", "The {beast} did not see that coming from {name}. It will not strike this round.", "It works, and the {beast} hesitates. No blow falls this round."],
      own_clean: ["It works better than {name} hoped. The {beast} is lost for a moment.", "The {beast} has no idea what to do about that. It will not strike this round.", "For a moment the fight belongs to {name}. No blow falls this round."],
      own_loss: ["The {beast} is not fooled by {name}.", "It does not work, and the {beast} comes on.", "The {beast} shrugs it off."],
      own_open: ["The next blow of {name} takes the higher of two dice.", "That is an opening: {name} rolls two dice for the next blow, and the higher counts."],
      over: ["Nobody is left in the fight. The {beast} holds its ground.", "The fight is over, and the {beast} is still there."],
      up: ["{name} stands up again, with 1 Health Point.", "You help {name} to stand: 1 Health Point, but standing."],
      round: "Round {round} of {rounds}. Everyone in the fight has one move, then the {beast} strikes one of you."
    },
    all_down: ["Nobody is left standing.", "The last of you is down.", "There is no one left to stand up."],
    // ---- how a place takes each player on sight, against its one roll
    door: {
      ask: ["One by one, you are seen. Each of you can use Charisma or Conviction, or slip in unseen.", "Each of you is judged alone, against one roll of the place."],
      home: ["These are the people of {name}: two dice, and the higher is kept.", "{name} is at home here: two dice, and the higher is kept."],
      strange: ["Nobody here has ever seen anyone like {name}. They will love or they will fear.", "They have no word here for what {name} is. There will be no middle ground."],
      helm: ["{name} takes off the closed helm: they want to see a face.", "The closed helm of {name} comes off at the door."],
      wait: ["{zone} has not made up its mind yet.", "All eyes are on {name}. Nobody says a word yet.", "The locals look at {name}, and wait for the rest of you."],
      slip: ["{name} goes around the back, and no head turns.", "{name} keeps to the shadows, and nobody in {zone} looks up.", "{name} comes in behind a loaded cart."],
      roll: ["Now {zone} makes up its mind: one roll for all who were seen."],
      admired: ["{zone} is glad of {name} at first sight.", "Heads turn {at}, and every face smiles at {name}.", "A door opens before {name} can knock."],
      welcome: ["The locals greet {name} as they would a neighbour.", "{zone} takes {name} as a friend. Someone nods.", "Someone makes room for {name} by the fire."],
      stranger: ["{zone} does not know what to make of {name}.", "The talk stops when {name} comes.", "They watch the hands of {name}, and nobody turns their back."],
      affront: ["{zone} takes {name} as an insult, before a word is said.", "Something about {name} makes them angry. A stone flies.", "The locals spit when they see {name}."],
      nerve: ["They fear {name}, and the {beast} comes to look. Now it is nerve against nerve.", "Hands reach for stones. The {beast} walks up to {name}. Who looks away first?"],
      cowed: ["The {beast} meets the eyes of {name}, drops its head and kneels.", "The {beast} looks at {name}, thinks better of it, and runs. It will be back."],
      best_admired: ["That is good for all of you: a helper comes along. The next roll here takes the higher of two dice.", "A local will show you the way. The next roll here takes the higher of two dice."],
      best_welcome: ["That is good for all of you: people here will talk to you.", "One friend is enough, and now you all have one."],
      best_none: ["Nobody here will help you, and nobody will stop you.", "You are on your own here."],
      unseen: ["Nobody in {zone} saw any of you come in.", "You are all inside, and {zone} does not know it."]
    },
    // ---- the ending: what each player did best
    best: {
      own: ["{name} will be remembered for {zone}, and for one move: {own}", "In {zone} it was {name} who did it: {own}"],
      own_plain: ["{name} will be remembered for {zone}, won by a move nobody else thought of.", "In {zone} it was {name} who had the idea that worked."],
      force: ["{name} will be remembered for {zone}, won by force.", "In {zone} it was {name} who beat the {beast}."],
      wits: ["{name} will be remembered for {zone}, won by wits.", "In {zone} it was {name} who saw the way through."],
      words: ["{name} will be remembered for {zone}, won by words.", "In {zone} it was {name} who found the right words."],
      dealt: ["{name} struck the {beast} of {zone} for {dmg} Health Points.", "Nobody will forget how {name} hurt the {beast} of {zone}."],
      admired: ["{name} made {zone} smile at first sight.", "They still talk in {zone} of the day {name} walked in."],
      cowed: ["The {beast} of {zone} knelt or ran at one look from {name}.", "One look from {name} was enough for the {beast} of {zone}."],
      look: ["{name} saw what the others missed in {zone}.", "It was {name} who learned the ground of {zone}."],
      held: ["{name} stood in front of the {beast} of {zone} and took its blow.", "In {zone} the {beast} went for {name}, and you others were safe."],
      tried: ["{name} tried again and again, and never gave up.", "{name} was there every time it was hard."],
      none: ["{name} stood by the others to the end.", "{name} saw it all, and will tell it well."]
    },
    opened: "{name} opened this turn {n} times before playing it."
  };
  if (typeof module !== 'undefined') module.exports = T; else root.COOPTEXT3MC = T;
})(typeof window !== 'undefined' ? window : globalThis);
