/* 3MC - play solo: the words of the first game master, second telling.
   The game master first builds a SCENE from the campaign of the seed (the place, who is there, what you want and why,
   what stands in the way, what the last encounter left), then tells it in that order, in plain sentences.
   The tables of the World Master are never recited: each value becomes something seen or felt.
   One saying at most for an encounter, set apart, about that scene. Names, places and history come from the campaign only.
   Lists numbered from 0 follow the order of the tables in the campaign data. Words in {braces} are filled from the scene. */
(function (root) {
  const T = {
    FORMAT: 2,
    // ---- the land, in the opening: what the eye meets (by the look of the campaign)
    look: {
      Cartoonish: ["The colours here are loud, and the shapes are round and big.", "Everything looks drawn by a cheerful hand: thick lines, bright paint, crooked roofs.", "Roofs sit crooked like hats here, and every door is a different colour."],
      Legendary: ["Everything here is built too large, as if giants had left it.", "The land is old and grand: high stones, long shadows, wide roads.", "The hills stand like walls here, and every road looks made for an army."],
      Neutral: ["The land is plain: fields, walls and a road, nothing to stare at.", "Nothing stands out here: low hills, grey walls, one road.", "It is ordinary country, the kind people cross and forget."]
    },
    // ---- what is built (by the architecture): a sentence for the land, and a few words for a place
    arch: {
      European: { land: ["The houses have steep roofs, thick walls and narrow lanes between them.", "Stone houses crowd together under steep roofs."], things: "steep-roofed houses" },
      Eastern: { land: ["The houses have curved roofs, wide eaves and sliding screens.", "Curved roofs rise in tiers above walled gardens."], things: "curved roofs" },
      Western: { land: ["The buildings have flat fronts, wide porches and rails for tying mounts.", "One wide street runs between wooden fronts and covered walks."], things: "flat-fronted buildings" },
      Alien: { land: ["The buildings curve where no builder you know would curve them.", "The walls here grow in shapes that no hand you know would draw."], things: "strange curved walls" },
      Fantasy: { land: ["Thin towers and high arches stand where they should fall.", "Bridges run from roof to roof, and the towers are too thin to stand."], things: "thin towers" },
      "Sci-Fi": { land: ["The buildings are smooth panels, hard lights and doors that slide.", "Everything is metal and glass, lit from inside."], things: "metal blocks" }
    },
    arch_other: { land: ["The buildings are like none you have seen."], things: "buildings" },
    // ---- the weather: a sentence for the land, a short one for a place
    weather: {
      Temperate: { land: ["The air is mild, and the sky is calm.", "It is neither hot nor cold, and the wind is light."], here: ["The day is mild.", "A soft light lies on it.", "The air is still."] },
      Stormy: { land: ["The sky is black with rain, and thunder walks the hills.", "Rain comes in sheets, and lightning shows the road."], here: ["Rain beats down on it.", "Thunder rolls overhead.", "Water runs off every edge."] },
      Tropical: { land: ["The air is hot and wet; your shirt sticks to your back.", "Heat sits on the land, and even the rain is warm."], here: ["Heat hangs over it.", "The air is thick and wet.", "Insects whine in the heat."] },
      Windy: { land: ["The wind never stops; it pulls at coats and carries words away.", "A hard wind blows all day, always from the same side."], here: ["The wind tears across it.", "Dust blows over it.", "The wind howls through it."] },
      Desolate: { land: ["Nothing grows; dust blows where fields should be.", "The land is dry and empty, without a bird in the sky."], here: ["Nothing grows near it.", "It is dry and dead all around.", "Dust lies on everything."] }
    },
    weather_other: { land: ["The sky gives nothing away."], here: ["The light is flat."] },
    // ---- underfoot (by the ground of the campaign)
    soil: {
      "Earth": ["The ground is soft soil that keeps every footprint.", "You walk on packed dirt."],
      "Solid stone": ["The ground is bare rock; every step rings.", "You walk on hard rock that keeps no tracks."],
      "Creaking wood": ["The ground is old planks that creak under every step.", "You walk on planks, and each one groans."],
      "Shifting sand": ["The ground is loose sand that slides under your feet.", "You walk on sand that never lies still."]
    },
    // ---- how people live here (by the alignment of the place)
    order: {
      Chaotic: ["Nobody here follows a rule for long.", "Each person here does as the moment says.", "Plans last a day here, and promises less."],
      Lawful: ["People here live by rules and watch that others do.", "Everything has its rule here: where to walk, when to speak.", "The rules are posted on the walls, and people read them."]
    },
    heart: {
      Selfish: ["Nothing is given for free.", "Each keeps what is theirs close.", "Doors stay shut to strangers."],
      Selfless: ["People share what they have.", "A stranger is fed first and questioned after.", "Help is given without counting."]
    },
    people: ["The people of this land: {people}.", "Those who live here: {people}.", "This is the country of these people: {people}."],
    // ---- what history left (0 to 8, in the order of the history table); {detail} is the detail the campaign gives
    history: [
      ["Long ago the {detail} struck this land. The marks still show.", "People here still count the years from the {detail}. The land has not healed."],
      ["Something was found or built here for the first time. People are still proud of it.", "This is where something was done first. Nobody here lets you forget it."],
      ["Something ran out here long ago: {detail}. People still feel the lack.", "Once there was plenty of one thing here: {detail}. It is gone now."],
      ["Everyone here knows one old tale. Nobody can say if it is true.", "There is a tale every child here can tell. It may even be true."],
      ["A new power has formed here. It is young and well organised.", "Not long ago a new power took shape here. People are still learning its name."],
      ["A warning was given here once. Some believed it, and some did not.", "Long ago someone warned this land. People still argue about who listened."],
      ["People here once rose against their rulers. Nobody has forgotten it.", "There was a rising here against those who ruled. It is still spoken of quietly."],
      ["One great name rose or fell here. People still measure things by it.", "This land saw one name rise high and fall. People still tell it."],
      ["There was a war here, against {detail}. The walls still carry the marks.", "This land fought a war against {detail}. Old soldiers still talk of it."]
    ],
    history_other: ["Something happened here long ago. People still speak of it."],
    // ---- where you start (0 to 5, in the order of the start table)
    start: [
      ["You have a roof, a meal and a seat by the wall.", "You sit in a warm room, with food in front of you."],
      ["You stand at a landmark that everyone here knows.", "You sit by a fire, at a place people remember."],
      ["You are a prisoner, waiting to hear your sentence.", "You sit in a cell, and nobody has told you why."],
      ["You are a passenger, bound for a new start.", "You travel with strangers toward a place you have never seen."],
      ["You are a newcomer in a house of learning.", "You are new here, in a hall where others come to be taught."],
      ["You are a wanderer, with the road for a home.", "You travel alone and sleep where the day ends."]
    ],
    start_other: ["You arrive as a stranger."],
    start_name: ["The place is called {start}; the name means \u201c{startmeaning}\u201d.", "This is {start}; its name means \u201c{startmeaning}\u201d.", "People call this place {start}, which means \u201c{startmeaning}\u201d."],
    // ---- what kind of trouble to expect (0 to 3, in the order of the campaign tones)
    tone: [
      ["Expect questions, lies and people who say less than they know.", "This will be a matter of clues, and of who holds power."],
      ["Expect long roads and places nobody has mapped.", "This will be a matter of distance, weather and finding the way."],
      ["Expect hunger, teeth and long nights.", "This will be a matter of staying alive."],
      ["Expect a bit of everything.", "This will be a long tale with many turns."]
    ],
    // ---- the hook, told as something that happens (0 to 14, in the order of the hook table); "matter" is its name for the rest of the tale
    hook: [
      { matter: "the disaster", event: ["Then the ground shakes and the sky goes dark. A disaster has struck close by.", "Then a roar rolls over the land. Something terrible has happened nearby."] },
      { matter: "the fighting", event: ["Then you hear shouting and steel. Fighting has broken out close by.", "Then armed people fill the road. A fight has begun, and it is spreading."] },
      { matter: "the flight of the survivors", event: ["Then people come running down the road. They are fleeing something behind them.", "Then a crowd stumbles in, hurt and afraid. They have escaped from something."] },
      { matter: "the accusation", event: ["Then someone points at you and names a crime. You are accused.", "Then guards stop you. Someone has accused you of a crime."] },
      { matter: "the ambush", event: ["Then the trap closes. You are attacked from hiding.", "Then blows come from all sides. Someone was waiting for you."] },
      { matter: "the order", event: ["Then an order reaches you, from a power you cannot refuse.", "Then you are summoned. A high power has a task for you."] },
      { matter: "the task of the messenger", event: ["Then a messenger finds you, out of breath, with a task.", "Then a stranger asks for you by name and offers a task."] },
      { matter: "the strange journey", event: ["Then the world turns over. You stand somewhere you did not walk to.", "Then light swallows you. When it fades, you are somewhere else."] },
      { matter: "the theft", event: ["Then a quick hand takes something of yours and is gone, laughing.", "Then you find your pack open. A thief has robbed you and left a joke."] },
      { matter: "the prize of the villain", event: ["Then word comes: the villain has taken the one thing the plan lacked.", "Then you hear it: the villain now holds the last piece."] },
      { matter: "the success of the villain", event: ["Then word comes: the plan of the villain is done, and it worked.", "Then you hear it: the villain has won what the villain wanted."] },
      { matter: "the new power of the villain", event: ["Then word comes: the villain now has soldiers and friends in high places.", "Then you hear it: the villain has gained power, and people obey."] },
      { matter: "the crimes", event: ["Then you learn of crimes, each worse than the last.", "Then news comes of one crime after another, each bolder."] },
      { matter: "the crimes", event: ["Then you learn of crimes, each exactly like the last.", "Then news comes of the same crime, done again and again."] },
      { matter: "the crime", event: ["Then you come on the scene of a crime. Only one small clue was left.", "Then you find where a crime was done. Almost nothing was left behind."] }
    ],
    hook_other: { matter: "the trouble", event: ["Then trouble finds you."] },
    hook_close: ["From this moment, {matter} is your business.", "You decide to see {matter} through.", "You will follow {matter} to its end."],
    // ---- the catalyst, as something that happens in a scene (0 to 9, in the order of the catalyst table)
    catalyst: [
      ["Then you learn it: someone you trusted has sold you out.", "Then the truth comes out: a friend was working against you all along."],
      ["Then help comes from the last side you expected.", "Then an old enemy offers to stand with you."],
      ["Then you see it: the old prophecy never meant what everyone thought.", "Then someone reads the old prophecy again, and it means something else."],
      ["Then the land itself breaks: nature strikes, and every plan is void.", "Then nature strikes without warning, and nothing is where it was."],
      ["Then the air tears open, and for a moment there are two of everything.", "Then a hole opens in the world, and something looks through."],
      ["Then strangers arrive in force. A new side has entered the affair.", "Then banners nobody knows come over the hill. Another side wants a share."],
      ["Then a mask drops: someone here is not who they said.", "Then you learn a true name. Someone has been lying about who they are."],
      ["Then you find out: what you were told was a lie.", "Then the facts you trusted fall apart. Someone fed you lies."],
      ["Then the news runs through the land: a ruler has been killed.", "Then word arrives: someone in power has been murdered."],
      ["Then you read what nobody was meant to read. It cannot be unread.", "Then you learn a thing that was forbidden to know."]
    ],
    catalyst_other: ["Then something happens that changes everything."],
    // ---- a place (0 to 4, in the order of the table of who lives where). Where the table gives a list of examples, ONE is chosen
    // for the zone by a named draw and described: what you see ("is"), and its short names for later ("noun", "at")
    place: [
      { kinds: [{ noun: "the field", at: "on the field", is: ["It is a wide flat field beyond the last {things}, with no cover at all.", "It is open ground, flat to the horizon; the {things} are far behind you.", "It is bare flat land, where anything standing can be seen from far."] }] },
      { kinds: [
        { noun: "the ledge", at: "on the ledge", is: ["It is a long ledge above a drop, wide enough for one.", "It is the rim of a cliff, with a narrow path along its edge."] },
        { noun: "the tall grass", at: "in the tall grass", is: ["It is a stretch of grass taller than you, where nothing can be seen coming.", "It is thick grass, head high, that closes behind you as you walk."] },
        { noun: "the rooftops", at: "on the rooftops", is: ["It is a run of rooftops above the {things}, joined by planks and short jumps.", "It is all roofs: tiles, gutters, and gaps between one roof and the next."] }] },
      { kinds: [
        { noun: "the doorway", at: "at the doorway", is: ["It is a single doorway in a long wall, the only way through.", "It is one heavy door, set in a wall too high to climb."] },
        { noun: "the ford", at: "at the ford", is: ["It is a ford: the one place where the river can be crossed on foot.", "It is a shallow crossing in a fast river, marked by worn stones."] },
        { noun: "the well", at: "at the well", is: ["It is an old well, the only water for a long way.", "It is a stone well in a bare yard, with one worn path leading to it."] },
        { noun: "the stair", at: "on the stair", is: ["It is a narrow stair cut into a cliff, the only way up.", "It is one long stair between two levels, too narrow for two to pass."] }] },
      { kinds: [{ noun: "the pit", at: "in the pit", is: ["It is a deep hollow under the {things}, with a single way in.", "It is a closed pit; the only way in is also the only way out.", "It is a deep hole in the ground, dark, with one narrow entrance."] }] },
      { kinds: [{ noun: "the bone field", at: "on the bone field", is: ["It is a field of old bones, past the last {things}.", "It is ground where many fell and were left where they lay.", "It is an old killing ground, long quiet, with bones in the grass."] }] }
    ],
    place_other: { kinds: [{ noun: "the place", at: "here", is: ["It is a place like no other you have seen."] }] },
    arrive: ["You reach {zone}; the name means \u201c{meaning}\u201d.", "You come to {zone}; its name means \u201c{meaning}\u201d.", "The road ends at {zone}, which means \u201c{meaning}\u201d."],
    // ---- when the road comes back to a place: what is different now (the last result there, the clock by its ticks 0 to full, the beast)
    back: {
      won: ["You are back in {zone}, where you won by {way}. This time you want something else.", "{zone} again. Last time you won here by {way}; today the task is new.", "You return to {zone}, the place of your win by {way}. A new task waits."],
      lost: ["You are back in {zone}, where you failed before. This time you want something else.", "{zone} again. Last time you failed here; today the task is new.", "You return to {zone}, where the last task went undone. A new one waits."],
      clock: [["It is as quiet as when you first came.", "Nothing has stirred since you left."], ["It is a little more restless than before.", "The place is uneasy now."], ["It is awake now, and it watches you.", "The whole place is alert this time."], ["It is close to breaking loose.", "One more mistake and it will turn on you."],
        ["Its danger is still loose: you roll two dice here and keep the lower.", "The place has not calmed: each roll here is still the lower of two dice."]],
      beaten: ["A new {beast} has taken the place of the one you beat.", "Another {beast} holds {noun} now."],
      there: ["The {beast} is still here, and it remembers you.", "The same {beast} holds {noun}."]
    },
    // ---- the feel of a place (by the tone of the zone)
    mood: {
      Cartoonish: ["The colours are too bright here.", "Things stand at odd angles here, as if the place were joking.", "Everything here is a little too big and a little too round."],
      Legendary: ["The place is larger and older than it needs to be.", "It is very quiet here, the way old places are quiet.", "Everything here is tall, old and still."],
      Neutral: ["Nothing about the place is strange.", "It looks like any such place.", "The place is plain and still."]
    },
    // ---- who is here and what it is doing (by the beast that holds the place), with the signs it leaves
    who: {
      Charger: ["A herd grazes here, and one Charger guards it. The fences are broken and the soil is trodden hard.", "Grazing beasts cover the field, with a Charger among them. Something has smashed the fences flat.", "You see a herd, and the Charger that keeps it. The trampled ground shows where the Charger has run.", "The field belongs to a herd and its Charger. Broken rails lie where the Charger went through."],
      Prowler: ["Prowlers hunt here, unseen. The birds have gone quiet, and a guard dog is missing.", "Something moves just out of sight: a Prowler, hunting. No bird sings here.", "A Prowler watches you from cover. A dog used to guard this spot; the dog is gone.", "The Prowlers own this ground. The silence of the birds says they are close."],
      Ambusher: ["An Ambusher waits by {noun}. One clean path leads there, and nobody uses it.", "Something lies hidden near {noun}: an Ambusher. The easy path is swept clean and empty.", "An Ambusher has made {noun} a trap. No footprints mark the best path.", "The way to {noun} looks free. It is not: an Ambusher waits beside the one clean path."],
      Juggernaut: ["A Juggernaut lives at the bottom. The walls are bent outward where it pushed through.", "Something huge sleeps below: a Juggernaut. The walls bulge where it has passed.", "The pit belongs to a Juggernaut. The stone is pushed out of shape along its path.", "A Juggernaut fills the deep end of the pit. Bent walls show how it moves."],
      Scavenger: ["Scavengers pick over the bones. You see them long before anything else.", "A Scavenger lifts its head from the bones and watches you. Others feed behind it.", "The Scavengers are at work among the dead. They do not hide; they have no need.", "Scavengers own this ground. They are the first thing you see, and the last to leave."],
      Herbivore: ["A herd grazes here, calm and watchful.", "Grazing beasts cover the ground, heads down."]
    },
    who_other: ["A {beast} holds this place.", "This ground belongs to a {beast}."],
    // ---- what you want here, and why (by the objective); {matter} is the hook of the campaign, {at} the place
    want: {
      Recovery: ["What you need to deal with {matter} lies {at}. You came to take it.", "Something tied to {matter} is kept {at}. You mean to carry it off.", "A thing you need was left {at}. Without it, {matter} cannot be settled.", "The proof you need about {matter} is {at}. You came to fetch it."],
      Protection: ["Something {at} must not be lost, or {matter} gets worse. You came to guard it.", "To deal with {matter}, this place must hold. You came to keep it safe.", "Someone {at} needs protecting until {matter} is over. That is your task here.", "What stands {at} must still stand tomorrow, because of {matter}. You are here to see to that."],
      Investigation: ["The truth about {matter} is hidden {at}. You came to find it.", "Something {at} can explain {matter}. You came to look for it.", "There are tracks {at} that lead back to {matter}. You came to read them.", "Someone left an answer {at}. You need it to understand {matter}."],
      Elimination: ["A danger born of {matter} sits {at}. You came to end it.", "The {beast} must go, or {matter} will never be settled. You came to see to it.", "Something {at} keeps {matter} alive. You came to destroy it.", "As long as the {beast} holds this ground, {matter} goes on. You came to stop that."],
      Escape: ["Because of {matter}, you are trapped {at}. You must get out.", "{Matter} has closed this place around you. Your only aim is the way out.", "You should not be here, and {matter} is why. You must leave alive.", "The way back is cut. To go on with {matter}, you must first get out of here."],
      Negotiation: ["Someone {at} can help you with {matter}. You came to win them over.", "Without a deal {at}, {matter} ends in blood. You came to make that deal.", "Those who live near here can settle {matter}. You came to ask for their help.", "You need a promise from those {at}. Without it, {matter} cannot end well."]
    },
    want_other: ["You have a task {at}, because of {matter}."],
    // ---- what stands in the way (by the pressure)
    block: {
      "limited time": ["You have little time: the light is already going.", "It must be done before dark, and the sun is low.", "Time is short. By nightfall it will be too late.", "You cannot wait: every hour makes this harder."],
      "environmental hazards": ["The ground itself is dangerous here: one wrong step can hurt you.", "The place is as dangerous as the {beast}: loose footing, bad air, falling stone.", "Every step here must be tested before you trust it.", "The land fights you here: nothing holds, nothing is firm."],
      "moral dilemmas": ["The quick way would hurt someone who has done nothing wrong.", "Every way through costs someone something, and you must choose who pays.", "Doing this fast means doing harm. Doing it right takes longer.", "The easy way here is not the right way, and you know it."],
      "political consequences": ["People of weight will hear how you did this.", "Whatever you do here will be told to those who rule.", "Powerful people are watching this place, and they will judge you.", "A mistake here will follow you: important people keep count."],
      "magical instability": ["The magic here is loose: things flicker and move by themselves.", "Magic leaks from this place, and nothing stays as you left it.", "Something unseen keeps changing the rules here: distance, weight, sound.", "The air crackles. Any spark could set the loose magic off."],
      "resource depletion": ["You are short of everything: food, light and rope.", "Your supplies are nearly gone, and nothing here can be bought.", "You have one torch left and little water.", "Every try uses up some of the little you carry."],
      "innocent bystanders": ["People who have no part in this are standing close by.", "There are bystanders here, and any mistake could hurt them.", "Ordinary folk are caught in the middle of this. They did not ask for it.", "You are not alone here: families watch from nearby, too close for safety."],
      "escalating reinforcements": ["Help is coming for the {beast}; you can hear it on the way.", "More beasts like the {beast} are gathering. The longer you take, the more there are.", "The {beast} does not stand alone for long: others are coming.", "Each moment you wait, more enemies arrive."]
    },
    block_other: ["Something makes this harder than it should be."],
    ways: ["Three ways are open.", "You see three ways to do it.", "There are three ways through."],
    ways_own: ["Or make a move of your own.", "Or do something of your own.", "Or try an idea of your own."],
    // ---- the three ways, as acts in this scene (by objective, then by way). Written as orders: "You ..." and "You try to ..." are made from them
    act: {
      Recovery: {
        force: ["Fight the {beast} and take what you came for", "Drive off the {beast} and seize what you came for"],
        wits: ["Slip past the {beast} and take what you came for", "Wait until the {beast} turns away, then grab what you came for"],
        words: ["Talk the locals into fetching what you came for", "Face the {beast} down and walk out with what you came for"]
      },
      Protection: {
        force: ["Stand and fight the {beast} to hold this ground", "Meet the {beast} head on before it reaches what you guard"],
        wits: ["Lay false tracks to lead the {beast} away", "Block the approach so that the {beast} cannot get through"],
        words: ["Rally the locals to stand guard with you", "Shout the {beast} back from what you guard"]
      },
      Investigation: {
        force: ["Fight the {beast} to clear the ground, then search it", "Beat the {beast} back and search at your ease"],
        wits: ["Search the ground quietly while the {beast} is busy", "Study the tracks from cover until they make sense"],
        words: ["Ask the locals what they saw here", "Get the people nearby to tell you what happened"]
      },
      Elimination: {
        force: ["Fight the {beast} to the end", "Attack the {beast} and finish it"],
        wits: ["Set a trap and let the ground finish the {beast}", "Lure the {beast} to where the ground will finish it"],
        words: ["Face the {beast} down until it leaves for good", "Rouse the locals to drive the {beast} out"]
      },
      Escape: {
        force: ["Fight your way out past the {beast}", "Break through the {beast} to the way out"],
        wits: ["Find the way out that the {beast} does not watch", "Creep out while the {beast} looks elsewhere"],
        words: ["Call to the people outside for a way out", "Bluff the {beast} and walk out as if you owned the place"]
      },
      Negotiation: {
        force: ["Beat the {beast} first, so that your word carries weight", "Show your strength on the {beast} before you talk terms"],
        wits: ["Learn what the other side wants before you speak", "Find the weak point in what the other side demands"],
        words: ["Make your offer plainly and hold to it", "Talk until both sides can say yes"]
      }
    },
    act_other: { force: ["Fight the {beast}"], wits: ["Find a clever way around the {beast}"], words: ["Talk your way through"] },
    // ---- after a roll: what a win gives (by objective), what a clean win adds, how a loss looks (by way)
    done: {
      Recovery: ["It is in your hands now.", "You have what you came for.", "You walk away with it.", "It is yours, and you are already leaving."],
      Protection: ["The place holds.", "What you guard is safe for now.", "Nothing gets through.", "The danger passes, and what you guard still stands."],
      Investigation: ["Now you know what happened here.", "The answer is plain at last.", "You have the truth of it.", "What was hidden here is hidden no longer."],
      Elimination: ["The danger is over.", "It will trouble no one again.", "That threat is ended.", "This ground is safe now."],
      Escape: ["You are out.", "You are free of the place.", "The way is open, and you take it.", "You are outside, and alive."],
      Negotiation: ["The agreement is made.", "They give their word.", "Both sides accept.", "You have the promise you came for."]
    },
    done_other: ["It is done."],
    clean: {
      force: ["It was over at the first blow.", "The {beast} never had a chance.", "Nothing here will try you again.", "It was quick and complete."],
      wits: ["Nobody even knew you were there.", "You leave no trace.", "It could not have gone better.", "You even have time to look around."],
      words: ["It works better than you hoped.", "Not one voice is raised against you.", "You could have asked for more.", "It is settled without a harsh word."]
    },
    fail: {
      force: ["The ground does not give.", "You are thrown back.", "It holds against you.", "You gain nothing but bruises."],
      wits: ["You are noticed too soon.", "A noise gives you away.", "You misjudge the ground and must pull back.", "It does not go as planned."],
      words: ["Your words change nothing.", "Your voice does not carry.", "It makes no difference.", "Nothing gives way."]
    },
    // ---- a move of the player's own, told after the words the player wrote (which are only quoted, never read)
    own: {
      win: ["It works. The {beast} sees it too late.", "{zone} gives way to you, and the {beast} does not stop it.", "The {beast} did not expect that. It works.", "It is your own idea, and it holds {at}.", "The {beast} is a moment too slow {at}. A moment is enough.", "Nobody has tried that in {zone} before. It works.", "It goes the way you meant it to, with the {beast} close by."],
      clean: ["It could not go better. Even the {beast} lets you be.", "It goes so well that {zone} hardly stirs.", "Not a thing goes wrong {at}. The {beast} has no answer.", "It works at once, and the {beast} never gets near you.", "You make it look easy. The {beast} keeps its distance.", "It works twice as well as you hoped, right {at}."],
      loss: ["It does not work. The {beast} is still there, and so is your task.", "{zone} does not play along. You pull back.", "The {beast} is in the way before you are done.", "It was worth a try. It fails {at}, and you step back.", "The idea was sound. {zone} was not the place for it.", "It comes apart {at}, under the eyes of the {beast}."]
    },
    // ---- an ability used: {ability} is its name (or a short name for it), {Ability} the same at the start of a sentence
    use: {
      a_win: ["{Ability} strikes home. The {beast} loses {dmg} Health Points.", "{Ability} catches the {beast} {at}: {dmg} to it.", "You aim {ability} at the {beast}, and it lands for {dmg}.", "The {beast} meets {ability} head on and loses {dmg}.", "{Ability} does its work. The {beast} staggers, {dmg} the worse.", "No cover {at} is enough: {ability} costs the {beast} {dmg}.", "The {beast} sees {ability} too late. It loses {dmg}.", "{zone} lights up for a moment. {Ability} takes {dmg} from the {beast}."],
      a_loss: ["{Ability} goes wide of the {beast}.", "The {beast} is quicker than {ability}.", "{Ability} breaks on the {beast} and leaves no mark.", "You send {ability} at the {beast}. It hits only {noun}.", "The {beast} shakes off {ability}.", "{Ability} comes a moment late, and the {beast} is gone from there.", "{zone} swallows {ability} without a sound.", "The {beast} turns, and {ability} passes it by."],
      b: ["{Ability} closes the worst of it. You stand easier {at}.", "You feel {ability} work. The pain lets go.", "{Ability} gives back what {zone} took from you.", "Breath by breath, {ability} puts you back together.", "The bleeding stops. {Ability} has done that.", "{Ability} is warm, then quick, then done. You are better.", "You use {ability}, and your hands stop shaking.", "The {beast} hurt you. {Ability} takes some of that back."],
      c_set: ["{Ability} is ready, and the {beast} does not like it.", "You set {ability} between yourself and the {beast}.", "With {ability}, you stand differently {at}.", "{Ability} changes the shape of this fight.", "The {beast} slows for a moment. It has noticed {ability}.", "You trust {ability}, and turn to the {beast}.", "{Ability} takes hold. Now let the {beast} come.", "{zone} feels smaller to the {beast} now. {Ability} does that."],
      c_win: ["{Ability} takes hold of the {beast}.", "The {beast} has no answer to {ability}.", "It works: {ability} is on the {beast} now.", "The {beast} falters {at}. {Ability} has it.", "{Ability} finds the weak place in the {beast}.", "The {beast} fights {ability}, and loses.", "You see it in the eyes of the {beast}: {ability} works.", "{Ability} holds, and the {beast} pays for it."],
      c_loss: ["The {beast} shrugs off {ability}.", "{Ability} finds nothing to hold on the {beast}.", "The {beast} does not even slow. {Ability} fails.", "You try {ability}. The {beast} will not have it.", "{Ability} slips from the {beast} like water.", "The {beast} is stronger than {ability} this time.", "Nothing. The {beast} comes on through {ability}.", "{zone} stays as it was. {Ability} did not take."],
      d: ["{Ability} does what it always does, and the {beast} cannot stop it.", "No luck is needed {at}. {Ability} is enough.", "The {beast} never had a chance to stop {ability}.", "You use {ability}. It simply works.", "{Ability} settles it before the {beast} looks up.", "What was hard {at} is easy with {ability}.", "{zone} has no answer to {ability}.", "There is nothing to try here. {Ability} does it."],
      e_call: ["You call on {ability} for the next thing you do.", "{Ability} will help here, if you use it soon.", "You keep {ability} close and look at {noun} again.", "This is a place for {ability}.", "{Ability} gives you an idea about the {beast}.", "You think of {ability}, and see {noun} with new eyes.", "With {ability}, the odds {at} look better.", "The {beast} does not know about {ability}. You do."],
      e_win: ["{Ability} made the difference {at}.", "Without {ability} it would have gone worse.", "You did it with {ability}, and the {beast} saw too late.", "That was {ability} at work.", "With {ability}, it went your way.", "{Ability} was the right thing for {zone}.", "The {beast} was ready for you, not for {ability}.", "You owe this one to {ability}."],
      e_loss: ["Not even {ability} was enough {at}.", "{Ability} helped, but not enough.", "You had {ability}. The {beast} had the luck.", "With {ability} or without it, this was lost.", "{Ability} is spent, and nothing came of it.", "{zone} was too much, even with {ability}.", "You trusted {ability}, and it let you down this time.", "The {beast} got past {ability} as well."],
      skip: ["The {beast} does not get its blow in this round.", "This time no blow comes from the {beast}.", "The {beast} cannot strike back, not yet.", "The blow of the {beast} never reaches you."],
      self: ["The {beast} strikes, and hits itself for {dmg}.", "Confused, the {beast} tears at its own side: {dmg}.", "The blow of the {beast} finds the {beast}: {dmg} lost."],
      back: ["The {beast} feels {dmg} of that blow itself.", "Half of the wound goes home: {dmg} to the {beast}."],
      drain: ["What it lost, you gain.", "Its strength runs back into you."],
      save: ["That should have been the end. {Ability} says otherwise.", "You ought to fall here. {Ability} keeps you standing.", "The {beast} thinks it is over. {Ability} is not done.", "{Ability} holds you up, by a thread."],
      yields: ["The {beast} looks at you once more, then runs.", "The {beast} has seen enough of you. It flees.", "All fight goes out of the {beast}, and it leaves."]
    },
    // ---- a Fortune Die, after a lost roll
    luck: {
      ask: ["The dice say no. You could still ask your luck.", "That is a loss, unless luck has another word.", "It is about to go wrong. Your luck is listening.", "This would be the moment for a little luck."],
      win: ["Luck turns the die over, and with it the moment {at}.", "It was going wrong. Then a small thing went right.", "The {beast} looks away at just the right time. Luck, nothing else.", "Your luck holds in {zone}, this once.", "Call it chance. The loss is not a loss any more.", "Something falls the right way {at}, and you use it.", "You were lost for a breath. Then luck found you.", "The {beast} had you, and then it did not."],
      loss: ["You ask your luck, and it has nothing to say.", "The second throw is no kinder.", "Luck does not know its way through {zone}.", "The die turns over and shows the same bad news.", "Luck looks at the {beast} and stays out of it.", "You spend your luck {at}, and get nothing for it.", "It was worth asking. The answer is still no.", "Even luck will not touch this one."],
      no: ["You keep your luck for a worse day.", "You let it stand.", "You take the loss as it is.", "Not this time. Luck can wait."]
    },
    // ---- between two encounters
    rest: {
      title: "On the road",
      ask: ["{zone} lies ahead. You can go on, catch your breath, or sleep first.", "Nobody follows you. The road to {zone} is open, and there is time to rest.", "You stop where the road turns to {zone}. How long will you stay?", "There is a dry place to sit here, just before {zone}."],
      go: ["You go on at once.", "You do not stop. {zone} is next.", "Rest can wait. You walk on.", "You leave while the light is good.", "There is no time to sit down.", "You drink some water and keep walking.", "You look back once, then go on to {zone}.", "The road does not wait, and nor do you."],
      breather: ["You sit for ten minutes and see to your wounds. Then you go on.", "You bind what bleeds and drink. The road can wait ten minutes.", "Ten quiet minutes, a clean cloth, some water. It helps.", "You catch your breath out of the wind. Then you stand up again.", "You rest your back against a stone. The worst of the pain passes.", "You wash your cuts and eat a little. That is all there is time for.", "Nobody comes. For ten minutes, that is enough.", "You sit down before you fall down. It is the right choice."],
      again: ["You sit down again, but only sleep would help you now.", "Another short stop. Your wounds need a night, not ten minutes."],
      night: ["You sleep until the light comes back, and wake with more strength.", "You make a small fire and sleep. In the morning you hurt less.", "The night passes. You wake stiff, rested and hungry.", "You sleep like a stone. The dawn finds you stronger.", "A whole night, and nobody wakes you. You needed it.", "You sleep in your boots and wake in better shape.", "Morning comes. Your hands are steady again.", "You dream of nothing at all, and wake ready."]
    },
    // ---- a look around before the ways: one true thing about the place, or a noise
    scout: {
      sign: {
        Charger: ["Every broken fence points the same way: the Charger runs in one line.", "The trodden ground shows where the Charger runs, and where it never goes."],
        Prowler: ["The birds are silent on one side only. That is where the Prowler is.", "You find the collar of the missing guard dog, and the Prowler's way in."],
        Ambusher: ["One path is too clean. That is where the Ambusher waits.", "Dust lies on every path but one, and that one is watched."],
        Juggernaut: ["The walls bend outward on one side. The Juggernaut always leaves that way.", "The bent stone tells you how the Juggernaut turns, and how slowly."],
        Scavenger: ["The Scavengers all face the bones. Nobody watches the far side.", "The Scavengers hide nothing: you can count every one of them."]
      },
      sign_other: ["The ground {at} shows where the {beast} walks, and where it does not."],
      safe: ["You find the one safe corner of {zone}. It is not where most would hide.", "There is one safe corner in {zone}, and now you know where.", "You spot one safe corner {at}, well away from the {beast}."],
      edge: ["You know the ground now: your next roll here takes the higher of two dice.", "That helps. On your next roll here you keep the higher of two dice.", "Now you have the measure of it. Roll two dice next time and keep the higher."],
      loss: ["You look too long, and something looks back.", "You learn nothing {at}, and you are seen.", "All you find is the {beast}, looking at you.", "A stone slips under your foot. {zone} hears it."]
    },
    again: ["The {beast} is still between you and your goal.", "Nothing is settled yet {at}.", "You pull back and think again."],
    tries: ["One try remains here.", "Two tries remain here."],
    lost: ["You have used every chance here. You leave {zone} with the task undone.", "It cannot be done today. You go on without it.", "Three tries have failed. You must leave {zone} as it is.", "You give this one up and move on."],
    // ---- the thread: what the last encounter left, told at the start of the next ({prev} is the last place, {pbeast} its beast)
    thread: {
      force: ["In {prev} you beat the {pbeast} and got what you wanted, by force.", "{prev} is behind you: you won there by force, against the {pbeast}.", "You left {prev} as the winner of a hard fight, by force."],
      wits: ["In {prev} you got what you wanted by wits, without a fight.", "{prev} is behind you: you won there by wits.", "You left {prev} unseen, having won by wits."],
      words: ["In {prev} you got what you wanted by words alone.", "{prev} is behind you: you won there by words.", "You left {prev} with an agreement, won by words."],
      lost: ["In {prev} you failed, and the task there stays undone.", "{prev} is behind you, and you failed there.", "You left {prev} with nothing: you failed there."],
      own_won: ["In {prev} your own move got you what you wanted: {own}", "{prev} is behind you, won by your own move: {own}", "You left {prev} as the winner, by your own move: {own}"],
      own_won_plain: ["In {prev} your own move got you what you wanted.", "{prev} is behind you: your own move won it.", "You left {prev} as the winner, by your own move."],
      own_lost: ["You failed in {prev}, and your own move did not save it: {own}", "{prev} is behind you. You failed there, by your own move: {own}"],
      own_lost_plain: ["You failed in {prev}, and your own move did not save it.", "{prev} is behind you. You failed there, by your own move."],
      pow_won: ["In {prev}, {ability} settled it for you, by {way}.", "{prev} is behind you, won by {way}, with {ability}.", "You left {prev} as the winner, by {way}: {ability} did it."],
      own_fight: ["It was your own move that opened the fight for you.", "In that fight, your own move made the difference."],
      fled: ["You ran from the {pbeast}.", "You had to flee the {pbeast}."],
      hurt: ["You are still hurt from the fight there.", "Your wounds from {prev} ache."],
      badly: ["You are badly hurt, and it slows you.", "You have lost more than half your strength."],
      awake: ["Behind you, {prev} is fully awake now.", "You left {prev} stirred up and angry."]
    },
    // ---- the clock of a place, in plain words
    clock: {
      loud: ["The fight is loud, and {zone} hears it.", "The noise of the fight carries across {zone}.", "Everything in {zone} hears the fight begin."],
      tick: ["{zone} grows more restless.", "Your failure stirs {zone} further.", "The place is more awake than before."],
      warn: ["Now all of {zone} knows you are here. Be careful.", "{zone} is fully awake to you now. One more mistake will cost you.", "You feel it: the whole place has turned its attention to you.", "The warning is plain: {zone} will not stay quiet much longer."],
      hazard: ["{zone} turns on you. From now on you roll two dice here and keep the lower.", "The danger of {zone} breaks loose. Here, you now roll twice and keep the worse.", "{zone} has had enough of you. Each roll here is now the lower of two dice."],
      rest: ["{zone} did not sleep while you did.", "The night gave {zone} time to stir.", "While you slept, something in {zone} woke up.", "A night is long, and {zone} used all of it."],
      affront: ["Word of it runs through {zone}.", "The insult stirs the whole place.", "All of {zone} is a little more awake for it."],
      calm: ["Your clean work calms {zone} a little.", "{zone} settles: you were too neat to notice.", "The place grows quieter after that."]
    },
    // ---- the full fight, turn by turn: who did what with what, and what came of it. {arm} = what you strike with, {part} = the limb named, {dmg} = Health Points
    full: {
      arm: { none: "your bare fist", Unarmed: "your bare fist", Fast: "your light weapon", Mid: "your weapon", Strong: "your heavy weapon", Ultra: "your great weapon", Mechanical: "your shot", Arcane: "your arcane weapon", Divine: "your bright weapon" },
      with_arm: { none: "its claws", Charger: "its horns", Prowler: "its claws", Juggernaut: "its full weight", Herbivore: "one kick", Ambusher: "its jaws", Scavenger: "a quick bite" },
      warn: {
        Charger: ["The {beast} lowers its head and scrapes the ground {at}. That is its warning.", "The {beast} stamps twice {at}. It wants you gone.", "The {beast} blows hard and turns its shoulder to you. The next thing is a charge."],
        Prowler: ["The {beast} growls low and circles {at}. It is telling you to leave.", "The {beast} shows its teeth without a sound. It has chosen you.", "The {beast} goes flat {at}, eyes on you. That is all the warning it gives."],
        Juggernaut: ["The {beast} turns slowly {at}, and the ground shakes. It is in no hurry.", "The {beast} strikes the wall once. It means: no further.", "The {beast} looks down at you {at} and does not move aside."],
        Herbivore: ["The {beast} puts itself between you and its young {at}. It would rather run.", "The {beast} throws up its head and calls {at}. Its young are close behind it.", "The {beast} kicks at the air {at}. It has young to guard, or it would be gone."],
        Ambusher: ["Nothing moves {at}. The {beast} gives no warning.", "It is too quiet {at}. The {beast} waits for one more step.", "You smell the {beast} {at} before you see it."],
        Scavenger: ["The {beast} keeps its distance {at} and hisses. It wants what falls.", "The {beast} snaps at the air {at} and looks for the way out.", "The {beast} chatters at you {at}. It would rather wait than fight."]
      },
      first_you: ["You move first.", "You are quicker. The first turn is yours.", "The first turn is yours, before the {beast} is ready."],
      first_foe: ["The {beast} moves first.", "The {beast} is quicker, and the first turn is its own.", "Before you are ready, the {beast} is moving."],
      surprise: ["You never see it start. The {beast} is on you {at}.", "The {beast} bursts out {at}, too close and too fast.", "One step more, and the {beast} has you {at}."],
      turn: ["Round {round}. Your turn.", "Round {round}: you.", "Your turn, round {round}."],
      second: ["The noise {at} brings a second beast: a {other} joins the fight.", "{zone} is wide awake now, and a {other} comes to see.", "A {other} comes in from the side {at}. Now there are two."],
      winded: ["The first minute is over. From here on everyone is Winded.", "Your breath runs short, and so does that of the {beast}. You are both Winded.", "The rush of the fight is spent {at}. Everyone is Winded now."],
      hit: ["You strike the {beast} with {arm} {at}. It loses {dmg}.", "{Arm} lands on the {beast}: {dmg} lost.", "You find the gap, and {arm} takes {dmg} from the {beast}.", "The {beast} takes {arm} full in the side. {dmg} lost.", "You step in {at} and hit the {beast} with {arm} for {dmg}.", "{Arm} goes home. The {beast} is {dmg} the worse.", "The {beast} is a moment late, and {arm} costs it {dmg}."],
      hit_part: ["You go for the {part}, and {arm} finds it. The {beast} loses {dmg}.", "{Arm} strikes the {beast} on the {part}: {dmg} lost.", "You aim {arm} at the {part} of the {beast} and take {dmg}.", "The {part} of the {beast} takes the blow {at}. {dmg} lost."],
      crit: ["A perfect blow {at}: {arm} takes {dmg} from the {beast}.", "Everything is right for once. {Arm} costs the {beast} {dmg}.", "You could not strike better. The {beast} loses {dmg} to {arm}.", "{Arm} opens the {beast} from end to end: {dmg} lost."],
      // a weapon with a name: a shot or a throw, and what each weapon does besides its damage
      hit_far: ["{Arm} flies and finds {who}: {dmg} lost.", "You let fly. {Who} loses {dmg} to {arm}.", "{Arm} strikes {who} {at}: {dmg} lost.", "{Who} flinches. {Arm} has taken {dmg}.", "You aim, you breathe, and {arm} takes {dmg} from {who}."],
      miss_far: ["{Arm} goes wide of {who}.", "{Arm} flies past {who} and is gone.", "{Who} moves, and {arm} finds nothing.", "You let fly a moment too late {at}.", "{Arm} strikes {who} and glances off."],
      trick: {
        prone: ["{Who} goes down {at}.", "{Arm} takes {who} off {his} feet.", "One blow, and {who} is on the ground."],
        dent: ["{Arm} leaves a dent that will stay.", "Something cracks where {arm} landed."],
        hook: ["{Arm} hooks the guard of {who} aside.", "For a moment nothing stands between you and {who}."],
        star: ["That one stings. {Who} loses the rhythm.", "{Who} is late with the next move now."],
        drag: ["The weight swings round {who} and drags {him} close.", "One pull, and {who} stands right before you."],
        push: ["{Who} goes back one step {at}.", "{Arm} pushes {who} one step away."],
        also: ["The same blow goes on into {who}: {dmg} lost.", "{Who} stood too close: {dmg} lost.", "And {who} gets the rest of it: {dmg}."],
        through: ["{Arm} goes through and finds {who}: {dmg} lost.", "{Who} stood behind, and loses {dmg} to the same arrow."],
        stuck: ["{Arm} stays in the shield of {who}.", "The shield of {who} keeps {arm}, and hangs low."],
        unstuck: ["{Who} pulls the axe out of the shield.", "{Who} shakes the axe loose {at}."],
        back: ["The long blade turns back and comes again.", "You miss, and the blade is already on its way back."],
        dazed: ["{Who} sways, and sees two of you.", "The palm lands {at}, and {who} forgets what comes next."],
        wound: ["The chain runs round {who} and holds.", "{Arm} winds around {who} and does not let go."],
        unwind: ["You let the chain go {at}.", "One turn of the wrist, and the weapon is free again."],
        haul: ["You hook {who} and pull. {He} comes down beside you.", "{Arm} catches {who} and drags {him} to the ground."],
        pinned: ["{Arm} nails {who} to the spot {at}.", "{Who} pulls, and does not come loose."],
        unpin: ["{Who} tears loose {at}.", "{Who} pulls free, and that costs time."],
        shield: ["{Who} stops the blade, and not the weight: {dmg} lost.", "The guard holds. The arm behind it does not: {dmg}."],
        mouth: ["Your hand closes over the mouth of {who}.", "You have {who}, and not a sound {at}."],
        sheath: ["You put the blade back, and wait.", "The blade goes home with a small click {at}."],
        cloth: ["You wrap the wet cloth round it {at}.", "The cloth is wet. The next shot will whisper."],
        pommel: ["The pommel finds the right place, and {who} sleeps.", "{Who} folds without a word {at}."],
        pommel_no: ["The pommel lands, and {who} only turns round.", "{Who} has a hard head."],
        aim: ["You breathe out and wait for the right moment.", "You hold the string and look past the cover."]
      },
      quiet: { hidden: ["Nobody saw where that came from.", "It was over before anyone looked."], suspected: ["{Who} knows that you are near {at}, and not where.", "{Who} turns round, and looks the wrong way."], found: ["That was heard. You stand in plain sight again.", "Too loud {at}. You have been seen."] },
      miss_Evade: ["You swing {arm}, and the {beast} is not there.", "The {beast} slips aside {at}. {Arm} meets air.", "{Arm} comes down where the {beast} was.", "The {beast} ducks under {arm} and is up again.", "You strike at the {beast} {at}, a moment too late."],
      miss_Absorb: ["{Arm} hits {hide} and leaves no mark on the {beast}.", "The {beast} takes {arm} on the shoulder and does not feel it.", "You hit the {beast} {at}. It only looks at you.", "The {beast} stands there, and {arm} slides off its back.", "The blow lands on the {beast} like rain on stone."],
      miss_Nerve: ["The {beast} shakes its head, and nothing gives.", "You reach for the mind of the {beast}. It holds.", "The {beast} holds on to itself {at}."],
      come: {
        Charger: ["The {beast} comes at you in a straight line {at}.", "The {beast} charges {at}, head down.", "The ground drums, and the {beast} is coming."],
        Prowler: ["The {beast} slips closer {at}.", "The {beast} comes in low {at}.", "The {beast} is suddenly beside you {at}."],
        Juggernaut: ["The {beast} walks through what stands between you.", "The {beast} comes on {at}, slow and sure.", "Step by heavy step, the {beast} reaches you."],
        Scavenger: ["The {beast} darts in {at}.", "The {beast} runs at your weak side.", "The {beast} hops close {at}, ready to jump back."]
      },
      past: ["The {beast} runs on past you {at}.", "The {beast} does not stop. It is already far.", "The {beast} breaks away {at} and turns."],
      foe_hit: {
        Charger: ["The {beast} runs into you {at}. You lose {dmg}.", "The horns of the {beast} catch you for {dmg}.", "The {beast} throws you aside {at}: {dmg} to you.", "The charge of the {beast} lands, and it costs you {dmg}."],
        Prowler: ["The {beast} rakes you with its claws {at}. You lose {dmg}.", "The claws of the {beast} open your side: {dmg} to you.", "The {beast} is on you and off again, and {dmg} are gone.", "The {beast} strikes from the side {at} for {dmg}."],
        Juggernaut: ["The {beast} brings its weight down on you {at}. You lose {dmg}.", "The {beast} hits you like a falling wall: {dmg} to you.", "You are in the way, and the {beast} is not sorry. {dmg} lost.", "The fist of the {beast} finds you {at} for {dmg}."],
        Herbivore: ["The {beast} kicks out behind it {at} and takes {dmg} from you.", "One kick of the {beast}, and you lose {dmg}.", "The hooves of the {beast} find you: {dmg} to you.", "The {beast} kicks for its young, and you pay {dmg}."],
        Ambusher: ["The jaws of the {beast} close on you {at}. You lose {dmg}.", "The {beast} bites deep: {dmg} to you.", "The {beast} has you by the arm {at}, and {dmg} are gone.", "The {beast} snaps shut on you for {dmg}."],
        Scavenger: ["The {beast} bites and jumps back {at}. You lose {dmg}.", "A quick bite of the {beast} costs you {dmg}.", "The {beast} finds an old wound: {dmg} to you.", "The {beast} nips at you {at} for {dmg}."]
      },
      foe_crit: ["The {beast} could not strike better. You lose {dmg} {at}.", "The {beast} finds the one open place: {dmg} to you.", "The worst blow there is. The {beast} takes {dmg} from you."],
      held_Evade: ["You step out of the way {at}, and the {beast} hits nothing.", "The {beast} strikes where you were.", "You drop under {its} and roll clear {at}.", "The {beast} misses you by a hand.", "One quick step, and the {beast} goes by you."],
      held_Deflect: ["You turn {its} aside with {guard}.", "{Guard} meets the {beast} and sends its blow wide.", "You catch {its} on {guard} {at}. It goes no further.", "The {beast} strikes {guard}, not you.", "You read the blow of the {beast} and knock it away."],
      held_Absorb: ["You take {its} on your armour, and it holds.", "The {beast} hits you {at}, and nothing gets through.", "The blow of the {beast} stops at what you wear.", "You stand still {at}, and the {beast} does nothing to you.", "It lands, and you hardly feel it. The {beast} looks surprised."],
      held_plain: ["The blow of the {beast} comes to nothing {at}.", "The {beast} strikes, and you are still standing.", "Whatever the {beast} meant to do, it did not."],
      guard: ["You raise {guard} and watch the {beast}.", "You set your feet {at}. The next blow will find you ready.", "You wait behind {guard} for the {beast}.", "You give the {beast} nothing to aim at {at}."],
      close: ["You close with the {beast} {at}.", "You run at the {beast}, and it is in reach.", "A few quick steps, and the {beast} is right in front of you.", "You cross {noun} and stand before the {beast}."],
      creep: ["Without a sound you come close to the {beast}.", "You creep up on the {beast} {at}. It has not seen you.", "Step by step you come near. The {beast} looks the other way."],
      away: ["You step back from the {beast}, out of its reach.", "You put {noun} between yourself and the {beast}.", "You break away {at}, and the {beast} is far now.", "You back off with your eyes on the {beast}."],
      leave_strike: ["The {beast} strikes as you go.", "You turn {at}, and the {beast} uses it.", "The {beast} does not let you leave for nothing."],
      hold: ["You hold back and wait for the right moment {at}.", "You take a breath and aim.", "You wait for the {beast} to show an opening."],
      breath: ["You stand back and catch your breath {at}.", "You breathe until your hands are steady again.", "You let the {beast} circle, and you breathe."],
      bind: ["You tie a strip of cloth around the wound {at}. The bleeding stops.", "You bind the wound with one hand and your teeth.", "You press the wound shut and tie it. No more blood."],
      stand: ["You get back on your feet {at}.", "You are up again, facing the {beast}.", "You roll over and stand."],
      free: ["You tear yourself loose from the {beast} {at}.", "You twist, and the {beast} loses its hold.", "You are free. The {beast} snaps at nothing."],
      free_no: ["You pull, and the {beast} holds on.", "The {beast} does not let go {at}.", "You cannot break the hold of the {beast}, not yet."],
      grab: ["You get both arms around the {beast} {at}. It is held.", "You have the {beast}, and it cannot get away.", "You throw yourself on the {beast} and hold it down."],
      grab_no: ["You reach for the {beast} and close on air.", "The {beast} shakes you off {at}.", "You cannot get a grip on the {beast}."],
      choke: ["Your arm closes on the throat of the {beast}.", "You have the {beast} from behind, and it cannot breathe.", "You tighten your hold {at}, and the {beast} starts to choke."],
      hide: ["You drop out of sight {at}. The {beast} has lost you.", "You are behind cover before the {beast} turns its head.", "The {beast} looks for you {at} and finds nothing."],
      hide_half: ["You are out of sight, but the {beast} knows you are near.", "The {beast} has not seen you. It has not forgotten you either."],
      hide_no: ["The {beast} sees where you go {at}.", "You duck behind cover, and the {beast} looks straight at you.", "No use: the {beast} never lost you."],
      sense: ["You find the {beast} {at}. It cannot hide from you now.", "There: the {beast}, closer than you thought.", "You hear the {beast} breathe, and you know where it is."],
      sense_no: ["You look for the {beast} {at} and see nothing.", "Something moves {at}. It is not the {beast}.", "The {beast} is here. You cannot say where."],
      calm: ["You speak low to the {beast}, and it listens {at}.", "The {beast} tilts its head at your voice. It hesitates.", "Your voice reaches the {beast}. It is not sure of you any more.", "You show open hands {at}. The {beast} holds back a little."],
      calm_no: ["The {beast} hears you and does not care.", "Your words mean nothing to the {beast} {at}.", "You talk, and the {beast} comes on.", "The {beast} does not like your voice."],
      calmed: ["The {beast} looks at you for a long time. Then it goes its own way.", "The {beast} breathes out {at}, turns, and leaves you in peace.", "Your words were enough. The {beast} walks away from you.", "The {beast} has no quarrel with you any more. It goes."],
      scare: ["You shout and stand tall {at}. The {beast} is afraid of you.", "The {beast} sees something in your face, and it shrinks back.", "You come at the {beast} with a roar, and its nerve goes."],
      scare_no: ["You shout at the {beast}. It has heard worse.", "The {beast} does not blink {at}.", "Your roar goes over the head of the {beast}.", "The {beast} is not afraid of you, not yet."],
      nerve_first: ["First blood {at}. The {beast} loses heart.", "The {beast} smells its own blood and is afraid.", "It did not expect to bleed. The {beast} is frightened."],
      nerve_half: ["Half its strength is gone, and the {beast} knows it. It is afraid.", "The {beast} sways {at}. Now it fears you."],
      nerve_kind: ["That broke the nerve of the {beast}. It is afraid {at}.", "The {beast} did not plan for that. Its nerve goes.", "It went wrong for the {beast}, and now it is afraid."],
      nerve_no: ["The {beast} bleeds, and it stays.", "The {beast} is hurt {at}, but its nerve holds.", "The {beast} shakes itself and stands its ground."],
      steady: ["The {beast} finds its courage again.", "The {beast} shakes off its fear {at}.", "The fear goes out of the {beast}. It turns back to you."],
      backs: ["The {beast} backs away from you {at}.", "The {beast} gives ground, ears flat.", "The {beast} puts distance between you."],
      cower: ["The {beast} will not come near you.", "The {beast} stays where it is, trembling.", "The {beast} looks for a way round you {at}."],
      flees: ["The {beast} turns and runs. You will not see it again today.", "The {beast} has had enough. It is gone from {zone}.", "All fight goes out of the {beast} {at}. It flees.", "The {beast} breaks and runs, and nothing follows it."],
      young: ["You leave it room. The {beast} takes its young and goes.", "The {beast} sees the way open and is gone, its young beside it.", "You did not come closer, and that was right. The {beast} leaves."],
      way_out: ["You step aside {at} and leave the {beast} a way out.", "You open the way for the {beast} and keep your hands low."],
      wall: ["You put your back to the hardest thing {at} and wait.", "You stand where a charge has nowhere to go."],
      wall_hit: ["You are gone at the last moment, and the {beast} hits the wall.", "The {beast} runs into what stood behind you. That broke its nerve."],
      baited: ["The {beast} strikes at the thing you threw, and shows where it is.", "The {beast} bites into nothing worth biting {at}."],
      bait: ["You throw a stone ahead of you {at} and wait.", "You toss your bundle toward the {beast} and keep back."],
      f_hide: ["The {beast} goes out of sight {at}.", "One moment the {beast} is there, then it is not.", "The {beast} melts back into {noun}."],
      f_hide_no: ["The {beast} tries to hide {at}. You see it well enough.", "The {beast} slips away, but your eyes stay on it."],
      f_seen: ["You see the {beast} creep in {at}, and it knows.", "The {beast} thought it was unseen. You look straight at it."],
      f_wait: ["The {beast} waits and does not come closer.", "The {beast} stays {at} and lets you come.", "Nothing. The {beast} has time."],
      f_grab: ["The {beast} has hold of you {at} and does not let go.", "The {beast} closes on your leg and hangs on.", "You are held fast. The {beast} starts to pull."],
      f_grab_no: ["The {beast} snaps at your leg {at} and misses its hold.", "The {beast} tries to seize you, and you twist away."],
      f_drag: ["The {beast} drags you across {noun}.", "The {beast} pulls you deeper into its place.", "You leave a track {at} as the {beast} drags you home."],
      f_loose: ["The {beast} breaks out of your hold {at}.", "The {beast} heaves, and your grip is gone."],
      f_loose_no: ["The {beast} fights your hold and stays held.", "The {beast} throws itself about {at}. You hang on."],
      f_stand: ["The {beast} struggles back to its feet.", "The {beast} heaves itself up {at}."],
      f_lost: ["The {beast} does nothing at all {at}.", "The {beast} stands there, lost.", "The {beast} cannot act, not in this turn."],
      f_douse: ["The {beast} rolls on the ground {at} until the fire is out.", "The {beast} beats out the flames."],
      f_look: ["The {beast} searches for you {at}.", "The {beast} lifts its nose and turns its head."],
      f_found: ["The {beast} finds you.", "The {beast} looks right at your hiding place."],
      f_circle: ["The {beast} runs a circle around you {at}.", "The {beast} keeps between you and its young."],
      bleed_you: ["You bleed {at}: {dmg} lost.", "Blood runs down your arm, and {dmg} go with it.", "The wound costs you {dmg}. It must be bound."],
      bleed_foe: ["The {beast} bleeds {at} and loses {dmg}.", "The wound of the {beast} costs it {dmg}.", "Blood marks the way of the {beast}: {dmg} lost."],
      burn_foe: ["The {beast} still burns: {dmg} lost.", "The fire on the {beast} takes {dmg}."],
      cold_foe: ["The cold bites deeper into the {beast}: {dmg} lost.", "The {beast} is stiff with frost and loses {dmg}."],
      choke_foe: ["The {beast} cannot breathe and loses {dmg}.", "You feel the {beast} weaken in your arms: {dmg} lost."],
      limp: ["The {beast} goes limp in your arms.", "The {beast} stops struggling. It is over."],
      falls: ["The {beast} falls {at} and does not rise.", "The {beast} goes down for good.", "That was the last of it. The {beast} is down.", "The {beast} sinks to the ground {at} and lies still."],
      other: ["The {beast} is out of it. The {other} is still here.", "One less {at}. The {other} is not done with you."],
      turn_to: ["You turn to the {beast}.", "Your eyes go to the {beast} now.", "Now it is the turn of the {beast}."],
      flee: ["You run from the {beast}, and it lets you go.", "You get clear {at}, and nothing follows you.", "You turn and run until you cannot hear the {beast}."],
      down: ["You have no Health Points left, and nobody is near to bind your wounds.", "You go down {at}, alone, and the light goes with you.", "You fall, and there is no hand to pull you up."],
      stay_up: ["You ought to fall {at}. You do not, not yet.", "Nothing is left in you, and still you stand."],
      rage: ["The rage comes up in you, red and loud.", "You let the rage in {at}, and the pain turns to strength."],
      rage_end: ["The rage is hungry and finds no blood. It leaves you empty.", "The rage burns out {at}, and your legs shake."],
      rage_go: ["You let the rage go and breathe.", "You call the rage back before it takes all."],
      shield: ["You turn the {beast} you hold into the way of the blow.", "The blow meant for you finds what you hold."],
      wrong: ["You are gone, and the blow goes on into the {other}: {dmg} lost.", "The {beast} hits the {other} in your place for {dmg}."],
      limit: ["Neither of you can go on. The {beast} is worse off, and it backs away.", "Too many rounds {at}. The {beast} gives ground first."],
      limit_you: ["Neither of you can go on. You are worse off, and you back away.", "Too many rounds {at}. You give ground first."],
      own_win: ["It works. The {beast} is open to you now.", "The {beast} did not see that coming {at}. It leaves an opening.", "It goes the way you meant, and the {beast} is off its guard.", "For a moment the {beast} does not know what to do."],
      own_big: ["It works, and the {beast} is beside itself {at}.", "Nobody does a thing like that, thinks the {beast}. You have it.", "It is big, it is loud, and the {beast} has no answer to it."],
      own_loss: ["The {beast} is not fooled {at}.", "It does not work. The {beast} is still there.", "The {beast} does not even slow down.", "A fine idea {at}. The {beast} did not agree."],
      gone: ["{Zone} is quiet. Nothing here stands in your way.", "It is over {at}.", "You stand alone {at}."],
      laugh: ["You laugh out loud {at}, and you cannot stop.", "It is not funny, and still you laugh."],
      roar: ["You roar like thunder {at}, and everything stops for a moment.", "Your roar rolls over {noun}. Nothing dares to move at once."],
      shaken: ["You shake it off {at}.", "Your body wins this one. It passes."],
      choke_hold: ["You step out of the hold as if it were nothing.", "What holds you cannot keep you."],
      // only in a fight that stands alone (a duel)
      surprise_you: ["The {beast} has not seen you. The first move is yours.", "The {beast} looks the other way {at}. You do not.", "Nothing has warned the {beast} {at}. You begin."],
      pair: ["Two against one: the {beast} and the {other}.", "The {beast} is not alone. The {other} stands close by.", "There are two before you {at}: the {beast} and the {other}."],
      afraid: ["The {beast} is still afraid of you.", "The fear stays on the {beast} {at}.", "The {beast} looks at you and trembles."],
      harmless: ["Your blow lands on the {beast}, and does no harm.", "You touch the {beast} {at}. It feels nothing.", "That one landed. The {beast} does not even look."],
      foe_harmless: ["The {beast} reaches you {at}, and does you no harm.", "It lands {at}, and you feel nothing.", "The {beast} strikes home, and nothing comes of it."],
      more1: ["One more waits behind.", "One more hangs back and watches."],
      more: ["{n} more wait behind.", "Behind them you count {n} more.", "{n} more hang back and watch."],
      steps_in: ["The {beast} steps in {at}.", "The {beast} was waiting behind. Now it comes.", "The empty place is taken by the {beast}."],
      loses_heart: ["The {beast} has seen enough and does not step in.", "The {beast} sniffs the ground and goes away.", "The {beast} looks at what is left, and is gone."],
      cover: ["You get behind cover {at}.", "You put something solid between yourself and the {beast}."],
      high: ["You climb to the higher ground {at}.", "You take the higher place. The {beast} has to look up now."],
      left: ["The {beast} goes. It had no business with you."]
    },
    // ---- PEOPLE as foes. {who} and {Who} = the name, or "the guard"; {he}, {him}, {his}, {himself} follow the person; {blade} = what is in the hand, {parry} = what a blow meets, {who2} = the other foe
    folk: {
      warn: {
        line: ["{Who} sets {his} feet {at} and does not move.", "{Who} stands in your way {at} and shakes {his} head.", "{Who} looks at your hands, then at your face. {He} will not step aside."],
        back: ["{Who} smiles and starts to walk around you.", "{Who} keeps moving {at}. You lose sight of one hand.", "{Who} is watching your back, not your eyes."],
        hard: ["{Who} rolls {his} shoulders {at}. One blow is all {he} wants.", "{Who} breathes in, slowly. {He} means to end this quickly.", "{Who} measures you {at} like a piece of wood."],
        far: ["{Who} keeps {his} distance {at}, and {his} eyes on you.", "{Who} backs off {at} and reaches for something to send your way.", "{Who} does not come closer. {He} does not need to."]
      },
      surprise_you: ["{Who} has not seen you. The first move is yours.", "{Who} is thinking of something else {at}. You are not.", "{Who} looks the other way. You begin."],
      afraid: ["{Who} cannot shake it off.", "The fear stays on {who}.", "{Who} is still afraid {at}.", "{Who} does not get {his} courage back, not yet."],
      harmless: ["Your blow lands on {who}, and does no harm.", "You reach {who} {at}. {He} feels nothing.", "That one landed. {Who} does not even look."],
      foe_harmless: ["{Who} reaches you {at}, and does you no harm.", "It lands {at}, and you feel nothing.", "{Who} strikes home, and nothing comes of it."],
      pair: ["Two against one: {who} and {who2}.", "{Who} is not alone. {Who2} stands close by.", "There are two of them {at}: {who} and {who2}."],
      steps_in: ["{Who} steps in {at}.", "{Who} was waiting behind. Now it is {his} turn.", "{Who} takes the empty place without a word."],
      loses_heart: ["{Who} has seen enough and does not step in.", "{Who} looks at the ones on the ground, and leaves.", "{Who} counts who is left, and walks away."],
      cover: ["You get behind cover {at}.", "You put something solid between yourself and {who}."],
      high: ["You climb to the higher ground {at}.", "You take the higher place. {Who} has to look up now."],
      left: ["{Who} turns away. This was never {his} fight."],
      first_you: ["You move first.", "You are quicker than {who}.", "The first turn is yours. {Who} is a blink late."],
      first_foe: ["{Who} moves first.", "{Who} is quicker and takes the first turn.", "Before you are ready, {who} is moving."],
      surprise: ["You never see it start. {Who} is on you {at}.", "{Who} was behind you all the time.", "The first you know of {who} is a hand on your shoulder."],
      winded: ["The first minute is over. You both breathe hard now.", "Your arms grow heavy, and so do those of {who}.", "The rush is spent {at}. Everyone is Winded now."],
      hit: ["You strike {who} with {arm} {at}. {He} loses {dmg}.", "{Arm} gets through: {dmg} to {who}.", "You step in {at}, and {who} is {dmg} the worse for it.", "{Who} reads you wrong. {Arm} costs {him} {dmg}.", "{Arm} finds the gap, and {who} pays {dmg}.", "{Who} grunts {at}. That was {dmg}.", "You hit {who} before {he} has turned: {dmg} lost."],
      hit_part: ["You go for the {part}, and {arm} finds it. {Who} loses {dmg}.", "{Arm} catches {who} on the {part}: {dmg} lost.", "You aim {arm} at the {part} of {who} and take {dmg}.", "{Who} covers the wrong place. The {part} costs {him} {dmg}."],
      crit: ["A perfect blow {at}: {who} loses {dmg}.", "Everything is right for once. {Who} goes back three steps, {dmg} the worse.", "You could not strike better. {Arm} takes {dmg} from {who}.", "{Who} did not think you had that in you: {dmg} lost."],
      miss_Deflect: ["{Who} turns {arm} aside with {parry}.", "You strike at {who} and meet {parry}.", "{Who} catches your blow {at} and pushes it away.", "{Who} knows that blow. {He} is there before it.", "Your blow slides off {parry} and past {who}."],
      miss_Evade: ["{Who} moves back, and {arm} meets air.", "{Who} is one step to the left of your blow.", "You strike {at}. {Who} is not there.", "{Who} ducks and comes up out of reach."],
      miss_Absorb: ["{Arm} stops on what {who} wears.", "{Who} takes it on the shoulder and stays up.", "The blow lands on {who}, and nothing gives.", "{Who} lets it land {at}. It was not enough."],
      miss_Nerve: ["{Who} shakes {his} head, and nothing gives.", "You reach for the mind of {who}. It is locked.", "{Who} holds on to {his} own thoughts."],
      come: {
        line: ["{Who} comes on {at}, step by step.", "{Who} walks up to you, looking at nothing else.", "{Who} closes the distance without a word."],
        back: ["{Who} slips in from the side {at}.", "{Who} is suddenly at your elbow.", "{Who} comes round {noun}, low and quick."],
        hard: ["{Who} runs at you {at}.", "{Who} comes in with a shout.", "{Who} covers the ground in three strides."],
        far: ["{Who} has no choice and comes in.", "{Who} comes closer {at}, not happy about it."]
      },
      past: ["{Who} steps back out of reach {at}.", "{Who} is away again before you turn.", "{Who} breaks off and circles {at}."],
      foe_hit: {
        hands: ["{Who} hits you {at} with a bare fist. You lose {dmg}.", "An elbow of {who} finds your ribs: {dmg} to you.", "{Who} drives a knee into you for {dmg}.", "{Who} hits you twice before you feel it: {dmg} lost."],
        arm: ["{Who} gets through {at}. You lose {dmg}.", "{Who} strikes, and you are too slow: {dmg} to you.", "You see the blow of {who} coming. It takes {dmg} all the same.", "{Who} finds your side {at}: {dmg} lost.", "{Who} opens your sleeve, and what is in it, for {dmg}."],
        shot: ["{Who} sends one {at}, and it finds you: {dmg} lost.", "Something hits you from where {who} stands. You lose {dmg}.", "{Who} takes aim and does not miss: {dmg} to you.", "You hear it only after it has hit you: {dmg} lost."]
      },
      foe_crit: ["{Who} could not strike better. You lose {dmg} {at}.", "{Who} finds the one open place: {dmg} to you.", "That is the worst blow yet. {Who} takes {dmg} from you."],
      held_Evade: ["You step out of the way {at}, and {who} hits nothing.", "{Who} strikes where you were.", "You duck, and the blow of {who} goes over you.", "{Who} misses you by a hand.", "One quick step, and {who} stumbles by."],
      held_Deflect: ["You turn the blow of {who} aside with {guard}.", "{Guard} meets the blow, and {who} gets nothing.", "You catch it on {guard} {at}. {Who} swears.", "{Who} strikes {guard}, not you.", "You read {who} and knock the blow away."],
      held_Absorb: ["{Who} hits you {at}, and your armour takes it.", "The blow of {who} stops at what you wear.", "It lands, and you hardly feel it. {Who} looks surprised.", "You stand still {at}, and {who} does nothing to you."],
      held_plain: ["The blow of {who} comes to nothing {at}.", "{Who} strikes, and you are still standing.", "Whatever {who} meant to do, {he} did not."],
      guard: ["You raise {guard} and watch {who}.", "You set your feet {at}. The next blow will find you ready.", "You wait behind {guard} for {who}.", "You give {who} nothing to aim at {at}."],
      close: ["You close with {who} {at}.", "You go straight at {who}.", "A few quick steps, and {who} is right in front of you.", "You cross {noun} and stand before {who}."],
      creep: ["Without a sound you come up behind {who}.", "You move when {who} looks away {at}.", "Step by step you come near. {Who} is humming."],
      away: ["You step back from {who}, out of reach.", "You put {noun} between yourself and {who}.", "You break away {at}, and {who} is far now.", "You back off with your eyes on {who}."],
      leave_strike: ["{Who} strikes as you go.", "You turn {at}, and {who} uses it.", "{Who} does not let you leave for nothing."],
      hold: ["You hold back and wait for the right moment {at}.", "You take a breath and aim.", "You wait for {who} to show an opening."],
      breath: ["You stand back and catch your breath {at}.", "You breathe until your hands are steady again.", "You let {who} talk, and you breathe."],
      stand: ["You get back on your feet {at}.", "You are up again, facing {who}.", "You roll over and stand."],
      free: ["You tear yourself loose from {who} {at}.", "You twist, and {who} loses the grip.", "You are free. {Who} holds a handful of air."],
      free_no: ["You pull, and {who} holds on.", "{Who} does not let go {at}.", "You cannot break the grip of {who}, not yet."],
      grab: ["You get both arms around {who} {at}. {He} is held.", "You have {who} by the collar, and {he} cannot get away.", "You pull {who} down and hold {him} there."],
      grab_no: ["You reach for {who} and close on air.", "{Who} shakes you off {at}.", "You cannot get a grip on {who}."],
      choke: ["Your arm closes on the throat of {who}.", "You have {who} from behind, and {he} cannot breathe."],
      hide: ["You drop out of sight {at}. {Who} has lost you.", "You are behind cover before {who} turns.", "{Who} looks for you {at} and finds nothing."],
      hide_half: ["You are out of sight, but {who} knows you are near.", "{Who} has not seen you. {He} has not forgotten you either."],
      hide_no: ["{Who} sees where you go {at}.", "You duck behind cover, and {who} looks straight at you.", "No use: {who} never lost you."],
      sense: ["You find {who} {at}. {He} cannot hide from you now.", "There: {who}, closer than you thought.", "You hear {who} breathe, and you know where {he} is."],
      sense_no: ["You look for {who} {at} and see nothing.", "Something moves {at}. It is not {who}.", "{Who} is here. You cannot say where."],
      calmed: ["{Who} lowers {blade} and looks at you for a long time.", "{Who} listens to the end. Then {he} steps aside.", "You find the right word. {Who} has no quarrel with you any more.", "{Who} lets out a breath and puts {blade} away."],
      calm_no: ["{Who} hears you and does not care.", "Your words do nothing to {who} {at}.", "You talk, and {who} comes on.", "{Who} has heard better, and from better people."],
      paid: ["{Who} looks at your purse, then at you. {He} nods.", "You name a price {at}, and {who} stops.", "{Who} holds out a hand. The fight is over, the bill is not."],
      paid_no: ["{Who} spits at your money.", "{Who} laughs at the sum {at}.", "Money does not move {who}, not today."],
      scare: ["{Who} is afraid of you now.", "Something in your voice gets to {who}. {He} steps back.", "{Who} looks for the way out {at}."],
      scare_no: ["{Who} shakes {his} head.", "{Who} answers by raising {blade}.", "{Who} does not even blink {at}.", "Not yet, say the eyes of {who}."],
      yields: ["{Who} opens {his} hands {at}. It is over.", "{Who} drops to {his} knees and looks at the ground.", "{Who} lets {blade} fall and shows you two empty hands.", "{Who} has had enough. {He} gives up {at}."],
      flees: ["{Who} turns and runs. Nobody follows {him}.", "{Who} is gone from {zone} before you can speak.", "{Who} drops everything {at} and runs.", "{Who} looks at you once more and bolts."],
      nerve_first: ["First blood {at}, and {who} loses heart.", "{Who} sees {his} own blood, and {his} face changes.", "{Who} did not expect to bleed today. {He} is afraid."],
      nerve_half: ["Half the strength is gone out of {who}, and {he} knows it.", "{Who} sways {at}. Now {he} fears you."],
      nerve_wound: ["One more wound, and {who} begins to shake.", "{Who} cannot bear another one. {He} is afraid now."],
      nerve_leader: ["{Who} sees {his} leader go, and something breaks.", "Without a leader {who} is one more frightened person {at}."],
      nerve_kind: ["That went wrong for {who}, and now {he} is afraid."],
      nerve_no: ["{Who} wipes off the blood and stays.", "{Who} is hurt {at}, but {his} nerve holds.", "{Who} sets {his} teeth and stands."],
      nerve_stay: ["{Who} looks at who is left, and stays.", "{Who} is alone now, and {his} nerve holds."],
      steady: ["{Who} finds {his} courage again.", "{Who} shakes off the fear {at}.", "The fear goes out of {who}. {He} turns back to you."],
      backs: ["{Who} backs away from you {at}.", "{Who} gives ground, one step, then another.", "{Who} puts distance between you."],
      cower: ["{Who} will not come near you.", "{Who} stays where {he} is, breathing fast.", "{Who} looks for a way round you {at}."],
      f_hide: ["{Who} goes out of sight {at}.", "One moment {who} is there, then {he} is not.", "You lose {who} behind {noun}."],
      f_hide_no: ["{Who} tries to slip away {at}. You see it well enough.", "{Who} moves round you, but your eyes stay on {him}."],
      f_seen: ["You see {who} creep in {at}, and {he} knows.", "{Who} thought you had not noticed. You look straight at {him}."],
      f_wait: ["{Who} waits and does not come closer.", "{Who} stays {at} and lets you come.", "{Who} has time."],
      f_guard: ["{Who} raises {parry} and waits.", "{Who} covers up {at}.", "{Who} gives you nothing to aim at."],
      f_aim: ["{Who} takes a breath and aims.", "{Who} holds still {at}. This will be a hard one."],
      f_loose: ["{Who} breaks out of your hold {at}.", "{Who} heaves, and your grip is gone."],
      f_loose_no: ["{Who} fights your hold and stays held.", "{Who} throws {himself} about {at}. You hang on."],
      f_stand: ["{Who} gets back to {his} feet.", "{Who} is up again {at}."],
      f_lost: ["{Who} does nothing at all {at}.", "{Who} stands there, lost.", "{Who} cannot act, not in this turn."],
      f_douse: ["{Who} rolls on the ground {at} until the fire is out.", "{Who} beats out the flames with both hands."],
      f_look: ["{Who} searches for you {at}.", "{Who} turns {his} head, slowly."],
      f_found: ["{Who} finds you.", "{Who} looks right at your hiding place."],
      f_bind: ["{Who} ties a strip of cloth around the wound.", "{Who} presses a hand on the wound until it stops."],
      f_pick: ["{Who} picks {dropped} up again {at}.", "{Who} dives for {dropped} and has it back."],
      bleed_foe: ["{Who} bleeds {at} and loses {dmg}.", "The wound costs {who} {dmg}.", "There is blood {at}, and it is not yours: {dmg} lost."],
      burn_foe: ["{Who} still burns: {dmg} lost.", "The fire takes {dmg} from {who}."],
      cold_foe: ["The cold bites deeper into {who}: {dmg} lost.", "{Who} is stiff with frost and loses {dmg}."],
      choke_foe: ["{Who} cannot breathe and loses {dmg}.", "You feel {who} weaken in your arms: {dmg} lost."],
      limp: ["{Who} goes limp in your arms.", "{Who} stops struggling."],
      falls: ["{Who} falls {at} and does not rise.", "{Who} goes down for good.", "That was the last of it. {Who} is dead.", "{Who} sinks to the ground {at} and lies still."],
      taken: ["You turn your hand at the last moment. {Who} drops, alive.", "The flat of it catches {who} on the temple. {He} will wake with a headache.", "{Who} goes down {at} and breathes on."],
      other: ["{Who} is out of it. {Who2} is still here.", "One less {at}. {Who2} is not done with you."],
      turn_to: ["You turn to {who}.", "Your eyes go to {who} now.", "Now you mean {who}."],
      flee: ["You run from {who}, and nobody follows.", "You get clear {at}.", "You turn and run until you cannot hear {who}."],
      shield: ["You pull {who} into the way of the blow.", "The blow meant for you finds the one you hold."],
      wrong: ["You are gone, and the blow goes on into {who2}: {dmg} lost.", "{Who} hits {who2} in your place for {dmg}."],
      limit: ["Neither of you can go on. {Who} is worse off, and backs away.", "Too many rounds {at}. {Who} gives ground first."],
      own_win: ["It works. {Who} is open to you now.", "{Who} did not see that coming {at}.", "It goes the way you meant, and {who} is off guard.", "For a moment {who} does not know what to do."],
      own_big: ["It works, and {who} is beside {himself}.", "Nobody does a thing like that, thinks {who}. You just did.", "It is big, it is loud, and {who} has no answer to it."],
      own_loss: ["{Who} is not fooled {at}.", "It does not work. {Who} is still there.", "{Who} does not even slow down.", "A fine idea {at}. {Who} did not agree."],
      roar: ["You roar like thunder {at}, and everything stops for a moment.", "Your roar rolls over {noun}. Nobody dares to move at once."],
      bargain: ["{Who} holds up a hand {at}. {He} wants to talk terms.", "{Who} steps back and offers you a bargain.", "Enough, says the face of {who}. {He} has something to offer."],
      bargain_yes: ["You nod, and {who} lowers {blade}.", "You take the bargain. {Who} breathes again."],
      bargain_no: ["You shake your head. {Who} swallows and goes on.", "No bargain. {Who} is afraid of you now."],
      disarm: ["{Arm} catches the hand of {who}. {Dropped} is on the ground.", "You strike the arm {at}, and {who} drops {dropped}.", "One turn of the wrist, and {who} has empty hands."],
      disarm_far: ["You send {dropped} flying {at}. Nobody will find it soon.", "You knock {dropped} away, far out of reach."],
      feint: ["You look left and mean right. {Who} looks left.", "{Who} takes the bait and guards the wrong side."],
      feint_no: ["{Who} does not fall for it.", "{Who} watches your feet, not your hands."],
      name: ["You step into the light and say your name. {Who} hears it.", "You tell {who} who you are, face to face.", "You show {who} your face {at}, and you say your name."],
      dial_2: ["Nobody is watching {who} any more.", "The one who gives the orders is far from here, and {who} knows it."],
      dial_3: ["{Who} sees that one of them has refused.", "If one can say no, so can {who}."],
      order_holds: ["The order is stronger, for now.", "{Who} thinks about it {at}, and obeys.", "{Who} heard you. {He} heard the order too."],
      hesitates: ["{Who} stops and looks at {blade}. {He} hesitates.", "The order sticks in the throat of {who}. {He} does nothing for a turn."],
      changes: ["{Who} turns round {at}. {He} is on your side now.", "{Who} has chosen, and it is not the one who gives orders."],
      lays_down: ["{Who} puts {blade} down. No order is worth this.", "{Who} is done obeying, and steps out of the fight."],
      give: ["You drop your hands. {Who} does not strike.", "You give up {at}. {Who} keeps an eye on you.", "You say the word, and the fight stops."],
      gone: ["Nobody here stands in your way.", "It is over {at}.", "You stand alone {at}."],
      down: ["You have no Health Points left, and nobody here will bind your wounds.", "You go down {at}, and the light goes with you.", "You fall, and {who} looks down at you."]
    },
    // ---- what people say in a fight: one short line a round at most. The first list is for anyone, the others by the trait of the person
    speech: {
      begin: { any: ["That is far enough.", "You should have stayed home.", "I do not want to do this. I will.", "Last chance.", "You picked the wrong day."], Emotional: ["Stay back! Stay back!", "Do you know what you did to us?", "I cannot let you pass. I cannot."], "Free-thinking": ["We could both just go home, you know.", "Nobody pays me enough for this.", "Give me one good reason to stop."], Indoctrinated: ["You were told. We were told.", "There is an order, and it has your name on it.", "It is written what happens to people like you."] },
      hurt: { any: ["That will cost you.", "Lucky.", "Is that all?", "I have had worse from my mother."], Emotional: ["You cut me!", "Stop it! Stop it!", "Look what you did!"], "Free-thinking": ["All right, you can fight.", "I felt that one. Well done.", "This is getting expensive."], Indoctrinated: ["Pain is nothing.", "It changes nothing.", "We were told it would hurt."] },
      low: { any: ["I can still stand.", "Not here. Not like this.", "Come on, then. Finish it."], Emotional: ["I want to go home.", "Please."], "Free-thinking": ["I have done the sum. I do not like it.", "One of us is making a mistake."], Indoctrinated: ["Somebody else will stand here after me.", "You cannot stop all of us."] },
      hits: { any: ["There.", "Stay down.", "You were warned.", "And there is more."], Emotional: ["That is for all of it!", "I did not want to!"], "Free-thinking": ["Nothing personal.", "You could still leave."], Indoctrinated: ["As ordered.", "Kneel, and it stops."] },
      winning: { any: ["You should sit down.", "One more and it is over.", "Say the word, and I stop."], Emotional: ["Just stop fighting!", "Why do you not stay down?"], "Free-thinking": ["Think about it. I would.", "Walk away while you can walk."], Indoctrinated: ["It ends the way it was said.", "You have lost. Say it."] },
      refuse: { any: ["No.", "Save your breath.", "Say it to somebody else.", "Too late for that."], Emotional: ["I am not listening!", "You are lying. You are all lying."], "Free-thinking": ["Nice try.", "I have heard that one before."], Indoctrinated: ["I am not allowed to hear that.", "Words. We were warned about words."] },
      accept: { any: ["Fair enough.", "We never met.", "Go. Before I think about it."], Emotional: ["Thank you. Thank you.", "I never wanted this."], "Free-thinking": ["Now that is a sensible person.", "Good. I hate the smell of blood."], Indoctrinated: ["They must not hear of this.", "I will say you got away."] },
      yield: { any: ["Enough. Enough.", "You win. Let me go home.", "I yield. Put it down.", "All right! All right."], Emotional: ["Do not hurt me!", "I give up! Please!"], "Free-thinking": ["Fine. I know when to stop.", "I yield. No hard feelings, I hope."], Indoctrinated: ["I yield. They will not forgive me.", "Do what you like. I am done."] },
      bargain: { any: ["Wait. Let us talk about this."], "Free-thinking": ["Wait. I know things. Let me walk.", "Let me go, and you never saw me.", "There is a better end to this, for both of us."] },
      disarmed: { any: ["My hand!", "That was mine.", "Give me that back."], Emotional: ["No! No, no, no."], "Free-thinking": ["Well. That is awkward."], Indoctrinated: ["I do not need it."] },
      order: { any: ["I was told to.", "Do not say your name. It makes it harder.", "If I do not, they will."], Emotional: ["You do not know what they do to us."], Indoctrinated: ["The order is the order."] },
      leader: { any: ["What do we do now?", "They said it would be easy.", "That was not the plan."], Indoctrinated: ["That cannot happen. We were told it cannot happen."] }
    },
    // the lines of an ability where the foe is a person
    useFolk: {
      a_win: ["{Ability} strikes home. {Who} loses {dmg} Health Points.", "{Ability} catches {who} {at}: {dmg} lost.", "You aim {ability} at {who}, and it lands for {dmg}.", "{Who} meets {ability} head on and loses {dmg}.", "{Ability} does its work. {Who} staggers, {dmg} the worse.", "No cover {at} is enough: {ability} costs {who} {dmg}.", "{Who} sees {ability} too late. {He} loses {dmg}."],
      a_loss: ["{Ability} goes wide of {who}.", "{Who} is quicker than {ability}.", "{Ability} breaks on {who} and leaves no mark.", "You send {ability} at {who}. It finds nobody.", "{Who} shakes off {ability}.", "{Ability} comes a moment late, and {who} is gone from there.", "{Who} turns, and {ability} goes by."],
      b: ["{Ability} closes the worst of it. You stand easier {at}.", "You feel {ability} work. The pain lets go.", "Breath by breath, {ability} puts you back together.", "The bleeding stops. {Ability} has done that.", "{Ability} is warm, then quick, then done. You are better.", "You use {ability}, and your hands stop shaking.", "{Who} hurt you. {Ability} takes some of that back."],
      c_set: ["{Ability} is ready, and {who} does not like it.", "You set {ability} between yourself and {who}.", "With {ability}, you stand differently {at}.", "{Ability} changes the shape of this fight.", "{Who} slows for a moment. {He} has noticed {ability}.", "You trust {ability}, and turn to {who}.", "{Ability} takes hold. Now let {who} come."],
      c_win: ["{Ability} takes hold of {who}.", "{Who} has no answer to {ability}.", "It works: {ability} is on {who} now.", "{Who} falters {at}. {Ability} has {him}.", "{Ability} finds the weak place in {who}.", "{Who} fights {ability}, and loses.", "You see it in the eyes of {who}: {ability} works."],
      c_loss: ["{Who} shrugs off {ability}.", "{Ability} finds nothing to hold on {who}.", "{Who} does not even slow. {Ability} fails.", "You try {ability}. {Who} will not have it.", "{Ability} slips from {who} like water.", "{Who} is stronger than {ability} this time.", "Nothing. {Who} comes on through {ability}."],
      skip: ["{Who} does not get a blow in this round.", "This time no blow comes from {who}.", "{Who} cannot strike back, not yet.", "The blow of {who} never reaches you."],
      self: ["{Who} strikes, and hits {himself} for {dmg}.", "Confused, {who} turns {blade} on {himself}: {dmg} lost."],
      back: ["{Who} feels {dmg} of that blow too.", "Half of the wound goes home: {dmg} to {who}."],
      drain: ["What {who} lost, you gain.", "The strength of {who} runs into you."],
      yields: ["{Who} looks at you once more, then gives up.", "{Who} has seen enough of you. {He} yields.", "All fight goes out of {who}."],
      save: ["That should have been the end. {Ability} says otherwise.", "You ought to fall here. {Ability} keeps you standing.", "{Who} thinks it is over. {Ability} is not done.", "{Ability} holds you up, by a thread."],
      e_call: ["You call on {ability} for the next thing you do.", "{Ability} will help here, if you use it soon.", "This is a place for {ability}.", "{Ability} gives you an idea about {who}.", "With {ability}, the odds {at} look better.", "{Who} does not know about {ability}. You do."],
      e_win: ["{Ability} made the difference {at}.", "Without {ability} it would have gone worse.", "You did it with {ability}, and {who} saw too late.", "That was {ability} at work.", "With {ability}, it went your way.", "{Who} was ready for you, not for {ability}.", "You owe this one to {ability}."],
      e_loss: ["Not even {ability} was enough {at}.", "{Ability} helped, but not enough.", "You had {ability}. {Who} had the luck.", "With {ability} or without it, this was lost.", "{Ability} is spent, and nothing came of it.", "You trusted {ability}, and it let you down this time.", "{Who} got past {ability} as well."]
    },
    // where a fight that stands alone happens: [the thing, where], by the ground; three ways to say it, taken in turn
    spots: {
      mountain: [["the slope", "on the slope"], ["the loose stones", "among the stones"], ["the path", "on the path"]], hills: [["the hillside", "on the hillside"], ["the path", "on the path"], ["the wet grass", "in the grass"]], plain: [["the open ground", "in the open"], ["the flat ground", "out here"], ["the dust", "in the dust"]],
      forest: [["the trees", "under the trees"], ["the roots", "between the roots"], ["the wet leaves", "in the leaves"]], coast: [["the shore", "on the shore"], ["the stones", "by the water"], ["the sand", "in the wet sand"]], sea: [["the edge", "at the water"], ["the wet planks", "on the planks"], ["the edge", "by the edge"]], river: [["the bank", "on the bank"], ["the stones", "by the river"], ["the reeds", "in the reeds"]],
      desert: [["the sand", "in the sand"], ["the hot ground", "in the heat"], ["the dust", "in the dust"]], marsh: [["the mud", "in the mud"], ["the reeds", "in the reeds"], ["the black water", "by the water"]], ice: [["the ice", "on the ice"], ["the snow", "in the snow"]],
      narrow: [["the narrow way", "in the narrow way"], ["the wall", "against the wall"], ["the gap", "in the gap"]], high: [["the edge", "at the edge"], ["the drop", "above the drop"], ["the ledge", "on the ledge"]], inside: [["the floor", "in here"], ["the wall", "by the wall"], ["the door", "near the door"]], any: [["the ground", "right here"], ["the space between", "where you stand"], ["the ground", "close by"]]
    },
    counting: ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"],
    // ---- armour worn without its Proficiency: said when a fight begins
    bare: "You wear armour you never trained in: 5 less on attacks, Evade and hiding.",
    // ---- a fight
    fight: {
      start: ["You close with the {beast}. The fight begins.", "The {beast} turns to face you. There is no more hiding.", "You attack. The {beast} meets you."],
      hit: ["Your blow lands. The {beast} loses {dmg} Health Points.", "You hit the {beast} for {dmg}.", "You strike true: {dmg} to the {beast}."],
      miss: ["Your blow misses the {beast}.", "The {beast} turns your blow aside.", "You strike, and the {beast} is not there."],
      foe_hit: ["The {beast} hits you. You lose {dmg} Health Points.", "The blow of the {beast} lands: {dmg} to you.", "The {beast} strikes you for {dmg}."],
      foe_miss: ["The {beast} strikes and misses you.", "You avoid the blow of the {beast}.", "The {beast} attacks, and you are not there."],
      guard: ["You hold your guard and watch the {beast}.", "You do not strike; you defend.", "You keep your guard up and wait."],
      flee: ["You run from the {beast}. It lets you go.", "You break off the fight and get clear.", "You turn and run; the {beast} does not follow far."],
      foe_down: ["The {beast} falls and does not rise.", "The {beast} is beaten.", "That was the last blow: the {beast} is down."],
      foe_yields: ["After {rounds} rounds the {beast} is worse hurt than you. It backs away.", "The {beast} has had enough and gives ground.", "The {beast} breaks off first, bleeding more than you."],
      you_yield: ["After {rounds} rounds you are worse hurt than the {beast}. You back away.", "You cannot win this fight today, and you give ground.", "You break off first; the {beast} has hurt you more."],
      down: ["You have no Health Points left. You fall.", "The last blow takes all you had. You go down.", "You fall, and you do not get up."],
      own_win: ["It works. The {beast} does not strike this round.", "The {beast} did not see that coming. No blow falls on you.", "It works, and the {beast} hesitates. It does not strike.", "The {beast} gives you the moment you wanted. It does not strike.", "For once the {beast} has no answer {at}. Its blow never comes.", "It goes the way you meant. The {beast} holds back."],
      own_clean: ["It works better than you hoped. The {beast} is lost for a moment.", "The {beast} has no idea what to do about that. It does not strike.", "All at once the fight {at} is yours. The {beast} does not strike.", "It is perfect. The {beast} stands there and does nothing.", "Nothing could have gone better. The {beast} forgets to strike.", "The {beast} reels, and for one round it does nothing at all."],
      own_loss: ["The {beast} is not fooled, and it comes on.", "It does not work, and the {beast} comes at you.", "The {beast} shrugs it off and moves in.", "It fails, and now the {beast} has its chance.", "You lose the moment {at}. The {beast} does not.", "It was worth a try. The {beast} attacks anyway."],
      own_open: ["Your next blow takes the higher of two dice.", "You have an opening: your next blow rolls two dice, and the higher counts.", "It leaves itself open. Roll two dice for your next blow and keep the higher."],
      round: ["Round {round} of {rounds}."]
    },
    // ---- Allure: how a place takes you on sight, before a word. The beast of the zone stays for the encounter, whatever comes of it
    allure: {
      title: "How the place sees you",
      scene: ["Nobody has spoken yet. {zone} will judge you by the look of you.", "In a moment the locals will see you, and so will the {beast}.", "You stop just outside {zone}. Nobody has seen you yet.", "Before a word is said, {zone} makes up its mind about people."],
      home: ["Your own people live here: you roll two dice and keep the higher.", "The faces here are like yours. Roll two dice and keep the higher.", "These are your people, and it shows: two dice, the higher kept."],
      strange: ["No one here has a word for what you are. They will love you or fear you.", "This place has never seen your kind. There will be no middle ground.", "They have never seen anyone like you here, not even in stories."],
      helm: ["Your closed helm comes off first: they want to see a face.", "You take off your closed helm and carry it under your arm."],
      ask: ["Do you meet them with Charisma, with Conviction, or not at all?", "What do they see first: your charm, your certainty, or nothing?", "Will you please them, convince them, or slip past them?"],
      slip: ["You go around the back. {zone} never knows you came in.", "You keep to the shadows, and nobody in {zone} looks up.", "You come in behind a loaded cart, and no head turns.", "Nobody sees you enter, so nobody makes up their mind about you.", "You wait until every back is turned {at}, and walk in."],
      admired: ["{zone} is glad of you at first sight, and even the {beast} gives you room.", "Heads turn {at}, and every face is smiling. The {beast} keeps its distance.", "A door opens before you knock. The {beast} looks away first.", "The locals cheer as if you had already won. The {beast} dislikes the noise.", "Someone runs ahead to tell all of {zone} that you are here.", "They make way for you {at}, and the {beast} watches without a sound.", "An old woman takes both your hands. In {zone} she decides who is good."],
      helper: ["A helper joins you: your next roll here takes the higher of two dice.", "Someone who knows {noun} goes with you. Roll two dice next time and keep the higher.", "A young local will show you the way. On your next roll, keep the higher of two dice."],
      welcome: ["{zone} takes you as you are. Someone nods, and the {beast} only looks up.", "The locals greet you {at} as they would a neighbour.", "You look like someone who pays and leaves in peace. {zone} is content with that.", "A local makes room for you and points out the {beast}.", "Nobody reaches for a stick when you come. In {zone} that is a welcome.", "They return your greeting, and the {beast} takes no notice.", "Someone offers you water {at}. The {beast} has seen worse than you."],
      stranger: ["{zone} does not know what to make of you. Eyes follow you from every side.", "The talk stops when you come. The {beast} keeps one eye on you.", "They watch your hands {at}, and nobody turns their back on you.", "Nobody returns your greeting. The locals wait for you to move on.", "You are a stranger {at}, and everyone makes sure you know it.", "Every price in {zone} goes up when you arrive. The {beast} counts your steps."],
      talk: ["A wrong story about you goes round, and they believe it.", "They have heard something about you. It is false, and it sticks.", "Someone swears you were here before, and up to no good. You never were."],
      affront: ["{zone} takes offence before you open your mouth.", "Something about you insults them. A stone flies, and the {beast} hears it land.", "The locals spit when they see you, and the {beast} raises its head.", "You could not have made a worse entrance {at}.", "One look at you, and every door in {zone} is shut.", "They take you for an insult, and the {beast} takes you for worse."],
      rude: {
        Charger: ["The Charger runs straight at the spot where you stood a moment ago.", "The Charger lowers its head and chases you off the path.", "The Charger stamps, and its whole herd turns to stare at you."],
        Prowler: ["The Prowler starts to follow you, always one step out of sight.", "The Prowler leaves something dead on your path. It is a message.", "The Prowler circles you once, close enough for you to hear it breathe."],
        Juggernaut: ["The Juggernaut hits the wall, and dust falls on your head.", "The Juggernaut pushes a great stone across the way you came.", "The Juggernaut roars until your ears ring."],
        Herbivore: ["The herd turns its back on you and stamps the path to mud.", "The herd crowds you off the path, one slow shoulder at a time.", "The herd bolts, and everyone here knows whose fault it is."],
        Ambusher: ["The Ambusher snaps at your heel and is gone again.", "The Ambusher moves its hiding place closer to your path.", "The Ambusher learns your step, and settles down to wait for it."],
        Scavenger: ["The Scavengers go through your pack while you watch.", "The Scavengers gather around you, as if you were already dead.", "The Scavengers take your supper and eat it in front of you."]
      },
      rude_other: ["The {beast} shows you all of its teeth."],
      wonder_admired: ["They have no word for you, so they make one up, and it is kind.", "All of {zone} comes out to see you. Somebody asks if you are real.", "Children walk behind you {at}. The {beast} backs away from what it cannot name.", "All work stops {at}. They look at you the way people look at a first snow.", "They bring you the best chair in {zone}, and stand around it."],
      nerve: ["They fear what they cannot name. Now it is your nerve against that of the {beast}.", "A cry goes up, and the {beast} comes to look. Hold its eyes.", "Hands reach for stones. The {beast} is the first to come close."],
      cowed: ["The {beast} meets your eyes, drops its head and kneels.", "The {beast} takes one more step, thinks better of it, and runs.", "The {beast} gets out of your sight and hides. The stones are put down.", "The {beast} bows low {at}. The people see it and lower their hands.", "The {beast} turns and is gone. Nobody {at} wants to be braver than that."],
      calm: ["It will be back, but {zone} stays quiet for now.", "Its courage will return soon enough. The place has not stirred.", "It will not stay so meek, but nothing else in {zone} has moved."],
      wonder_affront: ["They have no word for you, so they use the one for monsters.", "Someone screams, and all of {zone} is against you at once.", "You are the worst thing anyone has seen {at}, and the {beast} does not blink.", "They take you for a bad dream, and throw whatever is at hand."],
      rumour: ["You are told what travellers say of {zone}: \u201c{rumour}\u201d", "A local laughs at the talk: \u201c{rumour}\u201d", "Someone warns you of a false tale: \u201c{rumour}\u201d"],
      recall: {
        admired: ["{zone} took to you at first sight.", "In {zone} they were glad of you before you spoke.", "They still talk in {zone} of the day you walked in."],
        cowed: ["In {zone} the {beast} gave way at the sight of you.", "The {beast} of {zone} will not forget your face."],
        affront: ["{zone} took you for an insult at first sight.", "In {zone} they shut their doors before you spoke.", "In {zone} they still scare children with your face."]
      }
    },
    // ---- the rumour (told once in a game, then shown false after the first roll in that place) and the safe corner (when you are hurt, or the place warns)
    rumour: {
      // what the rumour says of each tenant (0 to 4, in the order of the table of who lives where)
      said: ["They say a herd and its Charger hold this place.", "They say Prowlers hold this place.", "They say an Ambusher holds this place.", "They say a Juggernaut holds this place.", "They say Scavengers hold this place."],
      told: ["On the way here you heard a rumour: \u201c{rumour}\u201d", "A traveller warned you about {zone}: \u201c{rumour}\u201d", "People talk about {zone}. The talk goes: \u201c{rumour}\u201d"],
      wrong: ["The rumour was wrong: the {beast} holds {zone}, and nothing else.", "So much for the rumour. It is the {beast} that holds {zone}.", "Now you know the rumour was false. Only the {beast} rules here."]
    },
    safe: {
      hurt: ["You are hurt, so you look for a safe corner. There is one, well hidden.", "Hurt as you are, you note the one safe corner of {zone}.", "You find one safe corner in {zone}, away from the easy shelter."],
      warn: ["If things get worse, there is one safe spot in {zone}. It is not where most would hide.", "You mark the one safe corner of {zone}, in case you need it.", "One spot in {zone} is safe. You keep it in mind."]
    },
    // ---- one saying for an encounter, about its scene: by the beast, by the objective or by the pressure
    saying: {
      beast: {
        Charger: ["The herd is only as calm as its guard.", "Who guards many cannot chase one for long.", "The Charger runs straight. The clever foot steps aside."],
        Prowler: ["Who hunts unseen forgets to look behind.", "The Prowler watches every road but the one behind it.", "Where the birds go quiet, walk softly."],
        Ambusher: ["Who waits in hiding has not eaten yet.", "The patient hunter is still a hungry one.", "A clean path is a question. Answer it slowly."],
        Juggernaut: ["The Juggernaut owns the pit. It does not own the dark.", "What cannot be moved can be walked around.", "The strongest wall still has one door."],
        Scavenger: ["Who comes after the fight has never won one.", "Scavengers follow death. They do not lead it.", "Where bones lie, patience has already eaten."]
      },
      objective: {
        Recovery: ["A thing taken is only a thing not yet taken back.", "To carry off, first arrive.", "What is kept {at} waits for a steady hand."],
        Protection: ["A guard wins by still being there at dawn.", "To hold a place, first stop leaving it.", "The wall does not chase; it stands."],
        Investigation: ["The ground tells the truth to those who read slowly.", "A track is a sentence. Read it to the end.", "The answer is patient. Be more so."],
        Elimination: ["End a danger once, or meet it twice.", "A threat left half done comes back whole.", "Strike to finish, or do not strike."],
        Escape: ["The way out is the way in, walked backwards.", "Leave first. Be proud later.", "Who gets out alive may come back wiser."],
        Negotiation: ["A word given costs less than a blow, and lasts longer.", "Two who talk are not yet two who fight.", "Offer first what you can afford to lose."]
      },
      pressure: {
        "limited time": ["A short day teaches quick hands.", "The sun does not wait for the careful."],
        "environmental hazards": ["Trust the ground only after it has held you.", "The land was here first, and it knows it."],
        "moral dilemmas": ["The easy road is short, and ends badly.", "Choose who pays, or the choice is made for you."],
        "political consequences": ["A deed done in a corner is told in a hall.", "The great have long ears."],
        "magical instability": ["Loose magic obeys no one, least of all the hasty.", "Where the rules change, walk slowly."],
        "resource depletion": ["An empty pack makes a short plan.", "Spend the last torch on the right door."],
        "innocent bystanders": ["A blow has more than one landing place.", "Mind who stands behind the one you strike."],
        "escalating reinforcements": ["One enemy today is three tomorrow.", "Finish before the friends of the {beast} arrive."]
      }
    },
    // ---- the eight endings: the first word names the ending; then two moments of this game are recalled
    end: {
      triumph: ["Triumph. You met {matter} with force, and force was enough.", "Triumph. What stood against you is beaten, and {matter} is settled.", "Triumph. You fought your way through and won.", "Triumph. {Matter} ends here, by your hand."],
      revelation: ["Revelation. You now understand {matter}, from start to end.", "Revelation. The truth behind {matter} is in your hands.", "Revelation. You saw through it all; nothing about {matter} is hidden now.", "Revelation. You won by knowing, not by striking."],
      sacrifice: ["Sacrifice. {Matter} is settled, and it cost you nearly everything.", "Sacrifice. You paid for this with your own blood.", "Sacrifice. The task is done. You are in no state to enjoy it.", "Sacrifice. You gave more than you kept, and it was enough."],
      defeat: ["Defeat. {Matter} goes on, and you could not stop it.", "Defeat. This time the trouble was stronger than you.", "Defeat. You tried, and it was not enough.", "Defeat. {Matter} has beaten you."],
      escape: ["Escape. You did not settle {matter}, but you got away alive.", "Escape. You leave with your life and little else.", "Escape. {Matter} is still out there, and so are you.", "Escape. You ran, and running saved you."],
      transformation: ["Transformation. You settled {matter}, but the land was changed for good on the way.", "Transformation. A place broke loose because of you, and nothing there is as it was.", "Transformation. You finished the task and changed the land in doing it.", "Transformation. {Matter} is over. So is the old shape of this country."],
      negotiation: ["Negotiation. {Matter} ends in an agreement, and the agreement holds.", "Negotiation. You talked it through, and nobody had to fall.", "Negotiation. Words settled what blows could not.", "Negotiation. Each side gave something, and {matter} is closed."],
      "uncertain survival": ["Uncertain survival. You are alive, but {matter} is only half settled.", "Uncertain survival. Some things held and some did not.", "Uncertain survival. You walk away, and the tale is not finished.", "Uncertain survival. You lived. Whether you won is not yet clear."]
    },
    recall: {
      held: ["In {zone} you chose to {act}. It worked.", "Back in {zone}, you chose to {act}. It worked."],
      lost: ["In {zone} you tried to {act}. It failed.", "Back in {zone}, you tried to {act}. It failed."],
      pow_held: ["In {zone} you used {ability}, and it worked.", "Back in {zone}, {ability} was all you needed."],
      own_held: ["In {zone} you made your own move: {own} It worked.", "Back in {zone}, you made your own move: {own} It worked."],
      own_held_plain: ["In {zone} you made your own move, and it worked.", "Back in {zone}, your own move worked."],
      own_lost: ["In {zone} you made your own move: {own} It failed.", "Back in {zone}, you made your own move: {own} It failed."],
      own_lost_plain: ["In {zone} you made your own move, and it failed.", "Back in {zone}, your own move failed."],
      fell: ["In {zone} you fell to the {beast}.", "It ended in {zone}, under the {beast}."]
    },
    tally: ["You held {won} of the {of} tasks.", "Of the {of} tasks, you held {won}."]
  };
  if (typeof module !== 'undefined') module.exports = T; else root.PLAYTEXT3MC = T;
})(typeof window !== 'undefined' ? window : globalThis);
