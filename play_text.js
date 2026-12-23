/* 3MC - play solo: the phrase bank of the first game master (DRAFT).
   Every moment has at least four ways to be told. A variant is chosen by a NAMED draw from the seed,
   so the same seed tells the same tale. Words in {braces} are filled from the campaign of the seed.
   No lore is written here: names, places and history come from the campaign only. */
(function (root) {
  const T = {
    // ---- the opening, sentence by sentence
    open_era: [
      "This is the {era}. The people of the place: {people}. You are {name}. Try to keep it that way.",
      "The {era}. Around you: {people}. You are {name}, which is about all you can be sure of.",
      "You are {name}, somewhere in the {era}, among {people}. It could be worse. It will try.",
      "The age: the {era}. The neighbours: {people}. You: {name}. Good. Everyone is here."
    ],
    open_tone: [
      "What lies ahead is {atone}.",
      "Call it {atone}; the campaign does.",
      "On paper this is {atone}. Paper has been wrong before.",
      "Expect {atone}, more or less."
    ],
    open_land: [
      "The land looks {looktone}; the buildings are {arch} in style. The weather is {weather}, and underfoot you have {soil}. As places go, this one is {order} and {heart}.",
      "Look around: {arch} walls, a {looktone} air, {weather} skies, {soil} under your boots. By temper the place is {order} and {heart}.",
      "The buildings are {arch}, the mood of the land is {looktone}, the weather {weather}. You walk on {soil}. The place itself runs {order} and {heart}.",
      "{arch} roofs. {Weather} weather, to put it kindly. {Soil} underfoot. The whole of it feels {looktone}. Its temper: {order}, {heart}."
    ],
    open_history: [
      "History left something here: {history}. People still step around it.",
      "What history left behind: {history}. Nobody has tidied it up.",
      "Ask anyone what happened here and you get the same answer: {history}.",
      "The past is not done with this place. Its mark: {history}."
    ],
    open_start: [
      "It starts at {start}, a name that means {startmeaning}. The kind of start, as the manual puts it: {startarea}.",
      "You begin at {start} ({startlang}: {startmeaning}). As beginnings go: {startarea}.",
      "The first page finds you at {start}, which is to say {startmeaning}. In the manual's words: {startarea}.",
      "{start}. It means {startmeaning}, and it is where you are standing. The start, as written: {startarea}."
    ],
    open_hook: [
      "Then the hook, {hookwho}: {hook}. That is how it begins.",
      "And the hook, {hookwho}: {hook}. You could walk away. You do not.",
      "What pulls you in, {hookwho}: {hook}. It always starts small.",
      "The hook comes {hookwho}: {hook}. So much for a quiet day."
    ],
    // ---- a zone
    arrival: [
      "You come to {zone}, which means {meaning} in {lang}. The ground: {ground}. The mood: {mood}.",
      "{zone}. The name is {lang} for {meaning}. What you get is this: {ground}. It feels {mood}.",
      "The road gives you {zone} ({lang}: {meaning}). Under and around you: {ground}. The air of the place is {mood}.",
      "Next, {zone}. In {lang} that is {meaning}. You see the ground first: {ground}. The mood is {mood}, for now."
    ],
    back: [
      "You know this ground. It remembers you too: the clock stands at {ticks} of {max}.",
      "You have been here before, and nothing here has forgotten. The clock: {ticks} of {max}.",
      "Back where you have already been. The clock kept your place: {ticks} of {max}.",
      "You have walked this before. The count still stands at {ticks} of {max}."
    ],
    tenant: [
      "The signs: {signs}. {tenant} {hold} this ground.",
      "Read the signs: {signs}. That means {ltenant}. Whoever is home has seen you first.",
      "You notice the signs before the tenant: {signs}. The tenant: {ltenant}.",
      "{tenant} {hold} the place. The signs said so: {signs}."
    ],
    rumour: [
      "The rumour on the road: “{rumour}” Rumours here have a poor record.",
      "“{rumour}” So the story goes. The story has been wrong before.",
      "People will tell you this: “{rumour}” People will tell you anything.",
      "You were told: “{rumour}” Keep it in mind. Do not bet on it."
    ],
    safe: [
      "Somewhere here is a safe square: {safe}.",
      "There is a place to breathe on this ground. The card says: {safe}.",
      "A safe square exists: {safe}. Finding it is your business.",
      "Safe ground here: {safe}. Which rules out the one you were looking at."
    ],
    // ---- the objective of an encounter
    obj_Recovery: [
      "Your errand here is recovery: something is in the wrong hands, and you are to change that.",
      "Recovery. There is a thing here that should come back with you, and it is not lying around waiting.",
      "You are here to get something back. It was taken; now you take it the other way.",
      "The job: recover it. Whatever it is, somebody likes having it, which is the whole problem."
    ],
    obj_Protection: [
      "Your errand here is protection: something on this ground must still be standing when you leave.",
      "Protection. You are the wall today. Walls do not get to wander off.",
      "You are here to keep something safe. It cannot do that alone, or you would be elsewhere.",
      "The job: guard it. Nothing needs to be won, only not lost, which is harder than it sounds."
    ],
    obj_Investigation: [
      "Your errand here is investigation: there is a truth on this ground and it is not volunteering.",
      "Investigation. Somebody knows what happened here. You would like to be somebody.",
      "You are here to find out. The answers exist; they are simply not where anyone left them.",
      "The job: learn the truth of it. Start with what does not fit. Here, that is most of it."
    ],
    obj_Elimination: [
      "Your errand here is elimination: a threat stands on this ground, and it should stop doing that.",
      "Elimination. Something here has to end. It is unlikely to agree.",
      "You are here to remove a danger. It was here first, and it thinks that matters.",
      "The job: put an end to it. Clean, if you can. Done, if you cannot."
    ],
    obj_Escape: [
      "Your errand here is escape: this ground would like to keep you, and you decline.",
      "Escape. The plan has one step: be somewhere else. The ground has objections.",
      "You are here by mistake, and the task is to stop being here. Everything else is detail.",
      "The job: get out. Nothing to carry, nothing to prove, only the way through."
    ],
    obj_Negotiation: [
      "Your errand here is negotiation: a blow struck here would cost more than it buys.",
      "Negotiation. Somebody must agree to something. At the moment, nobody agrees to anything.",
      "You are here to settle it with words. Violence is on the table; you would like it to stay there.",
      "The job: come to terms. You want a yes. A sullen maybe would do."
    ],
    // ---- the pressure on an encounter
    press_limited_time: [
      "The pressure: limited time. Whatever you do, do it before it stops mattering.",
      "And there is no time. There never is; today it is official.",
      "Time is short. You can hear it leaving.",
      "The catch is the hour: this cannot wait, and it knows it."
    ],
    press_environmental_hazards: [
      "The pressure: the ground itself. It is not on your side, and it is not subtle about it.",
      "And the place is dangerous in its own right, before anyone in it lifts a claw.",
      "The land does half the work of your enemies here. Watch where you put your feet.",
      "The catch is the ground: every step is a question, and some answers hurt."
    ],
    press_moral_dilemmas: [
      "The pressure: a moral dilemma. The right way and the easy way have parted company.",
      "And there is no clean choice here. Each way through costs someone something.",
      "Whatever you do, you will have to live with it. That is the hard part.",
      "The catch is your conscience: it came along, and it has opinions."
    ],
    press_political_consequences: [
      "The pressure: political consequences. Somebody important will hear how this went.",
      "And people with long memories are watching. How you do it will matter as much as whether.",
      "Every move here will be told again later, to someone who was not here and will judge it anyway.",
      "The catch is who hears of it: do this badly and you will be explaining it for a year."
    ],
    press_magical_instability: [
      "The pressure: magical instability. The air hums in a way air should not.",
      "And the magic here is not holding still. Things happen twice, or not quite at all.",
      "Something unseen is fraying. You cannot mend it; you can only be quick.",
      "The catch is the magic: it is loose, and it does not care what you meant."
    ],
    press_resource_depletion: [
      "The pressure: you are running out. Of what? Check your pack; the answer is yes.",
      "And supplies are thin. Every try costs something you will not get back today.",
      "You have less than you came with, and you did not come with much.",
      "The catch is your pack: it is lighter than the job."
    ],
    press_innocent_bystanders: [
      "The pressure: bystanders. People who have nothing to do with this are standing right in it.",
      "And you are not alone here. Others are close, and none of them asked for this.",
      "There are people in the way. Not against you. Just there, which is worse.",
      "The catch is the crowd: whatever you break, mind who is under it."
    ],
    press_escalating_reinforcements: [
      "The pressure: reinforcements. The longer this takes, the more of them there are.",
      "And more are coming. They were always coming; now you can hear them.",
      "Every moment you spend here is spent by the other side too, and they spend it gathering.",
      "The catch is the count: it only goes up, and not in your favour."
    ],
    ask: [
      "Three ways past it: force, wits or words.",
      "You can break it, outthink it or talk to it. Choose.",
      "By force, by wits or by words. The ground waits to see which.",
      "Force, wits, words. Pick one and mean it."
    ],
    // ---- a win, by each way
    win_force: [
      "You go straight through with your {score}. It is not elegant. It works.",
      "Your {score} settles it. The ground gives before you do.",
      "You push; it breaks. Simple problems, simple answers.",
      "Force carries it. Something will need mending later. Not by you."
    ],
    win_wits: [
      "You find the way through with your {score}. It was there all along; these things usually are.",
      "Your {score} does the work. You see it, you take it, you are past.",
      "You read the ground right. Nobody notices until you are on the far side.",
      "It takes patience and your {score}, and then it is done."
    ],
    win_words: [
      "You talk, and it lands. Your {score} carries it; the trouble steps aside.",
      "The right words, in the right order. Your {score} is good for something after all.",
      "You make your case. It is not a great case, but it is enough.",
      "Whoever needed convincing is convinced. You did not expect that either."
    ],
    // ---- a clean win (by 10 or more), by each way
    clean_force: [
      "A clean win. One push and it is over.",
      "Flawless. Whatever stood there is not standing now.",
      "You hit it once, in the right place. That was all it needed.",
      "Clean through. The ground has stopped arguing."
    ],
    clean_wits: [
      "A clean win. Your {score} lays the whole place open; you pass as if you had the plans.",
      "Flawless. You see every trap before it sees you.",
      "You make it look easy. It was not, and nothing here will admit it.",
      "Clean through. You even find time to look around."
    ],
    clean_words: [
      "A clean win. By the end they are finishing your sentences, and agreeing with them.",
      "Flawless. You could have asked for more. Next time, ask for more.",
      "You speak; the trouble folds. Nobody here will remember being against you.",
      "Clean through. It turns out everyone wanted this settled. They only needed to be told."
    ],
    // ---- a loss, by each way
    loss_force: [
      "You push. The ground pushes back, harder.",
      "Your {score} was not enough. The ground has done this before.",
      "It does not break. You nearly do.",
      "Force fails you. It makes a great deal of noise doing so."
    ],
    loss_wits: [
      "You look for the way through and find the way back instead. Your {score} was not enough this time.",
      "You were sure of it. The ground was surer.",
      "A wrong turn, then another. You are no closer, and now it knows you are here.",
      "You miss what mattered. It did not miss you."
    ],
    loss_words: [
      "You speak. It goes badly. Your {score} has had better days.",
      "The words come out wrong, or right at the wrong moment. Nobody is moved.",
      "You make your case. It is heard, weighed and thrown back.",
      "Silence, then the wrong kind of answer."
    ],
    // ---- what follows
    held: [
      "That is settled. It shows you the next trouble at once, as these things do.",
      "Done, and the answer hands you a new question.",
      "One knot undone. There is another behind it.",
      "You have it. What you have points further on."
    ],
    held_last: [
      "And that was the last of them.",
      "Nothing stands behind this one. The chain ends here.",
      "The last knot, undone. There is no other behind it.",
      "That was the resolution. All that is left is what it made of you."
    ],
    again: [
      "The trouble is still here, wearing a new face. The road moves on another way.",
      "That way is worn thin now. Come at it from somewhere else.",
      "It costs you, and the trouble stands. Try it differently.",
      "Not that way, then. There are others."
    ],
    lost: [
      "Three tries, three doors shut. You leave without what you came for; the road goes on regardless.",
      "It is not going to happen here. You carry the loss on to the next place.",
      "You have run out of ways, though not of road. This one stays undone.",
      "Enough. The ground keeps this one. You keep walking."
    ],
    catalyst: [
      "It was getting predictable. So, of course: {catalyst}.",
      "You were settling into a habit. The world noticed: {catalyst}.",
      "Twice the same way, and the tale changes its mind: {catalyst}.",
      "Just when the pattern showed, this: {catalyst}."
    ],
    // ---- the hazard clock
    loud: [
      "A fight is loud. The clock takes a tick.",
      "Everything nearby heard that begin. One tick.",
      "Force has a price, paid at once: a tick on the clock.",
      "Noise travels. The clock moves a tick."
    ],
    tick: [
      "The clock takes a tick.",
      "It costs you a tick of the clock.",
      "One more tick against you.",
      "The clock moves. It only moves one way without help."
    ],
    warn: [
      "The clock reaches two. A warning anyone can feel: the place has noticed you.",
      "Two ticks. Something in the ground changes its mind about you.",
      "The second tick. The air goes tight, the way it does before weather.",
      "Two on the clock. Call it a polite warning. The next one will not be polite."
    ],
    hazard: [
      "The clock is full. The hazard comes, and the place moves one step worse. From here your dice come in pairs, and you keep the lower.",
      "The last tick. What was waiting stops waiting. Every roll you make here is now the worse of two.",
      "The clock runs out. The ground turns on you in earnest: two dice, keep the lower, until you are gone from here.",
      "Full. The hazard is here. Roll twice and keep the worse; that is the price of staying."
    ],
    calm: [
      "One wise act takes a tick off the clock.",
      "The place settles a little. One tick comes off.",
      "You leave it calmer than you found it: the clock drops a tick.",
      "Done well enough to quiet the ground. One tick less."
    ],
    // ---- a fight
    fight_start: [
      "You square up to the {beast}. It has done this more often than you have.",
      "The {beast} turns to face you. Now it is a fight.",
      "No more talking, if there was any. The {beast} comes on.",
      "You choose force. The {beast} seems content with that."
    ],
    hit: [
      "Your blow lands for {dmg}.",
      "You get through: {dmg} to the {beast}.",
      "A solid hit. {dmg}.",
      "It did not see that coming. {dmg}."
    ],
    miss: [
      "Your blow goes wide.",
      "The {beast} is not where you struck.",
      "You hit air, with conviction.",
      "No. It turns your blow aside."
    ],
    foe_hit: [
      "The {beast} hits you for {dmg}.",
      "It gets through: {dmg} to you.",
      "You take {dmg}. It was not gentle about it.",
      "{dmg}, straight to you. Noted."
    ],
    foe_miss: [
      "The {beast} strikes and misses.",
      "You are not there when it lands.",
      "Its blow finds nothing.",
      "It comes close. Close is free."
    ],
    guard: [
      "You hold your ground and watch it come.",
      "You guard. Let it tire itself.",
      "Weapon up, feet set. You wait.",
      "You give it as little to hit as you can."
    ],
    flee: [
      "You run. It is always allowed.",
      "You break off and go. Nobody will sing of it; you will be alive not to hear them.",
      "Out. The {beast} lets you leave.",
      "You leave the fight where it stands."
    ],
    foe_down: [
      "The {beast} goes down and stays there.",
      "That was its last. The {beast} is finished.",
      "It falls. The ground is quiet for the first time today.",
      "Done. The {beast} will trouble no one else."
    ],
    foe_yields: [
      "Neither of you has fallen, but it has had the worse of it. The {beast} gives ground.",
      "{rounds} rounds, and the {beast} has paid more for them than you. It backs away.",
      "It breaks off first. That counts.",
      "The {beast} decides you are not worth the rest of the day."
    ],
    you_yield: [
      "Neither of you has fallen, but you have had the worse of it. You give ground.",
      "{rounds} rounds, and it is still standing better than you are. You back away.",
      "You break off first. It lets you.",
      "You cannot win this today. You step back while you still can."
    ],
    down: [
      "Your Hit Points are gone. You go down.",
      "That was the last of you. The ground comes up to meet you.",
      "Nothing left. You fall.",
      "You are at nothing. It ends here."
    ],
    // ---- the eight endings
    end_triumph: [
      "Triumph. You came through {won} of {of} standing, and what stood against you is not standing now.",
      "Triumph. Not a tidy one; the ground will need time. But it is yours.",
      "Triumph. The hook that pulled you in, {hook}, is answered, and the answer was you.",
      "Triumph. They will tell it bigger than it was. Let them."
    ],
    end_revelation: [
      "Revelation. You know now what was under all of it, and knowing was the whole fight.",
      "Revelation. The truth was there the entire time, waiting for someone to look properly.",
      "Revelation. What began with {hook} ends with you understanding it. Few can say that.",
      "Revelation. You did not beat it. You saw through it, which lasts longer."
    ],
    end_sacrifice: [
      "Sacrifice. What you set out to hold is held, and it cost you nearly everything you walked in with.",
      "Sacrifice. The work stands. You are in no state to admire it.",
      "Sacrifice. You paid, in full, and the price bought what it was meant to.",
      "Sacrifice. Somebody had to. It was you."
    ],
    end_defeat: [
      "Defeat. The trouble was bigger than the day you had.",
      "Defeat. It happens to better and to worse than you.",
      "Defeat. What began with {hook} goes on without you in it.",
      "Defeat. The ground wins this one. It has had practice."
    ],
    end_escape: [
      "Escape. You did not win it. You got out, which is the next best thing and sometimes the same.",
      "Escape. You leave with your skin and not much else.",
      "Escape. Behind you it is still going on. Ahead of you there is road.",
      "Escape. Living is also a result."
    ],
    end_transformation: [
      "Transformation. A clock ran out along the way, and the place is not what it was. Neither are you.",
      "Transformation. You finished it, but the ground changed under you on the way, and it changed you back.",
      "Transformation. Nothing here will go back to how it was. You carry some of that out with you.",
      "Transformation. You came to settle a trouble and became part of the story of the place."
    ],
    end_negotiation: [
      "Negotiation. Nobody got everything. Everybody got enough, which is rarer.",
      "Negotiation. It ends with words, and the words hold.",
      "Negotiation. What began with {hook} ends in terms. Dull, lasting, and nobody had to fall.",
      "Negotiation. You talked your way to the end of it. Your throat is the only casualty."
    ],
    end_uncertain_survival: [
      "Uncertain survival. You are alive. Whether that counts as winning is still being decided.",
      "Uncertain survival. Some of it held, some of it did not. Tomorrow will say which mattered.",
      "Uncertain survival. You walk away. What you walk away from is not finished.",
      "Uncertain survival. Not lost, not won. The tale is not sure of you yet."
    ]
  };
  if (typeof module !== 'undefined') module.exports = T; else root.PLAYTEXT3MC = T;
})(typeof window !== 'undefined' ? window : globalThis);
