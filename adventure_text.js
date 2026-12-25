/* 3MC - open world: THE TELLING. Turns the facts of the engine into words.
   ADVTEXT3MC.make({ lang, seed, game, memory }) -> T     lang "en" (or "fr"), seed = the seed module, game = the seed of this land
     T.tell(facts, view)     -> [{ text, roll, dice, tone }]   the facts of one move, told in short paragraphs
     T.label(move, view)     -> the words on a choice;  T.why(move, view) -> a short second line, or null
     T.plain(fact, view)     -> one exact, dry sentence with every name and number of the fact
     T.tale(facts, view)     -> [sentence]: the whole adventure, as somebody tells it at a fire
     T.dice(roll)            -> the arithmetic of one roll in words
     T.memory(m)             -> without m: what the teller remembers (small, plain JSON; keep it with the game). With m: puts it back
     T.lines(), T.check()    -> counts of the bank; its faults
   Same land, same facts, same memory: same words. Every pick is a named draw of the seed and the turn.

   PART 1, THE BANK: plain lists. PART 2, THE CODE: no word of any language stands there.

   HOW A LINE IS WRITTEN (the same marks in every language)
     [night rain !room]  in front: the line is used only when all of these are true. ! = not, a/b = either.
     [=climb] the verb (or the reason, the way of the fact), [~climb] its family, [@inn] the kind of place, [#marsh] its ground.
     {who}               the other one of the fact, as the one who acts; {whom} as the one it is done to; {whose} as the owner.
     {she} {hm} {her} {self}   that one again, as a pronoun (she, her, her, herself / he, him, his, himself / it / they).
     {looks|look}        the word for one, the word for several; {t:is|are} the same for the thing, {p:is|are} for the place, {n:day|days} for the number.
     {thing} {a:thing}   a thing with its article, "the" or "a"; {it} {them} {its} that thing again.
     {the:key} {a:key}   a word that changes with the era (a bone peg, a key, a key card), with its article.
     {place} {from} {to} {here}, {job} {giver}, {power}, {other}: nouns that bring their article along.
     {text}              a sentence of the land, word for word. {does} = the same, set after a name ("limps, but ...").
     <...>               a part that falls away when one of its slots is empty.
   A line whose slots cannot be filled is never picked. */
(function (root) {
  'use strict';
  const BANK = { en: {}, fr: {} };

  /* ================= PART 1: THE BANK ================= */
  BANK.en = {
    "word.says": ["says {who}","say {who}","{she} says","{she} say"],
    "word.asks": ["asks {who}","ask {who}","{she} asks","{she} ask"],
    "word.shouts": ["shouts {who}","shout {who}","{she} shouts","{she} shout"],
    "word.thinks": ["thinks {who}","think {who}","{she} thinks","{she} think"],
    "word.she": ["she","he","it","they"],
    "word.hm": ["her","him","it","them"],
    "word.her": ["her","his","its","their"],
    "word.self": ["herself","himself","itself","themselves"],
    "word.hers": ["hers","his","its","theirs"],
    "word.it": ["it","they"],
    "word.them": ["it","them"],
    "word.its": ["its","their"],
    "word.a": ["a ","an "],
    "word.and": [", "," and "],
    "word.quote": ["“{text}”"],
    "word.ordinal": ["","first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth","eleventh","twelfth"],
    "word.number": ["no","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"],
    "word.days": ["half a day","a day","a day and a half","{n} days","{n} and a half days"],
    "word.time": ["a minute","{n} minutes","half an hour","an hour","an hour and a half","{n} hours"],
    "word.ago": ["earlier today","yesterday","{n} days ago"],
    "word.money.coins": ["one coin","{n} coins","coins","a coin"],
    "word.money.shells": ["one shell","{n} shells","shells","a shell"],
    "word.money.credits": ["one credit","{n} credits","credits","a credit"],
    "word.part.dawn": ["dawn"],
    "word.part.morning": ["morning"],
    "word.part.noon": ["noon"],
    "word.part.afternoon": ["afternoon"],
    "word.part.dusk": ["dusk"],
    "word.part.night": ["night"],
    "word.dir.north": ["north"],
    "word.dir.south": ["south"],
    "word.dir.east": ["east"],
    "word.dir.west": ["west"],
    "word.unknown.person": ["somebody"],
    "word.unknown.foe": ["something"],
    "word.unknown.place": ["the place"],
    "word.unknown.room": ["the room"],
    "word.unknown.thing": ["the thing"],
    "word.unknown.feature": ["the thing"],
    "word.unknown.power": ["a power"],
    "word.unknown.thread": ["the job"],
    "word.unknown.move": ["go on"],
    "word.unknown.fact": ["Something happens ({kind})."],
    "word.cost.time": ["{time}"],
    "word.cost.hp": ["{n} Health Points"],
    "word.cost.coins": ["{coins}"],
    "word.cost.thing": ["{thing}"],
    "word.cost.mark": ["the condition {mark}"],
    "word.cost.tired": ["your strength for today"],
    "word.cost.debt": ["a debt to {who}"],
    "word.cost.door": ["the way into {place}"],
    "word.you": ["You {text}","You are {text}"],
    "word.orders": ["Arrive","Ask","Be","Bring","Build","Buy","Carry","Challenge","Come","Cut","Dig","Dive","Do","Eat","Feed","Find","Follow","Get","Give","Go","Have","Hide","Hire","Hold","Join","Keep","Knock","Leave","Let","Listen","Look","Lose","Make","Marry","Move","Offer","Pay","Pick","Play","Prove","Pull","Push","Put","Read","Say","Sell","Send","Show","Sing","Sit","Sleep","Start","Stay","Steal","Swap","Take","Talk","Tell","Throw","Travel","Turn","Use","Wait","Walk","Watch","Water","Wear","Write","Learn","Try","Climb","Swim","Break","Open","Burn","Call","Count","Bury","Name","Return","Stand","Speak","Thank","Trade","Win","Drop","Wake","Shout","Help","Wedge","Mark","Outlast","Dance","Work","Meet","Share","Smile","Run","Ride","Pray","Repair","Mend","Stop","Pretend","Bow","Cheat","Choose","Cross","Drink","Fill","Gather","Guard","Hang","Invite","Jump","Kiss","Lay","Lift","Light","Lie","Paint","Pass","Plant","Pour","Promise","Push","Raise","Remember","Repeat","Ring","Scatter","Search","Set","Shut","Slip","Smell","Spend","Split","Spread","Steal","Step","Teach","Tie","Touch","Trade","Understand","Visit","Walk","Warn","Wash","Whisper","Whistle"],
    "word.lead": ["^(?:She|He|It|They) "],
    "word.noarticle": ["lot","half"],
    "word.statement": ["The","A","An","There","It","They","He","She","You","Your","Nobody","Everybody","Everyone","Somebody","Someone","Whoever","People","Children","Builders","Almost","Half","One","Two","Three","Every","Everything","No","Not","Nothing","If","When","Where","What","Who","That","This","Then","In","On","At","By","After","Before","Behind","Frightened","Only","Their","His","Her","Its","All","Some"],
    "word.small": ["A","An","The","Her","His","Its","Their","Somebody","Someone","Two","It","He","She","They","Water","People","What","One","Because"],
    "word.plain.roll": ["({dice})"],
    "dice.person": ["{dice1} {num1} = {mine} against {dice2} {num2} = {theirs}: you win by {by}.","{dice1} {num1} = {mine} against {dice2} {num2} = {theirs}: a tie, and a tie goes to the one who resists.","{dice1} {num1} = {mine} against {dice2} {num2} = {theirs}: you lose by {by}."],
    "dice.world": ["{dice1} {num1} = {mine} against Difficulty {theirs}: you make it by {by}.","{dice1} {num1} = {mine} against Difficulty {theirs}: exactly enough.","{dice1} {num1} = {mine} against Difficulty {theirs}: you miss it by {by}."],
    "word.dice.score": ["{score}{build}: "],
    "word.dice.build": [" ({build})"],
    "word.dice.adv": [" Two dice, and the higher counts."," Two dice, and the lower counts."],
    "word.dice.nat": [" A natural 20 always wins."," A natural 1 always fails."],
    "word.dice.die": [" With a {die}."],
    "word.onday": ["on the {n} day","on day {n}"],
    "word.ordinal": ["first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth","eleventh","twelfth"],
    "word.era.key": ["the bone peg|a bone peg","the key|a key","the key card|a key card"],
    "word.era.lock": ["the knot|a knot","the lock|a lock","the lock|a lock"],
    "word.era.lamp": ["the torch|a torch","the lantern|a lantern","the glow strip|a glow strip"],
    "word.era.road": ["the trail|a trail","the road|a road","the road|a road"],
    "word.era.street": ["the path|a path","the street|a street","the street|a street"],
    "word.era.house": ["the hut|a hut","the house|a house","the flat|a flat"],
    "word.era.bed": ["the sleeping fur|a sleeping fur","the bed|a bed","the bunk|a bunk"],
    "word.era.rope": ["the rope|a rope","the rope|a rope","the cable|a cable"],
    "word.era.cloak": ["the fur|a fur","the cloak|a cloak","the coat|a coat"],
    "word.era.paper": ["the bark|a piece of bark","the paper|a piece of paper","the printout|a printout"],
    "word.era.letter": ["the knotted cord|a knotted cord","the letter|a letter","the message chip|a message chip"],
    "word.era.bottle": ["the gourd|a gourd","the bottle|a bottle","the bottle|a bottle"],
    "word.era.window": ["the doorway|a doorway","the window|a window","the window|a window"],
    "word.era.nail": ["the peg|a peg","the nail|a nail","the bolt|a bolt"],
    "word.era.boat": ["the raft|a raft","the boat|a boat","the skiff|a skiff"],
    "word.era.gong": ["the drum|a drum","the gong|a gong","the siren|a siren"],
    "word.era.wagon": ["the sledge|a sledge","the wagon|a wagon","the hauler|a hauler"],
    "word.era.mule": ["the ox|an ox","the mule|a mule","the cargo drone|a cargo drone"],
    "word.era.sword": ["the spear|a spear","the sword|a sword","the sidearm|a sidearm"],
    "word.era.candle": ["the rush light|a rush light","the candle|a candle","the lamp|a lamp"],
    "word.era.barrel": ["the basket|a basket","the barrel|a barrel","the crate|a crate"],
    "word.era.guards": ["the spear-bearers|spear-bearers","the guards|guards","the security officers|security officers"],
    "word.era.healer": ["the herb-wife|a herb-wife","the healer|a healer","the medic|a medic"],
    "word.era.book": ["the story hide|a story hide","the book|a book","the book|a book"],
    "word.era.bucket": ["the gourd|a gourd","the bucket|a bucket","the bucket|a bucket"],
    "word.era.shop": ["the stall|a stall","the shop|a shop","the shop|a shop"],
    "word.era.map": ["the way hide|a way hide","the map|a map","the map|a map"],
    "word.era.inn": ["the longhouse|a longhouse","the inn|an inn","the capsule hotel|a capsule hotel"],
    "word.era.lord": ["the chief|a chief","the lord|a lord","the director|a director"],
    "word.want.toll": ["{x}"],
    "word.want.food": ["something to eat"],
    "word.want.you": ["you"],
    "word.want.thing": ["{x}"],
    "word.want.goods": ["what you carry"],
    "word.want.home": ["you gone from here"],
    "dice.short.person": ["{score}{dice1} {num1} = {mine} against {theirs}: won by {by}","{score}{dice1} {num1} = {mine} against {theirs}: a tie","{score}{dice1} {num1} = {mine} against {theirs}: lost by {by}"],
    "dice.short.world": ["{score}{dice1} {num1} = {mine}, needed {theirs}: made it by {by}","{score}{dice1} {num1} = {mine}, needed {theirs}: just enough","{score}{dice1} {num1} = {mine}, needed {theirs}: missed by {by}"],
    "word.mood": ["hates you","is against you","is cool to you","has no opinion of you","is well disposed to you","likes you","is devoted to you"],
    "word.furry": ["rats?|apes?|hares|hounds?|bears?|wolf|wolves|hyenas?|fox|foxes|goats?|cats?|jackals?|striped hunter|mole|ox|oxen|boars?|bulls?|rams?|elks?|lynx|dogs?|badgers?|stags?|pack leader|shaggy herd|grey herd|horses?|mules?"],
    "word.act.climb": ["climb past {x}","climb {x}","climb"],
    "word.act.jump": ["jump over {x}","jump over {x}","jump"],
    "word.act.swim": ["swim past {x}","swim across {x}","swim"],
    "word.act.crawl": ["crawl past {x}","crawl through {x}","crawl"],
    "word.act.ride": ["ride {x}","ride {x}","ride"],
    "word.act.sneak": ["sneak past {x}","sneak past {x}","sneak"],
    "word.act.stealth": ["sneak past {x}","sneak past {x}","go unseen"],
    "word.act.hide": ["hide from {x}","hide at {x}","hide"],
    "word.act.follow": ["follow {x} unseen","follow {x}","follow unseen"],
    "word.act.stash": ["hide something from {x}","hide {x} away","hide something"],
    "word.act.steal": ["steal from {x}","steal {x}","steal"],
    "word.act.flee": ["get away from {x}","get away from {x}","get away"],
    "word.act.chase": ["catch up with {x}","run after {x}","run after them"],
    "word.act.dodge": ["dodge {x}","dodge {x}","dodge"],
    "word.act.force": ["force {x}","force {x}","use force"],
    "word.act.break": ["wear down {x}","break {x}","break it"],
    "word.act.push": ["push {x}","push {x}","push"],
    "word.act.pull": ["pull {x}","pull {x}","pull"],
    "word.act.lift": ["lift {x}","lift {x}","lift it"],
    "word.act.block": ["stand in the way of {x}","block {x}","block the way"],
    "word.act.dig": ["dig beside {x}","dig at {x}","dig"],
    "word.act.cut": ["cut {x} loose","cut {x}","cut it"],
    "word.act.pick": ["pick a lock beside {x}","pick {x}","pick a lock"],
    "word.act.disarm": ["disarm {x}","disarm {x}","disarm a trap"],
    "word.act.trap": ["set a trap for {x}","set a trap at {x}","set a trap"],
    "word.act.repair": ["mend something for {x}","mend {x}","mend something"],
    "word.act.build": ["build something for {x}","build {x}","build something"],
    "word.act.carve": ["carve something for {x}","carve {x}","carve something"],
    "word.act.craft": ["make something for {x}","work on {x}","do it by craft"],
    "word.act.tie": ["tie up {x}","tie {x}","tie a knot"],
    "word.act.free": ["free {x}","free {x}","get free"],
    "word.act.heal": ["heal {x}","treat {x}","heal yourself"],
    "word.act.cook": ["cook for {x}","cook {x}","cook"],
    "word.act.search": ["search {x}","search {x}","search the place"],
    "word.act.examine": ["size up {x}","examine {x}","look closely"],
    "word.act.look": ["look at {x}","look at {x}","look around"],
    "word.act.listen": ["listen to {x}","listen at {x}","listen"],
    "word.act.smell": ["smell {x}","smell {x}","smell the air"],
    "word.act.taste": ["taste the food of {x}","taste {x}","taste it"],
    "word.act.touch": ["touch {x}","touch {x}","touch it"],
    "word.act.read": ["read the face of {x}","read {x}","read"],
    "word.act.think": ["think about {x}","think about {x}","think"],
    "word.act.remember": ["remember {x}","remember {x}","remember"],
    "word.act.wits": ["outwit {x}","work out {x}","use your head"],
    "word.act.hunt": ["hunt {x}","hunt near {x}","find the way"],
    "word.act.count": ["count {x}","count {x}","count"],
    "word.act.persuade": ["persuade {x}","persuade them about {x}","persuade them"],
    "word.act.words": ["talk {x} round","talk your way past {x}","use words"],
    "word.act.bribe": ["bribe {x}","bribe your way past {x}","bribe them"],
    "word.act.ask": ["ask {x}","ask about {x}","ask"],
    "word.act.promise": ["promise {x} something","promise {x}","make a promise"],
    "word.act.flirt": ["flirt with {x}","flirt over {x}","flirt"],
    "word.act.joke": ["make {x} laugh","joke about {x}","tell a joke"],
    "word.act.calm": ["calm {x}","calm them at {x}","calm them"],
    "word.act.tame": ["tame {x}","tame {x}","tame it"],
    "word.act.trade": ["trade with {x}","trade for {x}","trade"],
    "word.act.sell": ["sell something to {x}","sell {x}","sell something"],
    "word.act.help": ["help {x}","help with {x}","help"],
    "word.act.send": ["send {x} away","send {x}","send word"],
    "word.act.threaten": ["threaten {x}","make threats over {x}","make threats"],
    "word.act.insult": ["insult {x}","insult {x}","insult them"],
    "word.act.lie": ["lie to {x}","lie about {x}","lie"],
    "word.act.disguise": ["fool {x} with a disguise","disguise {x}","disguise yourself"],
    "word.act.distract": ["distract {x}","distract them with {x}","distract them"],
    "word.act.sing": ["sing for {x}","sing at {x}","sing"],
    "word.act.play": ["play for {x}","play {x}","play"],
    "word.act.dance": ["dance for {x}","dance at {x}","dance"],
    "word.act.pray": ["pray for {x}","pray at {x}","pray"],
    "word.act.burn": ["drive {x} back with fire","set fire to {x}","make a fire"],
    "word.act.light": ["light the way for {x}","light {x}","make a light"],
    "word.act.douse": ["put out the light of {x}","put out {x}","put out the fire"],
    "word.act.cast": ["use your power on {x}","use your power on {x}","use your power"],
    "word.act.wait": ["wait for {x}","wait at {x}","wait"],
    "word.act.patience": ["wait until {x} gives way","wait at {x}","be patient"],
    "word.act.resist": ["resist {x}","resist {x}","hold out"],
    "word.act.guard": ["guard {x}","guard {x}","keep watch"],
    "word.act.rest": ["rest beside {x}","rest at {x}","rest"],
    "word.act.gamble": ["gamble with {x}","gamble for {x}","gamble"],
    "word.act.strike": ["strike {x}","strike {x}","strike"],
    "word.act.shoot": ["shoot at {x}","shoot at {x}","shoot"],
    "word.act.throw": ["throw something at {x}","throw {x}","throw something"],
    "word.act.grapple": ["wrestle with {x}","hold {x}","wrestle"],
    "word.act.struggle": ["struggle against {x}","struggle with {x}","struggle"],
    "word.act.aim": ["aim at {x}","aim at {x}","aim"],
    "word.act.go": ["go to {x}","go to {x}","go on"],
    "word.act.back": ["go back to {x}","go back to {x}","go back"],
    "word.act.leave": ["leave {x}","leave {x}","leave"],
    "word.act.take": ["take something from {x}","take {x}","take it"],
    "word.act.drop": ["leave something with {x}","leave {x} behind","leave something behind"],
    "word.act.put": ["put something beside {x}","put {x} down","put something down"],
    "word.act.bring": ["bring something to {x}","bring {x}","bring something"],
    "word.act.give": ["give something to {x}","give {x} away","give something away"],
    "word.act.show": ["show something to {x}","show {x}","show something"],
    "word.act.pay": ["pay {x}","pay for {x}","pay"],
    "word.act.buy": ["buy from {x}","buy {x}","buy something"],
    "word.act.open": ["open the way for {x}","open {x}","open it"],
    "word.act.close": ["shut {x} out","shut {x}","shut it"],
    "word.act.lock": ["lock {x} in","lock {x}","lock it"],
    "word.act.unlock": ["unlock it for {x}","unlock {x}","unlock it"],
    "word.act.knock": ["knock for {x}","knock at {x}","knock"],
    "word.act.talk": ["talk to {x}","talk about {x}","talk"],
    "word.act.tell": ["tell {x} something","tell them about {x}","tell them something"],
    "word.act.accept": ["say yes to {x}","accept {x}","say yes"],
    "word.act.refuse": ["say no to {x}","refuse {x}","say no"],
    "word.act.allow": ["let {x} do it","allow {x}","allow it"],
    "word.act.signal": ["signal to {x}","signal from {x}","give a signal"],
    "word.act.emote": ["show {x} what you feel","show what you feel about {x}","show what you feel"],
    "word.act.surrender": ["surrender to {x}","surrender at {x}","surrender"],
    "word.act.wake": ["wake {x}","wake up at {x}","wake up"],
    "word.act.use": ["use something on {x}","use {x}","use it"],
    "word.act.wear": ["wear something for {x}","put on {x}","put something on"],
    "word.act.remove": ["take something off {x}","take off {x}","take something off"],
    "word.act.wield": ["raise your weapon against {x}","take {x} in hand","take a weapon in hand"],
    "word.act.write": ["write to {x}","write on {x}","write"],
    "word.act.bury": ["bury {x}","bury {x}","bury something"],
    "word.act.eat": ["eat with {x}","eat {x}","eat"],
    "word.act.drink": ["drink with {x}","drink {x}","drink"],
    "word.act.wash": ["wash {x}","wash {x}","wash"],
    "word.act.sleep": ["sleep beside {x}","sleep at {x}","sleep"],
    "word.act.odd": ["try something odd with {x}","try something odd with {x}","try something odd"],
    "try.climb.win10": [
      "You are across before you have finished working out how.",
      "You do it so smoothly that it looks like a habit.",
      "It turns out to be easy, if one begins at the other end. You began at the other end.",
      "[=climb] You are at the top before the dust you kicked loose has reached the ground.",
      "[=climb] There are steps round the back, cut by somebody patient, and you find them first.",
      "[=climb] Every hold is where you would have put it yourself. There is even a ledge to sit on.",
      "[=climb] You go up {thing} as if {it} {t:owes|owe} you something, and look down on the whole of it.",
      "[=climb night] In the dark you go up without one wrong hold. The bats fly round you, politely.",
      "[=jump] You clear it with an arm's length to spare, and land already walking.",
      "[=jump] You land so softly that a beetle beside your foot goes on with its work.",
      "[=jump] It was a gap for two jumps, by the look of it. You do it in one.",
      "[=swim] You find the one place where the current runs your way, and it carries you over.",
      "[=swim] You come out on the other side hardly out of breath, and warmer than you went in.",
      "[=crawl] You go through like a cat under a fence, and do not even leave a thread behind.",
      "[=crawl] Past the narrow part it opens, and you can stand up. Nobody would have believed that.",
      "[=ride] {who} {does|do} what you think before you have finished thinking it.",
      "[=ride] {who} {carries|carry} you as if {she} had been waiting for somebody to ask.",
      "Your body does it by itself, and you only come along.",
      "You are there before you have finished being afraid of it.",
      "It looks so easy that a bird follows you with its head."
    ],
    "try.climb.win": [
      "You make it, and only then do your knees ask what that was.",
      "Halfway you stop thinking about it, and that turns out to be the way to do it.",
      "You arrive on the other side with everything you set out with. You count, to be sure.",
      "[!=ride] From this side {thing} {t:looks|look} much smaller than from the other.",
      "[alone wild] It was done well, and only a crow saw it.",
      "[again] The second time you begin with the other foot, and that was the whole secret.",
      "[tired] Your legs complain the whole way, and take you there all the same.",
      "[=climb] You find eleven holds and need ten.",
      "[=climb] Hand, foot, hand, foot, and then there is no more up.",
      "[=climb] You go up by the cracks, and each one is where your foot wants it.",
      "[=climb] At the top you lie on your stomach for a moment, and like it there.",
      "[=climb] A loose piece goes down past you. You go up past it.",
      "[=climb] You test every hold twice, and not one of them minds.",
      "[=climb] It is rough on the hands, and for once that is a help. You are up.",
      "[=climb night] You climb by feel, and your fingers see better than you thought.",
      "[=climb rain/storm] Everything is wet and slides, except you.",
      "[=climb snow/cold] You breathe on your fingers at every third hold, and they do as they are told.",
      "[=jump] You run, you jump, and the far side is there when you need it.",
      "[=jump] For a moment there is nothing under you, and then there is ground again.",
      "[=jump] Both feet land on the other side, one after the other.",
      "[=jump] It is two steps wide, and you have three in you.",
      "[=jump] You clear it by the width of a hand, and feel every finger of that hand.",
      "[=jump] Your heels come down on the very edge, and the edge agrees to hold.",
      "[=swim] The water is cold for ten strokes, and after that it is only wet.",
      "[=swim] The current pulls left, you pull right, and together you arrive where you wanted.",
      "[=swim] You come up streaming on the right side, with weed on one shoulder like a badge.",
      "[=swim] Something soft touches your foot halfway across, and stays behind.",
      "[=swim] You do the last part on your back, and the sky has no remarks.",
      "[=crawl] You let your breath out, and that makes the difference of one finger. You are through.",
      "[=crawl] At the narrowest place you turn your head sideways, and the rest of you follows.",
      "[=crawl] You leave a little skin on the low part, and come out at the other end.",
      "[=crawl] On your elbows, with a mouth full of dust, you get to the end of it.",
      "[=crawl] You go in head first and come out head first, which is the right way round.",
      "[=ride] {who} {tries|try} to throw you twice, and then {accepts|accept} that you live up there.",
      "[=ride] You sit low and hold on, and {who} {goes|go} where you look.",
      "[=ride] You and {whom} disagree about the direction. You win by not falling off.",
      "[=ride] After a hundred steps {who} {stops|stop} fighting the idea, and you are riding.",
      "[=use] You find the right place for each foot, and {thing} {t:bears|bear} you.",
      "[=use] You pull yourself up on {thing}, one arm and then the other.",
      "[=use] {up:thing} {t:swings|swing}, you swing with {them}, and let go at the right end.",
      "[=use] It takes some courage and two good hands, and you have both.",
      "One arm, one leg, the other arm, the other leg, and then there is no more of it.",
      "You scrape a knee, and the knee is a fair price.",
      "There is one bad bit, and you do it with your eyes shut."
    ],
    "try.climb.tie": [
      "Another hand's width would have done it, and nobody has one to lend.",
      "You see exactly how it is done, from the place where it can no longer be done.",
      "You get as far as anybody could without a rope, and no further.",
      "You give up at the same moment as {thing}, and nothing has changed.",
      "[=climb] You hang on, and get no higher. After a while you climb down, unhurt.",
      "[=climb] The top is in reach of your eyes, and not of your arm.",
      "[=climb] Your fingertips lie on the edge, and the edge is round. You come down again.",
      "[=jump] Your toes touch the far side, and then you rock back to this one.",
      "[=jump] You stop on the last step of the run. It was a wise foot that did it.",
      "[=swim] You and the current come to a draw, somewhere in the middle, and it lets you go home.",
      "[=swim] You reach the other bank with one hand, and there is nothing there to hold.",
      "[=crawl] Your head goes through, and one arm. The rest of you has to stay on this side.",
      "[=crawl] You could go on, but not with your things, and you would like to keep your things.",
      "[=ride] {who} {lets|let} you sit there, and {does|do} not move one step.",
      "[=ride] You stay on, {who} {stays|stay} put, and both of you look at the horizon.",
      "The easy part is easy. At the other part you stop, and have a good look at it.",
      "You very nearly manage it, and then you very carefully go back.",
      "An arm's length is missing. It is always an arm's length."
    ],
    "try.climb.loss": [
      "You get half way. Half way is also where the good part ends, and you turn back.",
      "It takes all your strength and gives you nothing for it. You are still on this side.",
      "You try it twice, from two sides, and come away with two good reasons against it.",
      "[!=ride] {up:thing} {t:wins|win} this one by staying where {it} {t:is|are}.",
      "[tired] Your legs have done enough today, and they say so at the worst place.",
      "[again] This time you know exactly where it goes wrong, and it goes wrong there.",
      "[=climb] The last good hold comes away in your hand, and you climb down with it.",
      "[=climb] Above the height of your head everything turns smooth. You slide down to where you began.",
      "[=climb] You reach up for the edge, and the edge is one arm further.",
      "[=climb] Your arms give out a man's height from the ground, and the rest of you goes with them.",
      "[=climb] You hang there long enough to know this one spot very well, and then you climb down.",
      "[=climb] A bird has built on the only ledge, and she will not discuss it. You go back down.",
      "[=climb rain/storm] The rain has been here before you and polished everything. You slide off.",
      "[=climb night] In the dark every hold feels like the right one. The fourth was not. You come down.",
      "[=jump] You run up, see how wide it really is, and stop with your toes over it.",
      "[=jump] It is a good jump, and it would have done for a smaller gap. You climb back out.",
      "[=jump] Your foot slips at the very moment of the jump, and you sit down instead.",
      "[=jump] You land short, catch the edge with both hands, and pull yourself up on the wrong side.",
      "[=jump] The ground you jump from goes first, and you have to throw yourself back.",
      "[=swim] The current carries you back to the same bank, a little further down.",
      "[=swim] After twenty strokes the other side is no nearer, so you turn round while you can.",
      "[=swim] The cold gets into your arms first, and you go back while they still answer.",
      "[=swim] You swallow a good deal of it, and the rest does not get any narrower.",
      "[=swim] Your clothes drink more than they can carry, and you have to turn back with them.",
      "[=crawl] Your shoulders do not fit, whichever one you send first.",
      "[=crawl] It gets lower, and then lower again, and then it is only a crack with a view.",
      "[=crawl] Halfway in, something of yours catches, and you have to back out a hand at a time.",
      "[=crawl] There is a bend in it made for somebody without a spine. You come out again.",
      "[=ride] {who} {puts|put} you down in the dust, without malice, and {walks|walk} a few steps off.",
      "[=ride] You get one leg over, and {who} {walks|walk} out from under it.",
      "[=ride] {who} {turns|turn} in a small circle until you get off by yourself.",
      "[=ride] You are up, and then you are not. {who} {looks|look} as surprised as you.",
      "[=use] {up:thing} {t:is|are} slippery, and you are heavier than you thought.",
      "[=use] You get hold of {thing}, and then your hands decide otherwise.",
      "[=use] You swing on {thing}, and arrive where you started.",
      "[=use] You reach for it at the wrong moment, and the right one is already over.",
      "Half way you run out of strength, and the other half is still there.",
      "You end up where you began, only dirtier.",
      "Your arms say no, and your legs have always been on their side."
    ],
    "try.climb.loss10": [
      "You lose your hold, your place and your direction, in that order.",
      "It goes wrong at the start, and the rest of it is only the way back down.",
      "[=climb] The hold comes away, and so does the one below it, and so do you.",
      "[=climb] A good piece of {thing} comes down with you, and arrives first.",
      "[=climb] You come down much faster than you went up, and by a different way.",
      "[=climb rain/storm] A stream has found the same way down as you, and it does not make room.",
      "[=jump] You jump late and land early.",
      "[=jump] You take off from a stone that was leaving anyway, and go where the stone goes.",
      "[=swim] The current takes hold of you and shows you the whole of it, from below.",
      "[=swim] Up and down change places twice, and the bank is not where you left it.",
      "[=crawl] You are stuck, properly stuck, and the way out is backwards, uphill and by feel.",
      "[=crawl] The low part comes down a little lower while you are under it.",
      "[=ride] {who} {throws|throw} you further than you thought {she} could, and then {looks|look} away.",
      "[=ride] You are thrown off, and your foot is not. {who} {drags|drag} you a good way like that.",
      "[=use] You let go, or {thing} {t:lets|let} go. Afterwards nobody can say who was first.",
      "It throws you off, and does not even seem to try.",
      "You end up somewhere else, the other way up.",
      "First you lose your hold, then your hat, and then your good opinion of yourself."
    ],
    "try.sneak.win10": [
      "Nobody sees you, nobody hears you, and somebody even holds the way open.",
      "You are so quiet that you startle a mouse, and the mouse says nothing either.",
      "[=sneak] You walk past {whom} close enough to smell {her} supper, and {she} {goes|go} on with it.",
      "[=sneak] {who} {looks|look} straight at you and {sees|see} a shadow doing its work.",
      "[=sneak] Your feet find the quiet places by themselves, every one, as if somebody had marked them.",
      "[=sneak] You could have brought a friend, and the friend could have brought a drum.",
      "[=hide] You hide so well that {who} {sits|sit} down beside you to rest.",
      "[=hide] Even the spider in this corner needs a while to see that you are not furniture.",
      "[=hide] You pull the shade over you like a blanket, and there is room to spare.",
      "[=follow] {who} {leads|lead} you there by the short way, and {tells|tell} {self} the rest of it aloud.",
      "[=follow] You follow {whom} so closely that you could step into {her} shoes while they are still warm.",
      "[=stash] You put {thing} where nobody would look. You nearly cannot find the place again yourself.",
      "[=stash] You hide {thing} so well that you make yourself say the place aloud, twice.",
      "You are not here. Anybody would swear to it.",
      "The weather leaves more of a trace than you do.",
      "So quiet are you that you begin to wonder about it yourself."
    ],
    "try.sneak.win": [
      "You make less noise than the draught, and you go where it goes.",
      "Nobody turns a head. You let your breath out one step later.",
      "[=sneak] You walk when {who} {coughs|cough}, and stand when {she} {stops|stop}.",
      "[=sneak] {who} {scratches|scratch} an ear, and that is as long as you need.",
      "[=sneak] You put your feet down edge first, and the ground keeps it to itself.",
      "[=sneak] You wait until {who} {looks|look} at {her} hands, as everybody does in the end.",
      "[=sneak town] One board creaks. It creaks for the wind as well, and nobody gets up for the wind.",
      "[=sneak in/town] You keep close to the wall, where floors do not creak, and this one does not.",
      "[=sneak] You pass so close to {whom} that your sleeve stirs the air, and {she} {blames|blame} the draught.",
      "[=sneak night] The dark does most of the work, and you do not get in its way.",
      "[=sneak rain/storm] The rain is louder than you are, and you let it speak.",
      "[=sneak fog] The fog closes behind you like a well-kept gate.",
      "[=sneak wind] You walk only in the gusts, and stand still between them like a post.",
      "[=sneak snow] You step in tracks that are already there, and leave the snow as you found it.",
      "[=sneak day] You carry nothing, hurry nowhere and look at nobody. That makes you as good as invisible.",
      "[=sneak in] You keep one hand on the wall and your weight on your toes, and the place sleeps on.",
      "[=hide] You fold yourself in behind {thing}, and nothing sticks out that should not.",
      "[=hide] You stand very still and think of furniture.",
      "[=hide] Steps come, stop, and go. You let them go a good way before you breathe.",
      "[=hide] You keep low, and what looks this way looks over you.",
      "[=hide] {who} {looks|look} into every place but one, and you are in the one.",
      "[=hide] There is a gap here made for a broom. For as long as it takes, you are a broom.",
      "[=follow] You keep twenty steps behind {whom}, and stop to look at walls when {she} {stops|stop}.",
      "[=follow] {who} {looks|look} back twice, and both times you are somebody else's business.",
      "[=follow] {who} {has|have} a way of dragging one heel. You follow the heel.",
      "[=follow] You let {whom} turn the corner first, count to three, and turn it too.",
      "[=follow] You walk a little ahead of {whom}. Nobody expects to be followed from in front.",
      "[=stash] You push {thing} in as far as your arm goes, and put the dust back.",
      "[=stash] You leave {thing} under something heavy and dull, and walk away without looking back.",
      "[=stash] Nobody sees you put {thing} away. You look once more to make sure that you would not see it either.",
      "[=stash] You wrap {thing}, hide {them}, and set a small stone on top, to know if anybody was here.",
      "[=hide] There are three places where one would look for you. You are in the fourth.",
      "[=hide] {who} {walks|walk} past so close that you could count {her} buttons. You count them: six.",
      "[=hide] You breathe through your mouth, and tell your heart to go on tiptoe.",
      "[=hide] The shadow is a size too small for you, and you hold in the rest.",
      "[=hide] {who} {stops|stop}, {listens|listen}, and {goes|go} on, talking to {self}.",
      "[=hide] You make yourself as flat as a letter, and nobody opens you.",
      "[=hide] You stand between two things that belong here, as if you were the third.",
      "[=hide person] You hear {who} say something that {she} would not say to your face.",
      "[=hide beast] You have mud on you, and leaves, and you smell of nobody.",
      "[=sneak] You take the long way round, and the long way round has nobody on it.",
      "[=sneak] You move from one shadow to the next, and pay for each with a held breath.",
      "[=sneak] What creaks, you step over. What rings, you hold still. What sleeps, you leave asleep.",
      "You move when nothing moves, and breathe when something else does, and it is done.",
      "Nobody has seen anything, and that was the whole art of it.",
      "You do it slowly, and slowness makes no noise."
    ],
    "try.sneak.tie": [
      "You are almost unseen, which is one of the ways of being seen.",
      "Nobody is sure, and everybody is awake.",
      "[=sneak] {who} {lifts|lift} {her} head and {listens|listen}. You listen too. After a while it is only a matter of patience.",
      "[=sneak] {who} {says|say} “Who is there?” to a place one step to your left.",
      "[=sneak] You stop with one foot in the air, and there is no good place to put it down.",
      "[=sneak] {who} {has|have} heard something, and {stands|stand} exactly where you need to go.",
      "[=sneak night town] A shutter opens, a light looks out, and you have to wait until it is bored. It is not.",
      "[=hide] Your hiding place is good, and your elbow is outside it.",
      "[=hide] {who} {does|do} not find you, and {does|do} not go away.",
      "[=follow] You lose {whom} at the third corner, and find {her} dust still in the air.",
      "[=follow] {who} {stops|stop} in the open, where there is nothing to look at but {hm}. You have to let {hm} go.",
      "[=stash] You have hidden {thing}, and somebody saw you come out with empty hands.",
      "[=stash] There is no good place for {thing}, only three bad ones. You take {them} with you again.",
      "You stop half way, because something else has stopped as well.",
      "It was quiet enough, and not quick enough.",
      "Something makes you wait, and you wait too long."
    ],
    "try.sneak.loss": [
      "One small stone rolls away from your foot, and takes its time.",
      "You are quiet, and the thing you brush against is not.",
      "[again] They were expecting somebody to try that again.",
      "[=sneak] {who} {turns|turn} round for no reason at all, and then {has|have} one.",
      "[=sneak] Your knee cracks. In this silence it sounds like a decision.",
      "[=sneak] You hold your breath so well that when it comes out it can be heard in every corner.",
      "[=sneak] You step over the thing that creaks, on to the thing that rings.",
      "[=sneak] {who} {has|have} better ears than most, and {uses|use} them.",
      "[=sneak] A dog you had not counted on begins to count on you.",
      "[=sneak] You are nearly past {whom} when your shadow gets there first.",
      "[=sneak night] In the dark you walk into the only thing here that falls over.",
      "[=sneak rain/storm] The rain stops, all at once, and you are in the middle of a step.",
      "[=sneak snow] The snow squeaks under you like a new shoe, at every step.",
      "[=sneak day] It is broad day, and the only shade here is your own.",
      "[=sneak in] A step rings under your foot, and every wall says it again.",
      "[=hide] You are well hidden from the front. {who} {comes|come} from the side.",
      "[=hide] Dust gets into your nose, and you have about as long as it takes to read this.",
      "[=hide] {who} {looks|look} at your hiding place, and then a little longer at your feet.",
      "[=hide] It is a good place to hide, and {who} {has|have} used it before.",
      "[=hide] You make yourself small, and it is not small enough by one shoulder.",
      "[=follow] {who} {turns|turn} three corners, and at the third {she} {waits|wait} for you.",
      "[=follow] {who} {goes|go} in at one side and out at the other, and you are left with the building.",
      "[=follow] You follow the right coat, and there is somebody else in it.",
      "[=follow] {who} {stops|stop} to tie a lace that was tied already, and {looks|look} back under {her} arm.",
      "[=stash town] A child has watched the whole thing, with great interest, from very near.",
      "[=stash] You push {thing} into the gap, and {it} {t:falls|fall} out again at the bottom.",
      "[=stash] You try four places for {thing}, and from every one {it} {t:looks|look} back at you.",
      "[=hide] A cat finds you first, and sits down in front of you, and looks.",
      "[=hide] Your hiding place is perfect, but for your breath, which stands in front of it in the air.",
      "[=hide] {who} {sits|sit} down to rest exactly here. For a while you are both very still.",
      "[=hide] The thing you are behind is moved away by its owner.",
      "[=hide] You have chosen the only shadow that travels with the sun.",
      "[=hide] {who} {drops|drop} something, {bends|bend} down for it, and there you are, at eye level.",
      "[=hide] Your hat has stayed outside, in the open, like a sign.",
      "[=sneak] Somebody has swept here, and left the broom where you put your foot.",
      "[=sneak] You walk like a cat. A cat would have seen the bucket.",
      "[=sneak] You count the steps, and there is one more than you had counted.",
      "A twig, a stone, a buckle: it is always something small.",
      "You do it as quietly as you can, and that is not very.",
      "Something falls over. It was not you, and it does not matter."
    ],
    "try.sneak.loss10": [
      "You step on the only thing here that rings, and it rolls down some steps to say so.",
      "[=sneak] You walk straight into {whom}, chest to chest, and you say sorry first.",
      "[=sneak] {who} {has|have} been watching you for some time, and {was|were} beginning to enjoy it.",
      "[=sneak] A stack of something goes over, and it goes on going over for quite a while.",
      "[=sneak] You are seen by {whom}, and then, thanks to {her} voice, by everybody.",
      "[=sneak night] The moon comes out from behind its cloud, and you are the first thing it looks at.",
      "[=hide] You hide behind the one thing here that is hollow, and it booms when you touch it.",
      "[=hide] What you hide behind falls over, and there you stand, still bent.",
      "[=follow] You follow {whom} into a dead end. {she} {stands|stand} at the open end of it now.",
      "[=follow] After some time you notice that {who} {is|are} behind you, and {has|have} been for a while.",
      "[=stash] You hide {thing} so badly that {it} {t:looks|look} more interesting than before.",
      "[=stash] You are still on your knees, with your arm in the hole, when the light falls on you.",
      "You could not have been louder with a drum.",
      "Everything that can rattle rattles, and you are in the middle of it.",
      "You begin with your best foot, and it goes through something."
    ],
    "sneak.hidden": [
      "You are out of sight, and it suits you.",
      "From here you see everything, and all anybody sees is where you are not.",
      "You draw in your feet. That was the last of you that showed.",
      "You are part of the shade now, the part that breathes.",
      "[night] The night takes you in without a question.",
      "[in] You stand in the corner that the light has forgotten.",
      "[thing] You are behind {thing}, and {it} {t:does|do} not give you away.",
      "[person] {who} {looks|look} this way, and {looks|look} on.",
      "[beast] {who} {tests|test} the air, and the air says nothing about you.",
      "You have found the one spot from which nobody has ever been seen.",
      "You have got behind something, and it is wide enough.",
      "Nobody could say where you are, not even somebody who had just seen you.",
      "You sit in the shade with your knees at your chin, and are nobody.",
      "From where you are, the world is a slit as wide as two fingers.",
      "[many] {who} {go|go} by, one after another, and not one of them looks down.",
      "[town] There is always one corner that people do not look into, because of what is in it.",
      "[wild] You lie in the grass, and the grass closes over you.",
      "[rain/storm] Whoever looks for you will have to do it with rain in the eyes.",
      "[snow] You pull some snow over yourself, and it is warmer than you would think.",
      "[again] You go back to the same hiding place. It has kept your shape."
    ],
    "sneak.past": [
      "{who} {is|are} behind you now, and {thinks|think} that nobody came by.",
      "You are past {whom}, and {she} never turned {her} head.",
      "Nobody saw you go by, and nobody will remember it.",
      "You are through, and the silence closes behind you like water.",
      "[beast furry] {who} {twitches|twitch} an ear in {her} sleep, and you are gone.",
      "[person] {who} {yawns|yawn} at exactly the right moment. You are past.",
      "You have left them behind, and they still guard the place where you were.",
      "Ten more steps, and you may walk like other people again.",
      "[many] Not one of {hm} looks up, and you are past them all.",
      "[night] A piece of the night has just walked by, and nobody counted it.",
      "{who} {counts|count} what goes by, and {does|do} not get as far as you.",
      "You could pick a flower on the way, and nobody would ask for whom."
    ],
    "sneak.in": [
      "You are in, and only the draught knows it.",
      "You are inside. It smells different here, of people who feel safe.",
      "You draw the way shut behind you, and it is as if you had always been in here.",
      "You have come in where nobody comes in, and nobody has noticed the difference.",
      "[night] They have locked up for the night, and locked you in.",
      "[town] You are in. Somebody in the next room is telling a long story, and it covers you.",
      "[in] You stand on the inner side, and listen, and nothing listens back.",
      "You are where you are not supposed to be, and it looks quite ordinary.",
      "It shuts behind you with no more noise than an eyelid.",
      "You take off your boots, carry them, and are in.",
      "Everybody in here is looking at the front. You are the back.",
      "In you go, and you have even wiped your feet."
    ],
    "sneak.followed": [
      "You keep twenty steps behind {whom}, and stop when {she} {stops|stop}.",
      "{who} {goes|go} on ahead, sure of being alone, and you do not correct {hm}.",
      "You have {whom} in sight, and {she} {has|have} only the way ahead.",
      "You know now where {who} {goes|go} when {she} {thinks|think} nobody asks.",
      "[night] You follow the sound of {whom} through the dark, and it is enough.",
      "{who} {hums|hum}. It is very kind of {hm}, and you follow the tune.",
      "You stay behind {whom} as far as {she} {goes|go}, and {she} {goes|go} far.",
      "Where {who} {turns|turn}, you turn, one breath later.",
      "{who} {looks|look} into a window, and you look into the next one.",
      "You learn the back of {whose} coat by heart.",
      "{who} {greets|greet} three people on the way, and none of them greets you.",
      "There is always one corner between you, and it is always enough."
    ],
    "try.steal.win10": [
      "Your hand is in and out, and {who} {thanks|thank} you for letting {hm} pass.",
      "You take {thing} so gently that {who} {goes|go} on patting the empty place.",
      "You have it before {who} {has|have} finished {her} sentence, and you even get to nod at the end.",
      "Two fingers, one breath, and it is yours. There was dust under it, and you take care of that too.",
      "{who} {helps|help} you, without knowing, by holding everything else out of the way.",
      "{up:thing} {t:comes|come} away as if {it} had been waiting for somebody with nicer hands.",
      "You take it, and put something of the same weight in its place. That will be a long evening for somebody.",
      "[night] In the dark you find the right thing at the first touch. The wrong ones stay in their places.",
      "It is in your hand, you decide that you want it, and {who} {has|have} not blinked yet.",
      "You could have taken {whose} boots as well, and {she} would have thanked you for the air.",
      "It drops into your hand by itself. All you had to do was hold the hand open.",
      "You have it, and you have not even slowed down."
    ],
    "try.steal.win": [
      "Two fingers go in, and two fingers come out with something between them.",
      "{who} {looks|look} at your left hand, which is doing nothing. Your right hand has finished.",
      "You bump into {whom}, say that you are sorry, and are not.",
      "You cough, and under the cough you take it.",
      "{up:thing} {t:goes|go} up your sleeve, and your sleeve says nothing.",
      "The knot is a good one, and you know it from the other side.",
      "{who} {turns|turn} away for as long as it takes to sneeze. {she} {sneezes|sneeze} twice.",
      "You wait until {who} {laughs|laugh}, because nobody can laugh and count.",
      "You lift {them} straight up, so that nothing rubs and nothing rings.",
      "You put your hat on it, talk about the weather, and pick up your hat with care.",
      "[day] You do it in full light and without hurry, like somebody who is putting something back.",
      "[night] The night has a hundred small noises. You add none.",
      "[rain/storm] Everybody has a hood up and looks at the ground. It is a fine day for this.",
      "[nobody] You walk past it, and when you are past it, it is gone.",
      "[nobody] It is there, and then your coat is a little heavier.",
      "[again] It worked before, and you do it the same way, with the other hand.",
      "[feature] Something small comes loose from {thing}, and you are standing in front of it when it does.",
      "You ask {whom} the time of day, and while {she} {looks|look} at the sky you look elsewhere.",
      "Your fingers go in like mice, and come out like mice with cheese.",
      "{who} {tells|tell} you something sad. You listen with your whole face, and work with one hand.",
      "You lift it a hair at a time, and at every hair you wait.",
      "It hangs by a thread, and you have a sharp fingernail.",
      "{who} {bends|bend} down to tie a boot, and that opens all sorts of possibilities.",
      "You brush a leaf off {whose} coat. There was no leaf. There was a pocket.",
      "“You have dropped something,” you say, and {who} {looks|look} on the wrong side.",
      "You breathe when {who} {breathes|breathe}, and in between you take it.",
      "The buckle gives without a sound. Somebody has kept it well oiled, for you.",
      "{who} {holds|hold} {her} purse with one hand. It has two ends.",
      "You stumble, you hold on to {whom}, you thank {hm} for the help. You had help indeed.",
      "[kind] {who} {trusts|trust} you, and stands close. It is easy, and it is not nice.",
      "[sour] {who} {has|have} one eye on you, and it is the wrong one.",
      "[many] You take it from the one at the back. The others would never believe him anyway.",
      "[cold/snow] {who} {has|have} {her} hands in {her} sleeves against the cold. It is a good day for pockets."
    ],
    "try.steal.tie": [
      "Your fingers are round it when {who} {moves|move}, and you have to let it go.",
      "{who} {puts|put} a hand in that very pocket, {looks|look} thoughtful, and {leaves|leave} the hand there.",
      "[nobody] Your fingers touch it, and then somebody comes round the corner.",
      "[nobody] It is tied down, and the knot would take longer than you have.",
      "You have it, and it has a string, and the string has {whom}.",
      "You draw your hand back empty. {who} {looks|look} at it, and then at you.",
      "You could have it now, or walk away now. You walk away.",
      "{who} {shifts|shift} {her} weight, and what was in reach is now under {hm}.",
      "The moment comes, and somebody else is standing in it.",
      "You have it half out. {who} {takes|take} half a step, and it slides back in.",
      "It comes as far as the edge of the pocket, and there somebody has put a button.",
      "You let go one heartbeat before {who} {turns|turn}, and you look at a cloud.",
      "You touch it, and you could swear that it touched you back.",
      "You take your hand away, empty, and {who} {scratches|scratch} where it was.",
      "Somebody breathes in, just then, and you leave it where it is."
    ],
    "try.steal.loss": [
      "{who} {puts|put} a hand on {her} pocket at the same moment as you.",
      "{who} {moves|move} {her} chair, and what you want moves with it.",
      "Your fingers close on the thing beside it, which is a boiled egg.",
      "It is fastened to {whom} by a thin chain, and thin chains talk.",
      "It rings. Somebody has thought of people like you and hung a chime on it.",
      "{who} {looks|look} up at the last moment, and you pretend to admire {her} buttons.",
      "{up:thing} {t:is|are} heavier than {it} {t:looks|look}, and {t:stays|stay} where {it} {t:is|are}.",
      "You have to let go, because {who} {has|have} begun to count aloud.",
      "Your sleeve catches on something, and you spend the good moment getting it loose.",
      "{who} {keeps|keep} it on the side where {she} {keeps|keep} {her} knife. You think again.",
      "[nobody] You reach for it just as somebody else comes to look at it.",
      "[nobody] It has stood here so long that it has grown on to the wood.",
      "[day] There is too much light, and all of it is on your hand.",
      "[night] Your hand goes the wrong way in the dark, and finds only straw.",
      "[again] It is not in the same place as before. Somebody has learned from the last time.",
      "[feature] {up:thing} {t:is|are} nailed down, and somebody did it with a will.",
      "Your hand is quick, and {whose} pocket is sewn shut.",
      "There is something in there with teeth. It may only be a comb.",
      "{who} {sneezes|sneeze}, {reaches|reach} for a cloth, and meets your fingers on the way.",
      "It is on a string, and the string is longer than you thought, and it leads home.",
      "You get two fingers in, and cannot get two fingers out.",
      "{who} {has|have} nothing in that pocket but another hand.",
      "You wait for the right moment, and it goes by with its hat on.",
      "Somebody calls {whose} name, and {she} {turns|turn} round, all the way round.",
      "You pull at a corner of it. The other corner is fastened to {whom}.",
      "{who} {laughs|laugh}, and when {she} {laughs|laugh} {she} {holds|hold} on to {her} purse.",
      "It is a trick pocket. You have heard of them.",
      "There is a hole in {whose} pocket. Somebody has been here before you.",
      "You have the wrong side of {whom}. Everything {she} {owns|own} is on the other.",
      "Your fingers are cold, and {who} {has|have} warm ones, and feels the difference.",
      "[kind] {who} {holds|hold} your hand for a moment. {she} {thinks|think} that you wanted to hold {hers}.",
      "[sour] {who} {has|have} moved everything {she} {owns|own} to the inside since you came.",
      "[many] There are too many eyes here for two hands."
    ],
    "try.steal.loss10": [
      "Your hand is in the pocket of {whom}, and {her} hand is there too, and it holds on.",
      "{who} {takes|take} your wrist, quite gently, and {turns|turn} it to the light.",
      "You have it, and you drop it, and it lands on the foot of {whom}.",
      "{who} {lets|let} you finish. Then {she} {asks|ask} for it back, in front of everyone.",
      "It was put there for exactly this. There is a bang, and a cloud of flour.",
      "[town] Half the place stops talking, and the other half has never started.",
      "[nobody] You take it, and the shelf comes along, with everything on it.",
      "[nobody] Nothing rings until you have turned to go. Then everything rings.",
      "[again] They have been waiting for you since the last time, and somebody brought a chair.",
      "Your hand goes into the pocket and stays there, and {who} {begins|begin} to call out your description.",
      "{who} {catches|catch} your thumb. It is a very good grip, and a very bad moment.",
      "You drop it. It rolls a long way, ringing, and everybody waits until it stops.",
      "You have the purse, and {who} {has|have} the string, and {she} {pulls|pull}.",
      "Your sleeve gets caught, you pull, and half of what is there comes after you.",
      "You feel for the purse, and find a hand that is feeling for it as well.",
      "{who} {turns|turn} round, just as you have {her} belt undone.",
      "Somewhere a gong sounds, and you are the one who is sounding it.",
      "[nobody] The lid falls shut, and your coat is in it.",
      "[night] It is dark, you reach out, and what you hold is somebody's nose.",
      "[town] “That is my pocket,” {says}, so loudly that it is everybody's pocket."
    ],
    "steal": [
      "{up:thing} {t:is|are} yours now, in the sense that you have {them}.",
      "You have {thing}, and nobody has asked you anything yet.",
      "{up:thing} {t:rides|ride} under your coat, against your ribs, and {t:feels|feel} larger than {it} {t:looks|look}.",
      "You walk off with {thing} at the pace of somebody who has paid.",
      "There is an empty place now where {thing} {t:was|were}, and it is only a matter of time.",
      "[person] {who} {does|do} not miss {thing} yet. {she} {looks|look} happy, and it is a little hard to watch.",
      "[person] What belonged to {whom} an hour ago belongs to whoever is quicker. It is {thing}.",
      "You put {thing} away without looking at {them}. Looking is how people get caught.",
      "It is done: {thing}, and not a word from anybody.",
      "You have stolen {thing}. It weighs what it weighs, and a little more.",
      "{up:thing} {t:changes|change} hands, and only one of the hands knows it.",
      "[night] By morning somebody will look for {thing}. It is not morning.",
      "{up:thing} {t:has|have} changed owners, and only the new one knows.",
      "[thing] In your sleeve {thing} {t:is|are} still warm from another pocket.",
      "You go on talking about the harvest, and {thing} {t:is|are} already yours.",
      "[nothing] Your purse is a little fuller, and nobody has seen it happen.",
      "[nothing] It was money, and it was easy, and you do not look back.",
      "[nothing] The hand goes in poor and comes out richer.",
      "[town] You let the crowd carry you off, with {thing} under your arm.",
      "[nothing] It changes pockets, and neither pocket makes a sound.",
      "[nothing] Three steps later you remember to breathe.",
      "[nothing] Your fingers say thank you, and you keep your mouth shut.",
      "[nothing] You scratch your ear with the same hand, as if it had never been anywhere else."
    ],
    "try.run.win10": [
      "You run, and after two corners nobody is running but you.",
      "[=flee] You are so far ahead that you have time to look back at {whom}. It is worth it.",
      "[=flee] {who} {runs|run} the wrong way, with great energy. You walk.",
      "[=flee] You take a turn that nobody ever takes, and it closes behind you like a door.",
      "[=flee town] You run through the washing, and {who} {wears|wear} the rest of it.",
      "[=chase] You are there before {who} {is|are}, and you have had time to sit down.",
      "[=chase] {who} {runs|run} as fast as {she} can, straight into your arms.",
      "[=chase] You cut the corner and step out in front of {whom}, not even out of breath.",
      "[=dodge] It goes past your ear, and hits what was creeping up behind you.",
      "[=dodge] You step aside so neatly that {who} {needs|need} a moment to notice.",
      "[=dodge] You are not there. You are standing behind {whom}, and you were never in a hurry.",
      "You are gone before your dust knows about it.",
      "Your feet hardly touch the ground, and the ground hardly minds.",
      "You have time left over to look back, and you wave."
    ],
    "try.run.win": [
      "You get away, and your breath catches up a little later.",
      "Your legs decide for you, and they decide well.",
      "[tired] You have one more run in you, and this is it. It is enough.",
      "[=flee] You run until the only steps you hear are your own.",
      "[=flee] {who} {stops|stop} first, bent over, both hands on {her} knees.",
      "[=flee] You go over, under and round, and {who} {goes|go} only round.",
      "[=flee] Three corners, one gate, and you are a person out for a walk.",
      "[=flee] You throw your hat to the left and go right. You will miss the hat.",
      "[=flee] {who} {shouts|shout} something after you. It gets smaller, and then it is only birds.",
      "[=flee night] Ten steps from the light there is nothing left of you to run after.",
      "[=flee rain/storm] The rain washes your tracks out while you are still making them.",
      "[=flee fog] You run into the fog, and it does not give you back.",
      "[=flee town] You run through the crowd and slow down in the middle of it. Now there are forty of you.",
      "[=flee wild] You go where the ground is worst, and it turns out that {who} {minds|mind} more than you do.",
      "[=flee beast] You go up where {who} cannot, and {she} {looks|look} at you from below, thinking.",
      "[=chase] {who} {looks|look} back, and that costs {hm} the one step you needed.",
      "[=chase] You have {whom} by the coat, and {she} {is|are} still running inside it.",
      "[=chase] You are not faster than {whom}. You only go on for longer.",
      "[=chase] {who} {takes|take} the stairs, and you take the rail.",
      "[=chase] At the fence {who} {hesitates|hesitate}, and you do not.",
      "[=chase] {who} {slows|slow} down, {holds|hold} {her} side, and {lets|let} you catch up.",
      "[=dodge] It lands exactly where you were.",
      "[=dodge] It takes a button and leaves you the coat.",
      "[=dodge] You bend, it passes, and your hair lies down again.",
      "[=dodge] You step to the left. It is a small step, and the best one of the day.",
      "[=dodge] You see it start, and by the time it gets here you have moved.",
      "[=dodge] It goes through the place where your head was thinking about it.",
      "[=dodge] You drop, it goes over, and you get up on the other side of it.",
      "[=dodge] You hear it before you see it, and are glad of your ears.",
      "[=dodge] One long step, and it is behind you.",
      "[=dodge] You turn sideways, and there is just room for it to go by.",
      "[=flee] You go through a gap that you would not have gone through yesterday.",
      "[=flee] You run downhill, which is only a way of falling with some say in it.",
      "[=flee] Behind you something breaks, and somebody swears. Then it gets quiet.",
      "[=flee in] You take the first turn, the second, and the one that nobody would take.",
      "In the end you hear only yourself, and slow down.",
      "It is close, and you are quicker by the length of a coat.",
      "Left, right, and through a gap that was not meant for people."
    ],
    "try.run.tie": [
      "You are as fast as {who}, and not faster.",
      "[=flee] You get no nearer to safety, and {who} {gets|get} no nearer to you.",
      "[=flee] You round the corner, {who} {rounds|round} the corner, and there is another corner.",
      "[=flee] You both stop to breathe, ten steps apart, and look at each other.",
      "[=chase] You touch {her} sleeve, and the sleeve goes on without you.",
      "[=chase] {who} {is|are} gone round the bend, and you still have the dust of {hm} in your mouth.",
      "[=dodge] It misses you, and only because you fell over.",
      "[=dodge] It takes the sleeve, and the arm in it feels the wind.",
      "[=dodge] You get out of the way, and into the way of the next one.",
      "You run well, and it is not enough, but it was well run.",
      "You gain ten steps, you lose ten steps, and there you stand and breathe.",
      "It could go on like that until evening, and it does not."
    ],
    "try.run.loss": [
      "Your legs do what they can, and it is not enough.",
      "[tired] Your legs have been walking since this morning, and they tell you so.",
      "[=flee] Your foot finds a root, and the root has been there longer.",
      "[=flee] You look back to see how close {who} {is|are}. That close.",
      "[=flee] {who} {knows|know} a shorter way, and {stands|stand} at the end of it.",
      "[=flee] The gate at the end is shut, and it is a good gate.",
      "[=flee] You choose the way with the hill in it.",
      "[=flee] {who} {has|have} longer legs, and {uses|use} both.",
      "[=flee night] You run full tilt in the dark, and a fence stops you with great kindness.",
      "[=flee rain/storm] The ground is soap. Your feet go two ways, and neither is forward.",
      "[=flee town] Something large and slow backs out of a side street, and a man waves you to a stop.",
      "[=flee snow] In the snow you leave a line behind you that a child could read.",
      "[=flee beast furry] You have two legs, and {who} {has|have} the better number.",
      "[=chase] {who} {goes|go} through a gap that was not made for you.",
      "[=chase] {who} {turns|turn} left, a crowd turns with {hm}, and you have a choice of twenty backs.",
      "[=chase] You run well, and {who} {runs|run} as if {she} did it for a living.",
      "[=chase] A dog joins you, delighted, and gets between your legs.",
      "[=chase] {who} {pulls|pull} something heavy down behind {hm}, and you have to climb while {she} {runs|run}.",
      "[=dodge] You step aside, and it steps aside with you.",
      "[=dodge] You duck, and it was aimed low.",
      "[=dodge] You see it coming the whole way, and are still there when it arrives.",
      "[=dodge] You move at the right time, in the wrong direction.",
      "[=dodge] Your coat gets away. You are inside the other half of it.",
      "[=dodge] You jump aside, and there is a wall where you had planned to land.",
      "[=dodge] You see it, you know it, you are too late for it.",
      "[=dodge] Your boot is stuck for exactly as long as it takes.",
      "[=flee] {who} {is|are} not even running hard.",
      "[=flee] You run out of ground before {who} {runs|run} out of breath.",
      "[=flee] You choose left. Everything that was right is on the right.",
      "[=flee in] Every way in here comes back to the same room, and {who} {is|are} in it.",
      "Your legs are willing, and your boots are not.",
      "Left looked better than right, and left ends in a wall.",
      "You have run out of breath, and breath was all that you were running on."
    ],
    "try.run.loss10": [
      "You run straight into a place with one way in, and it is the one you came by.",
      "[=flee] You run round the corner, and the corner has {who} behind it.",
      "[=flee] The ground stops before you do.",
      "[=flee] You run in a circle. {who} {does|do} not, and {waits|wait} for you where you began.",
      "[=flee] You fall over the first thing in your way, and then over the second, which is you.",
      "[=chase] You catch the wrong one, and it takes a good while to explain.",
      "[=chase] {who} {leads|lead} you a long way out, and then is not there, and neither is the road.",
      "[=dodge] You throw yourself out of the way, and into everything that stands beside it.",
      "[=dodge] You duck behind {thing}, and {it} {t:comes|come} down with the blow.",
      "[=dodge] You move so early that there is plenty of time to aim again, and somebody does.",
      "Your own feet are in the way, and there are only two of them.",
      "You run with all your might, and in the wrong direction.",
      "Never have you been so slow, and never was it so important."
    ],
    "chase.begins": [
      "{who} {comes|come} after you, and {has|have} taken off {her} coat for it.",
      "{who} {looks|look} at you, {thinks|think} for a moment, and {begins|begin} to run.",
      "Behind you somebody starts to run, and it is {who}.",
      "{who} {is|are} after you, and {shouts|shout} your description to the whole neighbourhood.",
      "You hear steps, fast ones. They belong to {whom}, and they are not going anywhere else.",
      "[beast furry] {who} {lowers|lower} {her} head and {comes|come}.",
      "[beast] {who} {has|have} decided that you are the kind of thing one runs after.",
      "[person] “You there!” says {who}, and then {saves|save} {her} breath for running.",
      "[many] {who} {spread|spread} out like fingers and come after you.",
      "[night] A light starts to move behind you, and it moves at a run.",
      "{who} {drops|drop} what {she} {was|were} doing and {runs|run}, and what {she} {was|were} doing was important.",
      "[nobody] Somebody behind you begins to run, and there is nobody else to run after.",
      "[town] Children run along beside {whom}, for the fun of it. It is you they are all after.",
      "[wild] There is open ground ahead, {who} behind, and a good deal of both."
    ],
    "chase.away": [
      "You have lost {whom} somewhere behind you, with all {her} good reasons.",
      "{who} {gives|give} up. You hear it: the steps slow, stop, and turn round.",
      "The last you see of {whom} is a small shape with its hands on its hips.",
      "You stand behind a corner and hear {whom} run past it, twice.",
      "You are away. Your heart needs a little longer to believe it.",
      "You have run further than anybody is paid to follow.",
      "[beast] {who} {stops|stop} at some line that only {she} can smell, and {turns|turn} back.",
      "[night] The dark has you, and {who} {has|have} only the dark.",
      "[sea/#marsh/@ford/@bridge] You are across, and {who} {stands|stand} on the other bank and {thinks|think} about {her} shoes.",
      "You turn into one of those people who were here all along.",
      "[nobody] Nobody is running behind you any more. You go on for two more corners, to be polite.",
      "You keep running long after it is needed, and then you laugh, holding your side.",
      "[many] They are shouting to each other in three directions, and yours is not one of them.",
      "Behind you it is quiet, and it is the good kind."
    ],
    "chase.caught": [
      "A hand closes on your shoulder, and it belongs to {whom}.",
      "{who} {is|are} faster than {she} {looks|look}, and {has|have} you.",
      "You run out of breath and {who} {does|do} not.",
      "{who} {steps|step} out in front of you, not even angry, only out of breath.",
      "You go down together, you and {who}, and {she} {lands|land} on top.",
      "{who} {has|have} your coat, and you are still in it.",
      "[beast] {who} {is|are} on you before you have reached the tree. It was a good tree.",
      "[beast] Something hits you in the back of the knees, and it is {who}.",
      "[many] {who} have made a ring, and you are what is in it.",
      "[nobody] Fingers close on your collar, and that is the end of the running.",
      "[night] You run into {whom} in the dark, and {she} {was|were} hoping for that.",
      "That was the last corner, and {who} {is|are} already standing in it.",
      "[town] The crowd opens to let you through, and opens for {whom} as well.",
      "Your legs give up one step before {hers}."
    ],
    "try.force.win10": [
      "It gives at the first push, and takes a piece of the frame along.",
      "You brace yourself for a long fight, and it is over before you have set your feet.",
      "[person] {who} {goes|go} where you want {hm} to go, and a little further.",
      "[=force] {up:thing} {t:flies|fly} open so fast that {it} {t:knocks|knock} on the wall behind.",
      "[=force !e1] You lift it straight out of its hinges, and set it down beside the hole, tidily.",
      "[=break] One blow, and {thing} {t:falls|fall} into halves, as if somebody had drawn a line there for you.",
      "[=break] It breaks along an old crack, and now you know how it was put together, too.",
      "[=push] You push with one hand, and {thing} {t:rolls|roll} away like a pea.",
      "[=pull] You pull once, and it comes, with everything that was holding on to it.",
      "[=lift] Before you know it you hold it over your head, and only then wonder where to put it.",
      "[=lift] Up it comes, light as a basket. Somebody has been frightened by the look of it for years.",
      "[=block] You wedge it so well that the wall will give way before {thing} {t:does|do}.",
      "[=dig] The ground is soft here, because somebody has dug in this same spot before.",
      "[=dig] You are down to your waist before the first blister has made up its mind.",
      "[=cut] One cut, and it parts like bread.",
      "[=cut] You cut it so cleanly that both ends stay where they are for a moment, unaware.",
      "It gives way as if it had only been waiting to be asked.",
      "You use half your strength, and have to put the other half somewhere.",
      "One go, and it is done, and you stand there with your sleeves still rolled up."
    ],
    "try.force.win": [
      "You put your weight on it, and it thinks about that, and gives.",
      "It groans like an old man getting up, and then it is done.",
      "Something in it goes “tock”, and after that it is on your side.",
      "[tired] You have just enough left for this, and nothing left for the next one.",
      "[again] The first time you showed it who you are. This time it believes you.",
      "[person] {who} {pushes|push} back, and then {has|have} no more floor to push from.",
      "[=force !e1] {up:thing} {t:gives|give} way, and the lock stays behind, still locked.",
      "[=force] Your shoulder will be blue tomorrow. {up:thing} {t:is|are} open today.",
      "[=force] At the third run {thing} {t:stops|stop} being shut.",
      "[=force] It was made to keep out honest people, and wind. It lets you in.",
      "[=force] You take it low, near the foot, where nobody ever looks for rot. There is rot.",
      "[=force !e1] The hinges go before the lock does. Hinges always think that nobody is looking at them.",
      "[=break] You hit it where it is thinnest, and it is thinner than it looks.",
      "[=break] {up:thing} {t:breaks|break}, in three large pieces and one that you find later in your shoe.",
      "[=break] It cracks, waits a moment for the sake of its pride, and falls apart.",
      "[=break] It takes four blows. The fourth would have been enough.",
      "[=push] {up:thing} {t:moves|move}, first a finger, then a foot, and then {it} {t:goes|go} by {t:itself|themselves}.",
      "[=push] You find the place where it wants to tip, and help it to its decision.",
      "[=push] You walk your feet up behind you, with your back against it, and it slides.",
      "[=push] What stood here for years stands over there now, and there is a pale patch where it was.",
      "[=pull] It holds, holds, and then you are sitting down with it in your lap.",
      "[=pull] You wrap it twice round your hand and let your weight do the pulling.",
      "[=pull] It comes out slowly, with the sound of a boot leaving mud.",
      "[=pull] Dirt falls first, then dust, and then the thing itself lets go.",
      "[=lift] You lift with your legs, as every old porter tells you to, and he is right.",
      "[=lift] {up:thing} {t:rises|rise} off the ground, not far, but far enough.",
      "[=lift] You get your fingers under the edge, and the rest is only a matter of standing up.",
      "[=lift] You lift it as high as your knee, and your knee is all you needed.",
      "[=block] {up:thing} {t:stands|stand} in the way now, and would stand in anybody's way.",
      "[=block] You drag up what is heavy, and then what is heavier, and nothing will come through that today.",
      "[=block] It is shut with your back against it, and it stays shut when you step away.",
      "[=dig] You dig until the sound changes, and then you dig with your hands.",
      "[=dig] Under the grass is earth, under the earth is clay, and under the clay is what you wanted.",
      "[=dig] You make a hole, and beside it a hill. The hole is the useful one.",
      "[=dig] It is slow and dull and it works, like most digging.",
      "[=cut] You saw at it until your hand is hot, and then it lets go with a twang.",
      "[=cut] Strand by strand it gives up, and the last strand holds on longest.",
      "[=cut] The blade is not the best, but it is stubborn, and so are you. It is cut.",
      "[=cut] You cut away from yourself, like a sensible person, and it parts.",
      "[=use] Slowly, with your whole weight on {them}, {thing} {t:begins|begin} to move.",
      "[=use] {up:thing} {t:has|have} waited for somebody of your size.",
      "[=use] It takes your back, your legs and a loud breath, and then it goes.",
      "[=use] You heave, {thing} {t:grinds|grind}, and it is done.",
      "You set your teeth, and in the end something else gives way first.",
      "It takes three tries, and the third one counts.",
      "It groans, you groan, and it stops before you do."
    ],
    "try.force.tie": [
      "It moves a finger's width, and then it moves back.",
      "You are exactly as strong as it is, and it has more time.",
      "[person] You and {who} push against each other, and nobody goes anywhere.",
      "[again] It is a little looser than before, and still not loose.",
      "[=force] {up:thing} {t:opens|open} as far as a nose. You can see in, and that is all.",
      "[=force] There is a crack in it now that was not there before, and it is still shut.",
      "[=break] It has a dent, and you have a dent, and it is still whole.",
      "[=push] It rocks, it tips, and it comes back to where it likes to be.",
      "[=pull] You both pull, you and whatever holds it, and you are well matched.",
      "[=lift] You get it off the ground, and there is nowhere to go with it. You put it down again.",
      "[=block] It is blocked, more or less, and more or less is what gets through.",
      "[=dig] You dig until you meet a stone as wide as the hole.",
      "[=cut] You are through half of it, and the other half is the tough half.",
      "It moves by a thumb, and moves back again.",
      "You are as strong as it is, and that helps neither of you.",
      "Half way is as far as it goes, and half way is nowhere."
    ],
    "try.force.loss": [
      "You push, and it does not even creak.",
      "You give it everything, and it takes everything and stays as it was.",
      "{up:thing} {t:is|are} older than you and {t:has|have} seen this before.",
      "[tired] Your arms shake before you have begun, and it feels that.",
      "[person] {who} {stands|stand} as if somebody had planted {hm}.",
      "[again] You know the feel of it well by now. It has not changed.",
      "[=force] You run at it, and it stops you. There is a bar on the other side, a good one.",
      "[=force] {up:thing} {t:opens|open} outwards. You learn that with your shoulder.",
      "[=force] The frame gives a little, comes back, and is a frame again.",
      "[=force] Everything in it rattles, and everything stays where it is.",
      "[=force !e1] You kick it beside the lock, as one does. This lock was put in by somebody who knew that.",
      "[=force] Something heavy stands against it on the inside. You can feel it not caring.",
      "[=break] It rings like a gong, and there is not a scratch on it.",
      "[=break] You break the thing you hit it with. {up:thing} {t:is|are} well.",
      "[=break] It bends, waits until you stop, and bends back.",
      "[=break] You choose the one place that somebody has mended, and mended well.",
      "[=push] {up:thing} {t:has|have} no wish to travel.",
      "[=push] Your feet move. It is the wrong end of the business to move.",
      "[=push] You push until you see small lights, and it is still where it was put.",
      "[=push] There is a stone under it that you cannot see, and it holds the whole thing in place.",
      "[=pull] It comes a hand's width and then remembers what it is tied to.",
      "[=pull] You pull, and the end you have comes off. The other end stays.",
      "[=pull] You pull until your hands slide, and then you sit down, with empty hands.",
      "[=lift] You get one side up. The other side has to come as well, and will not.",
      "[=lift] You strain, it stays, and a button goes past your ear.",
      "[=lift] It is not fastened to the ground. It only feels like that.",
      "[=lift] There is nothing to hold it by. Whoever made it did not plan to move it again.",
      "[=block] You pile things up, and the pile walks off slowly down the slope.",
      "[=block] What you put in the way is pushed out of the way.",
      "[=block] There are two ways through here, and you have blocked one.",
      "[=dig] A hand down there is rock, and the rock goes on to the other side of the world.",
      "[=dig] The hole fills up from below as fast as you empty it from above.",
      "[=dig] You dig a good hole. There is nothing in it but the hole.",
      "[=dig] The sides fall in, twice, and the second time they take your spade.",
      "[=cut] The blade slides off, and your thumb gets out of the way just in time.",
      "[=cut] It has a hard core, and somebody meant you to find out late.",
      "[=cut] You blunt a good edge on it, and leave a line. A kind person would call it a cut.",
      "[=use] {up:thing} {t:does|do} not notice you.",
      "[=use] It would take two of you, and there is one.",
      "[=use] You heave until your ears sing. {up:thing} {t:stays|stay} where {it} {t:is|are}.",
      "[=use] It gives you a hand's width and takes it back.",
      "You do what you can, and it does nothing.",
      "Your hands are red now, and everything else is as it was.",
      "It has been like that for longer than you have lived, and it stays like that."
    ],
    "try.force.loss10": [
      "Something breaks, and it is not the thing you meant.",
      "[person] You run at {whom}, {she} {steps|step} aside, and the wall does not.",
      "[=force] The whole thing jams, crooked in its frame, and now not even {the:key} would open it.",
      "[=force] You go through it. That is, your arm does, and it takes a while to get it back.",
      "[=break] A piece of it comes back faster than you sent it.",
      "[=break] You break it, and also what it was holding up.",
      "[=push] It goes over the wrong way, slowly at first, and there is a lot of it.",
      "[=pull] It comes out all at once, and then everything that rested on it comes too.",
      "[=lift] You get it up to your chest, and from there it goes where it likes.",
      "[=lift] Something in your back says a short word.",
      "[=block] You block the way, thoroughly, with yourself on the wrong side of it.",
      "[=dig] You dig into water, and the water has been waiting for somebody to dig here.",
      "[=dig] The edge of the hole gives way, and you go to see the bottom of it in person.",
      "[=cut] You cut the wrong one, and it was the one that held the others.",
      "[=cut] The blade slips, and what you have cut is your own sleeve, very cleanly.",
      "There is a crack, and it is not the one that you had hoped for.",
      "You do it with such force that you have to sit down afterwards.",
      "It hits back, as far as a thing like that can."
    ],
    "try.craft.win10": [
      "It comes out better than the pattern, and you have a piece to spare.",
      "Your hands do it while you think of something else, and they do it well.",
      "[=pick] You touch it, and it opens. Either you are very good, or it was never locked.",
      "[=pick] You open it, and while you are at it you learn how to open its brothers.",
      "[=disarm] You take it apart in three movements, and keep the best piece. It is a very good piece.",
      "[=disarm] You find the one peg that holds the whole idea together, and put it in your pocket.",
      "[=trap] It is such a good trap that you have to walk round it yourself, twice, to believe it.",
      "[=repair] It is better now than when it was new, and it seems to know it.",
      "[=repair] You mend it, and behind the broken part you find what broke it.",
      "[=build] It stands, it holds, and somebody will ask one day who built it.",
      "[=carve] The knife finds what was in there already, and only takes the rest away.",
      "[=tie] It is a knot that sailors would bring their children to see.",
      "[=free] You pull one end, and all of it falls off, every knot at once.",
      "[=heal] The wound closes under your hands so neatly that it looks like a line drawn with one hair.",
      "[=heal] {who} {sits|sit} up, {asks|ask} for soup, and {wants|want} to know what you did.",
      "[=cook] It smells so good that a stranger sits down and holds out a bowl.",
      "[=cook] There is a second helping, and nobody gets up before it is gone.",
      "[=use] It does what it was built for, for the first time in years, and does it twice.",
      "Your hands know more than you do, and you let them.",
      "It turns out better than anybody had asked for.",
      "You are done so quickly that you look at it once more, in case it was a trick."
    ],
    "try.craft.win": [
      "The pieces go where they should, and stay there.",
      "It takes patience and a bad word, and you have both.",
      "You step back, look at it with your head on one side, and leave it alone. It is done.",
      "[night] You do it mostly by feel, and your fingers read the last part aloud to you.",
      "[again] You take it apart once more, turn one piece round, and now it goes.",
      "[=pick !e1] Five pins sit in there. Four are shy, and one has to be spoken to twice. It opens.",
      "[=pick] You listen while you turn. It says no, no, no, and then it says yes.",
      "[=pick !e1] It clicks. You wait, because clever ones click twice. It clicks again, and is open.",
      "[=pick !e1] You bend your wire into the shape of somebody else's key, and it is taken in as family.",
      "[=pick !e1] The lock is full of old grease and good will. It opens, slowly.",
      "[=pick e1] You turn the stone a little at a time, with your ear against it. It drops, and lets you by.",
      "[=pick e1] It is an old knot, tied by a left hand. You go in from the other side, and it opens.",
      "[=pick e1] You push each peg a hair's width with a thorn, until the last one sighs and slides.",
      "[=pick] {the:key} would have been quicker, and less fun. It is open.",
      "[=disarm] You hold down the plate, slide the peg across, and let your breath out last.",
      "[=disarm] You cut the cord with the slack in it, not the tight one. Nothing happens, which is what you wanted.",
      "[=disarm] You feed it a stick. It bites the stick, and is done for today.",
      "[=disarm] You lift the weight off with two fingers, and it hangs there, harmless and offended.",
      "[=trap] You set it, cover it, and step back in your own footprints.",
      "[=trap] You hang it at ankle height, where nobody has ever looked first.",
      "[=trap] The branch is bent, the loop is light, and there are leaves on top. It waits now.",
      "[=repair] It holds. You pull at it to be sure, and it goes on holding.",
      "[=repair] A wooden peg goes in where the good one was, and it does not notice the difference.",
      "[=repair] The mend is ugly and strong, like an old uncle.",
      "[=repair] You turn it over, tap it, listen, and tap it once more. It works.",
      "[=build] It is not straight, and it does not need to be. It stands.",
      "[=build] You use what lies about, and none of it had ever hoped to be useful again.",
      "[=build] It carries you, and then it carries you jumping. You call it finished.",
      "[=carve] The shavings curl, the shape comes out, and only one of your fingers gets in the way.",
      "[=carve] The marks go in deep, so that rain will need a hundred years to read them away.",
      "[=carve] Slowly it begins to look like something, and then it looks like the right thing.",
      "[=tie] You tie it, test it, and tie the end back in. It will hold until somebody unties it.",
      "[=tie] It is a plain knot, pulled tight. The plain ones hold.",
      "[=tie] {who} {pulls|pull} at the rope to be polite, and it does not move.",
      "[=free] The last knot gives, and {who} {rubs|rub} {her} wrists and {looks|look} at you.",
      "[=free] You work the loop over the hand, one knuckle at a time, and it is off.",
      "[=free] It takes a stone, a thorn and some skin, and then nothing holds {hm} any more.",
      "[=free] At last you have the end of it in your fingers. After that it is only unwinding.",
      "[=heal] You wash it, close it, and bind it. The blood looks for another way out, and finds none.",
      "[=heal] {who} {holds|hold} on to your sleeve while you work, and {lets|let} go when it is done.",
      "[=heal] The bandage is tight, clean, and turned in at the end, as it should be.",
      "[=heal] You find the place, press there, and count. At sixty it stops.",
      "[=heal] It will leave a mark, and the mark will be all that it leaves.",
      "[=cook] It is brown on the outside, done on the inside, and gone in a moment.",
      "[=cook] What you have goes in, and what you have turns out to get along.",
      "[=cook] It bubbles, it thickens, and it starts to smell like somebody's home.",
      "[=cook] It comes off the fire at the last good moment.",
      "[=use] You find out what {thing} {t:is|are} for, and it still works.",
      "[=use] You turn it, you press it, you turn it back, and then it understands you.",
      "[=use] There is a trick to {thing}, and it takes you only three tries to find it.",
      "[=use] Somebody built {thing} with care, and it lets you feel that.",
      "[=use] Slowly, and in the order in which it wants to be done, you do it.",
      "[=use] {up:thing} {t:groans|groan}, {t:gives|give} off some dust, and {t:does|do} it.",
      "The other way round it makes sense, and so you do it the other way round.",
      "Nobody would call it pretty, and it holds.",
      "You hold your tongue between your teeth, and that seems to help."
    ],
    "try.craft.tie": [
      "It nearly holds, and nearly is a word for things that fall down at night.",
      "You have it right except for one piece, and you are holding that piece.",
      "[=pick !e1] Four pins are up, and the fifth goes down again and takes the others with it.",
      "[=pick] It turns half way, and there it sits, neither shut nor open.",
      "[=disarm] It is not safe, and it has not gone off. You take your hands away very slowly.",
      "[=trap] It works, now and then. You would not like to bet on which.",
      "[=repair] It works as long as you hold it, and you cannot stand here all day.",
      "[=build] It stands until you let go of it.",
      "[=carve] It looks like a dog, or a chair. It was going to be neither.",
      "[=tie] The knot holds, and slides.",
      "[=free] You get one hand loose, and the other knot is only tighter for it.",
      "[=heal] It stops bleeding, and it does not close.",
      "[=cook] It can be eaten, by somebody who is thinking of something else.",
      "[=use] It nearly catches. You can feel where it would, and it does not.",
      "It holds as long as you hold it.",
      "You are one hand short, and one thumb is in the way.",
      "It is nearly right, and nearly is the whole difference."
    ],
    "try.craft.loss": [
      "The last piece does not fit, and it was the one that mattered.",
      "You do everything in the right order, and at the end it does nothing.",
      "[night] You drop the smallest part, and the dark puts its foot on it.",
      "[tired] Your eyes water, the small parts swim, and you have to put it down.",
      "[again] You make the same mistake, only faster.",
      "[=pick !e1] Your wire bends, and the lock keeps the end of it as a souvenir.",
      "[=pick !e1] You feel four pins, and there are six.",
      "[=pick] It would be easy, if it were not full of sand.",
      "[=pick] Something in there turns, and turns, and turns, and is not connected to anything.",
      "[=pick] It was made by somebody who used to open these. It stays shut.",
      "[=pick e1] The knot has been wet and dried so often that it is one lump. It stays shut.",
      "[=disarm] You know what every part of it does, except the one in the middle.",
      "[=disarm] It is put together so that it can only be taken apart by its mother. You leave it as it is.",
      "[=disarm] Your fingers are a size too large for the place where it matters.",
      "[=trap] You set it, and it goes off. You set it again, and it goes off while you look at it.",
      "[=trap] It is a good trap, and a blind man would see it from the road.",
      "[=trap] The branch you bent for it straightens itself and throws the whole thing into a tree.",
      "[=repair] You mend one crack, and it moves over and cracks beside the mend.",
      "[=repair] It needs a part that nobody has made since the maker died.",
      "[=repair] It looks whole. You touch it, and then it does not look whole.",
      "[=build] It stands, sways, bows to you, and lies down.",
      "[=build] One leg is short. You shorten the others, and now it is the wrong one again.",
      "[=build] The first good gust takes it apart and hands it back to you in pieces.",
      "[=carve] The knife goes with the grain, and the grain goes somewhere else.",
      "[=carve] A nose comes off. It is hard to go on from there.",
      "[=tie] It looks like a knot, and at the first pull it is a piece of string.",
      "[=tie] You run out of rope just before the part where it would have held.",
      "[=free] The knots have been wet, and dried, and wet again, and they are one thing now.",
      "[=free] You pull at the wrong end, and it is tighter than before.",
      "[=free] Whoever tied this was afraid, and pulled hard. You cannot undo it.",
      "[=heal] It bleeds through the first cloth, and then through the second.",
      "[=heal] You do what you know, and {she} {needs|need} what you do not know.",
      "[=heal] {who} {bites|bite} {her} lip and {says|say} that it helps. It does not help.",
      "[=heal] Your hands are not quiet enough for it. You have to stop.",
      "[=cook] It is black on the outside, and on the inside it still remembers being alive.",
      "[=cook] You take your eyes off it for as long as it takes to sneeze.",
      "[=cook] It tastes of smoke, and then of pot.",
      "[=use] You turn it one way, and then the other, and it was a third way.",
      "[=use] {up:thing} {t:has|have} not been used for a hundred years, and would like to keep it so.",
      "[=use] Something in {thing} is missing, and it was the piece that did the work.",
      "[=use] You do it as you think it is done. It is not done like that.",
      "[=use] It moves a little, to be polite.",
      "There is one piece left over, and it was the important one.",
      "You have followed the rules. It has not.",
      "It looks right, and then it stops looking right."
    ],
    "try.craft.loss10": [
      "It comes apart in your hands, and will not go together again.",
      "What was half broken is whole broken now, and there is a smell.",
      "[=pick !e1] Your wire snaps inside the lock, and now it will not take even its own key.",
      "[=pick] It jams for good, with a small, satisfied sound.",
      "[=pick] Whatever you turned was the wrong thing, and it has turned for good.",
      "[=disarm] You find the peg that holds it back, and you find it by pulling it out.",
      "[=disarm] There were two of them. You have taken care of the one that was there to be found.",
      "[=trap] It works. You are in it.",
      "[=repair] You straighten it, and it is straight now, in two pieces.",
      "[=build] It falls down, and it falls on the part of you that was admiring it.",
      "[=carve] It splits from top to bottom, and the good half is the one that hits the ground.",
      "[=tie] You step back to look at the knot, and find that your own foot is in it.",
      "[=free] You pull the wrong end, and the right one is now twice as tight.",
      "[=heal] It opens again, wider, and {who} {stops|stop} telling you that it does not hurt.",
      "[=cook] It catches fire, and the fire does not improve it.",
      "[=cook] You taste it first, as a cook should. You are also the last.",
      "[=use] {up:thing} {t:does|do} something, suddenly, and it is not at all what you meant.",
      "[=use] You pull at the part that should stay where it is.",
      "[!person] What was one thing is several things now.",
      "It will take longer to undo than it took to do.",
      "You have made it worse, and you have made it worse thoroughly.",
      "You look at your fingers afterwards, and count them."
    ],
    "try.wits.win10": [
      "You see it at once, and then you see what is behind it.",
      "It is as clear as if somebody had written it down for you, with a drawing.",
      "[=search] You go straight to the right place, as if you had put it there yourself.",
      "[=search] You find it with your eyes shut. You shut them for a joke, and it worked.",
      "[=search] You search as others knock: once, in the right spot, and it comes to the door.",
      "[=examine !person] You turn it over once, and it tells you everything, like a child asked by its grandmother.",
      "[=examine !person] You know now what {thing} {t:is|are}, and what {it} {t:was|were} before that.",
      "[=examine] You take one look at {whom}, and could write {her} life down as far as last week.",
      "[=look] You see for as far as there is anything to see, and then one thing more.",
      "[=listen] You hear every word, the pauses too, and what {she} {thinks|think} in the pauses.",
      "[=listen] You hear it so well that you could join in.",
      "[=smell] You smell what was here, when it left, and what it had for supper.",
      "[=taste] Salt, smoke, and one thing more, and you know exactly where that one thing grows.",
      "[=touch] Your fingers know it before you do, and they are right about all of it.",
      "[=read] You read it faster than it was written, and you read what was meant, too.",
      "[=think] Three things that never met shake hands in your head, and now it is plain.",
      "[=remember] You remember the place, the day, the weather, and what was written on the wall behind it.",
      "[=hunt !way] You follow it so well that you are there before it is, sitting down.",
      "[=count] You count them at one glance, as others see a face.",
      "[=examine person] You look at {whom} as one looks through a clean window.",
      "[=examine person] {who} {says|say} one thing, {her} hands say another, and you hear both at once.",
      "[=examine person] You could finish {her} sentences now, and the ones {she} {is|are} not going to say.",
      "[=examine person] {who} {has|have} not noticed anything. You have noticed everything.",
      "[=examine person] One corner of {whose} mouth tells you more than the whole mouth has.",
      "[=hunt way] You find a short cut, and it really is short.",
      "[=hunt way] You go straight, as if somebody had drawn you a line, and the road is much longer.",
      "[=hunt way] A goat shows you a way that no map has, and asks nothing for it.",
      "It lies in front of you like an open book, with pictures.",
      "At first sight you have it, and it is almost rude of you.",
      "One look, and you could draw it."
    ],
    "try.wits.win": [
      "You go over it slowly, and it gives itself away.",
      "Something does not fit, and you stay with that one thing until it does.",
      "[night] Slowly your eyes get used to the dark, and the dark begins to have edges.",
      "[again] Now that you know what it is not, you see what it is.",
      "[tired] Your eyes are sore, and still it is they who find it.",
      "[=search] You look where a lazy person would hide something, and a lazy person did.",
      "[=search] You leave the front alone and go round to the back, like dust.",
      "[=search] There is dust on everything but one place, and that is your place.",
      "[=search] You take it corner by corner. The fourth corner has something to say.",
      "[=search] One piece sounds different when you tap it, and behind that piece is the reason.",
      "[=search] You move what has not been moved for years, and there it is, a little ashamed.",
      "[=search] You look twice, once as yourself and once as the person who hid it.",
      "[=examine !person] Up close it is a different thing, and a more interesting one.",
      "[=examine !person] There is a scratch on it that runs the wrong way, and the scratch explains the rest.",
      "[=examine !person] You hold it to the light, and the light goes through in one place where it should not.",
      "[=examine !person] You look at what is worn and what is not, and that tells you how it was used.",
      "[=examine] {her} hands, {her} shoes and {her} eyes tell three stories, and you believe the shoes.",
      "[=examine !person] You ask each part of it what it is for, and one of them has no answer. That is the one.",
      "[=look] You look long enough for the birds to forget you, and then things begin to move again.",
      "[=look] You let your eyes go where they want, and they stop at the right place.",
      "[=look] From here you can see how it all hangs together, and where it hangs by a thread.",
      "[=look] One thing here does not belong, and it tries hard to look as if it did.",
      "[=listen] You hold your breath, and hear the rest.",
      "[=listen] You shut your eyes, and your ears come forward and do the work of four.",
      "[=listen] You let the loud things go by, one after another, and wait for the quiet one.",
      "[=listen] Under the noise there is a smaller noise, and that is the one you came for.",
      "[=listen] {who} {talks|talk} quietly, and the wall is thinner than {she} {thinks|think}.",
      "[=listen] Everything here has its own small noise, and you learn which is whose.",
      "[=smell] You sort the smells one by one, like washing, and the last one is the answer.",
      "[=smell] Your nose goes ahead, and the rest of you learns from it.",
      "[=smell] You breathe in through the nose, twice, and at the second time you have it.",
      "[=taste] It tastes of what it is, and a little of what somebody has put in.",
      "[=taste] You take a drop on the tip of your tongue. It is not poison. It is only bad.",
      "[=taste] One lick tells you more than an hour of looking would have.",
      "[=touch] With shut eyes and two fingers you follow it round, and the fingers stop by themselves.",
      "[=touch] You run a thumb along it and stop where the thumb stops.",
      "[=touch] It feels like one thing from above and like another from below, and below is right.",
      "[=read] The hand is bad, the spelling is worse, and what it says is quite clear.",
      "[=read] You read it twice. The second time you read the part that was meant to be skipped.",
      "[=read] Half the letters are gone, and the other half remember them.",
      "[=read] It takes a while, and then the marks stop being marks and say something.",
      "[=think] You lay it out in order, piece by piece, and the gap has the shape of the answer.",
      "[=think] You go back to the beginning, and at the beginning it was already there.",
      "[=think] Somebody has told you the truth by accident, and you have just noticed when.",
      "[=remember] It comes back with the smell of rain and somebody's kitchen, and the name comes with it.",
      "[=remember] You have seen this before, on another wall, with the head on the other side.",
      "[=remember] You had put it away among the useless things, and there it is.",
      "[=hunt !way] A bent stalk, a turned stone, one hair on a thorn: it went this way, slowly.",
      "[=hunt !way] The tracks go round in a ring, and you wait where the ring closes.",
      "[=hunt !way] You keep the wind in your face, and what you follow never learns your name.",
      "[=hunt !way] You find where it drank, where it slept, and at last where it is.",
      "[=count] You count from the left and then from the right, and both of you agree.",
      "[=count] It is an exact number, and somebody will not like it.",
      "[=count] You count aloud, and at the end nobody corrects you.",
      "[=examine person] You let {hm} talk, and watch {her} thumbs.",
      "[=examine person] {who} {looks|look} up and to the left at one word, and it is that word you wanted.",
      "[=examine person] You stop listening to what {who} {says|say}, and begin to see it.",
      "[=examine person] {whose} foot is pointing at the way out. The rest of {hm} is smiling.",
      "[=examine person] You ask something harmless, look closely, and there it is.",
      "[=examine person] {who} {touches|touch} {her} collar, always at the same place in the talk.",
      "[=examine person] You wait for the moment when {her} face forgets that you are there. It comes.",
      "[=examine person] Something in the voice is thinner than the rest, and you put your finger through it.",
      "[=examine person] {who} {is|are} a good talker, and a bad listener to {self}.",
      "[=examine person] You have seen that look before, on people who count under their breath.",
      "[=examine person] The smile arrives a little late, as if it had come from far away.",
      "[=examine person night] The lamp is between you, and it shines on {whom}, and not on you.",
      "[=examine person again] You had missed it the last time. {who} {does|do} it again.",
      "[=examine person kind] {who} {hides|hide} little from you, and the little stands out.",
      "[=examine person sour] {who} {is|are} so busy disliking you that {she} {forgets|forget} to be careful.",
      "[=hunt !way] You kneel down, and the ground begins to talk. This one, then that one, and this one in a hurry.",
      "[=hunt !way] You go slowly, and stop often, and it does not know that it is no longer alone.",
      "[=hunt !way] There is hair on the bark, and it is still warm where it lay.",
      "[=hunt !way] You lose the track, go back to the last good print, and find where it turned.",
      "[=hunt !way] You wait where it will come to drink, and it comes to drink.",
      "[=search] Most things are hidden by lazy people. You bend down once, and are glad of it.",
      "[=search] You ask yourself what is wrong with the picture. It is the lower left corner.",
      "[=search] Like a hen you go over it, one step, one look, one step.",
      "[=search] You let your foot decide, and the foot stops at a hollow place.",
      "[=listen] You stand like a post until the place has forgotten you, and then it talks.",
      "[=listen] The wind drops for a moment, and in that moment you hear it.",
      "[=listen] You listen past the drip, past the wind and past your own blood.",
      "[=use] You look at {thing} until you see how it is meant.",
      "[=use] It is a kind of puzzle, and you have the kind of head for it.",
      "[=use] You read {thing} as others read a face.",
      "[=hunt way] You put the sun on your left ear, and keep it there.",
      "[=hunt way] You find a stream, and the stream knows the way.",
      "[=hunt way] You see a stone with a mark, and then the next one. Somebody has gone here before you.",
      "[=hunt way] You climb up on something, look round, and come down with a direction.",
      "[=hunt way] Moss, wind and birds: two out of three agree, and you go with the two.",
      "[=hunt way] You keep to the left of everything, and it brings you out where you wanted."
    ],
    "try.wits.tie": [
      "There is something here, and you cannot say what.",
      "You have it on the tip of your tongue, and there it stays.",
      "[=search] You have a feeling about one corner. The corner does not share it.",
      "[=examine !person] It is very old or very well made, and you would not like to swear which.",
      "[=examine] {who} {is|are} hiding something, and that is all that {she} {is|are} not hiding.",
      "[=look] You almost see it. Then your eye blinks, as eyes do.",
      "[=listen] You hear that there are words, and not which ones.",
      "[=smell/=taste/=touch] You know this, and you do not know from where.",
      "[=read] You can read every word of it but the one in the middle.",
      "[=think/=remember] It almost makes sense, as a dream does until breakfast.",
      "[=hunt !way] The track goes into the water, and there are two banks.",
      "[=count] You count twice and get two numbers, one apart.",
      "[=examine person] {who} {is|are} not telling you something. That is as far as you get.",
      "[=examine person] There was something in {her} face just now. It has gone back in.",
      "[=examine person] You look at {whom}, {who} {looks|look} at you, and both of you learn the same amount.",
      "[=examine person] You would almost say that {who} {is|are} lying. Almost is not a thing one can say.",
      "[=hunt way] You find the way, lose it, and find another that looks very like it.",
      "[=hunt way] You are not lost. You are only not sure.",
      "It is all there but the last piece, and the last piece is laughing.",
      "You see that there is something, and you do not see what.",
      "Half of it is clear to you. It is the half that does not matter."
    ],
    "try.wits.loss": [
      "For a long time you look at it, and it looks back like any other thing.",
      "[night] What you take for the answer is a bush.",
      "[again] You go over the same ground, and you have already worn a path in it.",
      "[tired] The same thing passes in front of your eyes three times before you give up.",
      "[rain/storm] The rain has gone over all of it with a wet cloth.",
      "[=search] You turn everything over and put everything back, and your hands are dirty.",
      "[=search] You look under it, behind it and inside it. There is a spider, and she is as surprised as you.",
      "[=search] You find a button. It is one of yours.",
      "[=search] There are a hundred places to hide something here, and you have looked in sixty.",
      "[=search] Whoever put it away had more time than you have.",
      "[=search] You search until everything looks as if it had been searched, and that is all you find.",
      "[=examine !person] It is {a:thing}. You look at {them} for some time, and {it} {t:goes|go} on being just that.",
      "[=examine !person] You find the front, the back and the price, and none of them tells you anything.",
      "[=examine !person] You are sure that there is something odd about it. You were sure about the last one, too.",
      "[=examine] {who} {looks|look} back at you with a face like a shut door.",
      "[=examine !person] It has a scratch, a stain and a dent, like everything else here.",
      "[=look] There is a great deal to see, and none of it is what you are looking for.",
      "[=look] You look until your eyes water, and then you see even less.",
      "[=look] The light is wrong for it. It would have to come from the other side.",
      "[=look] What you want to see is behind something, and that something has no plans.",
      "[=listen] You hear your own blood going round, and it has nothing new to say.",
      "[=listen person] {who} {coughs|cough} just over the word that mattered.",
      "[=listen] You listen so hard that you hear your collar move.",
      "[=listen] You press your ear to it and hear wood. It is quite thick wood.",
      "[=listen] There is wind, there is water, and behind the two of them you can make out nothing.",
      "[=smell] It smells of a place where many things have smelled.",
      "[=smell] Your nose is full of the last thing you ate.",
      "[=smell] You breathe in deep, and what you get is a cough.",
      "[=taste] It tastes bitter. A great many things do.",
      "[=taste] You taste it, and all you learn is that you should not have.",
      "[=touch] It is cold, smooth and in no way helpful.",
      "[=touch] You feel along it from end to end, and at the end you have a splinter.",
      "[=read] It is written in a language that you know only from curses.",
      "[=read] Water has read it before you, and has not left you much.",
      "[=read] You read it to the bottom, and could not tell anybody what it said.",
      "[=read] You make out a name, a number and a stain, and the stain is the clearest.",
      "[=think] You think about it until you are sure, and then you see that it was about something else.",
      "[=think] There are six ways to put this together, and all six of them limp.",
      "[=think] Your head goes round it as a dog goes round a hedgehog.",
      "[=remember] You know that you knew it.",
      "[=remember] What comes back is a song, all four verses, and it has nothing to do with this.",
      "[=remember] You remember the face, the hat and the weather, and not the name.",
      "[=hunt !way] The tracks begin, go on for ten steps, and end, as if it had been picked up.",
      "[=hunt !way] You follow it for a long way, and it turns out to be a goat.",
      "[=hunt !way] It has gone over stone, and stone keeps its mouth shut.",
      "[=hunt !way] What you hunt has better ears than you have feet.",
      "[=count] They will not hold still.",
      "[=count] You lose your place at forty and have to thank a passing cat for it.",
      "[=examine person] {whose} face is as open as a field, and there is as much written on it.",
      "[=examine person] {who} {notices|notice} that you are watching, and {gives|give} you {her} good side.",
      "[=examine person] You watch {her} hands. They are folding a cloth. They fold it very well.",
      "[=examine person] {who} {tells|tell} you a long story, and you have been looking at {her} hat the whole time.",
      "[=examine person] For a moment you are sure. Then {who} {sneezes|sneeze}, and it was only that.",
      "[=examine person] Either {who} {is|are} honest, or {she} {has|have} been at this for longer than you.",
      "[=examine person] {who} {blinks|blink} when others blink, and {smiles|smile} when others smile.",
      "[=examine person] You look for a crack, and {who} {seems|seem} to be made in one piece.",
      "[=examine person] Everything about {whom} says that there is nothing about {hm}.",
      "[=examine person] You look so hard at {whom} that you miss the end of the sentence.",
      "[=examine person night] Half of {her} face is in the shadow, and it is the half you needed.",
      "[=examine person again] {who} {has|have} noticed you noticing, and {keeps|keep} still.",
      "[=examine person sour] You look at {whom} hard, and {who} {looks|look} back harder.",
      "[=examine person tired] {whose} mouth moves, and you see two of it.",
      "[=hunt !way] Rain has gone over the tracks, or a goat, or both.",
      "[=hunt !way] You follow the signs to the river, and the river has no signs.",
      "[=hunt !way] You are upwind. That is a small word for a large mistake.",
      "[=hunt !way] There are so many tracks here that it must have been a dance.",
      "[=hunt !way] You wait where it should come by. It has not been told.",
      "[=search] You find what everybody finds here: a nail, some string, and the way back.",
      "[=search] You look in all the places where you would have put it. It was somebody else who put it there.",
      "[=search] Your eyes slide off everything, as if somebody had oiled it.",
      "[=search] You have dirt up to the elbows, and that is what you have.",
      "[=listen] You hold your breath to hear better, and then you hear mainly that.",
      "[=listen] It is quiet. It is so quiet that you begin to hear things, and they are not there.",
      "[=listen] You catch a word, and then another word, and they do not know each other.",
      "[=use] {up:thing} {t:says|say} nothing to you.",
      "[=use] You turn it over in your mind, and there is no handle on it.",
      "[=use] It means something. It does not mean anything to you.",
      "[=hunt way] You follow what looks like a path. It has been made by goats, for goats.",
      "[=hunt way] The hill that you have been walking toward turns out to be a cloud.",
      "[=hunt way] You go round in a fine large circle, and greet your own footprints.",
      "[=hunt way] Every way looks right for a hundred steps, and then it has thorns.",
      "[=hunt way] You ask a scarecrow for the way, and do as it says. It has only one arm to point with.",
      "It stays as it is, and it keeps its mouth shut.",
      "Your eyes are open, and nothing comes in.",
      "You are thinking of three other things at the same time."
    ],
    "try.wits.loss10": [
      "You are quite sure of what you see, and it is not so.",
      "You are so close to it that you put your foot on the only proof.",
      "[=search] You put your hand into a gap, and the gap shuts on it.",
      "[=search] You turn over the one thing that was holding up the others.",
      "[=examine !person] You hold it upside down, and it takes you a long time to be wrong about it.",
      "[=examine] You read the whole life of {whom} in {her} face, and it is somebody else's life.",
      "[=look] You stare so long that something flies into your eye, and now you see half of everything.",
      "[=listen] You hear your name, quite clearly. Nobody said it.",
      "[=listen] Something small walks into your ear, and for some time you hear only that.",
      "[=smell/=taste] Something goes up your nose and stays there, and for some time everything smells of fish.",
      "[=touch] It comes off on your hand, and it does not come off your hand.",
      "[=read] You read it aloud, and it was one of those that should not be.",
      "[=read] It says the opposite. You will find that out later, and further away.",
      "[=think] You have worked it all out, and there is only one mistake in it, right at the start.",
      "[=remember] You remember it perfectly, and it was your cousin that it happened to.",
      "[=hunt !way] You follow the tracks for a long time. They are yours.",
      "[=hunt !way] You creep up on it for a long time, and at the end it is a sack.",
      "[=count] You are off by one. With some things, one is a lot.",
      "[=examine person] You stare so openly that {who} {asks|ask} whether {she} {has|have} something on {her} nose.",
      "[=examine person] You are now quite certain about {whom}, and quite wrong.",
      "[=examine person] You read {whom} like a book, and it is the wrong book, and upside down.",
      "[=examine person] You bend forward to see {her} eyes, and your foreheads meet.",
      "You find an answer at once. It belongs to some other question.",
      "You take a step back to see it better, and there is no step.",
      "[=search] You open the one thing that somebody had shut for a reason.",
      "[=search] Something small and angry lives here, and now it lives in your sleeve.",
      "[=look] You look right at it, wonder what it is doing there, and look somewhere else.",
      "[=listen] You put your ear to it, and something on the other side knocks.",
      "[=read] You have it by heart now, with three mistakes in it, all of them important.",
      "[=think] Your reasons are all good, and they lead you straight into the wall.",
      "[=remember] You are certain of it. You are thinking of another town.",
      "[=hunt !way] The tracks lead you into a bog, and there they are laughing at you.",
      "[=examine person] You tell {whom} what you have seen in {her} face, and it is the soup.",
      "[=hunt way] You are now so lost that even the crows look sorry.",
      "[=hunt way] You walk for hours, with great certainty, in the wrong direction.",
      "[=hunt way] You mark the trees so as not to go in a circle. After a while all the trees have marks.",
      "The explanation is a very good one, and it is wrong.",
      "You look so hard that you see things that are not there."
    ],
    "try.sway.win10": [
      "{who} {agrees|agree} before you have finished, and {seems|seem} to think that it was {her} own idea.",
      "{who} {says|say} yes, and {looks|look} ten years younger for having said it.",
      "[again] {who} {was|were} only waiting for you to come back and say it once more.",
      "[=persuade] {who} {has|have} been hoping for years that somebody would say exactly that.",
      "[=persuade] You make three points, and {who} {adds|add} the fourth.",
      "[=persuade] {who} {starts|start} to argue with {self}, on your side, and {wins|win}.",
      "[=bribe] {who} {puts|put} it away so fast that you are not sure you ever held it. Then {she} {winks|wink}.",
      "[=ask] {who} {tells|tell} you, and {draws|draw} it in the dust as well, with little trees.",
      "[=promise] {who} {believes|believe} you so completely that you begin to believe it yourself.",
      "[=flirt] {who} {walks|walk} into a post on the way past, and {begs|beg} the post's pardon.",
      "[=joke] {who} {laughs|laugh} until {she} {has|have} to hold on to something, and then it starts again.",
      "[=calm person] {who} {breathes|breathe} out, {sits|sit} down, and {asks|ask} how your day has been.",
      "[=calm beast furry] {who} {lies|lie} down on your foot and {goes|go} to sleep. The foot goes to sleep, too.",
      "[=tame] {who} {looks|look} you over, {thinks|think} about it, and {decides|decide} that you are {hers}.",
      "[=trade/=sell] {who} {shakes|shake} your hand with both of {hers}, and {thanks|thank} you for your patience.",
      "[=help] You do it in one go, and {who} {looks|look} round for the rest of the work. There is none.",
      "You say one sentence, and it turns out that it was enough.",
      "It goes so smoothly that you look round for the catch.",
      "You had three more reasons ready, and you keep them."
    ],
    "try.sway.win": [
      "{who} {listens|listen}, {sighs|sigh}, and {gives|give} way.",
      "{who} {says|say} no, {looks|look} at your face, and {says|say} yes.",
      "It takes a while. {who} {walks|walk} round it three times first, like a dog round its bed.",
      "[person] “Well,” {says}, and after that word it is only a question of when.",
      "[sour] {who} {does|do} not like you any better for it, and {does|do} it all the same.",
      "[kind] You had more reasons ready. {who} {needs|need} none of them.",
      "[night] At this hour {who} {agrees|agree} to anything that ends with sleep.",
      "[again] {who} {has|have} thought about it since the last time, and {has|have} come round.",
      "[rain/storm] “Yes, yes,” {says}, “only let us get out of the rain.”",
      "[=persuade] You leave a silence at the right place, and {who} {falls|fall} into it.",
      "[=persuade] {who} {looks|look} for a hole in it, {finds|find} one, and {climbs|climb} through it to your side.",
      "[=persuade] You say it plainly, once, and {who} {runs|run} out of reasons before you do.",
      "[=persuade] “When you put it like that,” {says}. You had put it like that twice already.",
      "[=persuade] {who} {has|have} folded {her} arms. By the end they have come undone by themselves.",
      "[=persuade] You give {whom} a way to say yes that sounds like no, and {she} {takes|take} it.",
      "[=persuade] {who} {counts|count} on {her} fingers what it will cost, {runs|run} out of fingers, and {nods|nod}.",
      "[=persuade] {who} {was|were} going to agree from the start, and {enjoys|enjoy} being asked.",
      "[=persuade] You let {whom} correct one small thing. After that it is {hers}, and {she} {defends|defend} it.",
      "[=bribe] {who} {looks|look} at the sky while {her} hand does the talking.",
      "[=bribe] {up:coin} change sides, and so {does|do} {who}.",
      "[=bribe] “For the roof,” {says}, and it is gone. There is nothing wrong with the roof.",
      "[=bribe] {who} {weighs|weigh} it without looking down. It seems to be the right weight.",
      "[=bribe] {who} {puts|put} {her} hat on it, and when the hat goes, the matter is closed.",
      "[=bribe] {who} {explains|explain} that {she} never {takes|take} anything. Then {she} {takes|take} it.",
      "[=ask] You ask it as if it did not matter, and so {who} {answers|answer}.",
      "[=ask] You begin with the weather, go on to the goats, and arrive there by yourself.",
      "[=ask] {who} {shrugs|shrug} and {tells|tell} you. It turns out that nobody has ever asked.",
      "[=ask] {who} {sees|see} no harm in telling you, and {sees|see} it a moment later.",
      "[=promise] In your face {who} {looks|look} for the lie, and there is none to find.",
      "[=promise] You give {hm} your word, and {who} {puts|put} it away with care, like a good spoon.",
      "[=promise] {who} {spits|spit} in {her} hand and {holds|hold} it out. It is a good, old, damp custom.",
      "[=flirt] {who} {finds|find} something to do that is a little closer to you.",
      "[=flirt] {who} {laughs|laugh} at something that was not a joke, and {touches|touch} {her} hair.",
      "[=flirt] You say one word about {her} eyes, and {she} {forgets|forget} what {she} {was|were} about to refuse.",
      "[=flirt] {who} {says|say} that this has not worked on {hm} for years. It works.",
      "[=joke] The laugh gets out through {her} nose. {who} had been trying to keep it in.",
      "[=joke] It is the old one about the goose. {who} {has|have} not heard it, or {is|are} very polite.",
      "[=joke] You tell it badly, and that is what does it.",
      "[=joke] {who} {laughs|laugh} late, and then too long, and then {is|are} on your side.",
      "[=calm person] {who} {stops|stop} shouting in order to hear you, and then {has|have} stopped.",
      "[=calm person] You talk about small things, until {who} {remembers|remember} that there are some.",
      "[=calm beast furry] You look at the ground and talk nonsense, and the hair on {her} back lies down again.",
      "[=calm beast] {who} {smells|smell} your hand, and {finds|find} nothing there to be angry with.",
      "[=calm] You breathe slowly, and after a while {who} {breathes|breathe} the same way.",
      "[=calm] Your hands are open and low. {who} {looks|look} at them until {she} {believes|believe} them.",
      "[=tame] {who} {takes|take} one step. You take none. {she} {takes|take} another.",
      "[=tame] You share what you have to eat. {who} {eats|eat} {her} share, and then yours.",
      "[=tame] You turn your back on {hm}, which is rude among people and polite among beasts. It works.",
      "[=tame] {who} {puts|put} a wet nose into your sleeve, and that settles it.",
      "[=trade/=sell] You name a price. {who} {holds|hold} {her} heart, {gets|get} better, and {shakes|shake} your hand.",
      "[=trade/=sell] {who} {walks|walk} away slowly, and {comes|come} back at the same speed. Done.",
      "[=trade/=sell] You both say that this is the last price, four times, and at the fifth you mean it.",
      "[=trade/=sell] {who} {turns|turn} it over, {finds|find} three faults, and {is|are} happy with all of them.",
      "[=help] You offer. {who} {says|say} that {she} {needs|need} nobody, and {moves|move} over to make room.",
      "[=help] You take the heavy end, and {who} {looks|look} at you as at a dry day.",
      "[=help] You ask nothing for it. That worries {whom} more than the rest, but {she} {lets|let} you.",
      "[=joke] With a straight face you tell it, and {whose} own does not stay straight for long.",
      "[=joke] {who} {repeats|repeat} the last line under {her} breath, to have it for later.",
      "[=joke] There is a snort, and then {who} {has|have} to put down what {she} {is|are} holding.",
      "[=joke] It is about a goat, a judge and a ladder. {who} {knows|know} the goat.",
      "[=joke] {who} {laughs|laugh} at the wrong place, and that place turns out to be funny.",
      "[=joke] You had forgotten the end, and make up another one. It is better.",
      "[=joke] {who} {says|say} that this was a terrible joke, and {wants|want} to hear another.",
      "[=joke] {who} {shakes|shake} {her} head and {shakes|shake} with the rest of {her} as well.",
      "[=joke kind] {who} {is|are} already laughing when you say “once there was”.",
      "[=joke sour] The corner of {whose} mouth goes up, against orders.",
      "[=joke night] You both have to laugh quietly, which makes it much worse.",
      "[=joke again] You tell the other one, about the goose's brother. It runs in the family.",
      "[=persuade] You take away {whose} objections one by one, and hang them up neatly.",
      "[=persuade] {who} {sees|see} it from your side for a moment, and {stays|stay} there.",
      "[=persuade] You talk about what would happen otherwise, and leave the end of it to {whom}.",
      "[=persuade] {who} {nods|nod} at the first point, and at the second {she} {forgets|forget} to stop.",
      "[=persuade] There is a long breath, and at the end of the breath there is a yes.",
      "[=persuade] “Do not tell anybody that it was so easy,” {says}.",
      "[=persuade] You ask for a little more than you need, and {who} {gives|give} you what you need.",
      "[=persuade] You repeat what {who} said, only better, and {she} {agrees|agree} with {self}.",
      "[=ask] You let the question lie there, and {who} {picks|pick} it up.",
      "[=ask] It is out before {who} {has|have} thought about whether to say it.",
      "[=ask] {who} {looks|look} at your face, and it seems to be the kind that one tells things to.",
      "[=ask] You guess, and guess wrong on purpose, and {who} {corrects|correct} you.",
      "You find the right words, and for once at the right time.",
      "With a smile and some patience it can be done, and you have both today.",
      "Ask for less, get a little more: today it works like that."
    ],
    "try.sway.tie": [
      "{who} {is|are} almost persuaded, and almost is where {she} {stays|stay}.",
      "[person] “Perhaps,” {says}, and it is not the kind of perhaps with a yes in it.",
      "{who} {says|say} yes to one half of it, and no to the half you need.",
      "{who} {wants|want} to think about it. {she} {begins|begin} at once, and {does|do} not stop.",
      "[again] {who} {has|have} moved a little since the last time, and it is still not enough.",
      "[=bribe] {who} {pushes|push} it back to you with one finger. The finger would rather have kept it.",
      "[=ask] {who} {answers|answer}, and it is the answer to some other question.",
      "[=promise] “I would like to believe that,” {says}, and {leaves|leave} it there.",
      "[=flirt] {who} {smiles|smile}, and {goes|go} on with {her} work.",
      "[=joke] {who} {nods|nod}, as one does at the funeral of somebody else's uncle.",
      "[=calm] {who} {stops|stop} where {she} {is|are}, no nearer and no calmer.",
      "[=tame] {who} {eats|eat} what you hold out, and {goes|go} back to where {she} {was|were}.",
      "[=trade/=sell] You are {a:coin} apart, and neither of you will be the one to cross over.",
      "[=help] You help, {who} {helps|help}, and when you are done it stands where it stood.",
      "It is not a no. It is not a yes either.",
      "You nearly have it, and then it slips.",
      "There is a pause, and in the pause it goes against you, by a hair."
    ],
    "try.sway.loss": [
      "{who} {hears|hear} you out to the end. Then {she} {says|say} no.",
      "{who} {listens|listen} to all of it, and {hears|hear} none of it.",
      "You have several good reasons. {who} {has|have} only one, and it is no.",
      "{who} {looks|look} past your ear while you talk, at something better, such as a wall.",
      "[sour] {who} {has|have} decided before you open your mouth.",
      "[kind] {who} {is|are} sorry, {she} truly {is|are}, and the answer is no.",
      "[night] {who} {says|say} that it is late, and that it will be no in the morning as well.",
      "[tired] You lose the thread in the middle, and {who} {does|do} not hand it back.",
      "[again] {who} {answers|answer} with the same words as before, to save time.",
      "[rain/storm] Water is running into {her} collar, and {who} {has|have} no ear for long sentences.",
      "[=persuade] “No,” {says}. It is a whole sentence, the way {she} {says|say} it.",
      "[=persuade] Your best argument is also the one that the last liar used.",
      "[=persuade] {who} {agrees|agree} with every single point, and {does|do} not move.",
      "[=persuade] You begin at the wrong end, and {who} {stops|stop} listening before you reach the right one.",
      "[=persuade] {who} {asks|ask} what is in it for you, and you are a moment too slow.",
      "[=persuade] {who} {has|have} heard it before, from somebody in a better coat.",
      "[=persuade] The more reasons you give, the more carefully {who} {counts|count} them.",
      "[=bribe] {who} {looks|look} at it, {looks|look} at you, and {names|name} a much larger number.",
      "[=bribe] {who} {is|are} honest. It is a nuisance, and there is nothing to be done about it.",
      "[=bribe] {who} {asks|ask} you to say that again, louder, for those at the back.",
      "[=bribe] It is the right idea, and the wrong sum.",
      "[=bribe] So one looks at fish on the third day, and so {who} {looks|look} at it now.",
      "[=ask] “Why?” {asks}, and you have no better answer than {she} {has|have}.",
      "[=ask] {who} {talks|talk} for a long time, and at the end you know what {she} had for breakfast.",
      "[=ask] You ask, {who} {asks|ask} back, and {she} {is|are} better at it.",
      "[=ask] Somebody else would know, {says}. The somebody else has moved away.",
      "[=promise] {who} {has|have} a whole box of promises, and they all looked like yours.",
      "[=promise] “They all say that,” {says}, and it is true.",
      "[=promise] You give {hm} your word, and {who} {would|would} rather have a goat.",
      "[=flirt] {who} {thanks|thank} you kindly, as one thanks a child for a stone.",
      "[=flirt] {who} {looks|look} behind {self}, to see whom you mean.",
      "[=flirt] You smile, and {who} {asks|ask} whether you have toothache.",
      "[=joke] {who} {waits|wait} for the end of it. That was the end of it.",
      "[=joke] {who} {explains|explain} to you why that could never have happened.",
      "[=joke] “My uncle died like that,” {says}.",
      "[=calm person] You tell {whom} to be calm, and that has never once worked on anybody.",
      "[=calm person] “I am calm,” {shouts}.",
      "[=calm beast] {who} {takes|take} your low voice for growling, and {answers|answer} it.",
      "[=calm beast] You hold out your hand, and {who} {looks|look} at it as at a small supper.",
      "[=tame] {who} {takes|take} the food and {leaves|leave} the friendship.",
      "[=tame] {who} {lets|let} you come as near as {she} {likes|like}, and that is not near.",
      "[=tame] You speak softly. {who} {has|have} met soft voices before, and they had ropes.",
      "[=trade/=sell] “For that?” {says}, and {laughs|laugh} long enough for you to pack.",
      "[=trade/=sell] {who} {has|have} three of those already, and {is|are} trying to get rid of two.",
      "[=trade/=sell] You say a number, and {who} {puts|put} {her} coat on.",
      "[=trade/=sell] {who} {finds|find} the crack that you had turned to the wall.",
      "[=help] “I can do that myself,” {says}, and {goes|go} on not being able to.",
      "[=help] You take hold of the wrong end, and now {who} {has|have} two troubles.",
      "[=help] {who} {is|are} sure that help has a price, and {wants|want} to hear it first.",
      "[=joke] {who} {looks|look} at you as if you had put something wet in {her} hand.",
      "[=joke] You get the end in the middle, and after that there is no saving it.",
      "[=joke] {who} {asks|ask} what happened to the goat afterwards. You had not thought about that.",
      "[=joke] It is a joke for people who know the bishop.",
      "[=joke] There is a pause where the laugh should be, and one can hear a fly walk through it.",
      "[=joke] {who} {says|say} “ha”. It is a single one, and it has a full stop.",
      "[=joke] You laugh, to show how it is done. {who} {watches|watch}.",
      "[=joke] {who} {tells|tell} you that this really happened, to a friend of {hers}.",
      "[=joke kind] {who} {smiles|smile} out of friendship. You had wanted the other kind.",
      "[=joke sour] Not a muscle: {who} would not laugh at anything of yours if it were on fire.",
      "[=joke night] It falls into the dark, and nobody hears it land.",
      "[=joke again] Two jokes are more than {who} {can|can} bear in one day.",
      "[=persuade] You say everything right, and {who} {has|have} just had a letter that says the opposite.",
      "[=persuade] {who} {likes|like} the way you talk. {she} only {does|do} not do what you say.",
      "[=persuade] Every door you open in this talk has another door behind it, and that one is shut.",
      "[=persuade] You speak to {whose} good heart. It is not at home at this hour.",
      "[=persuade] {who} {listens|listen} until you have finished, and then {tells|tell} you the way out.",
      "[=persuade] It would have worked on you.",
      "[=persuade] “And if everybody did that?” {asks}. You have no answer to everybody.",
      "[=ask] That is not a question for daylight, {says}.",
      "[=ask] “Who wants to know?” {asks}. You do. It does not help.",
      "[=ask] You ask, and {who} {hears|hear} the reason behind the question, and that is the end of it.",
      "Your words are good. They go past.",
      "You say it in three ways, and it is no in all of them.",
      "It sounded better while you were practising it."
    ],
    "try.sway.loss10": [
      "{who} {hears|hear} an insult in it, and it is not even one of yours.",
      "{who} {gets|get} louder with every word you say, and you have a good many left.",
      "You say one word too many, and you can see it land.",
      "[again] {who} {has|have} told you once. Now {she} {tells|tell} the whole neighbourhood.",
      "[=persuade] You talk {hm} out of it. {who} {was|were} just about to say yes.",
      "[=persuade] {who} {repeats|repeat} it back to you, slowly, and it sounds terrible.",
      "[=bribe] {who} {holds|hold} it up so that everybody can see it, and {asks|ask} whose it is.",
      "[=ask] It is the one question not to ask here. {who} {stops|stop} smiling, from the top down.",
      "[=promise] {who} {laughs|laugh}, {wipes|wipe} {her} eyes, and then {is|are} not laughing any more.",
      "[=flirt] {who} {turns|turn} red, and it is not that kind of red.",
      "[=joke] It is a joke about a funeral. {who} {is|are} on the way back from one.",
      "[=calm person] A moment ago {who} {was|were} only angry. Now {she} {is|are} angry with you.",
      "[=calm beast] You raise one hand, slowly, and {who} {knows|know} what raised hands are for.",
      "[=tame] {who} {accepts|accept} the food, the friendship, and a piece of the sleeve.",
      "[=trade/=sell] {who} {tells|tell} everybody what you tried to sell, and for how much.",
      "[=help] You help, and it all falls down. {who} had been nearly done with it.",
      "You make it worse with every word, and you cannot stop.",
      "What you meant and what arrives have never met.",
      "After that there is a silence, and it has an edge.",
      "[=joke] You tell the end first, by mistake. {who} {waits|wait} politely for the rest.",
      "[=joke] {who} {asks|ask} you to explain it. You explain it, and now there are two people who do not laugh."
    ],
    "try.threat.win10": [
      "{who} {goes|go} pale, and {says|say} yes to things you have not asked for.",
      "{who} {looks|look} at you, and {sees|see} somebody you have never met.",
      "You have only cleared your throat. {who} {is|are} already nodding.",
      "[beast furry] {who} {shows|show} you {her} belly, and {hopes|hope} for the best.",
      "[night] You say it from the dark, without a face, and it is much better so.",
      "[=insult] {who} {opens|open} {her} mouth, {finds|find} nothing in it, and {shuts|shut} it again.",
      "Very softly you say it, and that does it.",
      "You need not even finish the sentence.",
      "One look is enough, and it is not even your worst one."
    ],
    "try.threat.win": [
      "{who} {takes|take} one step back, and then one more.",
      "You say it quietly, and that is what does it.",
      "{who} {looks|look} at your hands. They are not doing anything, and {she} {watches|watch} them do it.",
      "You count to three. {who} {is|are} ready at two.",
      "{who} {swallows|swallow}, and the answer comes up instead.",
      "You describe the next hour to {hm}, without hurry, and {who} {would|would} like another hour.",
      "[!beast] {who} {says|say} that there is no need for that. So there is none.",
      "[person] “All right,” {says}, “all right,” though you had not begun yet.",
      "[beast] You make yourself large. {who} {does|do} the sum, and {goes|go} round you.",
      "[beast furry] {who} {puts|put} {her} ears back, then {her} feet, and then the rest.",
      "[sour] {who} {hates|hate} you for it, and {does|do} as you say.",
      "[many] They look at one another, and none of them wants to be the first.",
      "[night] A voice in the night needs no size, and yours sounds large.",
      "[again] You do not have to say all of it again. The first word is enough.",
      "[wild alone] There is nobody for miles, and you mention that.",
      "[=insult] {who} {has|have} an answer to that, and it will come to {hm} tomorrow, on the stairs.",
      "[=insult] It goes in like a thorn, small and deep, and {who} {looks|look} down to see where.",
      "[=insult] You say what everybody thinks, and {who} {has|have} thought it, too.",
      "[=insult] {who} {laughs|laugh} much too loudly, and {her} ears turn red.",
      "In short words, with a pause after each, you say what you are going to do.",
      "There is a way out, and {who} {looks|look} at it. You step aside, so that {she} can use it.",
      "You smile. It is the smile that does it.",
      "You pick something up, and put it down again, and {who} {has|have} understood.",
      "[many] You choose the largest of them, and look only at him.",
      "[beast] You stamp once, and {who} {goes|go} back by the length of {self}.",
      "You let your voice drop, and it lands where it should.",
      "What you say will happen is believed at once.",
      "You stand a little straighter, and the rest is understood.",
      "[beast !furry] {who} {pulls|pull} in everything that sticks out, and {goes|go} away backward."
    ],
    "try.threat.tie": [
      "{who} {swallows|swallow}, and {stays|stay} where {she} {is|are}.",
      "Neither of you looks away, and after a while your eyes begin to itch.",
      "{who} {believes|believe} that you would. {she} {does|do} not believe that you will.",
      "[beast] {who} {growls|growl}, you growl, and it leads to nothing.",
      "[many] The one in front steps back, and the ones behind him do not.",
      "[again] It frightened {hm} more the first time.",
      "[=insult] {who} {looks|look} hurt, and {is|are} still in your way.",
      "[=insult] “I know,” {says}, and what can one say to that?",
      "It is taken seriously, and not seriously enough.",
      "There is a moment in which it might work, and the moment looks at its nails.",
      "It is a good threat. It has only been heard too often."
    ],
    "try.threat.loss": [
      "{who} {looks|look} at you with interest, and without fear.",
      "{who} {has|have} been threatened by professionals.",
      "You pick the wrong moment for it, and a hiccup gets into the middle.",
      "{who} {finishes|finish} what {she} {was|were} doing first, and then {asks|ask} whether there was anything else.",
      "{who} {asks|ask} you to come a little closer and say that again. You are close enough.",
      "Your voice goes up at the end, and it sounds like a question. The answer is no.",
      "[person] “With what?” {asks}. It is a fair question.",
      "[person] {who} {says|say} that {her} mother was worse, and {seems|seem} to mean it.",
      "[beast] No beast can count, and so {who} {does|do} not see that you are the stronger one.",
      "[beast furry] {who} {yawns|yawn}, and there are a good many teeth in it.",
      "[many] They look round at each other, and count, and are not afraid.",
      "[kind] {who} {thinks|think} that you are joking, and {pats|pat} your arm.",
      "[again] {who} {knows|know} it by heart now, and {moves|move} {her} lips along with you.",
      "[rain/storm] It is hard to look dangerous with water running off your nose.",
      "[=insult] {who} {thanks|thank} you, and {asks|ask} whether that was all.",
      "[=insult] “My family calls me that,” {says}, “and they are fond of me.”",
      "[=insult] It is a good one. {who} {writes|write} it down for later.",
      "[=insult] You get the word nearly right, and nearly right it is a kind of cake.",
      "{who} {asks|ask} whether you practise that in front of a mirror.",
      "{who} {looks|look} past you, to see whether there are more of you. There are not.",
      "You raise your voice, and a baby begins to cry, and it all falls apart.",
      "{who} {waits|wait}, with {her} arms crossed, for the part where something happens.",
      "It comes out higher than you meant it.",
      "You make your dangerous face, and it is taken for a toothache.",
      "The pause after it is too long, and it belongs to nobody."
    ],
    "try.threat.loss10": [
      "{who} {laughs|laugh}, and {means|mean} it, and others come to see what is so funny.",
      "{who} {takes|take} a step forward, and you notice that {she} had been sitting down.",
      "[person] “Please do,” {says}, and {takes|take} off {her} coat.",
      "[beast] {who} {understands|understand} just enough of it to be offended.",
      "[many] They have not agreed on anything for weeks, and now they agree on you.",
      "[again] {who} {has|have} waited for you to say that once more.",
      "[=insult] You insult {hm} so well that {who} will tell {her} grandchildren, and tell them your name.",
      "[=insult] It was meant for {hm}, and it hits everybody here with big ears. There are several.",
      "You say it so loudly that it cracks in the middle.",
      "You have now promised something that you cannot do, and it shows.",
      "It turns round in the air, and comes back to you."
    ],
    "try.trick.win10": [
      "[=lie] {who} {believes|believe} it, and {adds|add} details of {her} own, better ones than yours.",
      "[=lie] {who} {swears|swear} that {she} {has|have} always said so.",
      "[=lie] By the time you are done, you would believe it too, and would lend yourself money.",
      "[=disguise] {who} {asks|ask} after your mother, by the name of the one you say you are.",
      "[=disguise] You look so much like it that somebody hands you some work to do.",
      "[=distract] {who} {goes|go} to look, and {stays|stay} there, and {calls|call} others over to look as well.",
      "[=distract] You point, and {who} {sees|see} it. There is nothing there, and {she} {sees|see} it quite clearly.",
      "[=distract many/town] Everybody runs to the other side, and one of them thanks you on the way.",
      "You nearly believe it yourself.",
      "It is taken as one takes a sweet, without looking at it.",
      "Nobody asks, nobody blinks, and nobody will ever know."
    ],
    "try.trick.win": [
      "[again] The same trick works again, because nobody admits to having seen it before.",
      "[night] A little dark is kind to a thing like this.",
      "[=lie] You put in one thing that makes you look foolish, and that is the part {who} {believes|believe} first.",
      "[=lie] {who} {nods|nod} along, and at the end {she} {knows|know} less than before, and {is|are} pleased.",
      "[=lie] You say it with your mouth half full, and nobody lies with a mouth half full.",
      "[=lie] {who} {looks|look} for the catch, and {catches|catch} the one that you put there to be found.",
      "[=lie] You leave out one small part. {who} {puts|put} it in without help, and {believes|believe} it.",
      "[=lie] “I thought so,” {says}, who had thought nothing of the kind.",
      "[=lie] You lie as one should: briefly, and about something dull.",
      "[=lie] {who} {believes|believe} you, and you feel sorry for about as long as it takes to say so.",
      "[=lie sour] {who} {trusts|trust} nobody, so {she} {does|do} not notice that it is a special case.",
      "[=lie kind] {who} {believes|believe} you at once, and you have to look at your shoes.",
      "[=disguise] You walk like it, you cough like it, and nobody looks at the face.",
      "[=disguise] A hat, a limp and a bad temper, and there you are, somebody else.",
      "[=disguise] {who} {looks|look} at the clothes and {greets|greet} them.",
      "[=disguise] You stand as if you had been sent. Somebody always has been sent.",
      "[=disguise] You carry something heavy and look annoyed. {who} {holds|hold} the way open for you.",
      "[=disguise] The sleeves are short, so you fold your arms. It fits you like a bad mood.",
      "[=distract] {who} {looks|look} exactly where you want {hm} to look.",
      "[=distract] You drop something round. {who} {watches|watch} it roll, as everybody does, right to the end.",
      "[=distract] “Is that yours?” you ask, and {who} {turns|turn} round to see. It is not {hers}.",
      "[=distract] A stone flies over {her} head and lands in something loud. {who} {goes|go} after the noise.",
      "[=distract] You ask {whom} the way to a place that does not exist, and {she} {tells|tell} you, at length.",
      "[=distract] You say that something is on fire. {who} {thinks|think} at once of something in particular, and {goes|go}.",
      "[=distract beast] You throw your supper to the left. {who} {goes|go} left.",
      "[=distract beast] {who} {hears|hear} a rabbit in the grass. It is you, with two fingers and a blade of grass.",
      "[=distract many] You start them on an argument, and it runs without you.",
      "In passing you say it, as one says true things.",
      "It has one hole in it, and nobody puts a finger there.",
      "You do not overdo it, and that is the secret of it."
    ],
    "try.trick.tie": [
      "[=lie] {who} {believes|believe} half of it, and {is|are} thinking about the other half.",
      "[=lie] {who} {says|say} that {she} {believes|believe} you, in the voice of somebody who will ask around.",
      "[=lie] Your story stands on three legs, and {who} {walks|walk} slowly round to where the fourth should be.",
      "[=disguise] From far away you are somebody else, and {who} {comes|come} nearer.",
      "[=disguise] {who} {is|are} not sure who you are, and {is|are} quite sure who you are not.",
      "[=distract] {who} {turns|turn} {her} head for it, and nothing but {her} head.",
      "[=distract] One of {her} eyes goes where you want it. The other one stays on you.",
      "[=distract many] Two of them go and look. The third one stays with you, and smiles.",
      "It nearly holds, like a chair with three and a half legs.",
      "It is good for as long as nobody thinks about it.",
      "There is a second look, and the second look is the end of it."
    ],
    "try.trick.loss": [
      "[again] It is the same trick, and {who} {greets|greet} it like an old friend.",
      "[tired] You are too tired to keep it up, and it slides off your face.",
      "[=lie] {who} {asks|ask} one question, and it is the right one.",
      "[=lie] First it was raining, and then there were stars, and {who} {looks|look} at the sky in between.",
      "[=lie] It is a good story, and {who} {knows|know} how it really went.",
      "[=lie] You swear to it. That was the mistake. Honest people do not swear to such things.",
      "[=lie] Your ears turn red, and {who} {talks|talk} to them instead of to you.",
      "[=lie] {who} {lets|let} you go on and on, and {helps|help} you with a word where you need one.",
      "[=lie] You are so sure of your left hand that {who} {looks|look} at the right one.",
      "[=lie] “No, you are not,” {says}, without any heat.",
      "[=lie kind] {who} {would|would} like to believe you, and {looks|look} at the ground, and {does|do} not.",
      "[=disguise] It would have been perfect, but for the shoes.",
      "[=disguise] {who} {greets|greet} you by your real name, and {asks|ask} what the hat is for.",
      "[=disguise] You have the coat and the walk, and not the smell.",
      "[=disguise] {who} {gives|give} you an order, and you salute with the wrong hand.",
      "[=disguise] {who} {asks|ask} how your brother is, and you have to choose a brother.",
      "[=distract] {who} {does|do} not turn round. {who} {has|have} children.",
      "[=distract] “Go and look yourself,” {says}, and {stays|stay} exactly where {she} {is|are}.",
      "[=distract] The stone lands on something soft, and nobody hears it but you.",
      "[=distract] {who} {glances|glance} over there, {glances|glance} back, and now {she} {looks|look} at you.",
      "[=distract] You shout that something is burning. {who} {smells|smell} the air, and it smells of nothing.",
      "[=distract beast] {who} {looks|look} at the food you threw, and then at the food that threw it.",
      "[=distract many] Every one of them leaves it to the others to look, and so nobody looks.",
      "There are too many details in it. The truth has fewer.",
      "You smile at the wrong moment.",
      "Your ears go red, as they always do."
    ],
    "try.trick.loss10": [
      "[=lie] {who} {knows|know} the person you say you are, and {knows|know} that face very well.",
      "[=lie] It is a good lie, and it is about {her} own cousin.",
      "[=lie] The more you explain, the more of them stand still to listen, and their mouths get thin.",
      "[=disguise] Half of it falls off while you bow.",
      "[=disguise] You come as somebody who died last spring. {who} {was|were} there.",
      "[=distract] {who} {looks|look} at your finger, and then slowly along your arm, all the way up to you.",
      "[=distract] You throw the stone too well. It goes in a fine high curve, and comes down on {whom}.",
      "[=distract many] They all look at once: at you.",
      "You forget in the middle which part was the lie.",
      "It is taken apart in front of you, and each piece is held up to the light.",
      "It would have been better to say nothing. It would even have been better to sing."
    ],
    "try.show.win10": [
      "When it is over nobody claps, because nobody has breathed.",
      "[=sing] You hold the last note, and it goes on without you, round the corner and up.",
      "[=sing person] {who} {joins|join} in, in the second voice, with {her} eyes shut.",
      "[=sing] Even the birds wait until you have finished, and then they do not know how to begin.",
      "[=play] Your fingers know a better tune than you do, and today they play it.",
      "[=dance] You dance, and the ground seems to have been put there for that.",
      "[=dance person] {who} {taps|tap} one foot, then two, and then there are two of you.",
      "[=pray] You say it as you mean it, and the quiet afterwards sounds very much like an answer.",
      "[=pray] You have not finished, and already the weight is off your back. Something has heard.",
      "When you stop, the silence is the best part of it.",
      "You do not know how you did it, and you would give a good deal to know.",
      "It goes in, and through, and out at the other side."
    ],
    "try.show.win": [
      "[person] {who} {stops|stop} work to listen, and {forgets|forget} to start again.",
      "[town] Three people stop, then nine, and somebody lifts a child up to see.",
      "[alone wild] There is nobody here to hear it, and it is very good all the same.",
      "[night] In the dark it carries a long way, and nobody throws anything.",
      "[tired] It is a tired sort of show, and tired people like it best.",
      "[=sing] You know two verses and make up the third, and the third is the one they will remember.",
      "[=sing] It is an old song about a lost shoe. {who} {wipes|wipe} {her} eyes at the shoe.",
      "[=sing] You take it slowly and a little too low, and it is just right.",
      "[=sing] Your voice cracks in one place, and that is the place where it gets them.",
      "[=sing] By the second verse somebody hums along, and by the third it cannot be stopped.",
      "[=play] You play it plainly, without decorations, and feet begin to move.",
      "[=play] You find the right note, and then the one beside it, and they get on well.",
      "[=play] There are only four notes in it, and four are enough.",
      "[=dance] Your feet disagree at first, and then they come to an arrangement.",
      "[=dance] You turn, you stamp, you turn, and the dust gets up and dances too.",
      "[=dance] You dance it as your grandmother did, and she won money with it.",
      "[=dance] Nobody asked for a dance. Now they want another.",
      "[=pray] You ask for little, and in plain words, and you get up lighter than you knelt.",
      "[=pray] You say thank you first. That is said to help, and it helps.",
      "[=pray] The wind drops while you speak, and comes back when you are done.",
      "[=pray] You leave out the promises that you would not keep. It turns out to be a short prayer, and a good one.",
      "[=sing] You begin quietly, so that they have to come closer, and they come closer.",
      "[=sing] Somebody asks for the one about the river, and you know it, more or less.",
      "[=sing] You leave out the verse about the priest, and everybody sings it in their heads.",
      "[=sing] You have the kind of voice that one forgives, and it goes very well today.",
      "You make one mistake, and make it twice, so that it looks meant.",
      "It is good, it is short, and it ends in time.",
      "Your knees shake, and it looks like feeling."
    ],
    "try.show.tie": [
      "Some listen, and some wait for it to be over, and they stand mixed.",
      "[person] {who} {says|say} that it was very nice. {she} {says|say} it at once, and then no more.",
      "[alone] You are not sure how it was, and there is nobody to ask.",
      "[=sing] You get all the words right, and all the notes, and not at the same time.",
      "[=play] The tune is good. It is a pity about the middle.",
      "[=dance] You do not fall, and that is what people will say about it.",
      "[=pray] You pray, and nothing says no.",
      "It was nearly something.",
      "The beginning is good, and you never quite get back to it.",
      "You do it correctly, from beginning to end, and that is all."
    ],
    "try.show.loss": [
      "You finish, and it is very quiet, and not in the good way.",
      "[person] {who} {claps|clap} twice. The second time is to scare off a fly.",
      "[town] The people in front go home first, and the people behind are glad of the room.",
      "[night] Somewhere a shutter closes, and then a second one.",
      "[tired] You begin well, and then you yawn, and then everybody yawns.",
      "[again] They know this one already, and it has not got any better.",
      "[=sing] You start too high, and there is nowhere to go from there but home.",
      "[=sing] A dog joins in, and people prefer the dog.",
      "[=sing] You forget the third verse, and sing the second one again with great feeling.",
      "[=sing] It is a song from far away, and they can see why it was sent.",
      "[=play] A string of notes goes by, and none of them seems to know the others.",
      "[=play] Your fingers are cold, and they let everybody know it.",
      "[=dance] Your left foot dances with your right foot, and the right foot wants to lead.",
      "[=dance] You bow, and one person claps, to get warm.",
      "[=dance] The dance needs a partner. After a while everybody can see that.",
      "[=pray] You say all of it, and it does not get further than your own collar.",
      "[=pray] You lose the thread at the fourth word, and end with something about supper.",
      "[=pray] Your knee is on a stone the whole time, and you think mostly of the stone.",
      "[=sing] A window closes. It closes in time with the music.",
      "[=sing] Somebody claps after the first verse, hoping that this was all of it.",
      "[=sing] You sing of love, and a man begins to load his wagon.",
      "[=sing] Your voice breaks on the high note, and goes looking for it underground.",
      "You begin too high, and from there it can only get worse.",
      "Something in it is wrong, and you notice it half a beat too late.",
      "You forget how it goes, and go on all the same."
    ],
    "try.show.loss10": [
      "[person] {who} {asks|ask} you to stop, and {has|have} both hands over {her} ears.",
      "[town] Something flies out of the crowd, and it is a turnip, and it was well aimed.",
      "[=sing] It is a song that they sing here only when somebody has been hanged.",
      "[=sing] You reach for the high note, and it bites you.",
      "[=play] In the middle of it something snaps, and it is the only part that sounds right.",
      "[=dance] You go one way, your feet go the other, and you meet again on the ground.",
      "[=dance] That is a dance for weddings here. You have just asked for something, in front of everybody.",
      "[=pray] You mix up two prayers, and have asked, quite clearly, for more rain.",
      "[=pray] You pray so hard that you bite your tongue, and the last word is not one for praying.",
      "Even the echo does not want it.",
      "You will remember this at night, for years.",
      "Somewhere a dog joins in, and it is better at it."
    ],
    "try.fire.win10": [
      "It catches with one spark, and burns as if it had been waiting.",
      "[=burn] It burns down neatly, from the top, and goes out by itself where you wanted it to stop.",
      "[=light] One spark, and there is a clear, steady flame, and it stands up straight in the draught.",
      "[=douse] You put it out with one throw, and not a wisp of smoke tells on you.",
      "[=burn] The flame runs exactly as far as you had meant, sits down, and dies.",
      "[=light/=burn] You had three tries ready in your head, and need none of them.",
      "It does exactly what you want, which is more than can be said of most fires.",
      "You and the fire understand each other at once."
    ],
    "try.fire.win": [
      "It catches at the third try, and burns with a small, stubborn flame.",
      "[rain/storm] You make a roof of your coat and your back, and under it the fire takes.",
      "[wind] You let the wind blow on it instead of against it, and that is the whole art.",
      "[=burn] It smokes, it thinks, and then it burns, from the corner inward.",
      "[=burn] {up:thing} {t:takes|take} fire with a sound like a page being turned.",
      "[=burn] You stand back, and the heat still finds your eyebrows.",
      "[=burn] It goes brown, then black, then bright, and then there is less of it.",
      "[=light] You feed it a blade of grass, then a twig, and then it asks for more by itself.",
      "[=light] There is light, and everything that was only noise a moment ago has a shape.",
      "[=light] You shield it with your hand. Your fingers shine red, and it lives.",
      "[=douse] You take away what it eats, then what it breathes, and it gives up.",
      "[=douse] It hisses at you, throws one last spark, and is out.",
      "[=douse] You tread it down from the edge to the middle, until your soles are warm.",
      "[=burn] You hold the flame under it and talk to it a little, and it begins to talk back.",
      "[=burn] It takes, it crackles, and people start to look round for the smell.",
      "[=burn] First there is a thread of smoke, and then there is no going back.",
      "[=light] You strike it, cup it, wait for it, and then it stands by itself.",
      "You keep your sleeves out of it, and it does what you want.",
      "The fire is in a good mood today, and lets itself be told.",
      "You blow in the right place, and that is most of the art."
    ],
    "try.fire.tie": [
      "It smokes, and does no more than smoke.",
      "It burns while you blow, and stops while you breathe in.",
      "[=burn] One corner goes black. The other three have seen it, and are not impressed.",
      "[=light] You get a spark, and a glow, and then a good view of the dark.",
      "[=douse] The flames are gone, and the red is still in it.",
      "It glows, it thinks about it, and it decides against it.",
      "It does half of what you want, and that half is smoke.",
      "It listens, and then it does as it likes."
    ],
    "try.fire.loss": [
      "It is wet right through, and tells you so with a hiss.",
      "[wind] The wind blows out every spark, and seems to enjoy each one.",
      "[rain/storm] It rains into your hands. Whatever is in them is not a fire.",
      "[night] You drop the last dry piece, and in the dark they all feel wet.",
      "[=burn] It gets warm, and it gets dirty, and it does not burn.",
      "[=burn] {up:thing} {t:is|are} made of something that was once worse, and {t:has|have} been through fire already.",
      "[=burn] You burn your thumb on it. Nothing else catches.",
      "[=light] Spark, spark, spark, and each of them is gone before the next one can meet it.",
      "[=light] It burns as long as you look at it, and goes out when you turn round for wood.",
      "[=douse] You beat it, and it ducks, and comes up on the other side.",
      "[=douse] You throw earth on it. The fire looks out between the lumps.",
      "[=douse] There is more fire than there is water, and it can count.",
      "[=burn] It smoulders, and it stinks, and it is out before anybody comes to see.",
      "[=burn] You use up what you had to burn it with, and it looks at you, a little singed.",
      "[=burn] Damp has got into it since the last rain, and has moved in.",
      "The fire has its own ideas, and they are not yours.",
      "You get a black thumb, and nothing else.",
      "There is a hiss, a smell, and the matter is closed."
    ],
    "try.fire.loss10": [
      "It burns, and it does not burn where you want it to.",
      "[=burn] The flame climbs up your sleeve to see who is up there.",
      "[=burn] What you wanted to burn stands there quite well. What stood beside it burns.",
      "[=light] It catches with a great soft “whoof”, and takes a little of your hair for its trouble.",
      "[=douse] You throw what you think is water. It was oil.",
      "[=douse] You open the way to let the smoke out, and let the wind in.",
      "It goes exactly where you did not want it.",
      "You jump back, and some of your eyebrow stays there.",
      "For a moment there is a great deal of fire, and all in the wrong place."
    ],
    "try.power.win10": [
      "It comes when you call, and it brings more than you asked for.",
      "It is there before you have finished calling it, wide awake and in a good mood.",
      "It does what you want, and also what you would have wanted next.",
      "For once it feels as easy as they say it is. They never say who they are.",
      "{up:thing} {t:gives|give} way to it like snow to a warm hand.",
      "{who} {feels|feel} it before {she} {sees|see} it, and by then it is done.",
      "The hair on your arms stands up, and some of it applauds.",
      "[night] For one breath it is as bright as noon, and every beetle here has a shadow.",
      "[again] It knows the way by now, and you hardly have to point.",
      "It comes so readily that you step back a little.",
      "The air hums, and for a moment everything has a second shadow.",
      "It is done before you have quite thought it."
    ],
    "try.power.win": [
      "It comes when you call, and does what you want.",
      "You reach for it, in the place where one reaches, and it is there.",
      "It tastes of metal for a moment, and then it has worked.",
      "You think of it, clearly, once, and then it is so.",
      "There is a pull behind your eyes, like a thread drawn through cloth, and it holds.",
      "It leaves your hand warm, and does its work.",
      "You let it out slowly, as one lets out a dog that one does not quite trust. It behaves.",
      "{up:thing} {t:shivers|shiver}, and {t:does|do} as {it} {t:is|are} told.",
      "{who} {blinks|blink}, and it has already happened.",
      "It makes no sound at all, and every ear here hears that.",
      "What you know turns into what you can do. It is always a small surprise.",
      "[night] It lights up the inside of your hand, and you can see the bones do their share.",
      "[tired] At the bottom there is a little left, and you scrape it out. It is enough.",
      "[again] The second time it comes like something that has learned its name.",
      "[person] {who} {feels|feel} the hair rise on {her} neck, and {is|are} quite right.",
      "[wet] Rain goes round it, politely, and it works.",
      "You call, and it comes with washed hands.",
      "It costs you a breath, and it is worth the breath.",
      "It leaves a taste of iron and rain, and it works."
    ],
    "try.power.tie": [
      "It comes, looks around, and goes again.",
      "You have it by the tail, and tails come off.",
      "It works for as long as you hold your breath, and you are only human, or near enough.",
      "{who} {feels|feel} something, {shakes|shake} it off, and {looks|look} at you.",
      "The thing you wanted almost happens, twice, and then it has other plans.",
      "It flickers, as if somebody walked between you and it.",
      "{up:thing} {t:trembles|tremble} a little, and {t:is|are} exactly as {it} {t:was|were}.",
      "There is a flicker, and then there has been a flicker.",
      "You feel it in your fingertips, and it gets no further.",
      "It is nearly strong enough, like tea at the second pouring."
    ],
    "try.power.loss": [
      "You call, and nothing comes.",
      "You reach for it, and it is like the step that is not there.",
      "It slips through your thoughts like soap.",
      "You have the beginning and the end of it, and the middle has gone out for air.",
      "A small spark, a smell of burnt hair, and that is all.",
      "You say it right, you mean it right, and it does not care.",
      "{who} {waits|wait} to see whether that was all. That was all.",
      "{up:thing} {t:does|do} not notice that anything was tried.",
      "It comes, and it is the size of a pea.",
      "Something in you is still busy with the last time.",
      "Your nose itches at exactly the wrong word.",
      "[tired] You turn your strength upside down and shake it, and nothing falls out.",
      "[again] You try it again, and it is as empty as before, and now you have a headache.",
      "[wet] It goes out like a wet match, with the same small sound.",
      "[night] For a moment the dark is a little less dark, and then it is itself again.",
      "Nothing in you answers when you call.",
      "It slips out of your hand like a wet fish.",
      "The word is right, and you are not."
    ],
    "try.power.loss10": [
      "You call, and something comes, and it is not that.",
      "It works backwards, from your fingers up to your teeth.",
      "It goes off sideways, and everything you own smells of thunder.",
      "{who} {is|are} quite unharmed, and now {knows|know} what you wanted to do.",
      "You lose the end of it, and it whips round once before it goes.",
      "For some time afterwards there is a singing in your ears, and it is not a good song.",
      "What was meant for {thing} goes into the ground, and the ground complains.",
      "It comes in the wrong shape, and it takes all your strength to send it back.",
      "Something else answers, and it is not glad to be disturbed.",
      "It goes the wrong way, and the wrong way leads through you.",
      "All the small hairs on your arm stand up, and nothing good has ever come of that."
    ],
    "try.patience.win10": [
      "[=wait] You wait so well that a bird sits down on your hat and begins to look for straw.",
      "[=resist] It breaks on you like water on a stone, and the stone is a little bored.",
      "[=resist] {who} {does|do} {her} worst, and {is|are} the one who has to sit down.",
      "[=guard] Nothing gets by you, and what was thinking of it thinks of something else.",
      "[=guard] {who} {looks|look} for a gap in your guard, and {spends|spend} the whole time looking.",
      "[=rest] You breathe in, you breathe out, and when you open your eyes you could begin the day again.",
      "[=rest] You sit through it so quietly that trouble goes by and looks for somebody else.",
      "You are a stone, and stones have time.",
      "You could go on like that until next week, and it gives up before you do.",
      "Nothing gets at you. You are somewhere further in, with your feet up."
    ],
    "try.patience.win": [
      "You hold still until it is over, and then a little longer.",
      "Your leg goes to sleep, and the rest of you stays awake and wins.",
      "You count to a thousand, slowly, and somewhere after seven hundred it is over.",
      "[=wait] You do nothing, and you do it for exactly as long as it needs.",
      "[=wait] You let the first chance go by, and the second. The third one is yours.",
      "[=wait] Moss would have grown on somebody else. You wait, and it comes.",
      "[=resist] You bite on your sleeve, and think of a wall, and are the wall.",
      "[=resist] It hurts, and it goes on, and then it has gone on for long enough and stops.",
      "[=resist] {who} {asks|ask} again, and you tell {hm} about your aunt, at length, and nothing else.",
      "[=resist] You feel it look for a way in. You are not at home.",
      "[=resist] Your knees want to, and your teeth want to, and you do not.",
      "[=resist person] {who} {gives|give} it up, and {seems|seem} to think a little more of you.",
      "[=guard] You keep your feet apart and your eyes open, and nothing gets past.",
      "[=guard] What comes, comes from the left, and the left is where you are looking.",
      "[=guard] You stand between {whom} and what you are guarding, and you go on standing there.",
      "[=guard] Your guard is up before the blow has made up its mind.",
      "[=rest] You find the one position in which nothing hurts, and you keep it.",
      "You breathe, you count, you do not move, and it passes.",
      "It takes longer than it should, and you are still there at the end of it.",
      "Nothing is what you do, and you do it until it is done."
    ],
    "try.patience.tie": [
      "You hold out nearly to the end, and the end can tell.",
      "It stops when you stop, and nobody can say who was first.",
      "[=wait] You wait, and it waits, and it seems to have brought something to eat.",
      "[=resist] You say nothing, and your face says a little.",
      "[=guard] Nothing gets past you, and you get no closer to anything.",
      "[=guard person] {who} {looks|look} at you, you look at {whom}, and both of you know the time.",
      "Nearly as long as it takes, that is how long you hold out.",
      "One breath more would have done it.",
      "You move a finger. It was only a finger."
    ],
    "try.patience.loss": [
      "You hold out for a while, and then your body decides without you.",
      "You close your eyes only for a moment. It is a long moment.",
      "Your nose begins to itch, and from there on it is only a question of when.",
      "[night] It is dark, it is quiet, and your chin meets your chest.",
      "[cold/snow] Your teeth start talking to each other, and they do not whisper.",
      "[tired] You have not slept enough for this, and it shows at once.",
      "[=wait] You wait until you cannot, and it would have been the next moment.",
      "[=wait] You give up and stand, and your knees tell the whole place about it.",
      "[=resist] You hold on to one thought, and it is taken out of your hand.",
      "[=resist] It is stronger than you, and does not even need to be loud.",
      "[=resist] You say one word, to make it stop, and it was a word that {who} can use.",
      "[=resist] It finds the one place where you have no wall.",
      "[=guard] You look to the left, and it goes by on the right.",
      "[=guard] You stand well, and you stand one step too far to the side.",
      "[=guard] {who} {goes|go} round you as people go round a post.",
      "[=rest] There is a stone under every part of you, and you get to know them by name.",
      "You itch, just there, just now.",
      "Up to the moment before the end you hold out.",
      "You can wait, but not like this."
    ],
    "try.patience.loss10": [
      "You move at the worst moment there is.",
      "You sneeze, three times, and each one is louder than the last.",
      "[=wait] You wait in the wrong place. You are very patient there.",
      "[=resist] It goes through you like wind through a shirt, and takes the pegs with it.",
      "[=resist] You tell {hm} everything, and also some things {she} had not asked.",
      "[=guard] You wake up. You had not known that you were asleep.",
      "[=guard] What you were guarding is behind you, and so is {who}.",
      "You jump up, and then you see that it would have been over.",
      "You give way all at once, like a bad chair.",
      "You had sworn to keep still, and you sneeze like a whole family."
    ],
    "try.luck.win10": [
      "The dice fall as if you had paid them, and everybody looks at your sleeves.",
      "You win, and win again, and then you are wise enough to feel sleepy.",
      "{who} {pays|pay}, {stands|stand} up, and {tells|tell} the dice what {she} {thinks|think} of them.",
      "Six, six, and then, for good manners, another six.",
      "Nobody at the table has ever seen that, and the oldest of them is very old.",
      "You close your eyes and throw, and when you open them somebody is sighing.",
      "It falls as if you had put it there by hand.",
      "Nobody will want to play with you again today.",
      "You win so clearly that you feel a little sorry."
    ],
    "try.luck.win": [
      "The dice like you today.",
      "You throw, it rolls, it stands on its edge, and it falls to your side.",
      "You win by one, and one is as good as twenty.",
      "{who} {looks|look} at the dice from below, and then from above, and {pays|pay}.",
      "Your grandmother told you never to bet on the last throw. You bet on the last throw. It wins.",
      "It is not skill, and it still goes into your pocket.",
      "{who} {smiles|smile} until it stops rolling.",
      "You blow on your hand first. It does nothing, and it does it well.",
      "You had a bad feeling about it. Your feelings are no better at this than you are.",
      "You throw low, {who} {throws|throw} lower.",
      "[night] It is late, everybody is brave, and one of them has to win. It is you.",
      "[again] You should have stopped after the last one. It is very good that you did not.",
      "[poor] You bet what you have, which is quickly done, and it comes back with company.",
      "It rolls, it thinks, and it falls for you.",
      "There was a feeling in your thumb, and for once the thumb was right.",
      "It is luck, and you take it as if it were skill."
    ],
    "try.luck.tie": [
      "Both throws are the same, and the house takes that as a win.",
      "{who} {throws|throw} what you threw, and {takes|take} the pot, since {she} threw it second.",
      "You are level, and there is a rule about that, and the rule is not on your side.",
      "It lies half on the edge. Everybody has an opinion, and yours is not the one that counts.",
      "You win the first, lose the second, and somebody remembers that the second counts more.",
      "Nobody has won. Oddly, everybody else is content.",
      "It stands on its edge for a moment, and then it does not.",
      "You lose by so little that it almost feels like winning.",
      "Not today, says the thing that falls, but it says it kindly."
    ],
    "try.luck.loss": [
      "The dice have other plans.",
      "You need anything but a one. It is a one.",
      "{who} {turns|turn} over what {she} {has|have}, slowly, one after another. It takes a long time to be over.",
      "It rolls the right way, sees who threw it, and turns over once more.",
      "You were sure of it. So was everybody who has ever sat on this side.",
      "{who} {says|say} that it is only a game, and {counts|count} the game into {her} purse.",
      "You lose by one, and one is as bad as twenty.",
      "A fly lands on it. The fly is not to blame, but you look at the fly.",
      "You double it, to make up for the last one, and now there are two last ones.",
      "It was a good plan. It had luck in the middle.",
      "[again] You go on until it turns. It does not turn.",
      "[night] The later it gets, the worse the light, and the better {who} {plays|play}.",
      "[poor] You had little, and now there is a neat empty place where it was.",
      "It falls the other way, and does not even hesitate.",
      "You should have stopped one throw earlier. One always should.",
      "Luck was here. It has just left."
    ],
    "try.luck.loss10": [
      "You lose, throw again to win it back, and lose that too.",
      "Everyone goes quiet, out of respect. Nobody has ever thrown that low.",
      "One of them rolls off the table and under the floor, and it takes your money along.",
      "{who} {offers|offer} to lend you some, so that you can go on losing. It is kindly meant.",
      "You bet against the one person here who has not lost since spring.",
      "You bet on the wrong one, loudly, and it takes its time to lose.",
      "You lose in a way that people get up to look at.",
      "It could not have been worse if you had paid for it.",
      "Everything turns against you, all at once, like a flock of birds."
    ],
    "try.fight.win10": [
      "Your blow lands where you meant it, with all of you behind it.",
      "{who} {sits|sit} down, and {has|have} not decided to.",
      "[=shoot/=throw] It goes where you look, and it goes in deep.",
      "[=strike] You are inside {her} guard before {who} {knows|know} that {she} {needs|need} one.",
      "[=grapple] You have {hm} on the ground, face down, and you are hardly out of breath.",
      "[=struggle] You slip out of it like an eel, and {who} {is|are} left holding your sleeve.",
      "[=aim] You take your time, and when you let go there is only one place left for it.",
      "It lands so well that you hear it before you feel it.",
      "One blow, and there is nothing to add to it.",
      "You could not do that again if you tried, and you do not have to."
    ],
    "try.fight.win": [
      "{who} {turns|turn} to say something, and your blow gets there first.",
      "You hit {hm} once, properly, and it does what three would have done.",
      "[night] You strike at the sound, and the sound stops.",
      "[person] {who} {says|say} a word that {she} had been keeping for a special day.",
      "[beast furry] {who} {shakes|shake} {her} head, and it does not help.",
      "[=strike] You go in low, come up under it, and feel it land.",
      "[=strike] Your first one is a lie, and the second one is true.",
      "[=strike] You let {hm} swing first, step in after it, and hit.",
      "[=shoot] You breathe out, let go, and it is there before the sound is.",
      "[=shoot] You aim for the middle. The middle is generous.",
      "[=throw] It turns over once in the air, as you wanted, and arrives with the right end.",
      "[=throw] You throw it as one throws a stone at a tin, and the tin rings.",
      "[=grapple] You get an arm round {hm}, then a leg, and then {who} {is|are} a parcel.",
      "[=grapple] You take hold of the collar and the belt, and decide where {who} {goes|go}.",
      "[=struggle] You go limp, {who} {loosens|loosen} {her} grip to look, and you are gone.",
      "[=struggle] You find {her} little finger and bend it. That is all it takes.",
      "[=aim] You wait for the half breath when everything holds still, and it does.",
      "It lands where you had looked.",
      "You do not think, you hit, and it was the right order.",
      "It is a short, plain blow, and it does what it should."
    ],
    "try.fight.tie": [
      "Your blow meets {hers}, and both of them stop there.",
      "You hit, and it slides off, and you are both standing where you stood.",
      "[=shoot/=throw] It lands a hand's width to the left, and stands there trembling.",
      "[=grapple/=struggle] You hold {whom}, {who} {holds|hold} you, and you turn slowly, like bad dancers.",
      "[=grapple/=struggle] {who} {is|are} as strong as you, to the pound.",
      "[=aim] You have {hm}, and then {she} {moves|move}, and then you have {hm} again. You do not let go.",
      "It lands, and it is not enough.",
      "It slides off, and you have only shown what you wanted.",
      "You are where you were before, only out of breath."
    ],
    "try.fight.loss": [
      "Your blow goes past, and {who} {looks|look} after it with interest.",
      "You hit hard. What you hit is a wall.",
      "[night] You strike at a shadow, and it was the shadow's shadow.",
      "[tired] Your arm comes round slowly, like a gate, and {who} {has|have} time to step back.",
      "[beast] {who} {is|are} lower than you thought, and quicker than that.",
      "[=strike] You swing, {who} {bends|bend}, and it cools {her} hair.",
      "[=strike] {who} {catches|catch} it on {her} arm, and {seems|seem} to have an arm for that.",
      "[=strike] You look where you are going to hit. So {does|do} {who}.",
      "[=shoot] The wind takes it, looks at it, and puts it down in the grass.",
      "[=shoot] It hits the exact spot where {who} {was|were} standing.",
      "[=throw] It goes high, wide, and much further than you will want to walk.",
      "[=throw] You throw it, and it arrives sideways, like a slap from a fish.",
      "[=grapple] You get hold of the coat. {who} {gets|get} out of the coat.",
      "[=grapple] It is like holding a sack with a dog in it, and the dog wins.",
      "[=struggle] The more you pull, the better {who} {knows|know} where you are.",
      "[=struggle] You kick, and you hit {her} shin, and it is a shin that has been hit before.",
      "[=aim] By the time you are sure, {who} {is|are} somewhere else.",
      "You hit the air, and the air has no opinion.",
      "You draw back too far, and anybody can read it.",
      "It goes wide, and your shoulder goes after it."
    ],
    "try.fight.loss10": [
      "Your blow goes past, and you go after it.",
      "{who} {steps|step} aside, and helps you on your way with one hand.",
      "[=shoot/=throw] It comes back off a stone, and you have to duck under your own idea.",
      "[=strike] You hit so hard and so wide that your weapon stays in the wall.",
      "[=grapple] You take hold of {hm}, and then there is sky, and then there is ground.",
      "[=struggle] You twist the wrong way, and now {who} {has|have} both your arms.",
      "You hit something hard with the soft part of your hand.",
      "You swing, you turn once round yourself, and you sit down.",
      "Your weapon goes one way, and you go the other."
    ],
    "way.win10": [
      "It goes better than anybody planned, you included.",
      "It is done in half the time, and the other half is yours.",
      "It could not have gone better if everybody here had practised it with you.",
      "[!in] Nobody stops you. One of them even wishes you luck.",
      "You had a second plan ready, and a third. You will have to keep them for somebody else.",
      "It runs like water down a hill, and you only have to walk beside it.",
      "Everything falls into place, with small, clean sounds.",
      "[!in] They will tell this one here for years, and get the hat wrong.",
      "[!in] At the end of it somebody thanks you, and you do not ask what for.",
      "You begin to look for the catch, and the catch is that there is none.",
      "[again] The second time it goes like a tune that everybody knows.",
      "[~sway/~trick] By the end of it they are giving you advice on how to do it better.",
      "[~sneak] You could have whistled.",
      "[~force/~craft] It gives way so fast that you have to look for something else to do with your hands.",
      "[night] It is over so quickly that the owl has not finished her sentence."
    ],
    "way.win": [
      "It works. You wait for the rest of it, and there is no rest: it simply works.",
      "There is a bad moment in the middle. Then the bad moment is behind you.",
      "It takes longer than you thought, and it holds.",
      "You do it step by step, and not one of the steps gives way.",
      "It looks foolish up to the moment when it is done.",
      "Nobody believes that anyone would try that, and so nobody is watching for it.",
      "You would not do it twice, and you do not have to.",
      "It was the right idea, and it is the right day for it.",
      "One thing goes wrong, and luckily it is the one that does not matter.",
      "At the last step you hold your breath. The last step holds as well.",
      "[!in] Somebody nearly asks the right question, and then asks about the weather.",
      "It goes as planned, which hardly ever happens to a plan.",
      "You look back at it afterwards, and it seems much higher than it was.",
      "[again] What went wrong the last time stays quiet this time.",
      "[~sway] It takes a long talk and a good deal of nodding, and then it is agreed.",
      "[~trick] They swallow it whole, and the hook with it.",
      "[~sneak] Your heart makes all the noise there is, and nobody hears it but you.",
      "[~force] It costs you sweat, and one word that you learned from sailors, and then it gives.",
      "[~craft] Your hands are black to the wrist, and it does what it should.",
      "[~wits] You follow the thought right to its end, and there the answer stands, waiting.",
      "[~patience] For a long time nothing happens. Then it happens.",
      "[~luck] It falls your way, by the width of a hair.",
      "[~climb] You arrive with wet knees and everything else in order.",
      "[~threat] Nobody has to be hurt. It is enough that everybody thinks about it.",
      "[~show] They laugh, they clap, and nobody looks at what matters.",
      "[night] The night helps, as it helps everybody who asks politely.",
      "[rain/storm] The rain keeps everybody busy with themselves, and you make good use of that.",
      "[alone] It is done, and there is nobody beside you to nod to.",
      "[with] It needs two pairs of hands, and you have brought two pairs of hands."
    ],
    "way.tie": [
      "It almost works, and almost is not enough.",
      "Everything goes right but the end.",
      "It neither works nor fails. It stops, and you are standing in the middle of it.",
      "You have to break it off, and nobody has noticed, which is something.",
      "[!in] They hesitate, you hesitate, and the moment goes home.",
      "It would have worked an hour ago.",
      "It is good enough to be tried again, and not good enough to be done.",
      "You get as far as the last step, and the last step is missing.",
      "You could still do it, if everybody stood as they stood when you thought of it.",
      "[~sway/~trick] They want to say yes. You can see it. They say that they will sleep on it.",
      "[~sneak] You come out again the way you went in, unseen, and with nothing.",
      "[~force/~craft] It gives a little, thinks better of it, and is as it was."
    ],
    "way.loss": [
      "It does not work. In your head it went quite differently.",
      "The first half goes well. Nobody has told the second half about it.",
      "It goes well up to the point where it should have gone well.",
      "[!in] You see the mistake at the same moment as everybody else.",
      "It takes all that time, and then it comes apart at the last knot.",
      "The plan is good. The place has not heard of the plan.",
      "You do everything right, and it is still the wrong day.",
      "It fails quietly, and that is the best that can be said of it.",
      "One small thing is different from what you were told, and it is the small thing that counts.",
      "You have to let it go, and walk away as if you had never wanted it.",
      "It would have needed one more pair of hands, or one pair less.",
      "Somebody thought of that before you, and thought of what to do about it, too.",
      "It was a fine idea, and it goes back to being one.",
      "[again] It fails at the same place as before, and you had seen the place coming.",
      "[~sway] They hear you out, they thank you for coming, and nothing has changed.",
      "[~trick] They look at you, they look at each other, and somebody coughs.",
      "[~sneak] A step, a creak, a cough, and you have to give it up.",
      "[~force] It is a good deal stronger than it looked from over there.",
      "[~craft] It holds for three breaths, and you needed ten.",
      "[~wits] You have all the pieces, and they belong to two different pictures.",
      "[~patience] You wait, and it waits, and it has had more practice.",
      "[~luck] It falls the other way, by the width of a hair.",
      "[~climb] You get half way, and that is not one of the places where one can stay.",
      "[~threat] To them you are a kind of weather, and they go on with their work.",
      "[~show] They are very polite about it, and look over your shoulder all the time.",
      "[night] By day it was a better plan. In the dark it has corners.",
      "[rain/storm] The rain gets into it, and after that it is only soup.",
      "[tired] There are too many parts in it for somebody as tired as you.",
      "[with] You do your half of it. The other half was waiting for a sign."
    ],
    "way.loss10": [
      "It goes wrong from the first minute, and it does not stop there.",
      "[!in] Loudly it goes wrong, and in front of everybody who should not have seen it.",
      "What can go wrong goes wrong, in good order, like guests being introduced.",
      "It works the other way round: you are the one it is done to.",
      "[!in] It fails so thoroughly that people come to have a look.",
      "Nobody will be able to try that here again, you least of all.",
      "By the end you are glad to get out of it with your hat.",
      "It was a good idea for the other side.",
      "There was one thing that you should not have touched. It was the first thing.",
      "[again] The first time they were surprised. This time they have brought something to sit on.",
      "[~sway/~trick] You say it to the one person here who should never have heard it.",
      "[~sneak] You come out of it with everybody behind you, and all of them are running.",
      "[~force/~craft] It breaks, and what it was holding comes to see who did that.",
      "[night] Lights go on, one after another, like a row of eyebrows."
    ],
    "odd.win10": [
      "Nobody has ever done that before, and it works at once.",
      "It should not work. It works so well that you look round for witnesses.",
      "There is no rule for that, so there is nothing to stop it either.",
      "It works, and it leaves everything here slightly better than it was.",
      "You do it because it came into your head, and it turns out that your head was right.",
      "Nobody can say afterwards what happened, except that it happened, and helped.",
      "If people kept a list of such things, this would stand at the top.",
      "It works on the first try, and you act as if you had known.",
      "It goes so well that you wonder why it is not done every day.",
      "[person] {who} {looks|look} at you in a new way, and {forgets|forget} to shut {her} mouth."
    ],
    "odd.win": [
      "It should not work, and it does.",
      "It is an odd thing to do, and it is the right one.",
      "For a moment nobody knows what to say about that. Then it has worked.",
      "It makes no sense at all, up to the moment when it does.",
      "You feel a little foolish, and then you feel right.",
      "Nobody here has seen that done, and so nobody knows how to prevent it.",
      "The world thinks about it for a moment, finds nothing against it, and lets you.",
      "It works. You decide not to think about why.",
      "Nobody ever taught you that, and now you could teach it.",
      "You do it with a straight face, and the face does half the work.",
      "Somebody had to be the first to try that, and it is done.",
      "[person] {who} {watches|watch} you do it, and {has|have} no objection ready.",
      "[beast] {who} {has|have} never seen that before, and {needs|need} some time with it.",
      "[alone wild] There are no witnesses, which is a pity, for nobody will believe it.",
      "[again] It worked once, and it does not see why it should not work twice."
    ],
    "odd.tie": [
      "For a moment it looks as if it would work.",
      "It does something. It does not do enough of it.",
      "The idea is better than the result, and the idea was not bad.",
      "Something happens, looks around, and stops happening.",
      "You are the first to try that, and now you know a little about why.",
      "It comes very close to making sense.",
      "[person] {who} {tilts|tilt} {her} head to one side, and then back again.",
      "[again] It nearly works for the second time, which is a kind of record.",
      "Nobody can say that it failed, and nobody would say that it worked."
    ],
    "odd.loss": [
      "It does not work. It was worth finding out.",
      "Nothing comes of it but the memory of having done it.",
      "You do it, all the way to the end, and at the end everything is as before.",
      "That is not how the world is made, and now you have asked.",
      "It would have worked in a story. This is the other kind of place.",
      "It was a good idea for about as long as it took.",
      "You try it, and the thing you try it on does not even notice.",
      "There is probably a reason why nobody does that, and you have just met it.",
      "You stand there a moment longer than you need to, in case it is only slow.",
      "It costs you a little time and a little dignity, and both of them grow back.",
      "[person] {who} {watches|watch} the whole of it, and then {asks|ask}, quite kindly, whether you have eaten.",
      "[beast furry] {who} {watches|watch} you with {her} head on one side, and then on the other.",
      "[again] You do it once more, with more feeling. Feeling was not what it lacked.",
      "[night] Luckily it is dark, and nobody has seen that.",
      "[town] A small crowd has stopped to watch, and now it goes on again, a little disappointed."
    ],
    "odd.loss10": [
      "It does not work, and it does not work in every direction.",
      "Now there are two problems, and one of them is new.",
      "It has an effect. It is not the one you had in mind, and it is larger.",
      "You will never find out what it was supposed to do. You find out what it does.",
      "There is a silence of the sort that comes just before somebody shouts.",
      "It was the kind of idea that should be left overnight and looked at again in the morning.",
      "It goes wrong in a way that nobody here has a word for.",
      "[person] {who} {takes|take} a step back from you, and it is a careful step.",
      "[again] Twice is more than anybody should have to see that.",
      "You will have to explain that to somebody, and you do not know how to begin.",
      "It worked in your head. Your head is the only place where it worked.",
      "It fails so completely that for a moment it looks like a plan.",
      "Something falls over that was not even near it.",
      "You try to put it back as it was, and it does not want to go back.",
      "[person] {who} {asks|ask} you to do it again, because nobody will believe {hm}.",
      "[beast] {who} {does|do} something in return, and it is not friendly either.",
      "[town] They will be telling this one in the winter.",
      "[night] Even in the dark one can see that it has gone wrong."
    ],
    "done.go": [
      "[=go] You go, and nobody has anything against it.",
      "[=go] It is a short way, and you take it.",
      "[=go] You walk over. Nobody was standing there anyway.",
      "[=go] You set one foot in front of the other until you are there.",
      "[=back] You go back the way you came, and it looks different from this side.",
      "[=back] Back you go, over your own footprints.",
      "[=back] You turn round. It is all still there.",
      "[=back] You retrace your steps, and one or two of them are deeper than you remember.",
      "There you are.",
      "You are where you wanted to be, a little out of breath.",
      "It is not far, and you are not in a hurry.",
      "You go, you arrive, and nothing has happened in between.",
      "Your feet do it while you think about something else."
    ],
    "done.take": [
      "[=take] You take {thing}, and nobody says a word.",
      "[=take] {up:thing} {t:goes|go} into your pack, next to the bread.",
      "[=take] You pick up {thing}. {it} {t:weighs|weigh} about as much as you thought.",
      "[=take] It is only taking. Nobody is there to call it anything else.",
      "[=take] You take it, and look round out of habit.",
      "[=drop] You put {thing} down, and your shoulders come up a little.",
      "[=drop] {up:thing} {t:stays|stay} here, and you do not.",
      "[=drop] You let go of it. It lies there and looks as if it had always lain there.",
      "[=put] You set {thing} down where you want {them}, and move {them} a little to the left.",
      "[=put] It stands there now, and it stands well.",
      "[=bring] You carry {thing} over, with both arms and some care.",
      "[=bring] You bring it, and put it down where everybody can see it.",
      "It is in your hands, and that is where you wanted it.",
      "Done. It took less time than thinking about it.",
      "It is soon done, and it is nobody's business.",
      "You do it with one hand, and scratch your ear with the other."
    ],
    "done.give": [
      "[=give] You hold out {thing}, and {who} {takes|take} {them}.",
      "[=give] You give it away. Your hand stays open for a moment, out of habit.",
      "[=give] {who} {has|have} it now, and {holds|hold} it as if it might fly off.",
      "[=show] You show {thing} to {whom}, who {looks|look} at {them} from both sides.",
      "[=show] You hold {them} up to the light, and {who} {comes|come} a step closer.",
      "[=show] {who} {looks|look}, {nods|nod}, and {hands|hand} {them} back.",
      "[=pay] You count it out, and {who} {counts|count} along without a sound.",
      "[=pay] You pay. It hurts for as long as it takes, and not longer.",
      "[=pay !e3] {who} {bites|bite} into one of them, {nods|nod}, and {puts|put} the rest away.",
      "[=buy] You pay, you take it, and both of you say that it was too cheap.",
      "[=buy] It changes hands, and so does the money, and that is all there is to it.",
      "[=give] It is given, and there is no string on it.",
      "It takes two fingers and no words.",
      "Nobody makes a speech about it, and that is pleasant.",
      "You do it quickly, as one should.",
      "It is over in the time that it takes to say good day."
    ],
    "done.open": [
      "[=open] It opens, as things do that are not locked.",
      "[=open] You open {thing}, and {it} {t:has|have} nothing against it.",
      "[=open] It opens with a small sigh, as if it had been holding its breath.",
      "[=open] You lift it, it opens, and the air that comes out is older than you.",
      "[=close] You shut {thing}, and the draught is gone.",
      "[=close] It closes softly, and what was behind it is only an idea again.",
      "[=close] You close it. It is a little quieter here.",
      "[=lock] You turn it, you hear it drop, and it is locked.",
      "[=lock] It is locked now, and you try it once more, as everybody does.",
      "[=unlock] It turns, it clicks, and it is no longer locked.",
      "[=unlock] You unlock it, and it seems relieved.",
      "[=knock] You knock three times, since twice sounds like a branch and four times like trouble.",
      "[=knock] Your knock goes in and has a look round.",
      "[=knock] You knock. It is a good, solid sound.",
      "[=open/=unlock] It is open, and there is nothing more to be said about it.",
      "It takes one hand, and you have two.",
      "There is no secret to it.",
      "You do it without thinking, and only afterwards you think: that was easy.",
      "It makes a small sound, and the sound is satisfied."
    ],
    "done.talk": [
      "[=talk/=tell] You say it, and {who} {listens|listen} with {her} head a little to one side.",
      "[=talk/=tell] You tell {whom} everything, and it takes less time than you had feared.",
      "[=talk/=tell] {who} {hears|hear} it, and {puts|put} it with the other things that {she} {knows|know}.",
      "[=talk/=tell] You say it to nobody in particular, and nobody in particular answers.",
      "[=leave] You leave {whom} to {her} work.",
      "[=leave] You nod to {whom}, and go.",
      "[=leave] “Well, then,” you say, and it is the right word for going.",
      "[=leave] That is enough talk for the moment. You leave {whom} standing there.",
      "[=leave] {who} {has|have} already turned back to what {she} {was|were} doing.",
      "[=leave] You wish {whom} a good day, and it may even become one.",
      "[=leave sour] You go, and {who} {does|do} not mind.",
      "[=leave kind] {who} {waves|wave} after you until you are round the corner.",
      "[=leave night] The night can have {whom}. You go.",
      "[=accept] You say yes. It is a short word, and it goes a long way.",
      "[=accept] You nod, and so it is agreed.",
      "[=accept] You take it on, and it already weighs a little.",
      "[=refuse] You say no, and you say it so that it need not be said again.",
      "[=refuse] You shake your head. {who} {has|have} seen heads shaken before, and {shrugs|shrug}.",
      "[=refuse] No, you say, and thank you, and no.",
      "[=allow] You step aside and let {whom} by.",
      "[=allow] You let it happen, and it happens.",
      "[=signal] You wave, with one arm, slowly, so that it cannot be taken for flies.",
      "[=signal] You give the sign, and hope that it still means the same.",
      "[=emote] You do, and it does you good.",
      "[=emote] Your face says it, and needs no help from you.",
      "[=surrender] You hold up both hands, and they look very empty.",
      "[=surrender] You put down what you were holding, and the noise it makes settles the matter.",
      "[=wake] You shake {whom} by the shoulder, and {she} {comes|come} up from very far down.",
      "[=wake] {who} {opens|open} one eye, then the other, and {likes|like} neither of the things {she} {sees|see}.",
      "It is said, and it can stay said.",
      "[=leave] You have heard enough for now, and say so in a nicer way.",
      "[=leave] You lift your hat to {whom}. That will have to do.",
      "[=leave] {who} {lets|let} you go in the middle of a sentence, and {finishes|finish} it without you.",
      "[=leave] Two steps backward, one nod, and you are out of the talk.",
      "[=leave] The talk has come to its end, like a road at a gate. You turn round.",
      "[=leave] There is nothing more to be said just now, and both of you know it.",
      "[=leave town] Somebody else is already waiting to talk to {whom}. You make room.",
      "[=leave rain/storm] You pull up your collar, and leave {whom} the dry spot.",
      "[=leave wild] After fifty steps you look back, and {who} {is|are} only a dot.",
      "[=accept] “All right,” you say, and it is.",
      "[=refuse] It is a no, with a bow round it, but a no.",
      "[=leave] You get up, {whom} {gets|get} up, and for a moment nobody knows who is seeing whom out.",
      "[=leave] You have what you came for, or something of the same colour. You leave {whom} standing there.",
      "[=leave] You let {whom} have the last word, and {she} {looks|look} surprised to be holding it.",
      "[=leave] You walk off slowly enough for {whom} to call you back. {she} {does|do} not.",
      "[=leave] “Mind how you go,” {says}. People say that when they know something about the road.",
      "[=leave] You shake hands. {whose} hand goes on for a little after yours has finished.",
      "[=leave] You turn away, and behind you {who} {begins|begin} to breathe like somebody alone.",
      "[=leave] You thank {whom} for {her} time. {she} {looks|look} as if {she} would like it back.",
      "[=leave] You go, and you feel {whose} eyes on the exact spot between your shoulders.",
      "[=leave] There is one more thing that {who} {wants|want} to say. You can see it, and you go anyway.",
      "[=leave] You bow a little too deep, straighten a little too late, and are gone.",
      "[=leave] {who} {lifts|lift} two fingers. It may be a blessing, and it may be the bill.",
      "[=leave] You part like two boats: slowly, and each a little surprised at the water in between.",
      "[=leave] You take three steps, remember what you should have asked, and take the fourth."
    ],
    "done.gear": [
      "[=use] You use {thing}, and {it} {t:does|do} what {it} {t:is|are} for.",
      "[=use] {up:thing} {t:does|do} {its} work, and {t:does|do} not ask for thanks.",
      "[=wear] It fits as if somebody had measured you in your sleep.",
      "[=wear] It is a little wide in the shoulders. You will have to live up to it.",
      "[=wear] You put {them} on, and stand differently at once.",
      "[=remove] You take it off, and the air gets to places that had forgotten it.",
      "[=remove] Off it comes, and you are a size smaller.",
      "[=wield] You take {thing} in your hand, and your hand knows what to do.",
      "[=wield] {up:thing} {t:is|are} out now, and everybody here stands a little further off.",
      "[=wield] You weigh {them} in your hand. {it} {t:has|have} an opinion about where to go.",
      "[=write] You write it down, and it looks truer at once.",
      "[=write] You leave it there in your best hand, which is not very good, and quite clear.",
      "[=bury] You dig, you put it in, and you stamp the ground flat. It never happened.",
      "[=bury] You bury {thing}, and lay a stone on top, so that you know and others do not ask.",
      "It is soon done, and nobody had to help you.",
      "There is a right way to do it, and you hit on it at once.",
      "You do it, and it feels like a decision.",
      "It takes a moment, and you are ready.",
      "[=use] Your hands try it one way, and then the other way, and the other way is right.",
      "[=use] It goes so easily that somebody must have done it here before you."
    ],
    "done.body": [
      "[=eat] You eat it to the last crumb, and then the crumb.",
      "[=eat] It is dry, it is salty, and it is the best thing that has happened for hours.",
      "[=eat] You chew for a long time. It gets no better, and it gets less.",
      "[=eat] You eat standing up, and look at the view.",
      "[=drink] You drink, and feel it go all the way down.",
      "[=drink] It is cold, it is wet, and that was the whole idea.",
      "[=drink] You drink until you hear it when you move.",
      "[=wash] You wash your face, and it is lighter than you remember.",
      "[=wash] The water turns brown, then grey, and then it is only water with you in it.",
      "[=wash] You wash behind your ears as well. Somebody told you to, long ago.",
      "[=sleep] You lie down, and the ground is as you left it.",
      "[=sleep] You shut your eyes, and for a while you are nobody at all.",
      "You feel better, and there is no trick to it.",
      "That does you good, down to the toes.",
      "It is one of the small pleasures, and there are not many of those out here.",
      "You take your time over it. Nobody is waiting for you."
    ],
    "done.climb": [
      "Nobody has anything against it, and you get across in your own time.",
      "It is easy when nothing is after you.",
      "[=climb] You climb up, sit down at the top, and look at where you were.",
      "[=jump] You jump over it, mostly because it is there.",
      "[=swim] You swim a little way out and a little way back, and come out clean.",
      "[=crawl] You go through on hands and knees, and stand up on the other side.",
      "[=ride] You get on, and {who} {goes|go} at a walk, as if it were {her} own idea.",
      "Up, over, through: it is only a way like any other.",
      "Your body remembers how one did that as a child.",
      "It takes a minute, and it is a nice minute."
    ],
    "done.sneak": [
      "There is nobody here to hide from, and you do it very well.",
      "[=sneak] You go on tiptoe past an empty place, and it does not see you.",
      "[=hide] You are out of sight, and only the ants know where you are.",
      "[=follow] You go after {whom}, openly, since nobody has asked you not to.",
      "[=stash] You put {thing} away, out of sight, and look at the place until you know it by heart.",
      "You put your feet down like a cat, for nobody.",
      "No one is looking, and you do it as if they were.",
      "It is good practice, and good practice is quiet.",
      "Only a beetle has noticed, and beetles do not talk."
    ],
    "done.steal": [
      "Nobody is looking, so it is only taking.",
      "There is nobody here that it could belong to. You take it.",
      "You take it, and wait a moment for somebody to mind. Nobody minds.",
      "You help yourself, and there is nobody to thank.",
      "It is lying there, and then it is not, and nobody has seen the difference.",
      "You need not even look round. You look round.",
      "It belongs to nobody, and now it belongs to you."
    ],
    "done.run": [
      "You run, and nothing runs after you, and after a while you walk.",
      "There is nobody to run from here, and it feels good all the same.",
      "[=dodge] You step aside, and nothing comes, and you step back.",
      "[=chase] {who} {does|do} not run away, which makes it a short chase.",
      "You run for a while, because it is a good day for it.",
      "Your legs are glad to be asked for once without a reason.",
      "You do it at half speed, since nobody is counting.",
      "Afterwards you are warm, down to the toes, and that was half the reason.",
      "Nothing is chasing you, and that makes it a different sport."
    ],
    "done.force": [
      "It gives without a fight.",
      "Nothing holds it, and so it goes where you want it.",
      "[=push/=pull] You move it over, and it stands there as well as it stood here.",
      "[=break] You break it. It was not doing anything, and now it does even less.",
      "[=lift] You lift it, look underneath, and put it down again.",
      "[=dig] You dig a hole, and it is as good as any other hole.",
      "[=cut] You cut it, and there are two of it now, both shorter.",
      "[=block] You put it in the way, and there it stays.",
      "It takes one hand, and you give it two, to be polite.",
      "There is nothing against it, least of all the thing itself.",
      "You do it in one go, and dust off your hands."
    ],
    "done.craft": [
      "You take your time, nobody looks over your shoulder, and it comes out well.",
      "Your hands have done this before, and you let them.",
      "[=cook] It is hot, it is brown, and there is enough of it.",
      "[=tie] You tie it with a plain knot, and pull twice.",
      "[=free] You undo it, and it comes off as easily as a shoe.",
      "[=heal] You wash it, bind it, and tell it to behave.",
      "[=repair] A little bending, a little spit, and it works again.",
      "[=carve] You cut your mark into it, and blow off the dust.",
      "It takes a while, and it is a pleasant while.",
      "You whistle while you do it, and it is done at the end of the tune.",
      "Nothing is missing at the end, and nothing is left over."
    ],
    "done.wits": [
      "There is no trick to it. You look, and you see.",
      "You take a moment for it, and a moment is enough.",
      "[=listen] You listen. The world is quite busy when one lets it speak.",
      "[=smell] You sniff, and it smells as it should.",
      "[=taste] You taste it, and it tastes the way it looks.",
      "[=touch] You put your hand on it. It is as hard, and as cold, as one would think.",
      "[=think/=remember] You turn it over in your head, and put it back on the other side.",
      "[=count] You count, and get the number there is.",
      "It is plain enough, once one has bothered.",
      "You do it with half your mind, and half is plenty.",
      "Nothing hides from you here, and nothing had tried to."
    ],
    "done.sway": [
      "You ask, and that is enough.",
      "{who} {has|have} nothing against it, and {says|say} so.",
      "{who} {says|say} yes, and {looks|look} surprised that you asked.",
      "[=calm] {who} {was|were} calm before you came, and {is|are} still calm now.",
      "[=joke] You tell it, and {who} {smiles|smile}, and nobody is worse off.",
      "[=help] You help. {who} {lets|let} you.",
      "[=promise] You say it, and mean it, and that is that.",
      "You put it to {whom}, and {she} {nods|nod} before you have finished.",
      "There is no need to talk {whom} round. {who} {is|are} round already.",
      "{who} {is|are} easily won for it, and you wonder whether you asked for too little.",
      "[=ask] One question, one answer. It can be as simple as that.",
      "[=trade/=sell] You agree on it, and shake hands, and both hands are dry.",
      "[=flirt] You say something nice to {whom}, and it is even true.",
      "[=tame] {who} {comes|come} to your hand by {self}, and {sniffs|sniff} at it.",
      "[=persuade] It takes one sentence, and you had prepared nine.",
      "There is nothing to argue about, and so nobody argues.",
      "It is settled before it has properly begun."
    ],
    "done.threat": [
      "There is nobody here to frighten, and you frighten nobody.",
      "You say it to the empty air, and it sounds quite good.",
      "{who} {is|are} not in your way, and {wonders|wonder} what that was about.",
      "You shake your fist, and a small bird moves over one twig.",
      "You make the face that you make at such times. Nobody is there to see it.",
      "{who} {looks|look} at you, waits for the rest, and there is no rest.",
      "Nobody is afraid, nobody is angry, and you let it be."
    ],
    "done.trick": [
      "There is nobody here to fool, and you do not even fool yourself.",
      "You keep it ready, for when somebody asks.",
      "{who} {has|have} no reason to doubt you, and {does|do} not.",
      "You practise the face for it. It is getting better.",
      "It is a good trick, and there is nobody here to play it on.",
      "You try it on your own shadow. The shadow does exactly what you do.",
      "It is as easy as lying to a cat, and of as little use."
    ],
    "done.show": [
      "You do it for yourself, and nobody complains.",
      "[=sing] You sing a little, and it makes the place smaller and warmer.",
      "[=play] You play one tune through, and put it away again.",
      "[=dance] You dance three steps and a turn. It was needed.",
      "[=pray] You say a few words to whatever listens here. It does not interrupt.",
      "A bird stops to listen, and gives nothing away.",
      "It is only for you, and it is quite good.",
      "The air is a grateful audience.",
      "It ends when you want it to end, and you bow to a tree."
    ],
    "done.fire": [
      "It burns, and does what a fire should.",
      "[=light] There is light, and your shadow is back.",
      "[=burn] It burns down to something that could be anything.",
      "[=douse] It is out, and the dark comes back and sits down.",
      "[=douse] You pinch the flame out, and smell your fingers.",
      "You blow on it once, and it understands.",
      "A little smoke, a little warmth, and that is that.",
      "It gives you no trouble at all, and you watch it for a moment longer."
    ],
    "done.power": [
      "It comes when you call it, and goes when it is done.",
      "It is a small thing for you, and it works like breathing.",
      "Your hand gets warm, and it is as you want it.",
      "You do it without a word, as one opens a well-known gate.",
      "For you that is no more than whistling is for others.",
      "It does as it is told, and leaves a smell of rain.",
      "You hardly notice that you are doing it."
    ],
    "done.patience": [
      "You wait until it is over, and it is over.",
      "Nothing asks for more of you than to be here, and you are here.",
      "You keep still, and the time goes round you.",
      "You keep watch, and there is nothing to be watched. That is the best kind.",
      "You do nothing, on purpose, and it is done.",
      "Quite a lot passes you by, and you let it.",
      "Time goes by, and you hold the door for it."
    ],
    "done.luck": [
      "You throw for nothing, and win it.",
      "There is nothing at stake, and so of course you win.",
      "You try your luck against yourself, and one of you cheats.",
      "You toss it, you call it, you are right, and nobody was there.",
      "The coin comes down on the side that you had asked for. It was in no hurry.",
      "You bet with yourself, and pay yourself on the spot.",
      "Heads, you say, and heads it is, and there is no applause."
    ],
    "done.fight": [
      "You hit it, and it does not hit back.",
      "You strike at nothing much, to keep your arm in the habit.",
      "It stands there and lets you, and that takes the fun out of it.",
      "You swing twice, and the air has had enough.",
      "You land it exactly where you wanted to, and nobody claps.",
      "Dust comes out of it, and that is all that comes out of it.",
      "You do it for your arm, and your arm is glad of it."
    ],
    "meet": [
      "{who} {does}",
      "This is {who}. {she} {does}",
      "You notice {whom} because {she} {does}",
      "The first thing you learn about {whom} is that {she} {does}",
      "Somebody here {does} This is {who}.",
      "You see {whom} before {she} {sees|see} you. {she} {does}",
      "It takes you a moment to see what it is about {whom}. {she} {does}",
      "Among the others there {is|are} {who}, who {does}",
      "[sour] {who} {has|have} seen you, and {is|are} not glad of it. {she} {does}",
      "[kind] {who} {has|have} an open face, and {looks|look} at you with it. {she} {does}",
      "[night] In the light of the only lamp you make out {whom}. {she} {does}",
      "[in] You are not alone here. There {is|are} {who}, who {does}",
      "[wild] Out here one does not expect anybody, and here is {who}. {she} {does}",
      "You hear the name {who} from somebody else first. That is all you know about {hm}.",
      "{who} {is|are} here, and {looks|look} as if {she} {is|are} here often.",
      "You had not noticed {whom} until now.",
      "A person comes into view, and it is {who}. {she} {does}",
      "Your eye stops at {whom}. {she} {does}",
      "[town] In the middle of all this {stands|stand} {who}. {she} {does}",
      "[town] You nearly run into {whom}. {she} {does}",
      "[sour] {who} {is|are} one of those who look at strangers twice. {she} {does}",
      "[even] You nod, and {who} {nods|nod}. {she} {does}",
      "[morning] {who} {is|are} up already. {she} {does}",
      "[dusk] On the way home, like everybody at this hour, {is|are} {who}. {she} {does}",
      "[rain/storm] Under a dripping roof {stands|stand} {who}. {she} {does}",
      "The one by the wall is {who}. {she} {does}",
      "Your foot is still in the air when you see {whom}. {she} {does}",
      "Not everybody here is worth a second look. {who} {is|are}. {she} {does}",
      "You would know {whom} again anywhere, because {she} {does}",
      "Before you have said a word, you know one thing about {whom}: {she} {does}",
      "There {is|are} {who}. {she} {does}",
      "So that is {who}. {she} {does}",
      "{who} {has|have} the look of somebody with a story. {she} {does}",
      "You ask yourself who that is. It is {who}, who {does}",
      "You take {whom} for somebody else, and then you do not. {she} {does}",
      "[kind] {who} {smiles|smile} at you before {she} {knows|know} why. {she} {does}",
      "[noon] It is noon, and in the only shade {is|are} {who}. {she} {does}",
      "[afternoon] {who} {has|have} all afternoon, by the look of it. {she} {does}",
      "[fog] The fog hands you {whom}, from the hat down. {she} {does}",
      "[cold/snow] Somebody stamps with both feet to keep warm, and it is {who}. {she} {does}",
      "[town] You count seven people here, and {who} {is|are} the one that you remember. {she} {does}",
      "[wild] You see smoke, a hat and then {whom}, in that order. {she} {does}"
    ],
    "greet.first": [
      "{who} {looks|look} up.",
      "{who} {turns|turn} round and {takes|take} you in, from the hat down.",
      "You stop in front of {whom}.",
      "{who} {finishes|finish} what {she} {is|are} doing before {she} {has|have} eyes for you.",
      "{who} {waits|wait} for you to speak, {gets|get} tired of waiting, and {speaks|speak} first.",
      "{who} {nods|nod}, as one nods to people whose name one will need later.",
      "You clear your throat. {who} {has|have} heard you coming for some time.",
      "{who} {wipes|wipe} {her} hands, one after the other, and {looks|look} at you.",
      "{who} {looks|look} at your shoes first, and at you second.",
      "“{text}” {who} {seems|seem} to have had that ready.",
      "“{text}” It is how {who} {says|say} good day.",
      "You say good day. {who} {thinks|think} about whether it is one.",
      "[sour] As one looks at a stain, so {who} {looks|look} at you.",
      "[sour] {whose} face closes like a hand.",
      "[sour] {who} {has|have} folded {her} arms before you open your mouth.",
      "[sour] {who} {speaks|speak} to a spot a little beside your head.",
      "[sour] “{text}” Nobody could take that for a welcome.",
      "[hates] {who} {spits|spit}, politely, to one side.",
      "[even] It could go either way with {whom}, as with the sky before noon.",
      "[even] {who} {has|have} nothing against you. {she} {has|have} only just seen you.",
      "[kind] {who} {moves|move} over to make room for you.",
      "[kind] {whose} whole face goes up, like a blind in the morning.",
      "[kind] {who} {waves|wave} you closer with the whole arm.",
      "[kind] “{text}” And {who} {means|mean} it.",
      "[loves] {who} {takes|take} both your hands before you have said a word.",
      "[night] {who} {holds|hold} up {the:lamp} to see what sort of face you have.",
      "[rain/storm] {who} {shakes|shake} the water off {her} hat and {looks|look} at you from under it.",
      "[in] {who} {puts|put} a finger to {her} lips, {listens|listen}, and only then {speaks|speak}.",
      "You take off your hat. {who} {looks|look} into it, and then at you.",
      "There is a pause, as there always is. {who} {ends|end} it.",
      "{who} {has|have} been looking at you for some time, and {seems|seem} to have come to a result.",
      "{who} {puts|put} {her} head on one side, like a hen that has heard something.",
      "You both begin to speak at once, and {who} {wins|win}.",
      "{who} {lets|let} you come all the way up to {hm}, which is already an answer.",
      "[town] {who} {turns|turn} away from somebody else for you. The somebody else goes on talking.",
      "[wild] Out here one says good day to everything on two legs. {who} {does|do}, too.",
      "[wind] {who} {holds|hold} on to {her} hat and {shouts|shout} a little.",
      "[heat] {who} {fans|fan} {self} with {her} hat, and {moves|move} into the shade with you.",
      "[cold/snow] {who} {speaks|speak}, and it comes out as a small cloud.",
      "[morning] {who} {has|have} not had breakfast. One can hear it.",
      "[dusk] {who} {holds|hold} a hand over {her} eyes to see who you are.",
      "[even] {who} {gives|give} you a nod of the middle size.",
      "[sour] {who} {looks|look} behind you, in the hope that you are only passing through.",
      "[kind] {who} {has|have} already pulled up something for you to sit on."
    ],
    "greet.again": [
      "{who} {knows|know} you at once.",
      "{who} {remembers|remember} your face, and after a moment the rest of you.",
      "You again: {who} {says|say} it with {her} eyebrows.",
      "{who} {goes|go} on from where you stopped the last time, in the middle of a sentence.",
      "“{text}” {who} {does|do} not ask where you have been.",
      "{who} {looks|look} you over, to see what is missing since the last time.",
      "There you are, and there {who} {is|are}, and neither of you is surprised.",
      "{who} {makes|make} a small mark in the air, as if {she} {was|were} counting your visits.",
      "You come up beside {whom}, and {she} {speaks|speak} without turning round.",
      "[sour] {who} {sees|see} you coming, and {counts|count} {her} things.",
      "[sour] {who} {sighs|sigh}, from very far down.",
      "[sour] {who} {remembers|remember} you. It does not help.",
      "[sour] “{text}” The last word is dropped at your feet.",
      "[hates] {who} {gets|get} up in order to stand further away from you.",
      "[even] {who} {nods|nod}. You are part of the place by now, like the draught.",
      "[even] {who} {tries|try} two names on you, and the second one is yours.",
      "[kind] {who} {jumps|jump} up when {she} {sees|see} you.",
      "[kind] {who} {laughs|laugh} before you have said anything at all.",
      "[kind] {who} {has|have} kept a place for you, and {pats|pat} it.",
      "[kind] “{text}” It is said to you, and to nobody else here.",
      "[loves] {who} {has|have} told people about you. You can see them looking.",
      "[night] {who} {knows|know} your step in the dark, and {says|say} so.",
      "[rain/storm] {who} {pulls|pull} you in out of the rain by the sleeve.",
      "[hurt] The state of you is what {who} {sees|see} first, and your face comes second.",
      "The end of the last talk is still warm, and {who} {takes|take} it up.",
      "You need not say your name. {who} {says|say} it, and nearly right.",
      "{who} {looks|look} up, and {goes|go} on with {her} work, and {talks|talk} to you while {she} {does|do}.",
      "{who} {asks|ask} whether you are here again or still.",
      "It is the second time that counts, they say. {who} {looks|look} at you properly.",
      "[town] {who} {picks|pick} you out of the crowd at once.",
      "[morning] “So early,” {whose} face says, and then {her} mouth says something else.",
      "[dusk] {who} {was|were} about to pack up, and {unpacks|unpack} again for you.",
      "[even] You and {who} stand side by side for a moment before anybody speaks.",
      "[sour] {whose} hand goes to {her} purse, and {stays|stay} there while you talk.",
      "[kind] {who} {has|have} thought of three things to tell you since you left.",
      "[kind] There is room on the bench beside {whom}, and you are pulled down on to it.",
      "{who} {opens|open} {her} arms, thinks about it, and {folds|fold} them again.",
      "“Still in one piece,” {says}, and it sounds like money lost.",
      "{who} {counts|count} your scars from where {she} {stands|stand}, and {arrives|arrive} at a new number.",
      "{who} {has|have} saved up something to tell you, and you can see it pushing from behind {her} teeth.",
      "You come back, and {who} {behaves|behave} as if {she} had only just now looked away.",
      "{who} {moves|move} up without a word, and there is room for you.",
      "“I was just speaking of you,” {says}, and does not add to whom.",
      "{who} {greets|greet} you with your name, and gets all of it right but the middle.",
      "[sour] {who} {sees|see} you, and the milk in the next house turns.",
      "[sour] “You,” {says}. A whole sermon would not have held more.",
      "[kind] {whose} face does something it had not planned to do today.",
      "[kind] {who} {has|have} kept you the piece with the crust."
    ],
    "ask.want": [
      "You ask {whom} what {she} {is|are} in need of.",
      "What is on {her} mind? You ask {whom} just that.",
      "“What is the matter?” you ask {whom}.",
      "You ask what {who} would want, if somebody were to ask.",
      "You offer {whom} a pair of hands, and ask what for.",
      "You sit down beside {whom} and let {hm} get to it.",
      "Something keeps {whom} awake at night, and you ask what.",
      "{who} {looks|look} like somebody with a request, and you ask for it.",
      "There is something {who} {is|are} not saying, and you ask for that.",
      "“Out with it,” you say, not unkindly.",
      "Something has gone wrong for {whom}, one can see that, and you ask what.",
      "“You need something,” you tell {whom}. It is not even a question.",
      "What would help? You ask {whom} straight out.",
      "You look at {whom} until {she} {has|have} to say it, and then you ask.",
      "Where does the shoe pinch? You look at {whose} shoes as well, to be sure.",
      "“Is there something I can do?” you ask, and it is out before you have thought.",
      "What would {who} have done long ago, with one more pair of hands? You ask.",
      "{who} {sighs|sigh}, and you ask what it was about.",
      "You see a wrinkle between {her} eyes, and ask what it is there for.",
      "“If you could wish for something,” you begin, and {who} {looks|look} up.",
      "You let {whom} know that you have time, two hands and few plans.",
      "Everybody needs something, you say. {who} {looks|look} at you as if you had read {her} letters.",
      "If there were somebody to send, what for? You put it to {whom}.",
      "“Tell me where it hurts,” you say, and do not mean the knee.",
      "You ask, and then you do the difficult part, which is to be quiet.",
      "[night] What keeps {whom} up at this hour? You ask.",
      "[sour] You need not like each other for that: you ask what {who} {needs|need}.",
      "[kind] As only friends may, you ask {whom} what the matter is.",
      "[again] Once more you ask {whom} what {she} {needs|need}, in case it has grown.",
      "[town] In all this noise you ask {whom} quietly whether something is wrong.",
      "You ask {whom} what is wrong. It is a small key, and it opens nearly everybody.",
      "“Out with it,” you say to {whom}, as kindly as those three words allow.",
      "You look at {whom} until the polite answers have run out, and then you wait for the next one.",
      "You ask {whom} what {she} would wish for if wishes cost nothing. They do not, until later.",
      "You ask, and {who} {lets|let} go of a breath that must have been in there since spring."
    ],
    "ask.news": [
      "You ask {whom} what people are saying.",
      "“Anything new?” you ask.",
      "“What have I missed?” you ask {whom}, and mean about a year.",
      "You want the news from {whom}, the true kind, if there is any left.",
      "You ask who has married, who has died, and who has only moved away.",
      "You buy {hm} a little time to complain in, and ask what is new.",
      "What do they say on the road? You ask {whom}.",
      "You ask for gossip, and call it news.",
      "“What is going on here?” you ask, and look as if you had all day.",
      "You let {whom} choose what to tell you.",
      "“And otherwise?” you ask {whom}. It is the best question there is.",
      "You hold out an ear, and {who} {knows|know} what it is for.",
      "What is being told at the well? {who} will know.",
      "“Who is quarrelling with whom?” you ask. That is where news begins.",
      "You ask what has happened, and {who} {asks|ask}: since when?",
      "You tell {whom} something small, and wait for something small in return.",
      "What should a stranger know here? You ask {whom}.",
      "You have been on the road, you say, and the road tells one nothing.",
      "“Good news first,” you say to {whom}, “if there is any.”",
      "There is what people say, and there is what they whisper. You ask {whom} for the second.",
      "You look as if you knew half of it already, and let {whom} tell you the other half.",
      "The last traveller must have said something. You ask {whom} what, and whether he looked honest.",
      "[morning] What has the night brought? You ask {whom}.",
      "[night] The best news comes out late. You ask {whom} for some of it.",
      "[sour] {who} {has|have} news, and it does not want to come out. You ask for it.",
      "[kind] {who} {has|have} been waiting to tell somebody, and you ask.",
      "[again] “And since then?” you ask {whom}."
    ],
    "ask.about": [
      "You ask {whom} about {topic}.",
      "You bring up {topic}, as if it had just come to you.",
      "“And {topic}?” you ask.",
      "What {does|do} {who} know about {topic}? You ask.",
      "You ask what is being said about {topic}.",
      "You mention {topic}, and watch what {whose} face does.",
      "You ask about it twice, in two ways, to see whether the answers match.",
      "{topic}: you say it, and wait.",
      "What do people know here about {topic}? You begin with {whom}.",
      "You steer the talk round to {topic}, like a cart round a hole.",
      "You wait for a pause, and drop {topic} into it, like a stone into a well.",
      "There is something you want to know about {topic}, and {who} {is|are} nearest.",
      "“Tell me about {topic},” you say.",
      "You have a question about {topic}, and you put it plainly.",
      "Has {who} ever had to do with {topic}? You ask.",
      "You put {topic} on the table in front of {whom}, so to speak.",
      "“What is it with {topic}?” you ask {whom}.",
      "You ask after {topic}, and keep your voice flat.",
      "{up:topic}, then. You wait to see whether {who} {blinks|blink}.",
      "You would like to hear about {topic}, and you say so.",
      "There was something about {topic}, you say, and leave the rest of it open.",
      "Is there anything one should know about {topic}? You ask it with your hat in your hand.",
      "You say that you have heard about {topic}. You have not. You are about to.",
      "“Since we are standing here,” you begin, and ask about {topic}.",
      "It is about {topic}, you tell {whom}, and {she} {puts|put} down what {she} {was|were} holding.",
      "What is said here about {topic} when no stranger is listening? You ask {whom}.",
      "You get round to {topic} by way of the weather, the harvest and the price of shoes.",
      "You name {topic}. It is a good way of finding out who looks at the floor.",
      "You want to know more about {topic}, and {who} {looks|look} as if {she} might.",
      "Straight out, you ask: {topic}?",
      "[again] Back to {topic}, you ask, from the other end this time.",
      "[night] Quietly, because of the hour, you ask about {topic}.",
      "[town] You wait until a cart has gone by, and ask about {topic}.",
      "[kind] As one asks a friend, you ask {whom} about {topic}.",
      "[sour] Politely, which is the expensive way, you ask about {topic}.",
      "“Somebody told me to ask you about {topic},” you say. Nobody did.",
      "You let {topic} fall into the talk, and watch where it rolls.",
      "You say “{topic}”, and count how long it stays quiet.",
      "There are questions that one can ask in passing. You try it with {topic}.",
      "[kind] With {whom} you can leave out the weather, and you ask about {topic} at once.",
      "[kind] “You would tell me, would you not?” you say to {whom}, and ask about {topic}.",
      "You talk about your feet for a while, and then, all by itself, {topic} comes up.",
      "You begin with something else, and {topic} comes after it, as if by accident.",
      "“I know all about {topic},” you say. That usually brings out somebody who knows better.",
      "“I have heard two stories about {topic},” you say. “Which one is yours?”",
      "There is time for the long answer, you tell {whom}, and you ask about {topic}.",
      "“Whom would one ask about {topic}?” you say, and look at {whom}.",
      "You put {topic} on the table between you, and wait to see who picks it up.",
      "You say that you know nothing at all about {topic}, which is true, and works better for it.",
      "“Tell me about {topic},” you say, and then you do the hardest thing there is, and are quiet.",
      "You bring the talk round to {topic} by way of the weather, two cousins and a cow.",
      "You ask {whom} about {topic}, and watch {her} hands, since {her} mouth has been warned.",
      "“{up:topic},” you say, as if you were only trying how it tastes.",
      "You ask about {topic} like somebody who has already heard the worse half.",
      "You wait until {who} {has|have} stopped listening, and then you ask about {topic}."
    ],
    "ask.way": [
      "You ask {whom} for the way.",
      "You ask how one gets there, and whether one gets back.",
      "Which road would {who} take? You ask, and wait.",
      "You ask for the short way, and then for the other one.",
      "“Which way?” you ask.",
      "You want it drawn, if possible, and say so to {whom}.",
      "“If you wanted to get there,” you ask {whom}, “where would you begin?”",
      "You hold out your arm, so that {who} can turn it the right way.",
      "Where does the road go when it thinks that nobody is walking on it? You ask {whom}.",
      "Left, right or not at all? You ask {whom}.",
      "You ask about the way, about the bridge, and about whatever sits under the bridge.",
      "[night] Is there a way with a moon on it? You ask {whom}."
    ],
    "ask.self": [
      "You ask {whom} about {self}.",
      "How did {who} come to be here? You ask.",
      "You ask who {she} {was|were} before {she} {was|were} this.",
      "You ask how long {who} {has|have} been doing this, and why.",
      "It is the kind of question that nobody asks {whom}, and you ask it.",
      "“And you?” you ask.",
      "It is a question that {who} could answer without thinking, and {she} {thinks|think}.",
      "“Were you born here?” you ask, and look as if you had time for the answer.",
      "You ask what {who} {does|do} when there is nothing to be done.",
      "“What do people get wrong about you?” you ask {whom}.",
      "Those hands look as if they had a story. You ask {whom} about them.",
      "Everybody talks about others here. You ask {whom} about {self}."
    ],
    "ask.help": [
      "You ask {whom} for help.",
      "{who} {looks|look} like somebody with a hand to spare, and you ask for it.",
      "You say what you need, and leave the rest to {hm}.",
      "It is a favour you want of {whom}, a middling one.",
      "You say that you cannot do it alone, which is true.",
      "“Would you?” you ask, and leave the question open like a gate.",
      "You ask, and it costs you more than you let {whom} see.",
      "Two could do it. You look at {whom}, and count aloud: one.",
      "“I would not ask,” you say to {whom}, and then you ask.",
      "You need somebody who knows this, and {who} {knows|know} this.",
      "You put it to {whom} without any ribbons: you need help.",
      "An hour of {her} time is what you ask of {whom}, and you mean three."
    ],
    "ask.price": [
      "You ask {whom} what it costs.",
      "You ask for the price, and then for the real one.",
      "“How much?” you ask.",
      "You ask what {who} would take for it.",
      "What does it cost, you ask, and what does it cost in the end?",
      "You turn it over, sigh, and ask what {she} {wants|want} for it.",
      "You look at something else, as one does, and ask what it costs.",
      "“And if I took two?” you ask, though you need only one.",
      "There is a price for friends, and you ask {whom} for that one.",
      "What it costs is one question. What it costs you is the one that you ask.",
      "You name nothing first. You only ask.",
      "You ask, and hold on to your purse, so that it does not answer."
    ],
    "told.want": [
      "{who} {tells|tell} you what it is about.",
      "It comes out slowly, with the important part last.",
      "{who} {begins|begin} three times, and at the third time it comes out.",
      "{who} {looks|look} at {her} hands while {she} {says|say} it.",
      "It is this.",
      "{who} {has|have} said it so often to {self} that it comes out in one piece.",
      "You wait. Under all the small talk there is one large thing, and here it is.",
      "{who} {asks|ask} you not to laugh, and then {says|say} it.",
      "At last {who} {says|say} what this is about.",
      "Nobody has asked {whom} that for a long time, and it shows.",
      "{who} {says|say} it in one breath, before {she} can think better of it.",
      "You hold still, as with a bird, and it comes."
    ],
    "told.ask": [
      "{who} {looks|look} round first, and {speaks|speak} afterwards.",
      "{who} {draws|draw} you a step to one side.",
      "{who} {clears|clear} {her} throat.",
      "You can see that {who} {has|have} practised this.",
      "{who} {takes|take} a deep breath, and most of it is needed.",
      "{who} {walks|walk} beside you for a bit before {she} {begins|begin}.",
      "There is something {who} {wants|want}, and {she} {goes|go} round it like a cat round hot soup.",
      "{who} {puts|put} {her} hands behind {her} back, where they cannot give anything away.",
      "{who} {looks|look} at the door, at the ground and at you, in that order.",
      "“{text}” That is how it begins.",
      "“{text}” {who} {waits|wait} to see what your face does.",
      "{who} {smiles|smile} the way people smile when they are about to ask for something.",
      "{who} {sits|sit} down, and {means|mean} that you should sit down, too.",
      "As one looks at a bridge before crossing, so {who} {looks|look} at you.",
      "{who} {has|have} made a knot in {her} sleeve, so as not to forget to ask you.",
      "“{text}” Now you know why {who} {was|were} so quiet.",
      "“{text}” {who} {looks|look} at you from below, although {she} {is|are} not smaller than you.",
      "[night] {who} {waits|wait} until the lamp has burnt down a little.",
      "[town] {who} {pulls|pull} you round the corner, where there are fewer ears.",
      "Your hands are looked at first, and your face afterwards.",
      "You have the kind of shoulders that people put things on. {who} {has|have} seen them.",
      "{who} {begins|begin} with the weather, and you both know that it is not about the weather.",
      "“{text}” {who} {says|say} it to the button on your coat.",
      "First {who} {asks|ask} whether you are in a hurry, and does not wait to hear.",
      "{who} {rubs|rub} {her} hands as if they were cold.",
      "“{text}” After that there is no going back to the weather.",
      "{who} {has|have} asked three others, and they had bad knees, all three.",
      "You are asked to sit down, and people who are asked to sit down should be careful.",
      "{who} {pushes|push} the bread toward you before {she} {says|say} anything.",
      "[kind] {who} would ask nobody else, {she} {says|say}, and you believe it.",
      "[sour] It costs {whom} something to ask you, of all people.",
      "[morning] {who} {has|have} been up since before the light, waiting for somebody like you.",
      "“{text}” It sounds as if {who} had said it to the wall first, for practice.",
      "“{text}” {who} {stops|stop} there, and {lets|let} you walk into the rest of it."
    ],
    "told.tell": [
      "{who} {knows|know} this much.",
      "{who} {thinks|think} for a moment, and {finds|find} something.",
      "{who} {tells|tell} you, and {looks|look} pleased to be the one who knows.",
      "{who} {counts|count} it off on two fingers, and there is only one of it.",
      "You get an answer, and it even fits the question.",
      "{who} {says|say} it as others say that it is raining.",
      "{who} {scratches|scratch} {her} neck until it comes out.",
      "It is not much, {says}, but it is this.",
      "{who} {has|have} it from somebody who has it from somebody.",
      "{who} {shrugs|shrug}, as if everybody knew that.",
      "{who} {lets|let} you have it for nothing, and that alone is worth remembering.",
      "{who} {looks|look} into the air, where {she} {seems|seem} to have written it down.",
      "[kind] {who} would have told you without being asked.",
      "[sour] So that you will go, {who} {tells|tell} you.",
      "[night] It is late and the walls are thin, and {who} {speaks|speak} low.",
      "[again] There is one thing more, {says}.",
      "“You did not hear it from me,” {says}, as they all do.",
      "{who} {weighs|weigh} it in {her} mind before {she} {hands|hand} it over.",
      "“Between you and me,” {says}, and then it is between more people than that.",
      "This is at first hand, {says}, and the hand is shaking a little.",
      "You are not the first to ask, {says}, but you are the first to get this.",
      "{who} {pays|pay} you back for your patience with a piece of news.",
      "It is worth something, {says}, and {gives|give} it to you anyway.",
      "You hear a thing that one would not guess from looking at it.",
      "{who} {knows|know} it because {she} {has|have} ears, and because walls are thin.",
      "[town] {who} {waits|wait} until two people have gone by, and then {tells|tell} you.",
      "[rain/storm] {who} {pulls|pull} you under the eaves, and {tells|tell} you there.",
      "[kind] {who} {thinks|think} that you should know it before the others do.",
      "[even] {who} {trades|trade} it for nothing but your attention.",
      "[wild] There is nobody out here who could overhear it, and still {who} {whispers|whisper}.",
      "{who} {gives|give} it to you whole, without taking a bite first.",
      "You ask for a crumb, and get this.",
      "{who} {has|have} only been waiting for a pair of ears.",
      "It has been told so often that the corners have worn off. {who} {tells|tell} it once more.",
      "{who} {leaves|leave} out who said it, and how, and why {she} {was|were} under the table.",
      "Half of it is true, {says}, and {does|do} not know which half.",
      "[night] {who} {moves|move} the lamp away before {she} {tells|tell} you."
    ],
    "told.rumour": [
      "{who} {looks|look} left, then right, and {comes|come} closer.",
      "{who} {puts|put} one hand to {her} mouth, as if that made it quieter.",
      "{who} {has|have} been waiting for somebody new to tell it to.",
      "“{text}” {who} {nods|nod} at that, as if somebody else had said it.",
      "“{text}” {who} {would|would} swear to it, {she} {says|say}, but not here.",
      "{who} {says|say} that {she} never {repeats|repeat} such things. Then {she} {repeats|repeat} it.",
      "[town] {who} {drops|drop} {her} voice, and three other people stop talking.",
      "{who} {offers|offer} it to you like a sweet.",
      "“{text}” That is what they say, at any rate, and they say it often.",
      "It is all over the place already, {says}, and {she} {makes|make} sure of that.",
      "{who} {heard|heard} it this morning, and it has grown since.",
      "{who} {asks|ask} whether you have heard. You have not. {she} {brightens|brighten}.",
      "[night] It is the hour for such things, and {who} {knows|know} one.",
      "[sour] {who} would not tell you, but there is nobody else here to tell.",
      "[kind] {who} {thinks|think} that you ought to know what people say.",
      "“{text}” {who} {lets|let} that sink in, and {looks|look} to see how deep.",
      "{who} {leaves|leave} a pause before it, and the pause is the best part.",
      "“{text}” Then {who} {speaks|speak} loudly about turnips."
    ],
    "told.way": [
      "{who} {thinks|think} about how {she} would do it.",
      "{who} {draws|draw} it on the ground with one foot, and {rubs|rub} it out again.",
      "There is a way, {says}, and somebody has even tried it.",
      "“{text}” {who} {says|say} it as if it were easy.",
      "{who} {looks|look} at you, {measures|measure} you, and {tells|tell} you how.",
      "“If I were you,” {says}, and {seems|seem} glad not to be.",
      "{who} {knows|know} how it could be done, and also why {she} {has|have} not done it.",
      "“{text}” Then {who} {adds|add} that you did not hear it from {hm}.",
      "{who} {has|have} thought about it at night, and that is what came of it.",
      "It is an old trick, {says}, and the old ones know it best.",
      "{who} {builds|build} it for you out of a cup, a crust and two spoons.",
      "{who} {tells|tell} you what {she} would do, if {she} were younger and had less to lose.",
      "“{text}” It sounds simple, as things do when others have to do them.",
      "{who} {takes|take} you by the sleeve, and {puts|put} it to you in one sentence.",
      "There are clever ways and there are ways that work, {says}. This is one or the other.",
      "{who} {remembers|remember} how somebody else got by, and he came back, too.",
      "“{text}” {who} {looks|look} round at once to see who heard it.",
      "It has a weak side, {says}, and {winks|wink} with the wrong eye.",
      "{who} {gives|give} you an idea, and it is a used one, but it is still good.",
      "[kind] It has been thought out for you, down to the shoes.",
      "[sour] {who} {tells|tell} you, and would not be sorry if it went wrong.",
      "[night] In the dark a thing like that sounds quite easy."
    ],
    "told.obstacle": [
      "There is only one thing in the way, {says}.",
      "{who} {comes|come} to the part that {she} would rather leave out.",
      "{who} {mentions|mention} it at the very end, and very quickly.",
      "It would be easy, but for one thing.",
      "{who} {looks|look} at the ceiling, if there were one, and {says|say} what stands in the way.",
      "There is a reason why nobody has done it yet, and here it is.",
      "{who} {calls|call} it a detail.",
      "You ask what the trouble is. {who} {has|have} hoped that you would not.",
      "Before you go, there is something you should know.",
      "{who} {holds|hold} up one finger: there is a “but”.",
      "Nobody had told you about this, and so {who} {does|do} it.",
      "“You should know,” {says}, and you would rather not.",
      "It is all quite simple up to one point.",
      "And now the catch. {who} {explains|explain} it to you with great care.",
      "{who} {has|have} thought it through to the place where one gets stuck. This is the place.",
      "{who} {counts|count} what stands in the way, and gets to one. It is a large one.",
      "What nobody mentions is this.",
      "“And that is all?” you ask. {who} {coughs|cough}.",
      "{who} {gets|get} slower and slower, and at the end of the sentence it stands there.",
      "There was a smaller word for it, and {who} {has|have} looked for it.",
      "It would have been done long ago, if it were not for this.",
      "You see it coming by the way {who} {looks|look} at {her} feet.",
      "{who} {says|say} it with a smile that is not joined to anything.",
      "This part of it was not in the first telling.",
      "Somebody has tried before you, {says}, and this is what he met.",
      "{who} {thinks|think} that you may as well hear it now as find it there."
    ],
    "told.secret": [
      "{who} {says|say} it very quietly, and only once.",
      "{who} {tells|tell} you, and {looks|look} smaller and lighter afterwards.",
      "It has been in there for a long time, and it comes out sideways.",
      "Nobody has ever heard this. You are the first.",
      "{who} {looks|look} at the ground, and {tells|tell} the ground.",
      "You will not repeat it. {who} {does|do} not even ask you to promise.",
      "{who} {begins|begin} with “somebody I know”, and by the end it is {self}.",
      "It takes {hm} three tries and a long silence.",
      "{who} {holds|hold} on to your sleeve while {she} {says|say} it.",
      "You find it out, and it is not a small one.",
      "To the wall {who} {says|say} it, and you happen to stand beside the wall.",
      "Now you know it too, and it weighs more than you would think."
    ],
    "told.bond": [
      "There is one thing that {who} would never sell: {bond}.",
      "Everything else can be talked about. Not this: {bond}.",
      "{who} {has|have} one soft place, and you have found it: {bond}.",
      "Ask {whom} what {she} {lives|live} for, and it is this: {bond}.",
      "What holds {hm} here: {bond}.",
      "{who} {tells|tell} you about it with {her} hands in {her} pockets: {bond}.",
      "For {bond}, {who} would walk through a wall.",
      "You ask what {she} {loves|love}, and {who} {needs|need} no time to think: {bond}.",
      "You say one word, and {whose} face softens. It is about {bond}.",
      "{who} {has|have} never told anybody, but it is no secret: {bond}.",
      "Take away everything else, and one thing would still be there for {hm}: {bond}.",
      "{who} {smiles|smile}, and for a moment {she} {is|are} not here, but with {bond}."
    ],
    "told.fear": [
      "{who} {tells|tell} you what {she} {is|are} afraid of, and {looks|look} round while {she} {tells|tell} it.",
      "Everybody is afraid of something. With {whom} it is this.",
      "{who} {laughs|laugh} about it, and {is|are} not laughing.",
      "It is a foolish thing to be afraid of, {says}, and {turns|turn} pale at the word.",
      "You notice it before {who} {says|say} it.",
      "It began long ago, and nobody has talked {hm} out of it.",
      "{who} {would|would} rather not say it aloud, and so {she} {says|say} it fast.",
      "There are things {who} {does|do} not go near.",
      "{who} {makes|make} a small joke first, and the joke does not hold.",
      "You hear it, and you do not laugh, and that is noticed.",
      "{who} {tells|tell} it as if it were somebody else's.",
      "It has a name, a sound and an hour of the day. {who} {tells|tell} you all three."
    ],
    "told.direction": [
      "{who} {points|point} with {her} chin.",
      "{who} {closes|close} {her} eyes and {walks|walk} it in {her} head, with one finger in the air.",
      "{who} {turns|turn} you round by the shoulders until you face the right way.",
      "“{text}” {who} {would|would} not go {self}, {she} {adds|add}, but {she} {has|have} been told.",
      "It is not far, {says}. It never is, when others have to walk it.",
      "{who} {draws|draw} it in the dust, and the dust is a little out of date.",
      "{who} {gives|give} you the way as others give you a recipe.",
      "“{text}” You say it back, and {who} {corrects|correct} you only once.",
      "{who} {looks|look} at the sun first, and then in the opposite direction.",
      "“{text}” You cannot miss it, {says}. People say that of everything one can miss.",
      "{who} {asks|ask} whether you see that tree. You see eleven trees. It is that one.",
      "“{text}” After that it is only walking, {says}."
    ],
    "told.price": [
      "{who} {names|name} the price and {looks|look} at you to see how it lands.",
      "{who} {adds|add} something up under {her} breath, and most of it is you.",
      "{coins}, {says}, and not one less, and then {she} {waits|wait}.",
      "{coins}. {who} {says|say} it as if it hurt {hm} more than you.",
      "It would cost {coins}, and {who} {is|are} sorry to hear it, too.",
      "{who} {looks|look} at your coat before {she} {names|name} the price.",
      "{who} {holds|hold} up some fingers, {thinks|think} again, and {holds|hold} up more.",
      "“{text}” That is the price.",
      "{who} {says|say} it quickly, like somebody pulling off a plaster.",
      "You hear a number, and your purse draws itself together.",
      "{who} {writes|write} it down for you, since {she} {does|do} not like to say it aloud.",
      "“For you,” {says}, and then comes the same number as for everybody."
    ],
    "told.thanks": [
      "{who} {takes|take} your hand and {forgets|forget} to give it back.",
      "{who} {has|have} to look away first, and then {thanks|thank} you.",
      "{who} {opens|open} {her} mouth twice before anything comes out.",
      "You say that it was nothing. {who} {knows|know} what it was.",
      "{who} {thanks|thank} you as others pay a debt: slowly, and in full.",
      "“{text}” It is not often that you hear {whom} say such a thing.",
      "{who} {laughs|laugh}, {wipes|wipe} {her} eyes, and {blames|blame} the smoke. There is no smoke.",
      "{who} {looks|look} at it, {looks|look} at you, and {sits|sit} down.",
      "“{text}” Then {who} {pretends|pretend} to be busy.",
      "{who} {hits|hit} you on the shoulder. It is meant kindly, and you will feel it tomorrow.",
      "[sour] It costs {whom} something to say it, and {she} {says|say} it.",
      "[loves] {who} {says|say} nothing for a while, and holds on."
    ],
    "told.news": [
      "{who} {has|have} news, and {has|have} been holding it in like a sneeze.",
      "{who} {tells|tell} you what has happened while you were away.",
      "There is something new, {says}, and it is not good for everybody.",
      "{who} {begins|begin} with the dead, and {goes|go} on to the prices.",
      "“{text}” {who} {has|have} it from the road, and the road is seldom wrong.",
      "{who} {asks|ask} where you have been, and {does|do} not wait for the answer.",
      "It came in this morning, with the milk.",
      "[town] “{text}” You see it move from face to face.",
      "You have not heard? {who} {sits|sit} down for it.",
      "{who} {puts|put} down what {she} {is|are} holding. It is that sort of news.",
      "“{text}” It takes the whole of {whose} face to tell you that.",
      "{who} {had|had} only been waiting for somebody who did not know yet."
    ],
    "told.tie": [
      "{who} {tells|tell} you about {about}, {tie}.",
      "The name of {about} comes up. That is {tie}, {says}.",
      "{about} is {tie}, and that is not all there is to it.",
      "{who} {knows|know} {about} well: {tie}.",
      "“{about}?” {says}. That is {tie}, it turns out.",
      "There is a story between {who} and {about}, {tie}.",
      "You say the name of {about}, and {who} {looks|look} up. It is {tie}.",
      "You did not know it: {about} is {tie}.",
      "{who} {smiles|smile}, or nearly. {about}: {tie}.",
      "You have named somebody who counts for {whom}: {about}, {tie}.",
      "{who} {has|have} known {about} for longer than {she} {would|would} like. It is {tie}.",
      "{up:about}, {says}. {up:tie}. And with that {she} {has|have} said a good deal."
    ],
    "told.flaw": [
      "{who} {tells|tell} you something that everybody here knows.",
      "There is one thing about {about} that people say when {about} is not in the room.",
      "Nobody is perfect, {says}, and {has|have} an example ready.",
      "You will find this out anyway, {says}.",
      "{who} {says|say} it with a smile, and it is still true.",
      "It is no secret.",
      "You learn it by accident, in the middle of something else.",
      "As one warns somebody of a low beam, so {who} {tells|tell} you.",
      "People do not say it aloud, and so {who} {says|say} it softly.",
      "{who} {would|would} not say it, if {she} did not like {about}. That is what {she} {says|say}.",
      "It is worth knowing before you shake hands, {says}.",
      "One should know it, and one should not mention it."
    ],
    "told.self": [
      "{who} {looks|look} surprised to be asked.",
      "{who} {talks|talk} about {self} as if about a neighbour.",
      "There is not much to tell, {says}, and then there is.",
      "{who} {begins|begin} at the beginning, and {skips|skip} the middle.",
      "You listen, and {who} {gets|get} a little taller while {she} {talks|talk}.",
      "{who} {tells|tell} it to you as {she} {has|have} told it to others: with two jokes in it.",
      "Nobody asks {whom} that as a rule, and {she} {has|have} to look for the answer.",
      "{who} {says|say} it with {her} back to you.",
      "{who} {tells|tell} you more than {she} had meant to, and {seems|seem} lighter for it.",
      "It takes three sentences. {who} {has|have} never needed more.",
      "{who} {begins|begin} with what {she} {is|are} not, and that is quite a list.",
      "You get an answer, and behind the answer another one that nobody has asked for."
    ],
    "told.place": [
      "{who} {describes|describe} it with both hands.",
      "{who} {has|have} been there, once, and once was enough.",
      "You ask what it is like there.",
      "{who} {shuts|shut} {her} eyes to see it better.",
      "{who} {knows|know} somebody who has seen it, and is still talking about it.",
      "It takes {hm} a while to put it into words, and here they are.",
      "{who} {tells|tell} you what to look out for.",
      "You see it in front of you while {who} {talks|talk}.",
      "{who} {has|have} an opinion of {about}, and it comes in two sentences.",
      "{about}? {who} {has|have} passed it often enough.",
      "You get a picture of {about}, and it is not painted in bright colours.",
      "{who} {was|were} there as a child, and has not grown fond of it.",
      "{who} {has|have} a picture of {about} in {her} head, and {takes|take} it down for you.",
      "You learn what to expect of {about}.",
      "{who} {would|would} not live there, {she} {says|say}, and {tells|tell} you why.",
      "“{about},” {says}, and {weighs|weigh} the name for a moment.",
      "{who} {has|have} family near {about}, and so {she} {knows|know} more than {she} would like.",
      "People have told {whom} about {about}, and people talk, and here it is.",
      "{who} {begins|begin} with the worst of {about}, and there it ends as well.",
      "{about} is easier to find than to like, {says}."
    ],
    "told.power": [
      "{who} {lowers|lower} {her} voice at the name.",
      "{who} {looks|look} at the way in before {she} {answers|answer}.",
      "One does not say that name for fun, {says}.",
      "{who} {knows|know} what one is allowed to know, and one thing more.",
      "{who} {tells|tell} you how it is with {about}.",
      "You say the name, and {who} {stops|stop} chewing.",
      "{who} {has|have} an opinion about {about}, and {gives|give} you only the facts.",
      "They have ears everywhere, {says}, and {speaks|speak} into your collar.",
      "{who} {looks|look} over both shoulders, one after the other.",
      "“{about},” {says}, and {wipes|wipe} {her} mouth afterwards.",
      "Everybody here knows it, and nobody has said it, and now {who} {says|say} it.",
      "You have heard the name before. This is what stands behind it."
    ],
    "told.pointer": [
      "[aperson] {who} {does|do} not know. {about} might, {she} {says|say}.",
      "[aperson] “Ask {about},” {says}. “I only work here.”",
      "[aperson] {who} {shakes|shake} {her} head, and then {remembers|remember} {about}.",
      "[aperson] If anybody knows, it is {about}, {says}.",
      "[aperson] {who} {has|have} no idea, and {gives|give} you a name instead: {about}.",
      "[aperson] You have come to the wrong one, {says}. The right one is {about}.",
      "[aperson] {who} {sends|send} you on to {about}, and {seems|seem} glad of it.",
      "[aperson] That is a question for {about}, and {who} {is|are} happy that it is not one for {hm}.",
      "[aperson] {who} {points|point} away from {self}, toward {about}.",
      "[aperson] {about} would know. {who} {says|say} it as if {about} knew rather too much.",
      "[aperson] {who} {thinks|think} of one person who would know, and it is {about}.",
      "[aperson] “Me?” {says}. “No. {about}.”",
      "[aperson] {about} is the one for that. {who} {is|are} only the one who stands here.",
      "[aperson] {who} {scratches|scratch} {her} chin, and what comes out is a name: {about}.",
      "[aperson] You are told to go to {about}, who has a head for such things.",
      "[aperson] {who} {has|have} once heard {about} talk about it, for a whole evening.",
      "[aperson] There is {about}, {says}, and {about} never forgets a thing.",
      "[aperson] “You could try {about}. Bring something to eat.” That is all {who} {knows|know}.",
      "[aperson] {who} {knows|know} who knows. It is {about}.",
      "[aperson] {who} {opens|open} both hands, empty, and {says|say}: {about}.",
      "[aperson] Not {who}. Not the neighbours either. {about}, perhaps.",
      "[aperson] If {about} does not know, nobody does, {says}, and {goes|go} back to work.",
      "[aperson] {who} {asks|ask} why you do not simply ask {about}.",
      "[aperson] {who} {looks|look} round for {about}, who is somewhere else.",
      "[aperson] People go to {about} with that sort of question, {says}.",
      "[aperson sour] {about}, {says}, mostly to be rid of you.",
      "[aperson kind] {who} {is|are} sorry not to know, and {gives|give} you the next best thing: {about}.",
      "[aperson night] Ask {about}, {says}, but not at this hour.",
      "[aperson again] It is still {about} you want, {says}.",
      "[aperson] {topic}? {who} {has|have} to pass. {about} would not have to.",
      "[aperson] {who} {has|have} never had to do with {topic}. {about} has.",
      "[aperson] About {topic} one asks {about}, {says}.",
      "[aperson town] {who} {calls|call} across the street for {about}, and gets a dog.",
      "[!aperson] {who} {does|do} not know. At {about} they might, {she} {says|say}.",
      "[!aperson] You would have to go to {about} for that, {says}.",
      "[!aperson] It is not from here. It has to do with {about}, {says}.",
      "[!aperson] {who} {knows|know} only that it leads to {about}.",
      "[!aperson] If one wants to know that, one asks at {about}.",
      "[!aperson] {about}, {says}, and {shrugs|shrug}. More {she} {does|do} not know.",
      "[!aperson] Whoever asks about {topic} ends up at {about} sooner or later.",
      "[!aperson] {who} {has|have} heard the name of {about} in the same breath, and that is all.",
      "[!aperson] The answer is not here. It is at {about}, if it is anywhere.",
      "[!aperson] People who know such things live at {about}, {says}, or used to.",
      "[!aperson] “{about},” {says}, and it sounds like a place where one gets wet feet.",
      "[!aperson sour] {about}, {says}, is a good way off, and {who} {seems|seem} to like that about it."
    ],
    "told.name": [
      "[!same] You may know {about} as {as}, {says}.",
      "[!same] {who} {tells|tell} you that {about} has another name: {as}.",
      "[!same] There are places where {about} is called {as}.",
      "[!same] {as}: that is the name {about} does not use here.",
      "[!same] {about} and {as} are one and the same, {says}. Two names, one hat.",
      "[!same] {who} {says|say} two names, and one person turns round for both.",
      "{who} {knows|know} what that is, and whose. {up:as}, {she} {says|say}.",
      "There is a name that goes with it, {says}, and the name is {as}.",
      "{who} {looks|look} at it for a long time. Then {she} {says|say} one name: {as}.",
      "“{as},” {says}, and nothing else, and {gives|give} it back to you quickly.",
      "It has to do with {as}. {who} {says|say} it as one puts down something hot.",
      "{who} {has|have} seen it before, in the hands of {as}.",
      "You hear a name for the first time, and it will not be the last: {as}."
    ],
    "told.story": [
      "{who} {tells|tell} a story, and {tells|tell} it well.",
      "It is a story, {says}, and you may do with it what you like.",
      "{who} {sits|sit} down for it, and that means it is a long one. It is not.",
      "You get a story instead of an answer, and the answer may be in it.",
      "{who} {knows|know} it from {her} grandmother, who was there, or said so.",
      "“{text}” {who} {looks|look} into the fire, or to where a fire would be.",
      "{who} {begins|begin} as all such stories begin: with somebody who should have known better.",
      "“{text}” That is how they tell it here.",
      "{who} {tells|tell} it with both hands, and one of the hands is the dragon.",
      "You lose the thread once, and {who} {picks|pick} it up for you.",
      "It has been told here so often that the dog leaves before the end.",
      "Nobody asks whether it is true. It is told too well for that."
    ],
    "told.mine": [
      "“That is mine,” {says}, and {puts|put} a hand on it.",
      "It belongs to {whom}, and {she} {can|can} tell you where every scratch on it comes from.",
      "{who} {says|say} that it is {hers}, and {does|do} not say it twice.",
      "“Mine,” {says}. It is a short word, and well used.",
      "{who} {looks|look} at your hand until it is further away from what is {hers}.",
      "You ask whose it is. {who} {coughs|cough}.",
      "{who} {knows|know} it by a scratch, and {puts|put} a thumb on the scratch.",
      "“I have been looking for that,” {says}, and {looks|look} at you while {she} {says|say} it.",
      "It has {whose} name on it, if one knows where to look. {she} {knows|know}.",
      "Whose is it? {who} {holds|hold} out a hand, and that is the answer.",
      "There are not two of those. {who} had one of them.",
      "{who} {turns|turn} red, and then {says|say} that it is {hers}."
    ],
    "told.overheard": [
      "You hear it through the wall, word for word.",
      "{who} {does|do} not know that you are listening.",
      "You stand still, and {who} {goes|go} on talking.",
      "It is not meant for you, and you hear every word of it.",
      "{who} {says|say} it to somebody else, in the belief that you are out of reach.",
      "“{text}” Then somebody shuts something, and that is the end of it.",
      "You bend down to tie your shoe, and it takes as long as they talk.",
      "Two voices, and one of them is {whose}.",
      "“{text}” You have stopped breathing some time ago.",
      "By pure accident you hear it, from as near as you can get.",
      "You count the cracks in the wall, and hear every word.",
      "Nobody lowers {o:their|their} voice for a coat on a hook. You are the coat."
    ],
    "told.leaves": [
      "{who} {breaks|break} off in the middle of a word, and {goes|go}.",
      "{who} {remembers|remember} something {she} {has|have} to do, somewhere else.",
      "That was all, {says}, and {is|are} already walking.",
      "{who} {puts|put} on {her} hat, and the talk is over.",
      "{who} {says|say} good day in the way that means goodbye.",
      "You are still nodding when {who} {is|are} gone.",
      "{who} {goes|go}, and {looks|look} back once, and not at you.",
      "“Well,” {says}, and {slaps|slap} both knees, and {is|are} up.",
      "{who} {has|have} said {her} last word, and {takes|take} it along.",
      "Somebody calls, or nobody does. {who} {goes|go} in any case.",
      "{who} {looks|look} at the sky, {finds|find} it late, and {goes|go}.",
      "You ask one more thing, and you ask it of {whose} back."
    ],
    "told.nothing": [
      "{who} {knows|know} nothing about that, and {says|say} so.",
      "{who} {thinks|think} hard, and it leads nowhere.",
      "“No idea,” {says}, and it sounds honest.",
      "{who} {would|would} like to help, and {has|have} nothing to help with.",
      "You ask, and {who} {looks|look} at you with an empty, friendly face.",
      "{who} {has|have} never heard of it. {she} {asks|ask} you to tell {hm} if you find out.",
      "{who} {shakes|shake} {her} head slowly, right to the end.",
      "That is more than {who} {knows|know}.",
      "{who} {asks|ask} the one beside {hm}. There is nobody beside {hm}.",
      "[sour] {who} {says|say} nothing, and you can choose the reason.",
      "[kind] {who} {is|are} sorry. {she} {has|have} nothing for you but the bread.",
      "[again] You have asked that already, and {who} {has|have} already not known it.",
      "[night] {who} {has|have} forgotten everything after supper, as {she} {does|do} every day.",
      "{topic}? {who} {turns|turn} the word over, and there is nothing on the back.",
      "{who} {asks|ask} you to describe it, and is no wiser afterwards.",
      "You could ask {whom} until evening. There is nothing in there about that.",
      "{who} {knows|know} many things. This is not one of them.",
      "There {is|are} {who}, and there is your question, and nothing happens between them.",
      "{who} {thinks|think} about it so visibly that you wait a while. No.",
      "{who} {knew|knew} it once, perhaps, and has put something else in its place.",
      "Nobody ever tells {whom} anything, {says}, and {tells|tell} you that.",
      "{who} {lifts|lift} {her} shoulders up to {her} ears, and {lets|let} them fall.",
      "“That is before my time,” {says}, or it may be after it.",
      "{who} {would|would} only be guessing, and {does|do} not like to guess.",
      "You see the question go in at one side of {whom} and come out at the other.",
      "{who} {says|say} “ah”, and it is not the good kind of “ah”.",
      "Not a word comes, and it is not for lack of trying.",
      "{who} {has|have} an answer, but it belongs to another question.",
      "[town] {who} {asks|ask} two people who are passing by. Now there are three who do not know.",
      "[wild] Out here one does not hear much, {says}, and that is why one is out here.",
      "[tired] {who} {tells|tell} you that you look tired. It is true, and it is no answer."
    ],
    "frame.sure": [
      "{who} {swears|swear} to it, on {her} mother.",
      "{who} {puts|put} {her} hand on {her} heart, and on the correct side.",
      "{who} {is|are} quite certain of it.",
      "There is no doubt about it, {says}, and {has|have} none.",
      "{who} would bet {her} boots on it.",
      "{who} {looks|look} you in the eye the whole time.",
      "“As true as I stand here,” {says}, and {stands|stand} there.",
      "{who} would sign it, if {she} had anything to write with.",
      "{who} {says|say} it a second time, word for word.",
      "{who} {knocks|knock} on wood, but only out of habit.",
      "If it is not true, {says}, may {her} soup go cold for ever."
    ],
    "refuse.mood": [
      "{who} {shakes|shake} {her} head.",
      "{who} {looks|look} at you as if you were a debt.",
      "{who} {turns|turn} {her} back, and it is a very clear back.",
      "{who} {goes|go} on with {her} work, and the work gets louder.",
      "{who} {lets|let} you wait for the answer, and then it is this one.",
      "“{text}” After that there is only the sound of {whom} not talking to you.",
      "{who} {pulls|pull} {her} hat down over {her} eyes.",
      "You wait. {who} {waits|wait}, too, and {she} {is|are} better at it.",
      "“{text}” And the matter is closed.",
      "[hates] {who} {tells|tell} you where you may go, and it is not on any map.",
      "[sour] For somebody else perhaps, {says}. Not for you.",
      "[kind] {who} {likes|like} you, and it is still no.",
      "[night] {who} {points|point} at the dark, as if that were an answer.",
      "[again] {who} {says|say} it more slowly this time, so that you can write it down.",
      "{who} {has|have} said what {she} {has|have} to say, and it was not much.",
      "{who} {finds|find} something on {her} sleeve that needs all of {her} attention.",
      "“{text}” {who} {folds|fold} up the talk and {puts|put} it away.",
      "You get an answer, and it is a door.",
      "{who} {breathes|breathe} out through {her} nose, for quite a long time.",
      "{who} {smiles|smile} in a way that has no question mark left in it.",
      "“{text}” It is friendly enough, and it is the end.",
      "{who} {has|have} talked enough for one day, and most of it was to you.",
      "That was one question more than {who} had room for.",
      "It is late, or early, or a bad day. {who} {gives|give} you all three reasons.",
      "“{text}” {who} {picks|pick} up {her} tools again, one by one.",
      "{who} {would|would} like to go on with {her} life now.",
      "[town] {who} {nods|nod} to somebody behind you, and there is nobody behind you.",
      "[even] {who} {has|have} nothing against you. {she} {has|have} only run out of it for today.",
      "[even] It is not about you, {says}. It is about you today.",
      "[kind] {who} {pats|pat} your arm. Tomorrow, perhaps, but not now.",
      "[kind] “{text}” Then {who} {asks|ask} after your health, to make up for it.",
      "[sour] {who} {starts|start} to hum, and it is not a tune for two.",
      "[sour] “{text}” The word stands there like a gate.",
      "[sour] There is a long look, and at the end of it you have understood {whom}.",
      "[wild] {who} {turns|turn} away and {talks|talk} to the hills instead. They ask less."
    ],
    "refuse.price": [
      "{who} {looks|look} at what you offer, and then at what you do not.",
      "{who} {closes|close} your hand over the money, and {gives|give} you back your hand.",
      "It is not enough, and {who} {does|do} not say what would be.",
      "{who} {has|have} a price, and you are standing some way below it.",
      "{who} {laughs|laugh}, not unkindly, and {goes|go} on with {her} day.",
      "For that, {says}, {she} would not even get up.",
      "[poor] {who} {hears|hear} how your purse sounds, and {shakes|shake} {her} head.",
      "{who} {counts|count} what is there, and {stops|stop} much too soon."
    ],
    "refuse.fear": [
      "{who} {looks|look} at the way out before {she} {answers|answer}.",
      "{who} {turns|turn} pale at the question, and that is most of the answer.",
      "{who} {would|would} rather talk about anything else, and {does|do}.",
      "There are things {who} {does|do} not touch, and this is all of them.",
      "{whose} hands begin to shake, and {she} {puts|put} them away.",
      "“{text}” {who} {has|have} already taken a step back.",
      "{who} {looks|look} over your shoulder the whole time, and nobody is there.",
      "Not for all the money in the land, {says}, and not after dark."
    ],
    "refuse.secret": [
      "{who} {closes|close} {her} mouth, and it stays closed.",
      "{who} {says|say} that there is nothing to tell, and {says|say} it for some time.",
      "{who} {looks|look} at you as a locked box looks at a thief.",
      "You have touched something. {who} {puts|put} a cloth over it.",
      "{who} {talks|talk} about the weather. It is what {she} {does|do} instead.",
      "There is an answer, and {who} {is|are} sitting on it.",
      "“{text}” {who} {says|say} it a little too fast.",
      "{who} {asks|ask} who told you to ask that."
    ],
    "refuse.closed": [
      "It is shut, and nobody comes to change that.",
      "You knock. After a while you are only somebody standing at a door.",
      "Nobody here opens at this hour, or not to you.",
      "There is light under it, and then there is no light.",
      "They have closed. You can hear them being closed, all of them.",
      "Somebody turns the sign round while you are reading it.",
      "A shutter goes up, an eye looks out, the shutter comes down.",
      "It will be open tomorrow, for others."
    ],
    "refuse.busy": [
      "{who} {has|have} both hands full, and {her} mouth as well.",
      "{who} {says|say} later, and {means|mean} much later.",
      "{who} {is|are} counting something, and you have just made {hm} begin again.",
      "{who} {holds|hold} up one finger, and {forgets|forget} about it.",
      "Not now, {says}, and {runs|run} past you with something hot.",
      "{who} {has|have} no time. {she} {tells|tell} you about it at length.",
      "You could have picked a better moment, and {who} {says|say} which."
    ],
    "refuse.law": [
      "{who} {says|say} that it is not allowed, and {seems|seem} sorry about it.",
      "There is a rule against that. {who} {knows|know} it by its number.",
      "{who} {would|would}, but there are others watching.",
      "“{text}” That is the law, and {who} {is|are} only the mouth of it.",
      "It would cost {whom} {her} place, and {she} {likes|like} {her} place.",
      "Somebody was hanged for that, {says}, and not even for all of it.",
      "{who} {points|point} at a line on the wall. It says no, and it says it to everyone."
    ],
    "say.said": [
      "You say it, and {who} {nods|nod} slowly.",
      "You say: “{words}” {who} {thinks|think} about that.",
      "“{words}” It hangs in the air for a moment, and then the air has it.",
      "{who} {hears|hear} it, and {files|file} it away with the other things people say.",
      "You talk about this and that with {whom}, mostly that.",
      "{who} {says|say} “hm”, and it is a well-made “hm”.",
      "You say it. {who} {says|say} that it looks like rain.",
      "You exchange a few words with {whom}, and both of you get the same number back.",
      "[kind] {who} {smiles|smile} at that, and {says|say} something of the same size.",
      "[sour] {who} {lets|let} it lie where it fell.",
      "[nobody] “{words}” Nobody answers.",
      "[nobody] You say it aloud, and it is good to hear a voice, even that one.",
      "[night] You talk a little, as people do in the dark, to know where the other one is.",
      "[beast furry] {who} {turns|turn} an ear toward you, and then {turns|turn} it back.",
      "[again] You go on talking, and {who} {goes|go} on listening, or on standing there."
    ],
    "say.joke": [
      "You tell {whom} a joke, and {she} {thinks|think} about it.",
      "{who} {smiles|smile} with one corner of {her} mouth, and {saves|save} the other.",
      "“{words}” {who} {laughs|laugh}, a moment later than you.",
      "You make {hm} laugh, and it seems to be some time since that was last done.",
      "{who} {has|have} heard it before, and {laughs|laugh} at the place where one laughs.",
      "You tell the one about the goose. {who} {knows|know} the goose.",
      "[sour] Nothing moves in {whose} face, but something moves behind it.",
      "[kind] {who} {tells|tell} you one back, and it is worse, and you both laugh more.",
      "[nobody] You tell yourself a joke, and leave out the end, since you know it.",
      "[beast furry] {who} {has|have} no sense of humour, and very good teeth."
    ],
    "say.calm": [
      "You talk to {whom} in a low voice, about nothing much.",
      "You say that it will be all right, and {who} {wants|want} to believe you.",
      "“{words}” It is not the words that help. It is that there are some.",
      "You stay beside {whom} until {her} breath goes slower.",
      "{who} {lets|let} go of what {she} {was|were} holding on to.",
      "[beast] You hum, and {who} {forgets|forget} to be dangerous for as long as it lasts.",
      "[night] You say what one says at night: that it is nothing, and that you are there.",
      "[nobody] You tell yourself to be calm, and are at least polite about it."
    ],
    "say.insult": [
      "You tell {whom} what you think of {hm}.",
      "“{words}” It is out, and it does not go back in.",
      "{who} {looks|look} at you for as long as it takes to remember your face.",
      "You say it clearly, so that there can be no mistake about it later.",
      "{who} {has|have} gone a little white around the nose.",
      "You had been meaning to say that, and now it is said, and here you both are.",
      "[kind] {who} had liked you. It is still there, a little, behind the surprise.",
      "[sour] It is nothing that {who} had not expected of you.",
      "[many] You insult all of them at once, which saves time.",
      "[beast] {who} {does|do} not know the word. {who} {knows|know} the tone."
    ],
    "say.thank": [
      "You thank {whom}, and {she} {waves|wave} it away.",
      "“{words}” {who} {goes|go} a little red, and {finds|find} something to pick up.",
      "You say thank you, and mean it, and {who} can tell.",
      "{who} {says|say} that it was nothing, and {looks|look} as if it had been something.",
      "You thank {hm}. It costs nothing, and you see it go in like warm soup.",
      "[sour] {who} {takes|take} your thanks as others take small change.",
      "[kind] You would have done the same, {says}. You think about that.",
      "[nobody] There is nobody here to thank. You do it anyway, in case somebody listens."
    ],
    "lie_told.believed": [
      "You say: “{words}” {who} {believes|believe} every word.",
      "“{words}” {who} {nods|nod}, and that is all it took.",
      "{who} {believes|believe} you, and now you have to remember it.",
      "You tell {whom} a thing that is not so, and from now on it is so, for {hm}.",
      "{who} {repeats|repeat} it to {self}, to be able to tell it later.",
      "It goes down like honey.",
      "“{words}” It even sounds true to you, and you know better.",
      "{who} {thanks|thank} you for being honest with {hm}.",
      "[kind] {who} {trusts|trust} you, and that is the only bad thing about it.",
      "[sour] Even {who} {believes|believe} it. It must be very good.",
      "[again] One more lie, neatly set on top of the last one, and it holds.",
      "{who} {has|have} no reason to doubt it. You are the only one who has."
    ],
    "lie_told.doubted": [
      "You say: “{words}” {who} {looks|look} at you for a long moment.",
      "“{words}” “Is that so,” {says}, and does not make it a question.",
      "{who} {lets|let} you finish, and {says|say} nothing, and {says|say} it well.",
      "{who} {believes|believe} none of it, and {is|are} too polite to say so aloud.",
      "You hear yourself say it, and at the end your voice goes looking for the way out.",
      "{who} {asks|ask} you to say it once more, from the end.",
      "{who} {smiles|smile}, and it is the smile of somebody who keeps accounts.",
      "[kind] {who} {knows|know} that it is not true, and {waits|wait} for you to say so.",
      "[sour] {who} {has|have} expected nothing else from you.",
      "[again] {who} {has|have} one lie of yours already, and {holds|hold} the two side by side.",
      "“{words}” It was a good sentence. It only needed to be true.",
      "{who} {looks|look} at your hands, and your hands are bad liars."
    ],
    "lie_found.them": [
      "{who} did not tell you the truth.",
      "It was not so, and {who} knew it.",
      "Now you see why {who} looked at the floor.",
      "What {who} told you does not fit, and it was never meant to.",
      "{who} lied to you, quite well, and here is the end of it.",
      "You lay the two stories side by side, and the wrong one is {hers}.",
      "So that is how it is. {who} had told you something else.",
      "Something {who} said comes back to you, and this time you hear it properly.",
      "{who} had left out a part, and here is the part.",
      "You have been told a lie by {whom}, and you have carried it all this way.",
      "It is always a small thing that gives it away. This time too.",
      "You go over it again, from the start, and from the start {who} {was|were} lying."
    ],
    "lie_found.you": [
      "{who} {has|have} found out that you lied.",
      "Your lie has got home before you, and is sitting there with {whom}.",
      "{who} {knows|know}. You can tell by how quietly {she} {says|say} good day.",
      "It took {whom} a while, and one question to the right person.",
      "What you said and what is so have met, and {who} {was|were} there.",
      "{who} {says|say} your own words back to you, one after the other.",
      "Somebody has told {whom} how it really was.",
      "[kind] {who} {is|are} not even angry. That is the worst of it.",
      "[sour] {who} always knew it, and now {she} {knows|know} it with proof.",
      "It was a good lie, and it lasted until today."
    ],
    "promise.made": [
      "You give {whom} your word, and have {days} to keep it.",
      "{who} {has|have} your word now, and that is that.",
      "You promise. {who} {looks|look} at you as one looks at a rope before climbing.",
      "Your word goes over to {whom}, and {she} {holds|hold} it with both hands.",
      "You say that you will do it, and it becomes a little heavier to breathe.",
      "{days}, {says}. You say that it will be done.",
      "You shake hands on it, and {who} {holds|hold} yours a moment longer than needed.",
      "It is a promise now, and promises have good ears.",
      "{who} {counts|count} {days} on {her} fingers, and {shows|show} you the last finger.",
      "You put your word down in front of {whom}, and leave it there.",
      "[again] You have given your word before, and it is still worth something to {whom}.",
      "[sour] {who} {takes|take} your word as one takes a coin from a stranger, and {bites|bite} it.",
      "[kind] {who} {says|say} that your word is good enough. It will have to be."
    ],
    "promise.kept": [
      "You have done what you said to {whom}.",
      "You said it, and it is done, and those two do not meet every day.",
      "{who} {crosses|cross} it off, slowly, with great care.",
      "{who} {looks|look} at you, and {puts|put} your name on the short list.",
      "You gave your word, and here it is back again, whole.",
      "A promise is a thing with a string on it. This one is off your finger.",
      "{who} {had|had} stopped looking down the road for you, and here you are.",
      "You kept it. It would have been easy not to.",
      "[sour] {who} {has|have} to think of you a little differently now, and it annoys {hm}.",
      "[kind] {who} never doubted it, and {says|say} so, and it is nearly true.",
      "You have kept your word, and it weighs nothing any more."
    ],
    "promise.broken": [
      "You said to {whom} that you would, and you did not.",
      "The day has gone by, and {who} {has|have} waited until the end of it.",
      "{who} {looked|looked} down the road, and nobody was on it.",
      "Your word was worth something here. It has become cheaper today.",
      "You had {days} for it, and they are gone.",
      "{who} {says|say} nothing about it to you. {she} {says|say} it to the others.",
      "There is a promise of yours lying about here, in two pieces.",
      "It was not a big thing, and {who} had counted on it.",
      "[kind] {who} {has|have} already thought of an excuse for you. It is a good one, and it is not true.",
      "[sour] {who} {is|are} not even surprised, and that is almost worse.",
      "You had other things to do, and one of them was not this."
    ],
    "mood.up": [
      "{who} {thinks|think} a little better of you.",
      "Something in {whose} shoulders comes down by a finger's width.",
      "{who} {looks|look} at you a moment longer than before, and it is not a bad look.",
      "[=gift] {who} {holds|hold} it as if it were warm.",
      "[=gift] Nobody has given {whom} anything for some time. You can see that.",
      "[=gift] {who} {turns|turn} away to put it somewhere safe, and {is|are} gone rather long.",
      "[=kept] {who} {has|have} moved you to another shelf in {her} head, a higher one.",
      "[=kept] You did what you said, and {who} {looks|look} at you as at a rare bird.",
      "[=helped] {who} {will|will} not forget that, and {is|are} a little surprised by it.",
      "[=helped] {who} {asks|ask} your name again, in order to keep it this time.",
      "[=friend] A friend of {whose} has spoken well of you.",
      "[=friend] {who} {has|have} heard a good thing about you, and {is|are} looking for it in your face.",
      "[=fear] {who} {breathes|breathe} easier near you now, and {stands|stand} a little nearer.",
      "[=bond] You have touched the one thing {who} {cares|care} for, and you touched it gently.",
      "[=bond] As if you were from {her} own street: that is how {who} {looks|look} at you now.",
      "[=time] Time has worn down the edge of it. {who} {is|are} less angry than {she} {was|were}.",
      "[=time] {who} {has|have} had time to think, and has thought of you kindly.",
      "[loves] {who} would go through fire for you, or at least through rain.",
      "[loves] There is a chair for you now wherever {who} {sits|sit}.",
      "[even] {who} {has|have} stopped minding you.",
      "[sour] {who} still {does|do} not like you, but {has|have} put down the list of reasons.",
      "[kind] {who} {likes|like} you, and no longer {hides|hide} it.",
      "{who} {finds|find} that {she} {has|have} been wrong about you, and {does|do} not say so.",
      "You can see {whom} change {her} mind. It takes about as long as a sip.",
      "[=joke] {who} {is|are} still laughing a little, somewhere around the eyes.",
      "[=joke] Somebody who has made {hm} laugh cannot be all bad.",
      "[=words] It was well said, and {who} {has|have} noticed.",
      "[=words] {who} {listens|listen} to you with both ears now.",
      "[=spared] {who} {is|are} alive, and {has|have} understood whom to thank for it.",
      "[=spared] You held back, and {who} has seen it.",
      "[=saved] You are the first thing {who} {has|have} seen after the dark, and that stays.",
      "[=secret] {who} {knows|know} now that you can keep your mouth shut, or when to open it.",
      "[=show] {who} {has|have} the tune in {her} head, and you with it.",
      "[=fair] You were fair, and {who} had not reckoned with that.",
      "[=odd] {who} {does|do} not know what to make of you, and {has|have} decided to like it.",
      "[=news] What people tell about you has been to {whom}, and it was good.",
      "[=helped] It is done, and {who} {has|have} seen who did it.",
      "[=gift] {who} {asks|ask} what {she} {has|have} done to deserve it. Nothing. That is what is so nice.",
      "[=fear] You were careful with {hm}, where others are not, and {who} {has|have} felt it.",
      "[=side] You took {whose} side, and in front of everybody.",
      "[=side] {who} {has|have} somebody on {her} side now, and {looks|look} twice to be sure.",
      "[=won] You won, and did not shout about it, and {who} {likes|like} that.",
      "[=fame] {who} {has|have} heard the stories, and {is|are} pleased to find you so small.",
      "[=promise] You have given your word, and {who} {decides|decide} to believe in it.",
      "[=share] You share, and {who} had already been looking for a reason to be angry.",
      "[=back] {who} {has|have} calmed down again, as people do when one lets them.",
      "[=saved] {who} would not be here without you, and {knows|know} it, and {says|say} it.",
      "[=show] It was for everybody, and {who} {thinks|think} that it was mostly for {hm}.",
      "[loves] {who} {keeps|keep} the good half of the bread for you, and {says|say} that it was the smaller one.",
      "[loves] If you fell into a well, {who} would jump first, and think of a rope afterwards.",
      "[loves] {who} {speaks|speak} of you when you are not there, and it is all good, and rather long.",
      "[loves] For you {who} would get up in the night, and not even sigh.",
      "[kind] When you say something now, {who} {nods|nod} a little too early.",
      "[kind] {who} {has|have} begun to use your name, and {uses|use} it more often than {she} {needs|need} to.",
      "{who} had one foot turned to go. Now both of them point at you.",
      "{who} {was|were} going to tell a story about you tonight. It has just got a better end.",
      "{who} {lets|let} out a breath that {she} {has|have} been keeping since you came.",
      "The crease between {whose} eyes goes away. There is still a mark where it was.",
      "[=gift] {who} {looks|look} for the catch, on both sides, and {finds|find} none.",
      "[=gift] {who} {asks|ask} whose it was. Yours, you say, up to a moment ago.",
      "[=gift] “Is it my birthday?” {asks}. It is not. It is now.",
      "[=gift] {who} {says|say} that it is too much, and {holds|hold} it a little tighter."
    ],
    "mood.down": [
      "{who} {thinks|think} a little worse of you.",
      "{whose} face shuts, quietly, like a lid.",
      "{who} {moves|move} half a step away, and it is a long half step.",
      "[=theft] {who} {looks|look} at your pockets, and not at your face any more.",
      "[=theft] From now on {who} will count {her} spoons when you have been here.",
      "[=threat] {who} {does|do} as you say, and {remembers|remember} how you said it.",
      "[=threat] {who} {is|are} afraid of you now. It looks like respect only from far off.",
      "[=lie] {who} {takes|take} back something that you did not know you had been given.",
      "[=lie] Whatever you say to {whom} now, {she} will hold it up to the light.",
      "[=hurt] {who} {holds|hold} the place where you hurt {hm}, and {looks|look} at you over it.",
      "[=hurt] That is not a thing one says sorry for, and {who} {does|do} not wait for it.",
      "[=friend] You have hurt somebody {who} {is|are} fond of.",
      "[=friend] {who} {has|have} heard about you from a friend, and it was not good.",
      "[=fear] You have come too close to it, and {who} {has|have} gone somewhere behind {her} eyes.",
      "[=fear] {who} {smiles|smile} still, and it has nothing to do with the rest of {her} face.",
      "[=time] {who} {has|have} waited, and waiting has not made {hm} any fonder of you.",
      "[=time] You have not been here for a long time, and {who} {has|have} got used to it.",
      "[=bond] It was the one thing you should have left alone, and {who} {watches|watch} you know it.",
      "[hates] {who} would cross the road to avoid you, and come back to throw something.",
      "[hates] There is nothing left between you and {whom} but a good look at each other.",
      "[even] {who} {had|had} liked you. {she} {seems|seem} surprised at that now.",
      "[kind] {who} {forgives|forgive} you, and it leaves a mark.",
      "{who} {had|had} a word ready for you, a good one, and {swallows|swallow} it.",
      "[=theft] Something is missing, and {who} {looks|look} at you first.",
      "[=theft] {who} {has|have} counted {her} things, and then {she} {has|have} counted you.",
      "[=words] You should not have put it like that. {who} {puts|put} it aside, for later.",
      "[=words] It was the tone, {who} {thinks|think}, and what was in it.",
      "[=joke] {who} {did|did} not find it funny, and {does|do} not find you funny.",
      "[=joke] There are jokes one does not tell to {whom}. That was one of them.",
      "[=refused] You have said no, and {who} {has|have} heard more in it than no.",
      "[=refused] {who} {says|say} that it does not matter. It matters.",
      "[=stare] You have looked too long, and {who} {has|have} felt it.",
      "[=stare] {who} {does|do} not like to be read like a notice.",
      "[=sneak] {who} {has|have} seen you creeping, and people who creep have reasons.",
      "[=sneak] Somebody has been following {whom} home. {who} {knows|know} who.",
      "[=ruined] Yesterday {who} still had a life here, and you had a hand in it.",
      "[=insult] It has gone in, and it will not come out so soon.",
      "[=broken] Your word was worth something to {whom}. {she} {looks|look} at what is left of it.",
      "[=share] {who} had expected a share, and got a good look at your back.",
      "[=back] {who} {has|have} cooled down again. It was only the warmth of the moment.",
      "[=odd] That was odd, and {who} {does|do} not care for odd.",
      "[=secret] Something that belonged to {whom} is out, and {she} {knows|know} by which door.",
      "[=blamed] {who} {has|have} paid for what you did, and {has|have} worked it out.",
      "[=lost] You have lost something that was not yours, and {who} {has|have} to live without it.",
      "[=side] There were two sides to it, and you were on the other one.",
      "[=side] You have taken a side, and {who} {looks|look} at you across the line.",
      "[=kept] It is in your pack, and {who} {knows|know} it, and that is that.",
      "[=kept] {who} had been counting on it. You have kept it.",
      "[=show] {who} {puts|put} both hands over {her} ears, and {means|mean} you.",
      "[=news] What people tell about you has got to {whom}, and it was not the good part.",
      "[=ruined] {who} {has|have} lost almost everything, and {looks|look} at the one who still has something.",
      "{who} {goes|go} on smiling for a moment, as a wheel goes on turning.",
      "{who} {folds|fold} {her} arms, and you are standing outside them.",
      "[hates] If you were on fire, {who} would first go and fetch a chair.",
      "[hates] {who} would sell {her} best boots to see you walk barefoot.",
      "[hates] {who} {says|say} your name as one spits out a cherry stone.",
      "[hates] {who} {wishes|wish} you a long journey, and {does|do} not mention the way back.",
      "[=theft] {who} {moves|move} all that is loose out of your reach, one piece at a time.",
      "[=theft] {who} will sew up {her} pockets tonight, and think of you at every stitch.",
      "[=theft] {who} {asks|ask} you to turn out your sleeves, and {does|do} not say please.",
      "[=theft] {who} {keeps|keep} one hand on {her} purse now, and {talks|talk} to you with the other.",
      "[=theft] {who} {pats|pat} one pocket, then the other, and then {stops|stop} patting.",
      "[=theft] It was only a small thing. {who} {looks|look} at you as if it had been the roof."
    ],
    "fear.touched": [
      "You have said the one thing that {who} {does|do} not want to hear.",
      "Something goes across {whose} face, quickly, and shuts the gate behind it.",
      "You did not know. Now you know.",
      "It is only a small thing, and {who} {has|have} turned grey.",
      "You see {hm} look for the way out.",
      "There it is: what {who} {is|are} afraid of, in broad daylight.",
      "You have put your hand on the sore place, without wanting to.",
      "{who} {hears|hear} it, and for a moment {she} {is|are} not here at all.",
      "{who} {stops|stop} breathing for about as long as it takes to read this.",
      "It is as if somebody had called {whom} by another name.",
      "It was only a word, or a sound, and {who} {is|are} already looking at the door.",
      "{whose} hands begin to look for something to hold.",
      "There is the thing that {who} never {talks|talk} about. You are standing on it."
    ],
    "fear.answered": [
      "You give {whom} an answer to it, and {her} shoulders come down.",
      "You stay, and nothing happens, and that is what {who} needed to see.",
      "You say plainly what it is, and it gets smaller for being said.",
      "You do the opposite of what {who} {was|were} afraid of, and you do it slowly.",
      "{who} {looks|look} at it again, from behind you, and this time {she} {stays|stay}.",
      "Nobody has ever waited for {hm} to be done with being afraid. You wait.",
      "{who} {laughs|laugh}, a small rusty laugh, and {wipes|wipe} {her} face.",
      "You put yourself between {whom} and what it is, and it turns out to be enough.",
      "It does not go away. But {who} {knows|know} now that you know, and that is something."
    ],
    "follow.comes": [
      "{who} {picks|pick} up {her} bundle and {comes|come} with you.",
      "“I was going that way anyway,” {says}, who was sitting.",
      "{who} {shuts|shut} the door behind {hm}, and {does|do} not look at it again.",
      "There are two of you now, and {who} {walks|walk} on the outside.",
      "{who} {comes|come} along, with {her} own opinions and {her} own spoon.",
      "You nod, {who} {nods|nod}, and that is the whole ceremony.",
      "{who} {asks|ask} how far it is, and {comes|come} before you have answered.",
      "{who} {ties|tie} {her} boots twice, which means that {she} {is|are} serious.",
      "{who} {says|say} that somebody has to look after you.",
      "From here on there are two sets of footprints, and one of them talks.",
      "[beast] {who} {trots|trot} after you, and {looks|look} round to see where you are staying.",
      "[night] {who} {steps|step} out of the dark with {her} things already packed."
    ],
    "follow.leaves": [
      "{who} {goes|go} {her} own way from here.",
      "{who} {stops|stop}, and you go on for a few steps before you notice.",
      "{who} {says|say} that this is as far as it goes, and holds out a hand.",
      "In the morning {her} place by the fire is cold, and swept.",
      "{who} {leaves|leave}, and it is much quieter, and you had not wanted it quieter.",
      "You go left, {who} {goes|go} right, and neither of you makes a speech.",
      "{who} {has|have} had enough, and {says|say} of what.",
      "{who} {gives|give} you the last of the bread, and {goes|go}.",
      "{who} {turns|turn} round once, far off, and {lifts|lift} an arm.",
      "[sour] {who} {leaves|leave} without a word, and {does|do} not look back."
    ],
    "follow.helps": [
      "{who} {is|are} there with a hand before you ask.",
      "{who} {does|do} {her} half of it, and a corner of yours.",
      "“Mind your head,” {says}, just in time.",
      "You reach for it, and {who} {has|have} already picked it up.",
      "{who} {takes|take} the other end, and it is light.",
      "Without a word {who} {steps|step} up on your left, where you are open.",
      "{who} {knows|know} a trick for that, and {shows|show} it to you, twice.",
      "It goes better with four hands, and two of them are {whose}.",
      "{who} {whistles|whistle}, and you look round in good time.",
      "You would have done it alone, too. It would have taken until tomorrow."
    ],
    "follow.wants": [
      "{who} {stops|stop} walking. There is something {she} {wants|want}.",
      "{who} {has|have} been quiet for a while, and now you hear why.",
      "“There is one thing,” {says}, and it is not a small one.",
      "{who} {asks|ask} for something, for the first time since you set out.",
      "You have a companion, and the companion has a wish.",
      "{who} {looks|look} back the way you came, and then {asks|ask}.",
      "{who} {clears|clear} {her} throat as people do who have practised all morning."
    ],
    "follow.home": [
      "{who} {is|are} home, and {stands|stand} there with {her} hand on the door.",
      "This is where {who} {lives|live}, and where {she} {stays|stay}.",
      "{who} {smells|smell} the air here, and {walks|walk} faster than you for the first time.",
      "{who} {says|say} that you must come in, and you both know that you will not.",
      "{who} {knows|know} every stone here, and {greets|greet} some of them.",
      "Your road goes on, and {whose} ends here, at a light.",
      "{who} {puts|put} down {her} bundle, and it looks as if it would never be picked up again."
    ],
    "follow.falls": [
      "{who} {falls|fall}, and {does|do} not get up.",
      "You turn round, and {who} {is|are} on the ground.",
      "{who} {stands|stand} between you and it, and then {is|are} not standing.",
      "You call {her} name, and nothing in {hm} answers.",
      "{who} {says|say} something about {her} boots, and that you should have them.",
      "There was one step between you and {whom}. It was one too many.",
      "{who} {looks|look} surprised, more than anything, and {lies|lie} down."
    ],
    "news.friend": [
      "Word has reached {whom}, and it walked faster than you.",
      "{who} {has|have} heard it from {other}, or from somebody who stood beside {other}.",
      "{who} {knows|know} already. You can stop looking for the right words.",
      "Things get around here, and this one got to {whom}.",
      "{who} {tells|tell} you what you did, in case you had forgotten.",
      "Somebody has been to see {whom}, and has talked about you.",
      "What you did to {other} has come all the way to {whom}, on foot.",
      "{who} {is|are} a friend of {other}, and friends talk.",
      "It has been told to {whom} with a few things added, and none taken away."
    ],
    "news.power": [
      "{up:power} have heard about you.",
      "Somebody has put your name on a list, and it is {power} who keep the list.",
      "{up:power} know what you did, and they know it with the date.",
      "They talk about you now at a long table: {power}.",
      "A week was all it took. {up:power} have been told.",
      "{up:power} never forget, it is said, and now there is something to remember.",
      "You have come to the notice of {power}, and one feels it, like a draught.",
      "[=broken/=delayed] {up:power} have found out whose hand was in it."
    ],
    "visitor.helper": [
      "{who} {has|have} been looking for you, to help.",
      "{who} {comes|come} up to you and {asks|ask} what needs carrying.",
      "You did something once, and {who} {has|have} heard of it, and here {she} {is|are}.",
      "{who} {stands|stand} there with {her} sleeves already rolled up.",
      "There is a person here who wants nothing from you. It is {who}.",
      "{who} {says|say} that somebody like you should not be doing this alone.",
      "{who} {has|have} walked half the day to be of use to you.",
      "You had not asked for help. It has come anyway, and its name is {who}."
    ],
    "visitor.warning": [
      "{who} {has|have} come a long way to warn you.",
      "{who} {is|are} out of breath, and {looks|look} behind {hm} before {she} {speaks|speak}.",
      "You turn round, and there {is|are} {who}, with a finger on {her} lips.",
      "{who} {pulls|pull} you aside, a little roughly, and it is kindly meant.",
      "{who} {should|should} not be here, {she} {says|say}, and nor should you.",
      "There is something you ought to know, and {who} {has|have} run with it.",
      "{who} {does|do} not sit down. {she} {says|say} it standing.",
      "You helped somebody once. That somebody has sent {whom}."
    ],
    "visitor.crook": [
      "{who} {finds|find} you, all smiles.",
      "{who} {calls|call} you “friend”, and you have not met.",
      "{who} {has|have} an offer for you, and {looks|look} round to see who is listening.",
      "Somebody like you, {says}, would know how to value a thing like this.",
      "{who} {has|have} heard what kind of person you are, and {is|are} pleased.",
      "{who} {smells|smell} of soap and hurry, and {sits|sit} down without being asked.",
      "{who} {winks|wink}, and it is a wink that has been in prison.",
      "People talk about you, {says}. The right people."
    ],
    "visitor.hunter": [
      "{who} {has|have} found you.",
      "{who} {stands|stand} there with your description in one hand, and {compares|compare}.",
      "“It took me a while,” {says}, and {looks|look} at your boots.",
      "Somebody has put a price on you, and {who} {has|have} come to earn it.",
      "{who} {says|say} your name, the whole of it, and it is not a question.",
      "You had a feeling between your shoulders all day. Its name is {who}.",
      "{who} {has|have} followed you from place to place, and {is|are} in no mood for a talk.",
      "{who} {is|are} polite about it. {she} {asks|ask} you to come along."
    ],
    "visitor.debt": [
      "{who} {comes|come} about what is owed.",
      "{who} {has|have} a paper, and the paper has your name on it.",
      "You had nearly forgotten. {who} {had|had} not.",
      "{who} {waits|wait} for you to say it first. It is about the debt.",
      "Nobody likes to talk about such things, {says}, and {talks|talk} about it.",
      "{who} {has|have} worked it out to the last small coin, and {is|are} here.",
      "“You remember me,” {says}, and you remember the sum."
    ],
    "visitor.friend": [
      "{who} {comes|come} by, because {she} {likes|like} you.",
      "{who} {was|were} in the neighbourhood, {she} {says|say}. There is no neighbourhood here.",
      "You hear somebody call your name, gladly, and it is {who}.",
      "{who} {has|have} brought something to eat, and {eats|eat} most of it.",
      "{who} {only|only} wanted to see whether you were still alive.",
      "It is {who}, and {she} {has|have} nothing to ask, and that is very restful.",
      "{who} {sits|sit} down beside you as if there had been no road in between."
    ],
    "visitor.beggar": [
      "{who} {holds|hold} out a hand.",
      "{who} {asks|ask} for something to eat, and {looks|look} at your bread, not at you.",
      "You are asked for a small coin, by {who}, who has seen better days, and some worse.",
      "{who} {says|say} that you have a kind face. {she} {says|say} it to everybody.",
      "Out of everybody here, {who} {has|have} chosen you.",
      "{who} {does|do} not beg. {she} only {tells|tell} you how long it has been.",
      "There is a hand under your nose, and at the other end of it is {who}."
    ],
    "visitor.claim": [
      "{who} {wants|want} a share: {coins}. {she} {says|say} that {she} earned it.",
      "Without {hm}, {says}, you would never have done it. {she} {asks|ask} for {coins}.",
      "{who} {has|have} heard that you were paid, and {has|have} come for {coins} of it.",
      "There is always somebody who held the ladder. This time it is {who}, and it is {coins}.",
      "{coins}, {says}, and {holds|hold} {her} hand open, quite calmly.",
      "{who} {counts|count} up what {she} {did|did} for you. It comes to {coins}, and it is mostly true."
    ],
    "visitor.kin": [
      "{who} {has|have} the same eyes as somebody you have harmed.",
      "“You know my family,” {says}. You do. You wish you did not.",
      "{who} {has|have} come about somebody of {hers}, and you know at once about whom.",
      "It is {who}, and it is in the family, what you did.",
      "{who} {says|say} a name, and then {waits|wait} to see what it does to you.",
      "There were people behind the one you hurt. Here is one of them: {who}.",
      "It is about {about} that {who} {has|have} come. {up:about} is {tie}.",
      "“You know {about},” {says}. “That is {tie}, whatever else you may have heard.”",
      "Between {whom} and {about} there is something, and you had not thought of that. {up:about} is {tie}."
    ],
    "visitor.blamed": [
      "Somebody else is paying for what you did {ago}, and it is {who}.",
      "{who} {has|have} been blamed for something, and you know who did it.",
      "They say that {who} did it. You are the only one here who knows better.",
      "{who} {tells|tell} you {her} trouble, and halfway through you see that it is yours.",
      "{who} {swears|swear} that it was not {hm}. You believe {hm} at once.",
      "What you did has found a name to live under, and the name is {whose}.",
      "{who} has not slept. {who} {is|are} accused, and it was you.",
      "They have looked for somebody who could have done it, and {who} was standing nearest.",
      "There is a wrong name in the story of what you did, and it belongs to {whom}.",
      "{who} {asks|ask} you, of all people, whether you know who did it.",
      "People no longer greet {whom}. It ought to be you whom they do not greet."
    ],
    "visitor.child": [
      "A child stands in front of you. It is {who}, and {she} {has|have} a question.",
      "{who} {pulls|pull} at your sleeve, from quite far down.",
      "{who} {has|have} been following you since this morning, at a distance of three trees.",
      "You look down, and there {is|are} {who}, who {looks|look} up.",
      "{who} {is|are} small, dirty and entirely serious.",
      "{who} {holds|hold} something behind {her} back, and {says|say} that it is nothing."
    ],
    "visitor.ruined": [
      "{who} {has|have} lost what {she} had. You had your reasons, and {she} {was|were} not one of them.",
      "You made a choice, and {who} {has|have} paid for it.",
      "{who} {does|do} not shout. {she} only {tells|tell} you how things are now.",
      "You did not know {whom}. {who} {has|have} come so that you do.",
      "It cost you nothing, that evening. It cost {whom} the rest.",
      "{who} {asks|ask} you whether it was worth it, and {seems|seem} to want to know."
    ],
    "visitor.patron": [
      "{who} {comes|come} from people who have been watching you, and like what they see.",
      "{up:power} would like to know you better, {says}.",
      "There is an offer, and {who} {has|have} been sent to make it sound small.",
      "{who} {speaks|speak} for {power}, and {wears|wear} good gloves.",
      "Somebody large has noticed you, and has sent {whom}.",
      "{who} {says|say} “we” quite often, and there is only one of {hm} here."
    ],
    "bond": [
      "You bring {whom} word of what {she} {loves|love} most.",
      "You tell {hm} how it is there, and {who} {asks|ask} for every small thing twice.",
      "{who} {listens|listen} with {her} whole face.",
      "It is the one thing that is not for sale, and you have brought it as a present.",
      "{who} {sits|sit} down, and {asks|ask} you to say it once more, slowly.",
      "{who} {says|say} nothing for a long time. It is a good kind of nothing.",
      "You had thought of telling it better. {who} {does|do} not need it any better."
    ],
    "secret.kept": [
      "You tell {whom} that it stays with you, and {she} {looks|look} at you for a long time.",
      "You say that you have forgotten it already. {who} {breathes|breathe} out.",
      "You know it, and nobody will hear it from you. You say so, once.",
      "{who} {waits|wait} for the price. There is no price.",
      "“What secret?” you say, and {who} {begins|begin} to laugh, very quietly.",
      "You put it back where you found it, and {who} {sees|see} you do it."
    ],
    "secret.used": [
      "You tell {whom} what you know, and what it would cost if others knew it.",
      "You say one word, and it is the right one. {who} {sits|sit} down.",
      "{who} {looks|look} at you as at a door that {she} {was|were} sure was locked.",
      "You do not have to say much. You only have to say where it is buried.",
      "It is not a nice thing to do, and it works.",
      "{who} {asks|ask} how long you have known. Long enough, you say."
    ],
    "allure.admired": [
      "Heads turn as you come in, and they stay turned.",
      "Somebody makes room for you, and somebody else makes room for that somebody.",
      "They look at you here as people look at the first warm day.",
      "Two people fix their hair. One of them has none.",
      "You have not said a word, and they already agree with you.",
      "A child asks who that is, and is told to stand up straight.",
      "Somebody drops a basket, and does not pick it up.",
      "You are given the good seat, and nobody had asked whether you wanted to sit.",
      "Three people want to know where you are from, and all three want to go there."
    ],
    "allure.welcome": [
      "They look you over, and you pass.",
      "Somebody nods to you as if you had been away for a week.",
      "You seem to have the right kind of face for this place.",
      "Nobody gets up, but somebody points out the good bench.",
      "People greet you, and one of them even means you.",
      "You are let in with a look, and it is a friendly one.",
      "You say good day, and four people say it back.",
      "Somebody hands you a cup before you have sat down.",
      "They take you for somebody's cousin, and you leave it at that."
    ],
    "allure.stranger": [
      "They look at you, and then go on with what they were saying, a little lower.",
      "You are new here, and it shows from your hat to your shoes.",
      "Nobody minds you, and nobody makes room.",
      "A dog comes to see who you are, and goes back to say so.",
      "Somebody asks somebody who you are, and gets a shrug.",
      "You are the only one here whom nobody knows, and they all know it.",
      "You come in, and the talk stops, turns round once, and lies down again.",
      "Somebody shuts a window, not in a hurry.",
      "Curtains move, and you do not see a single hand."
    ],
    "allure.affront": [
      "It goes quiet when you come in, and it does not start again.",
      "Something about you is wrong here. You can see them trying to decide what.",
      "A mother calls her children in, one after the other, without taking her eyes off you.",
      "Somebody spits. It is not at you, but it is not far from you either.",
      "You remind them of somebody, and it is nobody they liked.",
      "Backs are turned, politely, one by one.",
      "You smile, and it only makes things worse.",
      "A shutter comes down, then a second one, and then the whole row.",
      "Whatever they had expected today, it was not you, and they let you know."
    ],
    "take": [
      "You take {thing}.",
      "{up:thing} {t:is|are} in your pack now, and the pack knows it.",
      "You pick up {thing}. {it} {t:weighs|weigh} less than you thought, or you are stronger.",
      "You have {thing} now, and the first small worry about {them}.",
      "You blow the dust off {thing} and put {them} away.",
      "{up:thing} {t:comes|come} with you.",
      "You put {thing} where you can feel {them} while you walk.",
      "There is a clean spot on the ground now, in the shape of {thing}.",
      "You bend down, and when you are up again you are the owner of {thing}.",
      "You turn {thing} over once, and keep {them}.",
      "[person] {who} {lets|let} go of {thing}, and it takes a moment longer than it should.",
      "[person] You take {thing} from {whom}, and neither of you says thank you.",
      "[night] You find {thing} mostly by feel, and take {them}.",
      "[wild] Nobody within a day's walk will miss {thing}. You take {them}.",
      "[nothing] You take it, and it fits in the hand.",
      "You take {thing}, and look round, out of habit.",
      "{up:thing}: yours, unless somebody says something. Nobody says anything.",
      "You make room for {thing} between the bread and the socks.",
      "Everything is good for something, and one day {thing} will be, too.",
      "There is something new in your pack: {thing}.",
      "You lift {thing} with two fingers first, and then with the whole hand.",
      "You try how {thing} {t:sits|sit} in the hand. Well enough.",
      "{up:thing} {t:changes|change} from something that is here to something that you have.",
      "[=reward] That is your pay, or a piece of it: {thing}.",
      "[=reward] You have earned {thing}, and you put {them} where it is dry.",
      "[=gift/=thanks] {who} {gives|give} you {thing}, and will not hear of a no.",
      "[=gift/=thanks] {up:thing} {t:is|are} a present. You are not used to that, and say so.",
      "[=job] You take charge of {thing}. If {t:it gets|they get} lost now, you have lost {them}.",
      "[=job] It has been put into your hands: {thing}.",
      "[=picked] You had seen {thing} before anybody else did.",
      "[=given] {who} {holds|hold} out {thing} to you, and {looks|look} somewhere else.",
      "You take {thing} as if you had only come to dust.",
      "{up:thing} {t:finds|find} a place in your pack between the bread and the regrets.",
      "You close your fingers round {thing}. It is a small click in the great clock, and you hear it.",
      "Now {thing} {t:belongs|belong} to you, as far as anything belongs to somebody who dies.",
      "You weigh {thing} in your hand, and something in you has already said yes."
    ],
    "give.gift": [
      "You give {thing} to {whom}, and {she} {turns|turn} {them} over twice.",
      "You hold out {thing}. {who} {looks|look} at you first, to see whether you mean it.",
      "{who} {takes|take} {thing} with both hands, though one would do.",
      "“For me?” {says}. There is nobody else here.",
      "Away it goes, {thing}, and you are surprised how light it makes you.",
      "{who} {asks|ask} what you want for {thing}. You want nothing. {she} {asks|ask} again.",
      "{up:thing} {t:goes|go} from your hand to {hers}, and {t:looks|look} better there.",
      "{who} {puts|put} {thing} inside {her} coat, on the side of the heart.",
      "You say that you had no use for {thing}. {who} {knows|know} better, and {says|say} nothing.",
      "[kind] {who} {gives|give} you a look that is worth more than {thing}.",
      "[sour] {who} {looks|look} for the hook in {thing}, and {finds|find} none, and {is|are} at a loss.",
      "[sour] As if it had always been {hers}, {who} {takes|take} {thing}.",
      "[beast] {who} {sniffs|sniff} at {thing}, and {accepts|accept}.",
      "[night] It is too dark to see {whose} face, but you hear {hm} breathe in.",
      "[nothing] You give it to {whom}, and {she} {has|have} no words ready for that."
    ],
    "give.back": [
      "You give {thing} back to {whom}, and the world is a little more in order.",
      "{who} {counts|count} the scratches on {thing}, and they are all there.",
      "You bring back {thing}. {who} {had|had} said goodbye to {them} already.",
      "{up:thing} {t:is|are} where {it} {t:belongs|belong}, and you have your hands free.",
      "{who} {takes|take} {thing} and {holds|hold} {them} against {her} chest, without a word.",
      "You put {thing} down in front of {whom}, and step back.",
      "“I never thought I would see that again,” {says}, and {means|mean} {thing}, and possibly you.",
      "[sour] {who} {does|do} not ask how you came by {thing}. {she} {looks|look} it."
    ],
    "give.pay": [
      "You pay {whom}, and {she} {counts|count} it.",
      "You count it into {whose} hand, and the hand closes at the right number.",
      "{who} {puts|put} it away, and only then {smiles|smile}.",
      "You pay what was agreed. Neither of you is entirely happy, so it must be fair.",
      "You hand it over. {who} {says|say} that it is a pleasure, and it is {hers}.",
      "It changes sides, with a small, warm sound.",
      "{who} {holds|hold} it to {her} ear, for some reason, and {is|are} content.",
      "You pay, and it is quiet in your purse."
    ],
    "give.job": [
      "You put {thing} into the hands of {whom}, as agreed.",
      "{who} {has|have} waited so long for {thing} that {she} {does|do} not touch {them} at first.",
      "You did what you were asked, and here is the proof of it: {thing}.",
      "{up:thing} {t:lies|lie} on the table between you, and nobody speaks for a moment.",
      "You hand over {thing}, and with {them} the whole long way here.",
      "{who} {looks|look} at {thing}, then at your boots, and {understands|understand} how far it was.",
      "There: {thing}. {who} {reaches|reach} out slowly, as one reaches for a bird.",
      "You had got used to the weight of {thing}. Now {it} {t:is|are} {whose}."
    ],
    "drop": [
      "You put {thing} down and leave {them} there.",
      "{up:thing} {t:stays|stay} here, and you go on without {them}.",
      "You leave {thing} behind, and look back only once.",
      "Somebody will find {thing} one day and wonder. It will not be you.",
      "You set {thing} down at the side, out of the way of feet.",
      "You have carried {thing} long enough.",
      "Your pack closes properly for the first time in days. {up:thing} {t:is|are} no longer in it.",
      "{up:thing} {t:lies|lie} where you put {them}, and {t:looks|look} as if {it} had always been there.",
      "[wild] The beetles may have {thing}. You go on without {them}.",
      "[night] In the dark you put {thing} down, and hope to remember where.",
      "[nothing] You let it go, and it does not roll far."
    ],
    "trade.bought": [
      "You buy {thing} for {coins}.",
      "{coins} go one way and {thing} {t:comes|come} the other.",
      "{up:thing} {t:is|are} yours, and {coins} are not.",
      "You pay {coins} for {thing}, and {who} {wraps|wrap} {them} as if {it} {t:were|were} worth more.",
      "{who} {says|say} that you have an eye for such things. You have {thing}, and {coins} less.",
      "You say {coins}, {who} {says|say} {coins}, and it turns out that you agree.",
      "You try {thing}, look for faults, find two, and pay {coins}.",
      "{who} {holds|hold} on to {thing} until the last of the {coins} is counted.",
      "There are {coins} fewer in your purse, and in your pack there {t:is|are} {thing}.",
      "“You will not be sorry,” {says}, and {gives|give} you {thing}.",
      "[poor] It takes a good part of what you have, and {thing} {t:is|are} yours.",
      "[rich] {coins}, and you do not even look into your purse. {up:thing} {t:is|are} yours.",
      "[night] {who} {sells|sell} you {thing} by lamplight, which is when one should not buy."
    ],
    "trade.sold": [
      "You sell {thing} for {coins}.",
      "{up:thing} {t:goes|go}, and {coins} come.",
      "{who} {pays|pay} you {coins}, and already {holds|hold} {thing} as an owner does.",
      "You get {coins} for {thing}. You had hoped for more, and expected less.",
      "{who} {complains|complain} about {thing} the whole time, and {pays|pay} {coins}.",
      "{coins}, and {thing} {t:has|have} a new home.",
      "You let {thing} go for {coins}, and wait to feel sorry. It does not come.",
      "{who} {puts|put} {thing} on the shelf at once, at a different price.",
      "You say that {thing} belonged to a lord. {who} {pays|pay} {coins} and {does|do} not believe it.",
      "[sour] {who} {counts|count} {coins} into your hand as if each of them were a tooth.",
      "[kind] {who} {gives|give} you {coins}, and that is a little too much, and both of you know it."
    ],
    "trade.swapped": [
      "You swap, and each of you believes that the other lost.",
      "You have {thing} now, and {who} {has|have} something of yours.",
      "You both let go at the same moment, as one should.",
      "{who} {gets|get} what {she} wanted, you get {thing}, and no money has been hurt.",
      "It is an old way of doing business, and it leaves two people looking at their hands.",
      "You trade one weight for another, and yours is {thing}.",
      "{who} {adds|add} a handshake, to make it even."
    ],
    "trade.no_deal": [
      "There is no deal.",
      "{who} {wants|want} more than you have, and you have more to do today.",
      "You are both sorry, and neither of you moves.",
      "{up:thing} {t:stays|stay} where {it} {t:is|are}, and so {does|do} the price.",
      "You put it back. {who} {puts|put} it back a little further.",
      "You walk away slowly, to be called back. You are not called back.",
      "{who} {shakes|shake} {her} head, and {covers|cover} the goods with a cloth.",
      "It is a good price, for somebody else.",
      "You part as you met, and {thing} {t:is|are} still for sale.",
      "[sour] {who} {says|say} that for you it has just become dearer.",
      "[poor] You turn your purse round, and that ends the talk.",
      "[kind] {who} would like to give you {thing}, but then {she} would have to give things to everybody."
    ],
    "trade.wares": [
      "{who} {lays|lay} out what there is.",
      "{who} {folds|fold} back a cloth, and there it all lies, each thing beside its price.",
      "There is more here than you need, and less than you want.",
      "{who} {steps|step} aside, so that you can see, and not too far aside.",
      "You look over what is for sale. It looks back.",
      "“All of it honest,” {says}, and {puts|put} one thing back under the table.",
      "Everything here has a price, and most of it has a dent.",
      "You may touch, {says}. You may not squeeze.",
      "{who} {knows|know} the price of everything without looking, and {looks|look} at you.",
      "You go from one thing to the next, with your hands on your back, as is polite.",
      "There are good things here, and things with a good story.",
      "Everything lies in rows, and the dearest lies nearest.",
      "{who} {picks|pick} up one thing after another, and {tells|tell} you what it has been through.",
      "You have a look at what is for sale, and your purse has a look as well.",
      "It is a small shop, and most of it is {who}.",
      "“That one is reserved,” {says}, “for whoever pays first.”",
      "You do not need any of it. You begin to think about it.",
      "{who} {polishes|polish} the thing that you look at longest.",
      "[poor] You look at the prices, and then at the view.",
      "[rich] {who} {brings|bring} out the good things from under the table when {she} {hears|hear} your purse.",
      "[night] The shutters are half down, and {who} {lifts|lift} them again for you, by one hand.",
      "[rain/storm] You come in out of the rain, and one has to look at something.",
      "[again] {who} {sees|see} you coming, and {puts|put} the same things out again, in another order.",
      "[sour] {who} {lets|let} you look, and {stands|stand} between you and the door.",
      "[kind] {who} {shows|show} you which of the things are worth it, and which are only shiny.",
      "{who} {blows|blow} the dust off one thing, and it lands on the others.",
      "You see three things that you want, and one that you need.",
      "“Do not look at it like that,” {says}. “It only gets dearer.”",
      "Half of it is new, half of it is old, and {who} {knows|know} which is which.",
      "Something here must have belonged to a giant, or to somebody with a great deal of faith.",
      "{who} {names|name} a price before you have asked, and it is not the last one.",
      "You pick a thing up, and {who} {holds|hold} {her} breath until you put it down.",
      "Nothing has a label. {who} {is|are} the label.",
      "There is a smell of oil, leather and hope.",
      "{who} {has|have} a thing for every trouble, and for some people a trouble as well.",
      "[morning] You are the first one today, {says}, and the first one gets a better face.",
      "[town] Outside somebody shouts that he has it cheaper. {who} {shuts|shut} the door.",
      "[wild] It all fits on one blanket, and {who} {sits|sit} on a corner of it.",
      "[again] Something has been sold since your last visit, and the rest has moved closer together."
    ],
    "coin.found": [
      "You find {coins}.",
      "{coins}, just lying there, as if they had been waiting for a pocket.",
      "There are {coins} here, and nobody to ask.",
      "Something rings under your foot: {coins}.",
      "You count it: {coins}. You count it again, because it is nice.",
      "Somebody has lost {coins}, and you have found them, and the world is even.",
      "[night] You feel something round in the dark, and then something else round: {coins}.",
      "{coins}. They are cold, and they warm up quickly.",
      "[wild] Out here there is nothing to spend it on, and here you find {coins}.",
      "[in] It lies in the dust, {coins} in all, and nobody has bent down for it in years.",
      "{coins} lie there and shine as if they had been told to.",
      "You move something, and under it {coins} have been keeping quiet.",
      "Finding is half of keeping, and it is {coins}.",
      "Whoever put {coins} there has not come back for them, by the look of the dust."
    ],
    "coin.paid": [
      "You pay {coins}.",
      "{coins} leave you, one after another.",
      "You count out {coins}, and your purse sighs.",
      "It costs {coins}, and you pay, and it is done.",
      "Your purse is {coins} lighter, and so is the mood.",
      "{coins}: you put them down quickly, so that it hurts only once.",
      "[poor] You pay {coins}, and can now hear every single one that is left.",
      "[rich] {coins}. You have more where they come from."
    ],
    "coin.earned": [
      "You earn {coins}.",
      "{coins}, honestly come by, and they feel no different.",
      "You are paid {coins}, and you put them where you can find them.",
      "There is something very friendly about {coins} in a warm hand.",
      "You get {coins} for it, and a nod, and the nod is free.",
      "{coins} come your way, and this time nobody comes after them.",
      "You count {coins}, and there are really {coins}.",
      "You have worked for it, and it is {coins}.",
      "{coins} for you, says the hand that puts them into yours.",
      "It comes to {coins}. You would have done it for less, and do not say so.",
      "You are {coins} better off, and your back knows what for.",
      "{coins}, warm, round and deserved."
    ],
    "coin.lost": [
      "You are {coins} poorer.",
      "There were {coins} in that pocket. There is a hole in that pocket.",
      "{coins} are gone, and they did not say where.",
      "You count, and {coins} are missing, and you count again, and they are still missing.",
      "Somewhere behind you {coins} are making somebody happy.",
      "You reach for your money, and it is {coins} less than you remember."
    ],
    "coin.fine": [
      "The fine is {coins}, and you pay it.",
      "{coins}, for that. There is a list, and it is on the list.",
      "It costs you {coins}, and you get a stamp for them.",
      "You pay {coins} to be allowed to go on being here.",
      "{coins}, says the law, and holds out its hand.",
      "You pay {coins}. Somebody writes it down, twice, to be safe."
    ],
    "coin.won": [
      "You win {coins}.",
      "{coins} come across the table, unwillingly.",
      "You sweep up {coins} with the side of your hand, as if you did it every day.",
      "{coins} richer, and nobody can say how, least of all you.",
      "You have {coins} more than when you sat down, and that is the time to get up.",
      "Luck pays you {coins}, and does not ask for a receipt."
    ],
    "coin.given": [
      "[plus] {who} {puts|put} {coins} in your hand and {closes|close} it for you.",
      "[plus] You are given {coins}, and there is no arguing with {whom}.",
      "[plus] {coins}, {says}, and you are not to thank {hm}.",
      "[plus] {who} {gives|give} you {coins}, and {looks|look} the other way while {she} {does|do} it.",
      "[plus] You get {coins} from {whom}, and the feeling that they were meant for something else.",
      "[plus nobody] It is {coins}, it is a gift, and you do not say no.",
      "[minus] {coins} change hands, and {who} {does|do} not know what to say.",
      "[minus] You give {coins}. It is not much for you, and it is {whose} whole evening.",
      "[minus] You put {coins} into {whose} hand, and look at something else, to make it easier.",
      "[minus] {who} {closes|close} {her} fingers round {coins}, one finger after another.",
      "[minus sour] {who} {takes|take} {coins} without looking up, but {she} {takes|take} them gently.",
      "[minus poor] {coins}, and you had not many more. {who} {knows|know} it.",
      "[minus kind] You give {whom} {coins}, and {she} {tries|try} to give one back.",
      "[minus nobody] You leave {coins} there, and nobody is there to thank you. It is better so.",
      "[minus nobody] {coins}, set down where they will be found.",
      "[minus] {coins}, one after another, into {whose} open hand. {she} {counts|count} along, and {her} lips move.",
      "[minus] You hold out {coins}, and {who} {is|are} quicker than your second thoughts."
    ],
    "coin.stolen": [
      "{coins} are in your pocket now, and were in another one a moment ago.",
      "You have {coins} that nobody gave you.",
      "You count them later, round the corner: {coins}.",
      "{coins}, still warm from {whom}.",
      "It is {coins}, and it is not yours, and it is in your purse.",
      "[nobody] {coins}. They look exactly like honest ones.",
      "You weigh them in your hand: {coins}. It feels like more, because of where it comes from.",
      "{coins}, and not one of them has a name on it.",
      "Round the corner you open your hand. {coins}.",
      "{who} {is|are} {coins} lighter, and {has|have} a surprise coming.",
      "That was {coins}. Somebody had plans for them.",
      "Nobody has counted yet. You have: {coins}.",
      "{coins} richer, and with one more reason to walk quickly.",
      "[nobody] {coins}, and you keep your thumb on top, so that nothing rattles.",
      "[nobody] {coins}. You walk a little differently afterwards, and try not to."
    ],
    "coin.silence": [
      "{who} {pays|pay} you {coins}, and you have seen nothing.",
      "You are given {coins} for a word that you will not say.",
      "{coins}, and in return you forget something. It is already going.",
      "{who} {counts|count} {coins} into your hand, and {looks|look} at your mouth.",
      "It is {coins}, and it is the best paid silence you have ever kept.",
      "You had not even asked. {who} {gives|give} you {coins}, and {says|say} that now it is even.",
      "{coins}, and nobody has seen anything, least of all you.",
      "You are paid {coins} for something that you will not say."
    ],
    "coin.toll": [
      "You pay {coins} to be let through.",
      "The toll is {coins}, for you and for your shoes.",
      "{coins}, and the bar goes up, and then it comes down again behind you.",
      "{who} {takes|take} {coins} from you, and {wishes|wish} you a good road.",
      "For {coins} you may go on being tired further along.",
      "It costs {coins} to pass, and nothing to stay. You pay.",
      "Every road belongs to somebody, and this piece of it costs {coins}.",
      "You count out {coins}, and are asked whether you have it smaller.",
      "You buy yourself a way through, for {coins}.",
      "{coins} it is, and for that nobody even says thank you."
    ],
    "lost_thing.fall": [
      "You get up, and {thing} {t:does|do} not. {up:thing} {t:is|are} gone.",
      "On the way down you let go of {thing}.",
      "You hear {thing} go on falling after you have stopped.",
      "{up:thing} {t:is|are} no longer in your pack, and there is a tear in the pack.",
      "You pat your pockets, and one of them used to have {thing} in it.",
      "Something of yours has stayed up there, or down there: {thing}."
    ],
    "lost_thing.run": [
      "You have run so well that {thing} could not keep up.",
      "Somewhere behind you {thing} {t:lies|lie} in the road.",
      "You got away, and {thing} did not.",
      "One of your pockets flew open while you ran, and {thing} {t:is|are} gone.",
      "You stop, you count your things, and {thing} {t:is|are} not among them.",
      "It was {thing} or you, and you did not even notice the choice."
    ],
    "lost_thing.fire": [
      "{up:thing} {t:is|are} a small black heap now.",
      "The fire has taken {thing}, and is not sorry.",
      "You reach for {thing}, and it is ash.",
      "What was {thing} is now mostly smell.",
      "You save your skin, your hat and your bread. {up:thing} {t:burns|burn}.",
      "{up:thing} {t:went|went} up with a little green flame, which was at least pretty."
    ],
    "perk.bed": [
      "There is a bed for you in {place} now, whenever you come by.",
      "In {place} somebody will shake out a pillow for you, for ever.",
      "You have a place to sleep in {place}, and nobody will ask why you are wet.",
      "Whatever happens, there is a roof in {place} with room under it for you.",
      "You need never pay for a night in {place} again.",
      "One blanket in {place} will not be lent to anybody else from now on.",
      "Your name is on a door in {place}. It is a small door, and it is upstairs."
    ],
    "perk.house": [
      "You have a house in {place}. It is small, and it is yours, and it leaks in only one place.",
      "There is a door in {place} now that you may slam.",
      "You are somebody with an address: a house in {place}.",
      "A house in {place} has your name on it, in chalk, until the paint is dry.",
      "You own four walls in {place}, and the draught between them.",
      "A chimney in {place} is yours now, and so is what you put under it.",
      "The key to a house in {place} is on your string. It is heavier than the others."
    ],
    "perk.table": [
      "There is a cup on a hook in {place}, and it is yours.",
      "You have a place at the table in {place}, and it stays empty when you are away.",
      "In {place} they will lay one more plate, just in case.",
      "You belong to a table now, in {place}, and to everyone who sits at it.",
      "Whenever you come to {place}, there will be soup.",
      "They know in {place} how you like your bread, and will ask after you when you are late.",
      "There is one more chair in {place} than there are people, and that is you."
    ],
    "perk.mount": [
      "You have something to ride on now. It looks at you, and is not impressed.",
      "It has a bad character and very good legs, and it is yours.",
      "From now on somebody else does the walking.",
      "It bites, it kicks, it runs like the wind, and it belongs to you.",
      "You will get there in half the time, and with twice the backache.",
      "You get up, and it goes. Where to is something that you will have to talk about.",
      "Your feet have a servant now, and the servant has opinions."
    ],
    "perk.dog": [
      "You have a dog. That is to say, a dog has you.",
      "A dog walks beside you now, as if it had always walked there.",
      "It is not a pretty dog. It has decided on you, and there is no appeal.",
      "You throw it a crust, and with that you have signed something.",
      "From now on somebody will always be pleased to see you.",
      "Something warm and rather dirty has sat down on your foot. That is your dog now.",
      "You did not choose it. It has looked at several people, and then at you."
    ],
    "perk.name": [
      "{who} will swear to anybody that you were with {hm} that night.",
      "Whatever you did that evening, {who} was there, and you did nothing of the kind.",
      "You have an alibi now, and its name is {who}.",
      "If anybody asks, you were playing cards with {whom}, and losing.",
      "There is somebody who will lie for you with a clear eye: {who}.",
      "{who} will remember that you never left the table. {she} {remembers|remember} it already.",
      "You were somewhere else. {who} {says|say} so, and {she} {says|say} it well."
    ],
    "perk.song": [
      "There is a song with your name in it. It is catchy, and it is out.",
      "Somebody has made a song about you, and got the ending slightly wrong.",
      "You hear yourself being sung, two streets away.",
      "Your name rhymes with more things than you had thought.",
      "They will sing you when you are gone, at weddings, too fast.",
      "A child sings a line at you, and runs away. It is about you.",
      "The tune is older than you, and the words are not."
    ],
    "perk.favour": [
      "{up:power} owe you a favour. It is not written down anywhere, and nobody will forget it.",
      "You have one favour to ask of {power}, once, and you should choose well.",
      "There is something between you and {power} now, and it is in your favour.",
      "{up:power} have nodded at you. Such a nod can be used once.",
      "You may knock at one large door: {power} owe you something.",
      "Something has been put down against the name of {power}, in your favour.",
      "{up:power} pay what they owe. They only like to be asked at the right moment."
    ],
    "perk.friend": [
      "{who} would come with you, if you asked.",
      "You have a friend in {whom}, and the friend has boots on.",
      "{who} {says|say} that you only have to whistle.",
      "If you ever need a second pair of hands, there {is|are} {who}.",
      "{who} {has|have} already packed, in case you should ask.",
      "{who} {has|have} told you where to find {hm}, and it is meant as an offer.",
      "You need only say when. {who} {has|have} said the rest."
    ],
    "perk.debt": [
      "{who} {owes|owe} you something now, and {knows|know} it.",
      "You have done {whom} a favour that cannot be paid in money.",
      "{who} is in your debt, and {she} {is|are} the kind who {keeps|keep} count.",
      "You could ask something of {whom} one day, and {she} would have to say yes.",
      "That is worth more than money, and lasts longer: {who} {owes|owe} you.",
      "{who} {says|say} that {she} {is|are} in your debt, and {does|do} not enjoy saying it.",
      "Something is owed to you now, and it is written in {whose} face."
    ],
    "perk.teach": [
      "You have learned something that nobody else here can do.",
      "{who} {shows|show} you how it is done, and the third time you do it yourself.",
      "It is one small thing, and it changes how you hold your hands.",
      "You will never do it the old way again.",
      "[~climb] You know now where to put your weight, and it is not where you used to put it.",
      "[~sneak] There is a way to put down a foot so that the ground does not mention it. You have it.",
      "[~steal] It is possible to take a thing while somebody is holding it, and now you can.",
      "[~run] One breathes differently when one runs. Nobody had ever told you.",
      "[~force] Strength begins in the heels. You have it now from there upward.",
      "[~craft] Your fingers have learned one new word, and it is a useful one.",
      "[~wits] Where does one look first? Where nobody does. Now you know it, too.",
      "[~sway] The art is to know when to stop talking. You stop at the right place now.",
      "[~threat/~fight] You have been shown how to stand so that others think again.",
      "[~trick] An honest face is made of three small things, and you have all three.",
      "[~show] The silence before it begins is half of it, and now it is yours."
    ],
    "edge.listen": [
      "You know now where they are, and they do not know that you know.",
      "What you have heard will be of use, and soon.",
      "You have the rhythm of the place in your ear. That is worth a good deal.",
      "You know when they will be busy, and that is when you will not be.",
      "You keep what you heard, like a stone in the pocket, for the next thing you do.",
      "You have heard one word too many, and it is one that you needed.",
      "Now you know which of the boards creaks, and who steps on it."
    ],
    "edge.luck": [
      "You feel that something owes you a good turn.",
      "It is one of those moments when a coin would land on its edge for you.",
      "Luck stands beside you and has not yet looked at anybody else.",
      "Something small goes right. You take it as a down payment.",
      "You have the feeling that the next thing will work. It is a good feeling to go in with.",
      "The wind turns, just a little, just for you.",
      "You find a button on the ground, and it fits. It is that sort of day."
    ],
    "edge.beast": [
      "{who} {is|are} with you in this now, and {has|have} the better nose.",
      "You have a friend on four legs for the next few steps.",
      "Nobody looks twice at a person with an animal.",
      "Where {who} {goes|go}, you can go, and {she} {goes|go} first.",
      "[nobody] The animal has taken to you, and that opens ways which words do not.",
      "Animals notice things before you do. For the moment you have one that tells you.",
      "{who} {pricks|prick} up {her} ears, and yours go up as well."
    ],
    "edge.fire": [
      "The fire will do some of the work for you.",
      "Everybody is looking at the fire, and nobody is looking at you.",
      "You have light, you have heat, and the others have smoke in their eyes.",
      "It burns between you and them, and that is a good place for it.",
      "While that burns, you have your hands free.",
      "Smoke goes where it likes, and today it likes the others.",
      "With something burning behind them, people look at nothing else.",
      "You have a fire at your back, and nobody comes at you from there."
    ],
    "edge.watch": [
      "You have watched long enough to know what comes next.",
      "You know now how they walk, when they turn, and when they yawn.",
      "You have seen it done three times, and it was the same three times.",
      "Whatever you do next, you will do it at the right moment.",
      "You have a picture of it in your head, and things in it have stopped surprising you.",
      "You have counted it out: so many steps there, so many steps back.",
      "You could draw it now, with your eyes shut, down to the yawn."
    ],
    "edge.read": [
      "What you have read will help you, and sooner than you think.",
      "Now you know what they know, at least on paper.",
      "You have the words for it now, and the right word opens a good deal.",
      "Somebody was kind enough to write down how it is done.",
      "You put the text away, and keep the sense of it ready.",
      "There was a line in it, near the end, that is worth more than all the rest.",
      "You close your eyes, and the page is still there."
    ],
    "edge.height": [
      "From up here you see how it all fits together.",
      "You are above it now, and that is half of any quarrel.",
      "Nobody looks up. You will make use of that.",
      "You have the high ground, and the high ground has you.",
      "Whatever comes, has to come uphill.",
      "The whole place lies under you like something on a plate.",
      "You can see who comes, long before they know that they are coming."
    ],
    "edge.ground": [
      "You stand well here, and whatever comes next has to come to you.",
      "You have chosen the place, and that is worth a second pair of hands.",
      "There is a wall at your back and room in front of you.",
      "You know which stones are loose, and nobody else does.",
      "The ground is with you, for as long as you stay on it.",
      "Let them come over the wet stones. You are on the dry ones.",
      "You have put something solid behind you, and something slippery in front of you."
    ],
    "edge.calm": [
      "It is quiet now, and in a quiet place you do better.",
      "Your hands have stopped shaking. They are ready when you are.",
      "Everybody has breathed out. Now you can talk.",
      "You take the calm along with you, into the next thing.",
      "Nothing is hurrying you any more. That is an advantage.",
      "It has gone quiet enough to think, and you think.",
      "Nobody is shouting any more, and one can use that."
    ],
    "edge.unseen": [
      "Nobody knows that you are here, and you can begin with that.",
      "You are where nobody is looking. It would be a pity to waste it.",
      "They think that they are alone. That is your best card.",
      "You have the shade around you, and the first move.",
      "You could do it now. You will never have a better moment than one that nobody knows about.",
      "As far as they know, you are not here. You see no reason to correct it.",
      "You are one shadow among others, and the others are not thinking about anything."
    ],
    "edge.plan": [
      "You know what you are going to do, and what you will do if that goes wrong.",
      "You have a plan. It has only one weak spot, and you know where it is.",
      "You go through it once in your head, and in your head it works.",
      "First this, then that, and then out. You are ready.",
      "It is a simple plan, and simple plans have less to break.",
      "You have thought about what they expect, and you will do the other thing.",
      "Every piece of it has its place now, and you are the last piece."
    ],
    "map": [
      "You see it all from here, and you put names to {n} {n:place|places}.",
      "{up:n} more {n:name|names} on the land, and each of them is somewhere you could go.",
      "You turn it round until north is where it should be. {up:n} {n:place|places} you did not know.",
      "Now you know what lies behind the hill, and behind the hill after that.",
      "The land has become larger by {n} {n:name|names}.",
      "You learn {n} {n:place|places} by heart, with the rivers between them.",
      "[high] You stand up there for a long time, and the land lies down in front of you."
    ],
    "search.place": [
      "You go through {place}, corner by corner.",
      "You begin at one end of {place} and mean to come out at the other.",
      "You look where people look, and then where they do not.",
      "You turn over what can be turned over, and look behind what cannot.",
      "You take your time, and {place} {p:lets|let} you.",
      "You walk it slowly, with your eyes on the ground and your hands behind your back.",
      "[night] You search by the light of {the:lamp}, a circle at a time.",
      "[rain/storm] You search with rain running down your neck, which makes one quick.",
      "[again] You have looked here before. This time you look at what you did not look at.",
      "[town] You search as if you had lost something, and two people offer to help.",
      "[wild] There is a lot of it, and all of it is the same colour.",
      "[old] Nobody has looked here for years, and dust gets up to see who it is."
    ],
    "search.feature": [
      "You go over {thing} with both hands.",
      "You feel along the back of {thing}, where things get lost.",
      "You look under {thing}, then behind {them}, and then in.",
      "You put your arm into {thing} as far as the shoulder.",
      "You take {thing} apart with your eyes first, and then with your fingers.",
      "{up:thing} {t:has|have} a front for everybody, and a back for people like you.",
      "You kneel down in front of {thing}, and it takes both knees.",
      "You tap {thing}, here and there, and listen.",
      "[night] You search {thing} mostly by feel, and hope that nothing in there feels back.",
      "[again] You go through {thing} a second time, in the other direction.",
      "You begin where the dust is thinnest.",
      "You ask yourself what you would do with {thing} if you had something to hide."
    ],
    "search.person": [
      "You go through the pockets of {whom}.",
      "{who} {has|have} seven pockets, and you begin with the one that is buttoned.",
      "You pat {hm} down, from the collar to the boots.",
      "You look in the hat, in the sleeves, and in the lining, where the good things are.",
      "It is not a nice thing to do, and you do it carefully.",
      "{who} {stands|stand} still for it, with {her} arms out, like a scarecrow.",
      "You look for what people hide in the place where people hide it.",
      "You turn out {her} pockets, and lay everything in a row.",
      "You begin with the boots, because that is where people keep what they are ashamed of.",
      "{whose} coat rings when you shake it. It is a button.",
      "You find out what {who} {eats|eat}, what {she} {mends|mend}, and what {she} {has|have} lost.",
      "You look at everything once, and put back whatever is only {hers}."
    ],
    "search.room": [
      "You search {place} from the way in to the far wall.",
      "You go round {place} with one hand on the wall, and look at everything it touches.",
      "You begin with the corners, because corners collect.",
      "You hold your light low, so that everything small throws a shadow.",
      "You move nothing that you cannot put back, and look under the rest.",
      "You stand still in the middle first, and only then begin.",
      "It is a quick search of {place}, with one ear turned to the way you came.",
      "Every heap in {place} has something under it, and it is mostly floor.",
      "[again] You have been through {place} once. You go through it again, more slowly.",
      "[dark] Your light reaches three steps, and so you search three steps at a time.",
      "You look into {place} as one looks into a mouth.",
      "You lift, you look, you put back, and you do that quite a number of times."
    ],
    "find.thing": [
      "You find {thing}.",
      "There {t:is|are} {thing}, exactly where nobody would leave {them} on purpose.",
      "Something gives under your hand, and it is {thing}.",
      "{up:thing}: it has been lying here all the time, and looks a little reproachful.",
      "You pull, and out {t:comes|come} {thing}.",
      "Under everything else, wrapped in nothing, there {t:is|are} {thing}.",
      "It is not what you were looking for. It is {thing}.",
      "You had almost stopped looking, and there {t:is|are} {thing}.",
      "At first it is only a different sort of dark. Then it is {thing}.",
      "Your foot finds {thing} before your eyes do.",
      "{up:thing} {t:sticks|stick} out by a finger's width, and a finger's width is enough.",
      "Somebody hid {thing} here, and hid {them} well, and did not come back.",
      "You blow, the dust goes, and what stays is {thing}.",
      "One thing here is worth bending down for: {thing}.",
      "You look at {them} twice. It really is {thing}.",
      "[night] The lamp catches an edge, and the edge belongs to {thing}.",
      "[in] In the farthest corner, where the light gives up, there {t:is|are} {thing}.",
      "[wild] Out here, far from any table or shelf, {t:lies|lie} {thing}.",
      "[rain/storm] The rain has washed the earth away from {thing}.",
      "[again] You missed {them} the first time: {thing}.",
      "[nothing] You find something, and it is worth the finding."
    ],
    "find.secret": [
      "You have found what this place keeps to itself.",
      "So that is it. People have lived here all their lives without seeing it.",
      "You stand quite still, because now it all makes sense.",
      "Every place has one, and this is the one of {place}.",
      "It has been in front of everybody, all the time.",
      "You go back to it twice, to be sure, and it is still so.",
      "You have it. You look round to see whether anybody saw you have it.",
      "It is one of those things that one cannot stop seeing afterwards.",
      "Nobody told you. You put it together yourself, out of small things.",
      "{up:place} {p:has|have} a secret, and now {p:it has|they have} you to share it with.",
      "The place has been trying to tell you the whole time, in its own way.",
      "You sit down. A thing like that is better known sitting down."
    ],
    "find.way": [
      "There is a way here that you had not seen.",
      "You find a way through, about as wide as you are.",
      "Behind it goes on. You had taken it for the end.",
      "Somebody has gone this way before you, and has worn it smooth.",
      "Where there is a draught there is another side, and here is a draught.",
      "It does not look like a way. That is why it is still here.",
      "You push, and the dark moves back, and there is room behind it.",
      "A way goes on from here, and somebody took trouble to hide it.",
      "You put a hand against it, and it is not a wall.",
      "It is narrow, it is low, and it goes on.",
      "A mouse shows you. It had only wanted to get away from you.",
      "There was something wrong with that corner. What was wrong is that it is a way."
    ],
    "find.sign": [
      "Somebody has been here before you.",
      "There is something here for those who know how to look.",
      "You notice it because it is a little too tidy.",
      "It was not made for you, and you can read it all the same.",
      "You crouch down. Things have happened here, one on top of the other.",
      "Something is written here, though not in letters.",
      "It is a small thing, and it does not belong here.",
      "You see it, and the hair on your neck sees it, too.",
      "It is only a mark, and somebody bent down to make it.",
      "You would have stepped over it yesterday.",
      "Whoever left that was in no hurry.",
      "Three small things, and together they are one large one."
    ],
    "find.clue": [
      "This fits something you already know.",
      "You put it beside the other thing you know, and they are from the same plate.",
      "So it can be done, and this is how.",
      "There is a loose end here, and you have it between two fingers.",
      "It is only half an answer, but it is the better half.",
      "You had been looking at it from the wrong side.",
      "It is not proof. It is what one has before one has proof.",
      "Now you know one thing more than they think you know.",
      "That is worth remembering, and you remember it twice.",
      "It does not look like much. Neither does a key.",
      "It has been lying there for anybody to see, and today you are anybody.",
      "Two things that had nothing to do with each other now have you in common."
    ],
    "find.coins": [
      "Here is something that shines when you rub it, and it comes to {coins}.",
      "{coins}, in a stocking, under the last board.",
      "Somebody has put away {coins} here for a rainy day, and it never rained.",
      "There are {coins} here, and a spider who has been sitting on them.",
      "You hear it before you see it: {coins}.",
      "{coins} have rolled in here, one after another, over many years.",
      "You feel along the ledge, and count with your fingers: {coins}.",
      "There is a hollow, there is a rag in it, and there are {coins} in the rag.",
      "{coins} have been here longer than you have been alive.",
      "You find {coins}, and look round for the owner as long as is polite.",
      "[old] The dead have no use for {coins}, and nobody else is here to ask.",
      "[in] {coins} lie in the dust, and the dust was not disturbed until now.",
      "[wild] Under a flat stone: {coins}. Somebody meant to come back."
    ],
    "find.grave": [
      "You find a grave, and the name on it is {as}.",
      "Here lies {as}, who came this way before you.",
      "There is a heap of stones here, and somebody has written {as} on the largest.",
      "{as} got as far as this. You take off your hat.",
      "You had heard of {as}. You had not heard of this.",
      "A grave, with weeds on it, and under the weeds a name: {as}.",
      "Somebody lies here who walked the same road as you: {as}.",
      "It is a grave without a name, and you stand there a little longer because of that.",
      "Moss has got as far as the second letter. The rest you can read: {as}.",
      "{as} lies here. Somebody has laid a spoon on the stone, and you leave it there.",
      "You say the name aloud, since nobody has said it for some time: {as}.",
      "You had thought that you were the first here. {as} was, and stayed."
    ],
    "find.words": [
      "You find something that was said, and not to you.",
      "Somebody has scratched it into the wall, with a good deal of patience.",
      "You can still make out what it says.",
      "It is written small, by somebody who did not want to be found writing it.",
      "You read it with your head on one side, because that is how it was written.",
      "Words, on a thing that was not meant for words.",
      "You catch it as one catches a moth, by standing still.",
      "There it stands, for whoever comes after. You have come after.",
      "It is not signed. The hand shook a little at the end.",
      "Somebody had something to say, and had only a nail to say it with.",
      "Once you read it for the words, and once for what is behind them.",
      "A voice has stayed here after its owner had gone."
    ],
    "find.name": [
      "There is a name here, and you know it: {as}.",
      "You read the name twice. It says {as}.",
      "{as}: that name keeps turning up.",
      "Somebody has written {as} here, pressing hard.",
      "Now you know what to call it. The name is {as}.",
      "It takes a moment, and then {as} and {about} are the same person.",
      "You have a name now, and a name is a handle: {as}.",
      "Under the dirt there are letters, and under your thumb they become {as}.",
      "You read it aloud: {as}. It sounds like somebody whom one could meet.",
      "{as}, it says, and it does not say what about.",
      "It has a name on it, as a dog has a collar: {as}.",
      "Up to now it was only a thing. Now it has to do with {as}."
    ],
    "find.far": [
      "You see it from far off, and it has not seen you.",
      "Something moves in the {dir}. You have time to think about it.",
      "There is trouble in the {dir}, and it is still small, and far away.",
      "You stop. That, over there, is not a tree.",
      "You look {dir} until your eyes water, and then you are sure.",
      "Far out in the {dir} birds go up, all at once, and do not come down again.",
      "You are early. For once you see it before it sees you.",
      "Smoke, dust or birds: something in the {dir} makes one of the three.",
      "You lie down flat, and look {dir} between two blades of grass.",
      "Over there in the {dir} is something that you would rather not meet at supper.",
      "You shade your eyes, and one of the bushes in the {dir} changes its place.",
      "Nobody has seen you yet. Somebody in the {dir} would like to."
    ],
    "find.fear": [
      "You notice something about {whom}, and {she} {knows|know} that you have noticed.",
      "{who} {laughs|laugh} a moment too late, and you see what {she} {is|are} afraid of.",
      "It is only a look, and it goes to one place, again and again.",
      "You watch {whose} hands. The hands say what {she} {does|do} not.",
      "Everybody has a door that must stay shut. You know now which one is {whose}.",
      "You had not meant to see it. Now you cannot help knowing it.",
      "{who} {goes|go} round one spot, every time, by the same three steps.",
      "At one word {she} {forgets|forget} what {she} {was|were} going to say. You keep the word.",
      "You see {hm} count under {her} breath, and you see what makes {hm} do it.",
      "Only a flicker, but it says more than the rest of the talk.",
      "Something small makes {whom} look up, and it was not you.",
      "You know that look. You have one like it yourself, for other things."
    ],
    "find.flaw": [
      "You watch {whom} for a while, and there it is.",
      "Nobody is made in one piece, and here is the seam in {whom}.",
      "You see it twice, and the second time you are sure.",
      "{who} {does|do} not know that it shows.",
      "It is a small weakness, and one could love {hm} for it, or use it.",
      "You notice what everybody notices about {whom} who has the patience.",
      "{who} {tells|tell} you the same thing twice, and not in the same way.",
      "There is one stair that {who} always {trips|trip} over, so to speak.",
      "You pay attention for as long as it takes to drink a cup, and then you know.",
      "Everybody here has got used to it. You have not, and so you see it.",
      "{who} {hides|hide} it well, from everybody who does not look.",
      "It is not a nice thing to know. It is a useful one."
    ],
    "find.bond": [
      "You see what {who} {cares|care} for. It takes only one look, and the look is {whose}.",
      "There is one thing that {who} {looks|look} at differently from all the rest.",
      "{who} {goes|go} soft at one word, and you were there when it was said.",
      "Now you know what {who} would never give away.",
      "You see it by accident, and look away, because it is not yours to see.",
      "Everybody has something like that. {who} {has|have} this.",
      "{who} {has|have} two voices, and one of them is only for that.",
      "You see {whom} smile without knowing it, and you see at what.",
      "Take that away, and {who} would be somebody else.",
      "{whose} hand goes to {her} breast pocket, and you can guess why.",
      "It is the one thing that {who} {does|do} not joke about.",
      "You ask nothing. It was in {her} face for as long as a bird sits on a fence."
    ],
    "nothing_here": [
      "There is nothing in {thing}, and now you know that.",
      "{up:thing} {t:is|are} empty, right down to the bottom.",
      "You look in {thing}, under {them} and behind {them}. Three times nothing.",
      "Whatever was in {thing} has been gone for longer than you have been here.",
      "{up:thing} {t:holds|hold} some dust, a dead fly and your hopes.",
      "You have been through {thing}, and you can cross {them} off.",
      "Somebody has emptied {thing} before you, and wiped {them} out as well.",
      "If there is anything in {thing}, it is keeping very still.",
      "[place nothing] By now you have seen all there is at {place}, and this is not among it.",
      "[place nothing] Once round {place}, and once back. There is no more to see.",
      "[place nothing] {up:place} {p:has|have} no more secrets, or {p:is|are} better at it than you thought.",
      "[room nothing] {up:place} {p:is|are} bare, and the bare walls look back at you.",
      "[room nothing] Stone, dust, and your own footprints: that is all there is in {place}.",
      "[room nothing] You know every corner of {place} now, and none of them has anything for you.",
      "[nothing] Nothing. It is a very thorough nothing, and you have seen all of it.",
      "[nothing] You find a feather. It is a pretty feather. You put it back.",
      "[nothing] You find what there is, and there is nothing.",
      "[night] In the dark it looks like something. It is a root.",
      "[again] There was nothing here before, and it has not become more.",
      "[town] Whatever was lost here has been found long ago, by somebody with children.",
      "[wild] There are ants, and they are not interested in you, and that is all.",
      "[old] Others have looked here before you, with better spades.",
      "[poor] It is as empty as your purse.",
      "[tired] You rest your hands on your knees. Nothing. You could have rested without looking."
    ],
    "open.easy": [
      "{up:thing} {t:opens|open} at once.",
      "{up:thing} {t:was|were} never locked. It only looked that way.",
      "You put your hand on {thing}, and {it} {t:opens|open}.",
      "You had set your shoulder to {thing}. {it} {t:opens|open} inwards, and you go in after your shoulder.",
      "{up:thing} {t:swings|swing} open without a sound, and somebody must have oiled {them}.",
      "You try {thing}, as one does. {it} {t:is|are} open.",
      "Nobody has thought it worth the trouble to lock {thing}.",
      "{up:thing} {t:opens|open}, and a little cold air comes out to look at you.",
      "It takes one finger, and {thing} {t:is|are} open.",
      "You knock, out of politeness, and {thing} {t:opens|open} by {t:itself|themselves}.",
      "You need no trick for {thing}, and are almost a little sorry.",
      "{up:thing} {t:sticks|stick} for a moment, thinks about it, and lets you."
    ],
    "open.key": [
      "You put in {the:key}, and {thing} {t:opens|open}.",
      "It fits. You had almost stopped believing that it fitted anything.",
      "It turns once, it turns twice, and {thing} {t:is|are} open.",
      "{up:thing} {t:knows|know} {the:key}, and {t:opens|open} like an old friend.",
      "So this is what it was for: {thing}.",
      "You try it, and {thing} {t:gives|give} a click like somebody making up their mind.",
      "Whoever lost {the:key} would be glad to see it at work. {up:thing} {t:is|are} open.",
      "{up:thing} {t:opens|open}, and all is quite legal, or looks it.",
      "In goes {the:key}, as if it had never been out, and {thing} {t:is|are} open.",
      "There is a small sound, and it is the best sound of the day. {up:thing} {t:is|are} open.",
      "You turn it the wrong way first, as everybody does. Then {thing} {t:opens|open}.",
      "You had carried it for so long, and it takes one second. {up:thing} {t:is|are} open."
    ],
    "open.picked": [
      "{up:thing} {t:opens|open} with a small click.",
      "You feel it let go, and {thing} {t:is|are} open.",
      "{up:thing} {t:opens|open}, and does not know why.",
      "One last turn, and {thing} {t:gives|give} up {its} secret.",
      "There. {up:thing} {t:is|are} open, and nobody could tell by looking.",
      "You put your tools away and push. {up:thing} {t:opens|open}.",
      "It took patience, and the patience was yours. {up:thing} {t:is|are} open.",
      "{up:thing} {t:is|are} open, and {t:would|would} shut again as if nothing had happened.",
      "You listen, you turn, you listen, and {thing} {t:says|say} yes.",
      "Somebody paid good money to keep {thing} shut. It was not enough.",
      "Two hairpins and a held breath, and {thing} {t:is|are} open.",
      "You take off your hat to whoever built {thing}. Then you go in."
    ],
    "open.forced": [
      "{up:thing} {t:opens|open}, and will not close again.",
      "{up:thing} {t:is|are} open now, and also broken.",
      "It gives with a crack that can be heard next door. {up:thing} {t:is|are} open.",
      "What was {thing} hangs from one side, and there is room to pass.",
      "You step over what is left of {thing}.",
      "{up:thing} {t:is|are} open, and anybody can see how.",
      "Splinters, dust, and a way through. That was {thing}.",
      "You have opened {thing} for yourself, and for everybody who comes after you.",
      "You ask once with your shoulder, and once more with your boot. {up:thing} {t:is|are} open.",
      "{up:thing} {t:gives|give} way all at once, and you go in faster than you had planned.",
      "It was a matter of who was more stubborn, you or {thing}. It was you.",
      "The hinges stay where they were. The rest of {thing} does not."
    ],
    "open.lever": [
      "Something heavy moves in the wall, and {thing} {t:opens|open}.",
      "You pull, and nothing happens. Then, further away, {thing} {t:opens|open}.",
      "The floor hums under your feet, and {thing} {t:slides|slide} aside.",
      "A weight goes down somewhere, and {thing} {t:goes|go} up.",
      "You hear a chain run, on and on, and {thing} {t:is|are} open.",
      "{up:thing} {t:opens|open} slowly, as if somebody inside had to wake up first.",
      "Wheels go round behind the wall, one after another, and {thing} {t:opens|open}.",
      "You put your weight on it, and it has been waiting for weight. {up:thing} {t:is|are} open.",
      "Dust comes down, something groans, and {thing} {t:is|are} open.",
      "Whoever built this liked to show what he could do. {up:thing} {t:opens|open} in three steps.",
      "It moves by a hand's breadth, thinks it over, and then {thing} {t:is|are} open.",
      "You let go of it, and {thing} {t:stays|stay} open. You had not counted on that."
    ],
    "open.word": [
      "You say it, and {thing} {t:opens|open}.",
      "You say the word aloud, and feel foolish until {thing} {t:opens|open}.",
      "It is the right word, and {thing} {t:has|have} waited a long time for it.",
      "You say it wrong, you say it again, and {thing} {t:opens|open}.",
      "{up:thing} {t:hears|hear} you. There is no other way to put it. {it} {t:opens|open}.",
      "A word goes in, and a draught comes out. {up:thing} {t:is|are} open.",
      "You whisper it, since one never knows, and {thing} {t:opens|open}.",
      "It takes one word, and it is not even a long one. {up:thing} {t:is|are} open.",
      "Into the crack you say it, and the crack gets wider.",
      "Nobody has said that here for a long time. {up:thing} {t:shakes|shake} off some dust, and {t:opens|open}.",
      "You try three words, and the third one is a friend. {up:thing} {t:is|are} open.",
      "“Please” was not it. The other word was. {up:thing} {t:is|are} open."
    ],
    "open.unbarred": [
      "You lift the bar away, and {thing} {t:opens|open}.",
      "From this side it is only a piece of wood. {up:thing} {t:is|are} open.",
      "You put the bar against the wall, and {thing} {t:has|have} no more objections.",
      "{up:thing} {t:was|were} shut against the other side, and you are on this one.",
      "It is a good strong bar. You lift it with one hand, and {thing} {t:opens|open}.",
      "You had been wondering what held {thing}. It was this, and it was a plank.",
      "You set your shoulder under it, lift, and {thing} {t:is|are} free.",
      "There was more dust on the bar than strength in it. {up:thing} {t:opens|open}.",
      "It comes up with a jerk, and {thing} {t:swings|swing} toward you.",
      "Somebody was afraid of the other side once. You take the bar down, and look.",
      "The bar goes to the left, you go to the right, and {thing} {t:is|are} open.",
      "You lay the bar down quietly. Whoever put it there may still want it."
    ],
    "blocked": [
      "{up:thing} {t:is|are} shut.",
      "You come to {thing}, and {thing} {t:is|are} not in the mood.",
      "Here it stops. {up:thing} {t:stands|stand} between you and the rest of it.",
      "You try {thing}. {up:thing} {t:does|do} not try back.",
      "{up:thing} {t:is|are} as shut as a thing can be.",
      "You put your shoulder to {thing}, for the sake of order. Nothing.",
      "There is a way on, and {thing} {t:is|are} in it.",
      "You look at {thing}, and there is no doubt about it: shut.",
      "{up:thing} {t:has|have} been closed by somebody who meant it.",
      "[nothing] The way is shut.",
      "[nothing] You can see the way on. You cannot get to it.",
      "[nothing] This is as far as it goes, for the moment.",
      "[again] {up:thing} {t:is|are} still shut. You had hoped that it might have changed its mind.",
      "[night] In the dark you find {thing} with your forehead. {it} {t:is|are} shut."
    ],
    "frame.ways": [
      "You could {ways}.",
      "There are ways, and these are the ones you see: {ways}.",
      "It would open for somebody who knew how to {ways}.",
      "What would do it? You could {ways}.",
      "You think of a few things you could do: {ways}.",
      "Perhaps you could {ways}."
    ],
    "thing_used": [
      "You use {thing}.",
      "{up:thing} {t:does|do} what {it} {t:was|were} made for.",
      "You had wondered when you would need {thing}. Now.",
      "You take out {thing}, and it is over quickly.",
      "You use {thing} on {second}.",
      "You try {thing} on {second}, and watch closely.",
      "[=drunk] You pull the cork with your teeth and drink. It tastes like an old key.",
      "[=drunk] You drink {thing} in one go, since nobody would want to do it in two.",
      "[=drunk] It burns, it tickles, and then it goes to work.",
      "[=drunk] You hold your nose and drink. It finds its way without help.",
      "[=eaten] You eat {thing}, and there is less of the day in your legs.",
      "[=eaten] You eat {thing} slowly, like somebody who does not know when there will be more.",
      "[=eaten] {up:thing} {t:is|are} gone in six bites, and you look for a seventh.",
      "[=read] You read {thing} aloud, and the last word is hot in your mouth.",
      "[=read] The marks go out one by one as you read them, and then it has happened.",
      "[=lit] You light {thing}, and {it} {t:burns|burn} without fuss.",
      "[=thrown] You throw {thing}, and {it} {t:goes|go} where it should.",
      "[=worn] You put {thing} on, and feel it think about you.",
      "[=set] You set {thing} where it will be of use, and step back.",
      "[=rang/=played/=blown] {up:thing} {t:makes|make} a sound that seems to come from further off.",
      "[night] By the light of what is left of the fire you use {thing}."
    ],
    "read": [
      "You read {thing}.",
      "You read {thing} slowly, with one finger under the words.",
      "You bend over {thing}, and this is what {it} {t:says|say}.",
      "{up:thing} {t:has|have} something to say, and nobody has listened for a while.",
      "You wipe {thing} with your sleeve, and there are words under the dirt.",
      "You read what stands there, and then what stands between.",
      "It is short, and it is quite clear.",
      "Somebody wanted this to be read. You read it.",
      "You spell it out, letter by letter.",
      "{up:thing} {t:is|are} covered with writing, and one part of it matters.",
      "[night] You hold {the:lamp} close to {thing}, and read.",
      "[rain/storm] Your hat goes over {thing}, and your head goes under the hat, and you read.",
      "[again] Once more you read {thing}, in case {it} {t:says|say} something else today.",
      "[old] Whoever wrote this is long dead, and still has something to say.",
      "[in] Down here nobody has read {thing} since the light went out.",
      "You read it once for the words, and once for what they mean."
    ],
    "craft.made": [
      "You have made {thing}, and {it} {t:holds|hold}.",
      "Out of nothing much you have made {thing}.",
      "You put the last piece in, and it is no longer pieces. It is {thing}.",
      "{up:thing} {t:is|are} finished, and {t:looks|look} almost as you had thought.",
      "You hold up {thing} against the light. It will do. It will more than do.",
      "It took a while, a little blood and some spit: {thing}.",
      "There was nothing here this morning, and now there {t:is|are} {thing}.",
      "You made {thing}, and nobody has to know how often you began again."
    ],
    "craft.mended": [
      "You mend {thing}, and the mend is the best part of {them}.",
      "{up:thing} {t:works|work} again. You try {them} twice, for the pleasure of it.",
      "You put {thing} right, and it takes less than the talking about it would have.",
      "{up:thing} {t:is|are} whole, with a scar.",
      "Where {thing} {t:was|were} broken {it} {t:is|are} now the strongest.",
      "You have mended {thing}. The next person will not even notice, and that is praise.",
      "A peg here, a knot there, and {thing} {t:does|do} {its} duty again.",
      "You leave {thing} better than you found {them}, which not many people can say."
    ],
    "craft.set": [
      "{up:thing} {t:is|are} set.",
      "You step back from {thing}, very carefully.",
      "{up:thing} {t:waits|wait} now, and {it} {t:has|have} more patience than you.",
      "You have set {thing}, and you walk round it from now on.",
      "Everything is in place. You wipe out your own footprints last.",
      "You set {thing}, cover {them}, and tell yourself aloud where {it} {t:is|are}."
    ],
    "craft.broken": [
      "{up:thing} {t:is|are} spoiled, and there is a piece left over.",
      "You have broken {thing}. It was one of those that can only be broken once.",
      "{up:thing} {t:comes|come} apart in your hands, and you stand there holding both ends.",
      "It was going so well. {up:thing} {t:is|are} done for.",
      "You hear it crack, and you know at once which part it was.",
      "There were two ways to do it, and {thing} did not survive the other one.",
      "You put {thing} down in a neat row, piece by piece.",
      "It is not {thing} any more. It is firewood, or something like it."
    ],
    "burn.small": [
      "{up:thing} {t:catches|catch} fire at one corner.",
      "{up:thing} {t:burns|burn}, not too much, and just where you want {them} to.",
      "A small flame runs along {thing} and looks about.",
      "{up:thing} {t:smokes|smoke}, then {t:glows|glow}, then {t:burns|burn}.",
      "You hold your hands out to it. {up:thing} {t:gives|give} a good heat.",
      "[nothing] A small fire burns here now, and minds its own business.",
      "[nothing] There is a fire. It crackles, and is content with what it has.",
      "[night] {up:thing} {t:burns|burn}, and the whole place turns red and seems smaller.",
      "{up:thing} {t:was|were} dry, and {t:goes|go} quickly.",
      "A thin line of smoke goes up from {thing}, quite straight."
    ],
    "burn.spreads": [
      "The fire has found {thing} and wants more.",
      "{up:thing} {t:was|were} only the first course.",
      "The fire jumps from {thing} to the next thing, and does not ask.",
      "It was a small fire. It has grown up.",
      "[nothing] There is more for the fire to eat, and it eats fast.",
      "[nothing] It goes along the ground, low and quick, like something that knows the way.",
      "[wind] The wind takes the fire by the hand, and off they go.",
      "[night] The sky is red now, on the wrong side for a sunset.",
      "[town] Somebody shouts for water, and then everybody does.",
      "[wild] The birds leave first, and the hares go past you without a glance.",
      "What burnt nicely in one place now burns in five.",
      "The fire stops being yours."
    ],
    "burn.out": [
      "The fire is out, and the smell stays.",
      "It goes down, it glows, it ticks, and it is over.",
      "{up:thing} {t:has|have} burnt down to something black and light.",
      "There is nothing left to burn, and so it does not burn.",
      "You pour the last of the water over it, and it sighs like somebody sitting down.",
      "Grey ash, warm on top and red underneath, and then only grey.",
      "The fire has gone out, and it is surprising how dark it was all the time.",
      "Where {thing} {t:was|were} there is now a round black place."
    ],
    "begin.land": [
      "This land is called {land}, and the name means “{meaning}”. {landtext} {history}",
      "You are in the land of {land}. In the old tongue that is “{meaning}”. {landtext} {history}",
      "The land is called {land}, said the last sign you saw: “{meaning}”. {landtext} {history}",
      "They call this land {land}, for “{meaning}”. {landtext} {history}",
      "Somebody once wrote “{meaning}” across this land, and it became a name: {land}. {landtext} {history}",
      "The map calls the whole land {land}, and in the old tongue that says “{meaning}”. {landtext} {history}",
      "This land is {land}, or “{meaning}”, if you ask the old people. {landtext} {history}",
      "All of it, as far as you can see, is {land}. It means “{meaning}”. {landtext} {history}",
      "The name of the land is {land}. Whoever gave it the name meant “{meaning}”. {landtext} {history}"
    ],
    "begin.grab": [
      "Within reach of your hand: {thing}.",
      "{up:thing} {t:is|are} close enough to grab.",
      "Nobody is watching {thing}.",
      "One step to your left {t:is|are} {thing}.",
      "Your hand could be on {thing} before anybody turned round.",
      "And there {t:is|are} {thing}, right in front of you.",
      "An arm's length away {t:is|are} {thing}.",
      "For the moment {thing} {t:belongs|belong} to whoever is quickest.",
      "Everybody looks at everybody else, and nobody looks at {thing}.",
      "In the middle of it all {t:is|are} {thing}, forgotten.",
      "You notice {thing}, and that nobody else has noticed.",
      "Something is within your reach: {thing}."
    ],
    "arrive.first": [
      "You come to {place} for the first time.",
      "You have never been here before: this is {place}.",
      "So this is {place}.",
      "{up:place} {p:turns|turn} out to be real, and you are standing in the middle of {p:it|them}.",
      "Your road ends here, or stops for breath: {place}.",
      "{up:place} had been a name until now.",
      "The first you see of {place} is the back, since you have come by the back way.",
      "One more bend, and there {p:is|are} {place}.",
      "You stop, because {place} {p:begins|begin} here, and you like to see where things begin.",
      "There is a stone by the road, and on the stone there is a name. This is {place}.",
      "You have a picture of {place} in your head, and now you can throw it away.",
      "[dawn] The sun comes up on {place} just as you do.",
      "[morning] You reach {place} with the morning, and both of you are fresh.",
      "[noon] It is noon when you come to {place}, and nobody has a shadow to spare.",
      "[afternoon] In the long light of the afternoon you come to {place}.",
      "[dusk] The last light lies on {place}, and you walk into it.",
      "[night town] In the dark you see {place} first by the lamps.",
      "[night wild] It is night, and {place} {p:is|are} a darker piece of it.",
      "[rain/storm] You see {place} through the rain, and {p:it sees|they see} you through the rain.",
      "[fog] The fog opens like a curtain, and behind it {p:is|are} {place}.",
      "[snow] Yours are the first footprints in the snow before {place}.",
      "[wind] The wind pushes you the last hundred steps into {place}.",
      "[heat] The air shakes with heat, and in the shaking {p:stands|stand} {place}.",
      "[cold] With your hands under your arms you come to {place}.",
      "[dust] You shake the road out of your clothes. This is {place}.",
      "[town] You hear {place} first: a dog, a hammer, somebody calling somebody in.",
      "[town] {up:place}, and more people than you have seen for days.",
      "[wild] You are at {place}, and as far as you can see you are the only one who is.",
      "[old] Nobody has come to {place} for a long time, and the grass says so.",
      "[sea] The water changes colour, and that is all that tells you: {place}.",
      "[hurt] On your last legs you reach {place}, and they are both yours.",
      "[tired] {up:place}. You would have been glad of any place, and this is one.",
      "[poor] You arrive in {place} with nothing in your purse but room.",
      "[with] You both stop at the same moment. This is {place}.",
      "[=road/=off] You step off the road, and into {place}.",
      "You had expected {place} further on, and nearly walk past {p:it|them}.",
      "People describe {place} in three words, and leave out everything that you see now."
    ],
    "arrive.again": [
      "You are back at {place}.",
      "{up:place} again, and your feet know every stone of the way.",
      "You come back to {place}, and {p:it has|they have} kept your footprints, more or less.",
      "There {p:it is|they are}, {place}, just where you left {p:it|them}.",
      "You had forgotten the smell of {place}. Your nose had not.",
      "{up:place} {p:looks|look} smaller the second time.",
      "You come round the last bend to {place}, and your step gets lighter.",
      "You have been here before. This time you look up as well.",
      "[dawn] {up:place} {p:is|are} still asleep when you come back.",
      "[morning] Good morning, {place}. You are back.",
      "[noon] At noon, when nobody looks at anybody, you are back at {place}.",
      "[dusk town] The lamps are being lit in {place} when you come back.",
      "[night] You find {place} in the dark without having to ask.",
      "[rain/storm] This time {place} {p:is|are} wet through.",
      "[snow] Somebody has covered {place} in white since you were last here.",
      "[town] Two people in {place} nod to you, and one of them nods as if he meant it.",
      "[town] {up:place}. The dog that barked at you the first time does not get up.",
      "[wild] {up:place} {p:has|have} got on well without you.",
      "[old] The grass at {place} has stood up again since your last visit.",
      "[hurt] In a worse state than when you left, you come back to {place}.",
      "[tired] {up:place} at last. You could sleep standing up.",
      "[rich] Your purse makes a different sound now that you are back at {place}.",
      "[with] “I have been here before,” you say, and point out the best stones of {place}.",
      "You had not planned to see {place} again so soon.",
      "Nothing has changed at {place}, or it is hiding it well.",
      "You know your way about: this is {place}.",
      "The road has brought you back to {place}, as roads do when one lets them.",
      "[town] “You again,” says the first person you meet at {place}, and the second one only nods.",
      "{up:place} {p:does|do} not make a fuss about your coming back.",
      "It is still there: {place}. One is never quite sure.",
      "Your feet turn in at {place} before you have asked them to.",
      "From this side {place} {p:looks|look} different, and it takes a moment until it fits.",
      "[afternoon] The light lies differently on {place} today.",
      "[town] Somebody at {place} has mended a roof since you left, and is proud of it.",
      "[fog] In the fog you know {place} by the smell.",
      "[wind] The same loose shutter bangs at {place}. You had missed it, a little.",
      "[poor] You left {place} without a coin, and you bring it back the same way."
    ],
    "arrive.room": [
      "You step into {place}.",
      "This is {place}.",
      "You put your head in first, and the rest of you follows it into {place}.",
      "Three more steps, and you are in {place}.",
      "You come out into {place}, and your steps begin to sound different.",
      "{up:place} {p:lies|lie} in front of you.",
      "You hold your breath, listen, and go in: {place}.",
      "You pass under a low edge, and straighten up in {place}.",
      "[dark] Your light goes in before you, and finds {place}.",
      "[dark] At first there is only the sound of it. Then your light makes it into {place}.",
      "[hurt] You steady yourself against the wall. This is {place}.",
      "[with] You go in one after the other, and nobody speaks. This is {place}.",
      "The air is different here. You have come to {place}.",
      "You have left the last room behind you, and this one is {place}.",
      "You duck, turn sideways, breathe in, and are in {place}.",
      "One does not walk into {place}. One is suddenly standing in it.",
      "The passage lets go of you, and there {p:is|are} {place}.",
      "You set one foot into {place}, and wait to see whether it minds.",
      "Somebody gave this a name once: {place}.",
      "Your voice, when you try it, comes back different. You are in {place}.",
      "A step down, a step to the side, and you stand in {place}.",
      "You count the ways out first, and then you look at {place}.",
      "[dark] You hold the light up, and then low. It is {place}.",
      "[tired] You come into {place}, and look first for something to sit on.",
      "[again] Another room, another smell. This is {place}."
    ],
    "arrive.room_short": [
      "{up:place} again.",
      "Back in {place}.",
      "{up:place}, once more.",
      "Back through {place}.",
      "Through {place}.",
      "And {place}.",
      "{up:place}, from the other side.",
      "Past {place}."
    ],
    "count.arrive.room_again": [
      "{up:place}, for the {cth} time.",
      "{up:place} again, which makes {c} visits, and nobody has offered you a chair yet.",
      "You are in {place} for the {cth} time, and {p:it has|they have} stopped pretending to be surprised.",
      "Your feet bring you to {place} for the {cth} time, without asking you first.",
      "For the {cth} time, {place}. You could draw {p:it|them} from memory by now.",
      "{up:place}, and this is visit number {c}, if anybody is keeping the book."
    ],
    "count.arrive.room_short": [
      "{up:place}, the {cth} time round.",
      "{up:place} once more, and that makes {c}.",
      "Back in {place}, for the {cth} time.",
      "{up:place}. That is {c} times now."
    ],
    "count.arrive.again": [
      "You come to {place} for the {cth} time, and nobody asks any more where you are from.",
      "{up:place} again, and that makes {c} arrivals. One more, and somebody will give you a key.",
      "For the {cth} time you come to {place}, and for the {cth} time {p:it is|they are} where you left {p:it|them}.",
      "{up:place}, for the {cth} time. The way here is beginning to know your boots."
    ],
    "count.greet.again": [
      "You stand before {whom} for the {cth} time.",
      "{who} {sees|see} you coming for the {cth} time, and {does|do} not trouble to look surprised.",
      "It is the {cth} time that you come to {whom}, and both of you know the way by now.",
      "For the {cth} time, {who}. The two of you are becoming a habit."
    ],
    "count.done.talk": [
      "You leave {whom} for the {cth} time.",
      "You go, for the {cth} time, and {who} {lets|let} you.",
      "For the {cth} time you turn your back on {whom}, which is a kind of trust.",
      "That makes {c} times that you have walked away from {whom}, and {c} times that nobody ran after you."
    ],
    "count.rest.camp": [
      "Your {cth} night on the ground in this land, and the ground has not learned to give.",
      "You make camp for the {cth} time, and your hands do it without you.",
      "Camp number {c}. The stars are the same, and they do not say so.",
      "For the {cth} time you sleep where no roof was ever meant to be."
    ],
    "count.nothing_here": [
      "Nothing, for the {cth} time, and it has not changed its mind.",
      "You look again, which makes {c} times, and find again what is not there.",
      "For the {cth} time there is nothing here, and it is the same nothing.",
      "The {cth} search finds what the others found."
    ],
    "count.look.place": [
      "You look {place} over for the {cth} time.",
      "For the {cth} time you stand and look, and {place} {p:lets|let} you.",
      "You look once more, which makes {c} times, and the place puts up with it.",
      "{up:place}, looked at for the {cth} time, {p:looks|look} back with the same face."
    ],
    "count.leave.out": [
      "You come up out of {place} for the {cth} time.",
      "For the {cth} time {place} {p:lets|let} you go.",
      "Out of {place} again, and that makes {c}. One of you will tire of this first.",
      "{up:place} {p:lets|let} you out for the {cth} time, and {p:keeps|keep} no count. You do."
    ],
    "arrive.told": [
      "{up:place} {p:is|are} as you were told, down to the last stone.",
      "It is all here, as it was described to you. {up:place} {p:has|have} not troubled to be different.",
      "You know {place} already, from the mouth of somebody else, and the mouth was honest.",
      "So this is {place}. Whoever told you of {p:it|them} left nothing out.",
      "{up:place}, just as the tale had {p:it|them}. You look for what the tale forgot.",
      "You have heard {place} described, and now you can check the describer."
    ],
    "warning.known": [
      "You have been warned about this already, and the warning has not gone stale.",
      "The same warning stands, and you walk under it with your eyes open.",
      "You know what is said about this way. It is still being said.",
      "Nothing has happened to make that warning less true."
    ],
    "teller.count": [
      "[=n_back] (That is the {cth} time you walk back through a room today. I say nothing. I only keep the count.)",
      "[=n_back] ({up:c} times now you have turned round down here. The one who dug it needed half as many, but then he knew where he was going.)",
      "[=n_back] (If you had walked straight on instead of back {c} times, you would be out by now, and dry, and nobody would be telling this.)",
      "[=n_back] (Back again. By my count that makes {c}. Moles have married on less acquaintance.)",
      "[=n_road] ({up:c} roads behind you now, and your boots remember every one of them better than you do.)",
      "[=n_road] (That was road number {c}. You see, I like to think that roads are what the land does with its hands when it is nervous.)",
      "[=n_road] (Do you know how far that is, {c} roads laid end to end? Neither do I. Far enough to be missed at home.)",
      "[=n_road] (Your {cth} road. Somewhere a cobbler sits up in bed, and does not know why he is smiling.)",
      "[=n_camp] (Your {cth} night on the bare ground. A bed is a strange idea, when you think of it: a table for people.)",
      "[=n_camp] ({up:c} nights out of doors. The stars have begun to know which side you snore on.)",
      "[=n_camp] (By now {c} fires of yours lie black along the way, and anybody who wished to find you would need only the patience.)",
      "[=n_leave] (That makes {c} people whom you have left standing in the middle of their own lives. Most of them went back to it.)",
      "[=n_leave] ({up:c} goodbyes so far, and not one of them good enough to be kept.)",
      "[=n_leave] (You go again. The {cth} time I stopped being hurt for them.)",
      "[=n_leave] ({up:c} talks, {c} leavings. One day somebody will leave first, and you will stand there and see how it is done.)",
      "[=n_ask] (Your {cth} question. You see, there was once a king who asked only one, and he is still waiting for the answer.)",
      "[=n_ask] ({up:c} questions, and I have counted only the ones that you said aloud.)",
      "[=n_ask] (You have asked {c} times now. Nobody has asked you anything. Do you find that polite of them, or not?)",
      "[=n_ask] (Question number {c}. I would tell you the answer myself, but then what would you need all these people for?)",
      "[=n_lie] (That was lie number {c}. They are lovely, all of them. I should not like to be there when they meet.)",
      "[=n_lie] ({up:c} lies so far, and each of them has gone out into the world to look for work.)",
      "[=n_lie] (Your {cth} lie. Between ourselves, the second was better.)",
      "[=n_steal] ({up:c} times now your hand has gone where it was not asked. It always comes home to you, like a cat with something in its mouth.)",
      "[=n_steal] (Theft number {c}. You take it from somebody, somebody took it from somebody, and at the far end sits a mountain that would like it back.)",
      "[=n_climb] (That is the {cth} thing you have climbed. The ground never said a word against you, and still you do this to it.)",
      "[=n_climb] ({up:c} climbs. Between the hand that holds and the hand that lets go there is a whole life, though a short one.)",
      "[=n_sneak] (The {cth} time you go on tiptoe. Mice have written songs about less.)",
      "[=n_sneak] ({up:c} times you have been nobody. You get better at it, which should worry one of us.)",
      "[=n_force] ({up:c} things so far that you have settled with your shoulder. The shoulder is not the part that was meant to think, but it does its best.)",
      "[=n_force] (The {cth} time you push. The world is very old, and has been pushed by glaciers, and it moves for you out of pure good nature.)",
      "[=n_miss] ({up:c} blows into the empty air. The air has done nothing to you, as far as I know.)",
      "[=n_miss] (That is the {cth} miss. Somewhere a sword-master wakes up and has a bad taste in his mouth.)",
      "[=n_miss] (You have now missed {c} times. I say it with love. It is all right, and it is also {c} times.)",
      "[=n_hit] (Hit number {c}. There is a sound that only you and the thing you hit will ever know. One of you will not tell.)",
      "[=n_hit] ({up:c} blows that landed. It looks easy from here. I sit down when I tell it, you understand.)",
      "[=n_struck] (That is the {cth} time something has found you. You are not hard to find, you see. You are the one who shouts.)",
      "[=n_struck] ({up:c} hits taken. There is more scar on you now than there was cloth on you once, and it keeps out the wind much worse.)",
      "[=n_struck] (The {cth} blow. They hurt sometimes hatefully, sometimes almost kindly, but they hurt all the same.)",
      "[=n_yes] ({up:c} times now you have said yes. The word weighs nothing, and you carry {c} of them up every hill.)",
      "[=n_yes] (Job number {c}. I counted the times you asked what it was really about, and that was the shorter list.)",
      "[=n_done] (That makes {c} things put right, or at least put differently.)",
      "[=n_done] ({up:c} jobs done, and the world, which is some thousands of miles round, tips the width of one hair toward the better side.)",
      "[=n_no] ({up:c} times somebody has told you no. I would keep them, if I were you. A wall can be built out of those.)",
      "[=n_no] (That was no number {c}. You collect them the way other people collect spoons.)",
      "[=n_fell] ({up:c} have fallen to you now. Each of them had a morning once, with milk in it. I only mention it.)",
      "[=n_fell] (The {cth} that you put down. The earth takes them, and says thank you to nobody.)",
      "[=n_run] ({up:c} times you have run now, and {c} times you have lived. Those two numbers know each other well.)",
      "[=n_run] (Your {cth} flight. The brave are remembered, and the quick remember them.)",
      "[=n_one] (A one. Your {cth}. Somewhere there is a die that goes home in the evening and is ashamed.)",
      "[=n_twenty] (A twenty! Your {cth}. There are gods who have been thrown out of heaven for less showing off.)",
      "[=n_nothing] ({up:c} times now you have looked for something and found the place where it is not. That is knowledge too. It is only heavier.)",
      "[=n_nothing] (Nothing again, for the {cth} time. If all your nothings were laid in one heap, you could hide behind it.)",
      "[=n_take] (That is the {cth} thing in your pack. One evening it will all come out on some table, and you will have to explain yourself.)",
      "[=n_take] ({up:c} things picked up so far. The world gets lighter, and you get heavier, and between you it comes out even.)",
      "[=n_place] ({up:c} places have seen your face by now. Two of them would know it again, and one of them wants to.)",
      "[=n_place] (The {cth} place. Behind every door in it somebody is the hero of all this, and you are the stranger who walks by.)",
      "[=n_night] ({up:c} nights since this began. It began with you standing there. I remember it well, you had fewer holes.)",
      "[=n_dark] (That is the {cth} dark room. You could have stayed a baker, you know. Ovens are dark too, but there is bread in them.)",
      "[=n_dark] ({up:c} rooms without a light. They say the first dark was lonely, and so it let somebody strike a spark. You see what came of it.)"
    ],
    "teller.any": [
      "[night] (There are more stars up there than grains in all the bread that was ever baked, and not one of them has asked your name yet.)",
      "[night] (You see, the light of that one star set out before there were eyes. It has come all this way, and you were looking at your boots.)",
      "[night !e3] (At this hour the ones who made the world are said to walk about in it, barefoot, and to be a little embarrassed.)",
      "[hurt] (I should say that you do not look well. I should also say that you have looked worse, and got a very good evening out of it.)",
      "[hurt] (You bleed a little, here and there. It is only the inside coming out to see what all the noise is about.)",
      "[low] (Stay with me now. I have only the one of you, and I am in the middle of a sentence.)",
      "[tired] (You are tired in the bones, where the really old tiredness lives. Your grandmother left it to you, with the spoons.)",
      "[poor] (You have less in your purse now than in your head, and I will leave it to you which of them that insults.)",
      "[rich] (With that much money you could buy a horse, a field and a quiet life, and here you are.)",
      "[with] (They follow you. Have you noticed? You go somewhere, quite wrong, with your chin up, and people come along.)",
      "[with] (There is a string between you all by now. Nobody tied it. It is the only kind that holds.)",
      "[alone] (Nobody sees this but you and me, and I was not there. So be careful how you remember it.)",
      "[alone] (You have started to say “we” when you think. Do not be afraid. There is room.)",
      "[wet] (Rain, you see, is the sea, which has got homesick for the hills. You are only in the way of it.)",
      "[dark] (In the dark every one of us is the same height. I have always found that a comfort, and some have found it an insult.)",
      "[town] (So many people, all of them certain that it is about them. They are quite right, too. That is the trouble with it.)",
      "[wild] (Nobody lives here, people say. They say it with something looking at them out of every bush.)",
      "[old] (Whoever built this meant it to last for ever, and had soup afterwards. Of the two, the soup was finished first.)",
      "[holy] (It is quiet in such places because so many have asked for something here, all at once, for a thousand years.)",
      "[sea] (The sea has eaten more kings than the worm has. It does not count them. It keeps coming back to see if there are more.)",
      "[high] (From up here it all looks as if it had been thought of by somebody. From below it only looks like work.)",
      "[e1] (All this is young still, mind. There are rivers here that have not made up their minds.)",
      "[e1] (Somebody, not far from here, is just now inventing the lid. It will change everything, and nobody will remember who.)",
      "[e2] (They say there is a thread of magic in every stone. I have licked several. I say no more.)",
      "[e2] (There was a time when all this could be done only by hand. People were shorter then, and slept better.)",
      "[e3] (Everything here has a light on it, and every light wants something. Do you remember what it was like to be looked at by the moon?)",
      "[e3] (There are eleven machines in hearing distance, and one of them loves its work. I will not say which.)",
      "[morning] (A new day. Fresh from the oven, not a tooth-mark on it. Look at it well, you will not keep it like that.)",
      "[dusk] (This is the hour between the dog and the wolf, when even honest people have a second shadow.)",
      "[well] (You feel splendid. Do not tell anybody. There are things that wait all their lives for somebody to say that.)",
      "(Is it better to be brave, or to be somewhere else? The question is older than either answer.)",
      "(You do not know it, but a woman three valleys from here has just said your name by mistake, meaning somebody else.)",
      "(I could tell this faster. Then it would be over sooner, and we would both have to go home.)",
      "(A good deal of the world is made of nothing, with a little something at the corners to hold it down. So is most courage.)",
      "(Somewhere a leaf falls, and lands, and changes nothing. I tell you this only because everything else today did.)"
    ],
    "arrive.room_again": [
      "You are back in {place}.",
      "{up:place} again. Nothing has moved but you.",
      "You know this one: {place}.",
      "You go back through {place}, and step over the same stone as before.",
      "Your own footprints meet you in {place}.",
      "It is only {place}. You let your shoulders down.",
      "[dark] You could walk through {place} without a light by now.",
      "Once more {place}, from the other side this time.",
      "This time you know where to put your feet: {place}.",
      "{up:place} {p:looks|look} smaller on the second visit.",
      "You know the smell by now. This is {place}.",
      "You cut across {place} without looking left or right.",
      "Here is {place}, and here is the mark that your heel left.",
      "Nobody has tidied up in {place}. That would only have been you.",
      "You pass through {place} like somebody who lives here and is late.",
      "You find the way back into {place} with one hand on the wall.",
      "{up:place} {p:has|have} kept quiet while you were away, which is all one can ask.",
      "You stop on the edge of {place}, listen, and know all the noises.",
      "That draught again, that corner again: {place}.",
      "You walk through {place} and duck at the right moment, without thinking.",
      "You come into {place} from the back, so to speak.",
      "[dark] Your light has got used to {place}, and so have you.",
      "[with] “This one again,” says one of you. It is {place}.",
      "[hurt] You cross {place} slowly, and hold on to one thing after another.",
      "[tired] Your feet take you through {place}, and you let them.",
      "You left {place} with a plan. You come back with your hands in your pockets.",
      "{up:place} {p:has|have} the look of a host who had just begun to clear the table.",
      "Whatever you were afraid of in {place} an hour ago has shrunk to the size of a stool.",
      "You have crossed {place} often enough to have a favourite side.",
      "You come through {place} so quickly that your shadow has to take the corner on one leg.",
      "The echo in {place} has learned your walk, and does it rather well.",
      "Dust hangs in {place} at the height where you left it.",
      "You greet {place} under your breath, and are glad when nothing greets back.",
      "Two paces, duck, one pace, mind the edge: you could draw {place} from memory, badly.",
      "{up:place} {p:does|do} not ask what you forgot this time.",
      "In {place} you find one thing that you had missed, and it is only a crack, and it is only as long as your arm.",
      "You go through {place} humming, stop humming, and go on through {place}.",
      "[dark] Your knee finds the corner in {place} a heartbeat before you say that you know this one.",
      "[dark] In {place} you let the wall read your fingers, and it lets you by.",
      "[with] Nobody says a word about how often you have now been in {place}. They look at each other instead.",
      "[with] “Left,” say two of you in {place}. “Right,” say the others. You have all been here before.",
      "[hurt] There is a drop of your own blood in {place}, already dry. It points the way.",
      "[tired] You sit down in {place} for as long as it takes to get up again."
    ],
    "arrive.say": [
      "Somebody by the way in tells you how it is.",
      "You ask the first person you meet, and this is what you hear.",
      "An old man on a step has been waiting for somebody to say it to.",
      "You need not ask. You are told.",
      "A woman with a basket stops beside you.",
      "There is always one who will talk.",
      "Two people begin to tell you at the same time, and one of them wins.",
      "“You have not heard?” somebody says, and is delighted.",
      "You take a seat, and with the seat comes the whole story.",
      "A child tells you, and is corrected by a smaller child.",
      "Somebody tells you, out of nothing but good will, and holds on to your sleeve.",
      "You raise your eyebrows at somebody, and the eyebrows are answered."
    ],
    "leave.road": [
      "You set out for {to}, by {road}.",
      "Up, and out, and on.",
      "You take {road} toward {to}.",
      "You turn {dir}, and {to} is somewhere at the end of it.",
      "You pull your bootstraps tight, and go {dir}.",
      "{up:to} lies to the {dir}. So you go {dir}.",
      "Behind you {place} {p:gets|get} smaller, and you look back only once.",
      "You put {place} at your back and the road under your feet.",
      "The first steps are always the longest. You take them, to the {dir}.",
      "[morning] You leave {place} in good time, with the morning still in front of you.",
      "[night] You leave in the dark, which is a good time not to be asked where to.",
      "[rain/storm] It rains. You turn up your collar and go {dir}.",
      "[town] {up:place} watches you go, for as long as it takes to turn a corner.",
      "[wild] Nobody waves. You go {dir}, toward {to}.",
      "[tired] Your feet had hoped for something else. You set out for {to}.",
      "[with] “{up:dir}, then,” and the two of you go.",
      "You have been here long enough. {to} is next.",
      "Off you go, with your pack on one shoulder and bread in your hand.",
      "You look at the sky, find nothing against it, and set out for {to}.",
      "A last look, a deep breath, and {road} takes you.",
      "You count your things, tie your laces, and go {dir}.",
      "The road to {to} begins behind the last wall, and there you are already.",
      "It is time. You take {road}, and it takes you.",
      "There is {road}, and at the end of it there should be {to}.",
      "[noon] You eat something first, and then you set out for {to}.",
      "[afternoon] It is a little late to set out, and you set out.",
      "[dusk] The day is nearly over, and you begin with a road.",
      "[fog] Into the white you go, with one hand in front of you, toward {to}.",
      "[snow] You go {dir}, and the snow writes it down.",
      "[town] Somebody asks where you are off to, and you say {to}, and he whistles.",
      "[again] You take the same road as before. This time you know its tricks.",
      "[hurt] You go slowly, and on the side that hurts less, toward {to}.",
      "Your pack is on, your laces are tied, and {to} is waiting.",
      "You ask your feet what they think of {to}. They have no objection.",
      "{up:place} {p:is|are} behind you, and in front of you there is {road}.",
      "{up:road} it is, then, and {to} at the end of it.",
      "{up:to} lies {dir}, and so {dir} is where you go.",
      "A bird is going the same way, and it will be there first.",
      "You shut whatever can be shut behind you, and leave {place} by {road}.",
      "There is nothing here that you have forgotten, as far as you remember. You go {dir}.",
      "[dawn] It is just light enough to see the road, and you take it.",
      "[heat] With a wet cloth round your neck you set out for {to}.",
      "[cold] Walking is the cheapest fire there is. You set out for {to}.",
      "[wind] The wind is going to {to} as well, and it is in more of a hurry.",
      "[rich] You put your purse on the inside, and set out for {to}.",
      "[poor] Your purse will not slow you down. You set out for {to}.",
      "[far] {up:toward} is where you are going, and {to} is the first piece of the way.",
      "[far] The way to {toward} is a long one. You begin with {to}.",
      "[far] You will see a good deal of road before you see {toward}. First comes {to}.",
      "[far] {up:toward}: you say the name once aloud, tie your boots, and go {dir}.",
      "[far] You pack for more than one night, since {toward} is not round the corner.",
      "[far] Whoever wants to get to {toward} has to begin somewhere. You begin with {road}.",
      "[far] In the long view it is {toward}, and in the short one it is {to}.",
      "[far with] “How far is it to {toward}?” It is as far as it is. You both go {dir}.",
      "[far morning] The whole day is still there, and you will need it, for you are going to {toward}.",
      "[far night] To {toward}, in the middle of the night. There are worse ideas, but not many.",
      "[pathless] There is no road to {to}. You make one, about one boot wide.",
      "[pathless] No path goes to {to}, and so you go without one.",
      "[pathless] You leave on the side where nobody ever leaves, and go {dir}.",
      "[pathless] Nobody has ever thought {to} worth a path. It lies {dir}.",
      "[wild] Behind you it gets as quiet as it was before you came. You go {dir}, toward {to}.",
      "[wild] A bird gives notice that you are leaving. You go {dir}, toward {to}.",
      "You lay your weight into the first hill, and {place} {p:lets|let} go of your heels.",
      "There is {road}, and there are you, and one of you is going to give in first.",
      "You go {dir}. The sky goes with you for a while, and then it has business of its own.",
      "You ask which way to {to}, get three answers, and take the one that did not come with a smile.",
      "You go out {dir} with bread in one pocket and doubt in the other.",
      "{up:to}: somebody walked there first, once, without any road, and never said why.",
      "You set your face to {to}. The rest of you comes along, grumbling.",
      "You take {road}, which was here before you, and before {place}, and will outlast both.",
      "One look at the sky, one at your boots, and {road} has you.",
      "[morning] You are on {road} before the first smoke, and the whole morning is still unspoiled.",
      "[night] You leave by night, like a debt or a bride, by {road}.",
      "[wet] You go {dir}, and the water goes down your neck in the same direction.",
      "[with] You go out {dir}, all of you in step for almost a hundred paces.",
      "[alone] You go {dir} with the best company that could be had on short notice, namely you.",
      "[rich] You go {dir}, and at every step your purse tells the hedges what you are worth."
    ],
    "leave.off": [
      "You leave the road, and the road goes on without you.",
      "You step over the ditch, and from here on there is no road.",
      "The road bends left. You do not.",
      "Grass, stones, and nobody who has walked here before you. You go in.",
      "You turn off, and after ten steps you cannot hear the road any more.",
      "There was no reason to leave the road here, and you do it all the same.",
      "[night] In the dark, and on purpose, you leave the road. Few people do that.",
      "[wild] A bird tells the others that somebody has left the road.",
      "You look at the road, you look at the bushes, and you choose the bushes.",
      "A road is only a suggestion, and you have heard this one out.",
      "You step off to the side, and the nettles are pleased to see you.",
      "Behind you the road gets narrower, and then it is only a line in the grass.",
      "From here on you have to decide about every single step.",
      "[#forest] Between two trees there is room for one, and you take it.",
      "[#marsh] Beside the road it is soft, and it holds on to your boots as you go.",
      "[#hills/#mountain] You change the road for the slope, and the slope has no opinion of you yet.",
      "[day] In broad daylight you leave the road, and nobody is there to ask why."
    ],
    "leave.back": [
      "You turn round and go back the way you came.",
      "You have seen enough. You go back.",
      "Back, then. The way back is always a little shorter.",
      "You turn on your heel, and what was behind you is in front of you.",
      "You walk back over your own footprints, and put your feet in some of them.",
      "You go back, and tell yourself that it is only for the moment.",
      "It was a good idea to come this far, and it is a good idea to go back.",
      "The road is the same in both directions, but the hills are on the other side.",
      "Back it is, and a little faster than you came.",
      "There are days for going on, and this is not one.",
      "You face about, and your shadow has to run to get behind you."
    ],
    "road.on": [
      "The road goes on, and so do you.",
      "You walk, and the land walks past you, a little more slowly.",
      "You count your steps up to a thousand, and then you begin again.",
      "One hill, then the other side of it, and then the next.",
      "You have nothing to do but walk, and you do that well.",
      "You eat while you walk, and drink where it runs.",
      "Your shadow goes ahead of you for a while, and then it falls back.",
      "It is {left} more to {to}, by the look of the hills.",
      "Every mile looks at first like the one before it, and then it does not.",
      "You talk to yourself a little, and are right most of the time.",
      "[dawn] It gets light, and the road turns out to have been going uphill.",
      "[morning] The grass is wet, your boots are wet, and the morning is yours.",
      "[noon] At noon you sit down for as long as a piece of bread lasts.",
      "[afternoon] The afternoon is long, and most of it is road.",
      "[dusk] The road gets paler as everything else gets darker.",
      "[night] You walk by the sound of your own steps, and there is only one pair.",
      "[rain/storm] It rains on the road, and on both sides of the road, and on you.",
      "[wind] You walk bent forward, and when the wind stops you nearly fall over.",
      "[fog] You see ten steps of road at a time, and you take them ten at a time.",
      "[snow] You walk in white, and behind you there is a line that says where you have been.",
      "[heat] You go from shade to shade, and between them you go quickly.",
      "[cold] You walk fast, not to arrive, but to be warm.",
      "[dust] You have the road in your mouth, in your ears and in your boots.",
      "[with] You walk side by side, and nobody has to say anything for an hour.",
      "[tired] You put one foot in front of the other, and have to think about which.",
      "You learn a good deal about gravel.",
      "A mile, and then the next one, which is very like it.",
      "You whistle until your mouth is dry, and then you walk without music.",
      "There is a stone in your shoe, and then there is not. That was the event of the morning.",
      "You make plans while you walk, and by the next bend you have forgotten the best of them.",
      "The land goes up a little, and down a little, and does not hurry.",
      "You get there one step at a time. There is no other way, and you have looked.",
      "You pass where others have passed, and add your feet to theirs.",
      "What was blue and far away gets green and near.",
      "The road and you have got used to each other.",
      "[#forest] You walk under trees, and the light comes down in small coins.",
      "[#forest] The path goes round every tree, politely, and so do you.",
      "[#marsh] You step from tussock to tussock, and the marsh waits for you to miss one.",
      "[#marsh] There is more water in the road than road, and midges in the rest.",
      "[#desert] Sand, and more sand, and one bush that has thought better of it.",
      "[#desert] Behind you the wind is already putting the sand back.",
      "[#hills] Up one side, down the other, and the wind waits for you at the top.",
      "[#hills] The hills lie about like sleeping cattle, and you walk between them.",
      "[#mountain] The path is cut into the rock, and on the left there is only air.",
      "[#mountain] It gets steeper, and the talking stops, though there was only you.",
      "[#coast] The sea breathes on your left all day, in and out.",
      "[#coast] Gulls walk ahead of you on the sand, as if they had been sent to fetch you.",
      "[#plain] The plain is so flat that you see tomorrow evening from here.",
      "[#plain] The grass bows to the wind, and the wind takes no notice.",
      "[pathless] There is no path here, only places where there are fewer thorns.",
      "[pathless] You make your own road, and it is a crooked one.",
      "[pathless] The grass closes behind you, as if you had never come by.",
      "[pathless] You keep the sun on one cheek, and hope that it knows the way.",
      "[pathless] Every few steps you have to decide again, and nobody helps you.",
      "[pathless #forest] You climb over a fallen tree, and behind it lies its brother.",
      "You go on, since nobody has come to tell you not to.",
      "Your feet have found the beat, and the rest of you may think what it likes.",
      "On, and on, and one more hill, which has another hill in its pocket.",
      "You have been walking for so long that standing still would be a decision.",
      "The road lies there like something said long ago, and you repeat it step by step.",
      "You go on. Somewhere ahead is the place where you will be glad that you did, or the other one."
    ],
    "road.turned": [
      "You turn round, and the wind has turned round before you.",
      "You go back. The hill you came down is much steeper from below.",
      "You have changed your mind, and the road does not mind.",
      "Halfway is a good place for thinking again, and you go back.",
      "You turn. The same trees come by, in the other order.",
      "It is no shame to turn round. You say so aloud, and turn round.",
      "You go back, and the stones greet you like people whom one has just said goodbye to.",
      "What you have walked today you walk once more, for nothing.",
      "You stop, think, and point your feet the other way.",
      "It takes courage to turn round, or something that looks very like it.",
      "[rain/storm] You go the other way now, and at least the rain is on the other cheek.",
      "[night] In the dark one direction is as good as another, and you take the one back."
    ],
    "road.lost": [
      "The path divides, divides again, and then it is not a path any more.",
      "You have passed that tree before. It is the same tree, and it looks pleased.",
      "You go straight on, and come out where you went in.",
      "Either the map is wrong, or the land is. You are somewhere between the two.",
      "The sun was on your left. Now it is on your left again, and it should not be.",
      "You follow a stream, since water knows where it is going. This one ends in a bog.",
      "You stop, you look round, and every direction looks back at you in the same way.",
      "[night] In the dark every way is the right one for about a hundred steps.",
      "[fog] The fog has moved the hills about.",
      "[snow] The snow has taken the path away and left you the field.",
      "[with] You both know the way, and you know two different ways.",
      "[again] Lost again. At least you know now what it looks like."
    ],
    "road.there": [
      "{up:to} comes up out of the ground ahead, slowly, from the top down.",
      "The end of the road is in sight, and it has a name: {to}.",
      "That smoke over there is {to}.",
      "You smell {to} before you see it.",
      "You come over the last rise, and there is {to}.",
      "The road gets wider, as roads do when they expect somebody. {up:to} is near.",
      "Your feet have seen it, too, and go a little faster.",
      "[night] There is a light ahead, and then a second one. That is {to}.",
      "You know the last bend by heart before you have reached it: behind it is {to}.",
      "A hundred steps are still to go, and you take them faster than the others.",
      "First a dog, then a fence, then {to}.",
      "You straighten your coat, because {to} can see you now.",
      "You had begun to think that they had moved it. There is {to}.",
      "You put your foot over the edge of {to}, and the road lets go of you.",
      "One can see it from here: {to}, and somebody's washing.",
      "[wild] The path gives out at {to}, and so nearly do you.",
      "[dusk] {up:to} stands black against the last of the light.",
      "[rain/storm] Through the rain something takes shape, and it is {to}.",
      "[tired] You had promised your feet that there would be an end to it. There it is: {to}.",
      "[morning] The sun gets to {to} just before you.",
      "A first roof, or a first stone, comes in sight, and it belongs to {to}.",
      "The road goes over one more hill, for form's sake, and then there is {to}.",
      "You see it before it sees you: {to}.",
      "Your pack knows it, too, and gets lighter: {to}.",
      "That will be {to}. Nothing else would be standing there.",
      "You count the last bends. There are three, and then {to}.",
      "[fog] You are nearly standing on it before you see it: {to}.",
      "[heat] It trembles in the heat, and it might be water, but it is {to}.",
      "[afternoon] The afternoon is not over, and you can already see {to}."
    ],
    "road_event.someone": [
      "{who} {comes|come} toward you. {she} {does}",
      "Somebody is coming the other way. It is {who}, who {does}",
      "You see a dot, then a hat, and then it is {who}. {she} {does}",
      "You are not alone on this road: there {is|are} {who}. {she} {does}",
      "Somebody sits on a stone by the road, and gets up when you come. It is {who}.",
      "{who} {has|have} the same road as you, and {walks|walk} beside you for a while.",
      "You catch up with {whom}. {she} {does}",
      "Two people meet where nobody is. The other one is {who}, who {does}",
      "[night] A light comes toward you, and under the light there {is|are} {who}.",
      "[rain/storm] There is one dry tree on this road, and {who} {is|are} already under it.",
      "[nobody] Somebody comes toward you on the road.",
      "[many] {who} come toward you, and take up the whole width of the road.",
      "Out of the dust ahead {comes|come} {who}.",
      "You hear somebody singing, badly, and then you see {whom}.",
      "At the next bend there {is|are} {who}, with a stone in {her} shoe.",
      "Your road and {whose} road are the same road, for a moment.",
      "{who} {is|are} sitting on a milestone, and {looks|look} as if {she} had been put there.",
      "{who} {lifts|lift} an arm from far off, and you have time to wonder why.",
      "[town] Just outside the last house you meet {whom}.",
      "[dusk] In the last light somebody is still on the road, and it is {who}.",
      "[heat] In the only shade for a mile {sits|sit} {who}."
    ],
    "road_event.danger": [
      "The birds have stopped.",
      "You have the feeling that the road is looking at you.",
      "Something is not right with this stretch of road. You slow down.",
      "There was a noise, and now there is no noise, and that is worse.",
      "You put your hand on what you have for such cases.",
      "This is the kind of place where one walks in the middle.",
      "[night] Something in the dark walks when you walk, and stops when you stop.",
      "[nobody !night] You see it a moment before it is too late to see it.",
      "{who} {is|are} in the way.",
      "{who} {stands|stand} where the road is narrowest, and that is no accident.",
      "You come round the bend, and {who} {comes|come} round it, too.",
      "{who} {has|have} been waiting for somebody, and you are somebody.",
      "[beast] It was not the wind in the grass. It is {who}.",
      "Your feet slow down before your head does.",
      "You know this kind of silence. It has somebody in it.",
      "It is too quiet, and then it is not quiet enough.",
      "You see tracks that go to the road, and none that go away from it.",
      "{who} {is|are} here, and {was|were} not here a moment ago.",
      "Behind you something steps out on to the road, and in front of you there {is|are} {who}.",
      "{who} {rises|rise} out of the ditch, and the ditch was not very deep.",
      "[fog] There is somebody in the fog, and it is not you.",
      "[#forest] A branch breaks, and none of the trees will admit to it.",
      "[#marsh] Something large breathes out, under the water, not far from your boots.",
      "[beast] The ravens go up all at once. Under them {is|are} {who}."
    ],
    "road_event.camp": [
      "There has been a camp here, and the ash is still grey.",
      "Somebody has slept here, and not alone, and not for long.",
      "You find a good flat place, already swept, with stones round the fire.",
      "There are the remains of a camp, and the remains of a supper.",
      "Here one could spend the night. Others have thought so, too.",
      "A ring of stones, a heap of ash, and grass that has not got up yet.",
      "[night] You see a small red glow, and it is a fire that somebody has left to itself.",
      "[rain/storm] Under an overhang the ground is dry, and somebody has left a little wood.",
      "It is getting dark, and here is a place where one could lie down.",
      "The day is over, and the road is not.",
      "You will not get there tonight. You look for a flat piece of ground.",
      "Night comes down on the road, and you are on it.",
      "You see less and less of your feet. It would be time to stop.",
      "There is a hollow here, out of the wind, with dry grass in it.",
      "Others have stopped here before: the ground is black from many fires.",
      "[wild] The first star is out, and it is the only light for miles.",
      "[#forest] Under the fir trees the ground is dry and soft, and almost like a bed.",
      "[snow] In one corner the snow has not got in, and there is room for one.",
      "[with] You both stop at the same moment, and look at the same flat spot.",
      "[tired] Your legs have voted, and they are for staying here.",
      "Three stones and a black spot: somebody has cooked here, and not badly.",
      "The ground is flat here, out of the wind, and nobody's.",
      "Your feet stop here, and have to be asked twice to go on.",
      "[dusk] It is that time of day when any two trees begin to look like a house.",
      "[heat] There is shade here, and water not far off, and the day has been long.",
      "[cold] Your ears are the first to notice that the wind does not get in here."
    ],
    "road_event.sign": [
      "The road has something to tell you today.",
      "Something has happened here, and it has left its mark.",
      "You see it from a good way off, and it does not get any better from near by.",
      "You would not think much of it, if you had not heard of such things before.",
      "People have made a path round it.",
      "This was not here a week ago.",
      "It is a small thing, but it has a smell of something larger.",
      "You stand still and take it in, because it means something.",
      "You find it where the road is narrowest, so that nobody can miss it.",
      "A traveller has put stones round it, and gone on quickly.",
      "You would rather have found something else.",
      "There is no name to it, and you can guess at one.",
      "Two days ago somebody would have laughed at you for asking about it.",
      "It fits in with what people have been saying, and you wish that it did not."
    ],
    "road_event.weather": [
      "The sky takes a hand in the journey.",
      "The weather has its own plans for today.",
      "You feel it first on the back of your neck.",
      "There is no roof for miles, and now you need one.",
      "It comes over the hills, and it comes straight for you.",
      "The light changes, as it does when something is about to begin.",
      "You look up, and wish you had not.",
      "The day had been too good, and now it is putting that right.",
      "A cloud has been following you since morning, and here it catches up.",
      "You button up, bend forward, and go on.",
      "The first of it hits you on the hand, like a coin.",
      "Swallows fly low, cows lie down, and you are the only one who had not known.",
      "Everything goes quiet for a moment, and then it comes."
    ],
    "road_event.helper": [
      "{who} {falls|fall} in beside you, and {knows|know} the way.",
      "{who} {has|have} room on the wagon, and {pats|pat} the board beside {hm}.",
      "{who} {holds|hold} back a branch for you, and then {goes|go} on ahead to hold the next.",
      "Out of nowhere there {is|are} {who}, with a second water bottle.",
      "{who} {says|say} that you once did somebody a good turn, and {walks|walk} with you.",
      "You are on the wrong side of the stream. {who} {shows|show} you the stones.",
      "[nobody] Somebody falls in beside you, and knows the way.",
      "[night] {who} {comes|come} along with a light, and there is room in it for two."
    ],
    "road_event.crook": [
      "{who} {greets|greet} you too warmly for a stranger.",
      "{who} {has|have} a broken wheel and a sad story, and the wheel is less broken than the story.",
      "{who} {knows|know} a short cut, and {is|are} very keen that you should take it.",
      "{who} {asks|ask} whether you are travelling alone, and {asks|ask} it twice.",
      "{who} {smiles|smile} with all {her} teeth, and there are quite a few of them.",
      "[nobody] Somebody greets you too warmly for a stranger.",
      "There is one person on this road who is looking for somebody like you, and it is {who}.",
      "{who} {has|have} something to sell, and {does|do} not want to say where it is from."
    ],
    "road_event.hunter": [
      "{who} {has|have} been on your track since morning.",
      "You look back, and there {is|are} {who}, no nearer and no further than before.",
      "{who} {steps|step} out from behind a tree, and {has|have} your description by heart.",
      "You stop to tie your boot. Behind you, {who} {stops|stop}, too.",
      "Somebody has been asking for you along this road. It is {who}.",
      "[nobody] Since this morning somebody has been on your track.",
      "{who} {calls|call} your name, and {is|are} not a friend.",
      "[night] You put out your fire, and a little way off {who} {puts|put} out {hers}."
    ],
    "road_event.quiet": [
      "Nothing happens for hours, and it happens very evenly.",
      "A hawk stands in the sky, and that is all the news there is.",
      "You meet a flock of sheep. Nobody is with them, and they seem to know the way.",
      "You hum the same four notes all morning, and cannot get rid of them.",
      "A cloud goes the same way as you, but it is not in a hurry.",
      "You cross a stream on three stones, and the third one is wet.",
      "The road goes through a field, and the field smells of bread that is not made yet.",
      "You see a house, far off, with smoke. By evening it is behind you.",
      "A beetle crosses the road in front of you. You let it go first.",
      "You find a good stick, and for an hour you have a good stick.",
      "Two crows argue about something in a tree, and stop until you are past.",
      "Your left boot begins to talk, and then it is quiet again.",
      "You pass a milestone. The number has worn off, so it could be any number.",
      "You think of somebody you have not thought of for years.",
      "A hare sits up, looks at you, and lies down again. You are not important.",
      "You have the wind at your back, for once.",
      "Nobody comes, nobody goes, and the road is a little sorry about it.",
      "[morning] There are spiders' webs across the path, so you are the first one today.",
      "[noon] You sleep for a quarter of an hour under a tree, and dream of walking.",
      "[dusk] Bats come out, one, then two, then too many to count.",
      "[night] The stars are all there. You check the ones you know.",
      "[rain/storm] You learn which of your seams is not a good one.",
      "[fog] You hear a horn, a cow and a river, and see none of them.",
      "[snow] It is so quiet that you can hear the snow come down.",
      "[heat] A lizard shares your shade, and neither of you says anything.",
      "[with] You argue about whether that is an eagle. It flies away, and is not an eagle.",
      "[tired] You walk a good piece of the way asleep, and miss nothing.",
      "A cart has lost an apple, and you eat the evidence.",
      "A dog walks with you as far as the end of its own world, and turns round.",
      "You have been thinking about bread for an hour, and it has not helped.",
      "Far off somebody is chopping wood, and the sound comes a little after the axe.",
      "The road is lined with trees that somebody planted for somebody else's grandchildren.",
      "You throw a stone at a post, and miss, and look round.",
      "A snail is crossing the road. When you come back this way it may have got there.",
      "You say good day to a scarecrow, and notice it only afterwards.",
      "Your water tastes of the bottle, and the bottle tastes of last year.",
      "[wind] Your hat goes on ahead, and waits for you in a ditch.",
      "[cold] Your breath walks in front of you.",
      "[dawn] The day is so new that even the crows speak softly.",
      "[afternoon] You take off one boot, look into it, and put it on again, no wiser.",
      "Nothing happens. It happens slowly, and for a long time, and it is beautiful.",
      "For an hour there is only you, the road, and a small stone that you kick ahead of you like a friend.",
      "You walk, and think of a thing that you said nine years ago, and groan aloud. The larks are very tactful.",
      "A feather lies in the road. You carry it for a mile, and then you give it back.",
      "You meet your own shadow at noon, short and fat and pleased with itself.",
      "The road goes up, for no reason, and comes down again, for no reason, and you do it too.",
      "Far off somebody is hammering. You never find out what, and it stays with you all day.",
      "You pass a tree that has grown through a wheel. One of them was in a hurry."
    ],
    "look.place": [
      "You stop and look properly.",
      "You stand still and let it all come to you.",
      "You look round, once, slowly, like a lamp in a tower.",
      "You take a step back, which often helps.",
      "You look at the place, and then at the ground of it.",
      "This is what there is to see.",
      "[night] You wait until your eyes have made friends with the dark.",
      "[again] You look again, and it has not grown any prettier.",
      "[fog] The fog leaves you a few steps in every direction, and you look at those.",
      "[high] You can see a long way from here, and you do.",
      "You put your hands on your hips, and look at it like an owner.",
      "You begin at the left and end at the left, and in between you have seen it all.",
      "[out] You look long enough for the birds to go on with what they were doing.",
      "[morning] In the morning light you see every blade of grass that there is.",
      "[dusk] You look as long as there is light to look by.",
      "[town] You stand in the way of everybody, and look."
    ],
    "look.sight": [
      "One thing here holds your eye.",
      "You look longer than you meant to.",
      "There is something here that people walk past.",
      "You did not see that at first.",
      "It stands there as if it were nothing much.",
      "What is that? You go a little closer.",
      "Nobody else is looking at it. You are.",
      "It takes you a moment to believe it.",
      "You walk round it once, and it is the same from behind.",
      "Somebody has stopped noticing that, and it must have taken years.",
      "You put your head on one side. It does not help, and it looks better.",
      "You would tell somebody about it, if there were somebody who had not seen it."
    ],
    "look.smell": [
      "You breathe in, slowly.",
      "You shut your eyes and let your nose do it.",
      "You stand with your face in the wind.",
      "Every place has its own, and here it is.",
      "You smell it now that you think of it.",
      "You sniff, like a dog at a gate.",
      "Your nose has been trying to tell you something since you came.",
      "You lift your head, and there it is again.",
      "The wind turns, and brings you the other half of the place.",
      "You could find your way about here in the dark, by this alone.",
      "You breathe out first, and then in, to be fair to it.",
      "It is there before you have thought of smelling anything."
    ],
    "look.custom": [
      "You watch how people do things here.",
      "You do what the others do, and one beat later than they do.",
      "There is a rule here, and nobody has told you. You work it out.",
      "You see somebody do it, then a second one, and then it is clear.",
      "Somebody pulls you gently by the sleeve, and explains.",
      "You nearly get it wrong, and you are looked at. Then you know.",
      "You keep your hands in your pockets until you know what one does with them here.",
      "They have a way of doing it, you have yours, and people look from one to the other.",
      "You ask why they do that. They do not know. They ask why you do not.",
      "You copy an old woman, step by step, and the old woman winks.",
      "It looks odd for about a minute, and then it looks right.",
      "You had been doing it wrong since you came, and everybody was too polite."
    ],
    "look.trouble": [
      "You listen to what they complain about.",
      "Something here is not as it should be, and it does not take long to hear what.",
      "Two people talk about it at the well, and a third one sighs.",
      "You ask nobody. You only stand where people talk.",
      "It lies over the place like a smell.",
      "Everybody here has the same line between the eyes.",
      "You buy something small, and get the trouble along with it.",
      "They stop talking when you come nearer, and then they go on, because it is too large.",
      "You see it in what people do not do.",
      "Somebody has nailed up a board where there was a window.",
      "Three of them tell you that it is nothing. Three is a good many.",
      "You count the shut doors, and there are more than one would expect."
    ],
    "look.trade": [
      "You look at what people work at here.",
      "You can see what they live on by what lies in front of the doors.",
      "You follow the noise to where the work is.",
      "Every place makes something. Here it is this.",
      "Look at their hands, and you know what they do.",
      "You learn what is made here, and what it does to those who make it.",
      "You hear hammers, or looms, or swearing, and go and see.",
      "There are heaps of it, and everybody here steps round the heaps without looking.",
      "You pick one up, turn it over, and are told what it costs.",
      "Half of the place is making it, and the other half is carrying it away.",
      "It gets into the bread, the beds and the songs.",
      "Whoever is not doing it here is mending the tools for it."
    ],
    "look.ways": [
      "You count the ways out.",
      "There is more than one way out of here, and you look at each of them.",
      "You turn round slowly, and look down every road.",
      "You look for the ways on, and find these.",
      "You ask yourself which way you would run. Then you look at the others.",
      "Where do people go from here? You look at the tracks.",
      "From here one can go on, and one can go back.",
      "You look down one road after the other, and shade your eyes.",
      "You stand where the ways part, and let them make their offers.",
      "Every road looks harmless for the first hundred steps. You look at them all.",
      "You turn on your heel like the hand of a compass.",
      "Who goes where from here, you wonder, and why do they walk so fast?",
      "You read the ruts and the footprints, and who has taken which way.",
      "There are the roads, and here are you.",
      "[night] You see only where the ways begin.",
      "[fog] The ways go off into the white, and one has to take their word for it.",
      "[rain/storm] Every way out of here is running with water.",
      "[high] You can see the roads lie there like strings that somebody has dropped.",
      "[in] You feel for the draught, first here, then there."
    ],
    "look.people": [
      "You look at who is here.",
      "You go from face to face, not too long on any of them.",
      "You sit down where you can see everybody, and nobody sees that you do.",
      "You see who talks to whom, and who does not.",
      "There are more people here than you had thought, or fewer.",
      "Some of them look back at you. That is only fair.",
      "[night] It is late, and those who are still up have their reasons.",
      "You learn who is the loudest, and who only has to cough.",
      "The shoes come first. The shoes here have been mended more than once.",
      "Somebody laughs, and you see who does not laugh along.",
      "You count them, and get to a different number twice.",
      "One of them always knows where the others are. You keep an eye on that one."
    ],
    "look.all": [
      "You take it all in, from left to right.",
      "You begin at the edge and work your way to the middle.",
      "You look at everything once, so that you know what is missing later.",
      "You let nothing out, not even the ceiling, if there is one.",
      "You turn once on your heel, and see it all.",
      "You look, you listen, you breathe in.",
      "You take three steps back, and then it fits into one look.",
      "You let your eyes walk about by themselves for a while.",
      "First the large things, then the small ones, then the one that moves.",
      "You look as if you had to draw it from memory tomorrow.",
      "Nothing here is hurrying you, and you do not hurry either.",
      "You put it away in your head, room by room, or tree by tree."
    ],
    "look.hint": [
      "There is more to this place than it shows, and you have an idea where to begin.",
      "Something here does not add up, and now you know which sum it is.",
      "Somebody has let a word slip, and you have picked it up.",
      "You do not have it yet. But you know how one could get it.",
      "It would be a matter of doing the right thing in the right spot.",
      "You get a feeling about this place, and the feeling has a direction.",
      "You hold one end of it now, and the other end is somewhere here.",
      "What you want to know lies a little under the surface, and now you know where to scratch.",
      "Most people would walk past that. You nearly do.",
      "There are places that want to be asked in the right way. This is one.",
      "You see how it could be found, and that is not the same as having found it.",
      "Something has been left out here, and one can see the shape of it."
    ],
    "look.safe": [
      "There is one spot here where nothing would find you.",
      "Every place has one safe corner, and you have found the one here.",
      "If you had to sleep here, you would sleep in one place only.",
      "You look at it as a hunted thing would, and you see where to lie down.",
      "Nobody would think of it, and that is why it is good.",
      "You mark the place in your mind. One never knows.",
      "A cat would lie down there, and cats know.",
      "It has a back, two sides and no draught.",
      "You try it with one shoulder, and it fits.",
      "Even at noon nobody would look there, and at midnight nobody could.",
      "You see it because you are tired, and tired people have an eye for such things.",
      "You would bet your hat on that corner, and sleep under the hat."
    ],
    "detail.thing": [
      "You go up to {thing} and take a good look.",
      "You look at {thing} from close by.",
      "{up:thing} {t:deserves|deserve} a second look, and {t:gets|get} one.",
      "You walk round {thing} once.",
      "From here you can see what {thing} really {t:is|are}.",
      "You squat down in front of {thing}, with your elbows on your knees.",
      "You stand in front of {thing} and take your time.",
      "[night] You hold {the:lamp} to {thing}.",
      "[again] You go back to {thing}. Something about {them} had stayed with you.",
      "[in] You bring your light up close to {thing}.",
      "[rain/storm] Water runs down {thing} while you look.",
      "You put out a hand to {thing}, and then think it better to look first.",
      "You look {thing} over from top to bottom.",
      "You give {thing} the time that nobody else has given {them}.",
      "You run your eyes over {thing}, slowly, like a hand.",
      "There {t:is|are} {thing}, and there is what one sees at the second look.",
      "What {t:is|are} {thing} doing here? You go and see.",
      "You tip your head to one side, and then {thing} {t:makes|make} more sense.",
      "[town] People walk round you while you look at {thing}.",
      "[old] You wipe the moss off {thing}.",
      "[day] You step out of your own light, and look at {thing}.",
      "You take hold of the light with one hand and of your curiosity with the other. This is {thing}.",
      "Your nose is a hand's breadth from {thing}.",
      "Other people walk past {thing}. You stop.",
      "You have all the time that {thing} {t:needs|need}.",
      "Seen from here, {thing} {t:has|have} more to say.",
      "First with the left eye, and then with both, you look at {thing}.",
      "It is always worth looking at {thing} from below.",
      "You kneel down, and your knees tell you what they think of it. In front of you {t:is|are} {thing}.",
      "[again] A second visit to {thing} does no harm.",
      "[night] In the light that you have, you go over {thing} piece by piece.",
      "[wild] There is nobody to laugh at you, and so you put your whole face close to {thing}.",
      "[wind] You hold on to your hat with one hand, and look at {thing}.",
      "As one looks at a cheap horse, so you look at {thing}.",
      "Before you do anything with {thing}, you look at {them} for three slow breaths.",
      "From over there {thing} looked smaller, and less sure.",
      "You come so close that nobody else could get a look at {thing}.",
      "[day] You turn your head until the light falls on {thing} from the side, where it tells more.",
      "[day] There is light enough to see {thing} by, and you do not waste it.",
      "You look first at {thing}, and then at the ground round {them}. The ground often says more.",
      "You let your eyes go past {thing}, and then look back quickly, in case {it} {t:has|have} moved.",
      "Somebody had a reason for {thing}. You go closer, to see whether it is still there.",
      "You had nearly gone past {thing}. Two steps back, and you are in front of {them}.",
      "[wild] A bird watches you looking at {thing}, and seems to have seen it done better.",
      "[wild] It is so quiet out here that you look at {thing} on tiptoe.",
      "You look for the side of {thing} that was not meant to be seen.",
      "One thing at a time, and this time it is {thing}.",
      "You bend over {thing} until your own shadow is in the way.",
      "You look {thing} over from top to bottom, and then from bottom to top, in case it was hiding something on the way down.",
      "You give {thing} the look that you would give a horse, down to the teeth.",
      "Somebody made {thing}, on some morning, with cold hands. You look for the hands.",
      "You look at {thing} for so long that you begin to feel looked at.",
      "You lay one finger on {thing}. Cold. You had expected that, and still.",
      "You read {thing} like a letter that was meant for somebody else.",
      "There is {thing}, and there is what has happened to {them}, and you look at the second."
    ],
    "detail.person": [
      "You look at {whom} a little longer than is polite.",
      "You watch {whom} from the side, where nobody guards {self}.",
      "You see {whom} properly for the first time.",
      "You take a good look at {whom}, and {she} {lets|let} you.",
      "Now that you look for it, you see it.",
      "{who} {notices|notice} that you are looking, and {goes|go} on being looked at.",
      "One learns a lot from the shoes. You begin with the shoes.",
      "[night] The lamp shows you one half of {whose} face, and you guess the other.",
      "[sour] {who} {does|do} not like to be looked at. You look.",
      "[again] There is something about {whom} that you missed before.",
      "You begin at the hat, and go down slowly.",
      "People are easiest to read when they think that you are looking past them.",
      "You let your eyes rest on {whom}, as if it were by chance.",
      "{who} {has|have} two sides, like everybody, and you walk round to the other one.",
      "The face says one thing. You look at the hands.",
      "You look for what {who} {would|would} rather have covered up.",
      "[kind] {who} {turns|turn} a little, so that you can see better.",
      "[day] In this light {who} {has|have} nowhere to hide a wrinkle.",
      "[person] Something about {her} coat tells you more than the coat was meant to."
    ],
    "weather.turns": [
      "The weather turns. {weather}",
      "{weather}",
      "You look up. {weather}",
      "Something in the air is different. {weather}",
      "{weather} You pull your collar up, to be ready.",
      "You had just got used to the weather. {weather}",
      "The light changes first. {weather}",
      "{weather} The birds knew it before you did.",
      "You smell it before you see it. {weather}",
      "Somebody has changed the sky while you were busy. {weather}",
      "The day puts on another coat. {weather}",
      "{weather} It was not like that an hour ago.",
      "You hold out your hand, and look at it. {weather}",
      "The sky has thought again. {weather}",
      "{weather} You had left the house for something else.",
      "You feel it on the back of your hands first. {weather}",
      "{weather} Somewhere a door that was open is shut."
    ],
    "weather.dawn": [
      "The dark gets thin at one edge. It is dawn.",
      "A cock crows, too early, and is right in the end. Dawn.",
      "It gets grey, then pink, and then you have to admit that it is day.",
      "The first light comes in low, and finds every stone.",
      "Somewhere somebody lights a fire. It is dawn.",
      "Things get their colours back, one after another: first the red ones.",
      "Dawn, and the dew has got into everything.",
      "The night packs up, and leaves one star behind.",
      "A grey line stands in the east, and gets thicker.",
      "The first bird tries one note, and waits to see whether anybody minds. It is dawn.",
      "It is light enough to see that you are cold.",
      "Night has a hole in it, low down in the east, and the day comes in through that.",
      "The stars go out from the left to the right. It is dawn.",
      "Dawn comes, and shows you what you have been standing in.",
      "You can tell a dog from a wolf again, and it was a dog.",
      "The dark goes back into the cellars. It is dawn."
    ],
    "weather.morning": [
      "It is morning.",
      "The sun is up, and so is everybody with a cow.",
      "The morning has begun, and it smells of wet grass and smoke.",
      "The day is still new, and nothing has gone wrong in it yet.",
      "It is morning, and shadows are long and point the way you came.",
      "Shutters open, somebody sings badly. It is morning.",
      "The mist goes up out of the low places, and it is a proper day.",
      "It is the hour when everybody has just been going to begin.",
      "The day has got its boots on.",
      "Smoke goes straight up from the first chimneys. It is morning.",
      "Everything has an edge again. It is morning.",
      "Cows are driven out, children are driven out, and it is a proper morning.",
      "The sun has got as far as your knees.",
      "Now it is morning, even for those who do not hold with it."
    ],
    "weather.noon": [
      "Your shadow has crept under your feet. It is noon.",
      "It is noon, and even the flies sit down.",
      "The sun stands straight up there and does not know which way to go.",
      "Noon. Whoever can sits down, and whoever has eats.",
      "There is no shade left but what you bring with you. It is noon.",
      "Half the day is behind you, and you wonder where.",
      "You are standing on your own shadow. It is noon.",
      "The day stops for breath, right at the top.",
      "Dogs have gone to lie under carts. It must be noon.",
      "Noon: whoever has a hat is glad of it.",
      "Somebody rings something, and everybody goes to eat.",
      "The light comes straight down, and leaves nothing to be guessed at.",
      "It is noon. Nobody has ever begun anything at noon."
    ],
    "weather.afternoon": [
      "The shadows begin to stretch. It is afternoon.",
      "It is afternoon, and the light has turned to honey.",
      "The day has gone over the top, and rolls down the other side.",
      "It is the slow part of the day, when bees get lost.",
      "Afternoon. Somebody is asleep with a hat over the face.",
      "The sun has begun to look for a place to go down.",
      "By now the sun has crossed over to the other side of the road.",
      "Your shadow comes out from under you, and has a look at the east.",
      "It gets later without anybody having done anything about it.",
      "This is the hour when people say that they will do it tomorrow.",
      "The light comes in from the side now, and makes everything look better than it is.",
      "Afternoon, and the flies have begun to fly slowly.",
      "Half of the day's work is done, and it is the better half."
    ],
    "weather.dusk": [
      "The colours go out, one after another. It is dusk.",
      "Swallows go to bed, bats get up, and for a moment they share the sky.",
      "It is dusk, and everything a little way off could be something else.",
      "The sun goes down like somebody leaving a table: slowly, and then all at once.",
      "Lamps are lit where there are lamps. It is dusk.",
      "Dusk: the grey hour, when every bush is thinking of being a person.",
      "The day has been folded up, and only the edge still shows.",
      "The air gets cold from the ground up. It is dusk.",
      "Your shadow has got so long that you no longer know the other end of it.",
      "A last piece of light lies on the highest thing there is, and then on nothing.",
      "The hens go in by themselves. It is dusk.",
      "White things stay white a little longer than the rest. It is dusk.",
      "One can still see, but one can no longer read.",
      "The day goes, and leaves the door open behind it.",
      "Everybody walks a little faster. It is dusk.",
      "Somewhere somebody calls a child in, twice, and then by all its names."
    ],
    "weather.night": [
      "It is night.",
      "The last light has gone, and the dark comes out from under the trees.",
      "Night, and the stars come out to see what has happened.",
      "It is so dark now that you see better with your ears.",
      "It is night, and whatever sleeps by day is getting up.",
      "The moon looks at you round the edge of something.",
      "It has become night while you were doing something else.",
      "Everything that was near is far away now, and the other way round.",
      "Lamps go out one by one, and then only yours is thinking.",
      "Night has come, on foot, from the east.",
      "You can hear an owl, and it can hear you.",
      "Colours are no longer to be had. It is night.",
      "The dark has come right up to you, and it is not going to ask.",
      "What was a bush by day is something with elbows now. It is night.",
      "The ground is colder than you are now. It is night.",
      "The stars are out, more of them than anybody needs.",
      "Doors are bolted, dogs are let out. It is night.",
      "There is a moon, or there will be, once it has got over that hill.",
      "Far off somebody calls somebody home, and then it is night.",
      "You look down, and your hands have gone grey. You look again, and they have gone.",
      "The night comes up from the ground, not down from the sky. You had always been told it wrong.",
      "Night. Every window that had a light in it is sorry for you, and none of them opens.",
      "It gets dark slowly, and then all at once, like most things.",
      "The stars are where they were left. It is you that has turned.",
      "Now is the hour when a tree and a man standing still are the same thing.",
      "The day folds itself up, small and smaller, until it fits under a door.",
      "An owl asks who. You are too tired to go into that.",
      "The night has no colour of its own, and borrows one from everything you were afraid of as a child.",
      "Out there somebody walks with a lantern, and you will never know who, and that is all there was of them.",
      "It is so quiet that you hear the dark arrive."
    ],
    "wait.short": [
      "You wait.",
      "You wait a little, and nothing comes of it, and that was the plan.",
      "You let some time go by. It goes by without looking at you.",
      "You sit down, count the clouds, and get up again.",
      "You stand about for a while, like somebody who is meeting somebody.",
      "You wait for {time}. It is quite easy, if one does nothing else.",
      "You do nothing for a while, and do it properly.",
      "You watch an ant carry something home.",
      "[night] You wait in the dark, and the dark waits with you.",
      "[rain/storm] You wait under what shelter there is, and listen to it.",
      "[town] You wait, and people go by, and some of them go by twice.",
      "[in] You stand still and listen to the drip.",
      "[again] You go on waiting. You are getting better at it."
    ],
    "wait.long": [
      "You wait for {time}, and the shadows move over to the other side.",
      "You wait a long time.",
      "You wait so long that a bird has stopped being afraid of you.",
      "When you look up again, it is {time} later. You know every stone here now.",
      "You wait, you doze, you wake up, and it is still the same place.",
      "It is a long wait, and you have had shorter winters.",
      "[night] You wait most of the night, and hear it strike every hour but one.",
      "[town] After a while somebody asks you whether you work here.",
      "[wild] You wait, and the things that live here begin to walk round you.",
      "You sit there until your legs have forgotten what they are for.",
      "You have had time to count the stones, and to give the large ones names.",
      "After {time} of waiting you are part of the view."
    ],
    "seen.caught": [
      "{who} {has|have} you by the collar.",
      "A hand comes down on your arm, and it belongs to {whom}.",
      "{who} {stands|stand} behind you, and {has|have} been standing there.",
      "“And what is this?” {says}. It is you.",
      "{who} {has|have} caught you, red to the elbows.",
      "You turn round, and there {is|are} {who}, very close, and very interested.",
      "{who} {takes|take} hold of your sleeve, and {does|do} not let go of it again.",
      "You have half a sentence ready. {who} {is|are} waiting for the other half.",
      "There is no way to make this look like something else. {who} {has|have} seen all of it.",
      "[night] A light falls on you, and behind the light stands {who}.",
      "[beast furry] Your coat is in {whose} mouth, and {she} {pulls|pull}.",
      "[many] They are all round you, and all of them are looking.",
      "[nobody] Somebody has you by the collar.",
      "[again] “Again,” {says}, and {does|do} not let go.",
      "{who} {looks|look} at your hand, and your hand has no explanation.",
      "“I can wait,” {says}, and {holds|hold} you by the belt.",
      "It is too late to look innocent, and you try it all the same.",
      "You straighten up, and your nose is level with {whose} buttons.",
      "{who} {has|have} come up behind you as quietly as you had hoped to go.",
      "You are caught, and {who} {is|are} already looking pleased about it.",
      "Your heart stops, and {who} {has|have} not even raised {her} voice yet.",
      "“Well, well,” {says}, and both of the wells are for you.",
      "You drop what you are doing. It makes a noise, as if it wanted to be found with you.",
      "{who} {steps|step} on your foot, and {stays|stay} there.",
      "There is a short silence. In it you and {who} understand each other completely.",
      "[town] By the ear, like a schoolboy: that is how {who} {holds|hold} you, and people are watching.",
      "[wild] You would not have thought that anybody would come by here. {who} {has|have} come by.",
      "[in] {who} {holds|hold} the light, and you are what it shines on.",
      "[rain/storm] You had listened for steps, and heard only rain. {who} came in the rain.",
      "[sour] {who} {says|say} that {she} {has|have} always known it.",
      "[kind] {who} {looks|look} more sad than angry, and it is hard to look at.",
      "[beast !furry] {who} {has|have} hold of you, and you would rather not know with what."
    ],
    "seen.noticed": [
      "{who} {has|have} seen you, and {is|are} thinking about it.",
      "{who} {turns|turn} {her} head, and there you are, in the middle of the picture.",
      "Two eyes have found you, and both of them belong to {whom}.",
      "{who} {looks|look} at you, then at what you are doing, and then at you again.",
      "You feel it on your skin before you see it: {who} {is|are} looking at you.",
      "{who} {stops|stop} chewing.",
      "You have been noticed by {whom}, and one cannot take that back.",
      "{who} {says|say} nothing, and {follows|follow} you with {her} eyes.",
      "[beast furry] {whose} ears go up, and then {her} head, and then the rest.",
      "[night] You see {her} eyes first, two small lights at the wrong height.",
      "[many] One of them nudges the other. {who} have seen you.",
      "[nobody] Somebody has seen you.",
      "For one breath longer than one looks at nobody, {who} {looks|look} at you.",
      "You had been part of the wall. {who} {has|have} just noticed that the wall breathes.",
      "{who} {nudges|nudge} the air beside {hm}, as if somebody stood there.",
      "Your eyes meet {hers}, and they had not been invited.",
      "{who} {puts|put} down what {she} {has|have} in {her} hand, slowly.",
      "{who} {has|have} marked you. You can feel it, like a chalk cross on the back.",
      "You scratch your neck, look at the sky, whistle. {who} {goes|go} on looking.",
      "You are not caught. You are only remembered.",
      "{who} {tilts|tilt} {her} head, and {files|file} your face somewhere.",
      "[town] Somebody says something to somebody, and {who} {looks|look} up.",
      "[in] Your shadow has got ahead of you, and {who} {has|have} seen it.",
      "[sour] {who} {has|have} been waiting to see you do something. Now {she} {has|have}.",
      "[wild] There is nobody else out here to look at, and so {who} {looks|look} at you.",
      "{who} {stops|stop} humming, right in the middle.",
      "The back of your neck gets warm. {who} {is|are} looking at it.",
      "{who} {sees|see} you, {looks|look} away, and {looks|look} back. The second look is the longer one.",
      "You make yourself smaller, and {who} {watches|watch} you do it.",
      "There are people who notice nothing. {who} {is|are} not one of them.",
      "{who} {has|have} turned {her} chair a little, and now you are in front of it.",
      "[beast furry] {who} {lifts|lift} {her} nose, and the nose points at you.",
      "[night] A shadow has turned its head, and it is {who}.",
      "[person] {who} {asks|ask} nothing, and you can hear {hm} not asking.",
      "[town] {who} {begins|begin} to count the people here again, and {gets|get} to one more.",
      "[again] It is the second time that {who} {has|have} seen you do that.",
      "[beast !furry] Something in {whom} has turned toward you, and it stays turned."
    ],
    "seen.shout": [
      "{who} {shouts|shout}, and it is a good, loud voice.",
      "“Here!” {shouts}, and {means|mean} you.",
      "{who} {takes|take} a deep breath, and then everybody knows.",
      "{who} {calls|call} out, and doors open that you had thought were empty.",
      "You put a finger to your lips. {who} {does|do} not believe in fingers.",
      "The shout goes round the place once, and comes back with people.",
      "{who} {has|have} the voice of somebody who calls cattle, and {uses|use} it.",
      "{who} {screams|scream}, one long high note, with you in the middle of it.",
      "[beast furry] {who} {throws|throw} back {her} head and {tells|tell} the whole neighbourhood.",
      "[nobody] Somebody shouts, in a good, loud voice.",
      "{who} {shouts|shout} your description. It is not flattering, and it is correct.",
      "You had one second to be gone. It has been used up by the shouting.",
      "{who} {beats|beat} on something that rings.",
      "“Thief!” is what {who} {shouts|shout}, or something of that length.",
      "{who} {has|have} lungs, one has to give {hm} that.",
      "A dog joins in, then a second one, and {who} {conducts|conduct}.",
      "{who} {calls|call} for help, though you are the one who needs it.",
      "You hear your own hat being described to the whole of {here}.",
      "{who} {does|do} not stop to breathe, and that is a gift.",
      "[town] Windows open. {who} {points|point}, and every window looks where {she} {points|point}.",
      "[night] {who} {shouts|shout} into the dark, and the dark fills up with lamps.",
      "[in] In here a shout goes on for a long time, and it has your name in it.",
      "[wild] The hills shout it back, and so now there are several of {whom}.",
      "It begins low and ends high, and it is {who} who {makes|make} it.",
      "“Hey!” {shouts}. It is short, and it is enough.",
      "{who} {shouts|shout} for three people by name, and all three of them have big voices as well.",
      "You would like to say that it is a mistake. Nobody could hear you.",
      "{who} {claps|clap} two pans together, or something that sounds like it.",
      "[in] The walls take the shout, and pass it on from room to room.",
      "It is your name that {who} {shouts|shout}, or something very like it.",
      "[beast !furry] {who} {makes|make} a sound that has no business coming from a living thing."
    ],
    "trap.seen": [
      "You see it one step before it sees you.",
      "Your foot stops in the air. You put it down somewhere else.",
      "There is something here that is waiting for a foot, and it is not getting yours.",
      "It is well made, and well hidden, and you are in luck.",
      "You look at the ground, for no reason, and there is a reason.",
      "Whoever made this knew how people walk. You have just walked differently.",
      "You throw a pebble at it. The pebble will not be found again.",
      "It would have been the next step.",
      "A straight line, where nothing else is straight. You stop.",
      "Too clean, too flat, too easy. You go down on one knee and look.",
      "[night] You feel it with the tip of your boot, and take back the boot.",
      "[with] You hold out an arm, and both of you stop.",
      "[again] You have seen one of these before, from inside."
    ],
    "trap.sprung": [
      "You hear a click under your foot.",
      "Something gives, by the width of a finger, and you know at once.",
      "You think: that stone was loose. It was.",
      "There is a small sound, quite friendly, and then a large one.",
      "It has waited for years, and it has waited for you.",
      "It works, and one has to say that it works very well.",
      "Your foot is quicker than your eye, this one time.",
      "You step on it with your whole weight, as if to help.",
      "Nothing happens. Then everything happens that was meant to.",
      "It is an old trap, and it has kept its good health.",
      "[night] You find it in the dark, with your leg.",
      "[with] “Careful,” you say, and that is when you step on it.",
      "[hurt] You were looking at your bandage, and not at the floor."
    ],
    "trap.turned": [
      "You turn it round, so that it waits for somebody else.",
      "It takes only a small change. Now it bites in the other direction.",
      "You set it again, a step further on, where others will come from.",
      "You leave it as it is, and move the only safe way round it.",
      "Whoever put it here will find it again, and will not be pleased.",
      "You bend the good end toward them, and cover your work.",
      "It was theirs. Now it is yours, and it looks exactly the same.",
      "You make one knot less in it, and that changes whom it likes."
    ],
    "trap.stopped": [
      "You take it apart, and it lies there like any other rubbish.",
      "You wedge it with a stone, and it can wait as long as it likes.",
      "It goes off, slowly, under your hand, and it bites only air.",
      "There. It is only wood and string now, and bad intentions.",
      "You let the weight down by itself, and everything in you goes down with it.",
      "You take out the piece that matters. The rest does not know it yet.",
      "It is harmless now, and you walk over it twice, for the pleasure of it.",
      "You put your foot where it must not be put, and nothing happens. Good.",
      "You keep one piece of it, to show to people who doubt you.",
      "A long breath, a small twist, and it has forgotten what it was for."
    ],
    "noise.heard": [
      "That was heard.",
      "Somewhere in here something has lifted its head.",
      "The sound goes on ahead of you, round two corners, and is not alone when it stops.",
      "You stand still. Far off something else has stopped, too.",
      "It was not loud, but it was the only sound there was.",
      "The walls pass it on, from one to the next.",
      "What lives here knows now that there is one more of you than there was.",
      "That sound will arrive before you do.",
      "You hold your breath, and hear that others are holding theirs.",
      "[again] That is the second time. Nobody takes the second time for the wind.",
      "[dark] In the dark a small noise is as good as a lamp.",
      "One noise like that is an accident. You hope that they think so.",
      "You wish that you could take that sound back.",
      "Something small runs away, and something large does not.",
      "There is a pause, of the kind in which somebody is listening.",
      "The echo comes back, and it has not come back alone.",
      "You put your foot down more softly now. It is a little late for that.",
      "[with] You look at each other. It was the other one."
    ],
    "noise.loud": [
      "That was heard everywhere.",
      "It rolls through the whole place, and dust comes down from things.",
      "If anybody in here was asleep, they are not asleep now.",
      "It would have been simpler to write to them.",
      "The echo tells everybody, and then it tells them again.",
      "Everything stops. Then a good many feet begin.",
      "You have just introduced yourself to the whole place.",
      "Somewhere a voice calls out, and another one answers it, and neither of them is yours.",
      "They know where you are. You could not have told them better.",
      "[again] By now they could find you with their eyes shut.",
      "[in] The sound goes down, and down, and something down there turns over.",
      "You wait for it to be over, and it is not over for quite some time."
    ],
    "noise.quiet": [
      "It gets quiet again, and stays quiet.",
      "Whatever was listening has gone back to what it was doing.",
      "You wait, and nothing comes, and after a while nothing is all there is.",
      "They have looked, they have found nobody, and they have sat down again.",
      "The place forgets you, a little.",
      "You hear a drip, and nothing else, and it is the best sound of the day."
    ],
    "hazard.warning": [
      "The ground here is about to do something.",
      "Everything that lives here has just left. You have not.",
      "You feel it in your teeth first.",
      "Nature clears its throat.",
      "One should be elsewhere now, and the animals already are.",
      "It begins as such things begin: quietly, and at the edges.",
      "Your feet know it before you do, and they want to go."
    ],
    "hazard.comes": [
      "And now it comes.",
      "There is no more time to have been cleverer.",
      "It does not care who you are. It has a long way to go, and you are on it.",
      "You see it, and then you do what one does: you run, and choose the direction later.",
      "It is here, and everything else has stopped being important.",
      "You had a warning. This is what it was about.",
      "It is much larger than the warning."
    ],
    "light.lit": [
      "You have light, and the dark steps back as far as the walls.",
      "There is a circle now, and you are in the middle of it.",
      "You see your own hands again. They are dirtier than you thought.",
      "It gets light, and three things that were monsters are a heap of stones.",
      "Your shadow jumps up behind you and stays there.",
      "The flame stands up, looks round, and decides to stay.",
      "Now you can see, and so can everybody else.",
      "You hold it high, and the ceiling is further away than you had hoped.",
      "[night] One small light, and the whole night comes to look at it."
    ],
    "light.low": [
      "Your light burns low.",
      "Your circle of light has become smaller by a step.",
      "There is less and less to see, and it gets browner.",
      "The flame has begun to look for something to hold on to.",
      "You tilt it, you shake it, you look in. There is not much in there.",
      "You could still count to a few hundred by it.",
      "Things at the edge of the light begin to move again, or seem to.",
      "It will not last for the way back, if you go much further."
    ],
    "light.out": [
      "Your light goes out.",
      "One last flicker, and you are alone with your ears.",
      "It is dark. It is the kind of dark that touches your face.",
      "The light goes, and the sounds come nearer.",
      "You hold up your hand, and it is not there.",
      "It sinks, it glows, it is gone, and the red point stays in your eye for a while.",
      "Now you see as much with your eyes shut, and that is somehow better.",
      "There goes the light, and with it the corners, the way, and your feet."
    ],
    "impossible.gone": [
      "It is gone, and the place where it stood is all there is.",
      "You reach for it, and there is only the mark it has left.",
      "That was here once. It is not here now.",
      "{up:thing} {t:is|are} gone. You look twice, and {it} {t:is|are} gone twice.",
      "There was one, and there is none any more.",
      "Too late for that: it is not there any longer.",
      "You would need it to be here, and it has left.",
      "What you want to do that with has been taken away already."
    ],
    "impossible.not_here": [
      "There is no such thing here.",
      "You look round for it, and there is none.",
      "That would work somewhere else, where there is one.",
      "Not here. You look twice, to be sure.",
      "You can think of it as hard as you like, it is not here.",
      "There is a good deal here, and that is not part of it.",
      "This place has never had one of those.",
      "You would first have to find one."
    ],
    "impossible.too_far": [
      "It is too far away for that.",
      "Your arm ends long before it does.",
      "You would have to be closer, by quite a few steps.",
      "From here you can only look at it.",
      "You stretch, and there is still a lot of air in between.",
      "You would need to go there first."
    ],
    "impossible.no_thing": [
      "You do not have the thing for it.",
      "You go through your pack, and it is not in there.",
      "It would take a tool, and you have two hands and good will.",
      "With what? You turn your hands over. They are empty.",
      "You would need something for that, and you do not have the something.",
      "Not with your bare fingers."
    ],
    "impossible.no_coins": [
      "You do not have the money.",
      "You look into your purse, and it looks back.",
      "It costs more than you have, and you count to make sure.",
      "You are short, and nobody here gives anything on trust.",
      "Your purse is too light for that.",
      "For that you would have to earn something first, or find it."
    ],
    "impossible.dead": [
      "The dead do not answer.",
      "{who} {is|are} dead, and that is the end of that.",
      "It is too late for that. {who} {is|are} past talking.",
      "You can say it, but there is nobody left to hear it.",
      "You look at {whom}. No.",
      "{who} will not do that any more, nor anything else."
    ],
    "impossible.sea": [
      "There is only water that way.",
      "You could walk that way for about three steps.",
      "That way lies the sea, and it goes on being the sea.",
      "You would need a boat, and you are standing here in shoes.",
      "The land has come to an end in that direction.",
      "Water, and behind it more of it. Not on foot."
    ],
    "impossible.blocked": [
      "You cannot get through there. Not as it is.",
      "It is blocked, and you would have to do something about that first.",
      "You get as far as what is in the way, and it stays in the way.",
      "First that would have to be moved.",
      "There is a way, and there is something on it.",
      "You go up to it, look at it, and come back."
    ],
    "impossible.asleep": [
      "{who} {is|are} asleep, and {hears|hear} nothing of it.",
      "You say it, and {who} {snores|snore}.",
      "{who} {sleeps|sleep} like a stone, a stone with its mouth open.",
      "One would have to wake {whom} first.",
      "Not now. {who} {has|have} gone where nobody can ask {hm} anything.",
      "[nobody] They are asleep, every one of them."
    ],
    "impossible.no_sense": [
      "You think it through to the end, and it has no end.",
      "That does not go together, however you hold it.",
      "You try to picture it, and the picture falls apart.",
      "You are not sure yourself how you would begin with that.",
      "It would have to be a different kind of thing for that.",
      "You stand there with your hands half raised, and lower them again.",
      "One cannot do that with this. You have looked at it from all sides.",
      "The words are all right. It is the world that does not have that."
    ],
    "impossible.mine": [
      "You have it already.",
      "You look for it, and it is in your own pocket.",
      "You cannot take what you are carrying.",
      "It is yours. It has been yours for some time.",
      "You pat your pack. It is in there.",
      "You would only be robbing yourself."
    ],
    "impossible.not_now": [
      "Not now.",
      "There is something else that has to come first.",
      "It is a good idea for another moment.",
      "You have no hand free for that just now.",
      "This is not the time, and something here is making that very clear.",
      "Later, if there is a later."
    ],
    "frame.instead": [
      "You could {instead}.",
      "But you could {instead}.",
      "What you could do is {instead}.",
      "It would be possible to {instead}.",
      "Perhaps {instead}?",
      "There is still this: you could {instead}."
    ],
    "hurt.blow": [
      "It costs you {num} {n:Health Point|Health Points}.",
      "{who} {hits|hit} you, and {num} {n:Health Point|Health Points} {n:is|are} gone.",
      "You take it on the shoulder, and it takes {num} {n:Health Point|Health Points} along.",
      "You see it come, and it comes all the same: {num} {n:Health Point|Health Points} lost.",
      "It lands. You are {num} {n:Health Point|Health Points} shorter, and wide awake.",
      "For a moment there are two of everything. Then there is one again, and it hurts: {num} {n:Health Point|Health Points} lost.",
      "{num} {n:Health Point|Health Points}, and a sound that you did not mean to make.",
      "{who} {finds|find} the gap between two ribs, and {num} {n:Health Point|Health Points} {n:goes|go} out through it.",
      "[scratch] It is a scratch, and it has a number: {num}.",
      "[scratch] It hardly breaks the skin. {num} {n:Health Point|Health Points}, and a hole in your sleeve.",
      "[deep] Something in you goes quiet. That was {num} {n:Health Point|Health Points}, all at once.",
      "[deep] It goes in deep, and the ground comes a good deal closer: {num} {n:Health Point|Health Points} lost.",
      "[low] You are still standing, and that is all you are doing. {num} {n:Health Point|Health Points} less.",
      "[low] You have {hp} {n:Health Point|Health Points} left, and you can feel each of them.",
      "[nothing nobody] You are hurt."
    ],
    "hurt.fall": [
      "You fall, and the ground takes {num} {n:Health Point|Health Points}.",
      "You come down on everything at once. {num} {n:Health Point|Health Points} lost.",
      "It is not the fall, they say. It is the last bit of it, and it costs {num} {n:Health Point|Health Points}.",
      "You land, and it is a while before you know which way up. {num} {n:Health Point|Health Points} lost.",
      "You count your arms and legs. They are all there, and they all complain: {num} {n:Health Point|Health Points} lost.",
      "On the way down you hit most of what there is to hit. {num} {n:Health Point|Health Points} lost.",
      "[scratch] You sit down harder than you meant to, and it costs {num}.",
      "[deep] The air goes out of you, and {num} {n:Health Point|Health Points} {n:goes|go} with it.",
      "You had time to think of three better ways to do that. {num} {n:Health Point|Health Points} lost.",
      "The ground comes up to meet you, and is in a hurry. {num} {n:Health Point|Health Points} lost.",
      "You bounce once, which nobody would believe. {num} {n:Health Point|Health Points} lost.",
      "You lie there, and look up at where you were. It was nice there. {num} {n:Health Point|Health Points} lost."
    ],
    "hurt.fire": [
      "The fire takes {num} {n:Health Point|Health Points}.",
      "You smell something burning, and it is you. {num} {n:Health Point|Health Points} lost.",
      "It bites, and it does not let go until you roll. {num} {n:Health Point|Health Points} lost.",
      "You beat out your sleeve. It costs you {num} {n:Health Point|Health Points} and some eyebrow.",
      "The flame runs up your arm to see where it goes. {num} {n:Health Point|Health Points} lost.",
      "[scratch] It licks at you, no more. {num}.",
      "[deep] For a moment you are the brightest thing here. {num} {n:Health Point|Health Points} lost.",
      "You run out of it with smoke coming out of your collar. {num} {n:Health Point|Health Points} lost.",
      "Your coat has a new hole, and so has what was under it. {num} {n:Health Point|Health Points} lost.",
      "You put your hand where one does not put one's hand. {num} {n:Health Point|Health Points} lost.",
      "It is hot, then it is very hot, and then you jump. {num} {n:Health Point|Health Points} lost.",
      "It has only touched you, and a touch is enough. {num} {n:Health Point|Health Points} lost."
    ],
    "hurt.cold": [
      "The cold takes {num} {n:Health Point|Health Points}.",
      "You cannot feel your fingers, and then you can, and that is worse: {num} {n:Health Point|Health Points} lost.",
      "The cold has got in under the coat, and sits there. {num} {n:Health Point|Health Points} lost.",
      "Your teeth have been talking for an hour, and you are {num} {n:Health Point|Health Points} weaker.",
      "It is a slow way to be hurt, and a thorough one: {num} {n:Health Point|Health Points} lost.",
      "You begin to feel warm. That is a bad sign, and you know it. {num} {n:Health Point|Health Points} lost.",
      "You try to say something, and your mouth has other plans. {num} {n:Health Point|Health Points} lost.",
      "There is ice in your eyebrows. {num} {n:Health Point|Health Points} lost.",
      "You stamp your feet, and only one of them tells you about it. {num} {n:Health Point|Health Points} lost.",
      "You have put on everything that you own, and it is not enough by {num} {n:Health Point|Health Points}.",
      "The wind finds a button that you had forgotten. {num} {n:Health Point|Health Points} lost.",
      "You blow into your hands, and your breath is not much warmer than they are. {num} {n:Health Point|Health Points} lost."
    ],
    "hurt.trap": [
      "The trap costs you {num} {n:Health Point|Health Points}.",
      "It does what it was built to do, and it does it to you: {num} {n:Health Point|Health Points} lost.",
      "You get out of it, all but {num} {n:Health Point|Health Points}.",
      "It shuts on you, and opens again, and in between go {num} {n:Health Point|Health Points}.",
      "Somebody who has never met you has hurt you quite badly. {num} {n:Health Point|Health Points} lost.",
      "You pull yourself loose, and leave some skin behind as a toll: {num} {n:Health Point|Health Points} lost.",
      "[scratch] It was set for something bigger. {num} {n:Health Point|Health Points}, and a bad word.",
      "[deep] Whoever set it had a bear in mind, and it makes no difference. {num} {n:Health Point|Health Points} lost.",
      "You hear the click, and have just time enough to be annoyed. {num} {n:Health Point|Health Points} lost.",
      "It has waited there for years, and today it has been worth it. {num} {n:Health Point|Health Points} lost.",
      "You find out how it works, from the inside. {num} {n:Health Point|Health Points} lost.",
      "It gets the boot, and it gets some of what was in the boot. {num} {n:Health Point|Health Points} lost."
    ],
    "hurt.poison": [
      "The poison takes {num} {n:Health Point|Health Points}.",
      "It goes round in you, and stops at every door. {num} {n:Health Point|Health Points} lost.",
      "Your tongue is thick, the light is green, and {num} {n:Health Point|Health Points} {n:is|are} gone.",
      "You sweat, you freeze, you sweat. {num} {n:Health Point|Health Points} lost.",
      "It tasted of nothing. One should have thought of that: {num} {n:Health Point|Health Points} lost.",
      "Your heart knocks as if it wanted to be let out. {num} {n:Health Point|Health Points} lost.",
      "Your lips are asleep, and the rest of you would like to be. {num} {n:Health Point|Health Points} lost.",
      "The room goes round once, bows, and goes round again. {num} {n:Health Point|Health Points} lost.",
      "You drink a bucket of water, and it does not help. {num} {n:Health Point|Health Points} lost.",
      "Your fingertips turn blue, one after another, quite neatly. {num} {n:Health Point|Health Points} lost.",
      "You see two of everything, and trust neither. {num} {n:Health Point|Health Points} lost.",
      "It comes in waves, and each of them takes something along. {num} {n:Health Point|Health Points} lost."
    ],
    "hurt.water": [
      "The water takes {num} {n:Health Point|Health Points}, and gives you back.",
      "You breathe in at the wrong moment, and it is not air. {num} {n:Health Point|Health Points} lost.",
      "You come up, you go down, you come up. {num} {n:Health Point|Health Points} {n:stays|stay} down there.",
      "The river has thrown you against everything it owns. {num} {n:Health Point|Health Points} lost.",
      "You lie on the bank and give back what you have drunk. {num} {n:Health Point|Health Points} lost.",
      "You have been under for longer than one should. {num} {n:Health Point|Health Points} lost.",
      "You swim like somebody who has read about it. {num} {n:Health Point|Health Points} lost.",
      "Your boots want to go down, and you want to go up. {num} {n:Health Point|Health Points} lost.",
      "You get hold of a root, and the root gets hold of you. {num} {n:Health Point|Health Points} lost.",
      "It lets you go in the end, a good deal further down. {num} {n:Health Point|Health Points} lost.",
      "A fish looks at you with some surprise. {num} {n:Health Point|Health Points} lost.",
      "You crawl out on all fours, like the first of your kind. {num} {n:Health Point|Health Points} lost."
    ],
    "hurt.hunger": [
      "Hunger takes {num} {n:Health Point|Health Points}.",
      "You have not eaten, and your knees have noticed. {num} {n:Health Point|Health Points} lost.",
      "You think of bread so hard that you can smell it. {num} {n:Health Point|Health Points} lost.",
      "There is a hole in the middle of you, and {num} {n:Health Point|Health Points} {n:falls|fall} into it.",
      "Your belt has run out of holes. {num} {n:Health Point|Health Points} lost.",
      "You chew on a stalk, and the stalk wins. {num} {n:Health Point|Health Points} lost.",
      "You look at your boots, and wonder about the leather. {num} {n:Health Point|Health Points} lost.",
      "You sit down for a moment, and getting up is another matter. {num} {n:Health Point|Health Points} lost.",
      "You dream of soup with your eyes open. {num} {n:Health Point|Health Points} lost.",
      "Berries, bark and a good deal of hope: it is not a meal. {num} {n:Health Point|Health Points} lost.",
      "Your stomach has stopped asking, and that is not a good sign. {num} {n:Health Point|Health Points} lost.",
      "Everything smells of roast today, even the stones. {num} {n:Health Point|Health Points} lost."
    ],
    "hurt.curse": [
      "The curse takes {num} {n:Health Point|Health Points}.",
      "There is no wound to look at. It hurts all the same: {num} {n:Health Point|Health Points} lost.",
      "Something that is not here pulls at something that is. {num} {n:Health Point|Health Points} lost.",
      "It comes on time, as it always does, and takes {num} {n:Health Point|Health Points}.",
      "Your shadow stumbles, and you fall. {num} {n:Health Point|Health Points} lost.",
      "You feel the old bargain draw tight. {num} {n:Health Point|Health Points} lost.",
      "You hear your name said, quite close, and nobody is there. {num} {n:Health Point|Health Points} lost.",
      "It knows you, and it knows where. {num} {n:Health Point|Health Points} lost.",
      "All the milk within reach turns sour, and so do you. {num} {n:Health Point|Health Points} lost.",
      "You had nearly forgotten it. It had not forgotten you. {num} {n:Health Point|Health Points} lost.",
      "Something old collects what it is owed. {num} {n:Health Point|Health Points} lost.",
      "A cold hand is laid on you, from the inside. {num} {n:Health Point|Health Points} lost."
    ],
    "heal.rest": [
      "Rest gives you back {num} {n:Health Point|Health Points}.",
      "[slept] You stretch, and fewer things crack than yesterday. {num} {n:Health Point|Health Points} back.",
      "[slept] What hurt last night only aches now: {num} {n:Health Point|Health Points} back.",
      "[slept] You have slept {num} {n:Health Point|Health Points} back into your bones.",
      "You try the bad arm, and it is only an arm again. {num} {n:Health Point|Health Points} back.",
      "[slept] Sleep has been over you with needle and thread. {num} {n:Health Point|Health Points} back.",
      "[well] You are whole again, as far as one can see from outside.",
      "You feel better, and the bread tastes of bread again. {num} {n:Health Point|Health Points} back.",
      "[!slept] You tie up what can be tied up, and it holds: {num} {n:Health Point|Health Points} back.",
      "[!slept] The breath comes easier, and the blood stays where it belongs. {num} {n:Health Point|Health Points} back.",
      "[!slept] You look at the worst of it, wash it, and stop looking at it. {num} {n:Health Point|Health Points} back.",
      "[!slept] An hour of doing nothing does more than one would think: {num} {n:Health Point|Health Points} back.",
      "You move this and that, and it moves. {num} {n:Health Point|Health Points} back.",
      "Some of you has come back to you: {num} {n:Health Point|Health Points} back.",
      "[slept] In the night your body has been busy without asking you. {num} {n:Health Point|Health Points} back.",
      "[slept] The bruise has gone from blue to green, which counts as progress. {num} {n:Health Point|Health Points} back.",
      "[slept] You get up in one go, and are surprised at it. {num} {n:Health Point|Health Points} back.",
      "[!slept] You sit until your hands are quiet. {num} {n:Health Point|Health Points} back."
    ],
    "heal.potion": [
      "It tastes of old nails and gives you {num} {n:Health Point|Health Points}.",
      "It goes down cold, and comes up warm, and closes things on the way. {num} {n:Health Point|Health Points} back.",
      "You watch your own skin make up its mind to be whole. {num} {n:Health Point|Health Points} back.",
      "It is bitter, it is brown, and it is worth {num} {n:Health Point|Health Points}.",
      "You shudder down to the heels, and then you stand up straighter. {num} {n:Health Point|Health Points} back.",
      "It itches where it hurt, and then it neither hurts nor itches. {num} {n:Health Point|Health Points} back.",
      "[well] There is nothing left to mend, and it goes on looking for a while."
    ],
    "heal.care": [
      "Careful hands give you back {num} {n:Health Point|Health Points}.",
      "{who} {washes|wash} it, {closes|close} it, and {tells|tell} you not to be a child. {num} {n:Health Point|Health Points} back.",
      "{who} {pulls|pull} the bandage tight, and then a little tighter. {num} {n:Health Point|Health Points} back.",
      "It is cleaned, it is bound, it stops. {num} {n:Health Point|Health Points} back.",
      "You bite on a strap, and when you may stop it is done. {num} {n:Health Point|Health Points} back.",
      "{who} {has|have} cold fingers and a sure hand. {num} {n:Health Point|Health Points} back.",
      "Somebody knows what they are doing, and it is done to you. {num} {n:Health Point|Health Points} back."
    ],
    "heal.power": [
      "It closes the wound, and gives you {num} {n:Health Point|Health Points}.",
      "The edges look for each other, and find each other. {num} {n:Health Point|Health Points} back.",
      "A warmth goes through you from the crown down, and leaves {num} {n:Health Point|Health Points}.",
      "It is as if the blow had thought better of it. {num} {n:Health Point|Health Points} back.",
      "You feel it knit, stitch by stitch, without a needle. {num} {n:Health Point|Health Points} back.",
      "There is a mark, then a line, and then there is only skin. {num} {n:Health Point|Health Points} back."
    ],
    "rest.short": [
      "You sit down for a while.",
      "You sit, you breathe, and the day goes on without you for a bit.",
      "You take off your boots, and your feet thank you, and then you put them on again.",
      "You put your back against something, and let it do the standing.",
      "You rest for as long as it takes to eat an apple slowly.",
      "You close your eyes, and open them before anything can come of it.",
      "[in] You sit with your back to the wall and your face to the way in.",
      "[rain/storm] You sit under the only dry spot, which is as large as you are.",
      "[wild] You lie in the grass and look at the underside of the sky.",
      "[town] You sit on a step, and people go by with their knees.",
      "[hurt] You look at the damage, tie up what can be tied up, and breathe.",
      "[with] You share the bread, and argue about who had the bigger half.",
      "[tired] It is not enough. It is a good deal better than nothing.",
      "You eat half of what you have, and look at the other half.",
      "You lie down with your hat over your face, and somebody else may look after the world.",
      "Nothing needs you for a moment, and you need nothing.",
      "You let your arms hang, and they turn out to be longer than you thought.",
      "You drink, you breathe out, you count what still hurts, and it is less.",
      "With your pack for a chair, you mend what a needle can mend.",
      "You doze, and your chin wakes you when it gets to your chest.",
      "[heat] You find the shade, and lie down in the exact shape of it.",
      "[cold] You jump on the spot, blow into your hands, and call it a rest.",
      "[wind] You get behind something, and the wind has to do without you.",
      "[again] The stone is still warm from the last time that you sat on it.",
      "[@inn] Your feet go under a table, and there you leave them."
    ],
    "rest.night": [
      "You sleep until morning.",
      "You sleep so deeply that you wake up with the ground printed on your cheek.",
      "Nothing comes, nothing calls, and in the morning you are still there.",
      "You sleep, and for once nobody wants anything from you.",
      "You lie down like a sack, and get up like a person.",
      "You wake when the light gets under your eyelids. Everything is where you left it.",
      "You sleep the whole night, and only turn over once, to do the other side.",
      "[town] You have a roof, a blanket and a door, and you use all three.",
      "[town] The bed is short, the blanket is thin, and you know nothing of it until morning.",
      "[town] There is a smell of bread, and you follow it down out of your sleep.",
      "[wild] You sleep under the open sky, and the open sky keeps its hands to itself.",
      "[wild] You make a bed of what the trees have dropped, and it is no worse than others.",
      "[wild] Something sniffs at your boots in the night, and finds them uninteresting.",
      "[in] You sleep underground, where there is no morning. You have to decide when it is.",
      "[in] You sleep with one hand on the wall, and nothing in here disturbs you.",
      "[rain/storm] It rains all night on something that is not you.",
      "[cold/snow] You sleep in everything you own, and wake up warm in the middle.",
      "[with] You take turns to keep watch, and each of you is sure of having had the longer one.",
      "[hurt] You sleep on the side that does not hurt.",
      "[tired] You are asleep before you have quite lain down.",
      "[@inn] The roof over you has heard everything, and says nothing. You sleep.",
      "{up:safe}: that is where you sleep, and nothing comes near you.",
      "You have looked for the right place, and it is {safe}. Nothing finds you there."
    ],
    "rest.bad": [
      "You sleep badly, in pieces.",
      "You sleep as one does on stones: first on one side, then on the other, then not.",
      "You wake at every sound, and there are a good many of them.",
      "The night is long, and you are there for most of it.",
      "You dream that you are awake, and then you are.",
      "In the morning you are as tired as before, and stiff as well.",
      "[rain/storm] The rain finds you, wherever you turn over to.",
      "[cold/snow] The cold comes to lie down beside you, and takes the blanket.",
      "[in] Something drips, not quite evenly, so that one has to go on listening.",
      "[wild] Something walks round you all night, in a circle, and is gone in the morning.",
      "[town] Somebody next door is quarrelling with somebody who does not answer.",
      "[hurt] Whichever side you lie on, it is that one.",
      "[with] One of you snores. In the morning it was nobody."
    ],
    "dream": [
      "You dream. {text}",
      "You do not often dream. {text}",
      "In the last hour before morning you dream, and you remember it. {text}",
      "You sleep, and something stands at the foot of your sleep. {text}",
      "It is a dream, and it is very sure of itself. {text}",
      "You see it as if you were there. {text} Then you wake up, and your hands are cold.",
      "You wake with a sentence in your mouth, and it is not yours. {text}",
      "You dream it twice, and the second time you pay attention. {text}",
      "Somebody tells you something in the dream, and has their back to you. {text}",
      "It is still dark when you sit up. It was only a dream. {text}"
    ],
    "down": [
      "Your knees go first, and the rest of you follows.",
      "{who} {has|have} put you on the ground, and the ground holds you.",
      "You have 0 Health Points, and nothing more to say. The light goes away down a long passage.",
      "It gets quiet, and you hear your heart, and then you hear it less.",
      "You want to get up. It does not come to that.",
      "The sky moves off, or the ceiling does.",
      "You are down. {who} {stands|stand} over you, and then that, too, gets small.",
      "There is something you still had to do. You cannot think what it was.",
      "That was one blow too many, and you lie there and count, and lose count.",
      "It does not even hurt any more, and that is what is wrong with it."
    ],
    "saved.nursed": [
      "You wake under a blanket, and {who} {has|have} been changing the cloths.",
      "You wake up, and there is soup, and behind the soup there {is|are} {who}.",
      "{who} {has|have} sat beside you for {days}. {she} {looks|look} worse than you do.",
      "“There you are,” {says}. You had not been sure of it either.",
      "You are in {place}, you are clean, and somebody has mended your shirt. It was {who}.",
      "{who} {tells|tell} you to lie still. You lie still.",
      "You come up slowly, as from a well, and {who} {has|have} the other end of the rope.",
      "You are alive, and you owe it to {whom}, and {she} {does|do} not mention it."
    ],
    "saved.robbed": [
      "You wake up alive, and lighter.",
      "Somebody has left you your life, and looked through the rest.",
      "You are at {place}. Your boots are there. Your purse has gone ahead.",
      "You have a headache and empty pockets, and you are glad of the headache.",
      "{who} {has|have} dragged you out of there, and {has|have} paid {self} for it.",
      "You wake up, and there is a bill, and it has already been paid, with your money.",
      "Whoever found you was honest enough to leave you breathing.",
      "[nobody] You have been found, turned over, and turned out."
    ],
    "saved.owed": [
      "You wake up alive, and {who} {has|have} written it down.",
      "{who} saved you, and {says|say} so, and {says|say} it again.",
      "You are alive. It will cost you something, and {who} {knows|know} how much.",
      "You open your eyes, and {who} {is|are} already holding out a hand, not to help you up.",
      "{who} {tells|tell} you what it took to keep you here. {she} {has|have} kept a list.",
      "“You would have done the same,” {says}. It is a way of asking for something.",
      "You owe {whom} a life now, and it is the only one you have."
    ],
    "saved.dragged": [
      "You wake up somewhere else, with dirt down the back of your neck.",
      "{who} {has|have} pulled you all the way here by the collar.",
      "You are at {place}. There is a long line in the dust, and you are at the end of it.",
      "Your heels are sore. You have been dragged, and it has saved you.",
      "You remember a voice that said how heavy you were.",
      "{who} {sits|sit} beside you and {gets|get} {her} breath back. You get yours.",
      "You come to under a bush, and {who} {has|have} a finger on {her} lips."
    ],
    "frame.cost": [
      "It has cost you {cost}.",
      "What is missing: {cost}.",
      "The bill for it: {cost}.",
      "You are alive, and short of {cost}.",
      "You go through what is left. Gone: {cost}.",
      "It has not been for nothing. {up:cost}, that is what it was for.",
      "You turn out your pockets: {cost} less."
    ],
    "captured.prison": [
      "You wake up behind bars, in {place}.",
      "There is straw, there is a wall, and there is a door that {who} {opens|open} from outside.",
      "You are the guest of {whom}, at {place}, and the guest does not have the key.",
      "You wake up, and somebody has scratched the days into the wall, and stopped.",
      "{who} {has|have} put you where people are put. It is {place}.",
      "You try the bars, as everybody does. They have been tried before.",
      "There is one window, and it is the size of a hand."
    ],
    "captured.ransom": [
      "You wake up with a price on you.",
      "{who} {wants|want} to know what you are worth, and to whom.",
      "You are at {place}, and you are for sale.",
      "It is quite friendly. {who} {gives|give} you soup, and {asks|ask} who would pay for you.",
      "You are worth more alive, {says}, and you are glad of the sum.",
      "{who} {has|have} written a letter about you. It is short, and it has a number in it.",
      "You hear them argue about your price. You think it is too low, and say nothing."
    ],
    "captured.work": [
      "You wake up with a shovel beside you, and it is not a present.",
      "You are at {place}, and you will be useful, {says}.",
      "{who} {has|have} saved you, and now you may work it off.",
      "People stand in a row with buckets, and there is a gap in the row for you.",
      "You carry stones from one side of {place} to the other. Later there will be a reason.",
      "{who} {has|have} work for you, and it is the sort that has no end, only a whistle.",
      "You work, you eat, you sleep, and you count the steps to the fence."
    ],
    "death": [
      "You die here, on day {day}.",
      "This is as far as it goes. You die at {place}, on day {day}.",
      "{who} {has|have} ended it. You are dead, on day {day}, at {place}.",
      "You breathe out, and that is all. It is day {day}.",
      "You had plans for tomorrow. Day {day} is your last.",
      "The land takes you in, as it takes everybody. You die at {place}, on day {day}.",
      "You fall, and this time nobody comes. You are dead.",
      "There is nothing after this but a stone with your name on it, at {place}."
    ],
    "marks.none": [
      "It taught you nothing that you did not know.",
      "You come out of it exactly as wise as you went in.",
      "It was too easy to be of any use to you.",
      "You have done it, and there was nothing in it for the head.",
      "A thing like that leaves no mark on you, good or bad.",
      "You know now what you knew before, and your knees are dirty.",
      "It was no harder than lacing a boot, and it teaches you as much.",
      "Next time you could do it asleep. You very nearly did.",
      "There is no lesson in it, and you look for one, to be fair.",
      "You have won, and you are no wiser. That happens to kings.",
      "It has cost you some time, and taught you what you knew."
    ],
    "marks.few": [
      "You have learned something from it. {up:n} {n:mark|marks}: that makes {total} of {need}.",
      "{up:n} {n:mark|marks} for that. You have {total} now, and need {need}.",
      "It has left you a little wiser: {n} {n:mark|marks}.",
      "You will do such a thing better the next time, and it counts for {n} {n:mark|marks}.",
      "That was worth {n} {n:mark|marks}, and a sore back.",
      "Something of it stays with you: {n} {n:mark|marks}, {total} in all.",
      "You would do one thing differently now, and that is worth {n} {n:mark|marks}.",
      "You turn it over in your mind on the way, and keep {n} {n:mark|marks} of it.",
      "{up:n} {n:mark|marks}. It is not a great deal, and it is yours: {total} of {need}.",
      "Your hands have learned it even if your head has not. {up:n} {n:mark|marks}.",
      "You will tell it a little better than it was. It gives you {n} {n:mark|marks}.",
      "Something has been cut into you, like a notch in a stick: {n} {n:mark|marks}, {total} now.",
      "A mistake that you live through is a teacher. This one gives you {n} {n:mark|marks}.",
      "{up:n} {n:mark|marks} more, and that makes {total}. At {need} something will change.",
      "You are the same as before, plus {n} {n:mark|marks}.",
      "You notice it only later: you are better at this than you were. {up:n} {n:mark|marks}."
    ],
    "marks.many": [
      "It was hard, and it was worth it: {n} {n:mark|marks}, and now you have {total} of {need}.",
      "You should not have been able to do that. {up:n} {n:mark|marks}.",
      "{up:n} {n:mark|marks} at once. You feel as if you had slept in a taller body.",
      "Such a day makes somebody else of you: {n} {n:mark|marks}.",
      "It cost you something, and it gave you {n} {n:mark|marks}.",
      "People will ask you how you did it. {up:n} {n:mark|marks}, and you are not sure yourself.",
      "You sit down, because your legs have understood it before you did. {up:n} {n:mark|marks}.",
      "By every sum you should have lost that. {up:n} {n:mark|marks}, and {total} in all.",
      "It will be a story, and you will not have to add anything. {up:n} {n:mark|marks}.",
      "Something in you has moved up a step: {n} {n:mark|marks}, {total} of {need}."
    ],
    "level": [
      "You are level {level} now.",
      "Something has settled in you. You are level {level}, with {hp} Health Points.",
      "You wake up, and the pack is lighter, and nothing has been taken out of it. Level {level}.",
      "You did not notice it happen. Others did. Level {level}.",
      "What was hard last month is only work now. You are level {level}.",
      "You stand differently. It is level {level}, and it has reached your knees.",
      "Your hands know more than they did. Level {level}, and {hp} Health Points.",
      "Level {level}. You try it out on the next stair, and take two at a time.",
      "You have grown, and your coat has not. Level {level}.",
      "From today on you are level {level}, and nobody beats a drum for it."
    ],
    "sign": [
      "Something is going on here. {text}",
      "{text} You look at it a second time, and it does not get better.",
      "Something has changed at {place}. {text}",
      "You would have walked past it a week ago. {text}",
      "{text} Nobody here says anything about it, and nobody looks at it either.",
      "It is a small thing, and it is wrong. {text}",
      "{text} That is not chance. Chance is not so tidy.",
      "You stop. {text}",
      "Somebody has been busy here. {text}",
      "{text} You ask about it, and people begin to talk about the harvest.",
      "[known] You know whose hand that is: {power}. {text}",
      "[known] {text} It is {power}, and they do not even hide it.",
      "[known] {up:power} have been here. {text}",
      "[!known] {text} You would give something to know who is behind it.",
      "[!known] Somebody wants something here, and you do not know who. {text}",
      "[night] By night you see it more clearly than by day. {text}",
      "[town] People walk round it without looking. {text}",
      "[again] It is not the first of its kind that you see. {text}"
    ],
    "rumour": [
      "People are talking.",
      "Two people stand by the wall, and one of them talks too loudly.",
      "Somebody tells it to somebody else, and you are in between.",
      "You pick it up in passing.",
      "It is what they say here at present.",
      "You hear it three times in one day, and the third time it has a dog in it.",
      "A child sings it, and is told to be quiet.",
      "“{text}” So somebody says, behind you, and when you turn round nobody has said it.",
      "You buy an onion, and get this along with it.",
      "You sit still for a while, and it comes to you by itself.",
      "There is talk at the next table.",
      "Everybody knows it, and nobody has it from anybody.",
      "“{text}” The others nod, as if they had been there.",
      "[night] When the lamps are low, tongues are loose.",
      "[rain/storm] Everybody stands under the same roof, and somebody has to say something.",
      "[wild] The wind brings voices, and then two people come by, still talking.",
      "[in] A voice carries a long way in here.",
      "[again] You have heard something like it before, and it was half as big."
    ],
    "rumour.told": [
      "{who} {tells|tell} you what people say.",
      "{who} {has|have} it from the baker, and the baker has it from everybody.",
      "“{text}” {who} {only|only} says what is being said.",
      "{who} {looks|look} round, and {passes|pass} it on to you like something hot.",
      "You do not have it from {hm}, {says}. {she} {has|have} it from the best source.",
      "{who} {cannot|cannot} keep it to {self} any longer.",
      "“{text}” And {who} {raises|raise} both hands: it is not {her} fault.",
      "{who} {asks|ask} whether you are sitting down.",
      "{who} {lowers|lower} {her} voice so much that everybody turns round.",
      "You have not asked, and {who} {tells|tell} you all the same.",
      "It is going round, {says}, and {gives|give} it a push.",
      "{who} {has|have} only just heard it, and it is burning {her} tongue.",
      "{who} {swears|swear} that {she} {says|say} it to nobody, and {says|say} it to you."
    ],
    "power_step.done": [
      "{up:power} have made a move.",
      "It has begun, or it has gone on: {power} are at work at {place}.",
      "{up:power} do not ask anybody. {place} finds out as it happens.",
      "That is {step} {n:step|steps} now, if you have counted right.",
      "One more piece goes where {power} want it.",
      "You are there when it happens, and nobody asks you to leave.",
      "You see it with your own eyes.",
      "They do it in broad daylight, and call it something else: {power}.",
      "Nobody at {place} stops them, and one or two help."
    ],
    "power_step.far": [
      "News comes along the road, on foot.",
      "You hear it from people who come from there.",
      "Something has happened, a good way from here.",
      "While you were busy with other things, others were busy, too.",
      "Somebody brings it with the salt.",
      "The world has not waited for you.",
      "A stranger tells it at the well, and is asked to tell it again.",
      "It takes a few days for a thing like that to reach you. Now it has.",
      "Far off something has been set down in its place.",
      "You hear of it late, as one hears of most things.",
      "There is no hurry in it, and it does not stop."
    ],
    "power_step.delayed": [
      "{up:power} have to wait, and it is your doing.",
      "Something of theirs does not arrive in time. You know why.",
      "You have put a stick between the spokes, and {power} have to get down and look.",
      "It will not stop {power}, but it has made them look at the calendar.",
      "They had counted on something, and it is not there: {power} must begin that part again.",
      "You have won some days. Nobody but {power} knows that they are missing.",
      "A small thing goes wrong for {power}, and the small thing is you."
    ],
    "power_step.broken": [
      "The plan of {power} is broken, and you broke it.",
      "There was a plan, and it had a leg to stand on, and you have the leg.",
      "{up:power} will not get over that so soon.",
      "All at once {power} have a great deal of time.",
      "It falls down like a tent. You had pulled at the right peg.",
      "What {power} have built for so long is standing about in pieces.",
      "They will look for somebody to blame, and this once they will be right: {power} have lost it."
    ],
    "power_step.last": [
      "{up:power} have done what they set out to do.",
      "It is finished. Nobody has stopped them: {power} have what they wanted.",
      "The last piece goes in, and {power} step back to look at it.",
      "It was a long plan, in no hurry, and now it is not a plan any more.",
      "From today on that is how things are. {up:power} have seen to it.",
      "There were some days when somebody could have done something.",
      "{up:power} are done, and everybody else can begin to get used to it."
    ],
    "happening.now": [
      "{up:place} {p:is|are} not as you left {p:it|them}.",
      "Something has happened to {place}.",
      "You hardly know {place} again.",
      "It is another {place} today.",
      "Since the last time something has gone over {place}.",
      "You stand still at the edge of {place}, because it is not what you had expected.",
      "[=siege] There has been war at {place}.",
      "[=siege] The first thing you see is what is missing.",
      "[=siege] They have eaten the horses here, and they talk about it with respect.",
      "[=fire] You smell {place} long before you see it.",
      "[=fire] The fire at {place} is out, and people are still counting what it took.",
      "[=fire] Everything here is black up to the height of a man.",
      "[=flight] Nobody comes to see who you are. Nobody is there to come.",
      "[=flight] The doors are open, and the people are gone.",
      "[=flight] It is very quiet at {place}, and it is not the quiet of an early hour.",
      "[=feast] There is music at {place}, and there has been for some time.",
      "[=feast] Somebody puts a cup in your hand before you have asked what it is all about.",
      "[=feast] Nobody at {place} is quite sober, except a dog.",
      "[=plague] Somebody calls out to you, from behind a shutter, to stay where you are.",
      "[=plague] There is sickness at {place}, and there is no hand to shake.",
      "[=plague] They talk to you from ten steps away here, and they mean it kindly.",
      "[=flood] The water has been here, and has left its things.",
      "[=flood] There is a line on every wall of {place}, and below the line everything is mud.",
      "[=flood] You walk into {place}, and it squelches.",
      "[=held] There are new faces at every door of {place}, and none of them smiles.",
      "[=held] You are asked for your name at {place}, and it is written down.",
      "[=held] Everyone at {place} says that things are quite all right, and says it to the same wall.",
      "[=freed] People at {place} walk in the middle of the street, just because they may.",
      "[=freed] Something has been lifted off {place}, and people have not got used to standing straight.",
      "[=freed] They are laughing at {place}, a little too loudly, and nobody comes to stop it.",
      "[=famine] The dogs at {place} do not bark. There are no dogs.",
      "[=famine] They look at your pack here, not at you.",
      "[=famine] People stand in line at {place}, and there is nothing at the front of it.",
      "[=trial] The whole of {place} has come out to see somebody judged.",
      "[=trial] The crowd at {place} is on two sides, and so is every family.",
      "[=trial] All work has stopped at {place}, and everybody wants a seat.",
      "[=emptied] What used to live here does not live here any more.",
      "[=emptied] It is empty, and children are playing in it.",
      "[=emptied] You come with your hand on your weapon, and meet a goat.",
      "[=haunted] They all go indoors here before it gets dark, and do not say why.",
      "[=haunted] Something walks here at night, and it has learned the names of the streets.",
      "[=haunted] The people of {place} have not slept for days, and look at their own shadows.",
      "[=rich] There is money at {place} now, and it has bought itself new shutters.",
      "[=rich] {up:place} {p:has|have} come into money. It does not suit everybody.",
      "[=rich] You are looked at from head to foot, and found to be last year's fashion.",
      "[=silent] Nobody speaks here. They point.",
      "[=silent] It is a working day at {place}, and there is not one voice in it.",
      "[=silent] You say good day, and everybody at {place} looks at you in horror."
    ],
    "happening.over": [
      "It is over at {place}.",
      "{up:place} {p:is|are} itself again, or something very like it.",
      "They are sweeping up at {place}. It has passed.",
      "You would hardly know that anything had happened, but for the new wood.",
      "It has gone, as such things go, and has left some work behind.",
      "People at {place} have begun to say “at that time” about it.",
      "There is washing on the lines at {place} again.",
      "{up:place} {p:breathes|breathe} out."
    ],
    "thread_heard.asked": [
      "{who} {has|have} something to ask of you.",
      "There is something that {who} cannot do alone, or cannot be seen doing.",
      "{who} {comes|come} to the point.",
      "So this is why {who} {was|were} so friendly.",
      "You had only wanted to talk. {who} {has|have} work for you.",
      "{who} {looks|look} at you as one looks at a tool that might fit.",
      "It is a job, though {who} {does|do} not call it that.",
      "Under all the words there is a piece of work, and now it lies in front of you.",
      "{who} {has|have} asked others. You can see it by how well {she} {says|say} it.",
      "{who} {needs|need} somebody, and you are somebody.",
      "Something is weighing on {whom}, and in a moment it will weigh on you.",
      "[night] It is late, and that is when people ask for such things.",
      "[sour] {who} would rather ask anyone else. There is no one else.",
      "[kind] {who} {asks|ask} you because {she} {trusts|trust} you. That makes it harder to say no.",
      "[nobody] Something ought to be done here, and nobody is doing it.",
      "{who} {stops|stop} smiling, and with that the business begins.",
      "You had felt it coming. {who} {has|have} been polite for much too long.",
      "{who} {says|say} that it is nothing, and {closes|close} the door.",
      "“It is like this,” {says}, and it is like this:",
      "{who} {has|have} a trouble, and the trouble is looking for a pair of legs.",
      "You ask one question too many, and here is the answer.",
      "{who} {takes|take} you by the sleeve, and a sleeve is seldom all that people want.",
      "You had nearly got away. {who} {remembers|remember} one small thing, and it is not small.",
      "[kind] “You may say no,” {says}, and {smiles|smile}, and now you cannot.",
      "[kind] “I would do it for you,” {says}, and so you learn that there is something to do.",
      "{who} {looks|look} left, {looks|look} right, and {says|say} it to your collar.",
      "It takes {whom} three starts and one drink of water to get it out.",
      "{who} {has|have} asked everybody else already. {she} {does|do} not say so, but {her} shoes do.",
      "You know this kind of silence. It has a favour in it.",
      "{who} {tells|tell} it as if it had happened to a friend. The friend has {her} hands."
    ],
    "thread_heard.rumour": [
      "People speak of a job that nobody wants.",
      "You hear that somebody is looking for somebody.",
      "There is work to be had, it is said, for a person who does not ask much.",
      "Between two other stories somebody mentions it.",
      "It has been going round for days, and has not found anybody yet.",
      "They talk about it as people talk about a well with something in it.",
      "The name of {whom} comes up, and what {she} {needs|need} done."
    ],
    "thread_heard.sign": [
      "There is a job here, for whoever can read it.",
      "You put two and two together, and the sum is a piece of work.",
      "Nobody has asked you. The thing itself is asking.",
      "What you see here is somebody's trouble, and it is lying open.",
      "Somebody ought to do something about this. You look round, and there is only you.",
      "It stands there like a question, and it is looking at you."
    ],
    "thread_heard.paper": [
      "Somebody has put it in writing.",
      "It hangs where everybody can see it, and nobody has taken it down.",
      "You read it to the end, and the end is the interesting part.",
      "The hand is shaky, and the offer is clear.",
      "There is a corner torn off, where the last one took the address.",
      "It is a notice, and it has been rained on more than once."
    ],
    "thread_heard.road": [
      "The road has brought you a job.",
      "You had only wanted to pass by.",
      "There is work lying by the side of the road, so to speak.",
      "Somebody on the road needs somebody from the road.",
      "You stop for a moment, and there it is, somebody else's trouble.",
      "It is no place for business, and here is some business.",
      "You had meant to be gone by evening. Now somebody needs something.",
      "Between two hills you are given something to do.",
      "Whoever has a trouble tells it to people who are passing. You are passing.",
      "A job finds you on foot, a little out of breath."
    ],
    "frame.reward": [
      "The pay: {reward}",
      "What is in it for you: {reward}",
      "For that you would get this: {reward}",
      "And at the end of it: {reward}",
      "There is something in it for you. {reward}",
      "You ask what it is worth. {reward}",
      "“And for me?” you ask. {reward}",
      "You do not ask, and you are told all the same. {reward}",
      "The thanks would look like this. {reward}",
      "Nobody works for nothing. {reward}",
      "This is the other side of the bargain. {reward}",
      "{who} {counts|count} off on {her} fingers what there is to give, and one finger is enough. {reward}",
      "{who} {lowers|lower} {her} voice for the price. {reward}",
      "What you would have from it in the end is this. {reward}",
      "Your ears get a little larger. {reward}",
      "{who} {has|have} thought about the payment, and for some time. {reward}",
      "You raise one eyebrow, and {who} {understands|understand}. {reward}",
      "It would not be for free. {reward}",
      "[kind] “You shall not go away with nothing,” {says}. {reward}",
      "[sour] The reward comes out last, and through the teeth. {reward}",
      "[poor] You try not to look at your empty purse. {reward}",
      "[rich] A price is best heard by somebody who does not need it. {reward}",
      "“I can pay,” {says}, and {looks|look} round to see with what. {reward}",
      "“And what does it pay?” You try to make it sound like an afterthought. {reward}",
      "There is a silence where the price belongs, and then there is the price. {reward}",
      "{who} {has|have} saved the best part for the end, or {thinks|think} so. {reward}",
      "You will not do it for nothing, and nobody is asking you to. {reward}",
      "Virtue has its price, and here it is. {reward}",
      "There is a word for people who do such things for free, and it is not a kind one. {reward}",
      "You ask the question that ruins every noble moment. {reward}"
    ],
    "frame.days": [
      "You have {days} for it.",
      "There is a limit to it: {days}.",
      "It has to be done within {days}.",
      "In {days} it will be too late.",
      "{up:days}, and not one more.",
      "You count, and it comes to {days}.",
      "{who} {holds|hold} up {her} fingers, and they come to {days}.",
      "After {days} it does not matter any more, {says}.",
      "It will keep for {days}, and then it will not.",
      "You get {days}, and the first hour of that is already running.",
      "“How long have I got?” you ask. It is {days}.",
      "Time is part of it: {days}, from now.",
      "You do the sum on your knuckles: {days}.",
      "{who} {would|would} like it yesterday, and {gives|give} you {days}.",
      "The job has an end to it, like a rope, and the rope is {days} long.",
      "It sounds longer than it is: {days}.",
      "Whoever comes after {days} comes too late.",
      "{up:days}, {says}, and {looks|look} at the sun as if it were in on it.",
      "[night] You will have {days}, and this night does not count.",
      "You have {days}. That sounds like more than it is.",
      "{up:days}: it is the kind of number that gets shorter while one looks at it.",
      "{up:days}, counting this one, and this one is already going down in the west.",
      "In {days} it will all be decided, with you or without you.",
      "You are given {days}, as one gives a child a long rope.",
      "{up:days} {who} can wait. After that, others will not."
    ],
    "thread_taken": [
      "You say yes to {whom}.",
      "You take it on, and it is as if somebody had put a hand on your shoulder.",
      "{who} {breathes|breathe} out. It is your trouble now.",
      "You say that you will do it, and you are a little surprised to hear it.",
      "“Good,” {says}, and {gives|give} you no time to think again.",
      "You nod. That was the easy part.",
      "You have a job. It has {days} in it.",
      "It is agreed, and {who} {looks|look} five years younger, and you a little older.",
      "You say yes, and at once you think of three questions you should have asked.",
      "{who} {shakes|shake} your hand quickly, before you can take it back.",
      "You have {days}. {who} {counts|count} them for you, in case.",
      "[sour] You say yes. {who} {does|do} not thank you. {she} {says|say} “we shall see”.",
      "[kind] {who} {knew|knew} that you would say yes, and has been afraid of it.",
      "[nobody] The job is yours. There was nobody else standing here.",
      "[poor] Yes, you say, before you have thought about it. Your purse has thought about it.",
      "“Done,” you say, and {who} {looks|look} at you as if you had already done it.",
      "You give {hm} your hand on it. Now it is out of your hands, so to speak.",
      "You had meant to think it over. You hear yourself say yes.",
      "{who} {wants|want} to explain it all once more. You say that you have got it.",
      "It is a yes. {who} {puts|put} it in {her} pocket and {does|do} up the button.",
      "[night] In the dark you say yes, and it seems a smaller word there.",
      "{who} {has|have} not finished the sentence when you say yes, and {finishes|finish} it all the same.",
      "“You?” {says}, and then, quickly: “You. Good.”",
      "You say yes, and somewhere a door shuts behind you that you had not noticed was open.",
      "“I'll do it,” somebody says in your voice, with more courage than you had put aside for today.",
      "You spit in your hand, {who} {spits|spit} in {hers}, and that is a law older than any book.",
      "{who} {looks|look} at you as the drowning look at a plank: with great love, and no questions about the wood.",
      "You take it. If it goes well, it was your idea. If not, you were asked.",
      "Now it is yours, the way a stray dog is yours: it follows you, and it is hungry.",
      "You agree, and feel lighter for one whole heartbeat."
    ],
    "thread_step.lead": [
      "{who} may know more about it.",
      "There is one person to ask about that: {who}.",
      "You have a name now, and it is {who}.",
      "If there is a way in, {who} will have heard of it.",
      "It leads to {whom}, like most things here.",
      "You should talk to {whom}, and not in the street.",
      "Somebody knows, and you know now that it is {who}.",
      "Before you go, you might talk to {whom}. {she} {has|have} been closer to it than others.",
      "The name that comes up again and again is {who}.",
      "{who} {knows|know} more than {she} {says|say}, people say.",
      "There is a shorter way to it, and it goes through {whom}.",
      "One person at {place} could make this easier: {who}.",
      "At {place} there is somebody called {who}, and {she} {knows|know} the way in.",
      "You could go straight there. Or you could first ask {whom}, at {place}.",
      "[again] It is {who} again. Some people sit in the middle of everything.",
      "Ask {whom} first, and you will save yourself a walk.",
      "Whoever you ask, they all send you to {whom} in the end.",
      "A name falls, and it is {whom}. You catch it before it reaches the floor.",
      "All the threads run through one hand, and it is {whose}.",
      "{who} {has|have} the other half of this, and may not know that it is a half.",
      "Go to {whom}, then. Take something to drink, and take your time.",
      "What you have is a tail. The rest of the animal is with {whom}."
    ],
    "thread_step.helped": [
      "{who} {has|have} told you what you needed, and it did not even cost much.",
      "You have it from {whom}, and now you know how to go about it.",
      "{who} {has|have} given you the end of the thread.",
      "That was worth the visit. {who} knew exactly.",
      "You know now what to look out for, thanks to {whom}.",
      "{who} {is|are} on your side in this, or at least not on the other one.",
      "Before that you were groping. Now you have hold of something, thanks to {whom}.",
      "You could have looked for that until next winter, if it were not for {whom}.",
      "{who} {tells|tell} you more than you had asked for, and all of it is useful."
    ],
    "thread_step.alone": [
      "{who} will not help, and so you are alone with it.",
      "You will have to do it without {whom}.",
      "{who} {wants|want} nothing to do with it, and with you as little as possible.",
      "That was the person who could have told you. Now you will find out for yourself.",
      "You come away from {whom} with nothing but a good look at a closed face.",
      "{who} {has|have} said no, and will say so to others, too.",
      "{who} {shakes|shake} {her} head before you have finished. You will have to manage without {hm}."
    ],
    "thread_step.there": [
      "This is the place.",
      "Here it is, or it is nowhere.",
      "You are where you have to be. The rest is only the hard part.",
      "It is here, somewhere, within a stone's throw.",
      "So this is where it is to happen.",
      "You have come all this way for this spot.",
      "You stop, and go through it once more in your head. This is it.",
      "Your feet have done their part. Now it is up to the rest of you.",
      "The place looks smaller than it did in the telling.",
      "You are there. Up to now it was only walking.",
      "Everything that you have heard about this place is true, down to the smell.",
      "Your road ends where the work begins. You put down your pack, and roll up your sleeves."
    ],
    "thread_step.obstacle": [
      "Something stands in the way.",
      "There would be nothing to it, but for one thing.",
      "Between you and it there is this.",
      "You had been told that it would be simple.",
      "You see what you want, and you see what is in front of it.",
      "Here is why nobody has done it before you.",
      "And there is the difficulty, and nobody mentioned it.",
      "You stop. It will take more than walking up to it.",
      "You look at it for a while, and it does not go away.",
      "It does not look like much, and that is what everybody thought who came before you.",
      "You had hoped that this part was exaggerated.",
      "Now it gets difficult, and a good deal sooner than you like."
    ],
    "thread_step.shut": [
      "That way is closed to you now.",
      "Nobody will fall for that a second time.",
      "You can cross that one off.",
      "So not like that. There must be another way, and there had better be.",
      "What you tried there cannot be tried again.",
      "That door has shut, and you heard it shut.",
      "They are looking out for that now."
    ],
    "thread_step.rival": [
      "Somebody else is after it, and is faster now.",
      "You are not the only one, and at present you are not the first one either.",
      "While you were busy here, somebody else has got on with it.",
      "There is somebody ahead of you. You can see it by the footprints.",
      "Another one has heard of it, and {who} {has|have} longer legs.",
      "You have lost time, and somebody has found it."
    ],
    "thread_step.past": [
      "That is behind you now.",
      "It is out of the way, and nothing stands between you and the rest.",
      "You are past it, and you do not look back to check.",
      "The hard part is done, unless there is another hard part.",
      "What comes now is only the thing itself.",
      "[=quiet] Nobody will know that you were here, until they count.",
      "[=loud] It is behind you, and everybody knows.",
      "[=friend] You have got by, and made a friend on the way.",
      "[=debt] Getting by has cost you a promise, and somebody will remember it."
    ],
    "thread_step.have": [
      "You have it.",
      "There. It is in your hands, and it is smaller than all the talk about it.",
      "You have {thing}. So much trouble for so little weight.",
      "So that is {thing}.",
      "You have what you came for. Now it only has to go home with you.",
      "It is done, or nearly: {thing} {t:is|are} with you.",
      "You hold it, and for a moment you forget whom it is for.",
      "[=word] You have the word of it. It weighs nothing, and you must not drop it.",
      "[=truth] You know now how it was. That is what you came for.",
      "[=deed] It is done. There is nothing to carry but the news.",
      "[=harm] You have done it, and you do not look at it longer than you have to."
    ],
    "thread_step.taken": [
      "It is gone. {who} {has|have} it now.",
      "Somebody was quicker: {who}. It is with {hm} now.",
      "You had it, and now {who} {has|have} it.",
      "You reach for it, and it is already on its way with {whom}.",
      "{who} {has|have} taken it, and {is|are} not hiding the fact.",
      "It is not lost. You know exactly who has it, and it is {who}."
    ],
    "stake.ruined": [
      "Somebody will pay for this who has done nothing: {who}.",
      "If you do it, it falls on {whom}, and {who} {has|have} no part in it.",
      "There {is|are} {who}, too. Nobody had mentioned {whom}.",
      "You see now who stands underneath it. It is {who}.",
      "It will cost {whom} everything, and {she} {does|do} not even know it yet.",
      "You could do it in good conscience, if it were not for {whom}.",
      "What is good for one is the end of another, and the other is {who}."
    ],
    "stake.claims": [
      "{who} {wants|want} it as well, and has a better reason.",
      "There is somebody else who has a right to it: {who}.",
      "{who} {asks|ask} you for it, and you do not like how much sense it makes.",
      "It turns out that two people want it, and the second one is {who}.",
      "You had an errand. Now {who} {stands|stand} in front of you, and you have a question.",
      "You listen to {whom}, though it would be easier not to."
    ],
    "twist": [
      "It is not what you thought. {text}",
      "So that is it. {text}",
      "You have to sit down for a moment. {text}",
      "{text} You say it aloud, and it is still true.",
      "Something has been wrong with it from the start, and now you know what. {text}",
      "Nobody had told you, and now you see why nobody had. {text}",
      "It all falls into another order. {text}",
      "You go back over everything that was said to you. {text}",
      "You should have asked one more question. {text}",
      "{text} You could laugh, if it were somebody else.",
      "There is one thing that you had not been told. {text}",
      "And now the other side of it. {text}",
      "It fits. You wish that it did not fit so well. {text}",
      "You had been looking at it upside down. {text}"
    ],
    "choice": [
      "[!=blamed !=yield] It is in your hands now, and so is the end of it.",
      "[!=blamed !=yield] Nobody is looking. What you do now, only you will know, for a while.",
      "You can still do this or that. In a moment you will have done one of them.",
      "You stand there, and it is for you to say how it goes on.",
      "There is more than one right thing to do, and they do not go together.",
      "[!=blamed !=yield] All the way here you knew what you would do. Now you are here.",
      "[!=blamed !=yield] There is {thing}, and there are you, and somewhere {who} {is|are} waiting.",
      "Whatever you do, somebody will ask you why.",
      "[!=blamed !=yield] You weigh {thing} in your hand. It has become heavier since you know.",
      "[!=blamed !=yield] Now it is not a question of how any more. It is a question of what.",
      "You have time for one long breath, and then you have to choose.",
      "[!=blamed !=yield] You think of {whom}, and of what {she} did not tell you.",
      "[=yield] {who} {looks|look} up at you, and it is for you to say.",
      "[=yield] You are standing, and {who} {is|are} not. Everything else is up to you.",
      "[=yield] Your arm is still raised. {who} {waits|wait} to see where it will go.",
      "[=blamed] You could say one word, and {who} would be free, and you would not.",
      "[=blamed] {who} {is|are} paying for what you did. Nobody knows it but you.",
      "[=blamed] You can go on, and nobody will ever ask. That is one of the ways.",
      "[=blamed] It was you, and they have {whom}. It is surprising how quiet one can be.",
      "[=blamed] {who} {has|have} said three times that it was somebody else. {she} {is|are} right, and you are the somebody.",
      "Two roads, and at the end of each somebody who will curse you for the other.",
      "Whatever you do now, there is a morning after it, and you will be the one who wakes up.",
      "[!=blamed !=yield] You look for a third way, and there are only the two, and they look back at you.",
      "The world is very large and very old, and just now it waits for you to make up your mind."
    ],
    "thread_done.brought": [
      "You bring it to {whom}, and it is over.",
      "You have done what you were asked, and {who} {has|have} what {she} wanted.",
      "{who} {looks|look} at it, and at you, and {needs|need} a moment.",
      "It is done. {who} {had|had} not believed it until now.",
      "There it is, and there {who} {is|are}, and that was the whole of it.",
      "You put it down in front of {whom}. The way here was longer than it looks.",
      "{who} {takes|take} it, and something in {hm} comes to rest.",
      "The job is done, and you feel how light your shoulders are.",
      "You had imagined this moment louder.",
      "[kind] {who} {laughs|laugh} and {cries|cry}, and {is|are} not sure which.",
      "[sour] {who} {nods|nod}. From {hm} that is a speech.",
      "[nobody] It is done, and there is nobody here to say so but you."
    ],
    "thread_done.given_back": [
      "You give it back to the one it was taken from.",
      "It goes home. You had been paid to take it elsewhere, and it goes home.",
      "You turn the whole thing round, and bring it back to where it began.",
      "It was never {whose}, and now it is where it belongs.",
      "You knock, you hold it out, and somebody stands there and cannot speak.",
      "One person has got back what was lost, and another will be angry with you.",
      "You have done the wrong job, and done it well, and it feels like the right one."
    ],
    "thread_done.sold": [
      "You sell it, and do not ask what for.",
      "It goes to somebody with money and no questions.",
      "You do not bring it to {whom}. You bring it to somebody who pays better.",
      "It is a good price. You say that to yourself a few times.",
      "Somebody else has it now, and you have the money, and {who} {has|have} neither.",
      "The buyer looks at it only once, and you see that you asked too little."
    ],
    "thread_done.kept": [
      "You keep it.",
      "Nobody will get it. It stays with you.",
      "You had meant to bring it back. It is in your pack, and it stays in your pack.",
      "{who} will wait, and then {she} will understand.",
      "You say to yourself that it is only for the time being.",
      "It suits you. That was not the reason, but it suits you.",
      "You close your hand over it, and with that it is decided."
    ],
    "thread_done.truth": [
      "You tell the truth, all of it, in the right order.",
      "You say how it was. It takes less time than the lie would have.",
      "You leave nothing out, not even your own part in it.",
      "It is quiet when you have finished. Then somebody clears their throat.",
      "You had been asked for something else, and you bring the truth.",
      "Nobody thanks you for it, and nobody can say that it is not so.",
      "You say it to {whose} face, and {she} {looks|look} away first."
    ],
    "thread_done.let_go": [
      "You let it go.",
      "You open your hand, and that is the end of it.",
      "You do nothing, and you do it on purpose.",
      "It goes its own way, and you stand there and watch it go.",
      "You could have. You did not.",
      "What nobody has cannot be taken from anybody.",
      "You turn round and go home without it, and it is a good walk."
    ],
    "thread_done.destroyed": [
      "You destroy it, and it takes longer than you thought.",
      "Nobody will have it now, and nobody will have to want it any more.",
      "You break it, and break the pieces, and then you feel better, and then you do not.",
      "It burns, it cracks, it is gone, and the land is lighter by one such thing.",
      "You make an end of it, with your own hands, and wash them afterwards.",
      "There were many who wanted it. Now there is some dust."
    ],
    "reward.coins": [
      "You get {coins}. {reward}",
      "The pay is {coins}. {reward}",
      "{coins}, counted into your hand.",
      "There are {coins} in it for you, and you have earned them.",
      "You are paid: {coins}. {reward}",
      "{coins}, says the hand that holds them out, and your own hand agrees.",
      "{reward} It comes to {coins}."
    ],
    "reward.other": [
      "Your pay: {reward}",
      "And this is what you get for it: {reward}",
      "You are not sent away with empty hands. {reward}",
      "There is something for you, too. {reward}",
      "{reward} That was the agreement, and it is kept.",
      "What you get out of it is this. {reward}"
    ],
    "thread_failed.lost": [
      "It is lost, and the job with it.",
      "You no longer have it, and without it there is nothing to bring.",
      "It is somewhere, and you are here, and it will not come back.",
      "You will have to tell {whom}. You begin to look for the words.",
      "There was one of them in the whole world, and it is gone.",
      "You look through your pack once more. It does not help.",
      "That was that. It cannot be done now, not by you."
    ],
    "thread_failed.dead": [
      "Somebody is dead, and the job with them.",
      "There is nobody left to bring it to.",
      "You come too late by one life.",
      "It was all about one person, and that person is not there any more.",
      "What you promised was promised to the living.",
      "You stand there with your good news, and there is nobody to have it."
    ],
    "thread_failed.broken": [
      "It is broken, and cannot be brought to anybody.",
      "You have it still, in more pieces than before.",
      "Nobody will want it like that.",
      "It was to be brought whole. It is not whole.",
      "You try to fit it together, and it is no use, and you know it.",
      "There is a crack in it that goes all the way through the job."
    ],
    "thread_lapsed": [
      "You are too late.",
      "You did not go, and the days did.",
      "It has been settled without you.",
      "There was something that you were going to do.",
      "Time has done it for you, in its own way.",
      "{who} {has|have} stopped waiting for you.",
      "You had put it off, and now it has put you off.",
      "Nobody asks you about it any more. It is over.",
      "You remember it, and it is too late to remember it.",
      "While you were elsewhere, it has found its own end.",
      "That was the day by which it should have been done.",
      "[kind] {who} had held it open for you as long as {she} could.",
      "[sour] {who} had not expected you to come, and you did not."
    ],
    "clue": [
      "You learn one of the ways to end it. {text}",
      "So it can be done, and this is how. {text}",
      "Somebody knows a weak spot, and now you know it, too. {text}",
      "“{text}” {who} {says|say} it, and {looks|look} round at once.",
      "{who} {has|have} kept that to {self} for a long time. {text}",
      "There is a crack in the whole great thing, and here it is. {text}",
      "You had thought that nothing could be done about it. {text}",
      "You repeat it until you know it by heart. {text}",
      "It sounds simple. It is probably only short. {text}",
      "It may not look like much. Keep it. {text}",
      "{who} {gives|give} it to you as one gives somebody a key. {text}",
      "Nobody who wants to stop it should go without this. {text}",
      "You ask for it to be said once more, slowly. {text}",
      "It is a small thing to know about something so large. {text}",
      "There is an end to this, and one way there begins like this. {text}"
    ],
    "foe.comes": [
      "{who} {comes|come} at you.",
      "{who} {comes|come} out of the side you were not watching.",
      "Something moves, and then it is {who}, and then it is close.",
      "{who} {has|have} seen you, and {comes|come} to see you better.",
      "You are not alone any more. {who} {has|have} arrived.",
      "{who} {comes|come} on, not fast, like somebody who knows that you have nowhere to go.",
      "There is a sound, there is a smell, and there {is|are} {who}.",
      "{who} {steps|step} into the light, what there is of it.",
      "[beast] {who} {comes|come} low along the ground, and {does|do} not blink.",
      "[beast out] The bushes part, and {who} {looks|look} out of them, at about the height of your chest.",
      "[person] {who} {comes|come} up to you with one hand behind {her} back.",
      "[many] {who} come at you, side by side, and take up all the room there is.",
      "[night] Out of the dark {comes|come} {who}, with some of the dark still on {hm}.",
      "[again] {who} {is|are} back.",
      "Your hand is still on your bread when {who} {comes|come} into sight.",
      "You hear {whom} before you see {hm}, and then you see {hm}.",
      "Something has smelled you, heard you or been told about you. It is {who}.",
      "{who} {comes|come} round the corner, and {is|are} as surprised as you are, but not for as long.",
      "The ground tells your feet about it first. Then {who} {is|are} there.",
      "[person] {who} {walks|walk} toward you like somebody who has already practised the sentence.",
      "[beast furry] Two ears, a back, and then the whole of it: {who}.",
      "[in] The light at the end of the passage goes out, because {who} {stands|stand} in front of it.",
      "[rain/storm] The rain opens, and {who} {comes|come} through, and {does|do} not seem to mind it.",
      "[beast !furry] First there is a sound, then a shape, and then the whole of it: {who}.",
      "[beast !furry] What you took for a part of the ground gets up, and is {who}."
    ],
    "foe.waits": [
      "{who} {stands|stand} in the way, and {has|have} time.",
      "{who} {is|are} here, and {was|were} here first.",
      "You look up, and there {is|are} {who}, between you and where you want to go.",
      "{who} {does|do} not move. {she} {looks|look} at you, and {does|do} not move.",
      "This place belongs to {whom}, for the moment.",
      "{who} {has|have} been waiting for something, and it may be you.",
      "You see {whom} before you hear {hm}. {she} {makes|make} no secret of it.",
      "There {is|are} {who}, and there is only one way past.",
      "[beast] {who} {lies|lie} there like a heap of something, and the heap breathes.",
      "[beast] {who} {has|have} the good spot, and {knows|know} it.",
      "[person] {who} {holds|hold} something behind {her} back, and it is not flowers.",
      "[many] {who} have spread out, so that there is always one of them where you want to go.",
      "[in] Your light touches the far wall, and in front of the wall {stands|stand} {who}.",
      "[night] Two points of light hang in the dark, and they belong to {whom}.",
      "You could go round {whom}. You would have to go round the hills as well.",
      "Whoever wants to get through here has to talk to {whom}, or not talk at all.",
      "{who} {has|have} noticed you, and {does|do} not think much of it yet.",
      "You stop, and {who} {looks|look} glad that something is happening.",
      "{who} {sits|sit} where the way is narrow. {she} {has|have} chosen it well.",
      "[person] {who} {whistles|whistle} something, and {breaks|break} off when {she} {sees|see} you.",
      "[person] {who} {tests|test} the edge of something with {her} thumb, for you to see.",
      "[beast furry] {who} {yawns|yawn}. It is mostly for the teeth.",
      "[many] {who} are playing dice. They stop, one after another, without picking up the dice."
    ],
    "foe.wakes": [
      "{who} {opens|open} one eye, and it is looking at you.",
      "Something stops snoring. It is {who}.",
      "{who} {lifts|lift} {her} head, and it goes on lifting for quite a while.",
      "You had hoped that {who} would sleep a little longer.",
      "{who} {stretches|stretch}, and in the middle of it {she} {sees|see} you.",
      "There was a heap in the corner. It stands up, and is {who}.",
      "{who} {wakes|wake} up badly. Some do.",
      "A small stone rolls, and {who} {is|are} awake.",
      "[many] First one of them wakes, and then he wakes the others.",
      "[person] {who} {sits|sit} up, {reaches|reach} for {her} boots, and then for something else."
    ],
    "foe.hunts": [
      "{who} {has|have} your scent.",
      "{who} {is|are} behind you, not close, and not going away.",
      "You go left, and after a while {who} {goes|go} left.",
      "Something is following you with a good deal of patience, and it is {who}.",
      "{who} {has|have} chosen you out of everything that walks here.",
      "Every time you stop, {who} {stops|stop} one step later.",
      "You are being looked for, and {who} {knows|know} how to look.",
      "[beast furry] {who} {puts|put} {her} nose to the ground where you have stood.",
      "[person] {who} {bends|bend} down to your footprint, and {measures|measure} it with {her} hand.",
      "[in] In here there are only so many corners, and {who} {knows|know} them all.",
      "[night] You cannot see {hm}. You can hear how {she} {goes|go} round you.",
      "You wash off your smell in a stream, and {who} {knows|know} the stream.",
      "{who} {is|are} not in a hurry. That is the part you do not like.",
      "The birds go quiet behind you, always the same distance behind you. It is {who}.",
      "You double back, and find your own footprints with somebody else's in them: {whose}.",
      "[person] They have described you to everybody, and well. {who} {is|are} asking at every door.",
      "[many] {who} have split up, so as to find you from more than one side."
    ],
    "foe.flees": [
      "{who} {runs|run}.",
      "{who} {has|have} thought better of it, and {goes|go}, quickly.",
      "You see {whom} from behind, and getting smaller.",
      "{who} {looks|look} at you, {looks|look} at the way out, and {chooses|choose} the way out.",
      "That was enough for {whom}.",
      "{who} {drops|drop} everything and {goes|go}.",
      "There is some dust, and there was {who}.",
      "[beast furry] {who} {turns|turn} on {her} heel and {goes|go} through the hedge, not over it.",
      "[person] {who} {remembers|remember} an appointment.",
      "[many] One of them runs, and then none of the others wants to be the last.",
      "[beast !furry] {who} {goes|go} back to wherever such things come from."
    ],
    "foe.talks": [
      "{who} {wants|want} to talk.",
      "{who} {holds|hold} up one hand. It is empty, as far as you can see.",
      "“Wait,” {says}, and it seems worth a moment.",
      "{who} {lowers|lower} what {she} {is|are} holding, by about half.",
      "There is a pause, and {who} {uses|use} it to say something.",
      "{who} {would|would} rather speak than bleed, and {says|say} so.",
      "Nobody has struck yet. {who} {begins|begin} a sentence.",
      "{who} {asks|ask} what you want here. It is a good question, and a good sign.",
      "[many] One of them steps forward, and the others let him.",
      "[beast] {who} {makes|make} a sound that is not a growl. It might be the beginning of something."
    ],
    "foe.yields": [
      "{who} {gives|give} up.",
      "{who} {puts|put} {her} weapon on the ground, and {pushes|push} it over to you with one foot.",
      "{who} {has|have} had enough, and {shows|show} you both hands.",
      "{who} {goes|go} down on one knee, and then on the other.",
      "“Enough,” {says}, and it is.",
      "{who} {sits|sit} down where {she} {is|are}. It is over.",
      "[beast furry] {who} {lies|lie} down, {turns|turn} {her} throat to you, and {waits|wait}.",
      "[beast] {who} {pulls|pull} in everything that sticks out.",
      "[many] They look at each other, and then their weapons fall, one after another.",
      "{who} {asks|ask} for {her} life, quite politely.",
      "[beast !furry] {who} {goes|go} quite still, and lets you decide."
    ],
    "fight_begin.you": [
      "You strike first.",
      "You do not wait for it to begin. You begin.",
      "You have said all you had to say, and now your arm says something.",
      "You take one step forward, and with that it has begun.",
      "You draw. {foes} {sees|see} it, and {draws|draw} the right conclusion.",
      "There are things one cannot talk about with {foes}.",
      "You go for {foes}, before you can think of a reason not to.",
      "Somebody has to start. It is you.",
      "You come at {foes} with everything you have.",
      "[night] You strike out of the dark, and that is worth something.",
      "[person] {who} {is|are} still talking when you begin.",
      "[beast] You shout, to make yourself larger, and go in."
    ],
    "fight_begin.they": [
      "{who} {strikes|strike} first.",
      "{who} {does|do} not wait for an answer.",
      "There is a moment when it could still go either way. Then {who} {ends|end} the moment.",
      "{who} {comes|come} for you, and there is nothing more to discuss.",
      "You see it in {her} shoulders before it comes. {who} {attacks|attack}.",
      "You had a sentence ready. {who} {has|have} something else.",
      "{who} {lets|let} out a sound, and it is not a word, and it means you.",
      "Now it is a fight. {who} {has|have} decided so.",
      "[beast furry] {who} {lowers|lower} {her} head, and then it is all teeth and weight.",
      "[person] {who} {spits|spit} in {her} hands and {comes|come} at you.",
      "[many] They come from two sides, as if somebody had taught them that.",
      "[sour] {who} {has|have} been looking forward to this."
    ],
    "fight_begin.ambush": [
      "{who} {has|have} been waiting for you.",
      "It was too quiet, and now you know why: {who}.",
      "{who} {is|are} on you before you have seen {hm}.",
      "Something falls on you from above, and it is {who}.",
      "What you had taken for a shadow has arms, and is {who}.",
      "{who} {lets|let} you go by, and then {comes|come} from behind.",
      "You think: this would be a good place for it. {who} {thinks|think} so, too.",
      "There is a whistle, and it is not a bird. {who} {comes|come} out of hiding.",
      "[beast furry] The ground in front of you opens its mouth. It is {who}.",
      "[many] They stand up out of the grass on both sides of you.",
      "[night] A hand comes out of the dark, and {who} {comes|come} with it.",
      "[in] {who} {steps|step} out behind you and {stands|stand} in the only way out."
    ],
    "blow.hit": [
      "You hit {whom} for {num}.",
      "You find the gap, and it costs {whom} {num}.",
      "{who} {was|were} watching your eyes. {she} should have watched your feet.",
      "You put your weight behind it, and {who} {takes|take} a step back.",
      "It goes in, and {who} {makes|make} a small, surprised sound.",
      "One, two, and the second one lands: {num}.",
      "You let {whom} come, and meet {hm} half way.",
      "{who} {tries|try} to turn away from it, and {turns|turn} into it.",
      "That one was for the look on {her} face.",
      "Your arm does it before you have quite decided.",
      "{who} {has|have} an answer ready for the other side.",
      "You feel it all the way up to the shoulder, and so {does|do} {who}.",
      "[beast furry] You hit something that is mostly hair, and under the hair it hurts: {num}.",
      "[beast] {who} {bites|bite} at the place where you have hit {hm}.",
      "[many] You hit the one in front, and those behind him feel it.",
      "[=shoot/=throw] It flies, it is there, and it stays there.",
      "[=grapple] You bend something of {hers} in a direction it does not know.",
      "[nat20] It is the best blow of your life, and nobody is counting but you:",
      "[again] The same spot as before. {who} had just begun to forget it.",
      "[night] You strike at the sound of breathing, and the breathing changes.",
      "[beast !furry] You strike where a heart ought to be, and it seems to be about right."
    ],
    "blow.miss": [
      "You miss {whom}.",
      "Your blow goes where {who} {was|were}.",
      "{who} {is|are} not there. {she} {is|are} standing right beside it.",
      "You cut the air into two pieces, and they grow together again.",
      "It would have been a good one, against somebody slower than {who}.",
      "{who} {ducks|duck}, and it goes over {her} head with a good deal of wind.",
      "You slip on something, and that is that blow gone.",
      "Your weapon hits the ground, and your teeth ring.",
      "{who} {moves|move} only by a hand, and a hand is enough.",
      "You had aimed for the left. {who} had thought of the left.",
      "[beast furry] You strike off some hair. {who} {has|have} plenty.",
      "[many] There are several of them, and you manage to hit none.",
      "[night] You hit a shadow. It was not one of the ones that bleed.",
      "[nat1] You very nearly hit yourself, and everybody has seen it.",
      "[tired] Your arm goes out, and takes its time about it.",
      "[=shoot/=throw] It goes past, and you hear it land somewhere where it matters to nobody.",
      "{who} {steps|step} aside, like somebody letting a cart pass.",
      "You put everything into it, and everything goes past.",
      "Your foot finds a hole, and your blow finds the sky.",
      "You hit what {she} {stands|stand} beside. It falls over, and {she} {does|do} not.",
      "The moment was there. You can still see it, going away.",
      "{who} {bends|bend} back further than you would have thought possible.",
      "[person] It lands on {her} sleeve, and only the sleeve will need a needle.",
      "[person] {who} {turns|turn} it away with one hand, and {looks|look} almost sorry.",
      "You were sure of that one. So {was|were} {who}, and {she} {was|were} right.",
      "You swing too early, and have to wait for the rest of it to go by.",
      "{who} {was|were} still there when you began.",
      "Between {whom} and your blow there is room for a second one.",
      "[person] “Too high,” {says}, and {is|are} right.",
      "[person] {who} {does|do} not even put down what {she} {has|have} in the other hand.",
      "[person] You cut a button off {whom}. It rolls away, and nobody goes after it.",
      "[person] {whose} hat comes off, and the rest of {hm} stays on.",
      "The stone that you hit sings, and your whole arm sings with it.",
      "It was a good blow, with nobody at the other end of it."
    ],
    "blow.answer": [
      "{who} {stops|stop} your blow.",
      "{who} {catches|catch} it, and {holds|hold} it for a moment, to show you.",
      "Your blow meets something hard, and it is {whose} answer.",
      "It lands, and {who} {takes|take} it as a wall takes rain.",
      "{who} {turns|turn} it aside with a flick, as if chasing off a fly.",
      "Between you and {whom} there is suddenly something hard.",
      "It slides along {her} arm and off at the elbow.",
      "{who} {gives|give} way by just as much as is needed.",
      "[beast] It bounces off a plate you had taken for a shoulder.",
      "[beast] {whose} hide has seen better blades than that.",
      "[many] Another one puts his arm in the way, and does not even look at you.",
      "You strike well, and {who} {answers|answer} better."
    ],
    "blow.head": [
      "You hit {whom} on the head.",
      "There is a sound as if somebody had knocked on a full barrel. That was {whose} head.",
      "You catch {hm} above the ear, and {her} eyes look in two directions.",
      "{who} {forgets|forget} what {she} {was|were} about to do.",
      "Right on the crown. {who} {sits|sit} down to think about it.",
      "You had not aimed for the head. {who} {had|had} put it there.",
      "[beast furry] You hit {hm} on the nose, and that is where it counts.",
      "It costs {whom} {num}, and everything {she} knew about today."
    ],
    "blow.ability": [
      "You use what you know, and {who} {feels|feel} it.",
      "{who} {has|have} no answer to that, for {she} {has|have} never seen it.",
      "There is a light, or a sound, or neither, and {who} {is|are} on the ground.",
      "You reach for it, it comes, and {who} {is|are} in its way.",
      "What you have in your hand now has no weight, and it hits {whom} like a wall.",
      "You do not have to go near {hm} for that.",
      "{who} {looks|look} at you as if you had cheated. You have, a little.",
      "It works as it should, and {who} {finds|find} out what it is good for.",
      "[beast] {who} {understands|understand} everything that bites, but not that.",
      "[many] It goes through all of them like a draught through a house.",
      "[night] For a moment it is as bright as day, and {who} {is|are} in the middle of it.",
      "It costs you something, and it costs {whom} more:"
    ],
    "blow.struck": [
      "{who} {hits|hit} you for {num}.",
      "{who} {finds|find} the one place you had not covered.",
      "It comes from below, where you were not looking.",
      "You see stars, and it is not night.",
      "{who} {gets|get} through, and you hear it before you feel it.",
      "You stop most of it. The rest is {num}.",
      "It is the same spot as before, and {who} {knows|know} it.",
      "You step back, and the step costs you {num}.",
      "[beast furry] There are teeth, and then there is less of you.",
      "[beast] {who} {throws|throw} {her} whole weight at you, and there is a lot of it.",
      "[person] {who} {fights|fight} badly and {hits|hit} well.",
      "[many] You watch the left one, and the right one hits you.",
      "[night] Something comes out of the dark, and it is quicker than your eye.",
      "[low] {num} more. You begin to hear your own heart.",
      "[deep] It lifts you off your feet, and the ground takes over from there.",
      "{who} {feints|feint} once, and you believe {hm}.",
      "{who} {is|are} quicker this time, and it costs you {num}.",
      "It gets past your elbow, and your ribs tell you all about it.",
      "You take it on the shoulder, and the shoulder takes it badly.",
      "You had the right idea, a little too late. That makes {num}.",
      "It lands, and for a moment you forget what you were going to do.",
      "{who} {catches|catch} you with the end of it, and it is a hard end.",
      "Something hits you in the side, and the side was not ready.",
      "You block high. It was meant low. That is {num}.",
      "The blow drives you back three steps, and you keep your feet under you.",
      "You taste iron, and it is not food.",
      "{num}: you feel each of them singly.",
      "[scratch] It is a scratch, and it burns as if it were more.",
      "[scratch] Only the skin has got it. There is more of you below that.",
      "[beast] {who} {gets|get} hold of your sleeve, and of some of what is in it.",
      "[person] “There,” {says}, and you have to agree.",
      "[many] You count them, and forget one. That one hits you.",
      "[hurt] It hits you where you were hit before, and nothing there had healed.",
      "[rain/storm/snow] You slip, and that is all {who} {needs|need}.",
      "[beast !furry] You had not known that {she} could do that. It costs you {num}."
    ],
    "blow.missed": [
      "{who} {misses|miss} you.",
      "It goes past your ear, and says something on the way.",
      "{who} {strikes|strike}, and you are somewhere else.",
      "You catch it on your arm, and push it away.",
      "You feel the wind of it on your neck.",
      "{who} {hits|hit} the wall behind you. The wall has a hole now.",
      "You bend your knees, and it goes over.",
      "{who} {has|have} put too much into it, and {has|have} to run after it.",
      "It takes a button. You had two of those.",
      "[beast furry] The jaws close with a snap on nothing at all.",
      "[many] They get in each other's way, and you are glad of it.",
      "[night] {who} {strikes|strike} at the place where your voice was.",
      "You block it, and your whole arm hums.",
      "{who} {stumbles|stumble}, and that saves you. You will not mention it.",
      "You pull your stomach in, and it is just enough.",
      "The blow comes, and you let it through where you were a moment ago.",
      "{who} {swings|swing} wide, and you feel it in your hair.",
      "You drop to one knee, and something goes whistling over you.",
      "It hits your pack, and your pack has had worse.",
      "{who} {aims|aim} well, at somebody a little taller.",
      "You turn on one heel. It goes by like a cart that does not stop here.",
      "It slides off your shoulder, and leaves only a warm place.",
      "You jump back, and land where you wanted to be in any case.",
      "{whose} blow meets your weapon, and the two of them say something short.",
      "You see it in {her} shoulders before it comes.",
      "You swing your coat round, and {who} {hits|hit} only the coat.",
      "It was a good blow. You have only seen one like it before.",
      "The ground gets it, and the ground does not hit back.",
      "[beast] {who} {leaps|leap}, you do not, and that is the difference.",
      "[beast furry] Claws go through the air where your face has just been.",
      "[many] Two of them strike at once, and they very nearly hit each other.",
      "[rain/storm/snow] {who} {slips|slip} on the wet ground, and it goes past you.",
      "[low] You could not have taken that one. You did not have to.",
      "[beast !furry] {who} {strikes|strike}, whatever it is that {she} {strikes|strike} with, and it misses."
    ],
    "fight_end.won": [
      "It is over, and you are the one still standing.",
      "{foes} {is|are} on the ground, and you are not, and that is how one tells.",
      "It gets quiet. You notice that you have been holding your breath.",
      "You wipe your hands. {foes} will not trouble anybody again.",
      "You have won, and your knees find out about it last.",
      "That was that. {foes} {has|have} stopped moving, and after a while so have you.",
      "You stand there and wait for the next one. There is no next one.",
      "You have {hp} {n:Health Point|Health Points} left, and nobody left to spend them on.",
      "It took longer than it will take to tell.",
      "You look at what you have done, and it looks smaller than it felt.",
      "[beast] {foes} {lies|lie} there, and {is|are} only an animal, and it was only hungry.",
      "[hurt] That was a victory, and you would not like to have another one like it.",
      "[well] Nobody would believe that you have been in a fight. You are not even dirty.",
      "[many] You count them twice. All of them are down.",
      "[night] The dark comes back and covers most of it.",
      "[with] You look round for each other first, and at {foes} second."
    ],
    "fight_end.fled": [
      "You run, and nobody writes that down.",
      "You turn round and go, as fast as you can, and it is the right thing to do.",
      "You leave {foes} the field. It was not a very good field.",
      "You are away. Your honour will catch up with you later.",
      "You run until there is only you and your breath.",
      "{foes} {keeps|keep} the place, and you keep your skin. It is a fair deal.",
      "[!noblow] There is a time to fight, and it has just gone by.",
      "[noblow] You are gone before it can become a fight.",
      "[noblow] You see {foes}, you see the way out, and you do not think about it for long.",
      "You throw something, you jump over something, and you are gone.",
      "[hurt] You run with one hand on the hole in your side.",
      "[night] You run into the dark, and the dark lets you in.",
      "[with] “Now,” you say, and you both run, and do not stop to ask who said it first.",
      "You live, and that was the more important half of it."
    ],
    "fight_end.yielded": [
      "{who} {gives|give} up, and it is over.",
      "{who} {lets|let} go of the weapon, and it seems very loud when it falls.",
      "{who} {is|are} on {her} knees, and it is for you to say what comes next.",
      "“You have won,” {says}, and {seems|seem} to feel better for having said it.",
      "It stops as suddenly as it began. {who} {has|have} had enough.",
      "You hold back the last blow. It is not needed.",
      "{who} {looks|look} up at you, and {waits|wait}.",
      "[beast] {who} {lies|lie} flat and {looks|look} away from you, and that is how beasts say it.",
      "[many] They throw everything down in a heap, and step back from the heap.",
      "There is still a lot of fight in you, and nobody left to have it with."
    ],
    "fight_end.driven": [
      "{who} {has|have} had enough and {goes|go}.",
      "{foes} {goes|go} back the way {she} came, quicker and with less pride.",
      "You shout after {hm}. It is not a very clever word, but it is loud.",
      "[!noblow] You have not beaten {foes}. You have only become too expensive.",
      "[noblow] {foes} {gives|give} way before it has begun.",
      "[noblow] You have only shown what would happen, and {foes} {believes|believe} you.",
      "[noblow] {who} {looks|look} at you once more, and {goes|go}. Not a blow has been struck.",
      "{who} {draws|draw} back, step by step, and {does|do} not turn round until it is far enough.",
      "There is the way, and there is nobody on it any more.",
      "{foes} will think twice, and then come somewhere else.",
      "[beast] {who} {gives|give} you one last look, and {limps|limp} off into the green.",
      "[many] One after another they remember that they have other things to do.",
      "You stand there until you cannot hear {hm} any more."
    ],
    "fight_end.lost": [
      "You lose.",
      "You are on the ground, and {foes} {is|are} not.",
      "You gave what you had, and {foes} had more.",
      "Your arm goes up once more, and nothing is in it.",
      "It is decided, and not by you.",
      "You try to stand, and everything else stands instead.",
      "You have fought well, and that is no use to you just now.",
      "There is a boot, and it is quite near, and it is not yours.",
      "{who} {waits|wait} to see whether you will get up again. You do not.",
      "[many] There was always one more of them than you had hands for."
    ],
    "fight_end.talked": [
      "It ends in words.",
      "[!noblow] Nobody quite knows who stopped first.",
      "[!noblow] You are both out of breath, and that is a good moment to talk.",
      "You put your weapon down where {who} can see it, and {she} {does|do} the same.",
      "One sensible word, and all at once nobody can remember what it was about.",
      "You and {who} find out that you had both been told something else.",
      "[!noblow] It was going to be a fight to the death. It turns into a conversation.",
      "{who} {offers|offer} you a drink. That was not to be expected.",
      "[many] They talk among themselves, and then the oldest one nods.",
      "You part without blood, and a little embarrassed.",
      "[noblow] You talk before anybody strikes, and then nobody needs to.",
      "[noblow] It is settled with words, and the weapons have come along for nothing.",
      "[noblow] {foes} {steps|step} aside. It is surprising what one can say to people.",
      "[noblow beast] You talk nonsense in a low voice, and {foes} {loses|lose} interest in you.",
      "[noblow] Nobody has bled, nobody has shouted, and the way is free."
    ],
    "fight_end.spared": [
      "You let {whom} go.",
      "[!noblow] You could have. You put your weapon away.",
      "{who} {looks|look} at you, and {does|do} not understand it yet.",
      "You step back, and give {hm} the way.",
      "You say one word: go. {who} {goes|go}.",
      "[!noblow] There was one more blow in your arm. You keep it.",
      "{who} {backs|back} away, and {bows|bow}, or {trips|trip}. It could be either.",
      "[beast] {who} {limps|limp} away. At the edge of the trees {she} {turns|turn} round once.",
      "[many] You let them go, all of them, and they carry each other.",
      "Somebody will tell of this, and perhaps it will be {who}."
    ],
    "recall.person": [
      "{who} {has|have} not forgotten what you did {ago}.",
      "{who} {remembers|remember} you, and what came with you.",
      "You have met before, {ago}, and {who} {has|have} kept count since.",
      "There is something between you and {whom}, and it has been there since {ago}.",
      "Out of {whose} eyes {ago} looks at you, too.",
      "You know each other. It was {ago}, and neither of you has changed clothes.",
      "[=steal] {who} {looks|look} at your hands. The last time they took {thing}.",
      "[=steal] {who} still {misses|miss} {thing}. It has been gone since {ago}, like you.",
      "[=steal] Since {ago} {who} {has|have} been looking for {thing}, and for you.",
      "[=steal] {who} {pats|pat} {her} pockets when {she} {sees|see} you. {she} {has|have} learned.",
      "[=steal] You still have {thing}, and {who} still {has|have} the empty place.",
      "[=steal] {who} {asks|ask} whether {thing} {t:is|are} well.",
      "[=lie] {who} {believed|believed} you once, {ago}. {she} {smiles|smile} about it now, a little.",
      "[=lie] You told {whom} something {ago}, and it was not so.",
      "[=lie] {who} {weighs|weigh} every word you say, and has done so since {ago}.",
      "[=lie] “Is that as true as the last one?” {asks}.",
      "[=lie] Your story from {ago} is still going round. {who} {tells|tell} it to others now, as a joke.",
      "[=promise] You gave {whom} your word {ago}, and it is still out there.",
      "[=promise] {who} {does|do} not mention what you promised {ago}. {she} {looks|look} it.",
      "[=promise] There is a promise between you and {whom}, and it is getting no younger.",
      "[=promise] {who} {asks|ask} nothing. {she} only {counts|count} something on {her} fingers.",
      "[=promise] You see {whom}, and you remember at once what you still have to do.",
      "[=kept] You kept your word to {whom} {ago}, and that opens the door wider than a key.",
      "[=kept] {who} {tells|tell} the others that you are the one who came back.",
      "[=kept] Since {ago} {who} {uses|use} your name when {she} {means|mean} that something is certain.",
      "[=kept] {who} {remembers|remember} that you said it and did it.",
      "[=broken] You promised {whom} something, {ago}. Neither of you says it.",
      "[=broken] {who} {looks|look} at you as at an empty cupboard.",
      "[=broken] {who} waited for you, {ago}. You can tell that {she} {is|are} still a little cold from it.",
      "[=broken] “I looked down that road for a whole day,” {says}.",
      "[=gift] {who} still {has|have} {thing}. You gave {them} to {hm} {ago}, and {it} {t:is|are} never far from {hm}.",
      "[=gift] You gave {whom} something {ago}, for nothing, and nobody here has got over it.",
      "[=gift] {who} {touches|touch} {her} coat, where {she} {keeps|keep} {thing}, and {smiles|smile}.",
      "[=gift] {who} {has|have} put something aside for you, because of {ago}.",
      "[=helped] You did something for {whom} {ago}, and it has not gone bad.",
      "[=helped] {who} {gets|get} up for you. {she} {does|do} not get up for many.",
      "[=helped] {who} {tells|tell} somebody who you are, and {tells|tell} it a little larger than it was.",
      "[=helped] Since {ago} there is one more person in the land who is glad when you come in.",
      "[=helped] There {is|are} {who}, for whom you once went a long way.",
      "[=helped] {who} {asks|ask} how you are, and {wants|want} to know.",
      "[=betrayed] {who} {has|have} trusted you with something, {ago}, and you did something else with it.",
      "[=betrayed] You see {whom}, and you see what you kept.",
      "[=betrayed] {who} {says|say} good day, and nothing else, and it is louder than the rest.",
      "[=betrayed] {who} {asks|ask} what you got for it.",
      "[=betrayed] {who} {has|have} told everybody who would listen, since {ago}.",
      "[=failed] You were going to do something for {whom}, {ago}. It did not get done.",
      "[=failed] {who} {does|do} not blame you. {she} {says|say} so twice.",
      "[=failed] You could not help {whom} {ago}, and you see now what has come of it.",
      "[=failed] What you did not manage {ago} sits between you like a third person.",
      "[=spared] You let {whom} go, {ago}. {she} {has|have} not forgotten it either.",
      "[=spared] {who} {is|are} alive, and {looks|look} at you as at the reason.",
      "[=spared] {who} {lifts|lift} one hand, the empty one. The last time you put your weapon away.",
      "[=spared] There was one more blow in your arm {ago}, and here {is|are} the one it was for.",
      "[=spared] {who} {steps|step} aside for you. It is all {she} can do, and {she} {does|do} it.",
      "[=beaten] You fought {whom} {ago}, and {who} still {walks|walk} a little to one side because of it.",
      "[=beaten] {who} {rubs|rub} the place, without noticing.",
      "[=beaten] The last time you met, {who} {was|were} lying down.",
      "[=beaten] {who} {looks|look} at your weapon, and {remembers|remember} it from the other end.",
      "[=fled] You ran from {whom} {ago}. {who} {has|have} told that story, too.",
      "[=fled] The last time {who} saw you, {she} saw you from behind.",
      "[=fled] You know {whom}. You have an old race to finish.",
      "[=saved] {who} pulled you out of it {ago}. You would not be standing here otherwise.",
      "[=saved] You owe {whom} your life, and you have it with you.",
      "[=saved] {who} {looks|look} you over, as one looks at something one has mended.",
      "[=saved] {who} {asks|ask} whether you have been eating.",
      "[=captured] You have slept on {whose} straw, {ago}, and you remember the pattern.",
      "[=captured] The last time you saw {whom}, there were bars between you.",
      "[=captured] {who} {asks|ask} how you liked it. It was {ago}, and you did not.",
      "[=seen] {who} caught you at it, {ago}, and {watches|watch} your sleeves.",
      "[=seen] {who} {knows|know} your face from {ago}, when it was looking for a way out.",
      "[=seen] You ran from {whom} once. {who} {stays|stay} near the door today.",
      "[=hurt] You still have the mark from {ago}, and there {is|are} {who} who made it.",
      "[=hurt] Your shoulder knows {whom} before you do.",
      "[=hurt] Something in you takes a step back. It was {who}, {ago}.",
      "[=burn] There was a fire, {ago}, and {who} can still smell it on you.",
      "[=burn] {who} {looks|look} at your hands, to see whether you have brought matches.",
      "[=burn] {who} {has|have} built it up again since {ago}, and {keeps|keep} a bucket by the door.",
      "[=friend] You have walked with {whom}, {ago}, and your steps still fit together.",
      "[=friend] {who} {tells|tell} you what the others are doing, as if you had been away for an hour.",
      "[=friend] {who} still {has|have} your second spoon.",
      "[=talk] You talked to {whom} {ago}, and both of you remember about half of it.",
      "[=talk] {who} {goes|go} on where you left off {ago}.",
      "[=talk] You have spoken once, {ago}, and that is nearly an old friendship on the road.",
      "[=bought] You did business with {whom} {ago}, and nobody was cheated, as far as you know.",
      "[=bought] {who} {asks|ask} whether {thing} {t:does|do} what {it} should.",
      "[=insult] What you called {whom} {ago} has stayed with {hm}. {she} {has|have} looked it up.",
      "[=insult] You had a word for {whom} {ago}. {she} {has|have} one for you now.",
      "[=did] “You are not going to {did} again?” {asks}.",
      "[=did] {who} {was|were} there when you had to {did}, and {has|have} not said anything about it yet.",
      "[=did] {who} {smiles|smile} before you have opened your mouth. You once wanted to {did}.",
      "[=did won] Since you saw fit to {did}, {who} {thinks|think} that you can do anything.",
      "[=did lost] You once tried to {did}. {who} {was|were} there, and kindly {looks|look} at the sky.",
      "[=calmed] You know what {who} {is|are} afraid of, and {she} {knows|know} that it is in good hands.",
      "[=scared] You once used what {who} {is|are} afraid of. {she} {stands|stand} with {her} back to the wall now.",
      "[=quiet] You know something about {whom} and have told nobody, and {who} {knows|know} that, too.",
      "[=blabbed] You passed on what was {hers}, {ago}. {who} {talks|talk} to you about the weather now, and only that.",
      "[=mended] {who} {has|have} somebody to eat with again, since {ago}, and that was your doing.",
      "[=bond] You did something for what {who} {loves|love} most, {ago}, and that has given you a chair here.",
      "[=refused] You said no to {whom}, {ago}. {she} {does|do} not ask you anything today.",
      "[=crook] You did business with {whom} {ago}, and it was not the kind that one writes down.",
      "[=bargain] There is a bargain between you and {whom}, from {ago}, and {who} {has|have} the better memory.",
      "[=owned] You took the blame off {whom}, {ago}, and {she} still {does|do} not know where to look.",
      "[=silent] {who} {paid|paid} for something that you did, {ago}. Only one of you knows it.",
      "[=covered] You lied for {whom}, {ago}. It is a thread between you, and neither of you pulls on it.",
      "[=attacked] You went for {whom}, {ago}, and every talk since then has been a careful one.",
      "[=freed] You let {whom} out, {ago}, and {she} still {looks|look} up at the sky every now and then.",
      "[=parted] {who} walked with you once, and then walked somewhere else. That was {ago}.",
      "[=left] You went on without {whom}, {ago}, and {she} {has|have} found the way back alone."
    ],
    "recall.place": [
      "Something of yours happened here, {ago}.",
      "You have been at {place} before, and not only to look at the view.",
      "{up:place} {p:remembers|remember} you. So do you.",
      "You see yourself here, {ago}, making a mistake or two.",
      "There is a spot here where you do not like to stand. It is since {ago}.",
      "The last time you were here you left in a hurry.",
      "[=steal] It was here that you took {thing}, {ago}.",
      "[=steal] There is still a clean spot where {thing} {t:was|were}.",
      "[=beaten/=fled/=spared] Here it was, {ago}, and the ground is still a little trodden.",
      "[=beaten/=fled/=spared] It was here that you fought. The grass has got up again. Some of it.",
      "[=beaten/=fled/=spared] You know this place by its stones. One of them you know from very close.",
      "[=hurt] It was here that you were hurt, {ago}, and your foot goes round the place by itself.",
      "[=hurt] This is where you fell, {ago}. It looks quite harmless.",
      "[=burn] It is still black here, from {ago}. That was you.",
      "[=burn] There was more of this place before you came by with a light, {ago}.",
      "[=burn] Grass has begun to grow over it. It is greener than the rest.",
      "[=helped/=betrayed/=failed] It was here that it ended, {ago}, and nobody has put up a stone.",
      "[=helped/=betrayed/=failed] You stand where you stood {ago}, with it in your hands.",
      "[=saved] You woke up here once, {ago}, and you were very glad of the ceiling.",
      "[=captured] You know this place better than you would like. You had {ago} to learn it.",
      "[=parted] It was here that somebody left you, {ago}. The road still looks longer to you from here.",
      "[=promise] You gave your word here, {ago}. It is a good place for remembering that.",
      "“It was here,” says {second}, and need not say what.",
      "{up:second} shows a stranger where you stood, {ago}, and gets it wrong by two steps.",
      "{up:second} knows the story of this place, and you are in it.",
      "[=did] It was here, {ago}, that you saw fit to {did}.",
      "[=did] Here, of all places, you had to {did}. The place has not got over it.",
      "[=did] You stand where you once wanted to {did}, and it looks smaller today.",
      "[=did won] You wanted to {did}, right here, and it worked. The stones look a little proud.",
      "[=did lost] You wanted to {did}, right here. You look at the spot, and the spot looks at you.",
      "[=freed] You got out of here once, {ago}, and now you have walked in on your own two feet.",
      "[=repaired] What you mended here {ago} still holds, and you give it a small knock in passing.",
      "[=broke] It is still broken, from {ago}. Somebody has swept the pieces into a corner.",
      "[=gift] You left something here, {ago}, and somebody has been glad of it.",
      "[=found] It was here that you found something out, {ago}. You look at the spot again. It has said everything.",
      "[=crook] You did a piece of business here, {ago}, and it has not got any cleaner.",
      "[=deep] Under your feet it goes on: you have been down there, {ago}.",
      "[=friend] It was here that {who} came along with you, {ago}, for a day or so.",
      "[=owned] “It was me,” you said here, {ago}. It got very quiet, and you can still hear how quiet.",
      "[=silent] You kept your mouth shut here, {ago}, and you hear it still.",
      "[=killed] Somebody lay here, {ago}, and had already given up. You do not stay long on that spot.",
      "[=mended] Two people sit together here who did not, before you came by {ago}.",
      "This corner and you know each other, from {ago}.",
      "What you did here {ago} has left no mark on {place}. You look for one all the same.",
      "You could draw {place} with your eyes shut, and leave out the part with you in it.",
      "The stones of {place} have seen you before, and have kept it to themselves."
    ],
    "recall.thing": [
      "You know {thing} from before.",
      "You have had {thing} in your hands once already, {ago}.",
      "There {t:is|are} {thing} again. Some things find you.",
      "You remember {thing}. {it} {t:has|have} not become any lighter.",
      "{up:thing}: you had thought that you had seen the last of {them}, {ago}.",
      "So this is where {thing} {t:has|have} got to since {ago}."
    ],
    "recall.power": [
      "{up:power} remember you, and what you did {ago}.",
      "You have been in the way of {power} once already, {ago}.",
      "{up:power} have your name, and behind the name there is a mark.",
      "What you did {ago} is still being talked about, at a long table, by {power}.",
      "You see their sign, and think of {ago}. They think of it, too.",
      "{up:power} do not forget. They even have somebody for it."
    ],
    "end.stopped": [
      "You stop here, and the land goes on without looking up.",
      "You put down your pack, and this time you do not pick it up again.",
      "There is a chair, there is a fire, and there are other people who can go.",
      "You have walked far enough. The road goes on, and somebody else may see where.",
      "It does not end here. You do.",
      "Everything goes on, and you sit and watch it go."
    ],
    "end.dead": [
      "That was your tale, up to its last line.",
      "Somebody will put a stone here, and spell your name nearly right.",
      "The land goes on. It has one more story in it now.",
      "It is told for a while, and then it is told of somebody else.",
      "You are missing from the next morning, and it comes all the same.",
      "What you did stays where you did it."
    ],
    "end.won": [
      "It is done, and the land breathes out.",
      "You have ended it, and most people will never know that it needed ending.",
      "Tomorrow somebody will complain about the weather, because there is nothing worse.",
      "It is over, and you are still here, and that is two good things on one day.",
      "You sit down on the nearest stone. Nobody needs you for an hour.",
      "You look for the trouble, out of habit. There is none."
    ],
    "end.talked": [
      "It ends with words, and they were the right ones.",
      "Nobody has to be buried for it. It hardly feels like an ending.",
      "You talked until it was morning, and by then there was nothing left to fight about.",
      "It ends at a table, with cold soup and two tired people.",
      "There was a war on its way, and somebody has asked it to sit down.",
      "You came with a weapon, and used the other thing."
    ],
    "end.late": [
      "It ends without you.",
      "There was a day when you could have done something, and it was not today.",
      "It has happened, all of it, in the right order.",
      "You come round the last corner, and it is over, and people are sweeping.",
      "Nobody blames you. Nobody knows that there was somebody who could have been asked.",
      "Now it is how things are, and children will think that it was always so."
    ],
    "end.price": [
      "It ends, and it has a price, and somebody else has paid it.",
      "You have won, and you look round for the one you would have told.",
      "It is over. You do the sum, and the sum is right, and you do not like it.",
      "There is a coat on a hook that nobody will fetch.",
      "They thank you for it, and you wish that they would stop.",
      "It had to end, and it ended, and you will go on thinking of the other way."
    ],
    "end.joined": [
      "It ends on the other side of the table, and the chair is comfortable.",
      "You have your reasons, and you go through them every evening.",
      "It is quiet in the land now. You helped with that.",
      "You had come to stop it. You have stayed to see that it is done properly.",
      "People take off their hats to you now, and do not look up while they do it.",
      "There is one voice less against it, and it used to be yours."
    ],
    "because.fits": [
      "You had thought about this beforehand.",
      "You do it as you had been told that it could be done.",
      "This is one of the ways in which it works, and you know it.",
      "Somebody has told you how, and you listened.",
      "You have the right end of it.",
      "You had been given the right hint, and you use it.",
      "This is how it wants to be done."
    ],
    "because.edge": [
      "What you did a moment ago helps you now.",
      "You still have something in your favour, and you spend it.",
      "You had prepared for this, and here it is.",
      "You have that small advantage from before, and small is enough.",
      "It was worth the trouble you took a moment ago.",
      "You go in with one thing they do not have.",
      "Your trouble of a moment ago pays itself back.",
      "You had a step in hand, and now you use it.",
      "Without what you did before, this would look quite different.",
      "You are half a move ahead, for once.",
      "What you noticed earlier comes in useful."
    ],
    "because.help": [
      "{helper} does the other half of it.",
      "You are not doing this alone: there is {helper}.",
      "{helper} holds what has to be held.",
      "“Now,” says {helper}, at the right moment.",
      "You nod to {helper}, and {helper} knows what that means.",
      "With {helper} beside you it is only half as heavy.",
      "[bad] {helper} is in the way, with the best of intentions.",
      "[bad] {helper} sneezes.",
      "[!bad] Four hands are quicker than two, and today there are four.",
      "[!bad] Somebody at your side does the other half of it.",
      "[!bad] You need only nod, and you are helped."
    ],
    "because.tool": [
      "You have the right thing for it: {helper}.",
      "With {helper} it goes better than with bare hands.",
      "You had carried {helper} all this way without knowing why. This is why.",
      "{helper} does most of the work.",
      "It is a job for {helper}, and you have it with you.",
      "[bad] What you hold in your hand is the wrong thing for this.",
      "{helper} {o:was|were} made for exactly that, or might as well have been.",
      "You reach into your pack without looking, and there it is: {helper}.",
      "Anybody can do it with {helper}, and today anybody is you.",
      "Good that you did not throw away {helper}.",
      "[!bad] You have brought the right thing along, and you use it.",
      "[!bad] There is something in your pack for this, and it is on top.",
      "[!bad] With the right thing in your hand it is half as hard.",
      "[!bad] Anybody could do it with what you have there, and today anybody is you."
    ],
    "because.dark": [
      "[good] It is dark, and the dark is on your side.",
      "[good] Nobody can see far tonight, and that suits you.",
      "[good] What little light there is falls somewhere else.",
      "[good] You keep to where it is blackest.",
      "[bad] You cannot see what you are doing.",
      "[bad] It is too dark for this kind of work.",
      "[bad] In this light every edge is a guess.",
      "[bad] The dark is not on anybody's side, least of all yours.",
      "[good] The dark is an old friend of this kind of work.",
      "[good] One lamp less, and this would be nobody's business at all.",
      "[good] You are a shadow among a good many shadows.",
      "[good] It is so dark that people see what they expect to see.",
      "[bad] You have to do it by touch, and touch is not enough.",
      "[bad] There is no light where you need one, and you find that out too late.",
      "[bad] By day you would have seen it.",
      "[bad] You hold your hand up, and have to take it on trust."
    ],
    "because.weather": [
      "[good] The weather helps.",
      "[good] It is just the right weather for that.",
      "[good] The noise of it covers you.",
      "[bad] The weather is against you.",
      "[bad] In this weather nothing holds and nothing carries.",
      "[bad] It is not a day for that.",
      "[bad] The weather gets in between.",
      "[good] The sky is busy, and nobody looks at you.",
      "[good] In such weather people keep their heads down, and that is how you like them.",
      "[good] For once it comes from the right side.",
      "[bad] Your fingers are wet, and wet fingers do as they like.",
      "[bad] The sky has had a hand in that.",
      "[bad] On a dry, quiet day it might have worked.",
      "[bad] What you say or do is blown away before it arrives."
    ],
    "because.mood": [
      "[good] {who} {likes|like} you, and that is half of it.",
      "[good] {who} {wants|want} to be on your side, and {looks|look} only for a reason.",
      "[good] It helps that {who} {thinks|think} well of you.",
      "[good] {who} {has|have} a soft spot for you.",
      "[bad] {who} did not like you to begin with.",
      "[bad] {who} {listens|listen} with {her} arms folded.",
      "[bad] From somebody else {who} might have taken it.",
      "[bad] There is nothing you could say that {who} would like the sound of.",
      "[good] {who} {listens|listen} to you as one listens to a friend.",
      "[good] You have done {whom} good before, and it has not been forgotten.",
      "[good] With you {who} {is|are} ready to believe a little more than usual.",
      "[good] {whose} face opens when it is you.",
      "[bad] {who} {holds|hold} something against you, and {holds|hold} it up in front of {hm}.",
      "[bad] You begin a good way below zero with {whom}.",
      "[bad] {who} {hears|hear} your voice, and {has|have} already decided.",
      "[bad] There is a wall between you and {whom}, and you built some of it yourself."
    ],
    "because.secret": [
      "You know something about {whom}, and {she} {knows|know} that you know.",
      "You do not even have to mention it. {who} {remembers|remember} what you know.",
      "You let one word fall, and it is the right word.",
      "There is a thing that {who} would rather not hear aloud.",
      "It helps to know what is buried, and under which tree.",
      "[bad] {who} {knows|know} what you know, and {hates|hate} you for it."
    ],
    "because.fear": [
      "You know what {who} {is|are} afraid of, and you go carefully round it.",
      "You know where the sore place is, and you do not touch it. That is noticed.",
      "You see to it first that {who} {has|have} nothing to be afraid of.",
      "[good] There is a thing that frightens {hm}, and you let it be seen from far away.",
      "[bad] You have touched the one thing, and {who} {has|have} stopped listening.",
      "[bad] {who} {is|are} afraid, and it has nothing to do with you, and it is no help.",
      "[bad] It is the wrong word, and {who} {is|are} no longer here, only {her} body."
    ],
    "because.home": [
      "[good] You know this kind of ground.",
      "[good] You have done this in worse places than this.",
      "[good] Here you know where everything is.",
      "[bad] {who} {knows|know} every stone here, and you know none.",
      "[bad] You are a stranger here, and the place knows it.",
      "[bad] It is somebody else's ground."
    ],
    "because.ability": [
      "You have a gift for this: {name}.",
      "You use what you know: {name}.",
      "It is what you have learned it for: {name}.",
      "Not everybody can do that. You can: {name}.",
      "{name}: you have it, and you use it.",
      "[bad] Your gifts are all for something else."
    ],
    "because.tired": [
      "You are tired, and it shows in your hands.",
      "You have been on your feet for too long.",
      "Your eyes close for a moment, and it is this moment.",
      "You are too tired to do it properly.",
      "Your arms weigh more than they did this morning.",
      "You blink, and it lasts too long.",
      "Half of you is already asleep, and it is the useful half."
    ],
    "because.weak": [
      "You are not strong enough for this today.",
      "There is less of you than there was yesterday.",
      "Your legs shake, and that is no help.",
      "You have lost blood, and one does not get it back by wishing.",
      "The bandage slips, and you have to hold it with one hand.",
      "You put your weight on the wrong leg, and it is the hurt one.",
      "Your body has other things to do today than this."
    ],
    "because.repeat": [
      "It is not the first time, and that does not make it easier.",
      "You have already tried that, and so they know it.",
      "What was new the first time is not new any more.",
      "You do again what did not work before.",
      "They have seen that one.",
      "They have heard this song, and they know the second verse.",
      "You do it just as before, and so do they.",
      "It has stopped being a surprise.",
      "The first time it was a good idea.",
      "A trick is like bread, and on the second day it is harder.",
      "Twice is once too often for this one.",
      "Nothing has changed since the last time, least of all the idea.",
      "You have shown them how you do it, and they were looking.",
      "It would have been better as a surprise.",
      "There are other ways to do this. This is the one from before.",
      "Once more, with the same hands and the same plan."
    ],
    "because.armour": [
      "What you wear to stay alive does not like to bend.",
      "You ring at every step.",
      "Something on you catches, as it does when one wears that much.",
      "You carry your own wall about, and it is heavy.",
      "All that you have strapped to yourself is against it.",
      "It is hard to be small in so much metal.",
      "You move, and everything that you wear moves a little later."
    ],
    "because.untrained": [
      "Nobody ever taught you this.",
      "You have only seen it done.",
      "You do it as you think it is done. It is done differently.",
      "It is your first time, and it looks like it.",
      "There is a knack to it, and nobody has shown you.",
      "You have read about it, or heard about it, or dreamt it.",
      "Your hands ask you what comes next, and you do not know."
    ],
    "because.fright": [
      "Your hands are still shaking from before.",
      "Your heart is louder than your head.",
      "Part of you is still running.",
      "You keep looking over your shoulder.",
      "Something has frightened you, and it has not worn off.",
      "You jump at a sound, and it was your own boot.",
      "Something is still sitting in your knees."
    ],
    "because.scene": [
      "[good] There is something here that helps, and you use it.",
      "[good] The place itself is on your side.",
      "[good] You make use of what stands about.",
      "[good] It could not be better arranged if you had done it yourself.",
      "[bad] The place itself is against it.",
      "[bad] Something here gets in your way.",
      "[bad] It is the wrong spot for that.",
      "[bad] There is no room for it here, and no quiet either."
    ],
    "because.watched": [
      "There are eyes on you, and that does not help.",
      "Somebody is looking straight at you.",
      "It is hard to do that with an audience.",
      "{who} {is|are} watching your hands.",
      "You feel eyes on your back, and your back gets clumsy.",
      "Somebody clears their throat, just at the wrong moment."
    ],
    "because.people": [
      "They look at what you are, and not at what you say.",
      "Somebody of your people once did something here, and you are paying for it.",
      "You can see it in their faces: your kind.",
      "You have the wrong ears for this place, or the wrong teeth.",
      "You are not from here, and here that is a reason.",
      "They have a word for people like you, and it is not a long one."
    ],
    "because.asleep": [
      "It helps that everybody is asleep.",
      "You have a sleeper before you, and all the time in the world.",
      "Nobody is awake to object.",
      "Nobody opens an eye, though you wait for it.",
      "Everybody here is somewhere else at the moment, with their mouths open.",
      "Their breath goes on evenly, and you work in time with it."
    ],
    "because.busy": [
      "They are busy with other things, and that is your chance.",
      "Nobody has eyes for you just now.",
      "There is enough going on here to hide you in.",
      "They have their hands full, and their eyes as well.",
      "Everybody here has something to do, and none of it is you.",
      "You choose the moment when they are all looking at the same thing."
    ],
    "because.warned": [
      "You had been warned, and so you are ready.",
      "Somebody had told you about this, and you are glad of it now.",
      "You know what is coming, and that is half of it.",
      "Just here you had been told to look out, and you do.",
      "Without that word in your ear you would have walked right into it.",
      "You step into it with your eyes open, for once."
    ],
    "because.beast": [
      "It is an animal, and it does not listen to reasons.",
      "You have good arguments, and they are lost on a beast.",
      "It does not understand a word, and it does not try.",
      "It hears a voice, and it does not care whose.",
      "Fine words do nothing for it, and yours were very fine.",
      "You explain it well, and it looks at your hands."
    ],
    "arrive.empty": [
      "Nobody is here.",
      "You call out. Nobody has an answer for you.",
      "There is not a soul about.",
      "You have it all to yourself.",
      "Nobody has been here today, and perhaps not this week.",
      "If anybody lives here, they are out.",
      "There are only you, and whatever watches from the grass.",
      "You say good day, and the good day comes back to you.",
      "The only thing that moves here is a door, and it is the wind.",
      "There are cups on the table, and dust in the cups.",
      "Whoever was here has gone, and has not swept.",
      "You could take any chair you like."
    ],
    "arrive.fallen": [
      "The way down is not there any more. It has fallen in.",
      "Where one could go down there is a heap of stones now.",
      "You look for the way in, and it is shut for good.",
      "The ground has closed over it, and grass has already begun on the seam.",
      "There was a way down here. It has thought better of it.",
      "Dust, broken stone, and no way in: that is what is left of the entrance.",
      "Nobody will go down there again, and nobody will come up.",
      "Whoever built it would not know it again.",
      "There is a dent in the ground where the way down used to be.",
      "It has been swallowed, and the ground has wiped its mouth.",
      "What was a door is a heap now, and on the heap there is already a thistle.",
      "There is no way down here any more, and nobody will dig."
    ],
    "enter.main": [
      "You go in by the front, as guests do.",
      "You duck, though there is no need to, and go in.",
      "The daylight comes with you for ten steps, and then it stays behind.",
      "You take a last look at the sky, and then you go down.",
      "The way in is lower than you are. You make yourself fit, and go in.",
      "The air that meets you has been in there for a long time.",
      "You go in, and the birds outside are gone as if somebody had shut a door on them.",
      "It is colder inside, and it listens.",
      "{name}: that is what they call it. You go in.",
      "You stand on the first step until your eyes agree. Then you take the second.",
      "You bend down, breathe in, and step over the edge of the light.",
      "The first ten steps are easy, as they always are.",
      "You go down, and the day gets small behind you, like a coin.",
      "[with] One of you says “after you”, and then the other one says it.",
      "[tired] You had wanted to sit down. You go down instead."
    ],
    "enter.other": [
      "You go in where nobody is meant to go in.",
      "There is another way in, and it is yours.",
      "You let yourself down by the back way, feet first.",
      "Whoever keeps watch in there is watching the front. You come from behind.",
      "It is not the front door. It is hardly a door. You are in.",
      "You squeeze in by the way that only you know of, and take some earth in with you."
    ],
    "enter.again": [
      "You go in again. You know the first steps by now.",
      "Back into {name}. It smells as it did before.",
      "You had hoped not to come back here. You go in.",
      "Down again. You put your feet where you put them the last time.",
      "{name}, once more. It has not become any lighter in there.",
      "The way in is where you left it, and so is everything else, you hope.",
      "You nod to the way in like somebody who knows the porter.",
      "It has not missed you, and it lets you in.",
      "Your own footprints lead in, and you follow them.",
      "The cold in there knows you, and takes your hand at once.",
      "In you go again, a little wiser, or at least a little more scratched.",
      "{name}: you know the first stair, the second stair, and the one that is not there.",
      "You stand before {name} and say the word that you said the last time. It is not a word for children.",
      "{name} {p:opens|open} {p:its|their} throat, and you climb back into it of your own free will.",
      "The cold at the way in knows you, and gets in under your shirt like an old friend.",
      "You had told yourself once was enough. You are a poor listener.",
      "You go down into {name} as one goes back into a cold river: quickly, and with a noise.",
      "Your last footprints lead out. You set the new ones beside them, pointing the other way."
    ],
    "room.goal": [
      "This is the heart of the place. You can feel it in the floor.",
      "It does not go any deeper than this. Whatever is here to be found is here.",
      "All the other rooms were only on the way to this one.",
      "This is where it has all been leading.",
      "You stop. This one is different, and it knows that it is.",
      "Here is the middle of it, and it is very quiet in the middle."
    ],
    "room.dark": [
      "It is quite dark in here. You see the next step, and not the one after.",
      "You cannot see the walls. You can only hear that there are some.",
      "The dark in here is thick, and older than you.",
      "You see nothing. Something drips, a little to your right.",
      "You stretch out both arms and touch nothing, which is not as good as it sounds.",
      "Your light makes a small room inside the large one, and you stand in that.",
      "You see your hand, and what it is holding, and there the world ends.",
      "Somewhere in front of you there is a wall. You find it with your shin.",
      "The dark comes up to the edge of your light, and waits there politely.",
      "You hold your breath to hear how large it is in here. It is large.",
      "Dark, and not the friendly sort that comes with a bed.",
      "You put one foot out and ask the floor whether it is there. It is, this time.",
      "The dark smells of old water and of somebody else's supper.",
      "You count your steps aloud, and at eleven something else counts twelve.",
      "Black above, black below, and one thin line of wind that has come a long way to touch your neck.",
      "Your eyes are wide open, which only lets in more of it.",
      "There was a ceiling here a moment ago. You would like to know where it went.",
      "It is the kind of dark in which people remember what they promised.",
      "You wave a hand before your face, and take it on trust that you did.",
      "Somewhere a drop falls, and falls, and falls, and never arrives.",
      "The dark was here before the walls were. They were built around it, and it let them.",
      "You breathe out, and the breath comes back from much too near.",
      "Your light reaches three paces. Past that begins the rest of the world, and none of it has been introduced.",
      "You could swear that the dark took a step back when you came in.",
      "[with] You hold on to each other's sleeves, and nobody will ever speak of it.",
      "[with] “Is that your hand?” somebody asks. It is a good question.",
      "[hurt] In the dark you can hear yourself drip.",
      "[tired] It is so dark that you could sleep standing, and that may be what the dark is for."
    ],
    "ability.heal": [
      "You lay your hand on it, and use what you know: {name}.",
      "{name}. It comes slowly, like warm water rising.",
      "You close your eyes, and do for yourself what you would do for others: {name}.",
      "{name}. You had been keeping it for a bad moment, and this is one.",
      "You breathe in, and let it do its work: {name}.",
      "What would be a night's sleep for others is this for you: {name}.",
      "{name}. You count to ten, and by seven it has stopped hurting.",
      "You know where to press, and how long. {name}."
    ],
    "ability.edge": [
      "You make yourself ready: {name}.",
      "{name}. You can feel it waiting in your fingers.",
      "You use {name}, and the next thing you do will be the better for it.",
      "{name}. Whatever comes now, comes to somebody who is ready.",
      "It takes a breath, no more: {name}.",
      "You go over it once in your head. {name}. Good.",
      "You have not learned much in your life, but you have learned {name}.",
      "{name}. People have paid to see less.",
      "You shake out your hands, and there it is again: {name}.",
      "{name}: you have done it often, and it still feels like cheating.",
      "Something in you stands up straight. It is {name}.",
      "There is a way of doing this that is only yours. {name}.",
      "The next step will be easier, because of {name}."
    ],
    "ability.sure": [
      "{name}. There is nothing to be rolled for: it is simply done.",
      "You do what others cannot do, and it is over. {name}.",
      "{name}. What stood in your way stands there no longer.",
      "For anybody else that would have been a problem. You have {name}.",
      "You use {name}, and the matter is settled before it has noticed.",
      "There is a hard way and there is {name}. You take {name}."
    ],
    "aside": [
      "You think about where you stand, and what you could do next.",
      "Take a look at what lies before you. You can do any of it, and a good deal more.",
      "You can say it in your own words: what you do, and to whom.",
      "Nobody answers. But you could look, or ask somebody, or simply try something.",
      "[=where] You are at {here}, and it is {part}.",
      "[=where] Where are you? At {here}. That much is certain.",
      "[=scene] You look round. This is {here}, on {day}.",
      "[=who] You go through the faces you know, and look for the right one.",
      "[=who] You could ask them. That is usually the quickest way.",
      "[=inventory] You put down your pack, and look at what is in it.",
      "[=inventory] You pat yourself down, and count what you have."
    ],
    "count.good": [
      "Something in you decides to stay.",
      "You breathe in. It hurts, and it is the best thing that could happen.",
      "You hear somebody cough. It is you.",
      "There is a light, and you turn round and go the other way, back.",
      "You had nearly let go. One finger holds.",
      "Your heart misses one, thinks better of it, and goes on.",
      "Something pulls at you, and you pull back."
    ],
    "count.bad": [
      "You lie on the ground, and something in you counts: {n}.",
      "{up:n}. It gets colder from the feet upward.",
      "You count {n}, and forget what comes after that.",
      "The sounds go further off, one after another. {up:n}.",
      "{up:n}. You would like to say something, and there is nobody to say it to.",
      "Your hand opens. {up:n}.",
      "It gets a little quieter, and you have to listen for yourself.",
      "Your hand opens, and you did not tell it to."
    ],
    "free.pick": [
      "The lock is old, and you have had a lot of time to look at it. You are free.",
      "You work at it at night, a hair's breadth at a time, and then it gives.",
      "You had a bent nail and three evenings. You are out.",
      "It clicks. You wait, you listen, and then you go.",
      "You had listened to the guard's key for days, and you know its tune by heart. You are out.",
      "A fishbone, a good deal of patience, and one click. You are free."
    ],
    "free.force": [
      "You take the bar with both hands, and the bar is not as young as it was. You are out.",
      "You break it, and you run, in that order.",
      "It takes one good kick, and then everything goes very fast. You are free.",
      "They hear it. By the time they come, there is only the hole.",
      "The hinge has more rust than iron in it, and you have two shoulders. You are out.",
      "You run at the door. The door had not been told about you."
    ],
    "free.pay": [
      "You pay, and all at once you are a guest who is leaving.",
      "The money changes hands, and a door opens.",
      "You buy yourself back. You had thought that you would cost more.",
      "They count it twice, wish you a good day, and let you go.",
      "Everybody has a price here, and they have just been so kind as to name yours.",
      "You put down the money, and nobody can remember what you were in for."
    ],
    "free.slip": [
      "You go when nobody is looking, and nobody looks for exactly as long as you need.",
      "The guard turns round to sneeze. When he turns back there is one prisoner less.",
      "You walk out behind a barrow, at the pace of the barrow.",
      "You have watched them long enough. Between two rounds there are forty steps. You take them.",
      "They count the prisoners twice. You are in the first count, and not in the second.",
      "A door has not been shut properly. You shut it, from outside."
    ],
    "free.talk": [
      "You talk, and go on talking, and in the end somebody opens the door to have some peace.",
      "You explain to them that it is all a mistake. By evening they are explaining it to you.",
      "You find the one sentence that opens it.",
      "They let you go, and are not quite sure why. You do not stay to help them.",
      "You ask such good questions that they send you out to fetch the answers.",
      "In the end the guard is telling you about his mother, and the door is open."
    ],
    "free.trick": [
      "You lie very still until somebody comes in to see why. Then you are outside, and he is in.",
      "You go out in somebody else's coat, and are saluted at the gate.",
      "You call for help so well that they carry you out.",
      "There is a sack of straw in your place, and it looks quite like you. You are free.",
      "You leave as the man who has come to mend the lock.",
      "There are two of you now in the cell: a coat and a hat. You are somewhere else."
    ],
    "free.work": [
      "You work until it is paid off, and they hold you to the last stone.",
      "Some days later you put down the shovel, and nobody picks it up for you. You may go.",
      "You have carried it all from there to here. It is enough, they say.",
      "Your hands are hard now, and your debt is gone. You may go.",
      "You are the best worker that they have ever had, and they are sorry to see you go.",
      "The last load is carried, somebody makes a mark on a list, and you may go."
    ],
    "free.power": [
      "There was a wall between you and the day. You have a way with walls.",
      "They will look at the lock for a long time. It has not been touched.",
      "You use what you have, and what held you holds nothing.",
      "You are inside, and then you are not.",
      "You think of the other side of the wall, very hard, and there you stand.",
      "The bars are where they were. You are not."
    ],
    "mended": [
      "{who} and {other} look at each other for the first time in years. Neither of them runs away.",
      "You sit between {whom} and {other} until they talk past you, and then you get up.",
      "{who} says one word to {other}, and it is the right one.",
      "It takes the whole evening. In the end {who} and {other} are drinking from the same jug.",
      "{who} holds out a hand. {other} looks at it for a long time, and takes it.",
      "What lay between {whom} and {other} is not gone, but one can step over it now.",
      "Somebody only had to begin. {who} and {other} had both been waiting for the other to do it."
    ],
    "story_end.won": [
      "It is over. What was laid over this land has been lifted off it.",
      "You have ended it, and it ended hard.",
      "The last of it falls, and then it is so quiet that you hear your own ears.",
      "It is done. {whom} will not do it again, nor anything else.",
      "You stand there, and it is over, and nobody has told the birds yet.",
      "You lower your arm. There is nothing left in front of it.",
      "It ends in one moment, after all those days, and you nearly miss it."
    ],
    "story_end.talked": [
      "It ends, and nobody has to die of it.",
      "You talk until the candles are down, and then it is over.",
      "{whom} puts it down. It had been heavy, one can see that now.",
      "There was one question that nobody had ever asked {whom}. You have asked it.",
      "It ends with two chairs and a long night.",
      "Two people sit there who did not want to sit there, and in the end they shake hands.",
      "You say the last word, and it is a small one. It is enough."
    ],
    "story_end.late": [
      "It has happened. You were somewhere on the way.",
      "All of it is done, step by step, as planned, and you were not in the plan.",
      "You come too late, and one can hear that it is too late: it is quiet.",
      "That was the last step. There was a time for doing something about it.",
      "You find what is left of it, and it is still warm.",
      "Nobody waited for you. Nobody knew that there was somebody to wait for.",
      "It has gone through to the end, like water that has found the hole."
    ],
    "story_end.price": [
      "It is over, and it has cost more than anybody said it would.",
      "You have stopped it. Now you see what it was holding up.",
      "You win, and you would give some of it back.",
      "It ends as it should, and the bill comes to somebody else.",
      "It is done, and there is one chair too many now.",
      "You had known that it would cost something. You had thought that it would cost you.",
      "You count who is still here, and you count again."
    ],
    "story_end.joined": [
      "You put your hand to it, and it goes forward.",
      "You take the chair that has been kept for you.",
      "It goes on, and you are one of those who see to that.",
      "You had come to end it. You have found out that it suits you.",
      "They move over, and there is room for you, as if there always had been.",
      "You sign, and the ink is quite ordinary ink.",
      "What you came to stop needs somebody who knows how one would stop it. That is you now."
    ],
    "blow.guard": [
      "You pull in your head, raise your guard, and let them come.",
      "You do nothing, very attentively.",
      "You give up this blow, to have a better one.",
      "Behind your guard you look for the gap in theirs.",
      "You stand square, breathe out, and wait for it.",
      "You make yourself narrow, and hard to get at.",
      "You let {her} next one come. You would like to see how {she} {does|do} it.",
      "You take half a step back, and hold everything you have in front of you.",
      "You keep what you have in front of you, and make a small target.",
      "Let {hm} come. You keep your elbows in and your feet apart.",
      "You wait, with your knees bent, and count {her} breaths.",
      "This time you only watch, and there is a good deal to see.",
      "You cover up, and go through what you have learned about it so far.",
      "Nothing is coming through here. You have shut every door you have.",
      "You give ground, one step, on purpose, and it is good ground to give.",
      "You keep your weapon up and your mouth shut.",
      "Your back finds something solid, and that is one side fewer to think about.",
      "You wait for the mistake. Somebody always makes one, and this time it need not be you.",
      "[many] You turn so that they stand behind one another.",
      "[beast furry] You stand still, show no back, and look {hm} in the eyes.",
      "[night] You keep still, and listen for the next one.",
      "[low] You breathe, and hold on to everything that still holds.",
      "[tired] You guard yourself, and your arms are glad to stay at home."
    ],
    "blow.nerve": [
      "[good] {who} {has|have} had enough of this, and one sees it from the feet upward.",
      "[good] Something goes out of {hm}. It was the part that wanted to fight.",
      "[good] You take one step forward, and {who} {takes|take} three back.",
      "[good] {who} {looks|look} at you, and does the sum, and does not like it.",
      "[good] You only look at {hm}. That is enough now.",
      "[good] {who} {would|would} rather be somewhere else, and {begins|begin} to go there.",
      "[bad] {who} {has|have} been afraid of worse things than you.",
      "[bad] You roar. {who} {waits|wait} until you are done.",
      "[bad] {who} {flinches|flinch}, and {stays|stay}.",
      "[bad] You try to look dangerous, and you are bleeding from the nose.",
      "[bad] It does not frighten {hm}. It annoys {hm}.",
      "[bad] {who} {knows|know} that look, and {has|have} a better one."
    ],
    "blow.talk": [
      "[good] “Is this worth it?” you ask, between two blows, and {who} {thinks|think} about it.",
      "[good] You say something sensible, and in the middle of a fight that is quite a surprise.",
      "[good] {who} {lowers|lower} the arm a little. You go on talking.",
      "[good] You put one hand up, open. {who} {looks|look} at the hand.",
      "[good] It turns out that {who} {has|have} not wanted this either.",
      "[bad] You talk, and {who} {uses|use} the time to breathe.",
      "[bad] It is a good point, and {who} {answers|answer} it with the other hand.",
      "[bad] You begin a sentence. You do not get to the end of it.",
      "[bad] {who} {has|have} not come here to talk.",
      "[bad] “Later,” {says}, and {goes|go} on."
    ],
    "blow.flee": [
      "[good] You see the gap, and you are through it.",
      "[good] You turn, you duck, you are out of reach.",
      "[good] You throw what you have in your hand, and run the other way.",
      "[good] One step, another step, and then your legs do it by themselves.",
      "[bad] You turn to run, and {who} {is|are} already there.",
      "[bad] You get three steps. They were good steps.",
      "[bad] There is a wall where you had hoped for a way out.",
      "[bad] {who} {has|have} you by the coat, and pulls you back into it."
    ],
    "blow.fell": [
      "{who} {falls|fall}.",
      "{who} {goes|go} down, and {stays|stay} down.",
      "That was the last one {who} had in {hm}. {she} {falls|fall}.",
      "[many] One of them falls, and the others step closer together.",
      "[many] There is one less of them now, and they have noticed it.",
      "{who} {takes|take} one more step, out of habit, and then the ground.",
      "{who} {looks|look} at you as if there had been some mistake, and {falls|fall}.",
      "[beast furry] {who} {folds|fold} up, legs first, like a table."
    ],
    "fight_end.avoided": [
      "You are past it, and nobody has struck a blow.",
      "There was going to be a fight here. It has been called off.",
      "You leave it behind you, with all your teeth.",
      "The best fights are the ones that take place without you.",
      "Nothing has happened, and you are very pleased with it.",
      "You go one way, {foes} {goes|go} the other, and that is that.",
      "You go round it, and it does not even turn its head.",
      "It might have gone badly, and it has simply not gone.",
      "Your weapon stays where it is, and so do your teeth.",
      "That was close, and close is as good as far.",
      "You breathe again, some way off."
    ],
    "fight_end.broken": [
      "You both stop, bent over, and look at each other. It is enough.",
      "Nobody has won. Nobody can lift an arm any more.",
      "It just stops, like a clock.",
      "You draw apart, step by step, and neither of you says who began it.",
      "There is not much left of either of you, and you leave it at that.",
      "You are both still standing, more or less, and neither would swear to it.",
      "One more blow would do it, and nobody has one."
    ],
    "find.heard": [
      "You put your ear to it. There is something on the other side: {whom}.",
      "Behind that {is|are} {who}, and {she} {does|do} not know that you are here.",
      "You hear {whom} before you see {hm}, and that is the right order.",
      "Something moves over there. You listen until you are sure: {who}.",
      "Behind it somebody or something is at home. It is {who}.",
      "You stop, one foot in the air. There is breath behind that, and it is not yours: {who}.",
      "Something scratches, something mutters. You would bet on {whom}.",
      "There are boots on the other side of it, and they belong to {whom}.",
      "Somebody in there says a word that is not for company. It is {who}.",
      "You lay your palm on it. It trembles a little, in time with something: {who}.",
      "Whoever goes in there now meets {whom}, and you go in knowing it.",
      "A cough, a chain, a dropped spoon. That will be {who}."
    ],
    "find.nothing": [
      "There is nothing wrong with {thing}. You look twice.",
      "You look for a trick in {thing}, and there is none, which is almost suspicious.",
      "{up:thing} {t:is|are} exactly what {it} {t:looks|look} like.",
      "You find nothing, and are not sure whether to be glad.",
      "{up:thing}, and nothing but {thing}. You put your hands back into your pockets.",
      "You knock on {thing}, look under {them}, look behind {them}, and are none the wiser.",
      "Honest work, all of it. {up:thing} {t:hides|hide} nothing.",
      "You give {thing} one more look, for the sake of order. Nothing.",
      "You had wanted {thing} to have a secret, and {it} {t:has|have} none.",
      "{up:thing} {t:is|are} as honest as a turnip.",
      "You turn {thing} round, and round again, and you are where you began.",
      "What you see is what there is. That happens."
    ],
    "find.weak": [
      "You watch {whom} until you see it.",
      "Everybody has one place that is less well built. You have found that of {whom}.",
      "You see how {who} {moves|move}, and where {she} {does|do} not.",
      "There is something {who} {does|do} not like, and now you know what.",
      "{who} {does|do} it a second time, and now you have it.",
      "You know now where to begin with {whom}.",
      "[=low] {who} will not stay if it hurts. You see it in {her} feet.",
      "[=low] There is more noise in {whom} than courage. You know now what to do with noise.",
      "[=low] {who} {looks|look} twice at the way out. One good fright, and {she} will take it.",
      "[=high] {who} {is|are} not going to run. You look for another place to begin, and you find it.",
      "[=high] You could shout at {whom} all day. But {she} {does|do} not cover {her} left side.",
      "[=high] Fear will do nothing here. {who} {stands|stand} too heavily, though, and {turns|turn} slowly.",
      "[beast furry] You see which foot {who} {puts|put} down first, and which one never quite touches the ground.",
      "[beast] {who} {circles|circle} always the same way round. You will go the other way.",
      "[person] {who} {holds|hold} {her} weapon like a tool, and tools have a wrong end.",
      "[person] You know that way of standing. It is all front.",
      "[many] They look at one of them before they move. So that is the one to watch."
    ],
    "find.secretof": [
      "You learn something about {whom} that {she} {has|have} never told anybody.",
      "You put two and two together, and the sum is about {whom}.",
      "It is not written anywhere. It lies in how {who} {avoids|avoid} one word.",
      "Somebody lets it slip, and then talks of something else. It is about {whom}.",
      "So that is what {who} {carries|carry} around with {hm}.",
      "Nobody was meant to see that, and least of all you. It is about {whom}.",
      "You hold one end of something, and {who} {has|have} the other end.",
      "It was not meant for the light, and now it is standing in it. It is about {whom}.",
      "One loose thread, one small pull, and there lies half of {whom} in front of you.",
      "You did not go looking for it. Well, you did. It is about {whom}.",
      "You will not be able to look at {whom} in quite the same way.",
      "{who} {has|have} kept that well, and you have found it all the same."
    ],
    "find.whose": [
      "You know that way of doing things. It is {about}.",
      "There is only one lot of people who leave such a mark: {about}.",
      "Now you know who is behind it: {about}.",
      "It fits only one hand, and it is the hand of {about}.",
      "You turn it over, and there it is, small and in the corner: the mark of {about}.",
      "It has a handwriting, and you can read it: {about}.",
      "You have seen that knot before, and only {about} tie it so.",
      "It smells of {about}, so to speak.",
      "Somebody has been careless, and that somebody works for {about}.",
      "There is a pattern in it, and you follow the pattern to {about}.",
      "You put the pieces in a row, and the row leads to {about}.",
      "Nobody signs such a thing. But {about} might as well have."
    ],
    "foe.sleeps": [
      "{who} {is|are} asleep, and {has|have} no idea of you.",
      "{who} {sleeps|sleep}. It smells of sleep in here, and of what {she} last ate.",
      "You hear {whom} breathe, slowly, in and out, with a small whistle at the end.",
      "{who} {lies|lie} there with open mouth. You could count {her} teeth.",
      "{who} {sleeps|sleep}, with one ear up. The ear is not asleep.",
      "You know from the sound that {who} {is|are} asleep, and from the smell that {she} {has|have} eaten.",
      "{who} {turns|turn} over, {mumbles|mumble} something, and {goes|go} on sleeping.",
      "[many] {who} lie in a heap and sleep, and nobody could say whose leg is whose.",
      "{who} {dreams|dream} of something, and one foot runs."
    ],
    "foe.busy": [
      "{who} {is|are} here, and {has|have} not seen you.",
      "There {is|are} {who}, and {she} {has|have} other things to do than to look at you.",
      "{who} {has|have} {her} back to you.",
      "You see {whom}. {who} {sees|see} only what {she} {is|are} doing.",
      "You stop at the edge of it. {who} {has|have} not noticed.",
      "{who} {is|are} quite taken up with something, and it is not you.",
      "Nobody has seen you come in. {who} {is|are} only a few steps away.",
      "[many] {who} are quarrelling over something, and have no eyes for the door."
    ],
    "foe.closer": [
      "{who} {comes|come} a step closer.",
      "{who} {has|have} stopped smiling, and it was not much of a smile.",
      "There is less room between you and {whom} than there was.",
      "{who} {does|do} not say anything. {she} {comes|come} nearer.",
      "{who} {has|have} waited long enough.",
      "You feel the wall at your back, and {whom} in front.",
      "You take a step back. {who} {takes|take} it, too, in the other direction.",
      "{who} {is|are} so close now that you can smell what {she} had for breakfast.",
      "There was a moment for going, and {who} {is|are} standing in it.",
      "{whose} shadow has reached your boots.",
      "{who} {lets|let} you talk, and {uses|use} the time to come nearer.",
      "Three steps lie between you, and then there are two.",
      "[beast furry] {whose} head goes down, and {her} shoulders come up.",
      "[person] “I am still here,” {says}, and it is quite true, and nearer.",
      "[many] The ring round you gets smaller, by a step on every side.",
      "[beast !furry] You wait for {whom} to blink, and then you are not sure that {she} {can|can}.",
      "[beast !furry] {who} {comes|come} on, without any hurry, the way water does."
    ],
    "foe.soul": [
      "Somebody is kept here. You see {whom} only when {she} {moves|move}.",
      "There is somebody in the corner, and it is not somebody who wants to be here.",
      "{who} {looks|look} up, and {holds|hold} {her} breath, and {hopes|hope}.",
      "Two eyes, very wide, and a person behind them.",
      "Others have come in here before you, but {who} {seems|seem} to like you best so far.",
      "You are not the first that {who} {has|have} hoped for, but you are the first who has stopped.",
      "Behind all this there is somebody who only wants to go home. It is {who}.",
      "{who} {puts|put} a finger to {her} lips, and with the other hand {she} {waves|wave} you closer."
    ],
    "foe.want": [
      "[=toll] It costs something to pass, {says}, and {looks|look} at your purse.",
      "[=toll] {who} {names|name} a price for the road. The road seems to be new to {hm}, too.",
      "[=toll] They want money. They are even quite polite about it.",
      "[=food] {who} {is|are} hungry, and you smell of bread, and of yourself.",
      "[=food] {who} {wants|want} what is in your pack, or what is in your coat.",
      "[=food] It is not personal. {who} {has|have} not eaten.",
      "[=you] {who} {has|have} not come for your money. {she} {has|have} come for you.",
      "[=you] It is you that {who} {wants|want}, and somebody will pay for it.",
      "[=you] {who} {says|say} your name, and it is not a greeting.",
      "[=thing] {who} {wants|want} {thing}, and {holds|hold} out a hand for {them}.",
      "[=thing] “Give it here,” {says}, and {means|mean} {thing}.",
      "[=goods] {who} {would|would} like to see what you are carrying, and then keep it.",
      "[=goods] “Put it all down,” {says}, “nice and slowly.”",
      "[=home] {who} {lives|live} here, and you do not.",
      "[=home] You are standing in the middle of {her} home, and {who} {has|have} noticed.",
      "[=toll] {who} {holds|hold} out a hand, flat, and {waits|wait} for it to get heavier.",
      "[=toll] “The way is closed,” {says}, “for those who do not pay.”",
      "[=toll] There is a fee, it seems. There has been one since you came in sight.",
      "[=toll] {who} {looks|look} at your boots, {does|do} a sum, and {says|say} a number.",
      "[=toll] Everybody pays here, {says}. {she} {does|do} not say whom.",
      "[=food] {who} {looks|look} at you as one looks at a table.",
      "[=food] It has been a thin week for {whom}, and you are the first thing in it.",
      "[=food] {whose} nose is working. It has found your supper, and you are behind it.",
      "[=food] {who} {would|would} take bread, too. Nobody has offered it yet.",
      "[=you] {who} {compares|compare} your face with something, and {nods|nod}.",
      "[=you] “That one,” {says}, and there is nobody else here.",
      "[=you] {who} {has|have} come a long way, and {she} {stops|stop} in front of you.",
      "[=you] Your name has been written down somewhere, and {who} can read.",
      "[=thing] {who} {has|have} eyes only for {thing}.",
      "[=thing] You may go, {says}. {up:thing} may not.",
      "[=thing] {who} {knows|know} what you have with you. {she} {wants|want} {thing}, and at once.",
      "[=goods] {who} {is|are} interested in what you own, and not at all in you.",
      "[=goods] Your things are to change hands, {says}, and {shows|show} you the hands.",
      "[=goods] “Pack, purse, boots,” {says}. “In that order.”",
      "[=home] {who} {was|were} here first, and {means|mean} to be here last.",
      "[=home] {who} {does|do} not want you. {she} {wants|want} you to go away.",
      "[=home] All {who} {asks|ask} is that you should be somewhere else.",
      "[=home] You have come too close to where {who} {sleeps|sleep}."
    ],
    "follow.escort": [
      "{who} {goes|go} with you from here, and you have to see that {she} {arrives|arrive}.",
      "From now on there is somebody walking behind you who is counting on you: {who}.",
      "You have found {whom}. Now you have to bring {hm} home.",
      "{who} {walks|walk} close behind you, and {steps|step} on your heels.",
      "{who} {asks|ask} whether it is far. You say no. It is far.",
      "{who} {takes|take} hold of your sleeve, and {does|do} not let go of it until {she} {is|are} home.",
      "You are two now, and one of you must on no account get lost. It is {who}."
    ],
    "give.bait": [
      "You throw {thing} to {whom}, and {she} {has|have} no more interest in you.",
      "{up:thing} {t:lands|land} in front of {whom}. For a while you do not exist.",
      "It is a good supper, and {who} {thinks|think} so, too. You go round.",
      "{who} {looks|look} at you, {looks|look} at {thing}, and {makes|make} up {her} mind.",
      "{who} {follows|follow} {thing} with {her} nose, and you go the other way.",
      "You had wanted {thing} for yourself. {who} {wants|want} {them} more.",
      "There is a noise of teeth, and it is not about you. It is about {thing}."
    ],
    "give.taken": [
      "{who} {takes|take} {thing}, and you let it happen.",
      "You give up {thing}. It was that, or something you need more.",
      "{up:thing} {t:is|are} gone, into {whose} hands, and you still have your own.",
      "You hold on to {thing} for one more moment, for form's sake.",
      "[nothing] {who} {takes|take} it, and you let it happen.",
      "You open your hand, and {thing} {t:is|are} not in it any more.",
      "{who} {looks|look} at {thing} as you did when you first had {them}."
    ],
    "give.law": [
      "{who} {takes|take} {thing} from you, and calls it the law.",
      "{up:thing} {t:goes|go} into a box with a number on it.",
      "{who} {asks|ask} where you have {thing} from. You have no good answer. {she} {keeps|keep} {them}.",
      "It was not yours, {says}. That is true. {she} {takes|take} {thing}.",
      "It goes back to where it came from, says the law, and takes {thing}.",
      "{up:thing} {t:is|are} written down, wrapped up and carried off, and you sign for it."
    ],
    "heal.meal": [
      "You eat, and it does more for you than a bandage. {num} {n:Health Point|Health Points} back.",
      "There is something in you again, and it holds you up. {num} {n:Health Point|Health Points} back.",
      "You wipe the bowl with the bread, and then you eat the bowl's share. {num} {n:Health Point|Health Points} back.",
      "Warm in the belly, and the rest follows: {num} {n:Health Point|Health Points} back.",
      "You had not known how hungry you were. {num} {n:Health Point|Health Points} back.",
      "It was only soup, and still you sit up straighter. {num} {n:Health Point|Health Points} back.",
      "You eat until the spoon hits wood. {num} {n:Health Point|Health Points} back."
    ],
    "hurt.hazard": [
      "It gets you, and it is not even interested in you. {num} {n:Health Point|Health Points} lost.",
      "You were in its way. It costs you {num} {n:Health Point|Health Points}.",
      "It goes over you and on, and leaves you {num} {n:Health Point|Health Points} poorer.",
      "You come out of it at the other end, and {num} {n:Health Point|Health Points} {n:does|do} not.",
      "You hold on to the ground until there is some again. {num} {n:Health Point|Health Points} lost.",
      "Nobody meant it, and it hurts just the same. {num} {n:Health Point|Health Points} lost.",
      "You had two bad choices, and you got a piece of both. {num} {n:Health Point|Health Points} lost.",
      "It throws you about like washing. {num} {n:Health Point|Health Points} lost.",
      "You hold on, and what you hold on to does not. {num} {n:Health Point|Health Points} lost.",
      "The land shrugs, and you were sitting on its shoulder. {num} {n:Health Point|Health Points} lost.",
      "It is over as fast as it came, and it has not come for nothing. {num} {n:Health Point|Health Points} lost.",
      "You stand in the wrong place, at the only moment when it matters. {num} {n:Health Point|Health Points} lost."
    ],
    "hurt.strain": [
      "You have asked too much of yourself, and get the bill: {num} {n:Health Point|Health Points} lost.",
      "Something in your back gives way, with a small, clear sound. {num} {n:Health Point|Health Points} lost.",
      "You pull, and what gives is you. {num} {n:Health Point|Health Points} lost.",
      "It was heavier than you, and now you know by how much: {num} {n:Health Point|Health Points} lost.",
      "Your shoulder says a word that you did not know it knew. {num} {n:Health Point|Health Points} lost.",
      "You sit down and wait for the small lights to go away. {num} {n:Health Point|Health Points} lost.",
      "You have found a muscle that you did not know, and it is cross. {num} {n:Health Point|Health Points} lost.",
      "You wanted to do it in one go. Your knee would have liked two. {num} {n:Health Point|Health Points} lost.",
      "There is a tearing sound, and it is not your coat. {num} {n:Health Point|Health Points} lost.",
      "You go red, then white, and then you let go. {num} {n:Health Point|Health Points} lost.",
      "You lift with your back, as one should not, and now you know why. {num} {n:Health Point|Health Points} lost.",
      "Tomorrow you will feel it. You feel it already. {num} {n:Health Point|Health Points} lost."
    ],
    "hurt.chaos": [
      "It goes off in your hands, and through you. {num} {n:Health Point|Health Points} lost.",
      "The words read you back. {num} {n:Health Point|Health Points} lost.",
      "It was stronger than you, and it does not let go gently. {num} {n:Health Point|Health Points} lost.",
      "For a moment you see everything from the wrong side. {num} {n:Health Point|Health Points} lost.",
      "It was a good spell, and it had only one wrong word in it. {num} {n:Health Point|Health Points} lost.",
      "Your shadow falls to the wrong side for a moment, and then it hurts. {num} {n:Health Point|Health Points} lost.",
      "What you called has come, and so has its brother. {num} {n:Health Point|Health Points} lost.",
      "You taste metal and hear colours, and neither is any good. {num} {n:Health Point|Health Points} lost.",
      "You reach a little too far, and something reaches back. {num} {n:Health Point|Health Points} lost.",
      "The light goes through you instead of round you. {num} {n:Health Point|Health Points} lost.",
      "For one breath you are in two places, and both of them hurt. {num} {n:Health Point|Health Points} lost.",
      "It was not meant for hands like yours, and it says so. {num} {n:Health Point|Health Points} lost."
    ],
    "impossible.fallen": [
      "It has fallen in. Nobody goes down there any more.",
      "There was a way in here. Now there is a heap of it.",
      "You look at the stones, and there are far too many.",
      "It has come down for good, and the dust has already settled on it.",
      "Even a mouse would have to think about it.",
      "You would need a hundred people and a summer."
    ],
    "impossible.watched": [
      "Not while {who} {is|are} looking.",
      "{who} {stands|stand} right beside it. You would have to do something about {hm} first.",
      "You put out a hand, and {who} {turns|turn} {her} head. You scratch your ear instead.",
      "[nobody] Not while somebody is looking.",
      "Your hand is out already, and {whose} eyes are on it. You take it back.",
      "There would be a time for that. It is when {who} {is|are} looking somewhere else."
    ],
    "impossible.spent": [
      "There is nothing left in it for today.",
      "You reach for it, and it is empty. It will come back with some sleep.",
      "You have used that up already. It needs a night.",
      "It does not answer. It has done enough for one day.",
      "You have had that out of it once today, and it does not give twice.",
      "You call on it, and hear only yourself."
    ],
    "impossible.over": [
      "It is over. There is nothing more to be done here.",
      "This tale is told to its end.",
      "No more of that. The last page has been turned.",
      "There are no more moves in this one.",
      "You are looking back at it now, and back there one cannot do anything.",
      "It has been told. Another one could be begun."
    ],
    "impossible.help": [
      "Say what you want to do, in your own words, and somebody will try to understand it.",
      "Say who, say what, say how: the rest will be found out.",
      "Look, take, ask, open, hide, run: almost any word will do.",
      "You can say it as you would say it to a friend. One thing at a time is best.",
      "Name the thing, and say what you would do with it.",
      "Whatever has a name here can be looked at, asked, taken, pushed or sung to."
    ],
    "impossible.no_power": [
      "That is not among the things you can do.",
      "You reach for something that you have never learned.",
      "Somebody else could do that. You have other gifts.",
      "You hold out your hand, and it stays a hand.",
      "There are people who can do that. You have met one, and he was insufferable.",
      "You would have to learn it first, and not today."
    ],
    "leave.out": [
      "You come out into the air, and it is much larger than you remember.",
      "You are out. The light hurts, and you like it.",
      "You climb out, brush off the worst, and breathe.",
      "Behind you {place} {p:shuts|shut} {p:its|their} mouth again.",
      "Outside it is {part}, as if nothing had happened.",
      "You are in the open again, and a bird is going on about something.",
      "With your hands on your knees, you look at the grass as if it had been your idea.",
      "There is wind again. You had forgotten that air could move by itself.",
      "You are up and out, and the sky has waited for you.",
      "You count your fingers in the daylight, and they are all there.",
      "Blinking, like something that lives under a stone, you stand in the day.",
      "[night] You come out, and it is night, and even that is bright after what you had.",
      "[rain/storm] It is raining outside. You stand in it with your face up.",
      "Air! You drink it in such gulps that it makes you cough.",
      "You crawl out on all fours, stand up, and are for one moment the tallest thing in the world.",
      "{up:place} {p:lets|let} go of you at last, though {p:it keeps|they keep} your smell for the winter.",
      "You come out, and count your fingers, and get to ten, and count them once more for the pleasure.",
      "The world has gone on without you. You are a little hurt by that.",
      "The sky is still up. You had begun to have your doubts.",
      "[night] You come out of the dark into the dark, but this one has stars in it.",
      "[hurt] You come out bent, and holding your side, and grinning like a skull.",
      "[with] You come out one after the other, and each turns round to count the ones behind.",
      "[wet] You come out into the rain with your mouth open, and laugh, and swallow half of it."
    ],
    "leave.fallen": [
      "It comes down behind you, all of it, and you are out with the dust.",
      "You run, and the place falls in one step behind you.",
      "There is a long, low sound, and then there is no more {place} to go back to.",
      "You are out, and nothing else is.",
      "You hear it go behind you, room after room, like somebody shutting doors.",
      "The dust comes out after you, and nothing else does."
    ],
    "look.held": [
      "You look at your four walls. There are still four.",
      "You know every stone in here, and you have given names to two of them.",
      "You look round for something that you have not seen yet.",
      "There is a door. It is on the wrong side of itself.",
      "The window is as large as a loaf, and has a bar in it all the same.",
      "Somebody before you has scratched days into the wall, and stopped at nineteen.",
      "The straw moves. You look at something else.",
      "You have measured it: four steps one way, three the other, and none out.",
      "Through the crack you see a piece of sky, and it is always the same piece.",
      "You try the door, as you do every hour. It is still a door.",
      "A spider has made herself at home here. She can leave when she likes.",
      "You learn the steps outside by heart, since there is nothing else to learn."
    ],
    "look.think": [
      "You think about it, and it helps a little.",
      "You sit down with it, and turn it over.",
      "You go through what you know. It is not much, but it is in order now.",
      "You think of what you have to do, and of what you would rather do.",
      "You let your thoughts run, and see where they lie down.",
      "You put it all in a row. There is a gap in the row, and now you know where.",
      "You scratch your head. Now and then that helps.",
      "You talk it over with yourself, and you listen to both sides.",
      "You draw it in the dust with one finger, and wipe it out again.",
      "You ask yourself who gains by it. That is always a good question.",
      "There are three things that you know, and one that you only think you know.",
      "You walk up and down, eleven steps, and at the tenth you stop."
    ],
    "news.missed": [
      "{who} {has|have} noticed that {thing} {t:is|are} gone.",
      "{up:thing} {t:has|have} been missed, and {who} {is|are} asking about.",
      "{who} {looks|look} for {thing}, in all the places where {it} {t:is|are} not.",
      "It took a while, and now {who} {knows|know}: {thing} {t:is|are} gone.",
      "Somebody has counted, and there is one too few: {thing}.",
      "{who} {has|have} been standing in front of the empty place for some time.",
      "There is a shout, some way off. {up:thing} {t:has|have} been missed."
    ],
    "open.cleared": [
      "The way is clear.",
      "It is open again, and you are the first to use it.",
      "You step over what is left of it. The way is free.",
      "Others will come through here and not know that it was ever shut.",
      "There is a road here again, with some scratches.",
      "You throw the last piece aside, and look through.",
      "Where nobody could pass, a cart could pass now, with a careful driver.",
      "You make a gap, and then a larger gap, and then a way.",
      "You roll the last of it to the side, and wipe your hands on your trousers.",
      "It took half the day, and it will save everybody else a whole one.",
      "Nothing is lying across it any more, only your shadow.",
      "You stand where nobody could stand this morning."
    ],
    "open.talked": [
      "You knock, you explain yourself, and somebody opens.",
      "“All right, all right,” says somebody inside, and {thing} {t:opens|open}.",
      "There is a good reason to let you in, and you have found it.",
      "{up:thing} {t:opens|open} from within, as wide as a face, and then as wide as you.",
      "You say who you are, and then who you are not, and that decides it.",
      "The bolt goes back slowly, like somebody who is still thinking.",
      "“Wipe your feet,” says a voice, and {thing} {t:opens|open}.",
      "You need three sentences and one compliment, and {thing} {t:is|are} open.",
      "“Oh, it is you,” says somebody who has never seen you before.",
      "The voice behind it asks who is there, and likes the answer.",
      "You promise to be quick, quiet and clean. {up:thing} {t:opens|open}.",
      "There is some muttering, some rattling, and then a face, and then a way in."
    ],
    "road.short": [
      "{who} {knows|know} a shorter way, and it is one.",
      "{who} {takes|take} you along for a good piece of the road.",
      "You ride on {whose} cart, with your legs hanging down, and the road goes by without you.",
      "With {whom} the road is only half as long, and twice as loud.",
      "{who} {puts|put} you down where the road divides. That has saved you hours.",
      "You are let through a gate that others go round.",
      "{who} {has|have} an uncle with a boat and a mule, and you get the use of both.",
      "You had meant to go round, and {who} {says|say}: why?",
      "There is a path through the wood that only {who} {knows|know}, and now there are two of you.",
      "{who} {has|have} a seat to spare, and the horse does not ask how heavy you are.",
      "“Not that way,” {says}, and saves you half a day of being wrong.",
      "You go through somebody's garden, with {whom} in front, and nobody says anything."
    ],
    "rest.camp": [
      "You make a fire at the side of the road, and sleep beside it.",
      "You sleep out of doors, with your head on your pack and your feet to the embers.",
      "You put your back against a tree, and the tree does not mind.",
      "It is a hard bed, and a large ceiling.",
      "You sleep by the road, in sight of nobody, you hope.",
      "You wake with dew on your face, and one arm still asleep.",
      "You make your bed at the side of the road, out of grass and good will.",
      "Your pack is the pillow, your coat is the blanket, and the road is the neighbour.",
      "The fire burns down, the stars come out, and nobody has seen you.",
      "You find the one flat place, lie down, and find the one stone in it.",
      "You sleep with one eye shut and the other one tired.",
      "A fox looks in at your camp, sees what you have for supper, and goes on.",
      "You fall asleep counting the sparks. You get as far as nine.",
      "You put out the fire with the last of the soup, and sleep in the smell of it.",
      "Grass is softer than it looks, up to about midnight.",
      "When you wake, there is a snail on your boot, and it has come a long way.",
      "The night is full of small noises, and each of them turns out to be a leaf.",
      "You sleep well for somebody who is lying in a ditch. It is a dry ditch.",
      "[rain/storm] You hang your coat over two branches, and sleep in the half of it that does not drip.",
      "[snow/cold] You pile up wood, roll yourself up small, and wake in one piece, a stiff one.",
      "[heat] It is too warm for a fire, so you lie on your back and watch the bats.",
      "[wind] The wind goes through your camp all night, looking for something, and leaves without it.",
      "[fog] You wake in the same fog that you fell asleep in, and feel for your feet.",
      "[with] One of you watches, one of you sleeps, and at midnight you change over.",
      "[tired] You do not make camp so much as fall over in a good place.",
      "[#forest] The trees move over you all night, like a large family turning in bed.",
      "[#desert] The sand is warm until the middle of the night, and after that it only pretends.",
      "[#marsh] You find a dry hummock, and share it with a frog, who was there first.",
      "[#mountain] You lie behind a rock, and the wind looks for you until morning.",
      "[#coast] You sleep above the line where the water turns round, by about an arm.",
      "[#plain] There is nothing to sleep behind, so you lie down flat, like everything else here.",
      "[#hills] You camp in a dip between two hills, and the wind goes by upstairs.",
      "Your boots stay on, and you dream all night of taking them off.",
      "You wake up three times, and twice it was you who snored.",
      "Something rustles all night on the other side of the fire. It turns out to be your own bag.",
      "You dream of a bed, and in the dream somebody else is lying in it.",
      "The ground is hard, and you are tired, and you are more tired than it is hard.",
      "You roll up in what you have, and the night goes by without stopping.",
      "You scrape a bed out of the leaves, turn round in it three times, and forgive the dogs.",
      "You lie down under more stars than you have ever owed money.",
      "A fire of wet sticks: much smoke, little warmth, and yet you would fight anybody who touched it.",
      "You sleep with one hand on what you own and the other on what you would use to keep it.",
      "You dream that you walk, wake with sore feet, and feel cheated.",
      "Something comes in the night, smells at your boots, thinks better of it, and goes.",
      "You sleep in the lee of a stone that has seen many people sleep, and most of them get up.",
      "Toward morning the cold gets in beside you, and takes more than half of the blanket.",
      "You try the left side, the right side, and the back, and in the end you sleep on your pride.",
      "The ground is hard and the night is long, and you would not give either to anybody.",
      "You feed the fire until it is stronger than you, and then you let it keep watch.",
      "[with] You share out the watches fairly, and everyone sleeps through the wrong one.",
      "[with] You lie round the fire like spokes. The feet meet in the middle, and make peace.",
      "[alone] You say good night, out of habit, to the side where nobody lies.",
      "[wet] You sleep under a bush that lets the rain through one drop at a time, in turn, like guests."
    ],
    "seen.thief": [
      "Somebody has been at your things while you were looking the other way.",
      "You feel a hand that is not yours, and then you do not feel it any more.",
      "Your pack is open. You had not opened it.",
      "Something goes round the corner, quick and small, and it is richer than before.",
      "A pocket of yours is hanging out, like a tongue.",
      "You reach for something, and it is not where it always is.",
      "Somebody has cut a neat hole in your pack. It is really very neat.",
      "You laughed with a stranger a moment ago, and now you know what about.",
      "Small feet run off, and they run heavily.",
      "Your purse is still there. It has only become thinner.",
      "You put your hand in your pocket, and it goes all the way through.",
      "There was somebody beside you, very friendly, and now there is nobody."
    ],
    "secret.told": [
      "You tell what you know about {whom}, and it does not stay long in one place.",
      "It is out now. {who} will hear of it by evening.",
      "You say it, and you can see the listener put it away for later use.",
      "What {who} had buried, you have dug up.",
      "You pass it on. It was not yours to pass on, and it goes very easily.",
      "You have said it aloud, and now it has legs.",
      "It was {whose} until a moment ago. Now it is everybody's."
    ],
    "thread_step.found": [
      "There it is.",
      "You have found it. Now you only have to get it out of here.",
      "You had begun to think that it did not exist. There it is.",
      "So here it has been all this time.",
      "[thing] That {t:is|are} {thing}, without a doubt.",
      "[person] {who} {looks|look} up, and at you, as if you were the sun."
    ],
    "thread_step.bar": [
      "This is what holds it all together.",
      "It cannot be done as long as this stands.",
      "Something protects it, and not just walls.",
      "You stand before it, and see why nobody has got further.",
      "As long as this holds, everything holds.",
      "You could throw stones at the thing for a year. It is this that keeps it standing.",
      "Whoever wants to get at it has to get through this first."
    ],
    "thread_step.weak": [
      "It has become weaker. You feel it like a rope that slackens.",
      "One of the things that held it up holds nothing any more.",
      "That was one of the pillars, and it is lying on the ground.",
      "Somewhere far off somebody has just sat up in bed.",
      "It does not stand as straight as it did yesterday.",
      "One leg fewer, and it had not many to begin with.",
      "You have not ended it. But you have made it count its days."
    ],
    "thread_step.keep": [
      "{up:n} of them. One can break this thing, piece by piece.",
      "That was part of the strength of it, and it is gone.",
      "You break {thing}, and something far away cries out, once.",
      "That makes {n}. It is not finished, but it is limping.",
      "It had several hearts, so to speak, and now it has one fewer.",
      "Every one of them had to be found, and this one has been found.",
      "What was tied into it goes out of it like a breath."
    ],
    "thread_step.whole": [
      "You have not been told the whole of it. Now {who} {tells|tell} you the rest.",
      "{who} {looks|look} at the floor, and then the other half comes out.",
      "There was a second part to it, and here it is.",
      "Now you hear why it was so well paid.",
      "“There is one more thing,” {says}, and it is the main thing.",
      "You had been given the front of the story. This is the back."
    ],
    "told.word": [
      "Word gets round, as word does.",
      "You hear what has happened since you were last here.",
      "{who} {has|have} heard something that concerns you.",
      "It has been carried from door to door, and here it is at yours.",
      "They tell you, because it has to do with somebody you know.",
      "Somebody has told somebody, and now it has got to you.",
      "There is news of the kind that people lower their voices for.",
      "A carter brings it, and wants nothing for it but a drink.",
      "You are the third to hear of it, and the first whom it concerns.",
      "It has come a long way to you, on several pairs of feet.",
      "Somebody has thought that you should know.",
      "It arrives as such things do, late and in few words."
    ],
    "told.where": [
      "{about}? {up:place}, {says}, if anywhere.",
      "You will find {about} at {place}, {says}.",
      "{who} {has|have} last seen {about} at {place}.",
      "{about} is at {place}. {who} {says|say} it without thinking.",
      "{who} {looks|look} up, {counts|count} something, and {says|say}: {place}.",
      "[!aperson] {up:about}? {up:way}, {says}, and {points|point}.",
      "[!aperson] {who} {points|point} {way} with a spoon. That is where {about} lies.",
      "[!aperson] You go {way} from here, {says}, and you cannot miss {about}. People say that of everything.",
      "[!aperson] {up:about} lies to the {way}. {who} {draws|draw} it in the air, and the air forgets it.",
      "[!aperson] {up:way}. {who} {is|are} quite sure of it, and {shows|show} you with both arms.",
      "[!aperson] {who} {turns|turn} you by the shoulders until you look {way}. {up:about} is there.",
      "[aperson] Ask to the {way} of here. {who} {has|have} heard that {about} went there."
    ],
    "told.letter": [
      "There is a message for you from {whom}. Somebody has carried it a long way.",
      "A stranger asks for your name, and gives you {a:letter}. It is from {whom}.",
      "{who} {has|have} sent you word.",
      "You break it open with your thumb. {who} {has|have} a hand like a hen.",
      "It is short, and it is from {whom}.",
      "It has been folded very small, and it is from {whom}.",
      "Your name is on it, spelt nearly right. {who} {has|have} written to you.",
      "Somebody has run with it, and stands there breathing. It is from {whom}.",
      "There are three lines, and a stain, and the name of {whom}.",
      "You read it, and hear {whom} say it.",
      "{who} {writes|write} as {she} {talks|talk}, without stopping.",
      "A thumb has sealed it, and the thumb was {whose}."
    ],
    "told.leader": [
      "{who} {is|are} the one the others look at before they do anything.",
      "There is one here who leads, and it is {who}.",
      "You see at once who gives the orders. It is {who}.",
      "{who} {speaks|speak} for all of them, and {she} {speaks|speak} last.",
      "Nobody here coughs before {who} {has|have} coughed.",
      "You need not ask who decides. They have all looked at {whom} already.",
      "Whatever is done here, {who} {has|have} nodded to it first.",
      "The others leave a little room round {whom}, and nobody has told them to.",
      "{who} {does|do} not raise {her} voice. {she} {has|have} people for that.",
      "You ask who speaks here. {who} {has|have} not moved, and that is the answer.",
      "Somebody has the only chair in here, and it is {who}.",
      "{who} {looks|look} at you, and all the others look at {whom}."
    ],
    "told.soul": [
      "{who} {speaks|speak} quickly, as if it might be forbidden again at any moment.",
      "{who} {holds|hold} your arm while {she} {tells|tell} you.",
      "{who} {has|have} not spoken to anybody for a long time, and the words come out rusty.",
      "{who} {has|have} nothing to give you but this.",
      "It is a long time since anybody asked {whom} anything. {she} {begins|begin} three times.",
      "{who} {gives|give} you the only thing that nobody could take from {hm}.",
      "There is a voice, thin and dusty, and it belongs to {whom}.",
      "{who} {talks|talk} to you as one drinks after a long walk.",
      "{who} {asks|ask} first what day it is, and then {tells|tell} you.",
      "{whose} voice has not been used for so long that it creaks like a gate.",
      "“Listen,” {says}, and {looks|look} at the way in, and {tells|tell} you quickly.",
      "{who} {has|have} said it to the wall so often that {she} {knows|know} it by heart."
    ],
    "told.raise": [
      "{who} {will|will} pay more, then, and {looks|look} as if a tooth had been pulled.",
      "{who} {thinks|think} about it, and {finds|find} that there is a little more, after all.",
      "“Fine,” {says}, “fine,” and the price goes up.",
      "You say nothing for a while. {who} {begins|begin} to raise {her} offer by {self}.",
      "{who} {turns|turn} out the other pocket as well.",
      "You look at the door, and {who} {looks|look} at you looking at it. The price goes up.",
      "It hurts {hm}, and {she} {says|say} a higher number.",
      "{who} {breathes|breathe} in through {her} teeth, and {adds|add} a little.",
      "You put your hat on again, slowly, and the price goes up.",
      "{who} {remembers|remember} some money that {she} had forgotten.",
      "“You are robbing me,” {says}, and {names|name} the new price.",
      "{who} {gives|give} in, and {looks|look} as if you had taken the last egg."
    ],
    "told.caught": [
      "You tell {whom} what you know, and it does not take long.",
      "{who} {opens|open} {her} mouth, and this is what comes out.",
      "You put the lie down in front of {hm}. {who} {looks|look} at it like a stranger.",
      "{who} {has|have} an explanation. They always do.",
      "For a moment {who} {looks|look} for a second lie, and then {she} {gives|give} it up.",
      "{who} {goes|go} red, then white, and then {she} {tells|tell} you.",
      "You need only say one word of it, and {who} {says|say} the rest {self}.",
      "There is a silence, and in it {who} {puts|put} the lie away again.",
      "{who} {says|say} that {she} was going to tell you. Perhaps {she} was.",
      "You have only to look at {hm}, and it comes apart like wet paper.",
      "{who} {tries|try} a laugh, and it is not a success. Then comes the truth.",
      "“Fine,” {says}, and {sits|sit} down. “Fine. It was like this.”"
    ],
    "told.hired": [
      "Somebody has paid for this. It was {about}, {says}.",
      "“It was nothing against you,” {says}. “It was {about}.”",
      "{who} {has|have} no reason to keep {her} mouth shut any longer. {about} had sent {hm}.",
      "You ask who is behind it. {who} {says|say} it at once: {about}.",
      "It was only work, {says}, and {about} pays on time.",
      "{who} {names|name} no name, but {looks|look} in the right direction. It is {about}.",
      "You see the coins that they were paid with, and whose they are: {about}.",
      "{who} {would|would} rather not say. Then {she} {says|say} it: {about}.",
      "You buy the name with nothing but patience. It is {about}.",
      "Somebody wanted you out of the way, and it was {about}.",
      "{who} {gives|give} you a name, and it is not a cheap one: {about}.",
      "It leads to {about}, like so much else."
    ],
    "visitor.grudge": [
      "{who} {has|have} been waiting for you, and not to say thank you.",
      "There {is|are} {who}, and {she} {has|have} brought some friends.",
      "{who} {has|have} thought about it for days, and has come to talk about it.",
      "You turn round, and there stands {who}, who {has|have} not forgiven you anything.",
      "{who} {stands|stand} where you have to pass, and {has|have} had time to get angry properly.",
      "You had hoped that {who} would forget it. {who} {has|have} written it down.",
      "Somebody says your name, slowly, like somebody who has been practising. It is {who}."
    ],
    "thread_heard.debt": [
      "{who} {remembers|remember} what you owe {hm}, and there is a way to pay it.",
      "There is something you could do for {whom}, and then you would be even.",
      "{who} {does|do} not want your money. {she} {wants|want} a favour, and it is a large one.",
      "You owe {whom} something, and today it has a name.",
      "“You remember,” {says}, and it is not a question. {who} {has|have} come for what you owe.",
      "{who} {has|have} thought of a way in which you could get out of it.",
      "What you owe has got a shape now, and it is not the shape of money."
    ],
    "thread_heard.friend": [
      "{who} would not ask, if it were not you.",
      "You are friends, and so {who} {does|do} not begin with the weather.",
      "{who} {comes|come} to you first, and one can see that it is not easy for {hm}.",
      "It is a friend who asks. That does not make it smaller.",
      "{who} {looks|look} at you, and {does|do} not need to say please.",
      "You have eaten from the same pan, and now {who} {needs|need} you.",
      "{who} {has|have} waited until the others were gone, and that alone tells you something."
    ],
    "thread_heard.word": [
      "Somebody has said your name in the right place, and now {who} {wants|want} to see you.",
      "What you did for others has got about. {who} {has|have} something of the same kind, but larger.",
      "{who} {has|have} heard that you do what you say, and {has|have} been waiting for somebody like that.",
      "Your name has walked ahead of you, and has found you some work.",
      "{who} {has|have} asked for you by name, and the name has been well spoken of.",
      "You had only wanted to rest. {who} {has|have} heard that you are good at this.",
      "It gets about when somebody does what was promised. {who} {has|have} been looking for you."
    ],
    "thread_done.spare": [
      "You leave {whom} what {she} {has|have}, and take the anger on yourself.",
      "You do not do it. {who} {will|will} never know how close it was, or perhaps {she} {does|do}.",
      "You had promised something else to somebody else. {who} {keeps|keep} what is {hers}.",
      "You go against your word, and for once it is the right direction.",
      "You put it back, or leave it be, and you will have to explain that to somebody.",
      "{who} {looks|look} at you as one looks at weather that has gone round the village."
    ],
    "coin.fruit": [
      "{coins}: it is your share, and it has come all by itself.",
      "Something you did a while ago has borne fruit: {coins}.",
      "{coins}. You had almost forgotten that you were owed them.",
      "A thing that you had set going has come round again, and has {coins} with it.",
      "{coins}, sent after you, and somebody has even taken the trouble to count them.",
      "It has paid off, as they say, and it has paid {coins}."
    ],
    "coin.ransom": [
      "It costs you {coins} to be yourself again.",
      "You are worth {coins}. Now it has been counted out.",
      "{coins}, and the door stands open.",
      "Somebody has paid, or you have: {coins}. You are allowed to go.",
      "You had always wondered what you were worth. It is {coins}.",
      "For {coins} they let you have yourself back, slightly used."
    ],
    "coin.spoils": [
      "There are {coins} on them, and they do not need them any more.",
      "You take what they had: {coins}. It is not a nice habit, and it is a useful one.",
      "{coins}, from the purse of somebody who had other plans for today.",
      "You turn out what is left, and it comes to {coins}.",
      "{coins}. Nobody here will ask for a receipt.",
      "It is not what you fought for, and you take it all the same: {coins}."
    ],
    "coin.lent": [
      "{who} {lends|lend} you {coins}, and {looks|look} after them as if they were children.",
      "You get {coins} on trust, and trust has a good memory.",
      "{coins}, until you can give them back.",
      "{coins}, and a look that says: until we meet again.",
      "The money is in your hand, and somewhere there is a day with your name on it. It is {coins}.",
      "You have {coins} now, and somebody has you, a little."
    ],
    "rest.own": [
      "You sleep in your own bed, and it knows you.",
      "You lie down where you are at home. Nobody can throw you out of here.",
      "It is your own roof that you hear the rain on.",
      "Nobody asks you for money in the morning. The bed is yours, and so is the hole in it.",
      "You know in the dark where everything is. That is what makes it a home.",
      "You shut your own door from the inside, and sleep.",
      "You know which stair creaks, and you let it creak.",
      "You turn over, and the bed turns over with you. It is yours, after all.",
      "Your boots stand where they always stand, and you sleep as you always sleep here.",
      "Nobody will wake you, except the neighbour's cock, who does not care whose house it is.",
      "You put out the light, and for once it is your own light.",
      "For one night nobody has to be paid, thanked or watched."
    ],
    "frame.cue": [
      "It happens when {cue}.",
      "It comes over {hm} when {cue}.",
      "You have seen it now: when {cue}, {she} {is|are} not {self}.",
      "It is always the same thing: {cue}.",
      "It needs no more than this: {cue}.",
      "{who} {is|are} afraid of one thing, and now you could name it: {cue}.",
      "It has to do with this: {cue}."
    ],
    "frame.bond": [
      "It is {bond}.",
      "What {she} {holds|hold} on to: {bond}.",
      "Not money, not honour. It is {bond}.",
      "And it is this: {bond}.",
      "There is something that would move {whom}, and it is {bond}.",
      "Whoever wants to know {whom} has to know this: {bond}."
    ],
    "frame.safe": [
      "It is {safe}.",
      "You would lie down in one spot only: {safe}.",
      "You mark it: {safe}.",
      "The place is {safe}.",
      "You look again, and it is still {safe}.",
      "One corner here is better than the others: {safe}.",
      "If you had to sleep here, it would be there: {safe}."
    ],
    "frame.tie": [
      "It is close to home for {hm}: {other} is {tie}.",
      "You should have thought of that. {other} is {tie}.",
      "It matters to {whom}, for {other} is {tie}.",
      "There is something between {who} and {other}: {tie}.",
      "Between {whom} and {other} there is more than you had thought. {up:other} is {tie}.",
      "For {whom}, {other} is not just anybody, but {tie}."
    ],
    "frame.where": [
      "It is at {place}, to the {dir}.",
      "You have to go {dir}, to {place}.",
      "{up:place}, that is where. It lies to the {dir}.",
      "The way there is {dir}: {place}.",
      "“{up:dir},” {says}, “{place}.”",
      "You will find it {dir} of here: {place}.",
      "{up:place} is the place, and {dir} is the way.",
      "For that you must go to {place}, and that is {dir}.",
      "{who} {points|point} {dir}, toward {place}.",
      "So it is {place}, then, to the {dir}.",
      "Where? {up:dir}, to {place}.",
      "It all happens at {place}, {dir} of here.",
      "Your way goes {dir} now, as far as {place}.",
      "You look {dir}. Somewhere there {p:is|are} {place}.",
      "[night] You cannot see it from here, but {place} {p:lies|lie} to the {dir}.",
      "{who} {turns|turn} you by the shoulders until you face {dir}. Somewhere in front of you {p:is|are} {place}.",
      "“Go {dir},” {says}, “and stop when you come to {place}.”",
      "{up:dir}, to {place}. You could be there in your thoughts already, and half of you is.",
      "It waits {dir} of here, at {place}, and it does not know yet that you are coming.",
      "“{up:place},” {says}, and points {dir} with {her} chin, since hands are remembered.",
      "You go {dir} until somebody tells you that this is {place}, or until nobody is left to tell you anything.",
      "It is at {place}. {up:dir} is the short way to say how to get there."
    ],
    "frame.warned": [
      "And now somebody knows that you are coming.",
      "You have the feeling that this talk will be repeated elsewhere.",
      "Behind you a door shuts, and somebody runs off to tell.",
      "It was not wise to ask there. Word is already on its way.",
      "Somebody has listened who should not have, and is already gone.",
      "They will be expecting you now, with the kettle on, so to speak."
    ],
    "frame.delay": [
      "That costs {power} {n} {n:day|days}.",
      "{up:n} {n:day|days}, that is what you have won.",
      "{up:n} {n:day|days} later than planned, for them.",
      "They lose {n} {n:day|days} by it, and look for the reason.",
      "That has thrown them back by {n} {n:day|days}.",
      "{up:n} {n:day|days} are won. They will want them back."
    ],
    "frame.ways_job": [
      "You can think of more than one way.",
      "There is more than one way to go about this.",
      "You turn it over in your head, and it has several sides to take hold of.",
      "There are ways. None of them is comfortable.",
      "You begin to see how it could be done.",
      "There are other ways to it than the first one that comes to mind.",
      "You look at it from the left and from the right, and it has more than one side."
    ],
    "done.own": [
      "You say that it was you.",
      "“It was me,” you say. It is quite short, and then it is said.",
      "You take it on yourself, since it belongs to you.",
      "You step forward, and say it so that everybody can hear.",
      "You say it aloud, and then it is said.",
      "“It was me.” It is a short sentence, and it takes you a long time to finish it."
    ],
    "done.silent": [
      "You say nothing, and it is noticed by nobody but you.",
      "You look at your shoes. They have nothing to say either.",
      "You keep quiet. It is very easy, and that is what is wrong with it.",
      "You let it pass, and somebody else goes on carrying it.",
      "Nobody asks you, and you do not volunteer.",
      "You know something, and you put your hands in your pockets with it.",
      "You swallow it. It goes down slowly.",
      "The moment for saying it comes, looks at you, and goes on."
    ],
    "done.betray": [
      "You say what you had been trusted with.",
      "You tell it, all of it, and you do not look round while you do.",
      "It is out before you can think better of it.",
      "You had known it alone until now. Now you do not.",
      "You give the name. It is a small sound for such a large thing.",
      "Everything that you know is said, and you look at nobody while you say it."
    ],
    "done.night": [
      "You wait for the dark, and then you go.",
      "You go by night, as people do who want to be seen by nobody.",
      "When the last light is out you set off.",
      "You sleep a little first, and get up when the others lie down.",
      "The moon is late, and you are not.",
      "You wait until the last door has been shut, count to a hundred, and go.",
      "It is the hour of cats and bakers. You go."
    ],
    "frame.cue_about": [
      "[aperson] With {about} it is when {cue}.",
      "[aperson] {about} is afraid of one thing. It comes when {cue}.",
      "[aperson] It happens to {about} when {cue}.",
      "[aperson] When {cue}, {about} is somebody else.",
      "[aperson] What {about} cannot bear is this: {cue}.",
      "[aperson] For {about} it is one thing, and always the same: {cue}."
    ],
    "frame.way": [
      "From here it lies to the {way}.",
      "You go {way} for it.",
      "{up:way}, {says}, and {nods|nod} in that direction.",
      "That is {way} of here.",
      "Go {way}, and you cannot help getting there.",
      "It lies {way}, and not only on the map.",
      "{who} {turns|turn} {her} head to the {way} when {she} {says|say} it.",
      "You look to the {way}, and there is a good deal of land in between.",
      "The way there goes {way}.",
      "You would have to go {way}."
    ],
    "fight_end.fed": [
      "{foes} {eats|eat}, and you are no longer interesting.",
      "It costs you a supper, and it saves you a leg.",
      "{who} {has|have} what {she} wanted, and you have your hands still.",
      "You leave while {foes} {chews|chew}.",
      "It was hungry. It was not even angry.",
      "{who} {eats|eat}, and one can see that it was never about you.",
      "It is hard to stay angry with a full mouth. {who} {does|do} not even try."
    ],
    "fight_end.paid": [
      "You pay, and {foes} {lets|let} you through. It is a kind of toll, without the stamp.",
      "It costs money, and no blood. You have made worse bargains.",
      "{who} {counts|count} it, {steps|step} aside, and {wishes|wish} you a good journey.",
      "You are poorer and in one piece.",
      "“A pleasure,” {says}. It was not one for you.",
      "Money speaks, and today it says goodbye for you.",
      "You put it down between you, step back, and go round it, and so {does|do} {who}."
    ],
    "fight_end.robbed": [
      "{foes} {takes|take} what {she} {wants|want}, and {goes|go}. You are still there.",
      "They leave you your life and your boots, and one of the boots has a hole.",
      "It is over quickly. They have done this before.",
      "You stand there with your pockets turned out, and breathe.",
      "You have been robbed, thoroughly and without hard feelings.",
      "You are lighter by what they wanted, and you still have what you need.",
      "They are gone, and your things have gone along with them."
    ],
    "saved.alone": [
      "You wake up by yourself, and nobody has noticed that you were gone.",
      "You open your eyes. It is still the same place, and you are still in it.",
      "Nothing has come for you. You get up in three parts.",
      "You had been lying there for some time. An ant has already begun to make plans.",
      "You come to, all alone, and with the taste of earth in your mouth.",
      "There is grass under your face, and nobody has come. You get up by yourself.",
      "It is an ant that wakes you, walking over your lip. You are alive, and alone."
    ],
    "edge.harm": [
      "What you have done there will hurt somebody soon, and it will not be you.",
      "It is a nasty little thing, and it is on your side.",
      "You have prepared something for whoever comes.",
      "You have a surprise ready, and it is a heavy one.",
      "You have left something in their way, and it will not do them good.",
      "They will have less joy in this than they think.",
      "[person] {who} {limps|limp} a little, and has you to thank for it."
    ],
    "edge.warned": [
      "You know what is coming, and it does not know that you know.",
      "You have been told in good time. That is worth more than a shield.",
      "You are ready for it, as far as one can be.",
      "One is seldom warned. You make use of it.",
      "You know that it is coming, and it does not know that you know.",
      "Somebody has told you in time, and you walk differently now."
    ],
    "edge.lure": [
      "They are looking the other way, and now would be the moment.",
      "Something else has their whole attention.",
      "You have given them something to think about. You have a little time.",
      "All eyes are over there. You are here.",
      "You have put the bait where you want them to look.",
      "Something over there is more interesting than you, and you have seen to that."
    ],
    "edge.spell": [
      "You feel it settle on you like a second coat.",
      "It is with you now, and it will be there for the next thing you do.",
      "There is a humming in your fingers. Use it soon.",
      "It has taken hold. You have a little while.",
      "There is something round you now, thin as breath, and it is on your side.",
      "What you have said still hangs in the air, and will do for a while."
    ],
    "edge.face": [
      "You have another face on now, and it is a useful one.",
      "For the moment you are somebody else, and nobody has asked for proof.",
      "You keep the voice, the walk and the cough ready.",
      "As long as nobody looks too closely, you are who you look like.",
      "You wear somebody else's manner now, and it fits across the shoulders.",
      "Nobody who looks at you sees you, and that was the plan."
    ],
    "frame.danger": [
      "Dangers? {text}",
      "And what could go wrong there? {text}",
      "You look for what might be against it. {text}",
      "You think of what people say about this stretch. {text}",
      "You ask yourself who else uses it. {text}",
      "As to the dangers of it: {text}",
      "You remember what was said about it. {text}",
      "One does not have to like what one hears about it. {text}",
      "There is a reason why few people go there after dark. {text}",
      "Ask anybody who has walked it. {text}",
      "There is one more thing to know about it. {text}",
      "Somebody has warned you about that way already. {text}",
      "You weigh it against a pair of dry feet. {text}"
    ],
    "look.road": [
      "You look ahead along the road, as far as it lets you.",
      "You shade your eyes, and follow the road with them.",
      "You stand still, and look at what the next hour will be like.",
      "The road runs on, dips, and comes up again further off, thinner.",
      "You look up the road and down it. There is more of it in both directions.",
      "You read the road: ruts, hoofs, one boot, and all of it dry.",
      "You look at the road ahead as a swimmer looks at the water.",
      "From here the road seems to be made of one bend after another.",
      "[night] You see the road as a paler sort of dark.",
      "[night] The road goes ten steps, and then it goes into the night.",
      "[fog] The road ends in the fog. That is to say, it does not.",
      "[rain/storm] The road ahead shines, and it moves a little.",
      "[snow] You can only guess where the road is, by where nothing sticks out of the snow.",
      "[again] You look again. The road has not moved."
    ],
    "frame.harm_you": [
      "It costs you {num}.",
      "That is {num} {n:Health Point|Health Points} gone.",
      "{num} {n:Health Point|Health Points} go with it.",
      "You pay {num} for that.",
      "You are {num} {n:Health Point|Health Points} poorer, and you have {hp} left.",
      "It takes {num}, and leaves you {hp}.",
      "[deep] That was {num} at one blow.",
      "[low] {num} again, and there were not many left.",
      "You feel it in every step: {num}.",
      "There go {num} {n:Health Point|Health Points}, and nobody gives them back.",
      "You had more a moment ago. It was {num} more.",
      "It is {num} less for you, and {hp} are still there.",
      "{num}, says your body, which keeps good accounts.",
      "[scratch] Worse has been done to you by a door. It takes {num}.",
      "[deep] You have to look for your feet. That was {num} {n:Health Point|Health Points}, all at once.",
      "[low] That leaves {hp}, and they are all needed."
    ],
    "frame.harm_them": [
      "It costs {hm} {num}.",
      "{num}, and you can hear them.",
      "That was worth {num}.",
      "It takes {num} out of {hm}.",
      "That makes {num} for you.",
      "{num}, by the feel of it.",
      "You would guess at {num}.",
      "[deep] {num}, and that is a great deal at once."
    ],
    "boat.leave": [
      "You get in, the boat says something about your weight, and then you are under way.",
      "The rope is thrown in after you, and the shore begins to leave.",
      "You push off, and your feet are dry for the last time today.",
      "Water takes over from the road here. You go {dir}, toward {to}.",
      "You sit down in the middle, as you have been told, and hold on to both sides.",
      "Behind you {place} {p:gets|get} smaller while you sit still, which is the nice thing about boats.",
      "You put one foot in, then the other, and there is a long moment between the two.",
      "[night] In the dark you push off, and the water is blacker than the sky.",
      "[wind] The wind has been waiting for somebody with a boat. You set out for {to}.",
      "[fog] Three strokes, and the shore is gone. You go {dir} by the sound of the water.",
      "[with] You argue about who sits in front, and then you are under way.",
      "[tired] For once you travel sitting down. You set out for {to}."
    ],
    "boat.on": [
      "The water carries you along, and takes no interest in where.",
      "The shore goes by, always the same shore, with different trees on it.",
      "You sit, and the journey does the walking.",
      "You bail a little, with your hat, and the hat has never been so clean.",
      "A fish jumps, to see what is going on up here, and goes back down to tell.",
      "There is water in front of you, water behind you, and some of it in your boots.",
      "It is {left} more to {to}, if the current does not change its mind.",
      "You trail one hand in the water, until you think about what lives there.",
      "The boat creaks the whole way, as if it were telling you its life.",
      "You wave to somebody on the bank, and somebody on the bank waves back. That is all, and it is nice.",
      "[night] The stars are in the water as well, and you go over them without a bump.",
      "[rain/storm] It rains on the water, and the water does not get any wetter, but you do.",
      "[fog] You hear the bank, and do not see it, and hope that it hears you.",
      "[wind] The boat goes up, and your stomach goes up a little later.",
      "[heat] The sun comes twice, once from above and once from the water.",
      "[cold/snow] There is a thin skin of ice along the bank, and it sings when you pass.",
      "[with] One of you steers, and the other one knows better.",
      "[tired] The boat rocks you, and you fall asleep with your chin on your knees."
    ],
    "boat.turned": [
      "You turn the boat round, and it takes its time, like a cow.",
      "Back, then, and now the water is against you.",
      "You put the front where the back was, and see everything again from behind.",
      "The shore that you had got to know comes past once more, in the other direction.",
      "It is no shame to turn a boat round. It is only hard work.",
      "You pull on one side only, until you are looking at where you came from."
    ],
    "boat.lost": [
      "You take the left arm of the water, and it ends in reeds.",
      "There are a good many little islands here, and you have seen all of them twice.",
      "The current has an opinion of its own about where you are going.",
      "For an hour you steer by a light, and it turns out to be the moon.",
      "You run on to a bank of mud, and have time to think about where you went wrong.",
      "The water gets narrower and narrower, and then you are in somebody's ditch."
    ],
    "boat.there": [
      "The boat bumps against something solid, and it is {to}.",
      "You see {to} from the water first, from the side that has not combed its hair.",
      "One last stroke, and you could touch {to}.",
      "There is a landing place, more or less, and behind it there is {to}.",
      "You throw the rope, and it catches at the second try. This is {to}.",
      "The ground is still swaying under your feet when you look up at {to}.",
      "[night] You find {to} by the sound of the water against it.",
      "[fog] A post comes out of the fog, then a plank, and then {to}."
    ],
    "boat.short": [
      "{who} {knows|know} where the current runs, and today it runs for you.",
      "With {whom} at the oars the water is only half as wide.",
      "{who} {throws|throw} you a line, and {pulls|pull} you a good piece of the way.",
      "{who} {shows|show} you an arm of the water that is not on any map.",
      "You have the wind, the current and {whom} on your side, and it goes fast.",
      "{who} {puts|put} you off at a bend that saves you hours."
    ],
    "boat.look": [
      "You look along the water, as far as the next bend.",
      "The water lies there like a road that somebody has polished.",
      "You look for the places where the current runs, and for the places where it does not.",
      "A long way off, the water and the sky become the same thing.",
      "You look at the water. It goes where you want to go, and does not say how deep it is.",
      "You wet one finger and hold it up. It gets cold on one side.",
      "[night] All you see is the moon, in pieces.",
      "[fog] There is water for three boat lengths, and then there is white.",
      "[rain/storm] The whole water jumps, and that is the rain.",
      "[again] It has all flowed by since you last looked, and it looks the same."
    ],
    "boat.someone": [
      "{who} {stands|stand} on the bank, and {waves|wave} until you put in.",
      "{who} {sits|sit} at the water's edge with a line, and {has|have} caught nothing but you.",
      "A voice comes over the water. It belongs to {whom}.",
      "You share the current with {whom} for a while, boat beside boat.",
      "{who} {is|are} bailing out a boat that has more water in it than there is outside.",
      "Another boat comes toward you, and in it {is|are} {who}.",
      "[night] A light hangs over the water, and behind it sits {who}.",
      "[nobody] Somebody calls to you from the bank."
    ],
    "boat.danger": [
      "The frogs have stopped.",
      "You have the feeling that the water is looking at you.",
      "Something keeps level with you in the reeds.",
      "The water in front of you moves, and there is no wind.",
      "[person] {who} {has|have} the faster boat, and you see that at once.",
      "[person] {who} {lies|lie} across the channel, and there is only the one channel.",
      "[beast] It is not a log. It is {who}.",
      "[night nobody] You hear oars, and they are not yours."
    ],
    "boat.camp": [
      "You pull the boat up on the bank, and it looks like a good place to stay.",
      "It is getting dark, and one does not see sandbanks in the dark.",
      "There is a flat piece of bank here, and dry wood that the water has brought.",
      "You tie the boat to a root. The day is over, and the water is not.",
      "Others have put in here before you: there is a post, and it is worn smooth.",
      "The bank is low here, and there is grass, and nobody has written a name on it.",
      "[rain/storm] The boat, turned over, makes a very good roof.",
      "[night] You cannot tell the water from the bank any more. It would be time to stop.",
      "[tired] Your arms have voted, and they are for the bank.",
      "[wind] Behind the reeds it is almost quiet, and the boat stops arguing."
    ],
    "boat.helper": [
      "{who} {takes|take} the second oar, and {knows|know} the way.",
      "Out of nowhere there {is|are} {who}, in a boat that does not leak.",
      "{who} {throws|throw} you a rope, and {pulls|pull} you off the sandbank.",
      "{who} {calls|call} from the bank: keep to the left. You keep to the left, and it is right.",
      "{who} {shares|share} {her} fish with you, and {shows|show} you the channel.",
      "[nobody] Somebody throws you a rope, and pulls you over the shallow place."
    ],
    "boat.crook": [
      "{who} {comes|come} alongside, and {is|are} much too glad to see you.",
      "{who} {would|would} like to sell you a boat. It is the one you are sitting in.",
      "{who} {has|have} a leak, {she} {says|say}, and the leak looks quite new.",
      "{who} {asks|ask} how deep your boat lies, and what makes it lie so deep.",
      "{who} {knows|know} a better channel, and {is|are} very keen that you should take it.",
      "[nobody] Somebody comes alongside, and is much too glad to see you."
    ],
    "boat.hunter": [
      "A boat has been behind you since morning, and {who} {is|are} in it.",
      "{who} {stands|stand} on the bank, with your description in {her} hand.",
      "You stop rowing. Somewhere behind you {who} {stops|stop} rowing, too.",
      "{who} {calls|call} your name across the water, and it carries very well.",
      "{who} {has|have} drawn a boat across the channel, and {waits|wait} for you in it.",
      "[nobody] The same boat has been behind you since morning."
    ],
    "boat.quiet": [
      "Nothing happens, and it happens at the speed of the water.",
      "A heron stands in the shallows, and has been standing there since your grandmother was young.",
      "You drift past a washing line, a goat, and a man asleep. None of them looks up.",
      "An otter swims beside you for a while, on its back, like somebody in bed.",
      "You let a line hang over the side all day, and catch a boot. It is not your size.",
      "The water is so clear that your shadow goes over the stones at the bottom.",
      "A leaf overtakes you, and later another one.",
      "You learn to row in the morning, and to sit still by noon.",
      "[night] Something large turns over in the deep, and sleeps on.",
      "[rain/storm] Every drop makes a ring, and you watch them all day.",
      "[fog] A horn sounds somewhere on the water, and nobody answers.",
      "[sea] Water, sky, and a line between them, and you on the line."
    ],
    "scene.opens": [
      "You walk into the middle of something.",
      "There is something going on here.",
      "It is none of your business, and so you stop and look.",
      "You had meant to go straight on.",
      "This is not a quiet moment to come by.",
      "Something here has begun without you, and has not ended yet.",
      "You have come at the right moment, or at the wrong one.",
      "And then there is this.",
      "[night] So late, and nobody here is asleep.",
      "[town] People stand about here in the way people do when they are not leaving.",
      "[wild] One does not expect company here, and still there is this.",
      "[rain/storm] It is not weather for standing about, and somebody stands about."
    ],
    "scene.after": [
      "You hear how it went on.",
      "It had a second part, and here it is.",
      "What you did there has gone on without you.",
      "Things that one leaves behind do not stand still.",
      "You had thought that it was over. It had only gone round the corner.",
      "Somebody tells you the next piece of it.",
      "It has caught up with you, as such things do.",
      "You ask what has become of it, or it asks what has become of you."
    ],
    "recall.fame": [
      "{who} {has|have} heard of you, and of what you did {ago}.",
      "What you did {ago} has got here before you.",
      "“You are the one from {place},” {says}.",
      "{who} {knows|know} a story with you in it, and {tells|tell} it to your face.",
      "News goes on foot in this land, and still it has overtaken you. {who} {knows|know} about {ago}.",
      "{who} {looks|look} you up and down. In the story you were taller.",
      "People have talked, and {who} {has|have} listened, and now you are here.",
      "{who} {has|have} it at third hand, and in the third hand it has grown.",
      "[=did] “Are you not the one who had to go and {did}?” {asks}.",
      "[=did] “You did not really {did}?” {asks}. You did.",
      "[=did] {ago} you thought it a good idea to {did}, and {who} {has|have} heard about it.",
      "[=did] “Why did you have to {did}?” {asks}. It seems that people have been wondering.",
      "[=did] {who} {wants|want} to hear it from you: how you came to {did}.",
      "[=did] You had only wanted to {did}. {who} {tells|tell} it as if there had been music.",
      "[=did] They do not know your name here. They know that you wanted to {did}.",
      "[=did won] The story about you is a short one: you set out to {did}, and it worked.",
      "[=did won] {who} {asks|ask} how you managed to {did}, and whether it can be learned.",
      "[=did lost] “So you tried to {did},” {says}. {she} {has|have} only laughed about it twice.",
      "[=did lost] “It takes courage to {did},” {says}, and {does|do} not mention how it ended.",
      "[=steal] {who} {moves|move} {her} purse to the other side. {she} {has|have} heard about you and {thing}.",
      "[=steal] “Things go for a walk when you are near,” {says}, “and they like to go far.”",
      "[=helped] {who} {knows|know} what you did for {other}, and the talk gets warmer.",
      "[=helped] “You do what you say,” {says}. “That is what they say.”",
      "[=betrayed/=silent] At {place} they talk about you, and {who} {keeps|keep} half a step away.",
      "[=betrayed/=silent] It has been said here what your word is worth, and {who} {has|have} heard the price.",
      "[=beaten] “There was a fight at {place},” {says}. In {her} version there were more of them.",
      "[=beaten] {who} {looks|look} at your hands, since they are the ones in the story.",
      "[=spared] “You could have struck, and you talked,” {says}. {she} {has|have} been thinking about that.",
      "[=spared] They tell here how you did not fight at {place}, and people like to hear that, too.",
      "[=burn] {who} {asks|ask} you, as a favour, to sit a little further from the fire.",
      "[=burn] The smoke from {place} was seen as far as here, {says}.",
      "[=hurt/=saved] {who} {had|had} heard that you were dead, and {seems|seem} a little put out.",
      "[=freed/=captured] “I thought that they had locked you up,” {says}. They had.",
      "[=freed/=captured] They tell here how you got out of {place}, and {who} {looks|look} at your wrists.",
      "[=owned] “You said that it was you,” {says}. “People do not do that.”",
      "[=gift] It is said that you give things away, and {who} {stands|stand} a little nearer.",
      "[=lie/=covered] {who} already {knows|know} one of your stories. It was not a true one.",
      "[=did] You are the one who had to {did}. {who} {has|have} it from a cousin's cousin.",
      "[=did] “And then you had to {did},” {says}, and {shakes|shake} {her} head, and {wants|want} to hear it again."
    ],
    "recall.song": [
      "There is a song about it now. {who} {hums|hum} it, and {stops|stop} when {she} {sees|see} you.",
      "{who} {sings|sing} it for you: four verses, and you are in all of them.",
      "Somebody has made a song of it, and it rhymes where it should not.",
      "In the song you are taller, and the weather is better.",
      "{who} {knows|know} all the words, and most of them are nearly true.",
      "It has a tune now, what you did {ago}, and the tune is better than the deed.",
      "[=did] You set out to {did}, and now it has a chorus.",
      "[=did] The second verse is about how you came to {did}. It is the best one."
    ],
    "recall.think": [
      "You think back to {ago}, and to {place}.",
      "It comes back to you by itself: {place}, {ago}.",
      "You go through the last days like a pocket, and your hand stops at {ago}.",
      "What was it, {ago}? You see it in front of you, with all its edges.",
      "You had put it away, and now it is lying on the table again: {ago}, at {place}.",
      "Some days one keeps, whether one wants them or not. {ago} was one.",
      "[=did] You remember what you wanted {ago}: to {did}.",
      "[=did] Somewhere in your head you are still about to {did}.",
      "[=promise] You gave your word {ago}, and that comes to mind before anything else.",
      "[=steal] You think of {thing}, and of the place where {it} {t:was|were} before.",
      "[=hurt] Your body remembers {ago} better than your head does.",
      "[=helped] You think of {whom}, and of {ago}, and you would do it again.",
      "[=found] There was something at {place}, and you turn it over in your mind once more.",
      "[=friend] You think of {whom}, who came along when nobody had to.",
      "[=quiet] You know something about {whom}, and have kept it to yourself since {ago}."
    ],
    "recall.spared": [
      "You could have struck, {ago}, and you did not. It has been remembered.",
      "Somebody is alive because of you, and has said so in the right place.",
      "What you did not do {ago} counts for you now.",
      "Mercy goes on foot, and it has caught up with you today.",
      "There was a moment, {ago}, that could have ended in blood. Somebody remembers how it ended.",
      "A fight that did not happen has made you a friend."
    ],
    "road_event.sight": [
      "[thing] You look to the left, for no reason, and there {t:is|are} {thing}.",
      "[thing] You stop for a moment, because of {thing}.",
      "[thing] It would have been a pity to walk past {thing}.",
      "[thing] The road goes round {thing}, and you see why.",
      "[thing] You will remember this stretch, because of {thing}.",
      "[thing] You stand still, and your shadow stands still with you, to have a look at {thing}.",
      "[thing] The road has kept {thing} for you, round a corner.",
      "[thing] Something makes you slow down, and it is {thing}.",
      "[thing] There is always something that nobody has told you about. Today it is {thing}.",
      "[thing] For a mile there has been nothing, and now there {t:is|are} {thing}.",
      "[thing] No map will tell you about {thing}, and somebody should have mentioned {them}.",
      "[thing] You walk with your head down, you look up, and there {t:is|are} {thing}.",
      "[thing] At first you take it for something else, but it is {thing}.",
      "[thing] You had been thinking of supper. Now you think about {thing}.",
      "[thing dusk] The last light falls on {thing}, as if it had been told to.",
      "[thing morning] The mist lifts, and shows you {thing}.",
      "[thing with] You both see {thing} at the same moment, and then you look at each other.",
      "[thing night] Against the sky, and only because {it} {t:is|are} darker than the sky, you see {thing}.",
      "[thing rain/storm] Even in this weather you stop for {thing}.",
      "[thing noon] You sit down opposite {thing}, and eat your bread.",
      "[thing wild] Nobody has put {thing} there for you, and you are the only one looking.",
      "[thing afternoon] The light comes in low, and {thing} {t:throws|throw} a shadow much too long for {them}.",
      "[nothing] Something by the road makes you stop for a moment.",
      "[nothing] Your feet do the walking, and so you have time to look.",
      "[nothing] You look up, and are glad that you did.",
      "[nothing] You would have missed it with your head down.",
      "[nothing] It is not on any map, and somebody should have mentioned it.",
      "[nothing] You sit down on a stone, and look at it for as long as it deserves."
    ],
    "road_event.find": [
      "[feature] You nearly walk past {thing}.",
      "[feature] The road is empty, but for {thing}.",
      "[feature] There {t:is|are} {thing}, at the side of the road.",
      "[feature] Your feet stop before you do. It is {thing}.",
      "[feature] You see {thing}, and look up and down the road. Nobody.",
      "[feature] You come round a bend, and there {t:is|are} {thing}.",
      "[feature] {up:thing}, in the middle of nowhere, and nobody for a mile.",
      "[feature] Something beside the road does not belong to the road. It is {thing}.",
      "[feature] Nobody else is here, and so nobody can tell you about {thing}.",
      "[feature] Such things one does not see every day: {thing}.",
      "[feature] One step to the left of the road {t:is|are} {thing}.",
      "[feature] You had taken this for a piece of road with nothing on it, and here {t:is|are} {thing}.",
      "[feature] You go back three steps, because you have only now understood what you saw: {thing}.",
      "[feature] Others have come by here, and their footprints go round {thing}.",
      "[feature night] In the dark you take it for somebody. It is {thing}.",
      "[feature dusk] It is nearly too dark to see, and still you see {thing}.",
      "[feature rain/storm] You wipe the rain out of your eyes, and it is still there: {thing}.",
      "[feature morning] Dew lies on {thing}, so {it} {t:has|have} been here since the night.",
      "[feature with] One of you says “look”, and the other one has already seen {thing}.",
      "[feature fog] The fog gives you {thing}, and keeps everything round about for itself.",
      "[thing !feature] Something lies at the side of the road, and nobody lies beside it. It is {thing}.",
      "[thing !feature] Somebody was here before you, and left {thing}.",
      "[thing !feature] Things fall off wagons, and so there {t:is|are} {thing}.",
      "[thing !feature] Somebody has lost {thing}, or has thrown {them} away. From here it looks the same.",
      "[thing !feature] At the side of the road {t:lies|lie} {thing}, as if one could pick up such things every day.",
      "[thing !feature] A crow is very much interested in {thing}, and gives {them} up only when you come.",
      "[nothing] You find something at the side of the road, and nobody comes to claim it.",
      "[nothing] Something lies there, and nobody lies beside it.",
      "[nothing] You bend down. Somebody has lost that, or has thrown it away.",
      "[nothing] Your foot has found it first.",
      "[nothing] There is something in the grass, and it is not grass.",
      "[nothing] It lies there as if one could pick up such things every day."
    ],
    "boat.sight": [
      "[thing] From the water one sees more than from the road. On the bank there {t:is|are} {thing}.",
      "[thing] You let the boat drift, because of {thing}.",
      "[thing] Round the bend {t:comes|come} {thing}, although it is you who is moving.",
      "[thing] The water is quite still here, and shows you {thing} twice.",
      "[thing] Nobody who walks will ever see {thing} from this side.",
      "[thing] You put in at the bank, only to see {thing} from close by.",
      "[thing dusk] The last light lies on the water, on the bank, and on {thing}.",
      "[nothing] From the water one sees the backs of things, and sometimes that is the better side.",
      "[nothing] You let the boat drift for a moment, because of what is there to be seen.",
      "[nothing] Nobody who walks will ever see that."
    ],
    "boat.find": [
      "[feature] You put in to stretch your legs, and nearly step on {thing}.",
      "[feature] On the bank, where nobody ever walks, {t:is|are} {thing}.",
      "[feature] You see it from the water, and put in: {thing}.",
      "[feature] Where you tie up the boat, there {t:is|are} {thing}.",
      "[feature] The boat bumps against the bank just at {thing}, as if it had known.",
      "[feature] A spit of sand comes out into the water, and on it {t:is|are} {thing}.",
      "[thing !feature] Something floats past, and you catch it by one end: {thing}.",
      "[thing !feature] {up:thing} {t:hangs|hang} in the reeds, where the water has put {them}.",
      "[thing !feature] You pull in what bumps against the boat, and it is {thing}.",
      "[thing !feature] Under the boards of the boat {t:lies|lie} {thing}. Nobody has looked there for a long time.",
      "[thing !feature] The water gives back {thing}, and does not say whose {it} {t:was|were}.",
      "[nothing] Something floats past, and you catch it by one end."
    ],
    "visitor.bargain": [
      "{who} {offers|offer} you {coins}, here and now. You would only owe {hm} something for it.",
      "“Take it,” {says}, and {holds|hold} out {coins}. “You can pay me back some day.” The day has no name.",
      "{who} {lends|lend} money to people in need, {she} {says|say}, and {looks|look} at your shoes. It would be {coins}.",
      "{coins} lie on the palm of {whose} hand. All {she} {asks|ask} is to see you again.",
      "You could have {coins} at once, {says}, and {smiles|smile} like somebody who never forgets a sum.",
      "{who} {knows|know} that you could do with {coins}. {she} also {knows|know} what {she} could do with you."
    ],
    "visitor.spared": [
      "[beast] Something moves at the edge of the light. It is the {name}. You let it live, once.",
      "[beast] A good way off, the {name} looks at you, and goes on ahead, as if to lead.",
      "[beast] You know that limp. It is the {name}, and it wants nothing from you, except to be seen.",
      "[beast] Something has been keeping things off your road. You see its back now: it is the {name}.",
      "[beast] The {name} crosses the road in front of you, stops, and waits until you have seen it.",
      "[beast] A dead rabbit lies on your path, like a present. Far off sits the {name}, and looks away.",
      "[person] Somebody nods to you from a little way off. It is the {name} whom you let go.",
      "[person] “We are even,” says the {name}, and shows you a better way than the one you are on.",
      "[person] You know that face. The {name} gets up from a stone, points at the road ahead, and shakes one finger.",
      "[person] For a mile the {name} walks beside you, says nothing, and turns back where the bad part ends.",
      "[person] You reach for your weapon, and then you see who it is. It is the {name}, with bread for two.",
      "[person] Up on the bank stands the {name}, and whistles twice when the road is clear."
    ],
    "arrive.through": [
      "You pass through {place} without stopping.",
      "{up:place} {p:goes|go} by on the left.",
      "You go round {place}, and on.",
      "There {p:is|are} {place}, and then {p:it is|they are} behind you.",
      "You drink something at {place}, and go on.",
      "{up:place} {p:sees|see} you only from the side.",
      "You nod to {place}, and do not take off your pack.",
      "At {place} you ask for the way, and are already on it.",
      "{up:place} would have had something to show you. Not today.",
      "You cross {place} at the pace of somebody who is expected elsewhere.",
      "[night] You pass {place} in the dark, and a dog takes note of it.",
      "[rain/storm] You wait out the worst of the rain at {place}, and go on.",
      "[again] You know {place}, and you have no time for {p:it|them} today.",
      "[morning] You go through {place} before anybody there has got {p:its|their} boots on.",
      "[tired] You look at {place} as one looks at a bed, and go on.",
      "[with] “Shall we stop at {place}?” asks one of you. You do not stop.",
      "You go through {place} with your eyes on the far end of it.",
      "{up:place}: one dog, one look over a wall, and you are past.",
      "{up:place} {p:has|have} just time to wonder about you.",
      "You take {place} in one breath, like a stair.",
      "Another day you would have stopped at {place}. It would have been another story.",
      "{up:place} {p:goes|go} by, and with {p:it|them} a dozen people whose whole lives you will never hear about.",
      "You buy nothing in {place}, not even an opinion.",
      "Somebody in {place} lifts a hand. You lift yours. That was everything, and it was enough.",
      "You go through {place} so quietly that only the geese could swear to it.",
      "[night] {up:place} {p:sleeps|sleep}, and you go through on the sides of your feet."
    ],
    "warning.even": [
      "You check that the way out is still behind you.",
      "Whoever is at home here would not be afraid of you.",
      "You are about good enough for this place. About.",
      "This is a place where one walks with one hand free.",
      "You could manage here, on a good day, with both eyes open.",
      "There is something here of your own size, and it has teeth.",
      "You lower your voice, though nobody has asked you to.",
      "It would be a fair fight, and fair is not what you like best."
    ],
    "warning.high": [
      "You are too small for this place, for the time being.",
      "This is more than you are a match for, and it is better to know that now.",
      "You could go in here. It is the other direction that would be the trouble.",
      "Better people than you have lost here, and somebody has kept their boots.",
      "Your feet are already discussing the way back.",
      "Come back when you have learned more: everything here says so.",
      "Nobody would call it cowardly to turn round here. They would call it an ordinary day."
    ],
    "fight_end.lured": [
      "{foes} {goes|go} after the bait, and you do not wait to see how it tastes.",
      "There is something better to eat over there. {foes} {thinks|think} so, and you go the other way.",
      "You have given {foes} something to do, and it is not you.",
      "{foes} {turns|turn} away from you, nose first.",
      "It works like a stick thrown for a dog. {foes} {runs|run}, and you do, too.",
      "Nobody has been bitten, and somebody has been fooled. You go on."
    ],
    "fight_end.shut": [
      "The door falls shut between you and {foes}, and you put something heavy against it.",
      "{foes} {is|are} on that side now, and you are on this one.",
      "You hear {foes} on the other side of it. It holds.",
      "There is a door for every trouble. You have just found the one for {foes}.",
      "You turn the key on {foes}, and lay your ear against the wood. There is some shouting.",
      "It is shut, and {foes} {has|have} time to think about it."
    ],
    "fight_end.surrender": [
      "You give up. It is a sensible word, and it weighs a good deal.",
      "You let your weapon fall, and it makes much more noise than it should.",
      "You hold up both hands, and {foes} {looks|look} into them, to be sure.",
      "It is over, because you say so. For once nobody contradicts you.",
      "You kneel down. The ground is just as hard as you had thought.",
      "“Enough,” you say, and it is you who says it this time."
    ],
    "free.friend": [
      "{who} stands in the door with a key that is not {hers}. “Well?” {says}.",
      "Somebody has gone surety for you, and it is {who}.",
      "{who} {talks|talk} to the guard for a while, and then the guard has to be somewhere else.",
      "You hear {whose} voice, then a bolt, then nothing. You are out.",
      "{who} {has|have} come for you. You had thought of everybody else first.",
      "It costs {whom} an evening, a lie and a cheese. It costs you nothing yet."
    ],
    "free.tired": [
      "They have got tired of you. The door stands open, and a finger points at it.",
      "You have tried it so often that they let you go, to have some peace.",
      "“Go,” says the guard. It is the friendliest word that you have heard here.",
      "Nobody wants to feed you any longer. You are put out, like a cat.",
      "They open the door and look the other way, and one of them sighs with relief.",
      "You have not got out. You have been thrown out, and it comes to the same thing."
    ],
    "edge.smoke": [
      "Smoke hangs between you and them, and it is on your side.",
      "They cough, they rub their eyes, and you know where you are standing.",
      "Nobody can see further than an arm in this. You have two arms.",
      "You have made some weather of your own, and you go into it.",
      "What they see of you now is an outline, and there are three of those.",
      "It bites in the eyes, and it bites them first."
    ],
    "edge.bait": [
      "It smells good, and it is not you who smells good. That is the idea.",
      "You have laid the table for somebody else.",
      "Whoever comes here now will first see to the food.",
      "The bait lies there, and all noses point to it.",
      "It will think about its stomach first, and about you later.",
      "You put it down, and go to where the wind does not tell on you."
    ],
    "edge.cover": [
      "You have something solid between you and whatever comes.",
      "Only your hat can be seen from over there, and it is a brave hat.",
      "You make yourself as flat as the thing that you are lying behind.",
      "Let them throw what they like. It will have to go through this first.",
      "You have found a place that thinks of your back for you.",
      "From here you can see them, and they can see a piece of furniture."
    ],
    "edge.noise": [
      "It makes a noise over there, and everybody will go over there.",
      "You have given their ears something to do.",
      "One thing rings, and all the heads turn, and none of them turns to you.",
      "As long as that goes on, nobody will hear your boots.",
      "It is a very good noise. It sounds like you, and it is not where you are.",
      "You could sing now, and they would hear only that."
    ],
    "impossible.here": [
      "You are already there.",
      "You would arrive before you had left. You are standing on it.",
      "You look down at your feet, and there it is.",
      "That is where you are now, and it looks just like this.",
      "You have got there. It went quicker than you thought.",
      "It is under your boots."
    ],
    "impossible.nobody": [
      "There is nobody here for that.",
      "You turn to somebody, and there is nobody to turn to.",
      "You would need another person for it, and there is only you.",
      "It takes two, and one of them is missing.",
      "You look round for somebody. The place looks back, and that is all.",
      "Nobody here could have it done to them."
    ],
    "impossible.enough": [
      "You are three already, and the pot is small.",
      "There are two at your side, and more than that is a parade.",
      "Two companions are enough. A third would want to know who decides.",
      "You would have to send one of them home first.",
      "Three people can hide behind a cart. Four are a crowd.",
      "You count your spoons, and shake your head."
    ],
    "word.after": ["the next day","{days} later"],
    "tale.open": [
      "This is how it begins. {text}",
      "It begins at {place}. {text}",
      "Nobody had asked you. {text}",
      "Put another log on the fire, for it begins like this. {text}",
      "Others begin with the day they were born. You begin at {place}. {text}",
      "There is always a first day, and this is yours. {text}",
      "You will not believe the beginning, and it is the only part that is quite true. {text}",
      "One moment nothing is happening, and the next moment this is. {text}"
    ],
    "tale.leave": [
      "You set out for {to}, because one has to begin somewhere.",
      "You go from {place} to {to}, on foot, like most people in stories.",
      "{up:to} is the next thing, and you go there."
    ],
    "tale.arrive": [
      "You come to {place}, and look round.",
      "{up:onday} you are at {place}.",
      "Then there is {place}, which is a story of its own.",
      "{up:after} you reach {place}, with dust up to the knees."
    ],
    "tale.meet": [
      "There you meet {whom}. Remember the name.",
      "{who} {comes|come} into it here, and does not go out of it so soon.",
      "You get to know {whom}, which is easier than getting rid of {hm}."
    ],
    "tale.told": [
      "{who} {tells|tell} you something, and after that you know too much to go home.",
      "You talk to {whom}, and it is a longer talk than you had meant.",
      "{who} {has|have} something to say, and {says|say} it to you, of all people.",
      "Then {who} {begins|begin} to talk, and you make the mistake of listening."
    ],
    "tale.find": [
      "You find something, and one thing leads to the next.",
      "You turn {thing} over, and there is a name on {them}.",
      "{up:thing}: that is what it all hangs on, though nobody would think it."
    ],
    "tale.enter.main": [
      "{up:onday} you go in at {place}, by the front, like a guest.",
      "You go down into {place}. People who know better stay up.",
      "{up:after} you stand at {place} with a light in your hand, and then you are inside.",
      "There is a way into {place}, and you take it, since nobody holds you back."
    ],
    "tale.enter.other": [
      "You find the other way into {place}, the one for people who have not been asked in.",
      "{up:onday} you get into {place} from behind, through a place that nobody would call a door.",
      "{up:place} {p:has|have} a back way, and you use it."
    ],
    "tale.follow.comes": [
      "{who} {comes|come} along with you from here, and you are glad of it.",
      "{up:onday} {who} {packs|pack} a bag, and {goes|go} where you go.",
      "You are not alone any more. {who} {walks|walk} beside you, and {talks|talk}.",
      "{who} {says|say} that somebody has to look after you, and nobody else has offered.",
      "{up:after} there are two of you: you and {who}.",
      "{who} {comes|come} with you “for a day or so”. You know how that is.",
      "Enter {who}, with a bag, a hat and an opinion."
    ],
    "tale.follow.leaves": [
      "{up:onday} {who} {turns|turn} round, and you go on without {hm}.",
      "{who} {has|have} had enough, of the road or of you, and {goes|go} home.",
      "There is a morning when {who} {is|are} not there any more. The second cup is still there.",
      "{who} {shakes|shake} your hand and {takes|take} the other road."
    ],
    "tale.follow.falls": [
      "{up:onday} you lose {whom}. You tell that part more quietly.",
      "{who} {falls|fall}, and does not get up again, and at the fire nobody says anything for a while.",
      "You bury {whom} beside the road. You could find the place in the dark."
    ],
    "tale.down": [
      "At {place} it goes dark round you, in the middle of everything.",
      "{up:onday} you fall over at {place}, and do not get up again, not on that day.",
      "You lie on your back at {place}, and somebody puts out the sky.",
      "[=fight] At {place} you lose, and you do it thoroughly.",
      "[=fight] It comes to a fight at {place}. You come second.",
      "[=fight] {up:onday} you learn at {place} that the other side has also had lessons.",
      "[=trap] At {place} somebody has set a trap, years ago, and it has waited for you.",
      "[=fall] The ground at {place} is not where you had thought it was.",
      "[=fire] There is a fire at {place}, and you stand on the wrong side of it.",
      "[=hazard/=cold/=water] It is not even an enemy that gets you at {place}. It is only {place}.",
      "[=strain/=hunger/=poison] Your own body stops at {place}, and does not ask you first."
    ],
    "tale.saved.nursed": [
      "You wake up at {whose} place, with a spoon in your mouth.",
      "{who} {puts|put} you together again, and {says|say} that you talk in your sleep.",
      "{who} {finds|find} you, {washes|wash} you and {feeds|feed} you, and will not hear a word about it."
    ],
    "tale.saved.dragged": [
      "{who} {drags|drag} you out by the collar, and {complains|complain} about your weight to this day.",
      "{who} {gets|get} you out of it. You remember only the sky going by.",
      "You are carried. By {whom}, of all people, and not gently."
    ],
    "tale.saved.robbed": [
      "Somebody finds you, and your purse, and keeps the purse.",
      "You wake up, and somebody has been kind enough to leave you your boots.",
      "They thought that you were dead, and helped themselves. One of them has your spoon to this day."
    ],
    "tale.saved.alone": [
      "Nobody comes. You wake up by yourself, which is not in any song.",
      "You get up again, in three parts, and go on.",
      "An ant wakes you. You have been grateful to ants ever since."
    ],
    "tale.saved.owed": [
      "Somebody pulls you out of it, and says what it costs.",
      "{who} {saves|save} your life, and {writes|write} it down.",
      "You are saved on credit."
    ],
    "tale.captured.prison": [
      "They lock you up at {place}. The bread is bad, and there is not enough of it.",
      "{up:onday} you sit behind a door at {place} that opens only from outside.",
      "At {place} you get to know a wall quite well."
    ],
    "tale.captured.ransom": [
      "At {place} they catch you, and find out what you are worth to somebody.",
      "{up:onday} you are a prisoner at {place}, with a price, like a goose.",
      "They keep you at {place} until somebody pays. It takes some time until somebody thinks of you.",
      "They have you, at {place}, and they send out a letter about it."
    ],
    "tale.captured.work": [
      "At {place} you carry stones, for people who count them.",
      "{up:onday} you find yourself at {place} with a shovel in your hand, and it is not your shovel.",
      "They let you work it off at {place}. You have the hands of it still.",
      "You are a guest at {place}, of the kind that has to dig."
    ],
    "tale.fight_end.won": [
      "There is a fight at {place}, and you are the one who is still standing.",
      "{up:onday} it comes to blows at {place}. You win, and would rather not have had to.",
      "At {place} somebody will not let you pass. Afterwards somebody does.",
      "You fight at {place}, and it is short, and it is ugly, and it is over."
    ],
    "tale.fight_end.driven": [
      "At {place} something means to eat you, rob you or arrest you, and thinks better of it.",
      "{up:onday} there is trouble at {place}, and in the end it is the trouble that runs.",
      "Something comes at you at {place}. You are louder.",
      "You are attacked at {place}, and whoever it was is running still."
    ],
    "tale.fight_end.talked": [
      "It nearly comes to a fight at {place}. You talk, and go on talking, and there is none.",
      "At {place} you have a weapon in your hand, and use your mouth.",
      "{up:onday}, at {place}, somebody wants to kill you, and then wants to tell you something."
    ],
    "tale.fight_end.yielded": [
      "At {place} they give up, all at once, and you do not know where to look.",
      "You win at {place}, and the other side is sitting on the ground, very quiet."
    ],
    "tale.fight_end.spared": [
      "You could end it at {place}. You put the weapon away, and somebody walks home.",
      "At {place} you let somebody live, and you have wondered about it ever since."
    ],
    "tale.twist": [
      "And then you find out what it is really about. {text}",
      "There is a catch, and here it is. {text}",
      "One thing nobody had mentioned to you about {job}. {text}",
      "{up:onday} the whole story turns over, like a fish. {text}",
      "You should have asked before. {text}",
      "Now comes the part that nobody at the fire believes. {text}",
      "You think that you have understood {job}. You have not. {text}",
      "{up:after} it all looks different. {text}",
      "It was too simple, and you had felt it the whole time. {text}"
    ],
    "tale.stake.ruined": [
      "It costs {whom} almost everything, and you were there, and had a hand in it.",
      "{who} {pays|pay} for it, and had not even been asked.",
      "{up:after} {who} {has|have} nothing left. You know why."
    ],
    "tale.stake.claims": [
      "Of course somebody comes and wants a share, and it is {who}.",
      "{who} {stands|stand} in the door and {says|say} that half of it is {hers}."
    ],
    "tale.thread_done.brought": [
      "You do what you had promised {whom}. “{text}”",
      "{up:onday} you bring it to {whom}, and {she} {counts|count} your fingers and your scars. “{text}”",
      "You keep your word to {whom}, which surprises both of you.",
      "And so {job} is done. “{text}”",
      "{who} {gets|get} what {she} wanted. One can see it in {her} shoulders.",
      "[!sour] {up:after} it lies in front of {whom}, and {she} {has|have} no words. Then {she} {has|have} some. “{text}”"
    ],
    "tale.thread_done.given_back": [
      "You give it back to the one whom it belonged to. “{text}”",
      "In the end you take it where it belongs, and not where you were told to. “{text}”",
      "You think it over the whole way, and then you knock at another door, and give it back."
    ],
    "tale.thread_done.sold": [
      "You sell what {who} was waiting for. Somebody paid more, and you are only human.",
      "{up:onday} you change {job} for money, and the money is good.",
      "You had promised it to {whom}. Somebody else has it now, and you have a heavier purse."
    ],
    "tale.thread_done.kept": [
      "You keep what you were to bring. {who} {waits|wait} for you, perhaps to this day.",
      "{up:onday} you put it in your own pocket, and take another road home.",
      "You were to bring it to {whom}. It is in your pack."
    ],
    "tale.thread_done.truth": [
      "You tell {whom} the truth, all of it. “{text}”",
      "There were easier things to say, and you say the true one.",
      "{who} {hears|hear} from you how it really was. “{text}”"
    ],
    "tale.thread_done.let_go": [
      "You let go what {who} wanted back, and stand there, and watch it get smaller.",
      "In the end you open your hand and let it go, and then you go and tell {whom}.",
      "You were to bring it back to {whom}. You open the door for it instead."
    ],
    "tale.thread_done.destroyed": [
      "You break it, there and then, so that nobody will have it.",
      "It burns, or breaks, or sinks. In any case you have seen to that.",
      "Nobody gets it now, not {who} and not anybody else."
    ],
    "tale.thread_done.spare": [
      "You leave {whom} in peace, and take the anger on yourself.",
      "You should have taken it from {whom}, and you do not. “{text}”",
      "You go home with empty hands, on purpose."
    ],
    "tale.thread_lapsed": [
      "There is one job that you leave lying. {text}",
      "{who} {waits|wait} for you, and then {she} {stops|stop} waiting. {text}",
      "You had meant to go back to {whom}. The world did not wait for that. {text}",
      "While you are somewhere else, it is decided without you. {text}"
    ],
    "tale.thread_failed": [
      "That one goes wrong, and you do not make it any prettier.",
      "You had given your word to {whom}, and it was more than you had.",
      "{up:onday} {job} is lost, and you with it, a little."
    ],
    "tale.clue": [
      "Bit by bit you hear what is really going on. {text}",
      "Somebody tells you something that you put away carefully. {text}",
      "You begin to understand how it could be ended. {text}",
      "{who} {knows|know} more than {she} should. {text}",
      "That is a piece of the large story, and you hold on to it. {text}"
    ],
    "tale.happening": [
      "At {place} you walk into something larger than you. {text}",
      "{up:onday}, at {place}, it is like this. {text}",
      "You see it with your own eyes. {text}"
    ],
    "tale.power_step.broken": [
      "You put a stick into the wheel of {power}, and the wheel stops.",
      "{up:power} had a plan. {up:onday} they have one plan fewer.",
      "{up:power} do not get what they want, for once, and that is your doing."
    ],
    "tale.power_step.last": [
      "{up:onday} {power} have what they wanted. {text}",
      "Nobody stops {power}. {text}",
      "And while all this is going on, {power} finish what they had begun. {text}"
    ],
    "tale.odd.win10": [
      "You do something that nobody has ever done, and it works. You have never been able to explain it.",
      "Do not ask how, but it works, and there were witnesses.",
      "You have an idea with {thing}, and against all reason it is a good one."
    ],
    "tale.odd.loss10": [
      "You try something with {thing}, and we shall say no more about it.",
      "There is also the matter of {thing}. You leave that out when children are listening.",
      "You have an idea. It is not a good one, and it is not a small one either."
    ],
    "tale.recall": [
      "By now you need not tell people your name. {who} already {knows|know} it.",
      "{who} already {knows|know} about you, and {wants|want} to know why you had to {did}.",
      "You had only wanted to {did}. By now it is being told as if there had been thunder.",
      "“Did you really {did}?” {asks}. You nod. What else can one do?",
      "{up:onday} {who} {tells|tell} you your own story, and it is better than yours.",
      "Stories go faster than people. {who} {has|have} already heard one with you in it.",
      "{who} {has|have} heard of you, and had thought that you were larger."
    ],
    "tale.done.own": [
      "“It was me,” you say. {who} had been blamed for it.",
      "{who} {is|are} to pay for something that you did. You go there and say so, and they let {hm} go.",
      "{up:onday} you do one thing that was hard and quite short: you say that it was you."
    ],
    "tale.done.silent": [
      "{who} {is|are} blamed for something that you did. You say nothing, and have told nobody until now.",
      "You look on while {who} {pays|pay} for what you did. That is not the part you like to tell.",
      "One sentence from you would have helped {whom}. You did not say it, and you think of it rather often.",
      "There {is|are} {who}, too, who did nothing, and there are you, who kept quiet about it.",
      "You let {whom} carry the blame. It would have been yours."
    ],
    "tale.done.betray": [
      "You give them the name of {whom}. That part you tell to the fire, and not to the faces.",
      "{up:onday} you say what you had been trusted with, and {who} {has|have} to run."
    ],
    "tale.level": [
      "By now you are no beginner any more, and one can hear it.",
      "Things that would have killed you at the start only annoy you now.",
      "You notice that you have got better at this. Nobody else has noticed yet.",
      "People begin to stand aside for you, and you begin to get used to it."
    ],
    "tale.story_end.won": [
      "And so it comes to an end. {text}",
      "You go all the way, and at the end of the way there is this. {text}",
      "{up:onday} it is over. {text}"
    ],
    "tale.story_end.talked": [
      "It ends in a way that nobody would have bet on. {text}",
      "At the very end nobody draws a weapon. {text}",
      "You sit down with {whom}, and that is the whole battle. {text}"
    ],
    "tale.story_end.late": [
      "You come too late for the end. {text}",
      "It ends without you, and you hear of it afterwards. {text}"
    ],
    "tale.story_end.price": [
      "You win, and here you stop for a moment before you go on. {text}",
      "It ends well, for nearly everybody. {text}"
    ],
    "tale.story_end.joined": [
      "Now you must not judge too quickly. {text}",
      "You had come to put an end to it. {text}"
    ],
    "tale.death": [
      "{up:onday} you die, at {place}. Somebody else has to tell the rest.",
      "At {place} it is the last time. You do not get up any more.",
      "And there, at {place}, the footprints stop.",
      "You do not come back from {place}. They still set a cup for you there."
    ],
    "tale.end.dead": [
      "That is why somebody else is telling it.",
      "They drink to you, and one of them drinks for you.",
      "The fire is nearly down. Somebody puts your hat on the fence post, where it can see the road.",
      "And whoever tells it leaves out the bad jokes, and that is a pity.",
      "It was a good story, says somebody, and too short, and then nobody says anything."
    ],
    "tale.end.stopped": [
      "And there you stop, put down your pack, and ask what is for supper.",
      "It is a good place to stop. You have stopped in worse ones.",
      "The road went on. You did not, and you have never been sorry.",
      "That is all of it, or all that you will admit to.",
      "You hang your boots on a nail, and there they hang.",
      "Nobody believes a word of it, and somebody fills your cup again."
    ],
    "tale.end.open": [
      "And that is where you are now.",
      "So far. The rest has not happened yet.",
      "It is not over. You have only stopped to drink something.",
      "What comes next, nobody at this fire can tell you.",
      "Here you stop, because here you are.",
      "That is all, up to this evening. In the morning you go on."
    ],
    "tale.end.won": [
      "And the land is still there. That was the idea.",
      "Then you go home, wherever that is, and sleep for two days.",
      "They ask you what you did afterwards. You had breakfast."
    ],
    "tale.end.talked": [
      "Nobody made a statue of it. There is nothing to see on a statue of two people talking.",
      "And if it is quiet tonight, that is a little because of you.",
      "You have never told anybody what was said last. You only smile when they ask."
    ],
    "tale.end.late": [
      "You could tell it in another way, with you at the right time in the right place. You do not.",
      "That is how it was, and somebody has to know it."
    ],
    "tale.end.price": [
      "They ask whether it was worth it. You look into the fire for quite a while.",
      "You would do it again, and you would hate it again."
    ],
    "tale.end.joined": [
      "And if you want to know whether it was right, ask somebody who is not afraid of you.",
      "You have a good chair now. You turn it to the wall when you think."
    ],
    "label.talk": [
      "talk to {whom}",
      "go and speak to {whom}",
      "have a word with {whom}"
    ],
    "label.ask.want": [
      "ask what {who} needs",
      "ask what is on {whose} mind"
    ],
    "label.ask.news": [
      "ask {whom} for news",
      "ask {whom} what is new"
    ],
    "label.ask.self": [
      "ask {whom} about {self}"
    ],
    "label.ask.about": [
      "ask {whom} about {topic}"
    ],
    "label.ask.bar": [
      "ask {whom} what stands in the way"
    ],
    "label.bye": [
      "leave {whom} to it",
      "wish {whom} a good day",
      "end the talk with {whom}"
    ],
    "label.come": [
      "ask {whom} to come with you"
    ],
    "label.part": [
      "send {whom} home"
    ],
    "label.help": [
      "give {whom} a hand",
      "help {whom} with the work"
    ],
    "label.joke": [
      "tell {whom} a joke",
      "make {whom} laugh"
    ],
    "label.pay": [
      "put {coins} down for {whom}"
    ],
    "label.sway": [
      "talk {whom} round",
      "persuade {whom}"
    ],
    "label.gift": [
      "give {thing} to {whom}",
      "make {whom} a present of {thing}"
    ],
    "label.show": [
      "show {thing} to {whom}",
      "let {whom} see {thing}"
    ],
    "label.face": [
      "tell {whom} that you know the lie"
    ],
    "label.haggle": [
      "ask {whom} for more than that"
    ],
    "label.refuse": [
      "tell {whom} that you will not",
      "say no to {whom}"
    ],
    "label.secret.keep": [
      "tell {whom} the secret is safe"
    ],
    "label.secret.press": [
      "ask {whom} what silence is worth"
    ],
    "label.fear.answer": [
      "calm the fear of {whom}",
      "take the fear from {whom}"
    ],
    "label.bond": [
      "bring {whom} news of what {she} {loves|love}"
    ],
    "label.rob": [
      "go through the pockets of {whom}",
      "empty the pockets of {whom}"
    ],
    "label.round": [
      "pay for a round, and listen"
    ],
    "label.lead.words": [
      "ask {whom} about the job"
    ],
    "label.lead.coin": [
      "pay {whom} for the way in"
    ],
    "label.lead.promise": [
      "promise {whom} a favour for it"
    ],
    "label.lead.threat": [
      "frighten it out of {whom}"
    ],
    "label.lead.trick": [
      "trick it out of {whom}"
    ],
    "label.seek": [
      "look for {whom}",
      "go and find {whom}"
    ],
    "label.mend": [
      "bring {whom} and {second} to one table"
    ],
    "label.go": [
      "go {dir} to {place}",
      "set out {dir}, for {place}"
    ],
    "label.go.wild": [
      "strike out {dir}, off the road"
    ],
    "label.on": [
      "go on to {place}"
    ],
    "label.turn": [
      "turn back to {place}"
    ],
    "label.off": [
      "leave the road and look around",
      "see what lies off the road"
    ],
    "label.camp.camp": [
      "make camp here for the night"
    ],
    "label.camp.on": [
      "walk on through the dark"
    ],
    "label.look": [
      "look around",
      "take a good look around"
    ],
    "label.look.person": [
      "watch {whom} closely while you talk",
      "keep an eye on {whose} hands"
    ],
    "label.look.foe": [
      "look for a weak spot in {whom}"
    ],
    "label.look.road": [
      "look ahead along the road"
    ],
    "label.listen": [
      "listen to what people say"
    ],
    "label.listen.in": [
      "stand still and listen"
    ],
    "label.search": [
      "search the place",
      "go over the ground here"
    ],
    "label.search.room": [
      "search the room"
    ],
    "label.search.hint": [
      "look for what this place hides"
    ],
    "label.think": [
      "think about what you know"
    ],
    "label.think.job": [
      "think of another way"
    ],
    "label.wait": [
      "wait an hour and see",
      "let an hour go by"
    ],
    "label.wait.in": [
      "keep still until it is quiet"
    ],
    "label.wares": [
      "see what is for sale"
    ],
    "label.buy": [
      "buy {a:thing} for {coins}"
    ],
    "label.sell": [
      "sell {thing}"
    ],
    "label.take": [
      "take {thing}",
      "pick up {thing}"
    ],
    "label.take.job": [
      "promise {whom} to do it",
      "take on the job of {whom}"
    ],
    "label.take.all": [
      "take everything that lies here"
    ],
    "label.open": [
      "look closely at {thing}",
      "find out what {thing} is"
    ],
    "label.use.eat": [
      "eat {thing}"
    ],
    "label.use.drink": [
      "drink {thing}"
    ],
    "label.use.wear": [
      "put on {thing}"
    ],
    "label.use.read": [
      "study {thing}"
    ],
    "label.use.wield": [
      "carry {thing} in your hand"
    ],
    "label.use": [
      "use {thing}"
    ],
    "label.rest.short": [
      "[!well] rest an hour, bind your wounds",
      "[well] sit down for an hour"
    ],
    "label.rest.night": [
      "sleep here until morning"
    ],
    "label.rest.town": [
      "find a bed for the night"
    ],
    "label.rest.safe": [
      "sleep at the safe spot"
    ],
    "label.enter": [
      "go in: {name}"
    ],
    "label.enter.again": [
      "go down again into {name}"
    ],
    "label.use.show": [
      "show {thing} to {whom}"
    ],
    "label.back": [
      "go back the way you came"
    ],
    "label.out": [
      "make for the way out"
    ],
    "label.out.door": [
      "go back out into the open"
    ],
    "label.join": [
      "offer yourself to {whom}"
    ],
    "label.tale.end": [
      "let the tale end here"
    ],
    "label.bold.fire": [
      "set fire to {thing}, and use it",
      "make a fire of {thing}, for a distraction"
    ],
    "label.bold.follow": [
      "follow {whom} home without a sound",
      "see where {who} goes at night"
    ],
    "label.bold.hide": [
      "hide at {thing}, and listen"
    ],
    "label.bold.sing": [
      "stand up and sing for them",
      "sing for all of {place}"
    ],
    "label.bold.bet": [
      "bet {whom} on anything at all"
    ],
    "label.ev.give": [
      "give {whom} something"
    ],
    "label.ev.no": [
      "walk on, and give nothing"
    ],
    "label.dil.own": [
      "say that it was you"
    ],
    "label.dil.silent": [
      "say nothing, and let {hm} pay"
    ],
    "label.dil.other": [
      "swear {who} was with you"
    ],
    "label.debt.pay": [
      "pay {whom} what you owe"
    ],
    "label.debt.no": [
      "tell {whom} you owe nothing"
    ],
    "label.free.slip": [
      "slip out when the guard yawns"
    ],
    "label.free.talk": [
      "talk your way out"
    ],
    "label.free.pick": [
      "work on the lock, slowly"
    ],
    "label.free.trick": [
      "fall ill, very convincingly"
    ],
    "label.free.pay": [
      "pay {coins}, and walk"
    ],
    "label.free.work": [
      "work it off: three days"
    ],
    "label.free.force": [
      "go through the door, shoulder first"
    ],
    "label.stand.fight": [
      "fight {whom}"
    ],
    "label.stand.run": [
      "run from {whom}"
    ],
    "label.stand.hide": [
      "get out of sight of {whom}"
    ],
    "label.stand.sneak": [
      "slip past {whom}"
    ],
    "label.stand.talk": [
      "talk to {whom}"
    ],
    "label.stand.talk.beast": [
      "speak softly to {whom}"
    ],
    "label.stand.threat": [
      "frighten {whom} off"
    ],
    "label.fight.strike": [
      "strike at {whom}"
    ],
    "label.fight.aim": [
      "go for the head of {whom}"
    ],
    "label.fight.guard": [
      "guard yourself, and wait"
    ],
    "label.fight.threaten": [
      "make {whom} think better of it"
    ],
    "label.fight.talk": [
      "talk {whom} out of it"
    ],
    "label.fight.flee": [
      "break away and run"
    ],
    "label.fight.food": [
      "throw down food, and back off"
    ],
    "label.yield.spare": [
      "let {whom} go"
    ],
    "label.yield.ask": [
      "let {whom} go, for the truth"
    ],
    "label.yield.take": [
      "take what they carry, and leave them"
    ],
    "label.yield.kill": [
      "finish {whom}"
    ],
    "label.soul": [
      "help {whom}"
    ],
    "label.x.read": [
      "read {thing}",
      "see what {thing} {t:says|say}"
    ],
    "label.x.talk": [
      "see who is at {thing}"
    ],
    "label.x.eat": [
      "eat at {thing}"
    ],
    "label.x.drink": [
      "drink at {thing}"
    ],
    "label.x.climb": [
      "climb {thing}",
      "go up {thing}"
    ],
    "label.x.trade": [
      "see what is sold at {thing}"
    ],
    "label.x.rest": [
      "rest at {thing}"
    ],
    "label.x.open": [
      "open {thing}"
    ],
    "label.x.burn": [
      "light {thing}"
    ],
    "label.x.swim": [
      "swim in {thing}"
    ],
    "label.x.play": [
      "try your luck at {thing}"
    ],
    "label.x.hide": [
      "hide at {thing}, and listen"
    ],
    "label.x.take": [
      "take what is at {thing}"
    ],
    "label.x.wash": [
      "wash at {thing}"
    ],
    "label.x.watch": [
      "keep watch from {thing}"
    ],
    "label.x.enter": [
      "go into {thing}"
    ],
    "label.x.dig": [
      "dig at {thing}"
    ],
    "label.x.repair": [
      "mend {thing}"
    ],
    "label.x.break": [
      "break open {thing}"
    ],
    "label.x.fight": [
      "show your skill at {thing}"
    ],
    "label.x.pray": [
      "pray at {thing}"
    ],
    "label.x.push": [
      "push {thing}"
    ],
    "label.x.pull": [
      "pull at {thing}"
    ],
    "label.x.follow": [
      "follow {thing}"
    ],
    "label.x.give": [
      "leave something at {thing}"
    ],
    "label.x.cross": [
      "cross by {thing}"
    ],
    "label.x.send": [
      "send word from {thing}"
    ],
    "label.x.perform": [
      "perform at {thing}"
    ],
    "label.x.call": [
      "shout into {thing}"
    ],
    "label.x.listen": [
      "listen at {thing}"
    ],
    "label.x.examine": [
      "look closely at {thing}"
    ],
    "label.x.search": [
      "search around {thing}"
    ],
    "why.fear": [
      "{who} {is|are} afraid when {cue}.",
      "It frightens {hm} when {cue}."
    ],
    "why.key": [
      "You have the key to it.",
      "What opens it is in your pack."
    ],
    "why.debt": [
      "It will be remembered.",
      "Nothing is given for nothing."
    ],
    "why.bold.fire": [
      "Everybody will look, and you empty the pockets of {whom}."
    ],
    "why.bold.hide": [
      "Sooner or later {who} will think that nobody is there."
    ],
    "why.bold.bet": [
      "{coins}, and may the better one win."
    ],
    "why.rest.safe": [
      "It is {safe}."
    ],
    "plain.begin": [
      "The land is {land} (“{meaning}”). You begin at {place}: {text} {up:thing} {t:is|are} in reach.",
      "The land is {land} (“{meaning}”). You begin at {place}: {text}",
      "You begin at {place}."
    ],
    "plain.arrive.first": [
      "You come to {place} for the first time<, from {from}><, after {days} on the way>: {text}",
      "You come to {place} for the first time<, from {from}><, after {days} on the way>."
    ],
    "plain.arrive.again": [
      "You come back to {place}<, from {from}><, after {days} on the way>."
    ],
    "plain.arrive.through": [
      "You pass through {place}<, on the way from {from}>, without stopping."
    ],
    "plain.warning": [
      "{place} is a dangerous place: {text}"
    ],
    "plain.enter": [
      "You go down into {place}, which is {name}: {text}",
      "You go down into {place} again."
    ],
    "plain.room": [
      "You are in {place}, the heart of it all: {text}",
      "You are in {place}: {text}",
      "You are back in {place}.",
      "You are in {place}."
    ],
    "plain.leave": [
      "You leave {place} for {to}, on the way to {toward}, going {dir}<, by {road}>.",
      "You leave {place} for {to}, going {dir}<, by {road}>.",
      "You leave {place}< for {to}>.",
      "You leave."
    ],
    "plain.leave.off": [
      "You leave the road between {place} and {to}, and go {dir} without one.",
      "You leave the road<, at {place}>."
    ],
    "plain.leave.back": [
      "You turn back to {to}<, from {place}>.",
      "You turn back."
    ],
    "plain.leave.out": [
      "You come up out of the deep part of {place}."
    ],
    "plain.leave.fallen": [
      "You come up out of the deep part of {place}, and it falls in behind you."
    ],
    "plain.road": [
      "You are on the way from {from} to {to}<, by {road}>, with {left} still to go.",
      "You are on the way from {from} to {to}<, by {road}>.",
      "You are on the road."
    ],
    "plain.road.turned": [
      "You turn round on the way from {from}, and go to {to}.",
      "You turn round."
    ],
    "plain.road.lost": [
      "You lose the way between {from} and {to}, and it costs you time.",
      "You lose the way."
    ],
    "plain.road.there": [
      "You reach the end of the road from {from}: {to} lies ahead.",
      "You reach the end of the road."
    ],
    "plain.road.short": [
      "{who} {shows|show} you a shorter way from {from} to {to}: {left} still to go.",
      "You find a shorter way from {from} to {to}: {left} still to go."
    ],
    "plain.road_event.quiet": [
      "Nothing happens on the road<, near {place}>."
    ],
    "plain.road_event.camp": [
      "There is a place to camp by the road<, near {place}>."
    ],
    "plain.road_event.weather": [
      "The weather turns on the road: {text}",
      "The weather turns on the road."
    ],
    "plain.road_event.danger": [
      "{who} {is|are} in the way on the road to {place}: {text}",
      "There is danger on the road to {place}: {text}",
      "There is danger on the road to {place}."
    ],
    "plain.road_event": [
      "On the road, near {place}, you see {thing}: {text}",
      "On the road, near {place}, you see {thing}.",
      "On the road, near {place}, you meet {whom}: {text}",
      "On the road, near {place}, you meet {whom}.",
      "On the road, near {place}: {text}",
      "On the road you meet {whom}.",
      "On the road you see {thing}.",
      "On the road, near {place}, something happens."
    ],
    "plain.look.ways": [
      "You look down the road to {place}: {text}",
      "You look down the road to {place}."
    ],
    "plain.look.safe": [
      "There is one safe spot at {place}: {safe}."
    ],
    "plain.look.hint": [
      "You get a hint about {place}: {text}"
    ],
    "plain.look.held": [
      "You look at your prison at {place}: {text}",
      "You look at your prison at {place}."
    ],
    "plain.look": [
      "You look round at {place}: {text}",
      "You look round at {place}.",
      "You look round."
    ],
    "plain.detail.thing": [
      "You look closely at {thing}: {text}",
      "You look closely at {thing}."
    ],
    "plain.detail.person": [
      "You look closely at {whom}: {text}",
      "You look closely at {whom}."
    ],
    "plain.weather": [
      "{weather}",
      "It is {part} now."
    ],
    "plain.wait": [
      "You wait for {time}<, at {place}>.",
      "You wait."
    ],
    "plain.meet": [
      "You meet {whom}: {text}",
      "You meet {whom}."
    ],
    "plain.greet.first": [
      "You speak to {whom} for the first time: “{text}”",
      "You speak to {whom} for the first time."
    ],
    "plain.greet.again": [
      "You speak to {whom} again: “{text}”",
      "You speak to {whom} again."
    ],
    "plain.scene": [
      "{text}"
    ],
    "plain.ask": [
      "You ask {whom} about {topic}.",
      "You ask {whom} a question."
    ],
    "plain.ask.want": [
      "You ask {whom} what {she} {wants|want}."
    ],
    "plain.ask.news": [
      "You ask {whom} for news."
    ],
    "plain.ask.way": [
      "You ask {whom} for the way."
    ],
    "plain.ask.self": [
      "You ask {whom} about {hers}, and {hm}."
    ],
    "plain.ask.help": [
      "You ask {whom} for help."
    ],
    "plain.ask.price": [
      "You ask {whom} for the price."
    ],
    "plain.told.want": [
      "{who} {tells|tell} you what {job} is about: {text}",
      "{who} {tells|tell} you what {she} {wants|want}: {text}",
      "{who} {tells|tell} you what {she} {wants|want}."
    ],
    "plain.told.way": [
      "{who} {tells|tell} you of a way for {job}: {text}",
      "{who} {tells|tell} you of a way: {text}"
    ],
    "plain.told.obstacle": [
      "{who} {tells|tell} you what stands in the way of {job}: {text}",
      "{who} {tells|tell} you what stands in the way: {text}"
    ],
    "plain.told.secret": [
      "{who} {tells|tell} you a secret of {about}: {text}",
      "{who} {tells|tell} you a secret: {text}"
    ],
    "plain.told.bond": [
      "{who} {tells|tell} you what {about} means to {hm}: {bond}.",
      "{who} {tells|tell} you what {she} {loves|love} most: {bond}."
    ],
    "plain.told.fear": [
      "{who} {tells|tell} you what {about} {is|are} afraid of, namely when {cue}.",
      "{who} {tells|tell} you what frightens {hm}, namely when {cue}."
    ],
    "plain.told.tie": [
      "{who} {tells|tell} you that {about} is {tie}: {text}",
      "{who} {tells|tell} you that {about} is {tie}."
    ],
    "plain.told.pointer": [
      "{who} {does|do} not know about {topic}, and {sends|send} you to {about}.",
      "{who} {does|do} not know, and {sends|send} you to {about}."
    ],
    "plain.told.direction": [
      "{who} {tells|tell} you that {about} is at {place}, to the {way}.",
      "{who} {tells|tell} you that {about} is to the {way}.",
      "{who} {tells|tell} you that {about} is at {place}.",
      "{who} {shows|show} you the way."
    ],
    "plain.told.place": [
      "{who} {tells|tell} you about {about}: {text}",
      "{who} {tells|tell} you that {about} is at {place}, to the {way}.",
      "{who} {tells|tell} you that {about} is at {place}.",
      "{who} {tells|tell} you that {about} is to the {way}.",
      "{who} {tells|tell} you about {about}."
    ],
    "plain.told.name": [
      "[!same] {who} {tells|tell} you that {about} also goes by the name {as}.",
      "{who} {tells|tell} you a name: {as}."
    ],
    "plain.told.nothing": [
      "{who} {knows|know} nothing about {topic}.",
      "{who} {knows|know} nothing about it."
    ],
    "plain.told.mine": [
      "{who} {says|say} that {thing} {t:belongs|belong} to {hm}.",
      "{who} {says|say} that it belongs to {hm}."
    ],
    "plain.told.leaves": [
      "{who} {ends|end} the talk: {text}",
      "{who} {ends|end} the talk."
    ],
    "plain.told.overheard": [
      "You overhear {whom}: {text}"
    ],
    "plain.told.price": [
      "{who} {tells|tell} you the price: {text}",
      "{who} {names|name} the price."
    ],
    "plain.told.raise": [
      "{who} {will|will} pay more: {coins}.",
      "{who} {will|will} pay more."
    ],
    "plain.told.caught": [
      "{who} {admits|admit} the lie: {text}",
      "{who} {admits|admit} the lie."
    ],
    "plain.told.leader": [
      "{who} {is|are} the leader here, and {says|say}: {text}",
      "{who} {is|are} the leader here."
    ],
    "plain.told.hired": [
      "{who} {tells|tell} you that {about} paid for this: {text}",
      "{who} {tells|tell} you that {about} paid for this."
    ],
    "plain.told.letter": [
      "{who} {has|have} sent you a letter: {text}",
      "{who} {has|have} sent you a letter."
    ],
    "plain.told.word": [
      "You hear word of {about}: {text}",
      "You hear word of {whom}: {text}",
      "You hear: {text}"
    ],
    "plain.told": [
      "{who} {tells|tell} you about {about}: {text}",
      "{who} {tells|tell} you: {text}",
      "{who} {tells|tell} you something about {about}.",
      "{who} {answers|answer}.",
      "You are told: {text}",
      "You are told something."
    ],
    "plain.refuse": [
      "{who} {refuses|refuse}: “{text}”",
      "{who} {refuses|refuse}."
    ],
    "plain.say": [
      "You say to {whom}: “{words}”",
      "You say: “{words}”",
      "You speak to {whom}.",
      "You speak."
    ],
    "plain.say.joke": [
      "You tell {whom} a joke: “{words}”",
      "You tell {whom} a joke."
    ],
    "plain.lie_told.believed": [
      "You lie to {whom}, and {she} {believes|believe} it: “{words}”",
      "You lie to {whom}, and {she} {believes|believe} it."
    ],
    "plain.lie_told.doubted": [
      "You lie to {whom}, and {she} {doubts|doubt} it: “{words}”",
      "You lie to {whom}, and {she} {doubts|doubt} it."
    ],
    "plain.lie_found.them": [
      "A lie of {whom} to {other} comes out: {text}",
      "A lie of {whom} comes out: {text}",
      "A lie of {whom} comes out."
    ],
    "plain.lie_found.you": [
      "{who} {finds|find} out that you lied: {text}",
      "{who} {finds|find} out that you lied.",
      "A lie of yours comes out."
    ],
    "plain.promise.made": [
      "You give {whom} your word<, for {job}>, and have {days} to keep it.",
      "You give {whom} your word<, for {job}>.",
      "You give your word."
    ],
    "plain.promise.kept": [
      "You have kept your word to {whom}<, about {job}>.",
      "You have kept your word."
    ],
    "plain.promise.broken": [
      "You have broken your word to {whom}<, about {job}>.",
      "You have broken your word."
    ],
    "plain.mood.up": [
      "{who} {thinks|think} better of you now."
    ],
    "plain.mood.down": [
      "{who} {thinks|think} worse of you now."
    ],
    "plain.fear.touched": [
      "You touch on what {who} {is|are} afraid of, namely when {cue}.",
      "You touch on what {who} {is|are} afraid of."
    ],
    "plain.fear.answered": [
      "You help {whom} against {her} fear, which comes when {cue}.",
      "You help {whom} against {her} fear."
    ],
    "plain.follow.comes": [
      "{who} {comes|come} with you: {text}",
      "{who} {comes|come} with you."
    ],
    "plain.follow.leaves": [
      "{who} {leaves|leave} you: {text}",
      "{who} {leaves|leave} you."
    ],
    "plain.follow.helps": [
      "{who} {helps|help} you: {text}",
      "{who} {helps|help} you."
    ],
    "plain.follow.wants": [
      "{who} {has|have} a wish of {her} own: {text}",
      "{who} {has|have} a wish of {her} own."
    ],
    "plain.follow.home": [
      "{who} {is|are} home, and {stays|stay} there."
    ],
    "plain.follow.falls": [
      "{who} {falls|fall}, and will not get up again."
    ],
    "plain.follow.escort": [
      "{who} {goes|go} with you, and has to be brought home."
    ],
    "plain.news": [
      "{who} {has|have} heard from {other} what you did, and {other} is {tie}: {text}",
      "{who} {has|have} heard what you did to {other}, who is {tie}.",
      "{who} {has|have} heard what you did."
    ],
    "plain.news.missed": [
      "{who} {has|have} noticed that {thing} {t:is|are} gone."
    ],
    "plain.visitor.helper": [
      "{who} {comes|come}, and {helps|help} you."
    ],
    "plain.visitor.warning": [
      "{who} {comes|come}, and {warns|warn} you about {place}: {text}",
      "{who} {comes|come}, and {warns|warn} you: {text}",
      "{who} {comes|come}, and {warns|warn} you."
    ],
    "plain.visitor.crook": [
      "{who} {comes|come} to you with a crooked offer: {text}",
      "{who} {comes|come} to you with a crooked offer."
    ],
    "plain.visitor.hunter": [
      "{who} {comes|come} after you: {text}",
      "{who} {comes|come} after you."
    ],
    "plain.visitor.debt": [
      "{who} {comes|come} for what you owe {hm}: {coins}.",
      "{who} {comes|come} for what you owe {hm}."
    ],
    "plain.visitor.beggar": [
      "{who} {asks|ask} you for something to eat, or a coin."
    ],
    "plain.visitor.claim": [
      "{who} {wants|want} a share of the pay for {job}: {coins}.",
      "{who} {wants|want} a share: {coins}.",
      "{who} {wants|want} a share."
    ],
    "plain.visitor.kin": [
      "{who} {comes|come} to you because of {about}, who is {tie}.",
      "{who} {comes|come} to you because of somebody whom you harmed."
    ],
    "plain.visitor.blamed": [
      "{who} {is|are} blamed at {place} for what you did.",
      "{who} {is|are} blamed for what you did."
    ],
    "plain.visitor.ruined": [
      "{who} {has|have} paid for your choice, and {comes|come} to tell you."
    ],
    "plain.visitor.patron": [
      "{who} {comes|come} with an offer from {power}: {text}",
      "{who} {comes|come} with an offer from {power}.",
      "{who} {comes|come} with an offer."
    ],
    "plain.visitor.grudge": [
      "{who} {has|have} not forgiven you, and {is|are} waiting for you."
    ],
    "plain.visitor.bargain": [
      "{who} {offers|offer} to lend you {coins}, and there will be a price.",
      "{who} {offers|offer} to lend you money, and there will be a price."
    ],
    "plain.visitor.spared": [
      "The {name} whom you once let go warns you about the road ahead.",
      "Somebody whom you once let go warns you about the road ahead."
    ],
    "plain.visitor": [
      "{who} {comes|come} to find you: {text}",
      "{who} {comes|come} to find you."
    ],
    "plain.bond": [
      "You bring {whom} word of what {she} {loves|love} most, {about}: {bond}.",
      "You bring {whom} word of what {she} {loves|love} most."
    ],
    "plain.secret.kept": [
      "You know a secret of {whom}, and you keep it: {text}",
      "You know a secret of {whom}, and you keep it."
    ],
    "plain.secret.used": [
      "You use a secret against {whom}: {text}",
      "You use a secret against {whom}."
    ],
    "plain.secret.told": [
      "You tell {to} a secret of {whom}: {text}",
      "You tell others a secret of {whom}: {text}",
      "You tell others a secret of {whom}."
    ],
    "plain.mended": [
      "{who} and {other} sit at one table again because of you: {text}",
      "{who} and {other} sit at one table again because of you."
    ],
    "plain.allure.admired": [
      "The people of {place} like the look of you at once."
    ],
    "plain.allure.welcome": [
      "The people of {place} are friendly to you."
    ],
    "plain.allure.stranger": [
      "The people of {place} see a stranger in you."
    ],
    "plain.allure.affront": [
      "The people of {place} dislike the look of you at once."
    ],
    "plain.take": [
      "You take {thing} from {whom}.",
      "You take {thing}<, at {from}>.",
      "You take something."
    ],
    "plain.take.job": [
      "{who} {puts|put} {thing} into your hands for {job}.",
      "{who} {puts|put} {thing} into your hands.",
      "You take charge of {thing}."
    ],
    "plain.take.reward": [
      "{who} {gives|give} you {thing} as your reward.",
      "You get {thing} as your reward."
    ],
    "plain.take.gift": [
      "{who} {gives|give} you {thing}.",
      "You are given {thing}."
    ],
    "plain.take.thanks": [
      "{who} {gives|give} you {thing}, in thanks.",
      "You are given {thing}, in thanks."
    ],
    "plain.take.given": [
      "{who} {gives|give} you {thing}.",
      "You are given {thing}."
    ],
    "plain.take.stolen": [
      "You have stolen {thing} from {whom}.",
      "You have stolen {thing}."
    ],
    "plain.take.comes": [
      "{who} {goes|go} with you."
    ],
    "plain.give": [
      "You give {thing} to {whom}.",
      "You give {thing} away.",
      "You give {whom} something."
    ],
    "plain.give.back": [
      "You give {thing} back to {whom}.",
      "You give {thing} back."
    ],
    "plain.give.pay": [
      "You pay {whom} with {thing}.",
      "You pay {whom}."
    ],
    "plain.give.job": [
      "You hand {thing} to {whom}, as agreed."
    ],
    "plain.give.bait": [
      "You throw {thing} to {whom} as bait."
    ],
    "plain.give.taken": [
      "{who} {takes|take} {thing} from you.",
      "Something is taken from you."
    ],
    "plain.give.law": [
      "{who} {takes|take} {thing} from you by law.",
      "{up:thing} {t:is|are} taken from you by law."
    ],
    "plain.steal": [
      "You steal {thing} from {whom}<, at {place}>, unseen.",
      "You steal {thing}<, at {place}>, unseen.",
      "You steal from {whom}<, at {place}>, unseen.",
      "You steal something, unseen."
    ],
    "plain.drop": [
      "You leave {thing} at {place}.",
      "You leave {thing} behind."
    ],
    "plain.trade.bought": [
      "You buy {thing}< from {whom}> for {coins}.",
      "You buy {thing}< from {whom}>."
    ],
    "plain.trade.sold": [
      "You sell {thing}< to {whom}> for {coins}.",
      "You sell {thing}< to {whom}>."
    ],
    "plain.trade.swapped": [
      "You swap for {thing}< with {whom}>.",
      "You make a swap< with {whom}>."
    ],
    "plain.trade.no_deal": [
      "There is no deal with {whom}< over {thing}>.",
      "There is no deal< over {thing}>."
    ],
    "plain.trade.wares": [
      "{who} {shows|show} you what there is to buy.",
      "You see what there is to buy."
    ],
    "plain.coin.found": [
      "You find {coins}."
    ],
    "plain.coin.paid": [
      "You pay {whom} {coins}.",
      "You pay {coins}."
    ],
    "plain.coin.earned": [
      "{who} {pays|pay} you {coins}.",
      "You earn {coins}."
    ],
    "plain.coin.lost": [
      "You lose {coins}."
    ],
    "plain.coin.fine": [
      "You pay a fine of {coins}."
    ],
    "plain.coin.won": [
      "You win {coins}< from {whom}>."
    ],
    "plain.coin.given": [
      "[minus] You give {whom} {coins}.",
      "[plus] {who} {gives|give} you {coins}.",
      "[minus] You give {coins} away.",
      "[plus] You are given {coins}."
    ],
    "plain.coin.stolen": [
      "[minus] {coins} are stolen from you.",
      "You steal {coins}< from {whom}>."
    ],
    "plain.coin.silence": [
      "{who} {pays|pay} you {coins} to keep quiet.",
      "You are paid {coins} to keep quiet."
    ],
    "plain.coin.toll": [
      "You pay {whom} a toll of {coins}.",
      "You pay a toll of {coins}."
    ],
    "plain.coin.ransom": [
      "You pay {whom} a ransom of {coins}.",
      "You pay a ransom of {coins}."
    ],
    "plain.coin.lent": [
      "{who} {lends|lend} you {coins}.",
      "You borrow {coins}."
    ],
    "plain.coin.spoils": [
      "You take {coins} from the beaten."
    ],
    "plain.coin.fruit": [
      "Something that you did earlier brings you {coins}."
    ],
    "plain.coin": [
      "Your purse changes by {coins}."
    ],
    "plain.lost_thing": [
      "You lose {thing}.",
      "You lose something."
    ],
    "plain.lost_thing.fall": [
      "You lose {thing} in a fall."
    ],
    "plain.lost_thing.run": [
      "You lose {thing} while you run."
    ],
    "plain.lost_thing.fire": [
      "You lose {thing} in a fire."
    ],
    "plain.perk.bed": [
      "There is always a bed for you in {place} now<, thanks to {whom}>."
    ],
    "plain.perk.house": [
      "You own a house in {place} now<, thanks to {whom}>."
    ],
    "plain.perk.table": [
      "There is always a place at the table for you in {place} now<, thanks to {whom}>."
    ],
    "plain.perk.mount": [
      "You have an animal to ride now<, from {whom}>."
    ],
    "plain.perk.dog": [
      "You have a dog now<, from {whom}>."
    ],
    "plain.perk.name": [
      "{who} will swear that you were with {hm}, when you need it.",
      "Somebody will swear that you were with them, when you need it."
    ],
    "plain.perk.song": [
      "There is a song about you now<, by {whom}>."
    ],
    "plain.perk.favour": [
      "{up:power} owe you a favour now<, thanks to {whom}>."
    ],
    "plain.perk.friend": [
      "{who} would come along with you now, if you asked."
    ],
    "plain.perk.debt": [
      "{who} {owes|owe} you a debt now."
    ],
    "plain.perk.teach": [
      "{who} {has|have} taught you something that stays with you.",
      "You have learned something that stays with you."
    ],
    "plain.edge": [
      "What you did with {thing} will help the next thing that you try (an extra die).",
      "What you did to {whom} will help the next thing that you try (an extra die).",
      "What you just did will help the next thing that you try (an extra die)."
    ],
    "plain.map": [
      "You see the land around {place}, and know {num} {n:place|places} by name now.",
      "You see the land around {place}.",
      "You see the land around you."
    ],
    "plain.search": [
      "You search {whom}.",
      "You search {thing}.",
      "You search {place}.",
      "You search."
    ],
    "plain.find.thing": [
      "You find {thing}: {text}",
      "You find {thing}.",
      "You find something: {text}",
      "You find something."
    ],
    "plain.find.secret": [
      "You find a secret about {about}, at {place}: {text}",
      "You find a secret about {about}: {text}",
      "You find a secret at {place}: {text}",
      "You find a secret: {text}"
    ],
    "plain.find.way": [
      "You find a way {dir}, by {thing}: {text}",
      "You find a way {dir}: {text}",
      "You find a way: {text}",
      "You find a way."
    ],
    "plain.find.sign": [
      "You find a sign of {power}: {text}",
      "You find a sign: {text}",
      "You find a sign."
    ],
    "plain.find.clue": [
      "You find a clue about {about}: {text}",
      "You find a clue for {job}: {text}",
      "You find a clue: {text}",
      "You find a clue."
    ],
    "plain.find.coins": [
      "You find {coins}.",
      "You find money."
    ],
    "plain.find.grave": [
      "You find the grave of {as}: {text}",
      "You find the grave of {as}<, at {place}>.",
      "You find a grave."
    ],
    "plain.find.words": [
      "You read or hear these words about {about}: {text}",
      "You read or hear these words: {text}",
      "You find some words."
    ],
    "plain.find.name": [
      "You read a name on {thing}, which is {as}, and it means {about}.",
      "You read a name on {thing}, which is {as}.",
      "You read a name."
    ],
    "plain.find.far": [
      "You see a danger in time, at {place}, to the {dir}: {text}",
      "You see a danger in time: {text}",
      "You see {thing} in the distance.",
      "You see something in the distance."
    ],
    "plain.find.fear": [
      "You notice what {who} {is|are} afraid of, namely when {cue}.",
      "You notice what {who} {is|are} afraid of."
    ],
    "plain.find.flaw": [
      "You notice a weakness of {whom}: {text}",
      "You notice a weakness of {whom}."
    ],
    "plain.find.bond": [
      "You notice what {who} {loves|love} most: {bond}.",
      "You notice what {who} {loves|love} most."
    ],
    "plain.find.heard": [
      "You hear {whom} in the next room ({dir}): {text}",
      "You hear {whom} in the next room: {text}",
      "You hear {whom} in the next room.",
      "You hear something in the next room."
    ],
    "plain.find.nothing": [
      "You look at {thing}, and find nothing more: {text}",
      "You look at {thing}, and find nothing more.",
      "You find nothing more."
    ],
    "plain.find.weak": [
      "You find the weak side of {whom}: {text}",
      "You find the weak side of {whom}."
    ],
    "plain.find.secretof": [
      "You learn a secret of {whom}, and it has to do with {about}: {text}",
      "You learn a secret of {whom}: {text}",
      "You learn a secret of {whom}."
    ],
    "plain.find.whose": [
      "You find out who is behind {thing}, and it is {about}.",
      "You find out who is behind it, and it is {about}."
    ],
    "plain.find": [
      "You find {thing}.",
      "You find something: {text}",
      "You find something."
    ],
    "plain.nothing_here": [
      "There is nothing in {thing}.",
      "There is nothing at {place}.",
      "There is nothing here."
    ],
    "plain.open.easy": [
      "You open {thing}."
    ],
    "plain.open.key": [
      "You open {thing} with its key."
    ],
    "plain.open.picked": [
      "You pick {thing} open."
    ],
    "plain.open.forced": [
      "You force {thing} open."
    ],
    "plain.open.lever": [
      "A lever opens {thing}."
    ],
    "plain.open.word": [
      "A word opens {thing}."
    ],
    "plain.open.unbarred": [
      "You take the bar from {thing}, and it opens."
    ],
    "plain.open": [
      "{up:thing} {t:is|are} open now<, the way {dir}>.",
      "Something is open now."
    ],
    "plain.blocked": [
      "{up:thing} {t:is|are} shut: {text}< Ways through: {ways}.>",
      "{up:thing} {t:is|are} shut.< Ways through: {ways}.>",
      "The way to {place} is shut: {text}",
      "The way is shut: {text}",
      "The way is shut."
    ],
    "plain.thing_used": [
      "You use {thing} on {second}: {text}",
      "You use {thing}: {text}",
      "You use {thing} on {second}.",
      "You use {thing}."
    ],
    "plain.thing_used.shown": [
      "You show {thing}, and it is enough."
    ],
    "plain.read": [
      "You read {thing}: {text}",
      "You read {thing}."
    ],
    "plain.craft.made": [
      "You make {thing}."
    ],
    "plain.craft.mended": [
      "You mend {thing}."
    ],
    "plain.craft.set": [
      "You set {thing}."
    ],
    "plain.craft.broken": [
      "You spoil {thing}."
    ],
    "plain.burn.small": [
      "You set a small fire to {thing}.",
      "You make a small fire at {place}.",
      "You make a small fire."
    ],
    "plain.burn.spreads": [
      "The fire spreads from {thing}.",
      "The fire spreads at {place}.",
      "The fire spreads."
    ],
    "plain.burn.out": [
      "The fire at {thing} is out.",
      "The fire is out."
    ],
    "plain.try.win10": [
      "You try to {act}<, at {place}><, for {job}>, like this: {text} It works, by a wide margin.",
      "You try to {act}<, at {place}><, for {job}>, and it works, by a wide margin."
    ],
    "plain.try.win": [
      "You try to {act}<, at {place}><, for {job}>, like this: {text} It works.",
      "You try to {act}<, at {place}><, for {job}>, and it works."
    ],
    "plain.try.tie": [
      "You try to {act}<, at {place}><, for {job}>, like this: {text} It very nearly works.",
      "You try to {act}<, at {place}><, for {job}>, and it very nearly works."
    ],
    "plain.try.loss": [
      "You try to {act}<, at {place}><, for {job}>, like this: {text} It does not work.",
      "You try to {act}<, at {place}><, for {job}>, and it does not work."
    ],
    "plain.try.loss10": [
      "You try to {act}<, at {place}><, for {job}>, like this: {text} It goes badly wrong.",
      "You try to {act}<, at {place}><, for {job}>, and it goes badly wrong."
    ],
    "plain.odd.win10": [
      "You try something odd, namely to {act} (“{words}”), and it works, by a wide margin.",
      "You try something odd, namely to {act}, and it works, by a wide margin."
    ],
    "plain.odd.win": [
      "You try something odd, namely to {act} (“{words}”), and it works.",
      "You try something odd, namely to {act}, and it works."
    ],
    "plain.odd.tie": [
      "You try something odd, namely to {act} (“{words}”), and it very nearly works.",
      "You try something odd, namely to {act}, and it very nearly works."
    ],
    "plain.odd.loss": [
      "You try something odd, namely to {act} (“{words}”), and it does not work.",
      "You try something odd, namely to {act}, and it does not work."
    ],
    "plain.odd.loss10": [
      "You try something odd, namely to {act} (“{words}”), and it goes badly wrong.",
      "You try something odd, namely to {act}, and it goes badly wrong."
    ],
    "plain.done.own": [
      "You say that it was you, and not {whom}.",
      "You say that it was you."
    ],
    "plain.done.silent": [
      "You say nothing, and let {whom} take the blame.",
      "You say nothing."
    ],
    "plain.done.betray": [
      "You betray {whom}: {text}",
      "You betray {whom}.",
      "You tell what you had been trusted with."
    ],
    "plain.done": [
      "You {act}: {text}",
      "You {act}<, at {place}>.",
      "You do it."
    ],
    "plain.sneak.hidden": [
      "You hide at {thing}, and nobody sees you.",
      "You hide from {whom}, and {who} {does|do} not see you.",
      "You are hidden, and nobody sees you."
    ],
    "plain.sneak.past": [
      "You get past {whom} unseen.",
      "You get past unseen."
    ],
    "plain.sneak.in": [
      "You get in unseen<, at {place}>."
    ],
    "plain.sneak.followed": [
      "You follow {whom} unseen.",
      "You follow unseen."
    ],
    "plain.seen.caught": [
      "{who} {catches|catch} you at it.",
      "You are caught at it."
    ],
    "plain.seen.noticed": [
      "{who} {notices|notice} you.",
      "You are noticed."
    ],
    "plain.seen.shout": [
      "{who} {sees|see} you and {shouts|shout}.",
      "Somebody sees you and shouts."
    ],
    "plain.seen.thief": [
      "{who} {has|have} stolen {thing} from you.",
      "Somebody has stolen {thing} from you.",
      "Somebody has stolen from you."
    ],
    "plain.chase.begins": [
      "{who} {runs|run} after you.",
      "You are being chased."
    ],
    "plain.chase.away": [
      "You get away from {whom}.",
      "You get away."
    ],
    "plain.chase.caught": [
      "{who} {catches|catch} up with you.",
      "You are caught up with."
    ],
    "plain.trap.seen": [
      "You see a trap in time ({name}): {text}",
      "You see a trap in time: {text}",
      "You see a trap in time."
    ],
    "plain.trap.sprung": [
      "You set off a trap ({name}): {text}",
      "You set off a trap: {text}",
      "You set off a trap."
    ],
    "plain.trap.turned": [
      "You turn a trap against others: {text}",
      "You turn a trap against others."
    ],
    "plain.trap.stopped": [
      "You make a trap harmless ({name}): {text}",
      "You make a trap harmless: {text}",
      "You make a trap harmless."
    ],
    "plain.noise.quiet": [
      "It is quieter now: noise {num} of 4."
    ],
    "plain.noise": [
      "You have been heard: noise {num} of 4.",
      "You have made noise."
    ],
    "plain.hazard.warning": [
      "There is a warning at {place}: {text}"
    ],
    "plain.hazard.comes": [
      "The ground itself is dangerous at {place}: {text}"
    ],
    "plain.light.lit": [
      "You light your light."
    ],
    "plain.light.low": [
      "Your light burns low."
    ],
    "plain.light.out": [
      "Your light goes out."
    ],
    "plain.ability.heal": [
      "You use {name}, and it heals."
    ],
    "plain.ability.sure": [
      "You use {name}, and it simply works."
    ],
    "plain.ability.edge": [
      "You use {name}, and the next thing that you try is easier (an extra die)."
    ],
    "plain.free.pick": [
      "You pick the lock of your prison at {place}, and are free."
    ],
    "plain.free.force": [
      "You break out of your prison at {place}, and are free."
    ],
    "plain.free.pay": [
      "You pay, and are free to leave {place}."
    ],
    "plain.free.slip": [
      "You slip out of your prison at {place}, and are free."
    ],
    "plain.free.talk": [
      "You talk your way out of your prison at {place}, and are free."
    ],
    "plain.free.trick": [
      "You trick your way out of your prison at {place}, and are free."
    ],
    "plain.free.work": [
      "You work it off, and are free to leave {place}."
    ],
    "plain.free.power": [
      "You use your power, and are free to leave {place}."
    ],
    "plain.free.friend": [
      "{who} {gets|get} you out of your prison at {place}.",
      "Somebody gets you out of your prison at {place}."
    ],
    "plain.free.tired": [
      "They are tired of you at {place}, and let you go."
    ],
    "plain.free": [
      "You are free to leave {place}."
    ],
    "plain.impossible.gone": [
      "You cannot {act}, because it is gone.",
      "You cannot do that, because it is gone."
    ],
    "plain.impossible.not_here": [
      "You cannot {act}, because it is not here.",
      "You cannot do that, because it is not here."
    ],
    "plain.impossible.too_far": [
      "You cannot {act}, because it is too far away.",
      "You cannot do that, because it is too far away."
    ],
    "plain.impossible.no_thing": [
      "You cannot {act}, because you have nothing for it.",
      "You cannot do that, because you have nothing for it."
    ],
    "plain.impossible.no_coins": [
      "You cannot {act}, because you do not have {coins}.",
      "You cannot {act}, because you do not have the money.",
      "You cannot do that, because you do not have the money."
    ],
    "plain.impossible.dead": [
      "You cannot {act}, because {who} {is|are} dead.",
      "You cannot do that, because the dead do not answer."
    ],
    "plain.impossible.sea": [
      "You cannot go that way, because there is only water."
    ],
    "plain.impossible.blocked": [
      "You cannot {act}, because the way is blocked.",
      "You cannot do that, because the way is blocked."
    ],
    "plain.impossible.asleep": [
      "You cannot {act}, because {who} {is|are} asleep.",
      "You cannot do that, because they are asleep."
    ],
    "plain.impossible.no_sense": [
      "You cannot {act}, because it makes no sense here.",
      "You cannot do that, because it makes no sense here."
    ],
    "plain.impossible.mine": [
      "You cannot {act}, because you have it already.",
      "You cannot do that, because you have it already."
    ],
    "plain.impossible.not_now": [
      "You cannot {act} now.",
      "You cannot do that now."
    ],
    "plain.impossible.watched": [
      "You cannot {act}, because {who} {is|are} watching.",
      "You cannot {act}, because somebody is watching.",
      "You cannot do that, because somebody is watching."
    ],
    "plain.impossible.here": [
      "You are already there."
    ],
    "plain.impossible.nobody": [
      "You cannot {act}, because there is nobody here for it."
    ],
    "plain.impossible.enough": [
      "Two companions are enough: {whom} cannot come as well.",
      "Two companions are enough."
    ],
    "plain.impossible.spent": [
      "You have used that up for today."
    ],
    "plain.impossible.no_power": [
      "You have no such power."
    ],
    "plain.impossible.fallen": [
      "The way down has fallen in."
    ],
    "plain.impossible.over": [
      "The tale is over."
    ],
    "plain.impossible.help": [
      "Say in your own words what you want to do."
    ],
    "plain.impossible": [
      "You cannot {act}.",
      "You cannot do that."
    ],
    "plain.aside": [
      "You think about your next step."
    ],
    "plain.hurt": [
      "{who} {costs|cost} you {num} {n:Health Point|Health Points}<, at {place}><, and leaves a mark ({mark})>: {hp} of {max} left.",
      "You lose {num} {n:Health Point|Health Points}<, at {place}><, and it leaves a mark ({mark})>: {hp} of {max} left.",
      "You are hurt."
    ],
    "plain.heal": [
      "{who} {gives|give} you back {num} {n:Health Point|Health Points}: {hp} of {max}.",
      "You gain {num} {n:Health Point|Health Points}: {hp} of {max}.",
      "You gain {num} {n:Health Point|Health Points}.",
      "You are healed."
    ],
    "plain.rest.short": [
      "You rest for a short while<, at {place}>."
    ],
    "plain.rest.night": [
      "You sleep through the night<, at {place}><, in the safe spot: {safe}>."
    ],
    "plain.rest.bad": [
      "You sleep badly<, at {place}>, and something wakes you."
    ],
    "plain.rest.camp": [
      "You camp for a night by the road<, near {place}>."
    ],
    "plain.dream": [
      "You dream of {about}: {text}",
      "You dream: {text}",
      "You dream."
    ],
    "plain.down": [
      "{who} {brings|bring} you down to 0 Health Points<, at {place}>.",
      "You are down to 0 Health Points<, at {place}>."
    ],
    "plain.count.good": [
      "You throw for your life and win: {num} of {of}.",
      "You throw for your life and win."
    ],
    "plain.count.bad": [
      "You throw for your life and lose: {num} of {of}.",
      "You throw for your life and lose."
    ],
    "plain.saved.nursed": [
      "{who} {nurses|nurse} you at {place}<, for {time}>, and you owe {hm} for it: {hp} Health Points left.",
      "{who} {nurses|nurse} you at {place}."
    ],
    "plain.saved.robbed": [
      "You wake at {place}<, after {time}>, robbed: {hp} Health Points left.",
      "You wake at {place}, robbed."
    ],
    "plain.saved.owed": [
      "{who} {saves|save} you at {place}<, and {time} {o:have|have} gone by>, and you owe {hm} for it: {hp} Health Points left.",
      "{who} {saves|save} you at {place}, and you owe {hm} for it."
    ],
    "plain.saved.dragged": [
      "{who} {drags|drag} you to {place}<, and {time} {o:have|have} gone by>: {hp} Health Points left.",
      "{who} {drags|drag} you to {place}."
    ],
    "plain.saved": [
      "You wake at {place}<, after {time}>: {hp} Health Points left.",
      "You wake at {place}."
    ],
    "plain.captured.prison": [
      "You wake as a prisoner of {whom}, at {place}<, after {time}>.",
      "You wake as a prisoner at {place}<, after {time}>."
    ],
    "plain.captured.ransom": [
      "You wake as a prisoner of {whom}, at {place}<, after {time}>, and the ransom is {ransom}.",
      "You wake as a prisoner at {place}<, after {time}>, and the ransom is {ransom}.",
      "You wake as a prisoner at {place}, for a ransom."
    ],
    "plain.captured.work": [
      "You wake as a prisoner of {whom}, at {place}<, after {time}>, and have to work.",
      "You wake as a prisoner at {place}<, after {time}>, and have to work."
    ],
    "plain.captured": [
      "You wake as a prisoner at {place}."
    ],
    "plain.death": [
      "You die at {place}, by {whom}, on day {day}.",
      "You die at {place} on day {day}.",
      "You die."
    ],
    "plain.marks": [
      "You get {num} {n:mark|marks} for that: {total} of {need} for the next level.",
      "You get {num} {n:mark|marks} for that."
    ],
    "plain.level": [
      "You reach level {level}: {max} Health Points<, points to spend: {points}>.",
      "You reach level {level}."
    ],
    "plain.sign": [
      "There is a sign of {power} at {place}: {text}",
      "There is a sign at {place}: {text}",
      "There is a sign: {text}"
    ],
    "plain.rumour": [
      "{who} {tells|tell} you a rumour about {about}: “{text}”",
      "{who} {tells|tell} you a rumour: “{text}”",
      "You hear a rumour about {about}: “{text}”",
      "You hear a rumour: “{text}”"
    ],
    "plain.power_step.done": [
      "{power} {o:take|take} step {step} of their plan at {place}: {text}",
      "A power takes a step at {place}: {text}"
    ],
    "plain.power_step.delayed": [
      "You hold up the plan of {power} by {num} {n:day|days}<, at {place}>.",
      "You hold up the plan of {power}<, at {place}>."
    ],
    "plain.power_step.broken": [
      "You break the plan of {power}<, at {place}>: {text}",
      "You break the plan of {power}<, at {place}>."
    ],
    "plain.power_step.last": [
      "{power} {o:finish|finish} their plan at {place}: {text}"
    ],
    "plain.power_step": [
      "Something large moves at {place}: {text}"
    ],
    "plain.happening.now": [
      "{place} has changed: {text}",
      "{place} has changed."
    ],
    "plain.happening.over": [
      "It is over at {place}: {text}",
      "It is over at {place}."
    ],
    "plain.thread_heard": [
      "{who} {has|have} a job for you, at {place}<, about {about}>: {text}< The reward is this: {reward}>< You have {days}.>",
      "{who} {has|have} a job for you<, about {about}>: {text}< The reward is this: {reward}>< You have {days}.>",
      "You hear of a job: {text}< The reward is this: {reward}>< You have {days}.>"
    ],
    "plain.thread_taken": [
      "You take on {job}<, at {place}><, and have {days} for it>.",
      "You take on a job."
    ],
    "plain.thread_step.lead": [
      "For {job}, {who} at {place} may know the way in.",
      "For {job}, {who} may know the way in."
    ],
    "plain.thread_step.helped": [
      "{who} {helps|help} you with {job}: {text}",
      "{who} {helps|help} you with {job}."
    ],
    "plain.thread_step.alone": [
      "{who} {will|will} not help you with {job}.",
      "Nobody will help you with {job}."
    ],
    "plain.thread_step.there": [
      "You are where {job} has to be done, at {place}: {text}",
      "You are where {job} has to be done, at {place}.",
      "You are where {job} has to be done."
    ],
    "plain.thread_step.obstacle": [
      "In {job} this stands in your way: {text}",
      "In {job} something stands in your way."
    ],
    "plain.thread_step.shut": [
      "One of the ways in {job} is shut to you now."
    ],
    "plain.thread_step.rival": [
      "Somebody else is faster now in {job}."
    ],
    "plain.thread_step.past": [
      "In {job} the obstacle is behind you: {text}",
      "In {job} the obstacle is behind you."
    ],
    "plain.thread_step.have": [
      "For {job} you have {thing} now.",
      "For {job} you have what you need now."
    ],
    "plain.thread_step.taken": [
      "In {job}, {who} {has|have} {thing} now, at {place}.",
      "In {job}, {who} {has|have} it now, at {place}.",
      "In {job}, {who} {has|have} it now."
    ],
    "plain.thread_step.found": [
      "For {job} you have found {thing}<, at {place}>.",
      "For {job} you have found {whom}<, at {place}>.",
      "For {job} you have found what you were looking for<, at {place}>."
    ],
    "plain.thread_step.whole": [
      "{who} {tells|tell} you the rest about {job}: {text}",
      "You learn the rest about {job}: {text}",
      "You learn the rest about {job}."
    ],
    "plain.thread_step.keep": [
      "In {job} you break {thing}, which was part of what protects them: {num} of {of}.",
      "In {job} you break {num} of {of} things that protect them.",
      "In {job} you break something that protects them."
    ],
    "plain.thread_step.bar": [
      "In {job}, what protected them is gone: {text}",
      "In {job}, what protected them is gone."
    ],
    "plain.thread_step.weak": [
      "In {job}, their weak side is open now: {text}",
      "In {job}, their weak side is open now."
    ],
    "plain.thread_step": [
      "{up:job} goes forward: {text}",
      "{up:job} goes forward."
    ],
    "plain.stake.ruined": [
      "{who} will be ruined by {job}, and {has|have} done nothing wrong."
    ],
    "plain.stake.claims": [
      "{who} {wants|want} what {job} is about, for a better reason: {text}",
      "{who} {wants|want} what {job} is about."
    ],
    "plain.twist": [
      "{up:job} is not what you thought: {text}"
    ],
    "plain.choice.blamed": [
      "{who} {is|are} blamed for what you did, and it is for you to choose: {options}.",
      "{who} {is|are} blamed for what you did, and it is for you to choose."
    ],
    "plain.choice.yield": [
      "{who} {gives|give} up, and it is for you to choose: {options}.",
      "{who} {gives|give} up, and it is for you to choose."
    ],
    "plain.choice": [
      "You choose how {job} ends: {options}.",
      "You choose how {job} ends.",
      "It is for you to choose."
    ],
    "plain.thread_done.brought": [
      "{up:job} is done, and {who} {has|have} what {she} wanted: “{text}”< The reward is this: {reward}>",
      "{up:job} is done, and {who} {has|have} what {she} wanted.< The reward is this: {reward}>",
      "{up:job} is done."
    ],
    "plain.thread_done.given_back": [
      "{up:job} is over, for you have given it back to {whom}: “{text}”< The reward is this: {reward}>",
      "{up:job} is over, for you have given it back to {whom}.",
      "{up:job} is over, for you have given it back."
    ],
    "plain.thread_done.sold": [
      "{up:job} is over, for you have sold it, and not brought it to {whom}.",
      "{up:job} is over, for you have sold it."
    ],
    "plain.thread_done.kept": [
      "{up:job} is over, for you keep it yourself, and {who} will wait for it.",
      "{up:job} is over, for you keep it yourself."
    ],
    "plain.thread_done.truth": [
      "{up:job} is over, for you have told {whom} the truth: “{text}”< The reward is this: {reward}>",
      "{up:job} is over, for you have told the truth."
    ],
    "plain.thread_done.let_go": [
      "{up:job} is over, for you have let it go: “{text}”",
      "{up:job} is over, for you have let it go."
    ],
    "plain.thread_done.destroyed": [
      "{up:job} is over, for you have destroyed it: “{text}”",
      "{up:job} is over, for you have destroyed it."
    ],
    "plain.thread_done.spare": [
      "{up:job} is over, for you leave it to {whom}: “{text}”",
      "{up:job} is over, for you leave it to {whom}.",
      "{up:job} is over, for you leave it be."
    ],
    "plain.thread_done": [
      "{up:job} is over."
    ],
    "plain.thread_failed.lost": [
      "{up:job} has failed, because it is lost<, and {who} {knows|know} it>."
    ],
    "plain.thread_failed.dead": [
      "{up:job} has failed, because somebody is dead<, and {who} {knows|know} it>."
    ],
    "plain.thread_failed.broken": [
      "{up:job} has failed, because it is broken<, and {who} {knows|know} it>."
    ],
    "plain.thread_failed": [
      "{up:job} has failed."
    ],
    "plain.thread_lapsed": [
      "You are too late for {job} and {whom}: {text}",
      "You are too late for {job}: {text}",
      "You are too late for {job}."
    ],
    "plain.clue": [
      "{who} {tells|tell} you a piece of {job} ({have} of {of}): {text}",
      "You learn a piece of {job} ({have} of {of}): {text}",
      "You learn a piece of the story of the land: {text}"
    ],
    "plain.story_end.won": [
      "{up:job} is over, and you have won it: {text}",
      "{up:job} is over, and you have won it."
    ],
    "plain.story_end.talked": [
      "{up:job} is over, and it ends with words: {text}",
      "{up:job} is over, and it ends with words."
    ],
    "plain.story_end.late": [
      "{up:job} is over, and you are too late: {text}",
      "{up:job} is over, and you are too late."
    ],
    "plain.story_end.price": [
      "{up:job} is over, and you have won it, but it has a price: {text}",
      "{up:job} is over, and you have won it, but it has a price."
    ],
    "plain.story_end.joined": [
      "{up:job} is over, and you have joined them: {text}",
      "{up:job} is over, and you have joined them."
    ],
    "plain.foe.comes": [
      "{who} {comes|come} at you: {text}",
      "{who} {comes|come} at you, and {wants|want} {want}.",
      "{who} {comes|come} at you."
    ],
    "plain.foe.waits": [
      "{who} {stands|stand} in your way: {text}",
      "{who} {stands|stand} in your way: {doing}",
      "{who} {stands|stand} in your way, and {wants|want} {want}.",
      "{who} {stands|stand} in your way."
    ],
    "plain.foe.wakes": [
      "{who} {wakes|wake} up."
    ],
    "plain.foe.hunts": [
      "{who} {hunts|hunt} you: {text}",
      "{who} {hunts|hunt} you, and {wants|want} {want}.",
      "{who} {hunts|hunt} you."
    ],
    "plain.foe.flees": [
      "{who} {flees|flee}."
    ],
    "plain.foe.talks": [
      "{who} {wants|want} to talk: {text}",
      "{who} {wants|want} to talk."
    ],
    "plain.foe.yields": [
      "{who} {gives|give} up."
    ],
    "plain.foe.sleeps": [
      "{who} {is|are} asleep here: {doing}",
      "{who} {is|are} asleep here."
    ],
    "plain.foe.busy": [
      "{who} {is|are} here, and {has|have} not seen you: {doing}",
      "{who} {is|are} here, and {has|have} not seen you."
    ],
    "plain.foe.closer": [
      "{who} {comes|come} closer."
    ],
    "plain.foe.soul": [
      "Somebody here needs help: {text}",
      "Somebody here needs help."
    ],
    "plain.foe": [
      "{who} {is|are} here: {text}",
      "{who} {is|are} here."
    ],
    "plain.fight_begin.you": [
      "You attack {foes}<, at {place}>."
    ],
    "plain.fight_begin.they": [
      "{foes} {attacks|attack} you<, at {place}>."
    ],
    "plain.fight_begin.ambush": [
      "You attack {foes} by surprise<, at {place}>."
    ],
    "plain.fight_say": [
      "{text}"
    ],
    "plain.blow.guard": [
      "You guard yourself."
    ],
    "plain.blow.nerve": [
      "You try to frighten {whom}, and it works.",
      "You try to frighten {whom}."
    ],
    "plain.blow.talk": [
      "You try to talk to {whom} in the middle of the fight."
    ],
    "plain.blow.flee": [
      "You try to get away from {whom}."
    ],
    "plain.blow.head": [
      "You go for the head of {whom}, and take {num} {n:Health Point|Health Points}.",
      "You go for the head of {whom}."
    ],
    "plain.blow.ability": [
      "You use {name} on {whom}, and take {num} {n:Health Point|Health Points}.",
      "You use {name} on {whom}."
    ],
    "plain.blow.thing": [
      "You use {thing} against {whom}, and take {num} {n:Health Point|Health Points}.",
      "You use {thing} against {whom}."
    ],
    "plain.blow.mine": [
      "[good !nul] You {act}, and take {num} {n:Health Point|Health Points}.",
      "[good nul] You {act}, and it does no harm.",
      "You {act}, and miss."
    ],
    "plain.blow.theirs": [
      "[!nul] {who} {hits|hit} you, and {takes|take} {num} {n:Health Point|Health Points}: {hp} left.",
      "[!nul] {who} {hits|hit} you, and {takes|take} {num} {n:Health Point|Health Points}.",
      "{who} {misses|miss} you."
    ],
    "plain.fight_end.won": [
      "You win against {foes}<, at {place}>, with {hp} Health Points left.",
      "You win the fight."
    ],
    "plain.fight_end.fled": [
      "You get away from {foes}<, at {place}>, with {hp} Health Points left.",
      "You get away."
    ],
    "plain.fight_end.yielded": [
      "{foes} {gives|give} up<, at {place}>."
    ],
    "plain.fight_end.driven": [
      "You drive {foes} away<, at {place}>, with {hp} Health Points left.",
      "You drive {foes} away."
    ],
    "plain.fight_end.lost": [
      "You lose against {foes}<, at {place}>.",
      "You lose the fight."
    ],
    "plain.fight_end.talked": [
      "It ends in talk with {foes}<, at {place}>."
    ],
    "plain.fight_end.spared": [
      "You let {foes} go<, at {place}>."
    ],
    "plain.fight_end.avoided": [
      "You get past {foes} without a fight<, at {place}>."
    ],
    "plain.fight_end.broken": [
      "The fight with {foes} breaks off<, at {place}>."
    ],
    "plain.fight_end.fed": [
      "You feed {foes}, and are left alone<, at {place}>."
    ],
    "plain.fight_end.paid": [
      "You pay {foes}, and are left alone<, at {place}>."
    ],
    "plain.fight_end.robbed": [
      "{foes} {robs|rob} you, and {goes|go}<, at {place}>."
    ],
    "plain.fight_end.lured": [
      "You lure {foes} away<, at {place}>."
    ],
    "plain.fight_end.shut": [
      "You shut {foes} in<, at {place}>."
    ],
    "plain.fight_end.surrender": [
      "You give yourself up to {foes}<, at {place}>."
    ],
    "plain.fight_end": [
      "It is over with {foes}<, at {place}>."
    ],
    "plain.recall.fame": [
      "{who} {has|have} heard that you wanted to {did}, {ago}.",
      "{who} {has|have} heard what you did {ago}, at {place}.",
      "{who} {has|have} heard what you did {ago}."
    ],
    "plain.recall.person": [
      "{who} {remembers|remember} that you wanted to {did}, {ago}.",
      "{who} {remembers|remember} what you did {ago}, at {place}.",
      "{who} {remembers|remember} what you did {ago}."
    ],
    "plain.recall.place": [
      "It was here, at {place}, that you wanted to {did}, {ago}.",
      "It was here, at {place}, that something happened between you and {whom}, {ago}.",
      "It was here, at {place}, that something of yours happened, {ago}.",
      "Something of yours happened here, {ago}."
    ],
    "plain.recall": [
      "You remember what happened with {whom} {ago}, at {place}.",
      "You remember what happened at {place} {ago}.",
      "You remember something from {ago}.",
      "You remember something."
    ],
    "plain.end.stopped": [
      "The tale ends here, because you stop."
    ],
    "plain.end.dead": [
      "The tale ends here, because you are dead."
    ],
    "plain.end": [
      "The tale ends: {text}",
      "The tale ends."
    ],
    "thread_step.way": [
      "You have found a way into the matter."
    ],
    "thread_step.back": [
      "Now it only has to go back."
    ]
  };

  /* The French bank stands here: the same keys, the same number of lines in each list, the same nouns in the slots. */
  BANK.fr = {

  };

  /* ================= PART 2: THE CODE ================= */
  const HUSH = new Set(["room.dark", "arrive.through", "leave.road", "leave.out", "road.on", "road_event.quiet", "weather.dawn", "weather.morning", "weather.noon", "weather.afternoon", "weather.dusk", "weather.night", "weather.turns", "recall.person", "recall.place", "recall.fame", "because.help", "because.dark", "frame.safe", "frame.danger", "frame.tie", "enter.again", "arrive.room_again", "warning.even", "look.road", "teller.count", "teller.any", "noise.quiet", "frame.warned", "coin.found", "road_event.sight", "arrive.fallen", "arrive.empty", "heal.rest", "rest.bad", "blow.fell", "mood.up", "mood.down", "warning.known"]);     // these may be silent when all of their lines have been told in this land
  const FAR = 40;                                   // no line comes back within this many facts
  const FAMILY = { climb: 'climb', jump: 'climb', swim: 'climb', crawl: 'climb', ride: 'climb', sneak: 'sneak', hide: 'sneak', follow: 'sneak', stash: 'sneak', steal: 'steal', flee: 'run', chase: 'run', dodge: 'run',
    force: 'force', break: 'force', push: 'force', pull: 'force', lift: 'force', block: 'force', dig: 'force', cut: 'force', pick: 'craft', disarm: 'craft', trap: 'craft', repair: 'craft', build: 'craft', carve: 'craft', tie: 'craft', free: 'craft', heal: 'craft', cook: 'craft',
    search: 'wits', examine: 'wits', look: 'wits', listen: 'wits', smell: 'wits', taste: 'wits', touch: 'wits', read: 'wits', think: 'wits', remember: 'wits', hunt: 'wits', count: 'wits',
    persuade: 'sway', bribe: 'sway', ask: 'sway', promise: 'sway', flirt: 'sway', joke: 'sway', calm: 'sway', tame: 'sway', trade: 'sway', sell: 'sway', help: 'sway', threaten: 'threat', insult: 'threat', lie: 'trick', disguise: 'trick', distract: 'trick',
    sing: 'show', play: 'show', dance: 'show', pray: 'show', burn: 'fire', light: 'fire', douse: 'fire', cast: 'power', wait: 'patience', resist: 'patience', guard: 'patience', rest: 'patience', gamble: 'luck', strike: 'fight', shoot: 'fight', throw: 'fight', grapple: 'fight', struggle: 'fight', aim: 'fight',
    go: 'go', back: 'go', take: 'take', drop: 'take', put: 'take', bring: 'take', give: 'give', show: 'give', pay: 'give', buy: 'give', open: 'open', close: 'open', lock: 'open', unlock: 'open', knock: 'open', talk: 'talk', tell: 'talk', accept: 'talk', refuse: 'talk', allow: 'talk', signal: 'talk', emote: 'talk', surrender: 'talk', wake: 'talk',
    use: 'gear', wear: 'gear', remove: 'gear', wield: 'gear', write: 'gear', bury: 'gear', eat: 'body', drink: 'body', wash: 'body', sleep: 'body' };
  const OUTS = ['win10', 'win', 'tie', 'loss', 'loss10'];
  const ROLLING = ['climb', 'sneak', 'steal', 'run', 'force', 'craft', 'wits', 'sway', 'threat', 'trick', 'show', 'fire', 'power', 'patience', 'luck', 'fight'];
  const CALM = ['go', 'take', 'give', 'open', 'talk', 'gear', 'body'];
  // every kind of fact, with its ways: what the bank must cover
  const GRID = {
    begin: ['land', 'grab'], arrive: ['first', 'again', 'room', 'room_again', 'empty', 'fallen', 'through'], warning: ['even', 'high'], enter: ['main', 'other', 'again'], room: ['goal', 'dark'], leave: ['road', 'off', 'back', 'out', 'fallen'], road: ['on', 'turned', 'lost', 'there', 'short'],
    road_event: ['sight', 'someone', 'danger', 'find', 'camp', 'sign', 'weather', 'helper', 'crook', 'hunter', 'quiet'], look: ['place', 'sight', 'smell', 'custom', 'trouble', 'trade', 'ways', 'people', 'all', 'hint', 'safe', 'held', 'think', 'road'], detail: ['thing', 'person'],
    weather: ['turns', 'dawn', 'morning', 'noon', 'afternoon', 'dusk', 'night'], wait: ['short', 'long'], meet: [], greet: ['first', 'again'], ask: ['want', 'news', 'about', 'way', 'self', 'help', 'price'],
    told: ['want', 'tell', 'rumour', 'way', 'obstacle', 'secret', 'bond', 'fear', 'direction', 'price', 'thanks', 'news', 'ask', 'tie', 'flaw', 'self', 'place', 'power', 'pointer', 'name', 'story', 'mine', 'overheard', 'leaves', 'nothing', 'word', 'letter', 'leader', 'soul', 'raise', 'caught', 'hired'],
    refuse: ['mood', 'price', 'fear', 'secret', 'closed', 'busy', 'law'], say: ['said', 'joke', 'calm', 'insult', 'thank'], lie_told: ['believed', 'doubted'], lie_found: ['them', 'you'], promise: ['made', 'kept', 'broken'], mood: ['up', 'down'], fear: ['touched', 'answered'],
    follow: ['comes', 'leaves', 'helps', 'wants', 'home', 'falls', 'escort'], news: ['friend', 'power', 'missed'], visitor: ['helper', 'warning', 'crook', 'hunter', 'debt', 'friend', 'beggar', 'claim', 'kin', 'blamed', 'child', 'ruined', 'patron', 'bargain', 'grudge', 'spared'],
    bond: [], secret: ['kept', 'used', 'told'], mended: [], allure: ['admired', 'welcome', 'stranger', 'affront'], take: [], give: ['gift', 'back', 'pay', 'job', 'bait', 'taken', 'law'], steal: [], drop: [], trade: ['bought', 'sold', 'swapped', 'no_deal', 'wares'],
    coin: ['found', 'paid', 'earned', 'lost', 'fine', 'won', 'given', 'stolen', 'silence', 'toll', 'fruit', 'ransom', 'spoils', 'lent'], lost_thing: ['fall', 'run', 'fire'], perk: ['bed', 'house', 'table', 'mount', 'dog', 'name', 'song', 'favour', 'friend', 'debt', 'teach'],
    edge: ['listen', 'luck', 'beast', 'fire', 'watch', 'read', 'height', 'ground', 'calm', 'unseen', 'plan', 'harm', 'warned', 'lure', 'spell', 'face', 'smoke', 'bait', 'cover', 'noise'], ability: ['heal', 'edge', 'sure'], map: [], search: ['place', 'feature', 'person', 'room'],
    find: ['thing', 'secret', 'way', 'sign', 'clue', 'coins', 'grave', 'words', 'name', 'far', 'fear', 'flaw', 'bond', 'heard', 'nothing', 'weak', 'secretof', 'whose'], nothing_here: [], open: ['easy', 'key', 'picked', 'forced', 'lever', 'word', 'unbarred', 'cleared', 'talked'], blocked: [], thing_used: [], read: [],
    craft: ['made', 'mended', 'set', 'broken'], burn: ['small', 'spreads', 'out'], sneak: ['hidden', 'past', 'in', 'followed'], seen: ['caught', 'noticed', 'shout', 'thief'], chase: ['begins', 'away', 'caught'], trap: ['seen', 'sprung', 'turned', 'stopped'], noise: ['heard', 'loud', 'quiet'], hazard: ['warning', 'comes'], light: ['lit', 'low', 'out'],
    impossible: ['gone', 'not_here', 'too_far', 'no_thing', 'no_coins', 'dead', 'sea', 'blocked', 'asleep', 'no_sense', 'mine', 'not_now', 'fallen', 'watched', 'spent', 'over', 'help', 'no_power', 'here', 'nobody', 'enough'], odd: OUTS, aside: [],
    hurt: ['blow', 'fall', 'fire', 'cold', 'trap', 'poison', 'water', 'hunger', 'curse', 'hazard', 'strain', 'chaos'], heal: ['rest', 'potion', 'care', 'power', 'meal'], rest: ['short', 'night', 'bad', 'camp', 'own'], dream: [], down: [], count: ['good', 'bad'], free: ['pick', 'force', 'pay', 'slip', 'talk', 'trick', 'work', 'power', 'friend', 'tired'],
    saved: ['nursed', 'robbed', 'owed', 'dragged', 'alone'], captured: ['prison', 'ransom', 'work'], death: [], marks: ['none', 'few', 'many'], level: [], sign: [], rumour: [], power_step: ['done', 'delayed', 'broken', 'last'], happening: ['now', 'over'],
    thread_heard: ['asked', 'rumour', 'sign', 'paper', 'road', 'debt', 'friend', 'word'], thread_taken: [], thread_step: ['lead', 'helped', 'alone', 'there', 'obstacle', 'shut', 'rival', 'past', 'have', 'taken', 'found', 'bar', 'weak', 'keep', 'whole'], stake: ['ruined', 'claims'], twist: [], choice: [],
    thread_done: ['brought', 'given_back', 'sold', 'kept', 'truth', 'let_go', 'destroyed', 'spare'], thread_failed: ['lost', 'dead', 'broken'], thread_lapsed: [], clue: [], story_end: ['won', 'talked', 'late', 'price', 'joined'],
    foe: ['comes', 'waits', 'wakes', 'hunts', 'flees', 'talks', 'yields', 'sleeps', 'busy', 'closer', 'soul'], fight_begin: ['you', 'they', 'ambush'], blow: ['hit', 'miss', 'answer', 'head', 'ability', 'struck', 'missed', 'guard', 'nerve', 'talk', 'flee', 'fell'],
    fight_end: ['won', 'fled', 'yielded', 'driven', 'lost', 'talked', 'spared', 'avoided', 'broken', 'fed', 'paid', 'robbed', 'lured', 'shut', 'surrender'], recall: ['person', 'place', 'thing', 'power', 'fame', 'think', 'spared', 'song'], scene: ['opens', 'after'], boat: ['leave', 'on', 'turned', 'lost', 'there', 'short', 'look', 'sight', 'someone', 'danger', 'find', 'camp', 'helper', 'crook', 'hunter', 'quiet'], end: ['stopped', 'dead', 'won', 'talked', 'late', 'price', 'joined']
  };
  const SAME = { hurt: { fight: 'blow', slip: 'fall' }, free: { worked: 'work', paid: 'pay', slipped: 'slip', picked: 'pick', tricked: 'trick', forced: 'force', talked: 'talk' }, perk: { alibi: 'name' }, promise: { word: 'made' }, find: { far: 'far' }, saved: { found: 'dragged' }, captured: { price: 'ransom' }, edge: { news: 'warned', trick: 'plan', wits: 'watch', cover: 'unseen' }, thread_heard: { letter: 'paper' }, coin: { pockets: 'found', hat: 'earned', spoils: 'spoils' }, thread_done: { given: 'given_back' }, recall: { echo: 'place' } };
  // kinds whose sentence of the land is spoken aloud (it stands in quotes when the line does not place it)
  const SPOKEN = /^(greet|refuse|rumour|clue|told\.(rumour|way|direction|price|thanks|news|ask|overheard|story|soul|caught)|visitor\.(warning|beggar|debt)|thread_done)/;
  // kinds that open a paragraph of their own
  const ALONE = /^(begin|arrive|twist|choice|sign|power_step|happening|hazard|stake|thread_done|thread_lapsed|thread_failed|level|dream|recall|visitor|end|death|saved|captured|thread_heard|lie_found|news|down|enter|story_end|free|mended|scene|warning)$/;
  const TONE = { hurt: 'hurt', down: 'hurt', death: 'end', end: 'end', heal: 'rest', rest: 'rest', dream: 'sign', sign: 'sign', twist: 'sign', power_step: 'sign', happening: 'sign', recall: 'memory', thread_heard: 'job', thread_taken: 'job', thread_step: 'job', thread_done: 'job', thread_failed: 'bad', thread_lapsed: 'bad', choice: 'job', clue: 'job',
    told: 'talk', greet: 'talk', refuse: 'talk', say: 'talk', ask: 'talk', rumour: 'talk', lie_told: 'talk', lie_found: 'bad', visitor: 'talk', foe: 'danger', fight_begin: 'danger', blow: 'danger', fight_end: 'danger', chase: 'danger', seen: 'danger', trap: 'danger', hazard: 'danger', level: 'good', marks: 'good', perk: 'good', edge: 'good', allure: 'talk', stake: 'job', enter: 'land', room: 'land', ability: 'good', count: 'hurt', free: 'good', mended: 'good', story_end: 'job', aside: 'plain', bond: 'talk', secret: 'talk', begin: 'land', arrive: 'land', scene: 'scene', warning: 'danger', fight_say: 'danger' };
  // small facts: the first to go when a move has too much to say (the lowest number goes first)
  const SMALL = { weather: 1, noise: 2, marks: 2, edge: 5, map: 6, ask: 3, search: 3, road: 4, wait: 4, mood: 5, sneak: 5, coin: 6, light: 6, look: 6, promise: 7, open: 7, take: 7, leave: 7, done: 8 };
  const CONDS = 'person beast foe many one female male thing feature place room power none nobody nothing dawn morning noon afternoon dusk night day dark clear cloud rain storm wind fog heat cold snow dust wet in out sour even kind hates loves first again e1 e2 e3 hurt low well tired nat20 nat1 near with fits town wild sea holy old high known poor rich alone scratch deep good bad noblow same aperson plus minus slept boat pathless won lost far nul way furry';
  const COND = new Set(CONDS.split(' '));
  const PERSON = ['who', 'named', 'whom', 'whose', 'she', 'hm', 'her', 'hers', 'self', 'says', 'asks', 'shouts', 'thinks'], THING = ['it', 'them', 'its'];
  const SLOTS = new Set(PERSON.concat(THING, ('c cth thing bare second tool place here from to room job giver power other others text does words use reason sign ways options helper onday after about tie as safe cue bond way doing n num total need coins coin days time ago hp max left step level points weather part day dir road mark score build topic reward foes land meaning ' +
    'landtext history instead did toward act ransom of have want cost carry mine theirs num1 num2 die dice1 dice2 by diff label name verb trade').split(' ')));
  const TOWNS = /^(city|town|village|harbour|market)$/, HOLY = /^(temple|shrine|graveyard|stones)$/, OLD = /^(ruin|barrow|graveyard|battlefield|stones|wreck|gallows)$/, HIGH = /^(pass|crag|tower|beacon|observatory|hills)$/, WATER = /^(water|islet|shoal|wreck)$/;
  const low = (s) => s.charAt(0).toLowerCase() + s.slice(1), up = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const words = (s) => s.trim().split(/\s+/).filter(Boolean);
  const sentences = (s) => s.split(/(?<=[.!?][”"’)]?)\s+(?=[“"A-ZÀ-Ý0-9{])/).filter(Boolean);
  function hash(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return h >>> 0; }
  const small = (seed, name, n) => hash(String(seed) + '\u001f' + name + '\u001f' + n) % n;    // only when the seed module is missing

  /* ---- what a language does with words once they are put together ---- */
  const RULES = {
    en: {
      a(s) { if (/^(?:hour|honest)/i.test(s)) return 1; if (/^(?:one|uni|use|usu|eu)/i.test(s)) return 0; return /^[aeiou]/i.test(s) ? 1 : 0; },
      many(bare) { const h = bare.split(/ (?:of|with|in|on|that|under|for|from|to|at|by|behind|where|who) /)[0].trim(); return /s$/i.test(h) && !/(?:ss|us|is|compass|glasses)$/i.test(h); },
      own(s, many) { return s + (many && /s$/.test(s) ? "'" : "'s"); },
      fix(s) { return s.replace(/\ba (?=(?:[aeio]|un[^i]|hour|honest)[a-z-]*)/g, (m, i, t) => (/^a (?:one|use|uni|eu)/.test(t.slice(i)) ? m : 'an ')); },
      // an order of the land ("Go out as laundry.") told as something you do ("You go out as laundry.")
      you(s, B) { const V = new Set(B['word.orders'] || []), Y = B['word.you'] || ['{text}', '{text}']; const NOT = B['word.statement'] || []; return sentences(s).map((z, i) => { const w = (/^[A-Za-z]+/.exec(z) || [''])[0]; return w === 'Be' ? Y[1].replace('{text}', z.slice(3)) : V.has(w) || (!i && NOT.indexOf(w) < 0) ? Y[0].replace('{text}', low(z)) : z; }).join(' '); }
    },
    fr: {
      a() { return 0; }, many(bare) { return /^(?:les|des) /.test(bare); }, own(s) { return s; },
      fix(s) { return s.replace(/\b(d|D)e le (?=\S)/g, '$1u ').replace(/\b(d|D)e les (?=\S)/g, '$1es ').replace(/(^|\s)à le (?=\S)/g, '$1au ').replace(/(^|\s)à les (?=\S)/g, '$1aux ').replace(/\b([dljnstmc]|qu)e (?=[aeiouyéèêàâîôûh“]*[aeiouyéèêàâîôû])/gi, '$1’'); },
      you(s) { return s; }
    }
  };

  /* ---- the lines, read once ---- */
  const READ = new Map();
  function read(line) {
    let r = READ.get(line); if (r) return r;
    let s = line, c = []; const m = /^\[([^\]]+)\]\s*/.exec(s);
    if (m) { c = m[1].split(/\s+/).map((t) => ({ not: t.charAt(0) === '!', any: t.replace(/^!/, '').split('/') })); s = s.slice(m[0].length); }
    s = s.replace(/(\|[^{}|]*\} |\b(?:is|are|was|were|stands?|comes?|sits?|lies?|than|but) )\{who\}/g, '$1{named}');
    const need = s.replace(/<[^<>]*>/g, ' ').match(/\{[^{}]+\}/g) || [];
    r = { s, c, need: need.map((x) => x.slice(1, -1)), open: words(s).slice(0, 2).join(' ').toLowerCase(), one: (words(s)[0] || '').toLowerCase() };
    READ.set(line, r); return r;
  }

  function make(opt) {
    opt = opt || {};
    const lang = BANK[opt.lang] && Object.keys(BANK[opt.lang]).length ? opt.lang : 'en', B = BANK[lang], R = RULES[lang];
    const mod = opt.seed && typeof opt.seed.draw === 'function' ? opt.seed : root.SEED3MC, draw = mod && mod.draw ? mod.draw : small;
    let game = opt.game !== undefined && opt.game !== null ? String(opt.game) : typeof opt.seed === 'string' || typeof opt.seed === 'number' ? String(opt.seed) : null;
    const fresh = () => ({ v: 1, n: 0, used: {}, tally: {}, gap: {}, aside: 0, all: {}, alln: 0, cnt: {}, whole: 0, open: [], said: {}, txt: {}, met: {}, tries: {}, called: {}, last: null });
    // an older tale kept one entry a line ("list#3": 120); now one row a list, and nothing is forgotten in a land
    const taken = (m) => { const o = JSON.parse(JSON.stringify(m)), u = {}; for (const k in o.used || {}) { if (Array.isArray(o.used[k])) { u[k] = o.used[k]; continue; } const at = k.lastIndexOf('#'); if (at > 0) (u[k.slice(0, at)] = u[k.slice(0, at)] || []).push(+k.slice(at + 1), o.used[k]); } return Object.assign(fresh(), o, { used: u }); };
    const when = (id) => { const at = id.lastIndexOf('#'), L = M.used[id.slice(0, at)], n = +id.slice(at + 1); if (L) for (let i = 0; i < L.length; i += 2) if (L[i] === n) return L[i + 1]; return undefined; };
    const use = (id) => { const at = id.lastIndexOf('#'), k = id.slice(0, at), n = +id.slice(at + 1), L = M.used[k] = M.used[k] || []; for (let i = 0; i < L.length; i += 2) if (L[i] === n) { L[i + 1] = M.n; return; } L.push(n, M.n); };
    let M = opt.memory && opt.memory.v === 1 ? taken(opt.memory) : fresh();
    const curl = (t) => (t.indexOf('"') < 0 ? t : t.replace(/"([^"]*)"/g, (a, x) => put(W('quote'), { text: x }))), inner = (t) => t.replace(/[“«]\s?/g, '‘').replace(/\s?[”»]/g, '’');
    const W = (k, i) => { const L = B['word.' + k]; return L ? L[Math.min(i || 0, L.length - 1)] : ''; };
    const put = (s, o) => s.replace(/\{([a-z0-9]+)\}/g, (a, k) => (o[k] === undefined ? a : o[k]));

    /* ---- numbers and nouns ---- */
    let digits = false;                               // the plain sentences write every number in digits
    const numb = (n) => { const a = Math.abs(Math.round(n)); const L = B['word.number'] || []; return !digits && a < L.length ? L[a] : String(a); };
    const ordinal = (n) => (B['word.ordinal'] || [])[n] || n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
    function days(d) { const L = B['word.days']; if (!L) return String(d); const h = Math.round(d * 2) / 2; if (h <= 0.5) return L[0]; if (h === 1) return L[1]; if (h === 1.5) return L[2]; const w = Math.floor(h); return put(h % 1 ? L[4] : L[3], { n: numb(w) }); }
    function time(m) { const L = B['word.time']; if (!L) return String(m); if (m < 2) return L[0]; if (m < 25) return put(L[1], { n: numb(m) }); if (m < 45) return L[2]; if (m < 80) return L[3]; if (m < 110) return L[4]; if (m < 1080) return put(L[5], { n: numb(m / 60) }); return days(m / 1440); }
    function money(n, view) { const w = (view && view.coinWord) || 'coins', L = B['word.money.' + w] || B['word.money.coins']; const a = Math.abs(Math.round(n)); return put(L[a === 1 ? 0 : 1], { n: numb(a) }); }
    function coin(view, i) { const w = (view && view.coinWord) || 'coins'; return (B['word.money.' + w] || B['word.money.coins'])[i]; }
    // a sentence of the land that goes on after a colon: small first letter, unless it is a name; no full stop
    function soft(t) { if (!t) return null; const w = (/^[^\s,]+/.exec(t) || [''])[0]; return ((B['word.small'] || []).indexOf(w) >= 0 ? low(t) : t).replace(/\.$/, ''); }
    function list(a) { const L = B['word.and'] || [', ', ' ']; return a.length < 2 ? a.join('') : a.slice(0, -1).join(L[0]) + L[1] + a[a.length - 1]; }

    const KINDS = { n: 'person', p: 'place', r: 'room', i: 'thing', x: 'feature', f: 'power', b: 'foe', t: 'thread', d: 'thing', k: 'thing' };
    function nameOf(names, id, view) {
      if (!id) return null; let n = names && names[id];
      if (!n && view) { const f = (L) => (L || []).find((o) => o && o.id === id); const p = f(view.people), q = f(view.foes), t = f(view.things) || f(view.features), w = (view.ways || []).find((o) => o.to === id);
        if (p) n = { kind: 'person', said: p.short || p.name, who: p.name, she: p.she, trade: p.trade }; else if (q) n = { kind: 'foe', said: q.said || q.name, bare: q.name, count: q.n || 1, she: q.she === undefined ? null : q.she }; else if (t) n = { kind: /^i:/.test(id) ? 'thing' : 'feature', said: t.said || t.name, bare: t.name };
        else if (w) n = { kind: 'place', said: w.said || w.name, name: w.name }; else if (view.place && view.place.id === id) n = { kind: 'place', said: view.place.said, name: view.place.name, label: view.place.label }; else if (view.room && view.room.id === id) n = { kind: 'room', said: view.room.said, name: view.room.name }; }
      if (!n) { const kind = KINDS[String(id).charAt(0)] || 'thing'; if (opt.miss) opt.miss(id); n = { kind, said: W('unknown.' + kind), bare: W('unknown.' + kind), none: true }; }
      return n;
    }

    /* ---- one fact in its moment: what is true, and what each slot says ---- */
    function moment(f, view, more) {
      view = view || {}; const names = f.names || {}, c = Object.assign({ f, view, flags: new Set(), cache: {}, held: [], pro: null, main: null }, more || {});
      const nm = (id) => nameOf(names, id, view), F = c.flags, on = (a, b) => { if (a) F.add(b); };
      const being = (id) => { const n = id && nm(id); return n && /^(person|foe|power)$/.test(n.kind) ? id : null; };
      c.main = c.main || being(f.who) || being(f.whom) || (f.k === 'hurt' || f.k === 'down' || f.k === 'death' ? being(f.by) : null) || being(Array.isArray(f.foes) ? f.foes[0] : null) || being(f.power) || null;
      c.other = being(f.who) && being(f.whom) && f.who !== f.whom ? f.whom : null;
      const n = c.main ? nm(c.main) : null, vf = c.main && (view.foes || []).find((x) => x.id === c.main), crowd = Array.isArray(f.foes) && f.foes.length > 1;
      c.p = !n ? 2 : crowd || n.kind === 'power' || (n.count || 1) > 1 ? 3 : n.she === true ? 0 : n.she === false ? 1 : n.person || (vf && vf.person) ? draw(c.seed || '0', 'she ' + c.main, 2) : 2;
      if (n) { on(true, c.p === 3 ? 'many' : 'one'); on(n.kind === 'power', 'power'); on(n.kind === 'foe', 'foe'); on(n.kind === 'person' || (n.kind === 'foe' && (n.she === true || n.she === false || n.person || (vf && vf.person))), 'person'); on(n.kind === 'foe' && !F.has('person'), 'beast'); on(c.p === 0, 'female'); on(c.p === 1, 'male'); on(F.has('beast') && W('furry') && new RegExp('(?:^|[^a-z])(?:' + W('furry') + ')(?![a-z])', 'i').test(n.bare || n.said), 'furry'); }
      const th = f.thing ? nm(f.thing) : null; if (th) { on(true, 'thing'); on(th.kind === 'feature', 'feature'); }
      const pl = f.place || (view.place && view.place.id), room = f.place ? /^r:/.test(f.place) : !!view.room; on(f.place && !room, 'place'); on(room, 'room'); on(!n && !th, 'none'); on(!n, 'nobody'); on(!th, 'nothing');
      const part = f.part || (f.min === undefined ? view.part : ((h) => (h < 5 ? 'night' : h < 7 ? 'dawn' : h < 11 ? 'morning' : h < 14 ? 'noon' : h < 18 ? 'afternoon' : h < 21 ? 'dusk' : 'night'))(f.min / 60)); if (!room) { on(part, part); on(part && part !== 'night', 'day'); }
      const we = (f.weather && f.weather.key) || (view.weather && view.weather.key); if (we && !room) { F.add(we); on(/^(rain|storm)$/.test(we), 'wet'); }
      on(room || view.mode === 'deep', 'in'); on(!F.has('in'), 'out'); on(view.light === 'dark' || (part === 'night' && !room && view.light !== 'bright'), 'dark');
      const vp = (view.people || []).find((x) => x.id === c.main), mood = f.mood !== undefined && f.mood !== null ? f.mood : f.k === 'mood' ? f.to : vp ? vp.mood : null;
      if (typeof mood === 'number') { on(mood <= -1, 'sour'); on(mood === 0, 'even'); on(mood >= 1, 'kind'); on(mood <= -2, 'hates'); on(mood >= 2, 'loves'); }
      const era = String(f.era || view.era || ''); on(/first/i.test(era), 'e1'); on(/arcan/i.test(era), 'e2'); on(/cyber/i.test(era), 'e3');
      const hp = f.hp !== undefined ? f.hp : view.hp, mx = f.hpMax || view.hpMax; if (mx) { on(hp <= mx / 2, 'hurt'); on(hp <= mx / 4, 'low'); on(hp >= mx, 'well'); }
      if (f.k === 'hurt' && mx) { on(f.n <= mx / 10, 'scratch'); on(f.n >= mx / 3, 'deep'); } on(view.tired >= 2, 'tired'); on((view.companions || []).length, 'with'); on(!(view.companions || []).length, 'alone'); on(view.coins !== undefined && view.coins < 5, 'poor'); on(view.coins >= 200, 'rich');
      const vk = view.place && (!f.place || room || f.place === view.place.id) ? view.place.kind : null; if (vk && !room && view.mode !== 'deep') { F.add('@' + vk); on(TOWNS.test(vk) && !view.road, 'town'); on(!TOWNS.test(vk) && vk !== 'inn' || !!view.road, 'wild'); on(HOLY.test(vk), 'holy'); on(OLD.test(vk), 'old'); on(HIGH.test(vk), 'high'); on(WATER.test(vk) || view.place.ground === 'sea', 'sea'); if (view.place.ground) F.add('#' + view.place.ground); }
      if (f.roll) { on(f.roll.nat === 20, 'nat20'); on(f.roll.nat === 1, 'nat1'); on(Math.abs(f.roll.by || 0) <= 2, 'near'); } on(f.fits, 'fits'); on(f.n > 0, 'plus'); on(!f.n, 'nul'); on(f.n < 0, 'minus'); on(f.noblow, 'noblow'); on(c.slept, 'slept'); if (f.how === 'spared' && !n) on(true, f.beast ? 'beast' : 'person'); const rd = f.road || c.road || (view.road && view.road.words) || (f.k === 'look' && f.how === 'ways' && ((view.ways || []).find((w) => w.to === f.place) || {}).road) || ''; on(/^(?:by|en|par) /.test(rd), 'boat'); on(/no path|aucun chemin/.test(rd), 'pathless'); on(f.verb === 'hunt' && rd, 'way'); if (f.nerve) F.add('=' + f.nerve); on(f.toward && f.toward !== f.to, 'far'); if (typeof f.good === 'boolean') on(true, f.good ? 'good' : 'bad'); if (f.k === 'count' || f.k === 'blow') on(true, (f.roll ? f.roll.win : /^win/.test(f.out || '')) ? 'good' : 'bad'); on(f.first === true || f.again === false, 'first'); on(f.again === true || f.first === false, 'again'); on(f.power, 'known'); on(f.as && typeof f.about === 'string' && nm(f.about).said === f.as, 'same'); on(typeof f.about === 'string' && /^n:/.test(f.about), 'aperson');
      for (const k of ['verb', 'why', 'how', 'key', 'step', 'want', 'trail', 'sort', 'what', 'about']) if (typeof f[k] === 'string') F.add('=' + f[k]); const fam = f.fam || FAMILY[f.verb]; if (fam) F.add('~' + fam); if (f.happening && f.happening.key) F.add('=' + f.happening.key); if (f.topic && f.topic.id) on(true, '=' + (KINDS[String(f.topic.id).charAt(0)] || 'thing'));
      if (c.flag) c.flag.forEach((x) => F.add(x));
      const tmany = th ? R.many(th.bare || th.said || '') || (th.count > 1 && !/ /.test((th.bare || '').replace(/^[^ ]+ [^ ]+$/, ''))) : false;
      const pn = pl ? nm(pl) : null, pmany = !pn ? false : pn.kind === 'place' ? !!pn.label && /^(?:the|les) /i.test(pn.said || '') && String(pn.said).toLowerCase().endsWith(' ' + String(pn.label).toLowerCase()) && R.many(pn.label) : R.many(pn.name || (pn.said || '').replace(/^\S+ /, ''));
      const keep = (s) => { if (s === null || s === undefined || s === '') return null; c.held.push(curl(String(s))); return '\u0001' + (c.held.length - 1) + '\u0002'; };
      const say = (id) => { const x = id ? nm(id) : null; return !x ? null : x.kind === 'thing' || x.kind === 'feature' ? String(x.said).split(', ')[0] : x.said; };
      const full = (id) => { const x = nm(id); const first = x.kind === 'person' && x.who && x.who !== x.said && (M.said[id] === undefined || M.n - M.said[id] > 90) && !c.quiet && c.named !== id; c.named = id; return first ? x.who : x.said; };
      const foes = () => list((f.foes || []).map(say));
      const aside2 = (w) => { if (!n) return null; const p = c.pro === c.main; return put(W(w, (p ? 2 : 0) + (c.p === 3 ? 1 : 0)), { who: p ? '' : full(c.main), she: W('she', c.p) }); };
      // what the verb of the fact does, with its target: "steal from Hawi (the silver cup)"
      const act = () => { const L = B['word.act.' + f.verb]; if (!L) return f.verb || null; const x = n && !crowd ? nm(c.main).said : n ? foes() : null; if (x) return put(L[0], { x }) + (th ? ' (' + String(th.said).split(', ')[0] + ')' : ''); return th ? put(L[1], { x: String(th.said).split(', ')[0] }) : L[2]; };
      const SL = {
        who: () => (!n ? null : crowd ? foes() : c.pro === c.main ? W('she', c.p) : full(c.main)), whom: () => (!n ? null : crowd ? foes() : c.pro === c.main ? W('hm', c.p) : full(c.main)), named: () => (!n ? null : crowd ? foes() : full(c.main)), whose: () => (!n ? null : c.pro === c.main && lang === 'en' ? W('her', c.p) : R.own(crowd ? foes() : nm(c.main).said, c.p === 3)),
        she: () => (n ? W('she', c.p) : null), hm: () => (n ? W('hm', c.p) : null), her: () => (n ? W('her', c.p) : null), hers: () => (n ? W('hers', c.p) : null), self: () => (n ? W('self', c.p) : null), trade: () => (n && n.trade) || null,
        says: () => aside2('says'), asks: () => aside2('asks'), shouts: () => aside2('shouts'), thinks: () => aside2('thinks'), other: () => say(c.other), others: () => (c.other ? R.own(nm(c.other).said, false) : null), thing: () => (th ? (c.whole ? th.said : String(th.said).split(', ')[0]) : null), bare: () => (th ? String(th.bare || th.said).split(', ')[0] : null), it: () => (th ? W('it', tmany ? 1 : 0) : null), them: () => (th ? W('them', tmany ? 1 : 0) : null), its: () => (th ? W('its', tmany ? 1 : 0) : null),
        second: () => say(f.second || f.on), tool: () => say(f.tool), place: () => (pl ? say(pl) : null), toward: () => say(f.toward), here: () => (view.place ? view.place.said : say(f.place)), from: () => say(f.from), to: () => say(typeof f.to === 'string' ? f.to : null), room: () => (view.room ? view.room.said : null),
        job: () => (f.thread ? say(f.thread) : null), giver: () => { const t = f.thread && names[f.thread]; return t && t.giver ? say(t.giver) : null; }, power: () => say(f.power || (n && n.kind === 'power' ? c.main : null)),
        text: () => { if (!f.text || c.mute) return null; c.texted = true; return keep(f.text); }, does: () => { if (!f.text) return null; c.texted = true; return keep(low(String(f.text).replace(W('lead') ? new RegExp(W('lead')) : /^$/, ''))); }, words: () => { if (!f.words) return null; c.worded = true; const w = up(String(f.words).trim()); return keep(/[.!?…]$/.test(w) ? w : w + '.'); }, use: () => keep(f.use), reason: () => keep(typeof f.why === 'string' && f.why.length > 14 ? f.why : null), sign: () => keep(f.sign), about: () => (typeof f.about === 'string' ? say(f.about) : null), way: () => { const w = f.way || (f.k === 'told' || f.k === 'find' ? f.dir : null); return w ? W('dir.' + w, 0) || w : null; }, tie: () => f.tie || null, as: () => f.as || null, safe: () => { if (!f.safe) return null; c.saved = true; return f.safe; }, cue: () => keep(soft(f.cue || f.text)), bond: () => { if (!f.text) return null; c.texted = true; return keep(soft(f.text)); }, doing: () => keep(f.doing), helper: () => (c.helper && !nm(c.helper).none ? say(c.helper) : null), onday: () => (f.day && c.since !== 0 ? (f.day <= (B['word.ordinal'] || []).length ? put(W('onday', 0), { n: W('ordinal', f.day - 1) }) : put(W('onday', 1), { n: String(f.day) })) : null),
        after: () => (!c.since ? null : c.since === 1 ? W('after', 0) : put(W('after', 1), { days: days(c.since) })), ways: () => (Array.isArray(f.ways) && f.ways.length ? list(f.ways.map(String)) : null), options: () => (Array.isArray(f.options) && f.options.length ? list(f.options.map((o) => o.label || o)) : null),
        n: () => (typeof f.n === 'number' ? numb(f.n) : null), c: () => (c.count ? numb(c.count) : null), cth: () => (c.count ? ordinal(c.count) : null), num: () => { if (typeof f.n !== 'number') return null; c.counted = true; return String(Math.abs(f.n)); }, total: () => (typeof f.total === 'number' ? numb(f.total) : null), need: () => (typeof f.need === 'number' ? numb(f.need) : null), coins: () => { const v = f.n !== undefined && f.k !== 'thread_done' ? f.n : f.price || (f.reward && f.reward.coins); return v ? money(v, view) : null; }, coin: () => coin(view, 2),
        days: () => (f.days ? days(f.days) : null), time: () => (f.time || f.hours ? time(f.time || f.hours * 60) : null), ransom: () => (f.price ? money(f.price, view) : null), of: () => (typeof f.of === 'number' ? numb(f.of) : null), have: () => (typeof f.have === 'number' ? numb(f.have) : null), want: () => { const L = B['word.want.' + f.want]; return L ? put(L[0], { x: f.want === 'toll' ? money(f.toll || 0, view) : th ? th.said : '' }) : null; }, act, left: () => (typeof f.left === 'number' ? (f.k === 'road' ? days(f.left / 2) : days(f.left)) : null), step: () => (typeof f.step === 'number' ? numb(f.step) : null), level: () => (typeof f.n === 'number' ? String(f.n) : null), points: () => (f.points ? numb(f.points) : null),
        ago: () => { const o = c.of; if (!o || o.day === undefined || f.day === undefined) return null; const d = f.day - o.day, L = B['word.ago']; return d <= 0 ? L[0] : d === 1 ? L[1] : put(L[2], { n: numb(d) }); },
        hp: () => (f.hp === undefined ? null : String(f.hp)), max: () => (f.hpMax === undefined ? null : String(f.hpMax)), weather: () => keep((f.weather && f.weather.text) || null), part: () => (part ? W('part.' + part, 0) : null), day: () => (f.day === undefined ? null : String(f.day)), dir: () => (f.dir ? W('dir.' + f.dir, 0) || f.dir : null), road: () => (c.flags.has('pathless') ? null : f.road || null),
        mark: () => f.mark || null, score: () => (f.roll && f.roll.score) || f.score || null, build: () => (f.roll && f.roll.build) || null, topic: () => (f.topic ? String(f.topic.said || say(f.topic.id)).split(', ')[0] : null), reward: () => keep(!f.reward ? null : typeof f.reward === 'string' ? f.reward : f.reward.text), foes,
        land: () => (f.land ? f.land.name : null), meaning: () => (f.land ? f.land.meaning : null), landtext: () => keep(f.land && f.land.text), history: () => keep(f.history), instead: () => f.instead || null, name: () => c.name || f.name || f.short || f.ability || null, verb: () => f.verb || null, carry: () => (c.carry ? keep(c.carry) : null), label: () => f.label || null, did: () => { const l = c.of && c.of.label; return l && lang === 'en' && !/:|^do it|^(?:talk|speak|fight|look|go|wait|listen)\b/.test(l) && words(l).length <= 11 ? keep(l.replace(/\b(\d+)\b/g, (a, q) => (q < 21 ? numb(+q) : q))) : null; },
        cost: () => { const L = (f.cost || []).map((x) => costs(x, names, view)).filter(Boolean); return L.length ? list(L) : null; }
      };
      c.get = (k) => {
        if (k.indexOf('|') >= 0) { const m = /^(?:([a-z]):)?([^|]*)\|(.*)$/.exec(k); if (!m) return null; const w = m[1]; return (w === 't' ? tmany : w === 'n' ? Math.abs(f.n) !== 1 : w === 'p' ? pmany : w === 'o' ? false : c.p === 3) ? m[3] : m[2]; }
        const m = /^(a|the|up|low):(.+)$/.exec(k); if (m && B['word.era.' + m[2]]) { const t = W('era.' + m[2], F.has('e1') ? 0 : F.has('e3') ? 2 : 1).split('|'); return t[m[1] === 'a' ? 1 : 0]; } if (k === 'a:coin') return coin(view, 3); if (m && m[1] === 'a') { if (m[2] !== 'thing' || !th) return null; const b = String(th.bare || th.said).split(', ')[0]; if (th.a) return String(th.a).split(', ')[0]; if (tmany || (B['word.noarticle'] || []).indexOf(b.split(' ')[0]) >= 0) return b; return W('a', R.a(b)) + b; }
        if (m) { const v = c.get(m[2]); return v === null ? null : m[1] === 'up' ? up(v) : m[1] === 'low' ? low(v) : v; }
        return SL[k] ? SL[k]() : null;
      };
      c.nm = nm; c.part = part; c.names = names; return c;
    }
    function costs(x, names, view) {
      const L = B['word.cost.' + x.k]; if (!L) return null; const nn = (id) => (id ? nameOf(names, id, view).said : '');
      return put(L[0], { n: x.n === undefined ? '' : numb(x.n), coins: x.k === 'coins' ? money(x.n || 0, view) : '', time: x.min ? time(x.min) : '', thing: nn(x.id), who: nn(x.who), place: nn(x.place), mark: x.name || '', power: nn(x.power), days: x.n ? days(x.n) : '' });
    }

    /* ---- picking and filling ---- */
    const holds = (l, c) => l.c.every((k) => k.any.some((a) => c.flags.has(a)) !== k.not);
    const open = (l, c) => l.need.every((k) => { if (k in c.cache) return c.cache[k]; const t = c.texted, w = c.worded, u = c.counted, h = c.held.length, e = c.saved, d = c.named; const v = c.get(k); c.texted = t; c.worded = w; c.counted = u; c.held.length = h; c.saved = e; c.named = d; return (c.cache[k] = v !== null && v !== undefined && v !== ''); });
    function fillIn(s, c) { let ok = true; const r = s.replace(/\{([^{}]+)\}/g, (a, k) => { const v = c.get(k); if (v === null || v === undefined || v === '') { ok = false; return ''; } return v; }); return ok ? r : null; }
    function caps(s) { return s.replace(/^([“"«(\s]*)([a-zà-ÿœ])/, (a, p, l) => p + l.toUpperCase()).replace(/((?:[.!?]|\.[”"’»)]|\u0002[”"’»)]?)\s+[“"«(]*)([a-zà-ÿœ])/g, (a, p, l) => p + l.toUpperCase()); }
    function fill(s, c) {
      let r = s.replace(/<([^<>]*)>/g, (a, x) => { const h = c.held.length, v = fillIn(x, c); if (v === null) c.held.length = h; return v === null ? '' : v; }); r = fillIn(r, c); if (r === null) return null;
      return caps(R.fix(r)).replace(/([“«]\s?)?\u0001(\d+)\u0002/g, (a, q, i) => (q || '') + (q ? inner(c.held[+i]) : c.held[+i])).replace(/ {2,}/g, ' ').trim();
    }
    function pick(c, keys, tag, quiet, every) {
      let pool = [], rest = [];
      for (const kk of keys) { const k = Array.isArray(kk) ? kk[0] : kk, w = Array.isArray(kk) ? kk[1] : 1, L = B[k]; if (!L) continue; for (let i = 0; i < L.length; i++) { const l = read(L[i]); if (c.only && !l.c.some((x) => !x.not && x.any.indexOf(c.only) >= 0)) continue; if (holds(l, c) && open(l, c)) pool.push({ l, id: k + '#' + i, w: w * (l.c.length ? 3 : 1) }); } }
      if (!pool.length) return null;
      if (!quiet) {
        const old = pool; const fresh0 = pool.filter((p) => when(p.id) === undefined); pool = fresh0; const ago = (p) => (when(p.id) === undefined ? -1 : when(p.id));
        // every line of the list has been told in this land: better silent than twice, where the list may be silent; else the ones that were told longest ago
        if (!pool.length) { if (HUSH.has(keys[0]) && !c.must) { c.hushed = true; return null; } pool = old.slice().sort((a, b) => when(a.id) - when(b.id)).slice(0, Math.max(1, Math.ceil(old.length / 4))); c.again = true; }
        const first = pool; rest = old.filter((p) => first.indexOf(p) < 0).sort((a, b) => ago(a) - ago(b));
        const o = M.open; let q = pool.filter((p) => o.indexOf(p.l.open) < 0); if (q.length) pool = q;
        if (o.length > 1 && o[0].split(' ')[0] === o[1].split(' ')[0]) { q = pool.filter((p) => p.l.one !== o[0].split(' ')[0]); if (q.length > 1 || (q.length && pool.length < 4)) pool = q; }
      }
      const total = pool.reduce((s, p) => s + p.w, 0); let r = draw(c.seed, tag, total), at = 0; while (r >= pool[at].w) { r -= pool[at].w; at++; }
      if (every) { const L = [pool[at]].concat(pool.slice(at + 1), pool.slice(0, at)); rest.forEach((p) => { if (L.indexOf(p) < 0) L.push(p); }); return L; }
      return pool[at];
    }
    // one piece of telling: a line, and the sentence of the land when the line did not place it
    function piece(c, keys, o) {
      o = o || {}; const tag = 'tell:' + c.f.turn + ':' + c.i + ':' + keys.map((k) => (Array.isArray(k) ? k[0] : k)).join('+'), L = pick(c, keys, tag, false, true); if (!L) return null;
      // the first line of them whose sentences have not been told in this land
      const st = () => [c.texted, c.worded, c.counted, c.held.length, c.saved, c.named], back = (z) => { c.texted = z[0]; c.worded = z[1]; c.counted = z[2]; c.held.length = z[3]; c.saved = z[4]; c.named = z[5]; };
      let p = null, t = null, was = null; const k0 = Array.isArray(keys[0]) ? keys[0][0] : keys[0];
      for (const q of L) { const z = st(), u = fill(q.l.s, c); if (u === null) { back(z); continue; } if (!twice(u)) { p = q; t = u; break; } if (!was) was = q; back(z); }
      if (!p && was) {
        // every line of it would be a sentence told before: count, where the teller has counted; be silent, where the list may be; else the oldest comes back
        const key = CNT[k0] && M.whole ? CNT[k0](c.f) : null, n = key ? M.cnt[key] || 0 : 0, C = B['count.' + k0];
        if (n >= 2 && C && (c.must || !HUSH.has(k0) || far('count', 5))) { const cc = c.count; c.count = n; const Q = C.map((x, i) => ({ l: read(x), id: 'count.' + k0 + '#' + i })).sort((a, b) => (when(a.id) === undefined ? -1 : when(a.id)) - (when(b.id) === undefined ? -1 : when(b.id))); for (const q of Q) { const z = st(), u = fill(q.l.s, c); if (u !== null && !twice(u)) { p = q; t = u; break; } back(z); } if (!p) c.count = cc; }
        if (!p) { if (HUSH.has(k0) && !c.must) { c.hushed = true; return null; } p = was; t = fill(p.l.s, c); if (t === null) return null; if (opt.again) opt.again.push(p.id); }
      }
      if (!p) return null; keepAll(t);
      if (opt.trace) opt.trace.push([p.id, M.n]); use(p.id); M.open.unshift(p.l.open); M.open.length = Math.min(M.open.length, 2); if (c.named && c.nm(c.named).kind === 'person') M.said[c.named] = M.n;
      return { t, main: c.main, keys: p.id };
    }
    const quote = (s) => put(W('quote'), { text: inner(curl(s)) });
    const heard = (s, far) => { const h = M.txt[hash(s)]; return h !== undefined && (far === undefined || M.n - h < far); };
    // every sentence of five words or more that has been told in this land
    const long = (t) => String(t).split(/(?<=[.!?][”"]?)\s+/).filter((x) => x.split(' ').length >= 5).map((x) => hash(x).toString(36));
    const twice = (t) => long(t).some((h) => M.all[h] === 1);
    const keepAll = (t) => { long(t).forEach((h) => { if (M.all[h] !== 1) { M.all[h] = 1; M.alln = (M.alln || 0) + 1; } }); if (M.alln > 9000) { M.all = {}; M.alln = 0; } };
    const sift = (t) => String(t).split(/(?<=[.!?][”"]?)\s+/).filter((x) => x.split(' ').length < 5 || M.all[hash(x).toString(36)] !== 1).join(' ');
    // what the teller counts, one subject at a time, from the first step of the land
    const CNT = { 'arrive.room_again': (f) => 'v|' + f.place, 'arrive.room_short': (f) => 'v|' + f.place, 'arrive.again': (f) => 'v|' + f.place, 'greet.again': (f) => 'g|' + f.whom, 'done.talk': (f) => (f.verb === 'leave' && f.whom ? 'b|' + f.whom : null), 'rest.camp': () => 'camp', nothing_here: (f) => 'n|' + (f.thing || f.place), 'look.place': (f) => (f.place ? 'l|' + f.place : null), 'leave.out': (f) => 'o|' + f.place };
    function tick(f) {
      if (f.k === 'begin') { M.whole = 1; M.cnt = {}; return; } let k = null;
      if ((f.k === 'room' || f.k === 'arrive') && !f.through) k = 'v|' + f.place; else if (f.k === 'greet') k = 'g|' + f.whom; else if (f.k === 'done' && f.verb === 'leave' && f.whom) k = 'b|' + f.whom; else if (f.k === 'rest' && f.how === 'camp') k = 'camp';
      else if (f.k === 'nothing_here') k = 'n|' + (f.thing || f.place); else if (f.k === 'look' && f.place && f.how !== 'ways') k = 'l|' + f.place; else if (f.k === 'leave' && f.how === 'out') k = 'o|' + f.place; if (k) M.cnt[k] = (M.cnt[k] || 0) + 1;
    }
    const hear = (s) => { M.txt[hash(s)] = M.n; };

    // not again so soon: true when the last time is n facts away, and then it is now
    const far = (k, n) => { if (M.gap[k] !== undefined && M.n - M.gap[k] < n) return false; M.gap[k] = M.n; return true; };
    // the teller keeps count of what you do, and now and then says so, in brackets. Every number is true
    const COUNTS = { again: 3, road: 4, camp: 2, leave: 4, ask: 4, lie: 2, steal: 2, climb: 2, sneak: 2, force: 3, miss: 3, hit: 3, struck: 3, yes: 2, done: 2, no: 3, fell: 2, run: 2, one: 2, twenty: 1, nothing: 3, take: 3, place: 3, night: 2, dark: 3 };
    function countOf(f) {
      const L = [], r = f.roll; if (/^(room|arrive)$/.test(f.k) && f.first === false && (f.k === 'room' || /^r:/.test(f.place || ''))) L.push('again'); if (f.k === 'room' && f.light === 'dark' && f.first !== false) L.push('dark'); if (f.k === 'road' && f.how === 'there') L.push('road'); if (f.k === 'arrive' && f.first !== false && !/^r:/.test(f.place || '')) L.push('place');
      if (f.k === 'rest') { if (f.how === 'camp') L.push('camp'); if (f.how !== 'short') L.push('night'); } if (f.k === 'done' && f.how === 'leave') L.push('leave'); if (f.k === 'ask' && f.how === 'about') L.push('ask');
      if (f.k === 'try') { if (/^(lie|steal|climb|sneak)$/.test(f.verb)) L.push(f.verb); if ((f.fam || FAMILY[f.verb]) === 'force') L.push('force'); if (/^(flee|run)$/.test(f.verb)) L.push('run'); }
      if (f.k === 'blow' && !f.who) L.push(/^win/.test(f.out || '') || f.how === 'hit' ? 'hit' : 'miss'); if (f.k === 'blow' && !f.who && f.fell) L.push('fell'); if (f.k === 'hurt' && f.how === 'blow') L.push('struck');
      if (f.k === 'thread_taken') L.push('yes'); if (f.k === 'thread_done') L.push('done'); if (f.k === 'refuse') L.push('no'); if (f.k === 'nothing_here') L.push('nothing'); if (f.k === 'take' && f.how === 'taken') L.push('take'); if (r && r.nat === 1) L.push('one'); if (r && r.nat === 20) L.push('twenty'); return L;
    }
    const CALMK = /^(danger|fight_begin|death|down|end|captured|scene|warning)$/;
    function aside(L, view, seed) {                 // at most one, and not soon again; never in a fight's worst moment
      const now = []; L.forEach((f) => countOf(f).forEach((k) => { M.tally[k] = (M.tally[k] || 0) + 1; if (now.indexOf(k) < 0) now.push(k); }));
      if (!B['teller.count'] || M.n - M.aside < 24 || L.some((f) => CALMK.test(f.k)) || (view.foes || []).length) return null;
      const f = L[L.length - 1], c = moment(f, view, { i: 'aside', seed, quiet: true }), ripe = now.filter((k) => M.tally[k] >= COUNTS[k]); let p = null; c.main = null;
      if (ripe.length) { const k = ripe.sort((a, b) => M.tally[b] / COUNTS[b] - M.tally[a] / COUNTS[a])[draw(seed, 'aside:' + f.turn, Math.min(2, ripe.length))]; c.flags.add('=n_' + k); c.count = M.tally[k]; c.only = '=n_' + k; p = piece(c, ['teller.count']); c.only = null; }
      if (!p && draw(seed, 'aside any:' + f.turn, 3) === 0) p = piece(c, ['teller.any']); if (p) { M.aside = M.n; p.k = 'teller'; p.brk = true; p.main = null; p.tone = 'teller'; } return p;
    }

    /* ---- what each kind of fact says ---- */
    function speak(f, c) {
      const k = f.k, h0 = f.how, same = SAME[k] && SAME[k][h0], how = same || h0, out = [];
      const T = (key, o) => { const b = c.flags.has('boat') && 'boat.' + key.replace(/^(?:road_event|road)\./, '').replace(/^leave\.road$/, 'leave').replace(/^look\.road$/, 'look'); const p = (b && /^(?:road_event|road|leave|look)\./.test(key) && B[b] && piece(c, [b], o)) || piece(c, [key], o); if (p) out.push(p); return p; };
      const raw = (s, o) => { const again = !!(o && o.again); if (!s) return null; const before = heard(s); if (before && !again) return null; hear(s); let t = curl(s); if (!before && twice(t)) { const whole = !!(o && o.whole), u = /[“”"]/.test(t) ? '' : sift(t); if (u && (!whole || u.split(' ').length >= 4)) t = u; else if (!whole) return null; } if (before && opt.asked) opt.asked.push(t); keepAll(t); const p = Object.assign({ t, main: null, land: true }, o); out.push(p); return p; };
      // the same refusal or greeting is not quoted twice; what the player asks to see again is shown again after a while
      const asked = /^(told|read|detail|look)$/.test(k); if (f.text && /^(refuse|greet)$/.test(k) && heard(f.text)) { c.mute = true; c.texted = true; } if (f.text && k !== 'told' && asked && heard(f.text, 9)) { c.same = true; c.flags.add('again'); }
      const last = () => { if (!f.text || c.same) return; if (c.texted) { if (!c.mute) hear(f.text); } else { c.texted = true; if (SPOKEN.test(k + (how ? '.' + how : ''))) { const before = heard(f.text), t = quote(f.text); hear(f.text); if (before && opt.asked) opt.asked.push(t); keepAll(t); out.push({ t, main: null, land: true }); } else raw(f.text, { again: asked }); } };
      const step = (o) => { if (out.length) out[out.length - 1] = Object.assign(out[out.length - 1], o); return out; };
      switch (k) {
        case 'chapter': { const p = { t: curl(f.text), main: null, land: true, tone: 'chapter', brk: true }; out.push(p); return out; }
        case 'guide': { const p = { t: curl(f.text), main: null, land: true, tone: 'guide', brk: true }; out.push(p); return out; }
        case 'begin': {
          raw(f.text); if (f.speakText) { raw(f.speakText); if (f.speak) M.said[f.speak] = M.n; } if (f.grab) { const d = moment(Object.assign({}, f, { thing: f.grab }), c.view, { i: c.i, seed: c.seed, quiet: true }), p = piece(d, ['begin.grab']); if (p) out.push(p); }
          if (f.goText) raw(f.goText); if (f.gift) raw(f.gift); if (f.land) { const p = T('begin.land'); if (p) p.brk = true; } return out;
        }
        case 'arrive': {
          const room = c.flags.has('room'), first = f.first !== false; if (f.through && !room) { T('arrive.through'); return out; } T(room ? (first ? 'arrive.room' : far('room', 9) || !B['arrive.room_short'] ? 'arrive.room_again' : 'arrive.room_short') : first ? 'arrive.first' : 'arrive.again'); if (f.text && !raw(f.text, { again: false }) && first && !room && heard(f.text)) T('arrive.told'); if (room) return out;
          if (f.happening && f.happening.look) { raw(f.happening.look, { brk: true, tone: 'sign' }); if (f.happening.say && !heard(f.happening.say)) { hear(f.happening.say); const d = moment(Object.assign({}, f, { text: f.happening.say }), c.view, { i: c.i, seed: c.seed }), p = piece(d, ['arrive.say']); if (p) { out.push(p); if (!d.texted) out.push({ t: quote(f.happening.say), main: null, land: true }); } } }
          const more = ['trouble', 'custom', 'sight', 'smell'].filter((x) => f[x] && !heard(f[x])), n = f.happening ? 1 : 2, got = []; while (more.length && got.length < n) got.push(more.splice(draw(c.seed, 'tell:' + f.turn + ':' + c.i + ':more' + got.length, more.length), 1)[0]);
          got.forEach((x, q) => raw(f[x], q ? null : { brk: true })); if (f.fallen) T('arrive.fallen'); else if (f.empty) T('arrive.empty'); return out;
        }
        case 'warning': if (!raw(f.text, { again: false, tone: f.bad ? 'danger' : 'land' })) T('warning.known'); if (f.bad >= 2 || (f.bad && draw(c.seed, 'tell:' + f.turn + ':' + c.i + ':warning', 2) === 0)) T(f.bad >= 2 ? 'warning.high' : 'warning.even'); return out;
        case 'fight_say': raw(f.text, { again: true }); return step({ roll: f.roll && f.roll.me ? f.roll : null, out: f.out || null });
        case 'enter': T('enter.' + (f.again ? 'again' : how === 'main' ? 'main' : 'other')); raw(f.text); return out;
        case 'room': T(f.first === false ? (far('room', 9) || !B['arrive.room_short'] ? 'arrive.room_again' : 'arrive.room_short') : 'arrive.room'); if (f.text) raw(f.text, { again: false }); else if (f.light === 'dark' && far('dark', 14)) T('room.dark'); if (f.goal && f.first !== false) T('room.goal'); return out;
        case 'road_event': T('road_event.' + how); last(); return out;
        case 'scene': { if (f.step === 'after' || (f.step === 'opens' && draw(c.seed, 'tell:' + f.turn + ':' + c.i + ':scene', 2) === 0)) T('scene.' + f.step); if (f.step === 'ends' && c.tried) { const w = because(c.tried, c, c.tried.out); if (w) out.push(w); } raw(f.text, { again: true, whole: true }); return out; }
        case 'look': { if (how === 'ways' && f.text) { T('look.road'); if (!heard(f.text)) { T('frame.danger'); hear(f.text); } return out; } const p = T('look.' + (GRID.look.indexOf(how) >= 0 ? how : 'place')); if (f.text) last(); else if (f.safe && !c.saved) { const q = T('frame.safe'); if (!q && !p) raw(f.safe); } return out; }
        case 'detail': T(f.whom ? 'detail.person' : 'detail.thing'); last(); if (f.use && !c.same) raw(f.use, { again: true }); return out;
        case 'weather': T(how === 'part' && c.part ? 'weather.' + c.part : 'weather.turns'); return out;
        case 'try': case 'odd': {
          const fam = f.fam || FAMILY[f.verb] || 'wits', o = f.out || 'win', w = because(f, c, o); if (w) out.push(w);
          if (f.text) { raw(R.you(f.text, B), { again: false }); hear(f.text); c.texted = true; T('way.' + o); } else T(k === 'odd' ? 'odd.' + o : 'try.' + fam + '.' + o); return step({ roll: f.roll || null, out: o });
        }
        case 'done': if (f.how && B['done.' + f.how]) T('done.' + f.how); else T('done.' + (f.fam || FAMILY[f.verb] || 'gear')); if (f.text) { if (f.how === 'betray' || f.verb === 'help') raw(f.text); else last(); } return out;
        case 'greet': T(f.again ? 'greet.again' : 'greet.first'); last(); return out;
        case 'lie_found': T(f.who && !f.mine ? 'lie_found.them' : 'lie_found.you'); if (f.who && !f.mine) last(); return out;
        case 'mood': T(f.to >= f.from ? 'mood.up' : 'mood.down'); return out;
        case 'fear': T('fear.' + (how || 'touched')); if (how !== 'answered' && f.text && !c.texted) { const t = fill('{who} {does}', c); if (t) out.push({ t: /[.!?]$/.test(t) ? t : t + '.', main: c.main, land: true }); } return out;
        case 'news': T('news.' + how); if (f.tie && c.other) T('frame.tie'); last(); return out;
        case 'thread_heard': { T('thread_heard.' + (GRID.thread_heard.indexOf(how) >= 0 ? how : 'asked')); last(); raw(f.why); if (f.reward) T('frame.reward'); if (f.days) T('frame.days'); return out; }
        case 'thread_taken': T('thread_taken'); if (f.place && f.dir) T('frame.where'); return out;
        case 'thread_step': { const h = GRID.thread_step.indexOf(f.step) >= 0 ? f.step : 'there'; T('thread_step.' + h); if (h !== 'shut') last(); if (f.warned) T('frame.warned'); return out; }
        case 'stake': T('stake.' + how); if (f.text) raw(f.text); return out;
        case 'thread_done': T('thread_done.' + (GRID.thread_done.indexOf(how) >= 0 ? how : 'brought')); last(); if (f.reward && f.reward.text) T(f.reward.coins ? 'reward.coins' : 'reward.other'); return out;
        case 'thread_lapsed': case 'thread_failed': T(k + (k === 'thread_failed' ? '.' + (GRID.thread_failed.indexOf(how) >= 0 ? how : 'lost') : '')); if (f.text) raw(f.text); return out;
        case 'story_end': T('story_end.' + how); raw(f.text); if (f.first) raw(f.first); if (f.cost) raw(f.cost); return out;
        case 'power_step': { if (how !== 'broken' && how !== 'delayed' && f.seen === false) { T('power_step.far'); raw(f.sign); return out; } T('power_step.' + (how || 'done')); if (how !== 'broken') { last(); raw(f.sign); } if (how === 'delayed' && f.n) T('frame.delay'); return out; }
        case 'happening': T('happening.' + (how || 'now')); last(); return out;
        case 'foe': { T('foe.' + (GRID.foe.indexOf(how) >= 0 ? how : 'waits')); if (f.doing) raw(f.doing); if (f.text) raw(f.text); if (f.need) raw(f.need); if (f.want) T('foe.want'); return out; }
        case 'blow': { const mine = !f.who, hit = mine ? (how === 'hit' && f.ability ? 'ability' : B['blow.' + how] ? how : /^win/.test(f.out || '') ? 'hit' : 'miss') : how === 'miss' || how === 'answer' ? 'missed' : 'struck'; T('blow.' + hit); if (f.n > 0 && !c.counted) T(mine ? 'frame.harm_them' : 'frame.harm_you'); if (f.fell && mine) T('blow.fell'); return out.length ? (out[0].roll = f.roll || null, out[0].out = f.roll ? f.out : null, out) : out; }
        case 'recall': recall(f, c, out); return out;
        case 'blocked': T('blocked'); if (f.text) raw(f.text, { again: true }); if (f.ways && f.ways.length) T(f.thread ? 'frame.ways_job' : 'frame.ways'); return out;
        case 'saved': case 'captured': T(k + '.' + (GRID[k].indexOf(how) >= 0 ? how : GRID[k][0])); if (f.text) raw(f.text); if (f.cost && f.cost.length) T('frame.cost'); return out;
        case 'rumour': T(f.who ? 'rumour.told' : 'rumour'); last(); return out;
        case 'told': { const h = GRID.told.indexOf(how) >= 0 ? how : 'tell'; const where = !f.text && (h === 'place' || h === 'direction'); T(where ? (f.place || h === 'direction' || f.way ? 'told.where' : 'told.nothing') : 'told.' + h); if (h === 'fear' && f.text) { T('frame.cue_about') || T('frame.cue'); c.texted = true; } last(); if (h === 'place' && f.text && f.way) T('frame.way'); if (f.sure && draw(c.seed, 'tell:' + f.turn + ':' + c.i + ':sure', 3) === 0) T('frame.sure'); return out; }
        case 'secret': T('secret.' + how); return out;
        case 'find': { T('find.' + (GRID.find.indexOf(how) >= 0 ? how : 'thing')); if (how === 'fear' && f.text) T('frame.cue'); else if (how === 'bond' && f.text) T('frame.bond'); else last(); return out; }
        case 'impossible': T('impossible.' + (GRID.impossible.indexOf(f.why) >= 0 ? f.why : 'no_sense')); if (f.instead) T('frame.instead'); return out;
        case 'count': T('count.' + (c.flags.has('good') ? 'good' : 'bad')); return step({ roll: f.roll || null, out: c.flags.has('good') ? 'win' : 'loss' });
        case 'ability': T('ability.' + (GRID.ability.indexOf(how) >= 0 ? how : 'edge')); return out;
        case 'marks': T('marks.' + (f.n > 2 ? 'many' : f.n ? 'few' : 'none')); return out;
        case 'rest': T('rest.' + (f.bed && how === 'night' ? 'own' : how)); return out;
        default: { const g = GRID[k]; if (!g) { if (!T(k)) out.push({ t: f.text || plain(f, c.view), main: null }); return out; } T(g.length ? k + '.' + (g.indexOf(how) >= 0 ? how : g[0]) : k); last(); if (k === 'chase' && out[0]) { out[0].roll = f.roll || null; out[0].out = f.roll ? f.out || (f.roll.win ? 'win' : 'loss') : null; } if (!out.length && !c.hushed) out.push({ t: plain(f, c.view), main: null }); return out; }
      }
    }
    // what turned the roll, when it is worth a sentence: a help for a win, a hindrance for a loss
    const TELLING = { help: 9, secret: 9, fear: 9, edge: 8, home: 7, scene: 7, ability: 7, tool: 6, fright: 6, mood: 4, armour: 4, dark: 4, weather: 4, tired: 4, weak: 4, untrained: 3, repeat: 3, fits: 3 };
    function because(f, c, o) {
      const L = (f.roll && Array.isArray(f.roll.why) ? f.roll.why : []).filter((r) => r && TELLING[r.k] && !!r.bad === !/^win/.test(o) && !(r.k === 'help' && (!r.id || r.id === f.whom))); if (!L.length) return null;
      L.sort((a, b) => TELLING[b.k] - TELLING[a.k]); const r = L[0]; if (draw(c.seed, 'tell:' + f.turn + ':' + c.i + ':because', 10) >= TELLING[r.k]) return null;
      const m = moment(f, c.view, { i: c.i + 'b', seed: c.seed, pro: c.pro, flag: ['=' + r.k, r.bad ? 'bad' : 'good'], helper: r.id || null, name: r.name || null, only: r.bad && (B['because.' + r.k] || []).some((x) => /^\[(?:[^\]]* )?bad[ \]]/.test(x)) ? 'bad' : null }); return piece(m, ['because.' + r.k]);
    }

    /* ---- memory: an earlier deed comes back ---- */
    const STRONG = { steal: 3, lie_found: 3, thread_done: 4, thread_failed: 2, thread_lapsed: 2, saved: 4, captured: 4, promise: 2, fight_end: 3, give: 2, hurt: 1, follow: 2, burn: 2, lie_told: 1, seen: 2, trap: 1, death: 5, down: 3, rest: 0 };
    const DEED = { thread_failed: 'failed', thread_lapsed: 'failed', left: 'left', spare: 'spared', talked: 'spared', foe: 'talk', give: 'gift', take: 'steal', lie_found: 'lie', lie_told: 'lie', lie: 'covered', saved: 'saved', captured: 'captured', burn: 'burn', seen: 'seen', chase: 'seen', hurt: 'hurt', trap: 'hurt', down: 'hurt', help: 'helped', mend: 'mended', craft: 'repaired', break: 'broke', bond: 'bond', own: 'owned', silent: 'silent', betray: 'betrayed',
      refuse: 'refused', haunt: 'haunt', attack: 'attacked', free: 'freed', try: 'did', odd: 'did', scene: 'did', write: 'did', deep: 'deep', find: 'found', story_end: 'ended', meet: 'talk', greet: 'talk', told: 'talk' };
    function deed(o) {
      if (!o) return 'other'; const h = o.how; switch (o.k) { case 'promise': return h === 'broken' ? 'broken' : h === 'kept' ? 'kept' : 'promise'; case 'thread_done': return h === 'kept' || h === 'sold' ? 'betrayed' : 'helped'; case 'fight_end': case 'fight': return /^(?:spared|talked|yielded|fed|avoided)$/.test(h) ? 'spared' : h === 'won' || h === 'driven' ? 'beaten' : 'fled';
        case 'kill': return h === 'yielded' ? 'killed' : 'beaten'; case 'steal': return h === 'caught' ? 'seen' : 'steal'; case 'follow': return h === 'leaves' ? 'parted' : 'friend'; case 'fear': return h === 'answered' ? 'calmed' : 'scared'; case 'secret': return h === 'kept' ? 'quiet' : 'blabbed'; case 'deal': return h === 'crook' ? 'crook' : 'bargain'; default: return DEED[o.k] || 'other'; }
    }
    function recall(f, c, out) {
      const o = f.of || {}, why = f.how === 'song' ? 'song' : f.why || (o.whom || o.who ? 'person' : 'place'), told = /^(?:fame|song)$/.test(why), of = f.whom || o.whom || o.who, g = Object.assign({}, f, { who: told ? f.who : undefined, whom: told && of === f.who ? undefined : of, second: !told && f.who !== of ? f.who : undefined, thing: f.thing || (o.thing !== 'coins' ? o.thing : undefined), place: f.place || o.place, thread: f.thread || o.thread });
      const m = moment(g, c.view, { i: c.i, seed: c.seed, of: o, pro: c.pro, flag: ['=' + deed(o)].concat(o.out ? (/^win|done/.test(o.out) ? 'won' : 'lost') : []) }), p = piece(m, ['recall.' + why]) || piece(m, ['recall.' + (why === 'spared' ? 'person' : 'place')]); if (p) out.push(p); if (f.text && !m.texted) out.push({ t: curl(f.text), main: null, land: true }); c.main = m.main;
    }
    function remember(f) { const w = STRONG[f.k]; if (!w) return; const o = { k: f.k, turn: f.turn, day: f.day, how: f.how, thing: f.thing, place: f.place, thread: f.thread, w, n: M.n }; for (const id of [f.whom, f.who, f.by].concat(f.foes || [])) if (id && /^[nfb]:/.test(id)) { const e = M.met[id]; if (!e || e.w <= w) M.met[id] = Object.assign({ id }, o); } }
    function callback(f, view, i, seed, told) {      // a name from an earlier strong moment
      if (!/^(meet|greet|visitor|road_event|foe)$/.test(f.k)) return null; const id = f.whom || f.who, e = id && M.met[id]; if (!e || M.n - e.n < 25 || told.has(id) || (M.called[id] !== undefined && M.n - M.called[id] < 60)) return null;
      const c = moment({ k: 'recall', turn: f.turn, day: f.day, min: f.min, names: f.names, whom: id, thing: f.names && f.names[e.thing] ? e.thing : undefined, thread: e.thread, why: 'person' }, view, { i: i + 'c', seed, of: e, pro: id }); c.flags.add('=' + deed(e)); const p = piece(c, ['recall.person']); if (p) { M.called[id] = M.n; p.tone = 'memory'; } return p;
    }

    /* ---- one move, told ---- */
    function plan(L, deep) {                                 // what is said twice is said once
      const S = L.map((f) => ({ f, off: false, soft: !!f.min5, small: SMALL[f.k] || (f.min5 ? 4 : 0) })), kinds = L.map((f) => f.k), next = (i, k) => kinds.indexOf(k, i + 1);
      S.forEach((s, i) => {
        const f = s.f, prev = i ? S[i - 1].f : null, tried = L.slice(0, i).reverse().find((x) => x.k === 'try' || x.k === 'odd'), won = tried && /^win/.test(tried.out || '');
        if (f.k === 'ask' && L.length > 3) s.off = true;
        if (f.k === 'search' && tried) s.off = true;
        if (f.k === 'open' && won && /^(force|craft)$/.test(tried.fam)) s.off = true;
        if ((f.k === 'craft' || (f.k === 'burn' && tried && tried.fam === 'fire')) && won && tried.thing === f.thing) s.off = true;
        if (f.k === 'sneak' && tried && tried.fam === 'sneak') s.off = true;
        if (f.k === 'chase' && f.how !== 'begins' && tried && tried.fam === 'run') S.find((x) => x.f === tried).off = true;
        if ((f.k === 'lie_told' || f.k === 'say') && tried && tried.whom === f.whom) { if (f.words && f.k === 'lie_told') { const q = S.find((x) => x.f === tried); q.off = true; s.roll = tried.roll; s.out = tried.out; } else s.off = true; }
        if (f.k === 'scene' && f.step === 'ends' && tried && f.text) { S.find((x) => x.f === tried).off = true; s.roll = tried.roll; s.out = tried.out; s.tried = tried; }
        if (f.k === 'coin' && L.some((x) => x.k === 'trade' || (x.k === 'thread_done' && x.reward && x.reward.coins))) s.off = true;
        if (f.k === 'take' && L.slice(0, i).some((x) => (x.k === 'find' || x.k === 'steal' || x.k === 'trade') && x.thing === f.thing)) s.off = true;
        if (f.k === 'promise' && f.how === 'made' && kinds.indexOf('thread_taken') >= 0) s.off = true;
        if (f.k === 'told' && f.how === 'want' && L.some((x) => x.k === 'thread_heard' && x.text === f.text)) s.off = true;
        if (f.k === 'told' && f.how === 'want' && L.length > 1 && f.text && heard(f.text)) s.off = true;
        if (f.k === 'leave' && next(i, 'arrive') >= 0 && L.length > 4) s.soft = true;
        if (f.k === 'road' && (f.how === 'on' || !f.how) && kinds.filter((k) => k === 'road').length > 1 && kinds.indexOf('road') !== i) s.off = true;
        if (f.k === 'road' && f.how === 'there' && next(i, 'arrive') >= 0) s.off = true;
        if (f.k === 'weather' && (next(i, 'arrive') >= 0 || (deep && L.length > 1))) s.off = true;
        if (f.k === 'mood' && f.to === f.from) s.off = true;
        if (f.k === 'mood' && prev && prev.k === 'mood' && prev.whom === f.whom) S[i - 1].off = true;
        if (f.k === 'odds') s.off = true;
      });
      const live = () => S.filter((s) => !s.off); let g = 0;
      while (live().length > 6 && g++ < 40) { const c = live().filter((s) => s.small && (s.soft || s.small < 7)); if (!c.length) break; c.sort((a, b) => a.small - b.small); c[0].off = true; }
      if (!live().length && S.length) S[0].off = false;
      return S;
    }
    function tell(facts, view) {
      const L = (Array.isArray(facts) ? facts : [facts]).filter((f) => f && f.k && f.k !== 'odds'); if (!L.length) return []; view = view || {};
      const seed = game !== null ? game : view.seed !== undefined ? String(view.seed) : '0', mark = seed + '|' + L.map((f) => [f.k, f.turn, f.how, f.who, f.whom, f.thing, f.place, f.thread, f.out].join('.')).join('|');
      if (M.last && M.last.mark === mark && L[0].turn !== undefined) return JSON.parse(JSON.stringify(M.last.out));
      const S = plan(L, view.mode === 'deep' || !!view.room);
      // somebody stands before you: the weather and the hedges keep quiet
      const at = S.findIndex((s) => s.f.k === 'scene' && s.f.open); if (at >= 0) { S.forEach((s, i) => { if (/^(weather|noise|seen|mood)$/.test(s.f.k) || (i > at && /^(road|road_event|rumour|leave|coin|heal)$/.test(s.f.k)) || (s.f.k === 'road_event' && /^(quiet|sight|camp)$/.test(s.f.how))) s.off = true; }); }
      const told = new Set(L.filter((f) => f.k === 'recall').map((f) => (f.of && (f.of.whom || f.of.who)) || f.whom)), P = [];
      S.forEach((s, i) => {
        M.n++; const f = s.f; tick(f); if (s.off) { remember(f); return; }
        const last = P[P.length - 1], id = f.verb && (f.k === 'try' || f.k === 'odd' || f.k === 'done') ? f.verb + '>' + (f.whom || f.thing || f.place || '') : null, flag = []; if (id) { const t = M.tries[id]; flag.push(t !== undefined && M.n - t < 30 ? 'again' : 'first'); M.tries[id] = M.n; }
        const way = L.slice(0, i + 1).reverse().find((x) => x.road), c = moment(f, view, { i, seed, flag, tried: s.tried, road: way && way.road, slept: L.some((x) => x.k === 'rest' && x.how !== 'short'), pro: last && last.main && !last.land && !ALONE.test(f.k) ? last.main : null });
        if (c.pro && (c.p === 2 || c.pro !== c.main || P.slice(-3).some((p) => p.main && p.main !== c.main))) c.pro = null;
        const got = speak(f, c); got.forEach((p, j) => { p.k = f.k; if (s.roll && j === 0) { p.roll = s.roll; p.out = s.out; } if (!j && ALONE.test(f.k)) p.brk = true; if (j && ALONE.test(f.k) === false) p.tie = true; P.push(p); });
        const cb = callback(f, view, i, seed, told); if (cb) { cb.k = 'recall'; P.push(cb); }
        remember(f);
      });
      // nothing at all was told, since every line of it had been told already: then the last fact speaks after all
      if (!P.length && S.length) { const s = S.filter((x) => !x.off).pop() || S[S.length - 1], c = moment(s.f, view, { i: 0, seed, must: true }); speak(s.f, c).forEach((p) => { p.k = s.f.k; P.push(p); }); }
      const by = aside(L, view, seed); if (by) P.push(by);
      const out = []; let cur = null;
      for (const p of P) { const len = sentences(p.t).length; if (!cur || p.brk || (p.roll && cur.roll) || (cur.len + len > 6 && !p.tie) || (cur.k && SOLO[cur.k] && cur.k !== p.k)) { cur = { text: '', roll: null, tone: null, len: 0, k: p.k }; out.push(cur); }
        cur.text += (cur.text ? ' ' : '') + p.t; cur.len += len; if (p.roll) { cur.roll = p.roll; cur.out = p.out; } cur.tone = cur.tone || p.tone || (p.out ? (/^win/.test(p.out) ? 'win' : p.out === 'tie' ? 'tie' : 'loss') : null) || TONE[p.k] || 'plain'; }
      const res = out.filter((p) => p.text).map((p) => ({ text: p.text, roll: p.roll || null, dice: p.roll ? dice(p.roll) : null, tone: p.tone }));
      for (const k in M.tries) if (M.n - M.tries[k] > 40) delete M.tries[k];
      M.last = { mark, out: res }; return JSON.parse(JSON.stringify(res));
    }
    const SOLO = { chapter: 1, guide: 1, teller: 1, twist: 1, sign: 1, dream: 1, recall: 1, level: 1, end: 1, death: 1 };

    /* ---- the dice, one plain sentence, the words on a choice, the whole tale ---- */
    function dice(r) {
      if (!r || !r.me || r.mine === undefined) return null; const L = B[r.vs === 'world' ? 'dice.world' : 'dice.person'], sg = (n) => (n < 0 ? '− ' + -n : '+ ' + n); if (!L) return null;
      const o = { dice1: list(r.me.map(String)), num1: sg(r.num || 0) + (r.step ? ' ' + sg(r.step) : ''), mine: String(r.mine), dice2: list((r.them || []).map(String)), num2: sg(r.tnum || 0), theirs: String(r.theirs), by: String(Math.abs(r.by || 0)) };
      let s = put(L[r.win ? 0 : r.by === 0 ? 1 : 2] || L[0], o); if (r.score) s = put(W('dice.score'), { score: r.score, build: r.build ? put(W('dice.build'), { build: r.build }) : '' }) + s; if (r.adv) s += W('dice.adv', r.adv > 0 ? 0 : 1); if (r.nat === 20 || r.nat === 1) s += W('dice.nat', r.nat === 20 ? 0 : 1); if (r.die) s += put(W('dice.die'), { die: r.die }); return s;
    }
    function plain(f, view) {
      if (!f || !f.k) return ''; digits = true;
      try {
        const k = f.k, h = SAME[k] && SAME[k][f.how] && k !== 'edge' ? SAME[k][f.how] : k === 'arrive' ? (f.through ? 'through' : f.first === false ? 'again' : 'first') : k === 'detail' ? (f.whom ? 'person' : 'thing') : k === 'lie_found' ? (f.who && !f.mine ? 'them' : 'you') : k === 'mood' ? (f.to >= f.from ? 'up' : 'down') : k === 'greet' ? (f.again ? 'again' : 'first') : k === 'impossible' ? f.why : k === 'thread_step' ? f.step : k === 'blow' ? (f.who ? 'theirs' : B['plain.blow.' + f.how] ? f.how : 'mine') : k === 'count' ? (f.roll && f.roll.win ? 'good' : 'bad') : k === 'recall' ? f.why : f.how || f.out;
        const o = f.of && typeof f.of === 'object' ? f.of : null, told = k === 'recall' && f.why === 'fame', g = k === 'recall' && o ? Object.assign({}, f, { who: told ? f.who : undefined, whom: told ? undefined : f.whom || o.whom || o.who || f.who, thing: f.thing || o.thing, place: f.place || o.place }) : f, c = moment(g, view, { i: 'p', seed: '0', quiet: true, of: o });
        const fit = (key) => { for (const x of B[key] || []) { const l = read(x); if (holds(l, c) && open(l, c)) { const t = fill(l.s, c); if (t) return t; } } return null; };
        let s = fit('plain.' + k + '.' + h) || fit('plain.' + k) || (f.text ? curl(f.text) : put(W('unknown.fact'), { kind: k })); if (!/[.!?…][”"’)]*$/.test(s)) s += '.'; s = s.replace(/([.!?])”\.$/, '$1”').replace(/([.!?])\.$/, '$1');
        if (f.roll && f.roll.me && f.roll.mine !== undefined) s += ' ' + put(W('plain.roll'), { dice: dice(f.roll).replace(/ \(([^()]*)\)/g, ', $1') }); return s;
      } finally { digits = false; }
    }
    // a choice, seen as a fact that has not happened yet
    function act(move, view) {
      const a = move.act || {}, names = move.names || {}, nm = (id) => nameOf(names, id, view), k = (id) => { if (!id || typeof id !== 'string' || !(names[id] || /^[a-z]:/.test(id))) return null; const x = nm(id); return x.none ? null : x.kind; }, num = /\b(\d+)\b/.exec(move.label || ''), f = { k: 'move', verb: a.verb, names, turn: 0, n: num ? Number(num[1]) : a.n || undefined, words: a.said, dir: a.dir || undefined, thread: move.thread || undefined, tool: a.tool || undefined };
      if (a.topic && k(a.topic)) f.topic = { id: a.topic, said: nm(a.topic).said };
      const all = [a.target, a.second].concat(Object.keys(names).filter((id) => /^n:/.test(id) && id !== a.target && id !== a.second && id !== a.topic)); if (/^take:t:/.test(move.id) && move.thread && names[move.thread] && names[move.thread].giver) all.unshift(names[move.thread].giver);
      for (const id of all) { const q = k(id); if (!q) continue; if (/^(person|foe|power)$/.test(q)) { if (!f.whom) f.whom = id; else if (!f.second && id !== f.whom) f.second = id; } else if (/^(place|room)$/.test(q)) { if (!f.place) f.place = id; } else if (!f.thing) f.thing = id; }
      return f;
    }
    // which list of labels: by the sort of the move, which stands in front of its id
    function sortOf(m, view) {
      const p = String(m.id).split(':'), t = p[0], z = p[p.length - 1], L = m.label || '', v = (m.act && m.act.verb) || '', room = !!(view && view.room), road = !!(view && view.road);
      switch (t) {
        case 'ask': return /stands in the way/.test(L) ? 'ask.bar' : /^(want|news|self)$/.test(z) ? 'ask.' + z : 'ask.about';
        case 'lead': case 'secret': case 'fear': return t + '.' + z; case 'bold': case 'ev': case 'dil': case 'debt': case 'free': case 'fight': case 'yield': case 'camp': case 'tale': return t + '.' + p[1];
        case 'stand': return 'stand.' + p[1] + (p[1] === 'talk' && /^speak/.test(L) ? '.beast' : ''); case 'x': case 'w': return 'x.' + (t === 'w' && p[1] === 'look' ? 'examine' : t === 'w' && p[1] === 'search' ? 'search' : v);
        case 'rest': return p[1] === 'short' ? 'rest.short' : /bed/.test(L) ? 'rest.town' : /safe spot/.test(L) ? 'rest.safe' : 'rest.night'; case 'go': return /^strike out/.test(L) ? 'go.wild' : 'go';
        case 'look': return p[1] === 'n' ? 'look.person' : p[1] === 'b' ? 'look.foe' : road ? 'look.road' : 'look'; case 'listen': return room ? 'listen.in' : 'listen'; case 'wait': return room ? 'wait.in' : 'wait'; case 'search': return room ? 'search.room' : /hides/.test(L) ? 'search.hint' : 'search';
        case 'think': return /another way/.test(L) ? 'think.job' : 'think'; case 'take': return p[1] === 't' ? 'take.job' : p[1] === 'all' ? 'take.all' : 'take'; case 'use': return 'use' + (/^eat/.test(L) ? '.eat' : /^drink/.test(L) ? '.drink' : /^put on/.test(L) ? '.wear' : /^study/.test(L) ? '.read' : /^carry/.test(L) ? '.wield' : /^show/.test(L) ? '.show' : '');
        case 'out': return /open/.test(L) ? 'out.door' : 'out'; case 'enter': return p[1] === '0' ? (/again/.test(L) ? 'enter.again' : 'enter') : 'enter.other'; default: return t;
      }
    }
    function cut(s) { if (words(s).length <= 9) return s; const P = s.split(/(?<=[^\s])[,;:.] /); let t = P[0]; if (words(t).length <= 2 && P.length > 1) t = P[0] + s.charAt(P[0].length) + ' ' + P[1]; return words(t).length <= 11 ? t : s; }
    function choose(list, move, view, more) {
      const f = Object.assign(act(move, view), more), full = f.whom && move.names && move.names[f.whom] && move.names[f.whom].who, c = moment(f, view, { i: 'l', seed: game || '0', quiet: !(full && (move.label || '').indexOf(full) >= 0), name: (/(?:^go in: |into )(.+)$/.exec(move.label || '') || [])[1] || null }); if (!c.quiet && full) M.said[f.whom] = M.said[f.whom] === undefined ? -999 : M.said[f.whom];
      const keep = M.said[f.whom]; if (!c.quiet) delete M.said[f.whom]; const p = pick(c, [list], list + ':' + move.id, true), s = p ? fill(p.l.s, c) : null; if (keep !== undefined && keep !== -999) M.said[f.whom] = keep; else delete M.said[f.whom]; return s;
    }
    function label(move, view, o) {
      if (!move) return ''; let s = move.bold && !/^bold:(fire|follow|hide|sing|bet)/.test(move.id) ? null : choose('label.' + sortOf(move, view), move, view); if (!s) s = cut(move.label || W('unknown.move')); s = s.replace(/\.$/, ''); return o && o.cap === false ? low(s) : up(s);
    }
    function why(move, view) {
      if (!move) return null; const h = move.hint, t = sortOf(move, view), L = move.label || ''; if (h && h.k === 'fear') return choose('why.fear', move, view, { whom: h.whom || undefined, cue: h.cue }) ; if (h && h.k && h.k !== 'way') { const s = choose('why.' + h.k, move, view); if (s) return s; }
      const s = choose('why.' + t, move, view); if (s) return s; if (!B['label.' + t] && cut(L) !== L) return up(L) + '.'; if (h && h.k === 'way' && h.text) return h.text; return null;
    }
    // what the tale keeps when it is too long (the lowest number goes first), and how often a kind may come at the most
    const WORTH = { story_end: 90, thread_done: 70, captured: 50, done: 46, twist: 42, saved: 40, follow: 40, happening: 40, thread_failed: 40, odd: 38, stake: 35, thread_lapsed: 30, power_step: 30, down: 30, recall: 28, fight_end: 26, clue: 20, enter: 18, find: 12, told: 10, meet: 10, level: 8, arrive: 6, leave: 5 }, MOST = { level: 1, clue: 3, done: 3, follow: 4, captured: 2, saved: 2, down: 3, recall: 2, fight_end: 3, enter: 2, arrive: 2, leave: 2, told: 2, twist: 4, stake: 2, thread_done: 6 };
    function tale(facts, view) {
      const seed = game !== null ? game : view && view.seed !== undefined ? String(view.seed) : '0', all = (facts || []).filter((f) => f && f.k), first = all.find((f) => f.k === 'begin'), dead = all.find((f) => f.k === 'death'), end = all.find((f) => f.k === 'end'), out = []; if (!all.length) return out;
      let L = all.filter((f) => f !== first && f !== dead && f !== end && WORTH[f.k]); for (const k in MOST) { const Q = L.filter((f) => f.k === k); if (Q.length > MOST[k]) { const keep = Q.slice(0, MOST[k] - 1).concat(Q[Q.length - 1]); L = L.filter((f) => f.k !== k || keep.indexOf(f) >= 0); } }
      const long = (f) => 1.4 + (f.text ? sentences(f.text).length : 0), room = 17 - (first && first.text ? sentences(first.text).length : 1); while (L.length > 5 && L.reduce((s, f) => s + long(f), 0) > room) { let w = L.length - 1; L.forEach((f, i) => { if (WORTH[f.k] < WORTH[L[w].k]) w = i; }); L.splice(w, 1); }
      const was = M; M = fresh(); let day = null;
      const add = (f, keys, i) => { M.n++; const c = moment(f, view, { i: 't' + i, seed, since: day === null || !f.day ? undefined : f.day - day, of: f.of, flag: f.of ? ['=' + deed(f.of)] : [] }), p = piece(c, keys); if (p) { out.push(p.t); if (f.day) day = f.day; } };
      if (first) add(first, ['tale.open'], 'o'); L.forEach((f, i) => add(f, [['tale.' + f.k + '.' + (f.k === 'odd' ? f.out : f.how), 4], ['tale.' + f.k, 1]], i)); if (dead) add(dead, ['tale.death'], 'd');
      const how = end ? end.how || 'stopped' : dead ? 'dead' : 'open'; add(end || { k: 'end', turn: 9999, names: {} }, ['tale.end.' + (B['tale.end.' + how] ? how : 'stopped')], 'e'); M = was; return out;
    }

    /* ---- the bank looks at itself ---- */
    const APART = {}; for (const g of ['good bad', 'plus minus', 'person beast', 'sour even kind', 'night day', 'night dawn morning noon afternoon dusk', 'in out', 'town wild', 'hurt well', 'poor rich', 'first again', 'scratch deep', 'alone with', 'one many', 'e1 e2 e3', 'won lost', 'thing nothing', 'person nobody', 'place room', 'boat pathless']) { const L = g.split(' '); L.forEach((x) => { APART[x] = (APART[x] || []).concat(L.filter((y) => y !== x)); }); }
    const isWord = (k) => /^(word|dice)\./.test(k), BAN = [2188252728,2655852561,2503230957,3204176310,3889518885,2937427158,2188166800,374517773,3791422743,2966493235,2913655128,3991279299,2430684558,3570262116,1427230706,776526317,2058261434,4204570164,44007347,1974373339,3044443532,3106735898,3874583402,1228369287,2313381846,3473247979,304175447,3366164388,3447882427,3850603172,22020587,2845659897,468441605,881404072,351982734,28138293,1796020153,1572498121,1445748626,2965722332,4172773744,957965470,1609725311,1732842256,623321296,3365403291,1352449669,1122874649,3877927792,455021042,2309930957,2145064506,2492226079,3173385816,3838978747,488143147]; // words that must never stand here, as numbers
    function count() { const o = { total: 0, lists: 0, conditions: 0, by: {} }; for (const k in B) { if (isWord(k)) continue; const n = B[k].length, g = k.split('.')[0]; o.total += n; o.lists++; o.by[g] = (o.by[g] || 0) + n; o.conditions += B[k].filter((l) => l.charAt(0) === '[').length; } return o; }
    function check(more) {
      const bad = [], seen = new Map(), ban = new Set(BAN.concat(more && more.words ? more.words.map((w) => hash(w.toLowerCase())) : []));
      const need = (k, n) => { if (!B[k] || B[k].length < n) bad.push(['thin', k, B[k] ? B[k].length : 0, n]); };
      const min = (more && more.min) || 1; for (const k in GRID) { if (k === 'odd') { for (const o of OUTS) need('odd.' + o, min); continue; } if (!GRID[k].length) need(k, min); else for (const h of GRID[k]) need(k + '.' + h, min); }
      for (const a of ROLLING) for (const o of OUTS) need('try.' + a + '.' + o, min); for (const o of OUTS) need('way.' + o, min); for (const a of CALM.concat(ROLLING)) need('done.' + a, min);
      for (const k in B) {
        if (isWord(k)) continue; const heads = new Map();
        for (const line of B[k]) {
          const l = read(line), at = k + ': ' + line; if (seen.has(l.s) && !/^(label|plain|why)\./.test(k)) bad.push(['double', at, seen.get(l.s)]); seen.set(l.s, k);
          for (const c of l.c) for (const a of c.any) if (!COND.has(a) && !/^[=@#~][a-z0-9_ -]+$/.test(a)) bad.push(['condition', at, a]);
          for (const s of (l.s.match(/\{[^{}]+\}/g) || [])) { const q = s.slice(1, -1); if (q.indexOf('|') >= 0) { if (!/^(?:[tnop]:)?[^|{}]*\|[^|{}]*$/.test(q)) bad.push(['slot', at, s]); continue; } if (q === 'a:coin') continue; if (/^(a|the):/.test(q) && B['word.era.' + q.replace(/^[a-z]+:/, '')]) continue; if (!SLOTS.has(q.replace(/^(a|up|low):/, ''))) bad.push(['slot', at, s]); }
          if (/^(label|plain|why)\./.test(k)) continue;
          const t = l.s.replace(/<|>/g, '').replace(/\{(?:text|does|words|landtext|weather|reward)\}/g, 'xtext.').replace(/\.\./g, '.').replace(/\{([^{}|]*)\|[^{}]*\}/g, (a, x) => x.replace(/^[tnop]:/, '')).replace(/\{[^{}]*\}/g, (a) => 'x' + a.replace(/[^a-z]/g, ''));
          for (const z of sentences(t)) { const n = words(z).length; if (n > (/^teller\./.test(k) ? 45 : 26)) bad.push(['long', at, n]); if (lang === 'en' && / [A-Z][a-z]/.test(z.replace(/^[^A-Za-z]*[A-Z]/, '').replace(/[“"][A-Z]/g, '').replace(/ (?:Health Points?|Ability Points?|Score|Fortune|Dice|I)\b/g, ' '))) bad.push(['capital', at]); }
          const h = words(l.s).slice(0, 3).join(' ').toLowerCase(), eq = [].concat.apply([], l.c.filter((c) => !c.not).map((c) => c.any)).filter((x) => /^[=~]/.test(x)), pos = l.c.filter((c) => !c.not && c.any.length === 1).map((c) => c.any[0]), neg = l.c.filter((c) => c.not && c.any.length === 1).map((c) => c.any[0]); for (const o of heads.get(h) || []) if (words(l.s).length > 3 && !(eq.length && o.eq.length && !eq.some((x) => o.eq.indexOf(x) >= 0)) && !pos.some((x) => o.neg.indexOf(x) >= 0 || (APART[x] && APART[x].some((y) => o.pos.indexOf(y) >= 0))) && !neg.some((x) => o.pos.indexOf(x) >= 0)) bad.push(['same start', at, o.line]); heads.set(h, (heads.get(h) || []).concat({ line, eq, pos, neg })); if (/  | [.,;:]|\.\.|^[a-z]/.test(l.s)) bad.push(['comma', at]);
          const w = l.s.toLowerCase().match(/[a-zà-ÿœ’']+/g) || []; for (let i = 0; i < w.length; i++) if (ban.has(hash(w[i])) || (i && ban.has(hash(w[i - 1] + ' ' + w[i])))) bad.push(['forbidden', at, w[i]]);
        }
      }
      if (more && more.pair) { const O = BANK[more.pair]; for (const k in BANK.en) { if (!O[k]) bad.push(['missing in ' + more.pair, k]); else if (O[k].length !== BANK.en[k].length) bad.push(['length in ' + more.pair, k, O[k].length, BANK.en[k].length]); } }
      return bad;
    }
    const kept = (a, adv) => (!a || !a.length ? '' : String(adv > 0 ? Math.max.apply(null, a) : adv < 0 ? Math.min.apply(null, a) : a[0])), sum = (n) => (n < 0 ? '− ' + -n : '+ ' + n);
    function short(r) { if (!r || !r.me || r.mine === undefined) return null; return put(B[r.vs === 'world' ? 'dice.short.world' : 'dice.short.person'][r.win ? 0 : r.by ? 2 : 1], { score: r.score ? r.score + ' ' : '', dice1: kept(r.me, r.adv), num1: sum(r.num || 0) + (r.step ? ' ' + sum(r.step) : ''), mine: String(r.mine), theirs: String(r.theirs), by: String(Math.abs(r.by || 0)) }); }
    // the mood of a person (-3 to 3, or the engine's own words), the part of the day
    const mood = (m) => { const L = B['word.mood'], i = typeof m === 'number' ? m + 3 : BANK.en['word.mood'].indexOf(String(m)); return L && L[i] ? L[i] : String(m); }, part = (p) => W('part.' + p, 0) || String(p);
    return { tell, label, why, plain, tale, dice, short, mood, part, lines: count, check, lang, game: (g) => { if (g !== undefined) game = String(g); return game; }, memory: (m) => { if (m === undefined) return JSON.parse(JSON.stringify(M)); M = m && m.v === 1 ? taken(m) : fresh(); return M.n; }, VERSION: 'telling 1' };
  }
  const API = { make, BANK, GRID, FAMILY, CONDS, SLOTS: Array.from(SLOTS), VERSION: 'telling 1' };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; root.ADVTEXT3MC = API;
})(typeof window !== 'undefined' ? window : globalThis);
