/* 3MC creator data: the words the creator shows that the rules data does not carry yet.
   1. The background rule and its table of a hundred, word for word from the rulebook (1.1.2).
   2. One plain line for each build type, from the rulebook (1.1.1 and 2.1): what it does in play. No new mechanics.
   3. One short line for each Ability Score, the same words as the character sheet.
   4. One sentence for each class, spoken by the class in the first person, drawn from its abilities and requirements.
   5. The kinds of each people: what the second list of step 1 offers. Names and groupings only, no number.
   Loaded before creator.js. In node: require('./creator_data.js'). */
(function (root) {
'use strict';

var BACKGROUND_RULE = 'A background gives three things and no number: a trade (advantage on rolls of that trade outside a fight), one person who remembers you, whom you name yourself, and one aim. Alternatively, roll a d100 and let the fates decide.';
var BACKGROUND_HEAD = ['No.', 'Background', 'Trade', 'An aim to start from'];
var BACKGROUNDS = [
  [1, 'Acolyte', 'Rites, hymns and holy days', 'See what you were taught to believe', 'The temple where you were an acolyte'],
  [2, 'Acrobat', 'Heights, ropes and falling well', 'Land the jump that broke you', 'The high rope where you learned to fall'],
  [3, 'Amnesiac', 'Hunches, habits and other people\'s coats', 'Learn whose name you answer to', 'The roadside where you woke without a name'],
  [4, 'Apothecary', 'Jars, doses and small print', 'Take back the bottle you sold by mistake', 'The shop where you were an apothecary'],
  [5, 'Astronomer', 'Night skies, lenses and calendars', 'Name the star that moved', 'The dome where you were an astronomer'],
  [6, 'Baker', 'Ovens, dawn and everybody\'s business', 'Reopen the shop on the corner', 'The bakery where you were up before the sun'],
  [7, 'Barber', 'Razors, chins and confessions', 'Shave the one who never sits down', 'The chair where the whole town talked to you'],
  [8, 'Beast tamer', 'Cages, treats and old scars', 'Ride what nobody has ridden', 'The cages where you were a beast tamer'],
  [9, 'Beekeeper', 'Hives, smoke and calm hands', 'Follow the swarm to where it went', 'The hives you kept'],
  [10, 'Bodyguard', 'Doorways, crowds and quick looks', 'Bring the next one home alive', 'The door you stood in front of, a bodyguard'],
  [11, 'Bounty hunter', 'Faces, rewards and cold trails', 'Catch the one you let go', 'The wall of faces where you found your work'],
  [12, 'Brewer', 'Barrels, yeast and loud rooms', 'Brew again the one they still sing about', 'The cellar where you were a brewer'],
  [13, 'Caravan guide', 'Dunes, wells and stubborn animals', 'Meet the caravan that never arrived', 'The last well, where your caravans set out'],
  [14, 'Castaway', 'Driftwood, thirst and talking to yourself', 'Go back for the one you left there', 'The island where you lived alone'],
  [15, 'Chimney sweep', 'Roofs, soot and strangers\' hearths', 'Return to the room you were not meant to see', 'The roofs you worked on, a chimney sweep'],
  [16, 'Clerk', 'Forms, stamps and closing hours', 'Lose the right file, just once', 'The counter where you stamped things'],
  [17, 'Clockmaker', 'Springs, seconds and tiny screws', 'Repair the hour that is missing', 'The clock tower where you were a clockmaker'],
  [18, 'Cook', 'Spices, appetites and poisons', 'Name the taste you never found again', 'The kitchen where you were a cook'],
  [19, 'Debtor', 'Excuses, interest and back stairs', 'Owe nobody anything', 'The back stairs you left by'],
  [20, 'Deserter', 'Night marches, false papers and fear', 'Face the ones who stayed', 'The line you walked away from at night'],
  [21, 'Diver', 'Breath, currents and sunken things', 'Bring up what you saw down there', 'The blue hole where you dived'],
  [22, 'Envoy', 'Treaties, gifts and polite threats', 'End the war you helped to word', 'The tent between two armies where you spoke'],
  [23, 'Executioner', 'Locks, verdicts and last words', 'Learn whether one of them was innocent', 'The square where you were the executioner'],
  [24, 'Exile', 'Borders, strangers and old grudges', 'Go home, on your own terms', 'The road by which you left, an exile'],
  [25, 'Failed apprentice', 'A little of everything, and excuses', 'Prove your master wrong', 'The workshop you were thrown out of'],
  [26, 'Falconer', 'Gloves, hoods and high winds', 'Call home the bird that did not return', 'The crag where you flew your falcons'],
  [27, 'Farmhand', 'Land, weather and beasts of burden', 'Own the ground you worked', 'The farm where you were a farmhand'],
  [28, 'Ferryman', 'Fords, coins and quiet passengers', 'Ask who it was you carried that night', 'The crossing where you were a ferryman'],
  [29, 'Fisher', 'Nets, bait and weather', 'Catch the one with the ring in its belly', 'The jetty where you mended your nets'],
  [30, 'Food taster', 'Sauces, nerves and slow poisons', 'Dine once without fear', 'The long table where you ate first'],
  [31, 'Forger', 'Ink, paper and steady hands', 'Sign something with your own name', 'The back room where you signed for others'],
  [32, 'Fortune teller', 'Cards, faces and convenient fog', 'Escape the one you told truly', 'The tent where you told fortunes'],
  [33, 'Gambler', 'Odds, tells and back doors', 'Win back what you never should have bet', 'The gambling house where you played'],
  [34, 'Glassblower', 'Heat, breath and bright colours', 'Blow the lens that shows it', 'The furnace where you were a glassblower'],
  [35, 'Gravedigger', 'Graves, mourners and patience', 'Find who left the empty coffin', 'The graveyard where you were a gravedigger'],
  [36, 'Healer', 'Herbs, fevers and bones', 'Cure what took someone from you', 'The herb garden where you were a healer'],
  [37, 'Heir of nothing', 'Portraits, dust and unpaid bills', 'Unlock the one room they never mentioned', 'The empty house you inherited'],
  [38, 'Herder', 'Flocks, passes and long nights', 'Lead your people to better land', 'The pasture where you were a herder'],
  [39, 'Heretic', 'Banned books, arguments and exits', 'Prove it, to them or to yourself', 'The square where they burned your books'],
  [40, 'Hermit', 'Caves, frost and your own company', 'Answer the question you left with', 'The cave where you lived, a hermit'],
  [41, 'Horse thief', 'Stables, knots and fast goodbyes', 'Give one horse back', 'The stable you left in a hurry'],
  [42, 'Hunter', 'Tracks, hides and snares', 'Bring down the one that got away', 'The lodge where you were a hunter'],
  [43, 'Innkeeper', 'Guests, gossip and watered ale', 'Hear the end of a stranger\'s story', 'The inn you kept'],
  [44, 'Jester', 'Jokes, kings and knowing when to stop', 'Tell the joke that got you banished', 'The throne room where you were a jester'],
  [45, 'Lamplighter', 'Dusk, ladders and dark corners', 'Light the street that stays dark', 'The street where you lit the lamps'],
  [46, 'Librarian', 'Catalogues, whispers and late returns', 'Get back the book that was never returned', 'The library where you kept the books'],
  [47, 'Lighthouse keeper', 'Storms, lamps and long winters', 'Sail to the light that answered yours', 'The lighthouse you kept'],
  [48, 'Locksmith', 'Keys, tumblers and other people\'s doors', 'Open the one you built too well', 'The door you built, a locksmith'],
  [49, 'Mapmaker', 'Coasts, stars and blank spaces', 'Draw the place that will not stay put', 'The shore you were mapping'],
  [50, 'Mason', 'Stone, arches and hidden rooms', 'Finish the tower that fell', 'The tower you were building, a mason'],
  [51, 'Mercenary', 'Pay, steel and shared fires', 'Fight once for nothing', 'The fire of your company, as long as it paid'],
  [52, 'Merchant', 'Prices, roads and contracts', 'Open a route nobody holds', 'The market where you were a merchant'],
  [53, 'Messenger', 'Shortcuts, secrets and sore feet', 'Deliver the letter you opened', 'The crossroads you passed as a messenger'],
  [54, 'Midwife', 'First cries, hot water and family secrets', 'See once more the child you swore to hide', 'The lit window you were called to at night'],
  [55, 'Miner', 'Tunnels, ore and bad air', 'Find what the deep is hiding', 'The mine where you were a miner'],
  [56, 'Mourner', 'Veils, funerals and tears on demand', 'Weep once and mean it', 'The funeral where you were paid to weep'],
  [57, 'Night watchman', 'Footsteps, lanterns and bad hours', 'Undo what you slept through', 'The warehouse you watched at night'],
  [58, 'Noble\'s ward', 'Courts, manners and names', 'Win back, or escape, your house', 'The great house where you grew up, a noble\'s ward'],
  [59, 'Nobody', 'Queues, corners and being overlooked', 'Become the one the story is about', 'The yard where nobody knew your name'],
  [60, 'Nomad', 'Tents, stars and moving on', 'Stay somewhere, for one good reason', 'The camp that moved with you'],
  [61, 'Orphan of war', 'Ruins, scavenging and silence', 'Build what was burned', 'What the war left of your village'],
  [62, 'Outlaw', 'Hideouts, fences and bribes', 'Clear your name, or earn it', 'The ledge where you hid, an outlaw'],
  [63, 'Painter', 'Pigments, light and long sittings', 'Paint the face you cannot remember', 'The studio where you were a painter'],
  [64, 'Performer', 'Stages, songs and disguises', 'Be known in every town', 'The stage where you were a performer'],
  [65, 'Pilgrim', 'Shrines, charity and the road', 'Reach the place, and ask your question', 'The road you walked as a pilgrim'],
  [66, 'Pirate', 'Boarding, rum and short friendships', 'Dig up what the crew buried without you', 'The cove where your ship hid'],
  [67, 'Plague nurse', 'Masks, vinegar and locked streets', 'Open the door you had to close', 'The closed street where you nursed the sick'],
  [68, 'Poacher', 'Traps, moonlight and gamekeepers', 'Set the lord\'s white stag free', 'The lord\'s forest where you laid your traps'],
  [69, 'Printer', 'Type, ink stains and dangerous pamphlets', 'Print the page they burned', 'The press where you were a printer'],
  [70, 'Prisoner', 'Routines, guards and borrowed spoons', 'Thank the one who put you there', 'The cell where you counted the days'],
  [71, 'Puppeteer', 'Strings, voices and small theatres', 'See who is holding yours', 'The little theatre you carried on your back'],
  [72, 'Ragpicker', 'Rubbish, bargains and forgotten pockets', 'Return the letter you found in a lining', 'The heap where you found your living'],
  [73, 'Rainmaker', 'Drums, clouds and quick exits', 'Make it rain, really, once', 'The dry field where you promised rain'],
  [74, 'Rat catcher', 'Cellars, holes and small noises', 'Meet the one the rats run from', 'The cellar stairs where you worked, a rat catcher'],
  [75, 'Relic seller', 'Saints, splinters and a straight face', 'Hold a real one', 'The stall where you sold holy bones'],
  [76, 'Sailor', 'Ropes, tides and ports', 'Reach the edge of the map', 'The harbour where you were a sailor'],
  [77, 'Scholar', 'Libraries and letters', 'Finish your teacher\'s work', 'The tower where you were a scholar'],
  [78, 'Scribe', 'Records, seals and forgeries', 'Read the page that was removed', 'The house of books where you were a scribe'],
  [79, 'Servant', 'Kitchens, keys and overheard words', 'Hold the keys yourself', 'The back door of the house where you were a servant'],
  [80, 'Shipwright', 'Keels, tar and launch days', 'Raise the ship that sank on its first day', 'The slipway where you built ships'],
  [81, 'Smith', 'Metal, fire and tools', 'Make one thing that outlasts you', 'The forge where you were a smith'],
  [82, 'Smuggler', 'False bottoms, signals and paid eyes', 'Deliver the crate that was breathing', 'The cave under the cliff where you hid the goods'],
  [83, 'Soldier', 'Camps, ranks and marching', 'Find the one who gave the order', 'The camp where you were a soldier'],
  [84, 'Spy', 'Ciphers, borrowed lives and doors ajar', 'Learn which side you were on', 'The window you watched from, a spy'],
  [85, 'Squire', 'Straps, lances and other people\'s glory', 'Earn the name you polished', 'The tilting field where you carried the lances'],
  [86, 'Storyteller', 'Firesides, legends and exaggeration', 'Meet somebody from your best story', 'The fireside where you told your stories'],
  [87, 'Stowaway', 'Small spaces, stolen bread and luck', 'Pay for the passage you stole', 'The hold you hid in'],
  [88, 'Street child', 'Crowds, alleys and small thefts', 'Never be hungry again', 'The alley where you grew up, a street child'],
  [89, 'Swindler', 'Promises, potions and new names', 'Do one honest thing that counts', 'The wagon you sold from, a swindler'],
  [90, 'Tailor', 'Measures, seams and secret pockets', 'Finish the wedding coat nobody collected', 'The shop window where you sewed'],
  [91, 'Tax collector', 'Ledgers, slammed doors and hidden coins', 'Give it back', 'The door that was always shut when you came'],
  [92, 'Test subject', 'Needles, locked rooms and side effects', 'Read the notes they took on you', 'The white room they kept you in'],
  [93, 'Tinkerer', 'Gears, scrap and odd ideas', 'Finish the machine they laughed at', 'The workshop where you were a tinkerer'],
  [94, 'Toll keeper', 'Bridges, small change and travellers\' lies', 'Cross the bridge yourself', 'The bridge where you took the toll'],
  [95, 'Tomb robber', 'Dust, traps and old curses', 'Put one thing back', 'The tomb you left open'],
  [96, 'Translator', 'Tongues, accents and double meanings', 'Correct the one word that started it', 'The table between two kings where you translated'],
  [97, 'Weaver', 'Threads, patterns and long evenings', 'Finish the cloth that shows the end', 'The loom where you were a weaver'],
  [98, 'Well digger', 'Water, ropes and the dark', 'Reach the voice at the bottom', 'The well you dug'],
  [99, 'Wild child', 'Dens, scents and pack law', 'Learn who left you there', 'The hollow tree where you slept, a wild child'],
  [100, 'Woodcutter', 'Axes, timber and old trees', 'Apologise to the tree that asked you to stop', 'The clearing where you cut wood']
].map(function (r) { return { no: r[0], name: r[1], trade: r[2], aim: r[3], home: r[4] }; });

// what each build type does in play
var BUILD_TYPE_LINES = {
  Calisthenics: '+1 a point on what your own bodyweight does: climbing, jumping, swimming, holding on.',
  Powerlift: '+1 a point on raw force: lifting, pushing, pulling.',
  Subterfuge: '+1 a point on Hide and Sneak rolls, and one stealth technique a point.',
  Reflex: '+1 a point on Evade, your answer to a blow when you have room to move.',
  Accuracy: 'Each point cancels 1 point of an aiming penalty: a named zone, range or cover. It never adds to a plain roll.',
  Deceptive: '+1 a point on its own rolls: lies and feints.',
  Intimidating: '+1 a point on Intimidate rolls: Charisma, to scare.',
  Persuasive: '+1 a point on Persuade rolls: Charisma, to sway.',
  Destiny: 'One use a point. A use, declared before the die is rolled, adds +5 to a roll of your main Aspect.',
  Luck: 'One Fortune Die a point. A die, spent after the d20 shows, rolls it again with advantage.'
};

// what each score is for, as the sheet says it
var SCORE_LINES = {
  Agility: 'Sneak \u00B7 grapple \u00B7 evade', Stamina: 'HP \u00B7 movement', Strength: 'Lift \u00B7 push \u00B7 break free',
  Awareness: 'Sense \u00B7 how many spells', Insight: 'Search \u00B7 how strong a spell', Resilience: 'Focus \u00B7 the mind\u2019s answers',
  Charisma: 'Sway \u00B7 lie \u00B7 scare', Conviction: 'Creed \u00B7 miracles', Fortune: 'Fortune rolls'
};

// one sentence a class, in its own voice.
var VOICE_STATUS = '';
var VOICES = {
  // base
  'Barbarian': 'The more of my blood is on the floor, the harder I hit, and I have never once lied about it.',
  'Brawler': 'Hand me a chair, a bottle or a wall and I am armed, and after the fight the winner buys.',
  'Bowmaster': 'I always know the range, and the arrow at your feet was the polite one.',
  'Gunslinger': 'While my hand rests on the grip we are still talking, so choose your next word with care.',
  'Hunter': 'I know what you fear and where you will step, because I laid the ground before you came.',
  'Ranger': 'On my own ground I am never lost, and those who follow me leave no trail unless I want one.',
  'Rogue': 'Give me an hour in any town and I will find a fence, a rumour and the way out, in the reverse order if need be.',
  'Warrior': 'I sleep in my armour, I know at a glance who in the room has killed, and I am hardest to finish when I am half dead.',
  'Alchemist': 'I carry acid, fire or smoke in one hand and a cure for your hangover in the other: you decide which flask you get.',
  'Transmutation Savant': 'Stone goes soft when I ask, your armour goes brittle when I touch it, and my gold is only as real as your eye is slow.',
  'Arcanist': 'I can name your spell as you cast it and break it before it lands, and the only one my own power burns is me.',
  'Artificer': 'Give me parts and ten minutes: the lock opens without a roll, and the device I leave behind does the shooting.',
  'Loremaster': 'Given an hour I read anything, and once I have named what you are, my friends know where to hit.',
  'Magus': 'Fighters take me for a fighter and mages for a mage, and my blade carries the spell that proves them both half right.',
  'Mastermind': 'I wrote down what you would do before you did it, and yes, I packed for this.',
  'Sorcerer': 'Even, and my spell hits harder; odd, and it also finds whoever stands nearest, friend or foe, so stand somewhere else.',
  'Witch': 'In every village someone needs a curse lifted and someone else has earned one, and I see to both.',
  'Wizard': 'Every dawn I name the spell I fear and prepare for it, and whatever else I see cast goes into the margins of my book.',
  'Bard': 'One hour of playing buys me supper, a bed and the local news, and one cutting word spoils your roll.',
  'Cleric': 'I bless the birth, the grave and the threshold, and the grandest thing I ever ask for is for someone else.',
  'Druid': 'Mud, snow and thick growth do not slow me, and when words fail I have fangs and claws for the rest of the talk.',
  'Kineticist': 'I throw what is loose, and if you are my size or smaller, you are loose.',
  'Psychic': 'You will feel the blow land before you swing, and I have not moved a finger.',
  'Shaman': 'Something watches while I sleep and answers when I ask, and now and then it borrows my mouth.',
  'Warlord': 'When I say now, somebody else moves, and we will cover a day and a half of road by nightfall, out of breath.',
  // advanced
  'Warden': 'Get behind me: the blow aimed at you is mine to take, and nothing moves me that I did not agree to.',
  'Berserker': 'Doors are a suggestion, and everyone who has watched me rage is afraid of me for a day, my friends included.',
  'Duelist': 'I keep one blade, one free hand, and a standing offer to settle this before witnesses.',
  'Twofold': 'There are two of me, and the one you just hit was the spare.',
  'Mindblade': 'Search me all you like: my weapon is a thought, and it leaves no wound to show.',
  'Ironwrit': 'My arms are written, and they come when I call them, from wherever they lie.',
  'Assassin': 'I have several names, each with papers and a past, and none of them was in the room when it happened.',
  'Shadow Walker': 'I step from one shadow to the next without crossing the floor between, and nobody who met me can say what I look like.',
  'Turnskin': 'I wear the beast into the fight, and I keep my hands and my voice while I do.',
  'Magic-denier': 'Magic finds no hold on me, which is a fine thing right up to the moment someone tries to heal me.',
  'Illusionist': 'The one you are aiming at is an image I left behind, and the wall beside it is not a wall either.',
  'Rune Mage': 'Make your promise with a hand on my rune, and whoever breaks it will learn what the rune was for.',
  'Necromancer': 'I pay for my spells with my own life, and the dead still owe me an answer or two.',
  'Psion': 'I heard what you were thinking just now, and I can work the latch from here.',
  'Monk': 'I wear no armour, I run across water for the length of a breath, and I turn a sword aside with an empty hand.',
  'Timekeeper': 'If you did not like what I just said, wait a moment: I will take it back and say something better.',
  'Summoner': 'What I call does my moving and my fighting, and with the clever ones I bargain rather than command.',
  'Elementalist': 'Fire or frost, it stays where I put it, and I can see the flush of your lie from here.',
  'Limner': 'What others call up, I paint: a blade in your hand, a bridge over the river, and a likeness kind enough to earn a favour.',
  'Paladin': 'My word is believed without a roll, and when you are hurt I can take the wound myself.',
  'Pagan Avatar': 'I serve one god, I work its own miracles, and in the end I let it take the body.',
  'Avenger': 'I have said your name and your wrong aloud, and I always know which way you ran.',
  'Fatewright': 'I swap two dice after they fall, and at a blind fork in the road I flip a coin and listen.',
  'Oracle': 'I see what is coming, and it comes with a burden I chose once and carry always.',
  'Pactbound': 'My power comes from a patron, at a price, and it hears every word I say in its name.',
  'Sealkeeper': 'I write my creed down and set it on what must be kept, closed or carried, and I know at once whose hand breaks the seal.',
  'Beastmaster': 'My beast and I share one turn, and either of us will take the blow meant for the other.',
  'God-denier': 'I have refused every god and kept the faith for the living.',
  // apex
  'Juggernaut': 'Nothing moves me unless I allow it, and when I walk through your line, your line moves.',
  'Tactician': 'I chose this ground before you saw it, and I have already decided which of your answers you will not be using.',
  'Blademaster': 'Miss me once and you have my answer at no charge, and if you live, I also teach.',
  'Swornblade': 'My blade has a name and a cause, and it is back in my hand every dawn wherever I left it.',
  'Faceless': 'I can wear any face I have studied for a minute, and by tomorrow nobody will recall I was here.',
  'Harbinger': 'I tell you to your face that I am coming, and the fear arrives before I do.',
  'Grandmaster': 'If I defeat you and you live, you owe me one honest answer, and that is the whole lesson.',
  'Thoughtforged': 'My will is my armour and my lifting arm, and it adds its weight to the blow.',
  'Deathless': 'While my vessel is whole, my death is an overnight matter, so do mind who is holding it.',
  'Remembrancer': 'I lay the raised dead to rest, I hold the door for the dying, and for one hour I can call back someone who is willing to come.',
  'Worldmaker': 'Everything I make bears my mark, and I carry the door to a room of my own that is not in this world.',
  'Worldspeaker': 'I ask the door, the road and the hearth what they saw, and they answer as plainly as a thing can.',
  'Death Knight': 'The hands that healed now harm, and when I fall I rise again at the next dusk.',
  'Errant': 'No power holds my word now, so each dawn I swear a small oath of my own and keep it until dark.',
  'Fatelord': 'Once a day I simply tell you what the die will show before it is rolled.',
  'Fateborne': 'I had no business surviving any of this, and yet once a day, when I should die, I do not.',
  'Incarnate': 'The power I served now lives in me, and I no longer need food, drink or sleep.',
  'Ritualist': 'I wrote the whole book by my own hand, so I know the fine print, and now and then the price goes unpaid.',
  'Bastion': 'Everyone behind me is covered, and when a blow would drop one of them, it is mine to take.',
  'Ravager': 'My rage obeys me now: I choose whom I strike, and it lasts until no foe is left standing.',
  'Spellbane': 'Once a day, for a minute, no magic works anywhere near me, and I find the quiet very restful.',
  'Champion': 'Take my challenge and your friends only get in the way, and I mean to finish without a mark on me.',
  'Manifold': 'There are three of us now, and if you do land a blow, it was not on me.',
  'Bladeless': 'My blade never leaves my hand and never leaves a mark, and it can cut a single fear clean out of your head.',
  'Panoply': 'My weapons strike from wherever they lie, and once a day five of them arrive together.',
  'Executioner': 'I need one round to study you, I know all three of your answers, and I rarely need a second stroke.',
  'Umbral': 'I send my shadow ahead to look and listen, and only light can hurt it.',
  'Protean': 'Any beast I have touched is a shape I can wear, and changing skins mends what ailed the last one.',
  'Paragon': 'I own no armour, no weapon and no coin, and my stances have lost their limits.',
  'Archpsion': 'I read you once a round at no cost, and you will never feel the touch.',
  'Gravelord': 'One order moves all my dead at once, and a bone of any age will still answer my question.',
  'Chronarch': 'I take back my last action and do a better one, and the dice are rolled anew.',
  'Phantast': 'Fail once to see through my illusion and you keep believing it until it harms you or someone shows you proof.',
  'Runescribe': 'I write runes on nothing at all, and yours I either erase or keep.',
  'Gatekeeper': 'I hold three leashes at once, and whatever you called, I can send back.',
  'Cataclyst': 'I hold fire and frost together, neither harms me, and what I leave behind does not go out or melt before dawn.',
  'Illuminator': 'I paint a place and you may walk into it: the walls stop, the fire burns and the bridge bears, though nothing in it is alive.',
  'Hallowed': 'For one minute a day every wound near me may be mine instead, and none of them will finish me.',
  'Justiciar': 'I name the quarry and its wrong, and from then on it flees, hides and lies with a disadvantage.',
  'Iconoclast': 'No servant of any god may bless or curse me without my leave, and once a day I declare this ground ours for an hour.',
  'Loomkeeper': 'I keep the dice I catch for later, and once a day I trade a death for something lesser.',
  'Prophet': 'I kept the gift and put the burden down, and what I say of the coming hour comes true the way I meant it.',
  'Hierophant': 'Give me an hour of rites and any place is sacred, and once a day I anoint a friend to ask the miracles in my stead.',
  'Herald': 'My patron\u2019s doors open onto every place I have served it, and I paid for the key with something I loved.',
  'Lawgiver': 'I write one ban on a stone, a banner or a threshold, and until dawn whoever would break it must get past me first.',
  'Wildcaller': 'Beasts follow me without being asked, and once a day every one of them within a mile answers.',
  'Fool of Fortune': 'I owe three debts to luck at any time, and my worst roll, read the other way round, is my best.'
};

// The peoples of step 1, sorted in families: the first list shows the families, the second list the kinds of the one chosen.
// "row" is the exact people string of the data (campaign_data.js) or of EXTRA_PEOPLES below: its gift and its size are read there, never written here.
// "form" is how a kind reads on the sheet; without it the kind stands alone. A people no family names still shows, on a line of its own.
var DW = 'Dwarves (Stonehammer, Ironfoot, Crystalson)', BE = 'Beastfolk, Half-Beasts (Satyrs, Centaurs, Minotaurs and so on)', EL = 'Elementals (solid, liquid, gas, plasma)',
  SP = 'Spectre (undying accursed), Legendary Soul', EN = 'Engineered (droids, clones)';
// The tree of the peoples: eight trunks. A trunk that is evil by nature carries the label; a list names the only kinds of it that do.
var TRUNKS = {
  'Homelanders': { text: 'Homelanders' },
  'Far Travelers': { text: 'Far Travelers, from other stars' },
  'Ækur': { text: 'Ækur, made and not born' },
  'Ælfs': { text: 'Ælfs, the lawful' },
  'Fæ': { text: 'Fæ, the chaotic' },
  'Dark Ælfs': { text: 'Dark Ælfs, evil by nature', evil: true },
  'Demi-Fæ': { text: 'Demi-Fæ, what outlived its body', evil: ['Ghoul'] },
  'Æsars': { text: 'Æsars, the greater spirits' }
};
// each kind of Dark Ælf serves one sin: the usual one first, then those the old tales give it
var SINS = { Goblin: ['greed', 'envy', 'gluttony'], Kobold: ['envy', 'wrath', 'pride'], Orc: ['wrath', 'gluttony', 'greed'], Hobgoblin: ['pride', 'sloth', 'lust'], Troll: ['gluttony', 'greed', 'lust', 'wrath'], Ogre: ['gluttony', 'pride', 'greed'], Bugbear: ['sloth', 'gluttony'], Trow: ['lust', 'envy', 'sloth'] };
var EVIL_LABEL = 'Born hungry, never got better. You may play one against its nature. Tell your World Master before your party finds out.';
var PEOPLE_FAMILIES = [
  { trunk: 'Homelanders', line: 'Humans', one: 'Human', row: 'Humans' },
  { trunk: 'Homelanders', line: 'Mutants', one: 'Mutant', row: 'Mutants', race: true, mutation: true },          // of any race, and a size,
  { trunk: 'Homelanders', line: 'Variants', one: 'Variant', row: 'Variants', race: true, variation: true },
  { trunk: 'Far Travelers', line: 'Far Travelers', note: 'Far Travelers begin their journey at level 6, as Intermediates.', kinds: [['Greys', 'Greys (5)'], ['Paralaxians', 'Paralaxians (6)'], ['Ghariz', 'Ghariz (11)'], ['Khazarians', 'Khazarians (7)'],
    ['Lykwarians', 'Lykwarians (1 Greater Ability)'], ['Frezian', 'Frezian (8)'], ['Levrosians', 'Levrosians'], ['Idics', 'Idics'], ['Orosians', 'Orosians (1 Greater Ability)'], ['Intactavians', 'Intactavians'], ['Vyrohk', 'Vyrohk'], ['Unkovians', 'Unkovians']] },
  { trunk: 'Far Travelers', line: 'Hybrids', one: 'Hybrid', row: 'Hybrids', parents: true },
  { trunk: 'Ækur', line: 'Engineered', kinds: [['Droid', EN], ['Clone', EN], ['Robot', 'Robot'], ['Scrapborn', 'Scrapborn'], ['Cyborg', 'Cyborg']] },
  { trunk: 'Ælfs', line: 'Elves', kinds: [['High Elf', 'High Elf'], ['Wood Elf', 'Wood Elf'], ['Star Elf', 'Star Elf']] },
  { trunk: 'Ælfs', line: 'Dwarves', form: '{} Dwarf', kinds: [['Stonehammer', DW], ['Ironfoot', DW], ['Crystalson', DW]] },
  { trunk: 'Fæ', line: 'Fae', kinds: [['Gnome', 'Gnomes'], ['Tall gnome', 'Tall gnomes'], ['Leprechaun', 'Leprechauns'], ['Fairy', 'Fairies']] },
  { trunk: 'Fæ', line: 'Beastfolk', form: 'Beastfolk ({})', kinds: [['Satyr', BE], ['Centaur', BE], ['Minotaur', BE], ['Turtle-folk', 'Turtle-folk, naturally armoured'], ['Winged folk', 'Winged folk']], other: ['Another beast', BE] },
  { trunk: 'Dark Ælfs', line: 'Goblinkin', kinds: [['Goblin', 'Goblins, Kobolds'], ['Kobold', 'Goblins, Kobolds'], ['Orc', 'Orcs, Hobgoblins'], ['Hobgoblin', 'Orcs, Hobgoblins'], ['Troll', 'Trolls, Bugbears'], ['Ogre', 'Trolls, Bugbears'], ['Bugbear', 'Trolls, Bugbears'], ['Trow', 'Trow']] },
  { trunk: 'Demi-Fæ', line: 'Undead', kinds: [['Spectre', SP], ['Skeleton', 'Skeleton'], ['Ghoul', 'Ghoul'], ['Revenant', 'Revenant'], ['Stitched', 'Stitched']] },
  { trunk: 'Æsars', line: 'Spirits', kinds: [['Greater Avatar', 'Greater Avatar, Spirit'], ['Spirit', 'Greater Avatar, Spirit'], ['Legendary Soul', SP]] },
  { trunk: 'Æsars', line: 'Elementals', form: '{} Elemental', kinds: [['Solid', EL], ['Liquid', EL], ['Gas', EL], ['Plasma', EL]] }
];
// The undead and the machines of the rulebook (1.2.1): peoples of the Age of Arcanus and of the Cyberverse.
var EXTRA_ERAS = ['Age of Arcanus', 'Cyberverse'];
var EXTRA_PEOPLES = [
  { people: 'Trow', size: 'Medium', gift: 'Charisma +2, Agility +2, Conviction \u22122, Resilience \u22122. One tier of rage' },
  { people: 'Skeleton', size: 'Medium', gift: 'Agility +2, Resilience +1, Charisma \u22122, Strength \u22121. They do not need to eat, drink, breathe or sleep. Wards and Rebuke count them among the undead' },
  { people: 'Ghoul', size: 'Medium', gift: 'Strength +2, Awareness +1, Charisma \u22123. They do not need to breathe or sleep. Wards and Rebuke count them among the undead' },
  { people: 'Revenant', size: 'Medium', gift: 'Conviction +3, Agility \u22122, Charisma \u22121. One task left undone brought them back. They do not need to eat, drink, breathe or sleep. Wards and Rebuke count them among the undead' },
  { people: 'Stitched', size: 'Large', gift: 'Sewn from several bodies and woken. Strength +2, Stamina +2, Agility \u22122, Insight \u22122. They do not need to sleep. Wards and Rebuke count them among the undead' },
  { people: 'Robot', size: 'Medium', gift: 'Insight +2, Stamina +1, Charisma \u22122, Agility \u22122. They do not need to eat, drink, breathe or sleep' },
  { people: 'Scrapborn', size: 'Large', gift: 'Put together from the parts of dead machines, and awake. Strength +2, Resilience +2, Charisma \u22122, Agility \u22122, Insight \u22121. They do not need to eat, drink, breathe or sleep' },
  { people: 'Cyborg', size: 'Medium', gift: 'Living flesh, machine limbs. Strength +2, Accuracy 1, Conviction \u22122, Resilience \u22121' }
];

// THE PRESETS of a Mutant and of a Variant. One structure for all: what it is, the one case it helps, the one lesser thing it costs.
// The changes of the three sizes and the eighteen mutations are the rulebook's own (1.1.2, 1.2.1), and so are the four other variations.
var SIZE_CHANGE = { Small: ['Agility +1', 'weapon dice one Die Power step smaller'], Large: ['Absorb +2, weapon dice one Die Power step bigger', 'Agility \u22121'] };
var MUTATIONS = [
  { name: 'Two Hearts', what: 'Two hearts beat in your chest', helps: 'an advantage die on rolls to last: a long march, a long swim, a night without sleep', costs: '\u22122 when you Sneak: the beat carries' },
  { name: 'Second Head', what: 'It is awake when you are not, and it has opinions', helps: 'an advantage die on Sense against a surprise', costs: '\u22122 when you Persuade: it does not always agree' },
  { name: 'Third Arm', what: 'One arm more than the tailor expects', helps: 'an advantage die on rolls to climb or to hold on', costs: '\u22122 on rolls to pass for someone else' },
  { name: 'Cat\u2019s Eyes', what: 'Your eyes shine in the dark', helps: 'an advantage die on Sense by sight in darkness', costs: '\u22122 on Sense by sight in bright light' },
  { name: 'Keen Nose', what: 'You know who was here, and what they ate', helps: 'an advantage die on Sense by smell', costs: '\u22122 on rolls against a stench or a gas' },
  { name: 'Gills', what: 'You breathe under water as well as above it', helps: 'an advantage die on rolls made swimming', costs: '\u22122 on rolls against smoke and dust' },
  { name: 'Tail', what: 'It moves before you do', helps: 'an advantage die on rolls to keep your balance', costs: '\u22122 when you Lie: it gives you away' },
  { name: 'Stone Skin', what: 'Grey, hard, and cold to the touch', helps: 'an advantage die on rolls against heat and cold', costs: '\u22122 on fine work with the hands' },
  { name: 'Glowing Skin', what: 'You are your own lantern, wanted or not', helps: 'an advantage die when you Intimidate in the dark', costs: '\u22122 when you Hide in the dark' },
  { name: 'No Pain', what: 'You feel nothing: someone has to tell you that you bleed', helps: 'an advantage die on rolls against torture', costs: '\u22122 on Sense to notice a wound, a poison or a sickness of your own' },
  { name: 'Backward Knees', what: 'Your knees bend the other way, and stairs have never forgiven you', helps: 'an advantage die on rolls to jump', costs: '\u22122 on rolls to ride' },
  { name: 'Second Shadow', what: 'You have two shadows, and one of them is always late', helps: 'an advantage die on rolls to draw eyes away from something', costs: '\u22122 when you Hide in the light' },
  { name: 'Forgettable Face', what: 'Nobody remembers your face, your mother included', helps: 'an advantage die on rolls to pass for someone else', costs: '\u22122 when you Persuade someone you have met before: they have not met you' },
  { name: 'Ink Skin', what: 'What you learn shows on your skin, in small neat letters', helps: 'an advantage die when you Recall', costs: '\u22122 on rolls to keep a secret from anyone who can read' },
  { name: 'Slow Blood', what: 'Your heart beats four times a minute, and takes its holidays', helps: 'an advantage die on rolls against poison', costs: '\u22122 on the roll for who begins a fight' },
  { name: 'Magnet Palms', what: 'Small iron follows you home', helps: 'an advantage die on rolls to keep hold of a weapon', costs: '\u22122 on fine work with small metal: locks, coins, needles' },
  { name: 'Ears in the Palms', what: 'You hear with your hands, so applause is terrible', helps: 'an advantage die on Sense through a wall or a door you touch', costs: '\u22122 on Sense by sound while your hands are full' },
  { name: 'Second Stomach', what: 'One for food, one for everything else', helps: 'an advantage die on rolls against bad food and hunger', costs: '\u22122 when you Hide near someone: it talks' }
];
var VARIATIONS = [
  { name: 'Small', size: 'Small', what: 'Born small for your people', helps: SIZE_CHANGE.Small[0], costs: SIZE_CHANGE.Small[1] },
  { name: 'Medium', size: 'Medium', what: 'Born of middling size, in a people that is not', helps: 'nothing of your people\u2019s size weighs on you', costs: 'nothing of your people\u2019s size serves you' },
  { name: 'Large', size: 'Large', what: 'Born large for your people', helps: SIZE_CHANGE.Large[0], costs: SIZE_CHANGE.Large[1] },
  { name: 'Long-limbed', what: 'Doors, beds and sleeves were made for others', helps: 'an advantage die on rolls to climb or to reach', costs: '\u22122 on rolls made in a tight place' },
  { name: 'Broad', what: 'As wide as the door', helps: 'an advantage die on rolls against being pushed or knocked down', costs: '\u22122 on rolls to squeeze through' },
  { name: 'Narrow', what: 'You are easy to lose behind a post', helps: 'an advantage die on rolls to slip out of a grip or a bond', costs: '\u22122 on rolls against being pushed or knocked down' },
  { name: 'Plain Face', what: 'Nobody remembers it, your friends included', helps: 'an advantage die when you Hide in a crowd', costs: '\u22122 when you Persuade someone who has met you before' }
];
// the three ranks of a curse at the start: what it gives is counted by the engine
var CURSE_RANKS = [null, { takes: 1, ceiling: 1, broken: 'from level 1' }, { takes: 2, ceiling: 2, broken: 'from level 9' }, { takes: 3, ceiling: 3, broken: 'only after level 20' }];

var API = { SIZE_CHANGE: SIZE_CHANGE, MUTATIONS: MUTATIONS, VARIATIONS: VARIATIONS, CURSE_RANKS: CURSE_RANKS, BACKGROUND_RULE: BACKGROUND_RULE, BACKGROUND_HEAD: BACKGROUND_HEAD, BACKGROUNDS: BACKGROUNDS, BUILD_TYPE_LINES: BUILD_TYPE_LINES,
  SCORE_LINES: SCORE_LINES, VOICES: VOICES, VOICE_STATUS: VOICE_STATUS, PEOPLE_FAMILIES: PEOPLE_FAMILIES, TRUNKS: TRUNKS, EVIL_LABEL: EVIL_LABEL, SINS: SINS, EXTRA_PEOPLES: EXTRA_PEOPLES, EXTRA_ERAS: EXTRA_ERAS };
root.CREATOR_DATA3MC = API;
if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
