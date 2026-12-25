/* 3MC - the open world: THE DEEP PLACES, their words, version 1.
   One line is one thing, its parts parted by "~", and the parts of a part by "|". Read by delve.js.
   Words in {braces} change with the era; [one/many] picks the form that fits the number. A line that begins with letters of F, A and C and a "~" is only for those eras.
   Room: id ~ name ~ light (0 dark, 1 dim, 2 lit) ~ what is noticed of it next door ~ features. Under it, after ">", six ways it may look.
   Feature: name | other words for it | what you see | what happens when it is used | what kind of effect | the roll, if one is needed.
   After the kind of effect: ! it does something nobody expects; > it leads next door, ^ out of the place, * to the heart of it. */
(function (root) {
  const X = {};
  // ---- rooms any place of the First Era, or any natural hollow, may have
  X.rooms = `
drip~Drip Pool~0~water falling, one drop at a time~pool|water|The pool would hide a kneeling person to the chin.|Kneel in it, and whoever passes next sees only water.|cover~stone spike|spike,stalactite|A stone spike as long as your arm hangs over the path.|One thrown stone brings it down on whoever stands below.|harm|Agility 15~row of cups|cups,cup|Clay cups stand under the drips, each with a scratch at a different height.|Drink from the fullest: it is a day old, and it clears the head.|heal~white crust|crust,lime|The drip has built a white crust over something long on the floor.|Break it off, and there is a walking stick inside, as good as when it was dropped.|find!~slow echo|echo,drip,sound|Each drop has an echo, and the echo comes a little late.|Count from one to the other, and you know how far off the next large room is.|tell!
> Water falls one drop at a time into a pool as clear as air.
> A black pool fills half the floor, and each drop rings in it.
> Somebody set a row of cups along the edge of the pool, and all but one are full.
> A drop falls on the back of your neck, and you hear yourself say a word.
> The walls sweat here, and the cold goes straight through your sleeves.
> Rings cross the pool, one after the other, and nothing has fallen in.
squeeze~Squeeze~0~a breath of thick, warm air~round boulder|boulder,stone|A round boulder sits just above the tight place.|Push it down behind you, and nothing large can follow.|block|Strength 10~worn ledge|ledge,shelf|A ledge at head height is worn smooth by many hands.|Pull yourself up, and you see into the next room unseen.|warn~caught threads|threads,wool,tufts|Threads hang on the rough stone: grey, brown, and one bright red.|Read them by their height, and you know the size of whatever goes through here.|tell|Insight 10~wedged pack|pack,bag|A pack is wedged above your head, where somebody had to choose.|Pull it down: their supper and their spare shoes are yours.|find~stone knob|knob|One knob of stone sits at the height of your ribs, polished by everybody else's.|Hang your coat on it, and from the far side it looks like a person who is stuck.|bait!
> The walls come together until you must go sideways.
> You breathe out to get through, and stone touches your chest and your back.
> Threads and tufts are caught on both walls: wool, hair, a strip of somebody's sleeve.
> Half way through you stop, because the wall against your back is warm.
> The air is thick in here, and your heart knocks at both walls.
> Someone has greased the stone at the worst place, and you slide out like a seed.
fallen~Fallen Roof~0~stones that are still settling~crooked beam|beam,prop|One beam carries everything above you.|Knock it out from a distance, and the way behind you closes.|block|Strength 15~rubble|stones,heap|The heap is loose at one corner.|Clear it for ten minutes, and there is a gap to crawl through.|open~dust|sand|Dust lies ankle deep, and it holds every print.|Read the prints, and you know how many came this way.|tell|Insight 10~hole in the roof|hole,gap|Above the heap there is a hole, and above the hole a low dark space.|Climb in and lie flat: you hear two rooms, and neither of them hears you.|cover|Agility 10~flat basket|basket|A basket sticks out from under the biggest stone, flat as a cake.|Lever up the stone: it held eggs once, and somebody's savings beneath the eggs.|find|Strength 15~knocking|knock,sound|Behind the heap something knocks: three, and then three.|It is only water in a hollow stone, but others will come to look, as you did.|noise!
> Half the roof lies on the floor, and one crooked beam holds the rest.
> You climb over broken stone under a roof that has not finished falling.
> Somebody has begun to clear this, and stacked the good stones in a neat low wall.
> A pebble rolls down the heap, takes its time, and stops at your foot.
> The dust still hangs in the air, and it tastes of chalk and old smoke.
> Through the hole in the roof you see another room, with nobody in it.
sleepers~Sleeping Shelf~1~a smell of wool and feet~dry grass|bedding,straw|Old dry grass fills one hollow.|It burns fast and smokes badly; it also makes a fair bed.|smoke~wall niche|niche,hole|A niche at the head of one shelf is plugged with clay.|Break the clay, and the sleeper's few goods are still inside.|find|Insight 10~scratched names|names,name,scratches|A name stands over every hollow, and some are crossed out.|Lie down under one and say it aloud: those who live here will use it for you.|calm!~row of pebbles|pebbles,stones|Nine pebbles lie in a row, from large to small.|Take one away, and by morning somebody has put it back.|tell!~warm hollow|hollow,shelf|One hollow is still warm.|Pull the grass over you, and you are one more sleeper.|cover
> Broad shelves of stone run along the wall, each with a hollow for a hip.
> Somebody slept here for years: the shelves are polished by backs.
> One hollow is smaller than the rest, and a row of pebbles is set along its edge.
> The dust on the nearest shelf has a fresh dent in it, the length of a body.
> It smells of wool, feet and old smoke, like any place where people sleep.
> Names are scratched above the hollows, and under one name there are four more.
hearth~Old Hearth~1~old smoke, and a little warmth~ash|cinders|The ash is as deep as your hand.|Throw it, and nobody near you sees for a moment.|cover~smoke hole|chimney,hole|A crooked hole carries the smoke up and out.|Stop it with a hide, and the whole room fills with smoke.|smoke~hearth stone|stone,flat stone|One flat stone sits higher than the others.|Lift it, and there is a small dry hole beneath.|find|Strength 10~old pot|pot,spoon,stew|The pot holds a black stew that has set like stone.|Break it up in hot water and it is food again, which is a warning about food.|heal!~ash drawing|drawing,picture|Under the house in the drawing there is a second drawing: rooms, and lines between them.|Learn it, and the next fork is no surprise to you.|tell~ring of stones|ring,river stones|The ring is made of river stones, round, and full of old water.|Heat one and throw it: it bursts like an egg.|harm!|Agility 10
> A ring of black stones stands in the middle under a hole for smoke.
> The ceiling is black above a ring of stones, and the ash is deep.
> A pot stands by the stones with a spoon in it, and the spoon stands up by itself.
> An ember wakes in the ash, looks at you, and goes out.
> It is warmer here than it should be, and something sweet has burnt.
> Somebody drew in the ash with a finger: a house, a sun, and eleven people.
stores~Store Pits~0~a smell of dry earth and mice~empty pit|pit,hole|One pit is empty and deeper than you are tall.|Lay its lid loosely, and the next to step there falls in.|harm~grain|seed,food|One pit still has grain, black on top and good below.|Scatter it, and every hungry thing nearby comes to eat.|bait~marked lids|lids,lid,mark|Each lid is marked with what lies under it.|The one with a fish on it holds no fish: it was the safest place they had.|find!~clay seals|seals,seal,thumb print|The seals are thumb prints in clay, all from one thumb.|Press your own beside them, and your things are safe here: nobody breaks another's seal.|calm!~mouse road|mice,grain road|A little road of spilled seed runs along the wall, and under a stone.|Follow it: mice know the shortest way to the next room.|open
> Round pits are sunk in the floor, and most still have lids of woven twigs.
> You walk between pits; some are covered, and one of the covers is new.
> Every lid has a mark burnt in it: a fish, a bird, an ear of corn.
> One of the lids lifts a finger's width, and lies down again.
> The room smells of dry earth and mice, and your steps sound hollow.
> The pits are sealed and the floor is swept; somebody means to live through a winter here.
crawlway~Low Crawl~0~cold clay, and no sound at all~side hole|hole,gap|A hole at floor height opens on the left.|Lie in it, and what comes through will crawl past you.|cover~loose clay|clay,mud|The clay is wet along one side.|It stops a crack, a smell or an ear.|calm~knee prints|prints,knees|The prints are deep at the start, and shallow at the end.|Whoever it was put down a load on the way: dig where the prints change.|find!|Insight 10~thin cord|cord,line|A thin cord runs along the wall at floor height, tied every few feet.|Hold it, and you need no light; pull it, and something rattles at the far end.|warn~fist hole|pipe,small hole|A hole no wider than your fist goes off into the rock.|Speak into it, and they hear you in the next room, as if you stood there.|noise!
> The roof drops to your knees, and the floor is packed clay.
> You go on hands and knees, and the clay is cold and polished.
> The clay has kept the print of every knee, and most of them go only one way.
> Your light goes out for a breath, and comes back by itself.
> Roots comb your hair from above, and the clay is cold as a fish.
> Somebody laid flat stones here for the knees, and there are fewer of them the further you go.
spring~Spring Head~1~running water~spring|water|The water is cold and safe to drink.|Drink, wash a wound, fill what you carry.|heal~cut channel|channel,gutter|The channel can be stopped with three stones laid ready.|Set the stones, and this floor is ankle deep in minutes.|water~tied cloths|cloths,cloth,strips|The cloths are all tied with the same knot, except one.|Undo the odd one: a ring is knotted in it, and somebody took back that wish.|find!~pale fish|fish|Small fish without eyes stand in the stream, all pointing one way.|They turn together when something heavy walks on the other side of the wall.|warn!~kneeling place|knees,bowl,hollow|At the edge the stone is worn for two knees, and the left one is deeper.|Kneel there, and you look under the wall, straight into the next room.|tell
> A spring breaks out of the wall and runs away down a cut in the floor.
> You hear running water before you see it: a spring, cold and clean.
> A strip of cloth is tied beside the water for every wish, and there are hundreds.
> Something pale and quick goes under the stone when your light touches the water.
> The water talks in its cut, and for a moment it is nearly words.
> The floor is worn into a bowl where people knelt to drink: two knees and one hand.
wind~Wind Hole~1~a long low moan, and a draught~air shaft|shaft,hole|Grey daylight stands at the top of the shaft.|Climb it, and you come out among bushes on the hill.|climb^|Agility 15~draught|wind,air|The air blows steadily from the way you came.|Any smoke you make here goes on ahead of you.|smoke~bone chimes|chimes,bones,threads|Thin bones hang on threads across the draught.|They fall silent whenever a door opens anywhere in the place.|warn!~whirl of leaves|leaves,whirl,corner|The leaves turn in the corner like water going down a hole.|Drop a feather in: it goes into a crack, and so does the air, and so could you.|open~breathing hole|mouth,breath|The hole breathes in while you count nine, and out while you count nine.|Call while it breathes in, and your voice comes out on the hill, asking for help.|noise!
> A hole high in the wall breathes in, waits, and breathes out.
> Cold air moves through here without stopping, and it moans in the rock.
> Dry leaves go round and round in the corner, and never come to rest.
> The moaning stops when you step in, and starts again when you breathe out.
> Cold air lays a hand on your chest, and your ears close.
> Someone hung bones on threads here, and the wind plays them badly.
drum~Drum Stone~0~a hum that you feel in your feet~slab|drum,stone|It rings deep when you so much as brush it.|Strike it, and everyone in the place hears where you are not, once you run.|noise~offerings|bones,heap|Small bones are stacked beneath it, sorted by size.|They clatter when moved; laid across a door, they warn you.|warn~song marks|marks,song,edge|The song marks come in rows of seven, and one row has been rubbed out.|Beat them out softly, and everything here that has a temper loses it for a while.|calm!|Charisma 10~knee hollows|hollows,knees|Two hollows face each other across the stone, worn by two people over many years.|Kneel in the lower one, and your ear is at a crack: somebody used to listen here.|warn~third foot|foot,small stones,feet|The slab stands on three round stones, and one has moved.|Kick it out, and the slab comes down across the way like a door.|block|Strength 15
> A slab stands on three small stones, clear of the floor on every side.
> One great flat slab rests in the middle, worn by the heels of hands.
> Two hollows for the knees are worn in the floor, one on each side of the stone.
> The slab is humming, very low, though nobody has touched it.
> Your own steps come back to you through the floor, a little late.
> Marks run round the edge of the slab, long and short, like a song written down.
forecourt~Forecourt~2~daylight, and a crow~blocking stone|stone,slab|A great stone stands beside the mouth, ready to be walked shut.|Two strong people or one good lever can close the mouth.|block|Strength 20~cup marks|cups,marks|Small cups are ground into the first stone, some with water in them.|Count them: there is one for each person laid inside.|tell~stone faces|faces,tall stones|Two of the tall stones have faces, and both look at the third.|Stand where they look: the ground is soft there, and something was put in it.|find!|Insight 10~laid grass|grass|Fresh grass lies across the doorway, blade beside blade.|Step on it, and somebody will know; lift it and lay it back, and nobody does.|warn
> Two rows of standing stones lead you down to a dark mouth.
> The hill has been cut open here, and tall stones hold the cut.
> Grass has been laid across the doorway this morning, and it has not wilted.
> A crow sits on the tallest stone and looks from you to the dark, and back.
> The air that comes out of the hill is colder than the air that goes in.
> Rain has filled the cups in the stones, and each one holds a small round sky.
offering~Offering Shelf~0~a smell of barley and old fat~pots|jars,sherds|The sherds are sharp and there are hundreds.|Spread them on the floor, and no bare foot crosses quietly.|warn~whole pot|jar,pot|One pot at the back was never broken.|Its wax is sound, so what it holds is still good.|find~three berries|berries,leaf|Three red berries lie on a leaf, and the leaf is still green.|Eat one, and leave one thing of your own: whoever brings them will not hunt you today.|calm!~stack of bases|bases,discs|The knocked-out bases are stacked at the end, round as flat loaves.|Roll one down a passage, and it sings all the way.|noise!
> A long shelf holds pots, and each pot was broken on purpose.
> Pots stand along the wall with their bases knocked out.
> Someone has left a fresh thing among the old: three berries on a leaf.
> A pot rolls to the edge of the shelf, rocks there, and thinks better of it.
> The dust smells of barley and fat, and your mouth waters, which surprises you.
> The newest pots are the worst made; by then nobody had time for the dead.
bones~Bone Shelves~0~a silence that has weight~skulls|skull,heads|Each skull has a different dot of red paint.|Turn the one with two dots, and a stone moves behind it.|open|Insight 15~long bones|bones|They are dry and light.|Thrown down a passage, they sound like many feet.|noise~turned skull|wall skull|The one skull that faces the wall has been dusted, and the others have not.|Turn it back: a face is scratched in the bone, and it is the murderer's.|tell!~loose teeth|teeth,tooth|Teeth lie along the foot of the shelf like spilled seed.|Scatter them behind you: nobody with bare feet will follow at a run.|warn~shell of paint|paint,red paint|A shell of red paint was left open, and it is still wet.|Put a dot on your own brow: from across the room, you are one of them.|cover!
> Long bones lie on the shelves on the left, and skulls look at them from the right.
> The dead were taken apart here and put away tidily.
> One skull has been turned to face the wall, and the others seem to know why.
> There is a small dry tap: a tooth has fallen, and it rolls to your foot.
> The shelves are full; the last of the dead were stood in the corner, leg by leg.
> Every bone is brown and clean, and somebody has dusted this week.
gravboat~Boat Room~0~a slow creak, as of wood on water~boat|hull|The planks of the boat are sound, and tied, not nailed.|Turned over, it hides two people or bridges a gap.|cover~paddles|paddle,oars|Six paddles lie across the seats.|One of them is long enough to lever a slab.|open|Strength 10~water line|line,wet line|The water line on the wall is as high as the side of the boat.|Touch it and taste: it is sea, and it was not here yesterday.|tell!~bundle in the bow|bundle,bow|A bundle is tied in the bow with three kinds of knot.|It holds what you need for a crossing: a hook, a line, a skin of water.|find
> A whole boat sits here, a day's walk from any water.
> A boat fills the room from wall to wall, with its paddles laid across it.
> The boat rocks, very slightly, on the dry floor.
> A wet line runs along the wall, at the height where water would be.
> The floor under the boat is white with old salt, and it crunches.
> Somebody lay down in the stern, once, with a stone for a pillow.
feast~Feast Room~0~old smoke, and roast meat~great bowl|bowl,cauldron|The great bowl is as wide as your arms.|It makes a poor shield, and a fine noise if you drop it.|noise~sealed jar|jar,mead|One jar is still stopped with wax and smells of honey.|It would please anyone who lives here, if you bring it to them.|bait~licked bowl|clean bowl|One bowl has been licked clean, and not long ago.|Put food in it and stand back: you see who eats here, and from which side they come.|bait~clay dog|dog,small bowl|The clay dog has lost one ear, and somebody has licked the break smooth.|Turn it round, and a slab clicks in the floor: somebody's joke for a grandchild.|open!
> Places are set for twelve, and nobody was ever meant to come.
> Bowls stand in a ring on the floor, with a joint of meat now only bone.
> Twelve bowls stand ready, and one of them has been licked.
> A crumb drops from somewhere above, into an empty bowl.
> It smells of smoke and roast, though nothing has burnt here for nine lives of men.
> One place is laid with a child's bowl, and a clay dog stands in it, on guard.
houndgrave~Hounds' Grave~0~a smell of dog~collars|collar|The collars are stiff, and each has a name cut in it.|Wear one, and the beasts here take longer to be sure of you.|calm~mounds|mound,graves|One mound has been opened from inside the circle.|Look in it: something was hidden under the dog.|find|Insight 10~fresh bone|bone|The bone on the third mound is from this morning, and nobody has bitten it.|Take it along, and any hound in this place will talk terms.|bait~unfinished collar|eighth mound,small mound|The eighth collar is only half twisted.|Finish the knot, and tonight something warm lies down against your back.|calm!
> Eight dogs were buried here in a circle, facing out.
> A ring of small mounds, and on each a collar of twisted hide.
> Someone still brings them bones: a fresh one lies on the third mound.
> You cross the ring, the hair rises on your arms, and something sniffs at your hand.
> You catch yourself walking on the tips of your feet, so as not to wake them.
> The eighth mound is smaller than the rest, and its collar was never finished.
corbel~Round Vault~0~an echo of steps~top stone|keystone,capstone|A thread of daylight shows beside the last stone.|Push it up and out, and there is a way to the hilltop.|climb^|Strength 15~echo|walls,middle|A word spoken in the middle comes back from every side.|Speak there, and nobody can tell where you are standing.|noise~thread of light|light,straw|Once a day a thread of light comes in and crosses the floor.|Mark where it stops: the stone there is scratched, and it turns.|open!|Insight 10~winter strokes|strokes,winters,count|A stroke was cut for each winter, more than you care to count.|They stop, begin again in another hand, and the newest is white with dust.|tell
> The roof closes over you ring by ring, and ends in a single stone.
> You stand up straight at last, in a round room like the inside of a pot.
> You cough, and the room coughs back, a little deeper.
> Daylight as thin as a straw stands in the middle, and dust walks up it.
> The stones overlap like the scales of a fish, and not one of them is cut.
> Someone kept a count of winters on the wall, one stroke for each.
robbers~Robbers' Dig~0~a breath of open air, and loose earth~digging stick|stick,antler|A digging stick is still wedged in the hole.|Pull it, and the hole falls shut; dig with it, and it opens.|open|Strength 10~dropped sack|sack,bag|A sack lies split where somebody dropped it.|They left the heavy things, and took the light ones.|find~robbers' plan|plan,drawing|The plan on the wall shows the rooms, and a cross where they gave up.|Add what you know, and you see the room they missed.|tell|Insight 10~torch ends|torches,grips|Of the three torch ends, two are pushed in deep, and one sits loose.|One comes out too easily, and what they hid from each other is behind it.|find!
> A rough hole comes in through the wall, and it was not made by the builders.
> Somebody dug in here from the hill and left in a hurry.
> Three burnt torch ends are pushed into the earth wall, down to the grip.
> Fresh earth trickles from the hole, and for a moment you hear the wind outside.
> After all this time it still smells of sweat in here, and of somebody's onions.
> The robbers drew a plan on the wall, and then rubbed out half of it.
loomgrave~Weaver's Grave~0~a soft knock, wood on wood~loom weights|weights,stones|Twenty stone weights hang on sound thread.|They make good sling stones, or a line that rattles.|warn~cloth|weave,blanket|The cloth on the frame shows a map of this hill.|One corner shows a passage you have not found.|tell|Insight 10~shuttle|thread,loose thread|The thread from the shuttle runs away over the floor into the dark.|Wind it up as you walk: it takes you out the way she used to go home.|open!~hanks of wool|wool,hanks,colours|Hanks of wool hang on pegs: red, blue, and a grey like rain.|The red stops blood; the grey, burnt on a threshold, keeps small biting things out.|heal!
> A loom stands over the one who worked it, still strung.
> Stone weights hang in a row from a frame, above a long narrow mound.
> The cloth on the loom is a finger longer than the dust on it.
> A shuttle lies on the floor, and the thread from it goes out of the room.
> The wool still smells of sheep, and the mound smells of nothing.
> Colours you have no name for hang on the wall in hanks, tied by season.
longbed~Long Bed~0~a sweet dry smell, like old honey~stone bed|bed,slab|The slab of the bed has a finger hole at one end.|It slides, and there is a hollow beneath it.|find|Strength 15~grave goods|goods,treasure|The grave goods are laid in reach of the right hand.|Leave one thing of your own, and those who watch let you pass.|calm~painted roof|roof,paint|The roof is painted with every road out of the land.|One of the roads begins in this room.|tell~ring of lamps|lamps,lamp|Ninety stone lamps stand in a ring, so close that they touch.|Light one, and the fire goes round by itself: for an hour this room is day.|light!~closed hand|hand,fist|The closed hand is clean, and one finger of it is not quite closed.|Open it gently: it holds the thing that no robber found.|find!|Agility 10
> One great bed of stone holds one small person, and everything they owned.
> The last room is the largest, and the bed in it is made for a giant.
> Dust lies thick on everything here, except on the hand of the one in the bed.
> Your light finds gold on the floor, thin as skin, in the shape of two feet.
> It smells of honey here, and of cold stone, and of something that was a flower.
> Round the bed stand ninety small stone lamps, all dry, all facing in.
shafthead~Shaft Head~2~daylight, a long way up~notched trunk|ladder,trunk|The trunk has a step cut every foot.|Pull it up after you, and nobody follows for an hour.|block|Strength 10~basket line|basket,rope|A basket hangs over the edge on a plaited line.|It holds a child, or a hundred pounds of stone.|move~rope grooves|grooves,rim|Grooves are worn in the rim, side by side.|Set your line in the deepest, and it runs without a sound.|calm~calling stone|flat stone,whistling stone|A flat stone with a hole in it hangs from the frame.|Blow across it: the note goes down every gallery, and it means food.|noise!
> A round shaft goes down into white rock, wide enough for two.
> You stand at the lip of a hole with a notched trunk for a ladder.
> The rim is grooved by ropes: forty grooves, and the deepest takes your whole thumb.
> A stone slips from the edge, and you count to six before you hear it.
> Cold air comes up the shaft, with a smell of wet stone and tired people.
> Hides are stretched over half the hole to keep off the rain, and they drum.
flintrun~Flint Gallery~0~fine white dust in the air~flint band|flint,seam|It breaks into edges sharper than any knife you own.|Knock off a piece, and you have a blade that lasts one fight.|find|Strength 5~chalk pillar|pillar|One pillar was left to hold the roof, and cut too thin.|Break it as you leave, and the gallery comes down.|block|Strength 15~stuck pick|pick|The pick went in, and nobody ever got it out.|Pull, and a slab of chalk comes with it: there is a hollow behind, and air.|open!|Strength 15~hand prints|prints,hands|White hands go along the wall at shoulder height.|Put your own in them: they leave out one stretch of wall, and so should you.|warn
> A band of black flint runs along both walls at knee height.
> You crawl beside a black shining seam, and the roof is a hand above you.
> Chalk dust has fallen here like snow, and the only tracks in it are yours.
> A pick is still stuck in the wall, and a stone lamp stands under it, half full.
> Something scratches in the chalk, a little ahead, and stops when you stop.
> White hand prints go along the wall, where somebody felt their way without a light.
chipfloor~Chipping Floor~1~a thin ringing, like broken pots~flint chips|chips,flakes|They lie between you and every way out.|Sweep a path, and you walk quietly; leave them, and nobody else does.|warn~anvil stone|anvil,block|A block with a hollow in it, where the workers sat.|Under it they kept the best pieces out of sight.|find|Insight 10~half-made knives|knives,knife,blades|Forty knives lie here, all broken in the same place.|The forty-first is whole, and it is hidden among the broken ones.|find!~seat hollows|hollows,seats|Six seats are pressed into the chips.|Sit in the third, and you see both ways out without turning your head.|warn
> The floor is a hand deep in chips that ring underfoot.
> You cannot take a step here without a sound like broken pots.
> Six people sat here in a ring, and one of them had a child in the lap.
> Sparks jump under your heels, blue, and gone.
> Half-made knives lie where they were dropped, all with the same mistake in them.
> The dust scratches your throat, and your cough rings like a dropped plate.
antlers~Antler Store~0~a dry rattle, like many small teeth~antler picks|picks,antlers|Some of the picks are hardly used.|One makes a good hook, a good pick or a bad spear.|find~stack|pile,heap|The stack is held by one crossed pair.|Pull that pair, and it all comes down with a roar.|noise~antler seat|seat|On the high seat every point has been sharpened, and all of them face outward.|Sit down, and they close round you like a hedge: nobody reaches you easily.|cover!~family marks|marks,handles|A fish, a sun, two lines: every handle is marked.|Carry one with a mark, and that family above still owes you a supper.|calm
> Red deer antlers are stacked to the roof, hundreds of them, worn at the tip.
> Every tool the diggers wore out was brought here and piled up.
> One antler in the pile is still joined to its deer.
> The pile settles by itself when the air moves, with a sound like many small teeth.
> Each pick has a mark cut in the handle, and soon you begin to know the families.
> Somebody built a high seat out of antlers, and sat in it, facing the way in.
props~Propped Room~0~the creak of wood under a load~cracked props|prop,trunks|Four props are split along the grain.|Tie a line to them, and you can drop the roof from the next room.|harm|Strength 15~wedges|wedge|A row of spare wedges lies by the wall.|Drive one under any door, and it stays shut.|block~leafing prop|leaves,green prop|One dead prop has four green leaves, and something has nibbled at the fifth.|Cut the bark: the sap is sweet, and a mouthful keeps you going until night.|heal!~running dust|dust,crack|The thin white thread of dust has built a cone on the floor, as high as your knee.|Watch it: when it turns grey, you have as long as it takes to say so.|warn
> Tree trunks stand everywhere, holding up a roof that wants to come down.
> You count thirty props, and four of them are cracked.
> One prop creaks, the next one answers, and it goes round the whole room.
> Somebody carved a face on every prop, and those under the worst stones are screaming.
> It smells of resin in here, and one of the dead trunks has put out leaves.
> White dust runs from a crack in the roof, thin as thread, and does not stop.
spoil~Spoil Heap~0~small stones, rolling~slope|heap,stones|One wrong step sends the whole slope moving.|Start it from the top, and it buries the way below.|harm|Agility 15~thrown bowl|bowl,lamp|A little stone lamp sits half way up, with fat in it.|It burns for an hour, and gives no smoke.|light~sliding hide|hide,track|A greased hide lies at the top of a smooth track.|Sit on it, and you are at the bottom before the stones are.|move!~blue stones|blue stone|A line of blue stones goes up the heap, one every three steps.|Tread only on those, and nothing moves under you.|cross|Insight 10
> All the rock nobody wanted was thrown here, in a slope up to the roof.
> A hill of broken stone fills the room, loose from top to bottom.
> One stone starts from the top, and eleven more decide to come along.
> Among all the grey there lies one blue stone, and further up another.
> Somebody slid down this heap for fun: there is a smooth track, and a hide to sit on.
> Nothing lives here, and it is still the busiest room in the hill: something always rolls.
blackseam~Black Seam~0~a ticking, like stone that cools~black wall|wall,mirror|The wall is so smooth that it shows who is behind you.|Watch it, and nothing comes at your back unseen.|warn~shrine of picks|picks,shrine|Every digger left a pick here on the last day of work.|Take none, and those who live here think better of you.|calm~hanging block|block,great block|A block as big as a calf hangs by its one uncut side.|Three blows bring it down: flint for a village, if you can carry a village's load.|find|Strength 15~spiral of chips|spiral,chips|The chips lie in a spiral, large on the outside, small within.|Walk it to the middle: the floor there is wood, with earth on top.|open!
> The best flint in the hill is here, a wall of it, black as water at night.
> The gallery ends at a black wall that shows you your own face.
> Your light goes into the black wall, and comes back from further in.
> One great block has been cut free on three sides, and left to hang by the fourth.
> It is so still that you hear the stone tick as your light warms it.
> The floor is clean, and someone has laid the chips in a spiral.`;
  X.rooms += `
cavemouth~Cave Mouth~2~daylight, and birds that quarrel~trodden ground|ground,tracks|The ground shows many feet going in, and fewer coming out.|Study them, and you know what lives here before it knows you.|tell|Insight 10~hanging hide|hide,curtain|A stiff hide hangs across the inner half.|Let it fall behind you, and no light gives you away.|cover~skull on a stick|skull,stick,flower|A wolf's skull on a stick marks the line where visitors stop.|Take the flower, and you are a guest; take the skull, and you are a problem.|calm!~mud nests|nests,birds,swallows|Mud nests hang in rows from the lip of the cave.|When all the birds leave at once, something is coming out.|warn
> The mouth of the cave is wide and low, and the ground is trodden hard.
> Daylight goes in ten steps, and then it stops.
> Old soot and new droppings: people lived here once, and birds do now.
> A cow stands in the mouth of the cave, looks in, and will not go further.
> Outside the wind is loud, and one step in, it is gone.
> Somebody planted a stick with a skull on it, and somebody else put a flower in its teeth.
handwall~Wall of Hands~0~a smell of wet clay~smallest hand|hand,child's hand|The smallest hand is low down, beside a crack.|Put your hand there, and you feel air: the wall is thin.|open|Strength 15~missing fingers|fingers,hands|The hands on the right have fewer fingers.|They point; follow them, and you miss the bad ground.|tell~six-fingered hand|sixth finger,highest hand|The highest hand has six fingers, and the paint on it is a little fresher.|Climb up and lay your own on it: a small door of stone gives, under the roof.|open!|Agility 10~warm places|warm wall|The wall is warm inside every painted hand.|Put your back against them for a while, and small hurts leave you.|heal!
> Red hands cover the wall, hundreds of them, and all are left hands.
> Somebody blew red paint round every hand in the tribe, down to the smallest.
> One of the hands has six fingers, and it is the highest of all.
> The paint round one hand is still sticky, and the hand is your size.
> The wall is cold everywhere, except inside the hands.
> They go up far past your reach; somebody was held up high to do it, and wriggled.
ochre~Ochre Store~0~a smell of earth after rain~red dust|dust,ochre,paint|The dust hangs in the air at every step.|Blow it into a room, and it shows whatever hides there.|warn~grinding stone|stone,quern|A heavy stone sits in a hollow stone.|It rolls downhill, once you lift it out.|harm|Strength 10~red footprints|footprints,prints|The red footprints end at the wall, and the last one is cut in half by it.|Push where they stop: the stone turns on a pin, and so did whoever walked here.|open!|Strength 10~shells of paint|shells,mixed paint|Nine shells hold nine colours, and one is still wet.|The black never comes off: mark a face or a door with it, and it stays marked.|tell
> Lumps of red and yellow earth are sorted along the wall by colour.
> The dust here is red, and so are you, a minute after you come in.
> Shells of mixed paint stand on a ledge, each with a hair brush laid across it.
> Red footprints go round the room, up to a wall, and end there.
> It smells of earth after rain in here, and of fat.
> Someone tried every colour on one stone, and liked the yellow best: it is nearly gone.
bearbeds~Bear Beds~0~a smell of bear~claw marks|scratches,claws|The scratches go higher than you can reach.|Hang something there, and the owner knows it has been outdone.|calm~hollow|beds,bowls|The deepest hollow is out of sight from the door.|Lie flat in it, and you are part of the floor.|cover~winter grease|grease,fat,black clay|The clay is black with the grease of a hundred winters.|Rub it on, and no cold bites you today.|heal!~small skeleton|skeleton,cub|The bones of the cub lie as it went to sleep, with a little moss over them.|Cover it with earth: what lives here will let you pass once, and not make a sound.|calm!
> The floor is pressed into round hollows, each as wide as a hut.
> Great bowls in the clay show where big things slept through winters.
> One of the bowls in the clay is still warm, and it is the largest.
> A tuft of brown hair turns over on the floor, in no wind that you can feel.
> It smells of fat, old grass and a very long sleep.
> A small skeleton lies in the smallest bowl, with its paws over its nose.
curtain~Stone Curtain~0~one thin clear note~stone folds|folds,curtain,sheets|Each fold gives a different note.|Play them, and the whole place listens, friend and foe.|noise~gap behind|gap,space|There is a space behind the folds, one body deep.|Stand in it without a light, and you are gone.|cover~peep hole|hole,eye|A hole in the thinnest sheet is just the width of an eye.|Look through: the stone brings far things near, and you see who stands in the next room.|tell!~broken piece|piece,splinter|A splinter of the thin stone lies on the floor, sharp and clear.|Hold it before a flame: the light turns red, and beasts will not cross it.|light!
> Thin sheets of stone hang from the roof like washing.
> The stone here is folded and so thin that light goes through.
> You hold up your light, and the stone glows like an ear in the sun.
> One of the sheets has a hole in it, and an eye's width of dark behind.
> Water runs down the folds without a sound, and leaves them a hair thicker.
> A thin piece has broken off here, and someone laid it back in its place.
flute~Flute Niche~0~a low note, held too long~bone flute|flute,pipe|It has five holes and a crack.|One low note makes beasts stop and turn their heads.|calm~flat stone|stone,seat|The stone is a seat, and faces a thin place in the wall.|Sit, and you hear every word from the next room.|warn~list of birds|birds,carvings|A bird is cut in the wall for every hole of the flute, and in an order.|Play them so, and a real bird answers from outside, on the side where the way out is.|tell!|Insight 10~worn floor|floor|The floor is worn smooth by years of people sitting still.|Rest here for an hour, and it does you as much good as three.|rest!
> A small high room holds a bird-bone flute on a flat stone.
> One flute lies here on its own, and the dust round it is old.
> The draught finds the flute before you do, and gets one low note out of it.
> The floor is worn all round, as if a crowd came here to listen, and often.
> It is the only warm room in the cave, and you find that you have sat down.
> Small birds are cut in the wall, one under the other, like a list.
beasthall~Hall of Beasts~0~a smell of blood and egg~blind herd|herd,paintings,beasts|Every beast is painted without eyes, except one.|Touch the eye, and the stone round it turns.|open|Insight 15~painter's scaffold|poles,scaffold|Poles are still tied into a frame against the wall.|Climb it, and you are above every head in the room.|climb|Agility 10~wet wound|wound,red|The red on one bull's side is wet.|Smear a little on your hands: beasts here smell the herd on you, and step aside.|calm!~scratched outlines|outlines,bare roof|The next picture is scratched in, and not yet painted.|It shows this room from above, and you in it.|tell!
> Painted beasts run round the whole room, larger than life, and none of them has eyes.
> The walls are full of running animals, and your light makes the legs move.
> Bulls, horses, a deer as long as a hall; and low down a mouse, done with equal care.
> A drop hangs from a painted wound, red and round, and it falls.
> The paint smells of blood and egg, and not all of it is old.
> Half the roof is bare and smooth, with the next beasts already scratched in.
icemouth~Ice Mouth~2~daylight on ice, and dripping~hanging ice|icicles,ice|Icicles as thick as your leg hang over the path.|One loud shout may bring them down.|harm|Fortune 15~old rope|rope,line|A frozen rope goes in along the wall.|Follow it, and you keep to the safe ice.|tell~row of sticks|sticks,stick|Each stick in the row has a name cut in it, and a thumb of snow on top.|Add one for yourself: it is how people here know when to come and look.|calm!~air bubbles|bubbles,clear ice|Bubbles hang in the ice of the wall, as big as fists.|Break one and breathe: the air is older than the hill, and your head clears.|heal!
> Green ice hangs over the way in like the edge of a roof.
> The hill ends in a wall of ice, and there is a hole at the foot of it.
> The ice groans, a long way in, like a door that somebody else has opened.
> Water runs out over the sill, and your foot goes through a skin of new ice.
> A row of sticks stands in the snow, one for each who went in; one has fallen.
> The cold comes out to meet you, and takes the feeling from your face first.
blueway~Blue Passage~1~blue light~clear wall|wall,ice|Shapes move on the far side of the clear wall.|Watch, and you count them before they count you.|warn~smooth floor|floor|The floor slopes and has no grip at all.|Sit down, and you slide fast into the next room.|move~bent light|corner,bend,light|The light goes round the bend inside the ice.|Stand at the turn: you see into the next room, and nobody there sees you.|tell!~frozen fish|fish,pike|A pike hangs in the ice, with a smaller fish half way into its mouth.|Cut it out: both are as fresh as on the day they met.|bait
> The ice is so clear here that daylight comes through ten feet of it.
> You walk through blue light, and your own shape walks beside you in the wall.
> A fish hangs in the wall at the height of your eyes, in the middle of a turn.
> The ice cracks from end to end with one great shot, and then nothing else happens.
> Your breath freezes on your lip, and falls off when you speak.
> The passage bends, and the light bends with it, so that you see round the corner.
larder~Frozen Larder~0~cold, and no smell at all~frozen meat|deer,meat,carcass|One deer was cut this week.|Take meat, and you can feed or fool anything hungry.|bait~bone hooks|hooks|The hooks are sharp and set at head height.|They hold a line, a coat or a careless foe.|harm~hat on a hook|hat,seventeenth hook|The fur hat on the seventeenth hook is the only thing here without frost on it.|It is warm and good; inside, somebody scratched the meat on the sixteenth, with a face.|tell!~frost fur|frost|Frost stands on the old meat, a finger thick.|Rub it on a burn or a bite, and the pain goes to sleep.|heal
> Whole deer hang from hooks of bone, frozen hard.
> Meat hangs in rows here, and some of it is very old.
> Frost has grown on the meat like fur, except on one piece, which is new.
> The carcasses turn a little on their hooks, all together, and stop all together.
> Nothing in here smells at all, and that is the strange thing about it.
> The hooks are marked with cuts, one to forty, and a hat hangs on the seventeenth.
crack~Great Crack~0~cold air that comes from below~crack|gap,crevasse|Cold air rises out of the crack.|A running jump clears it; so does a push.|harm|Agility 10~trunk|log,bridge|A trunk lies along the near side, iced to the floor.|Break it free, and it is a bridge until you pull it in.|cross|Strength 10~lone boot|boot|The boot on the far edge is neatly tied, and it rattles in the wind.|It is full of small shells: somebody paid to cross, or meant to.|find!~old loops|loops,old rope,knots|Loops of rope are frozen into both edges.|They hold: hang from them, and you go along the crack instead of over it.|climb>!|Agility 10
> A crack crosses the floor from wall to wall, and you cannot hear a stone land.
> The floor is split in two here, with four feet of nothing between.
> Loops of old rope show where people once tied themselves together.
> The two sides move while you watch, by the width of a hair.
> The cold that comes out of the split blows your hair straight up.
> A boot stands on the far edge by itself, with the toe towards the drop.
frozencamp~Frozen Camp~0~the creak of a frozen tent~tent|hides,shelter|The hides are stiff but whole.|It keeps out the cold for one night, or wraps one person.|rest~sledge|sled|The sledge has bone runners and will still run.|Load it and let it go: it stops for nothing.|harm|Strength 10~five bowls|bowls,bowl|Five bowls stand in a row, and in each there lies one bean.|Set out a sixth, and you sleep here without a dream or a visitor.|rest!~small fire|fire,ashes|The last fire was no wider than a hand.|The ice melted under it and froze again, with a pouch in it.|find|Strength 5
> A camp stands in the ice: a tent, a fire, a pot, and nobody.
> Someone camped here long ago, and the ice kept every mitten.
> The pot still has soup in it, hard as a stone, with the print of a thumb.
> The flap of the tent moves, although the ice has held it for a hundred years.
> Five beds, five bowls, four pairs of boots.
> They burnt the poles, then the spoons, then the toys; the last fire is very small.
icestair~Ice Stair~0~a high thin ringing~frozen fall|stair,waterfall|Water still runs deep inside it.|Hack one hole, and the floor below is wet, then smooth.|water|Strength 10~cut steps|steps,holds|Somebody cut small steps up one side.|They go up to a ledge that looks over both doors.|climb|Agility 10~strewn ash|ash|Ash lies on every second step.|Tread where it is grey, and you climb as if it were stone.|cross~ringing ridges|ridges,note|Every ridge of the fall has its own note.|Strike the lowest: loose ice comes down two rooms away, on somebody else.|harm!|Fortune 10
> Water froze here as it fell, step on step, into a stair for nobody.
> A frozen waterfall fills the room, white and ridged like a stair.
> Deep inside the white, something dark goes down, slowly, on the other side.
> The ice rings when you touch it: high, then lower, and lower again.
> Your hand sticks to the ice, and you leave a little of it behind.
> Someone has strewn ash on the steps, and it is still grey on the white.
frozenbeast~Beast in the Ice~0~meltwater, ticking~beast|animal,shape|It is whole, down to the eyelashes.|A fire under it for an hour would bring you its tusks.|find~melt line|edge,wet ice|The ice before it is wet and thin.|Warm it, and the face of the wall drops off in one piece.|harm|Insight 10~garland|dry grass|A garland of dry grass hangs on two pegs, under the great head.|Those who hung it come on the longest night, with food: there is some left behind it.|find!~yearly marks|marks,line|Somebody scratched a line round the shape again and again, one for each year.|It has moved a hand to the left: it walks towards the thin side.|tell!
> A beast stands in the wall, deep in the ice, with grass in its mouth.
> Something large was walking here when the ice came, and it is still walking.
> The beast has turned its head since the marks on the ice were made.
> A drop has run down from its eye, inside the ice, and stopped half way.
> Someone has hung a garland where its neck would be.
> It is so large that you took it for the wall, until you saw the hair.
blueroom~Blue Room~1~warm air, which is wrong here~warm stone|stone,heat|One stone in the middle is as warm as a loaf.|Sleep beside it, and the cold cannot reach you.|rest~thin roof|roof,ice|The roof is thin, and the sun stands right above.|Break it, and light and cold fall in together.|light|Strength 15~white flowers|flowers,ring|White flowers grow in a ring on the bare wet stone.|Chew one, and no cold can hurt you before the next dawn.|heal!~reaching shape|shape,figure,hand|A figure stands in the wall with one hand out.|The hand is a finger's depth from the air, and there is something in it.|find!|Strength 10
> The heart of the ice is a round room, blue on every side, and warm.
> You come into a wide blue room where the ice drips and never freezes.
> Shapes hang in the blue walls at every height, and the nearest is reaching out.
> The drip in here has a beat, slow and steady, and your own heart begins to follow it.
> White flowers grow in the middle of all this ice, in a ring, in bloom.
> There is no sound but water here, and no smell but clean.
trunk~Hollow Trunk~1~wind in leaves, a long way up~inner bark|bark,walls|Strips of bark hang loose, dry as tinder.|They make a torch, or a fire that shuts this way.|light~knot hole|hole,window|A knot hole looks out on the way you came.|From it you can see who follows you.|warn~small gifts|gifts,tooth,bead,cracks|Small gifts are pushed into every crack of the wood.|Push in one of your own, and the roots on the stair below lie flat for you.|calm!~fresh web|web,spider|A web hangs across the way in, wide as a door, and whole.|Duck under it and leave it so: whoever follows will think that nobody came.|cover!
> The oldest tree here is hollow, and there are steps down inside it.
> You step into a tree wide enough for six to sit in.
> The wood creaks round you like a ship, and far above there is wind in leaves.
> A spider has closed the way in with a web, some time this morning.
> It smells of old rain in here, and your voice goes up and does not come back.
> People have pushed small things into the cracks: a tooth, a bead, a folded leaf.
rootstair~Root Stair~0~a smell of rain~thick root|root,step|One root bends under you and springs back.|Tie it down, and it hits like a fist when freed.|harm|Insight 10~fine roots|hair,threads|Hair-thin roots hang everywhere, and they tremble at each step.|Hold one, and you feel who is walking near by.|warn~tied steps|cord,ties|Four of the steps are only tied on.|Undo the knots when you are down: the stair keeps its look, and loses its middle.|harm!~polite root|moving root|One root draws back whenever you come near.|Ask it for water: it points, and it has never been wrong.|tell!
> Roots cross here so thickly that they make a stair.
> You go down from root to root, and the earth smells of rain.
> Some of the steps are tied on with cord, where the roots did not see fit to grow.
> A root draws aside from your foot, politely, and you wish it had not.
> Earth patters down the stair behind you, as if somebody followed, and nobody does.
> The bark is worn white in the middle of each step, by many small feet.
saproom~Sap Room~0~a smell of pine and honey~wet sap|sap,resin|It holds a boot fast in a minute.|Smear it on a floor or a handle, and somebody stays there.|block~amber lumps|amber,lumps|Old sap has set into lumps, clear as honey.|A lump burns for an hour with a sweet smell.|light~man in the sap|man,shape,gold man|A man stands in the sap with both arms up, as if to stop you.|Look where he looks: one hole over your head drips faster than the others.|warn!~slow drip|drops,cup|Sap drips from one hole, a drop for every ten breaths.|Catch it in your hand: it closes a cut, and tastes of summer.|heal
> Sap runs down the walls, slow and gold, and it has caught things.
> The walls shine with sap, and there are birds in it.
> A bee is walking out of the sap, one leg at a time, and has been since spring.
> The light in here is yellow, and so are your hands.
> Your boots come up with a kiss at every step.
> There is the shape of a man in the wall, gold all through, with his arms up.
mushrooms~Mushroom Beds~1~a smell of fresh bread, and earth~white caps|mushrooms,crop|They smell of bread, and the tops are clean.|Eat one, and you go a day without food.|heal~red caps|red mushroom,poison|A few red ones grow apart, behind small stones.|Crushed in a dish, they put a beast to sleep.|bait|Insight 15~glowing bed|green caps,glow|One bed gives a green light, the colour of a cat's eye.|Rub a cap on your sleeve: it is a light that no wind puts out.|light!~wooden fork|fork|A little fork lies by the bed, made for a hand half the size of yours.|Rake the bed smooth before you go, and the farmer leaves you supper.|calm!
> Pale mushrooms grow in rows, too straight to be wild.
> Something farms here: beds of black earth, and a crop of white caps.
> A small wooden fork stands in the bed, and the earth on it is still wet.
> The caps open as your light passes over them, and close behind you.
> The whole room glows green, just enough to see your own teeth.
> One bed has been picked bare, and little sticks stand in it, in rows.
hanging~Hanging Roots~0~something that brushes against itself~hanging roots|roots,ropes|They are strong enough to climb.|Go up among them, and nobody looks there.|cover|Agility 10~snare root|loop,snare|One loop was tied by a hand.|Step round it, or set it again for the next one.|harm~plaited roots|plait,plaits|Each of the plaited roots ends in a knot, and the third knot is loose.|Pull the third: a net of roots comes down between you and whatever follows.|block!~water drops|drops,tips|The drops at the tips of the roots shiver, all of them, and nothing here has moved.|They fall when something heavy goes by overhead: stand still, and you can follow it.|warn
> Roots hang to the floor like ropes, and you must push through.
> You cannot see across the room for roots.
> Somebody has plaited the roots by the way in, three by three, like a girl's hair.
> The roots close behind you, and go on swinging when you have stopped.
> Water hangs at the tip of every root, so that the whole room shines.
> Something sits up there with its back to you, and it is only a nest.
nutstore~Nut Store~0~nuts, rolling~nuts|seeds,acorns|They roll under every foot.|Pour them down a slope, and nobody runs up it.|block~buried pot|pot|The rim of a pot shows in the heap.|Dig for it, and bring down half the store with a rattle.|find~cracking stone|worn stone,paw stone|The flat stone has a hollow in it, the shape of a paw.|Crack one badly there: its owner cannot bear it, and comes out to show you how.|bait!~cat path|path|The path through the heap is no wider than a cat.|It goes under the wall as well, and on the far side there is light.|open|Agility 10
> Nuts and seeds fill the room to your waist.
> Somebody has put away enough nuts for nine winters.
> One nut drops, and a hundred others decide to follow it past your knees.
> The shells lie on one side, the nuts on the other, and between them a worn stone.
> There is one path through the heap, as wide as a cat.
> The store smells sweet above and sour below; the oldest winter has gone bad.
burrow~Empty Burrow~0~warm fur~hair|fur,lining|The hair is coarse and grey, and there is plenty.|Rub it on, and you smell like the owner.|calm~back door|hole,exit|Every good burrow has a second hole.|Find it behind the grass, and you have a quiet way out.|open|Insight 10~collection|white stones,feather,ring|In the collection the white stones lie in order of size, and one place is empty.|Take the ring, leave something that shines, and you are honest folk here.|find!~half-eaten root|root,supper|A fat root lies by the bed, with tooth marks in it.|It is bitter, and it keeps you sharp and awake for a whole night.|heal
> A round burrow, lined with grass and hair, big enough for you.
> The walls are pressed smooth by a round body that is not at home.
> The bed is still warm, and a half-eaten root lies beside it.
> Somebody has a collection here: eleven white stones, a feather and a ring.
> It is dry, warm and tidy, and better kept than your own house.
> You hear breathing; you hold your own, and the breathing stops as well.
leafbed~Leaf Bed~1~a rustle, as of dry leaves~leaves|leaf,bed|They are dry on top and warm below.|Lie under them, and you are hidden and warm.|rest~slit|crack,sky|The slit shows a hand's width of sky.|It is wide enough for a voice, not for a body.|noise~round bed|nest,fur|The round bed is lined with grey fur, and it is empty until dark.|Wait beside it, and supper walks in by itself.|bait~lowest leaves|old leaves,black leaves|The lowest leaves have pressed into one black sheet, thick as a hide.|Peel it up: the feet of everyone who ever crossed are pressed in it.|tell!
> Leaves have fallen in through a crack for a hundred autumns.
> You sink to the knee in dry leaves under a slit of sky.
> A leaf comes down through the slit, turning, and takes longer than it should.
> Something has pressed a neat round bed in the leaves, and turned three times first.
> The leaves rustle in one corner, stop, and rustle again, nearer.
> It smells of autumn in here, whatever they have outside.
heartroot~Heartroot~1~a slow beat, like a heart~great root|root,trunk|It is warm, and a slow beat runs through it.|Put your ear to it, and you hear what walks above.|warn~old cut|cut,wound|There is an old cut, where an axe once went a hand deep.|Cut there again, and every root in the maze pulls tight.|block|Strength 15~cup|bowl,hollow|A hollow in the root holds clear water.|Drink, and small wounds close.|heal~straight scar|scar,door|The bark has grown shut over something the shape of a door.|Press your brow to it and ask: it opens by the width of one question.|tell!|Charisma 15~blue leaves|leaves,leaf|Blue leaves lie in a drift against the root.|Bound on a wound, one draws out poison, and leaves a blue mark.|heal
> One root as thick as a house goes straight down, and it is warm.
> All the roots come from here, and the floor moves a little, like breath.
> Every small root in the room turns towards you, slowly, like hair under water.
> There is a scar in the great root, with straight sides, grown shut.
> The air tastes green, and you notice that you are not tired any more.
> Leaves lie here that no tree above has: blue, and as soft as an ear.`;
  X.rooms += `
waxdoor~Wax Door~1~a hum, and fresh air~wax rim|wax,rim|The wax is soft on the sunny side.|Seal the hole with it, and what is outside stays outside.|block~scent post|post,smear|A sticky yellow smear marks the left side.|Rub it on your hands, and the guards smell a friend.|calm~flight lines|lines,flyers|The flight lines never cross: out on the left, in on the right.|Go in on the right, at their speed, and you are only traffic.|calm!~doorstep|sill,dead wasps|The doorstep is swept, and the dead are laid to one side.|Count the stings in them: that is how many guards are awake.|tell!
> The way in is rimmed with old wax, and the air that comes out is warm.
> Brown wax hangs round a hole as tall as you, and it hums.
> A ring of dead wasps lies on the doorstep, and none of them is from here.
> They come and go over your head in two lines, and neither line looks at you.
> The wax is warm under your palm, and something behind it walks across your hand.
> The hum drops by one note when your foot touches the sill.
cellwall~Cell Wall~0~hundreds of small jaws, chewing~open cells|cells,holes|An empty cell takes one person, knees to chin.|Crawl in, and only a lamp in your face would find you.|cover~capped cells|caps,lids|Something turns over behind one lid.|Open it at the wrong moment, and you have a new problem; open it early, and food.|find~five-sided cell|crooked cell,wrong cell|One cell has five sides, and all its neighbours are crooked because of it.|Push there: the whole wall is weak along that line.|open!|Strength 10~chewed hole|chewed lid|The chewed hole in the lid is as wide as your arm, and small wet tracks lead away.|What came out is small, new and hungry, and takes the first face it sees for its mother.|bait!
> Six-sided cells cover the walls, each as big as a barrel.
> The whole room is made of cells, some capped and some open.
> One lid has a hole chewed in it from inside, and the edges are still soft.
> You hear chewing: hundreds of small jaws, all in time.
> Somebody has built one cell with five sides, and three others have come to look at it.
> The cells give off warmth, like new loaves.
honey~Honey Store~0~a thick sweet smell~honey|food,cells|It is good, and there is a ton of it.|Eat; carry some; or spill it, and everything here comes running.|bait~wax wall|wall,wax|One wall of cells is cracked through.|One hard blow, and the floor is a river of honey.|block|Strength 10~black honey|dark honey,last shelf|One shelf holds honey as black as tar.|A spoonful, and you see in the dark until you sleep; two, and you see too much.|light!~tongue marks|marks,lower cells|The lower cells are licked clean, up to the height of your chest.|Smear honey on a stone and roll it away: the tongue follows, and the rest of it.|bait
> Honey stands in the cells to the roof, dark as old beer.
> The smell of honey is so thick here that you taste it.
> A drop falls from the roof, and stretches, and stretches, and never quite lands.
> Something large has been at the lower cells with its tongue, and left the walls shining.
> The store is sorted by flower: pale, gold, brown, and one shelf that is nearly black.
> Your sleeve touches the wall, and you go on with less sleeve.
nursery~Nursery~0~warm milk, and many small breaths~grubs|young,larvae|They lift their heads together when you speak.|Harm one, and the whole place knows; feed one, and it knows that too.|noise~grey bedding|bedding,paste|The bedding is a grey paste, dry and light.|It stops bleeding better than any cloth.|heal~empty bed|bed|One bed is empty, and a nurse keeps coming back to it.|Lie down in it: you are fed, covered and turned over, and an hour is a night.|rest!~food balls|balls,food|Balls of chewed food lie ready, one beside each bed.|Take them all, and the young cry without a sound: every worker comes here at once.|bait!
> Pale grubs as long as your arm lie in soft rows, fed and clean.
> Something is raised here with great care, and it has no eyes yet.
> A nurse goes from bed to bed, touches each head, and does not count you.
> One of the beds is empty, and the bedding has been folded.
> The whole room breathes in and out, very small, very many.
> It smells of warm milk, and you find that you are rocking on your feet.
warmshaft~Warm Shaft~0~hot wet air~shaft|chimney,hole|The shaft goes up three floors, ribbed with wax.|The ribs are steps, if you are quick about it.|climb>|Agility 15~vent flap|flap,vent|A flap of wax opens and shuts by itself.|Wedge it, and in an hour the place is too hot to guard.|smoke~water carriers|carriers,drops|The carriers climb past you, each with a drop as big as an eye.|Follow them down, and you find a spring; stop them, and the hive runs a fever.|tell!~soft wax|lump,fallen wax|Lumps of soft wax lie at the foot of the shaft.|Press one on anything you like: you have its shape, and by tonight it is hard.|open
> Hot air climbs through here, and everything drips.
> The heat meets you like a hand, and the walls run with water.
> A line of workers carries water up the wall, one drop each.
> Your light is round and red in the steam, like a low sun.
> The wax creaks above you, and a warm lump of it lands by your foot.
> Old skins hang from the ribs, dried and empty, one above the other, up into the dark.
fans~Fan Gallery~0~a wind that never stops~moving air|air,wind|It carries every smell deeper in.|Put smoke in it, and the whole hive goes quiet and slow.|smoke~smooth ledges|ledges|Ledges run along both sides, one for each fanner.|Walk on them, and your feet make no sound.|cover~missing fanner|gap,rows|One fanner is missing from the rows, and the others pull harder for it.|Stand there and wave your coat: while you keep time, you belong here.|calm!|Stamina 10~yellow drift|pollen,drift|Yellow dust has gathered in a drift behind each ledge.|Throw a handful up: you see every draught, and so every way out.|tell
> A long tunnel where the wind never stops, and never comes from outside.
> The air is pulled past you, steadily, by something at the far end.
> Dust, pollen and one lost feather go past you, all at walking speed.
> The fanners stand in rows with their heads down, and their wings are a grey mist.
> The wind has you by the hem, and your hat is already further in.
> There is a gap in the rows, and the wind limps.
deadheap~Heap of the Dead~0~dry things that crunch~husks|shells,dead|The larger husks are whole.|Wear one on your back, and you pass for one of them.|calm|Charisma 10~rubbish|heap,leavings|Beads, buttons and bones lie in the rubbish under the husks.|Nobody here wanted the shiny things.|find~one still moving|feeler,sick worker|One of the husks lifts a feeler, still alive.|Give it water, and it walks beside you, and no guard stops the two of you.|calm!~bear bones|bear,bones,rib|The bones of a bear lie under the husks, picked clean.|One rib is as long as your leg: a club, or a lever.|find
> The hive throws its dead here, and everything else it has no use for.
> You wade through dry husks that crunch and weigh nothing.
> A worker drags another one in, lays it down, straightens its legs, and goes.
> One of the dead is not quite, and lifts a feeler.
> It smells of dust and sour milk, and something rustles at the bottom.
> There is a bear under the husks, what is left of it, and its paws are sticky.
guardring~Guard Ring~0~a smell like cut apples~narrow doors|doors,holes|Each hole lets one body through at a time.|Hold one, and you fight them one by one.|block~scratching post|post,scratches|The guards rub on one post and leave their scent.|Scrape it off, and they no longer know each other.|calm|Insight 15~guard hollows|hollows,backs|Five of the six hollows are as warm as a back, and the sixth is cold.|Stand in one without a light, and the next patrol nods and goes by.|cover!~single wing|wing|One clear wing lies in the middle of the floor, as long as your arm.|It cuts like a saw, and weighs nothing.|find
> Every way in and out passes through this round room.
> The walls are scratched here by many waiting feet.
> The floor is swept in a circle, and in the middle lies one wing.
> Something left a moment before you came: its dust still hangs in a line.
> The air is sharp in here, like cut apples and bad temper.
> Six hollows in the wall are rubbed bright, each the shape of a back.
queencell~Queen's Cell~1~heat, and a smell of clover~wax ropes|ropes,wax|Four ropes hold it, and one is thin.|Cut the thin one, and the hive forgets you for its queen.|harm|Strength 10~royal jelly|jelly,food|A pale jelly stands in a ring of small cups.|One cup heals; two make you sleep for a day.|heal~second cell|small cell,next queen|A second great cell hangs in the dark, half built, and there is something in it.|It is the next queen: whoever carries her out has the whole hive walking behind.|bait!~washed floor|floor|The floor is washed every hour, and smells of clover.|Lie down flat and stay down: nothing here attacks what lies before the queen.|calm!
> The largest cell hangs from the roof on ropes of wax, and the floor is clean.
> Everything here points one way: to a cell as big as a hut.
> The hum stops, and every head in the room turns.
> A shape moves behind the wax, longer than the cell, and folds itself to fit.
> It is as hot as a mouth in here, and it smells of clover.
> The attendants stand in a ring, all facing inward, and they sway.
smokehole~Smoke Hole~2~daylight, and gulls~ridge pole|pole,ridge|The ridge pole is whole and thick as your waist.|Tie a line to it, and you go down and up as you like.|climb^|Agility 10~thatch|roof,reeds|The old thatch comes away in handfuls.|Open it further, and daylight reaches the floor.|light~line of weed|weed,sea line,shells|The line of weed is still wet, and there is an older one, higher up.|It marks how high the water comes: you have until it is back.|warn~gull|bird,owner|The gull has a nest in the thatch, with one red bead in it.|Give it your supper, and it screams whenever anyone comes after you.|warn!
> You go in through the roof, by the hole where the smoke once left.
> Only the ridge of a great roof stands out of the mud, with one black hole.
> A gull stands on the ridge like an owner, and moves over by exactly one step.
> The sea has left a line of weed and small shells round the hole, this morning.
> Cold air and the smell of a wet hearth come up to meet you.
> The roof dips under your weight, and down in the dark something answers with a splash.
longroom~Long Room~0~water, moving slightly~benches|bench,seats|The benches float if you kick them loose.|One carries a pack, or a person who lies flat.|cross~house posts|posts,pillars|Carved posts hold up the roof, two by two.|Swing round one, and a charge goes past you.|block~story on the wall|carving,story|The carved story begins with a boat by the way in, and goes all round the room.|Feel for the end of it with your hands: it tells where they meant to meet again.|tell!~floor mats|mats,mat|The mats on the floor under the water have not moved, and there is one print on them.|Lift the one by the third post: the mud comes up in a cloud, and nobody sees you.|cover!
> Benches run down both sides, and the water stands level with the seats.
> The great room of the house is here, waist deep and quite still.
> Your light goes down through the water, to a floor with mats still on it.
> A wooden bowl comes out of the dark, turning, and goes past on its own business.
> There is a stain on every post where the water stood, and a higher one, and a higher.
> Somebody carved the story of the house along the wall, and the end is under water.
loft~Dry Loft~1~a smell of hay and apples~loose plank|plank,floor|One plank is not tied.|Slide it aside, and you look straight down on the next room.|warn~hay|straw,fodder|The hay is old and very dry.|It is a bed; near a flame, it is a wall of fire.|smoke~old apples|apples,apple|The old apples lie in rows, and a mouse has taken one bite from each.|They are sweet; thrown in the water, one brings up whatever lives there.|bait~child's swing|swing|The cords of the child's swing are good, and somebody has put new knots in them.|Stand on it and push off: it carries you over the gap in the floor.|cross!|Agility 10
> A loft of split planks runs under the roof, dry as the day it was laid.
> You climb out of the wet into a low loft that smells of hay.
> Apples lie in rows on the planks, brown and small as eyes, and still sweet.
> A plank cracks under your knee, and below you the water moves aside.
> A swing hangs from the beam, made for somebody of four.
> Owls have lived up here, and left a heap of very small bones.
fishstore~Fish Store~0~a strong smell of smoked fish~dried fish|fish,racks|Some are still sound under the soot.|Drop one, and you learn at once what lives in the water.|bait~eel basket|basket,trap|A long basket lets things in and not out.|Put it over a hole, and a small foe stays in it.|block~wooden fish|carved fish|The wooden fish has one red eye, and a thin line runs round its tail.|Twist the tail: it comes in two, and that is where they kept the red beads.|find!~eels|eel,water|Eels turn in the water under the racks, thick as your wrist.|They go out by a hole under the wall, and it is wider than they are.|open|Agility 15
> Split fish hang in rows, black with old smoke.
> Racks fill the room, and eels have found the lowest ones.
> An eel goes over your foot in the dark, heavy as a wet rope.
> The smell is old and honest, and it will be in your hair for a week.
> A row of hooks hangs ready, each carved from another bone, and each one signed.
> One fish on the rack is made of wood, and there are tooth marks in it.
byre~Byre~0~a smell of cattle, long gone~halters|ropes,ties|Ten good plaited ropes hang on their pegs.|Knotted together, they reach the bottom of anything here.|climb>~stall doors|stalls,gates|The gates of the stalls swing in and out.|Shut one on whatever chases you.|block|Agility 10~mangers|manger,trough|The long mangers are dry inside, and one has a blanket in it.|One of them carries a person, if he is modest in the leg.|cross~flower mark|marks,flower|The flower over the last stall was cut deeper than the other marks, and more than once.|Call as you would call cattle: from somewhere in the dark, a very old cow answers.|noise!
> Stalls for ten beasts stand in a row, and the halters are still tied.
> This was where the cattle stood, and nobody let them out.
> A mark is cut over every stall, one for each cow, and the last is a flower.
> Something breathes out in the end stall, wet and warm, and the stall is empty.
> The mangers float at the ends of their ropes like small boats.
> The posts are rubbed smooth at the height of a cow's neck, by twenty years of itching.
boatshed~Boat Shed~0~wood that knocks on wood~dugout|boat,canoe|One dugout would still float.|It takes two people over deep water, slowly.|cross~rollers|logs|The rollers are round, smooth and greased.|Set them loose, and the next to run here lies down.|harm|Agility 10~half-made boat|trunk,third boat|In the half-made boat lie dry chips, a crust, and a cover of bark.|Somebody slept in it: pull the bark cover over you, and you are a piece of wood.|cover!~tar pot|tar,pot|A tar pot stands in the ashes, soft on top.|It closes a leak, a crack or a mouth.|block
> Two dugouts lie on rollers, and one of them has a hole in it.
> The doors of the shed look out on nothing but mud.
> A third boat was begun here: a trunk, half hollow, with the stone axe still in it.
> Wind finds the gaps in the wall, and the dugouts knock together like slow drums.
> It smells of tar and fresh shavings, though the last boat went out long ago.
> Paddles hang on pegs by size, from a chief's down to one as long as your hand.
reeds~Reed Tunnel~1~wind in reeds~reed wall|reeds,wall|You can see out, and nobody can see in.|Part it with two fingers, and watch.|cover~bundles|floor,path|One bundle in three is loose.|Lift one, and the path drops the next foot into the mud.|harm~red reeds|red reed|After the ninth red reed there are two, side by side, and one is upside down.|After the ninth the tunnel forks, and only the red side is meant for people.|tell~heron|bird|A grey heron stands in the tunnel as if it had built it.|Bow, as you would to an elder: it walks ahead, and steps only where it is firm.|cross!
> Reeds have been bent over and tied, to make a dry way through the mud.
> You walk bent double under tied reeds, on a floor of bundles.
> The wind goes over, and the whole tunnel bows and comes up again.
> A heron stands in the way, grey, on one leg, and waits for you to explain yourself.
> Every ten steps somebody tied in a red reed, so that a child could count the way.
> The mud breathes through the floor here, one slow bubble at a time.
highseat~High Seat~0~still water, and a single drip~seat|chair|The arms are carved as two swimming otters.|Pull both otters, and the seat slides back.|find|Insight 10~house drum|drum|A drum as wide as your arms hangs behind it.|Three slow beats once called the whole village.|noise~round things|posts,bottom|The round things under the water stand in a line, one long step apart.|They are the heads of posts: step from one to the next, and you walk on the water.|cross!|Insight 10~turned seat|small seat,second seat|The turned seat has no dust on it, and its front is marked by small kicks.|Turn it back: a carved face on it tells you who was shamed, and why.|tell
> The chief's seat stands above the water, and there is somebody's coat on it.
> At the end of the house a carved seat rises, out of reach of the flood.
> The water before the seat is deeper, and round things lie at the bottom.
> Two smaller seats stand beside the great one, and one is turned to face the wall.
> The seat is dry, and there is a wet hand print on the arm of it.
> Everything the house owned was carried up here and stacked, to wait for the sea to go.
saltgallery~Salt Gallery~0~dry air that tastes of salt~salt wall|salt,wall|It breaks off in clean blocks.|A block buys a meal anywhere, and cleans any wound.|heal~steps|ledges,cuts|The cutters left steps up to the roof.|From the top you can drop on what passes.|climb|Agility 10~mitten in the wall|mitten|The mitten in the salt is red and white, and it is quite full.|Cut it out: it is full of seed corn, and after all this time it would still grow.|find!~hissing grains|grains,hiss|Grains of salt run out of one crack and do not stop.|Put your hand in the stream: it is warm, so there is a room above with a fire.|tell!
> The walls are salt, grey and pink, cut in steps like a stair.
> Your light goes into the walls here and comes back pink.
> A mitten shows in the wall, a hand deep in the salt, and it does not look empty.
> Grains run down from the roof with a hiss, as if someone up there measured time.
> Old tooth marks go along the wall, low down: deer, goats, and one person.
> The air is so dry that the smoke of your light goes straight up and stays there.
brine~Brine Pool~0~dry salt, and stillness~brine|pool,water|You cannot sink in it, however hard you try.|Lie back and float across; keep it out of your eyes.|cross~crust|edge,rim|The crust holds a child, not you.|Lead something heavy onto it.|harm~floating hat|hat|The hat turns slowly on the brine, as if to see who came in.|Fish it out: nobody is under it, but there is a ring in the band.|find!|Agility 10~salt feathers|feathers|The longest of the salt feathers is as long as your arm, and clear as ice.|They break with the smallest sound there is, and every sleeper here wakes at it.|noise!
> A pool lies here so salt that a stone sinks slowly.
> White crust rings a pool, and nothing lives in it.
> A hat floats in the middle, quite upright, as if somebody stood under it.
> The pool is so still that you nearly step on the roof.
> Salt has grown up the wall in white feathers, and they break at a breath.
> Your small cuts wake up one by one, and you learn where they all are.
saltfolk~Salt Figures~0~a stillness, as of many people~figures|statues,people|The figures are all turned a little to the left, and one has no dust on it.|Stand among them without a light, and you are one more.|cover~carver's knife|knife,tools|A bone knife was left in the last one's hand.|Take it: it is worth more here than outside.|find~free hand|hand,last figure|The last one in the crowd holds out an empty hand.|Take it: the arm comes down like a lever, and a slab moves behind the crowd.|open!~new faces|faces,children|The children in the front row have faces, and the cuts are white and new.|One is the face of somebody you have seen, in the nearest village.|tell!
> The cutters carved people here out of salt, life size, with no faces.
> A crowd stands in the dark, and it takes a moment to see they are salt.
> They stand in pairs, hand in hand, except one at the back, who has a hand free.
> One of the figures has fallen on its face since the dust settled.
> They are licked hollow at the knee, and some of them kneel because of it.
> Someone has begun to give them faces, and has done the children first.
sledgeway~Sledge Way~0~something that slides, far down~sledge|sled|A loaded sledge is held by one wooden pin.|Pull the pin, and stay out of the grooves.|harm|Strength 5~haul line|line,rope|A line runs through a hole in the roof and back.|Hang on it, and the weight at the other end takes you up.|climb>~tooth charms|charms,teeth|Teeth hang on threads at the steepest place, for luck.|Each was knocked out here: hold the wall, and keep your mouth shut.|warn!~grooves|groove|Two slick grooves go down into the dark.|Sit down in one, and you are below before your light is.|move
> Two deep grooves run downhill, worn by loaded sledges.
> The floor is polished like a plate, and it slopes away into the dark.
> Marks on the wall count the loads, by fives, until the wall runs out.
> Something slides down there in the dark, slowly, and stops with a knock.
> Grease and dust have made the grooves as slick as a tongue.
> At the steepest place hangs a row of small charms, and most of them are teeth.
whitehall~White Hall~0~an echo as large as a hill~white walls|walls,light|The walls throw back one flame until you see every corner.|Put out the light, and nobody sees anything at all.|cover~salt pillar|pillar|Four pillars hold it, and beasts have licked one thin.|A few blows more, and the hall is a hill again.|block|Strength 15~salt toys|toys,salt boat|Small things carved of salt stand in the corners.|Set the salt boat on water, and it points to the way out until it melts.|tell!~long curve|curve,track|A smooth curve crosses the floor, as wide as you are long.|Walk in it, and your steps make no sound: whatever drew it needs that too.|calm!
> They cut out so much salt that a whole village would fit in the hole.
> The room is white from floor to roof, and your light fills it.
> You say one word, and a whole village says it back.
> A stair, a house, a small boat: the cutters left toys of salt in every corner.
> Something has drawn a very long curve across the white floor.
> Your lips go dry, then your eyes; this room drinks from you.`;

  // ---- rooms of the Age of Arcanus
  X.rooms += `
guardroom~Guard Room~1~boiled cabbage, and boot grease~weapon rack|rack|The rack is bolted at the top only.|Pull it over, and it bars the door or breaks a toe.|block|Strength 10~duty board|board,slate|Names and hours are chalked on a board.|Read it, and you know who should be where.|tell~stove|fire,pipe|An iron stove stands in the corner with a crooked pipe.|Block the pipe, and nobody stays in here long.|smoke~dealt cards|cards,hand|Four hands of cards lie on the table, and the third is a very good one.|Play it out: whoever left it comes back to see how it ends.|bait!~row of helmets|helmets,helmet|Helmets stand on a shelf, each with a name chalked inside.|Put one on and walk slowly: at ten paces, you are the next watch.|calm!|Charisma 10~spy slit|slit,shutter|A slit in the wall is closed by a little shutter on a string.|Pull the string: it shows you the next room, and it squeaks.|warn
> A table, four stools, a rack for eight spears, and nobody on duty.
> The guards had the only dry room, and they left their game on the table.
> The cards are dealt for four, and three of the hands have been looked at.
> A key turns in a lock somewhere close by, and turns back.
> It smells of boot grease and boiled cabbage, and of men with nothing to do.
> Somebody polished one helmet until it shone, and drew a moustache on the next.
kitchen~Kitchen~1~onions, and old fat~great pot|pot,cauldron|The pot on the hook holds ten gallons.|Full and hot, it empties a stair; empty, it is a loud gong.|harm|Strength 10~flour bin|flour,bin|There is still flour at the bottom, fine and dry.|Throw it: it shows the unseen, and it burns in the air.|warn~serving hatch|hatch|A small hatch opens on the next room.|Things pass through it, and so do voices.|open~long knife|knife,block,knives|The block has a slot for the long knife, and the slot is empty.|Look up: it is stuck in the beam, and it pins down a list of who owes what.|tell!~spice drawer|spices,pepper,drawer|The spice drawer holds pepper, cloves, and a grey powder with no name.|Pepper on the floor puts any nose out of work for the day.|cover~bread oven|oven|The bread oven goes back further than your arm, and the back wall is cold.|Crawl: the cooks kept a way out for the days when the soup was bad.|open!|Agility 10
> A hearth as wide as a cart, hooks above it, and a smell that never left.
> Pots hang in order of size, and the smallest is missing.
> A goose hangs plucked over the table, and someone has closed its eyes.
> Something drips on the hearth stones and hisses, so they are still hot.
> It smells of onions and burnt milk, and your stomach speaks first.
> The knives are all in their block, except the long one.
storeroom~Store Room~0~dust, sacking and mice~loose shelf|shelf|The third shelf on the left is not fixed.|Pull it, and the whole wall of goods comes down.|harm|Strength 10~lamp oil|oil,jar|Two stone jars of oil stand behind the sacks.|It burns, and before that it makes a floor like ice.|light~empty crate|crate,box|One crate is empty, with its lid beside it.|Get in, and wait for whatever comes to fetch it.|cover~forty brooms|brooms,broom|The forty brooms are new, and each has a number burnt in the handle.|Stand them up in rows, with sacks on: in bad light, that is a garrison.|bait!~sewn sack|sack,sacks|One sack was sewn shut with red thread, and all the rest with black.|The flour in it is a finger deep, and under it is what they were really paid in.|find~curtained bed|curtain,bed|A curtain hides a bed between the crates, and a shelf with one cup.|Sleep here, and nobody finds you: somebody has done it for years.|rest!
> Barrels, sacks and crates stand to the roof, and rats have read the labels.
> Shelves run down both walls, and half of what they held is dust.
> Every sack has been weighed, marked, opened, and sewn shut again.
> A barrel ticks as the wood dries, and another one answers.
> Forty brooms stand in a corner, in a place that was never swept.
> Someone has cleared a bed's width between the crates, and hung up a curtain.
wellroom~Well Room~0~a long drip, and cold~bucket|rope,well|The bucket comes up heavier than it should.|Something is tied under it, out of sight.|find~well shaft|shaft,water|Iron rungs go down inside the well.|They pass a side hole before they reach the water.|climb>|Agility 10~well voice|voice,echo|Two words are cut in the rim, IT ANSWERS, and the well gives a cough.|Ask it for a number: whoever has a room below is used to this, and is honest.|tell!~well lid|lid|A heavy lid stands against the well, with wet hand prints on the underside.|Drag it over the hole, and nothing comes up that way tonight.|block|Strength 10~wishing coins|coins,wishes|Thin coins are pushed into the cracks of the rim, each wrapped in a wish.|Read a few: now you know who in this place wants what.|tell!
> A round well stands in the middle, with a wet rope going down.
> You hear the well before you see it: something drips a long way down.
> A drop falls, and you count to eleven before the well says so.
> Somebody's wet hand prints go round the rim, and down the inside.
> The rim is grooved by rope, and under the grooves is cut: IT ANSWERS.
> Cold stands over the well like a person, and you walk round it.
bunkroom~Bunk Room~1~straw, feet and tallow~boxes|box,chests|Eleven boxes are open and one is not.|A knife opens it: letters, a razor, a month of pay.|find|Insight 10~blankets|bedding,sheets|The blankets are grey, thin and many.|Knotted together, they reach the next floor.|climb>~top bunk|bunk,bed|The top bunk touches the roof beams.|Lie there, and few people think to look up.|cover~letter on the pillow|letter,pillow|A letter lies on the twelfth pillow, not yet opened.|It tells him to come home: read it out here, and the hardest of them goes quiet.|calm!~scratched flowers|flowers,field|In the field of flowers beside the lowest bunk, one stem has a crack round it.|One stem comes out: he dug behind it, a spoonful a night, and was nearly through.|open!|Strength 10~creaking bed|straw bed,creak|One straw bed creaks at the smallest touch.|Tie a thread from the door to it: nobody comes in without the bed saying so.|warn
> Twelve bunks stand in threes, and one of them is made up with clean sheets.
> Straw beds line the walls, each with a wooden box at the foot.
> Eleven pillows have a dent in them, and the twelfth has a letter.
> One of the beds is still creaking, and nobody is in it.
> It smells of feet, tallow and a cheap kind of soap.
> Someone scratched a field of flowers on the wall by his bunk, one flower a night.
nicheroom~Prayer Corner~1~candle wax~dish|coins,offering|The coins in the dish are green, except for one.|Add one, and whoever still prays here sees it.|calm~candle|light,stub|The stub will burn for a quarter of an hour.|Light it, and the room is somebody's again.|light~kneeling stone|stone,step|The kneeling stone rocks under one knee.|Tip it: the space below has kept a secret dry.|find|Insight 10~pinned wishes|wishes,paper,scraps|Wishes are pinned to the wall, and three have an answer written under them.|Write a small one: you will find it answered on your way back.|calm!~worn figure|figure,statue|The figure has no face left, and one hand shinier than the other.|Shake that hand: the niche turns with a sigh, and a piece of the wall turns too.|open!~wax beard|wax,drips|Wax has run down from the niche in a long white beard.|Press a key or a seal into it while it is soft, and you have its twin.|open
> A niche in the wall holds a stub of candle and a dish for small coins.
> People knelt here on their way to work, and the floor is worn in two places.
> The candle stub is warm, and the wax has not set.
> Wishes hang here on scraps of paper, and somebody has answered three of them.
> The figure in the niche has been kissed until it has no face.
> It is a step warmer in here than in the passage, and a good deal kinder.
workshop~Workshop~1~glue, oil and sawdust~vice|clamp,bench|The vice still turns.|It holds a thing still, or closes on a hand.|block~tool wall|tools,outlines|One outline has no tool on it: a long crowbar.|Take a file, a saw or a hammer; they are sound.|find~glue pot|glue,pot|The glue is hard, and warms to a jelly.|Hot, it shuts a door as well as a bolt does.|block~wooden leg|leg|A wooden leg lies finished on the bench, with a hinge at the knee.|The calf is hollow, and somebody meant to carry something past a search.|find!~wall marks|marks,measures|Pencil marks climb the wall, each with a date and a height.|The last is higher than any door in the place, and it is from this month.|tell!~shavings|sawdust,wood|Shavings lie deep under the bench, dry as leaves.|They take a spark at once, and smoke like a wet chimney.|smoke
> A long bench, a vice, and tools hung on their own painted outlines.
> You find a bench under a grey window that shows only earth.
> Half a chair stands on the bench, and the other half is only drawn.
> A wood shaving rolls over the floor, curled tight, and stops at your boot.
> Everything here smells of glue, oil and patience.
> Somebody was making a wooden leg, and measured it against the wall, again and again.
recordroom~Record Room~0~old paper, and damp~ledgers|books,records|The last ledger stops in the middle of a line.|Read that page, and you know which day it ended.|tell|Insight 10~rolling ladder|ladder,steps|The ladder runs on a rail round the room.|Ride it, climb it, or kick it at somebody.|climb~cold grate|grate,fire|Burnt paper lies in the grate, not all of it burnt.|The piece that is left names a door.|tell~upside-down ledger|wrong ledger,clean ledger|One ledger stands on its head, and there is no dust on it.|It is a box: the pages were cut out in the middle, and the hole is not empty.|find!~open index|index,letter m|A large index lies open at the letter M.|Look yourself up: there is a line for you, with yesterday's date and no remark.|tell!~damp row|bottom row,wet books|The bottom row of books has swollen into one long brick.|Pull it out in one piece: the wall behind it is soft, and so is the next.|open|Strength 15
> Shelves of ledgers climb the walls, and the damp has started on the bottom row.
> Everything that was ever counted here is written down here.
> One ledger has been put back upside down, and it is the only one without dust.
> The damp has reached the year your grandmother was born.
> A chair, a stool and a pile of books: three clerks sat here, of three sizes.
> Pages turn by themselves in the draught, as far as the letter M.
drain~Drain~0~a smell of drains~grating|grate,bars|The grating is heavy and only sits in its frame.|Drop it on whatever follows you up.|block|Strength 10~drain pipe|pipe,hole|The pipe goes on in the dark, knee high.|Crawl it, and you come out where nobody watches.|open~chalk arrow|chalk,sorry,arrow|The chalk of the arrow has run a little, and SORRY has been written twice.|Reach where it points: whoever wrote it left the money there, and ran.|find!~toy boat|boat|A toy boat goes by in the gutter, and two minutes later it comes by again.|So the water runs in a ring: what you lose here, you can wait for.|tell!~rag plug|rags,plug|Hair and rags have made a plug as thick as a cat.|Pull it: the gutter drops by a foot, with a noise like a giant's supper.|water
> A drain runs under the floor here, and the grating has been lifted.
> You smell the drain first; then you see that it is wide enough.
> A toy boat comes out of the pipe, spins once, and goes down the next.
> The water in the gutter runs backwards for three breaths, and then forwards again.
> Someone has chalked the word SORRY over the grating, with an arrow down.
> Cold comes up out of the dark, with a smell of pennies.
wetstair~Wet Stair~0~cold, and standing water~black water|water,pool|The dip is four steps deep, and cold.|Hold your breath for ten heartbeats, and you are through.|cross|Agility 10~iron ring|ring|An iron ring is set in the wall under the water.|Pull it, and a plug opens: the stair drains in an hour.|water|Strength 15~folded towel|towel|The folded towel is warm, and smells of soap.|It is clean, and there will be another at the far end: somebody does this every morning.|tell!~air hollow|hollow,bubbles|Half way under, the bubbles have left a hollow of air against the roof.|Put your head up into it: you can breathe, wait, and hear both sides.|cover!~slick steps|weed,steps|The steps are green and soft with weed.|One push, and a heavy foe goes in, and does not find the edge again at once.|harm|Strength 10
> Steps go down into black water and come up again on the far side.
> Water has filled the turn of the stair, and it is as still as glass.
> Three bubbles come up in the middle, one after the other, and nothing follows.
> The lowest dry step has a towel on it, folded.
> The wall is green up to the fourth step, and red above it, where the iron bled.
> Your light looks up at you from below, and it is steadier than you are.
latrine~Privy~0~a cold wind with a history~long drop|seat,hole|The drop ends in the main drain.|It is a way out, if your life is worth it.|open|Agility 10~loose tile|tile,wall|One tile behind the last seat is clean at the edges.|Somebody hid what they could not carry past the guards.|find|Insight 10~writing on the wall|writing,verses|The writing goes back for thirty years: verses, sums, complaints, and one recipe.|Read the complaints: they name the guard who sleeps, and the hour.|tell!~hung coat|coat,hat|A coat and a hat hang over the last seat, like a man deep in thought.|Leave them there: everybody who looks in says sorry, and goes away again.|cover!~view slit|slit,view|Through the slit you see one tree on the hill, and something white in it.|Somebody hangs a white shirt in the tree when the way is clear.|warn
> Six seats in a row over a long drop, and a cold wind coming up.
> Nobody builds a privy to be looked at, and nobody looked at this one twice.
> The wind blows a page of poetry up out of the third seat.
> There is writing on the wall, at the height of someone seated, and some is good.
> Somebody sits at the far end with a hat over his face, and it is only a coat.
> It is the one room in the place with a view: a slit, a hill, one tree.
adit~Adit~2~daylight, and a draught along the rails~rails|rail,track|The rails hum when something moves on them.|Lay an ear on one, and you know what is coming.|warn~rule board|sign,board|Painted rules for the workers hang by the mouth.|Rule nine is crossed out, and a warning is scratched beside it.|tell~lunch tins|tins,tin,lunch|Forty tins stand in a row, and one of them is warm.|It is pie, and it is good, and you have just made an enemy you have not met.|heal!~pit pony|pony,harness|A pit pony stands in harness, white round the nose.|It knows every turn in the dark: hold the strap, and it takes you to the deepest place.|move*!
> A square mouth in the hill, shored with timber, with rails running in.
> Two iron rails go into the dark, bright on top where wheels still pass.
> A row of lunch tins stands on a beam by the mouth, lids shut, names out.
> The timbers are carved with initials, and the lowest ones are a child's.
> Warm air comes out in slow breaths, with a smell of mules.
> A pit pony stands inside the mouth, in harness, and nobody has told it to go home.
winchroom~Winch Room~1~a slow clank of chain~brake|lever,handle|The brake lever is as long as you are.|Let it go, and the cage falls to the bottom with everything in it.|harm|Strength 10~chain|cage,lift|The chain runs over a wheel and down.|Ride it down, or haul up what waits below.|move|Strength 15~oil can|oil,can|A can of black oil hangs on a nail.|Oil the wheel, and nobody hears it turn.|calm~chalk face|face,wheel|The chalk face on the wheel laughs one way up, and cries the other.|When it laughs, the cage is down; when it cries, something has come up.|warn!~signal cord|cord,hammer|A cord runs down the shaft to a small hammer on a plate.|Three pulls mean food, two mean hurry: down there, they still answer.|noise!
> A great drum of chain stands over a square shaft, and the brake is on.
> You come in beside a winch that took four people to turn.
> The chain gives one link, by itself, and takes it back.
> Four leather gloves hang on four pegs, and the third has only three fingers.
> Cold air comes up the shaft with a sound like someone blowing on soup.
> A face is chalked on the wheel, so that it laughs and cries as it turns.
cartway~Cart Way~0~a singing in the rails~ore carts|carts,cart|The first cart is full of rock.|Kick out the block, and they go down together.|harm|Strength 10~refuge hole|hole,niche|Every twenty steps there is a hole to stand in.|Stand in one while the carts go by.|cover~bean cart|beans,garden|One cart is full of earth, with beans in two rows.|Somebody tends them by lamp: take six, leave a gift, and the carts stay where they are.|calm!~track switch|switch,points|A lever beside the track moves the rails from one tunnel to the other.|Throw it, and what was going to hit you visits somebody else.|open!|Strength 5
> Rails run downhill between walls black with hands.
> A row of ore carts stands nose to tail, held by one wooden block.
> One cart stands by itself on the slope, and somebody has planted beans in it.
> The rails sing, very softly, and after a while they stop.
> The walls are polished black at the height of a shoulder, on the left side only.
> There is a boot print on the roof, and you decide not to think about speed.
orechute~Ore Chute~0~a rattle of small stones~slide|chute|It is as smooth as a table and very steep.|Sit, and you are one floor down before you can regret it.|move~trap gate|gate,board|A board across the chute holds a ton of rock.|Lift it when somebody stands below.|harm|Strength 15~caught scarf|scarf|The caught scarf is good red wool, and it is stretched tight.|There is weight on the other end of it: haul, and up comes a satchel.|find!~thin boards|boards,worn wood|The boards are worn as thin as a fingernail.|Stand to one side and stamp: the next one down the slide goes through it.|harm
> A steep wooden slide drops through the floor, polished by falling rock.
> Rock once came down here like rain; now it is only a slide in the dark.
> A scarf is caught on the lip of the slide, and it points downhill.
> One pebble goes down on its own, and you hear it arrive among many others.
> The wood is worn so thin in the middle that a little light comes through from below.
> Someone carved WE DID IT at the top, and by the look of it they did it twice.
tallyroom~Tally Room~1~wooden tags, knocking together~tags|tally,nails|Each tag has a name, a number and a tooth mark.|Take one to the family outside, and a door opens to you.|find~grille|window,desk|The grille has a drop bar on the inside.|Bar it, and you have a room nobody enters by the front.|block~swinging tag|new tag|One tag is new, and still swinging, and there is no name on it yet.|Write yourself on it and hang it up: you are counted in, and nobody asks.|calm!~clerk's stool|stool,cushion|The clerk's cushion has a hard place in it.|Unpick the seam: he paid himself a coin a week, for thirty years.|find!
> Wooden tags hang on nails, one for each worker, and forty were never taken back.
> A clerk sat here behind a grille and counted people in and out.
> One tag swings on its nail, as if someone had hung it there a breath ago.
> The clerk's stool has a cushion, and the bench for the miners has a splinter.
> Somebody added up the last column three times, and got three different answers.
> Chalk dust and old sweat: the room still smells of people in a hurry to go home.
powder~Powder Store~0~a smell like bad eggs~barrels|powder,barrel|Three barrels are still dry.|One opens any wall, and tells the whole place about it.|open|Insight 15~felt shoes|shoes,slippers|Felt shoes stand in pairs by the door.|Wear them, and your steps make no sound for the day.|calm~fuse|cord,loops|Fuse hangs in loops on a wooden peg, a foot of it for every twenty breaths.|Cut it longer than you think: the names of those who did not are on the wall.|harm!|Insight 10~copper scoop|scoop,loose powder|A copper scoop hangs over a box of loose powder.|A thin line of it on the floor, lit, stops a chase and spares the walls.|block
> Small barrels stand on straw behind a door with no iron in it.
> The floor is swept clean here, and there is a line past which nobody took a lamp.
> Every nail in this room is wood, and every joke on the wall is about noise.
> It smells of struck stone and bad eggs.
> A mouse sits on the nearest barrel, and eats the fuse.
> The straw was changed this week, and the barrels have been counted in chalk.
pumproom~Pump Room~0~a slow suck and drip~pumps|pump,handles|Two of the six still draw.|Work them for an hour, and the floor below is dry.|water|Strength 15~leather hose|hose,pipe|A fat leather hose is coiled on a hook.|It moves water, air or a whisper from room to room.|noise~bare handle|sixth pump,moss|Moss covers five of the handles, and the sixth is bare.|Somebody pumps at night to keep one room dry: follow that pipe, and you find it.|tell!~work song|song,words|The words of a pumping song are burnt into the beam.|Sing it: your arms last twice as long, and someone further down joins in.|heal!
> A row of wooden pumps stands over a black hole, handles up.
> The pumps stopped, and the water has been climbing ever since.
> One handle goes down by itself, comes up by itself, and a cup of water falls out.
> Six stools stand behind the pumps, worn by six kinds of sitting.
> The black hole gives back your lamp, very small, from very far down.
> Moss covers everything that nobody touches, and one handle is bare.
crusher~Crusher~0~a heavy wheel, turning~stamp posts|posts,stamps,machine|One wooden pin holds all six up.|Knock it out, and nothing in the trough is ever whole again.|harm|Insight 10~sorting belt|belt,tray|Good ore still lies in the tray at the end.|Fill a pocket: any smith pays for it.|find~turning shaft|shaft,water wheel|A shaft comes in through the wall and turns, slow and steady, for nobody.|Slip the belt over it: the whole machine goes back to work, with a noise like war.|noise!~flat hat|hat,fallen post|The flat hat was a good one, and nobody has tried to pull it out.|There is no head in it, only a very flat purse.|find!
> Six iron-shod posts hang over a trough, ready to fall in turn.
> The machine that broke the ore still stands, with its teeth up.
> Rock dust lies on everything like flour, and something has walked across the trough.
> One of the six posts is down, and a hat sticks out from under it.
> Outside the wall the water wheel still turns, and nothing is tied to it.
> You cannot help it: you stand here with your hands behind your back.
motherlode~Mother Lode~0~a hum, like a wire in the wind~bright vein|vein,ore,metal|It could be cut out with a knife.|Each hour of work is a week of wages, and it is loud work.|find|Strength 15~last timber|timber,frame|The last frame was set by somebody in a hurry.|Pull its foot, and the lode is buried for another age.|block|Strength 15~candle ring|ring,stubs|Burnt candles stand on the floor in a ring, round nothing.|Step inside, and the hum stops; so does whatever came in after you.|calm!~laid picks|picks,pick|Nine picks lie side by side, handles towards you.|The ninth was never used, and the price of all nine is under it.|find
> The vein is as wide as a street here, and it shines when you lift your lamp.
> They dug until they reached this, and then they stopped digging.
> The picks lie in a neat row, as if someone had called the men to dinner.
> The bright wall hums when your lamp comes near, and so do your teeth.
> Somebody has kissed the vein: there is a clean place in the dust, the shape of a mouth.
> A ring of candle stubs stands on the floor, and there is nothing in the ring at all.
grating~Street Grating~1~the noise of a street, and bars of light~ladder|rungs|The bottom rungs are bright from use.|Take the ladder away, and this way is closed.|block~drain board|map,marks|Marks are scratched beside the ladder, one for each gang of workers.|They show which tunnels fill first.|tell~child's arm|arm,child,coin|A small arm reaches down through the bars after a lost coin.|Hand it up: children know every way out of a street, and this one pays her debts.|tell!~half a letter|letter|The half that is left of the letter has a large signature on it, and tear marks.|It is signed by somebody important, and it begs.|find
> A ladder goes down from a grating, and the noise of the street stays above.
> Light falls in bars through the grating over your head.
> A coin drops through the bars, and a child's arm comes after it, and is too short.
> Cabbage leaves, straw and half a letter lie where the last rain left them.
> Someone walks over the grating above you, stops, and walks on.
> The ladder has forty rungs, and the lowest three are somebody else's wood.
mainchannel~Main Channel~0~slow water, and a stink~walkway|path,ledge|The walkway is slick, and one foot wide.|A push here is worth three blows.|harm|Agility 10~moored raft|raft,boat|A raft of barrels is tied to a ring.|It follows the water to the great cistern, whoever is on it.|move~signed arches|signatures,arches,duck|Every arch bears a sign in the last stone: a rose, a hammer, a duck.|Follow the duck: that mason was paid by the yard, and dug the short way.|tell!~floating door|door,cat|A door comes down the channel with a cat sitting on it.|Step on beside the cat: it gets off exactly where the stink ends.|move!
> A brick river runs down the middle, with a narrow walk on each side.
> The arch goes away in both directions, and the water between is not water.
> A door floats past with a cat on it, and the cat does not look round.
> Every mason signed his arch, and some of them signed it with a picture.
> The stink comes in at your nose, sits down, and takes off its boots.
> Somewhere ahead water falls from high up, and it has not stopped for two hundred years.
sluice~Sluice Room~0~water that presses on wood~wheels|wheel,gate,sluice|Two wheels turn, and the third is chained.|Open one, and a tunnel you choose is swept from end to end.|water|Strength 15~level mark|marks,gauge|Marks on the wall show how high the water came.|The highest is over your head, and has a date.|tell~yellow gate|third gate|The yellow gate is the only one here with a dry sill and oiled hinges.|Open it by a hand: there is no water behind it, only a bed and a box.|find!|Strength 10~toy gates|small gates,model|Small gates stand on the keeper's shelf, in the same order as the great ones.|Move the toy first: it shows what will be drowned, room by room.|tell!
> Three wooden gates stand in a row, each with a wheel.
> You hear water pressing on the other side of the gates.
> One gate weeps at the foot, and somebody has put a cup under it.
> The gates are red, green and yellow, and the rules on the wall say nothing of the yellow.
> The floor shakes a little each time the water changes its mind.
> The keeper had a chair, a pipe, and a row of small gates carved from matchwood.
smugglers~Smugglers' Landing~1~tar, and tobacco~hanging hook|hook,crane|A small crane swings out over the water.|Lift a crate with it, or a person by the collar.|harm~dry shelf|shelf,goods|Goods in oiled cloth wait for a buyer.|Take them, and somebody will miss them by night.|find~two-colour lamp|lamp,red glass,string|The two-colour lamp shows red just now, and its string is worn by use.|Show green, and a boat comes in; show red, and everybody on the water goes home.|bait!~price list|list,prices|A list on the wall gives the price of brandy, of lace and of silence.|Silence is the dearest: pay it, and nobody has seen you.|calm!
> Steps come down to the water here, too well made for a sewer.
> A hook, a lamp and a dry shelf: somebody lands goods here.
> The lamp has a red glass and a green one, and a string to turn it.
> TONIGHT is chalked on the wall, and a number after it, half rubbed out.
> The steps are wet in the middle, as after something heavy and round.
> It smells of tar, tobacco and other people's brandy.
alcove~Workers' Alcove~1~cold tea, and wet wool~oilskins|coats,pegs|Stiff coats with hoods hang on the pegs.|Wear one, and you are only a worker in the dark.|cover~names|table,carving|There are nine names in the table, and seven are crossed out.|Say one of the other two to people here.|calm~found things|keys,spoons,tin crown|Whatever the workers found hangs here on hooks, with the day written under it.|One of the forty keys fits the next lock better than it should.|open!~tame rat|rat|A fat rat sits by the cups with a ribbon round its neck.|Give it a crust: it runs ahead of you, and comes back when it does not like something.|warn!
> A brick room off the tunnel has a bench, a shelf and a row of pegs.
> The sewer workers ate here, and carved their names in the table.
> A kettle hangs over a cold lamp, and the tea in it is from this month.
> The wall is hung with things they found: spoons, keys, a wooden hand, a crown of tin.
> Someone has knitted a cover for the pipe, in red.
> A rat sits on the shelf beside the cups, and has clearly been told that it may.
sieve~Great Sieve~0~rubbish that moves in the water~rubbish bank|rubbish,heap,bank|In the rubbish: rings, spoons, a doll, a boot, a boot, a boot.|Dig for ten minutes and roll your luck.|find|Fortune 15~iron bars|bars,grid|One bar has been sawn, and set back with wax.|Take it out, and you can squeeze through.|open~violin|fiddle,string|The violin has a crack down its back, and is still nearly in tune.|The drip keeps up a tune: while it plays, nobody hears you saw a bar.|cover!~sorted heaps|shoes,corks,teeth|Three heaps have been sorted out of the rest, and each has a number.|The sorter sells by the pound, and knows who lost what, and when.|tell
> Everything the city ever dropped ends up here, against a wall of iron bars.
> A bank of rubbish lies against the bars, higher than your head.
> The whole bank heaves when the water pushes, like someone turning over in bed.
> Umbrellas have opened all over the heap, like black flowers.
> Somebody comes here to sort: corks, shoes, and a small heap of teeth.
> A violin lies on top with one string left, and the drip from the roof plays it.
cistern~Great Cistern~0~an echo over water~pillars|pillar,columns|Each pillar has a ledge at the water line.|Go from ledge to ledge, and you never touch the water.|cross|Agility 15~float|cork,line|A cork floats on a line, tied to something heavy.|Haul it in: people hide what they love here.|find|Strength 10~upside-down head|carved head,head|One pillar stands on a carved head, and the head is upside down.|Put your ear to its mouth: it is a pipe, and it ends in somebody's bedroom.|tell!~stone quay|quay,ring,boat|A small stone quay runs along one wall, with a ring for a boat.|Whistle twice: something bumps against the stone, and it is a boat with nobody in it.|cross!
> Pillars stand in black water as far as your light goes.
> The tunnels end in a flooded hall with a hundred stone pillars.
> A drop falls, and the whole hall says it after, a hundred times, each time smaller.
> Your light goes down one pillar, and the pillar goes on.
> Far out, something lets itself into the water without a splash.
> Carved heads hold up some of the pillars, and one was set upside down, out of spite.`;
  X.rooms += `
brokenhull~Broken Hull~1~open air, and salt~ribs|rib,timbers|The ribs are bare oak, a foot thick.|Climb them like a ladder to any deck you like.|climb>|Agility 10~torn copper|copper,edge|The copper skin is torn into long knives.|Drive a foe on to it, or cut a rope.|harm~gold letters|name,letters,stern|The two missing gold letters have left their shadow on the wood.|They lie in the sand below: put them back, and it is not the name on her papers.|tell!~belly track|track,sand|A broad smooth track goes over the sand, into the dark of the hold.|It comes out again by another hole, and that one is wide and dry.|open
> Her side is open from rail to keel, and you walk in between the ribs.
> The ship lies on her side, and the way in was once the way out for the water.
> Crabs go in and out on business of their own, and not one uses your door.
> Her name is on the stern in gold, and the last two letters are gone.
> Wind goes through the ribs, and she hums like a jug.
> The sand inside her is smooth, and only one thing has crossed it, on its belly.
gundeck~Gun Deck~0~something heavy that rolls and stops~loaded gun|gun,cannon|One gun still has its plug in.|A spark at the back wakes it, and the wall in front goes away.|open|Insight 15~shot rack|shot,balls|Iron balls sit in a rack above the slope.|Let them go, and nobody stands up on this deck.|harm|Strength 5~named guns|names,remarks|The guns are named for the wives of the crew, each with a remark.|The one marked NEVER ONCE was never fired: somebody used her as a safe.|find!~gun port|port,shutter|One gun port stands open, as wide as your shoulders.|There is a ledge outside: go round to any other port, and do not look down.|open|Agility 15
> Iron guns lie where they rolled, and the floor slopes like a roof.
> Eight guns point at the mud, and one still points at the door.
> Every gun has a woman's name painted on it, and a small remark.
> A ball rolls down the deck, gently, and knocks at the far wall to be let out.
> The gun ports are shut, except one, and a gull has put its head in.
> Beds were slung between the guns, and one still has a pillow made of rope.
galley~Galley~0~old fat, and cats~brick oven|oven|The oven is cold, and big enough for a boy.|It was: his bed is still in it. You would fit too.|cover~salt beef|barrel,beef|One barrel was never opened.|It is still food, or it is still bait.|bait~ship's cats|cats,cat,kittens|Grey cats look at you from every shelf, thin, and in charge.|Where they sit, nothing worse has lived this week.|warn!~vinegar jug|vinegar,jug|A stone jug of vinegar is roped to the wall.|It cleans a wound, it loosens rust, and thrown, it closes eyes.|heal
> The cook's room is brick in a wooden ship, and the pans are still hung.
> Everything here is hung, hooked or tied, and none of it fell.
> A cleaver is stuck in the beam, with the order for the day's fish under it.
> The ship's cat has kept house here for generations, by the look of the small bones.
> The floor is white with old salt, and sticky with something older.
> There are thirty-nine spoons on the rack, for a crew of forty.
hold~Cargo Hold~0~a smell of tea~cargo net|net,ropes|The net hangs from four hooks.|Cut one, and it drops over the whole floor.|harm|Agility 10~crates|cargo,boxes|The marks on the crates do not match the list on the wall.|Open the wrong one: that is what she was really carrying.|find|Strength 10~crate with holes|air holes,dish|One crate has holes bored in it, and something inside has been fed.|Open it: a very large, very tame bird walks out, and takes you for the owner.|bait!~stowage way|gap,way through|A way was left between the crates, as wide as a thin sailor.|It runs behind everything to the far wall, and nobody on the floor can see you.|cover
> Crates stand under a net in the largest room in the ship.
> The cargo moved when she struck, and it has not finished moving.
> One crate has air holes, and a dish of water beside it.
> Tea has spilled from a split chest, and the damp makes the whole hold smell of morning.
> A crate slides by a hand's width, stops, and waits for you to look away.
> The cargo was stacked by somebody who knew: heavy low, light high, and a way left through.
bilge~Bilge~0~black water, slapping~bilge plug|plug,bung|A plug as thick as your arm is set in the bottom.|Pull it: the water goes out, or a great deal more comes in.|water|Strength 15~ballast|stones|The ballast is round river stone.|One of the stones is hollow, and light.|find|Insight 15~nailed planks|planks,patch|Fresh planks cover one stretch of the hull, nailed from inside.|There is no sea behind them but a space, and somebody meant to come back for it.|find!|Strength 10~knocking barrel|barrel|A barrel knocks against the deck over your head: two, then one.|Climb on it, and your ear is at the boards: you hear every word above.|warn!
> You are under the lowest floor, bent double, in water that never left.
> The ship keeps her oldest water here, and her oldest smells.
> A barrel has floated up against a beam, and knocks there, twice, then once.
> The rats have gone from here; they went in a line, and they took their young.
> The water is as warm as blood, and something moves over to make room for you.
> Planks were nailed over one stretch of the side, in a hurry, from within.
hammocks~Hammock Deck~0~forty ropes, creaking~hammocks|hammock,beds|Three of the hammocks are not empty.|Lie in the fourth, and you are one of the dead.|cover~sea chests|chest,chests|The chests are stacked and tied.|One has a false floor, thin as a card.|find|Insight 15~sewn hammock|sewn one,stitches|One hammock is sewn shut from end to end, in very small stitches.|It holds no man, only his savings, and he wished it to look like a man.|find!~song on the beam|song,beam,lines|The song on the beam has one line more than there are hammocks.|Sing it in order, and those that are not empty keep still.|calm!|Charisma 10
> Forty hammocks hang in rows, and they all swing when you step in.
> The crew slept here an arm apart, and their hammocks are still slung.
> The row on the left swings, and the row on the right hangs still.
> A song is written along the beam, one line of it over each hammock.
> It smells of tar, feet and forty kinds of tobacco.
> One hammock has been sewn shut, and it is the neatest sewing you ever saw.
chartroom~Chart Room~1~paper, and a breath of sea air~pinned chart|chart,map,knife|A course is marked that no trader would take.|Follow the line back, and you know who paid for it.|tell|Insight 10~spyglass|glass|A brass spyglass lies in a rack.|From the window it shows every way to the wreck.|warn~sand glass|hourglass,sand|A sand glass hangs on the wall, and it has almost run out.|When it does, somebody comes to turn it; somebody always has.|warn!~new islands|islands,ink|The drip has made three new islands on the largest chart.|Show it to any sailor, and he goes pale: two of them are there.|tell!
> Charts lie in flat drawers, and one is pinned to the table with a knife.
> A round window lights a table covered in charts.
> Brass dividers walk across the chart, and stand now in the middle of nothing.
> Somebody drew a monster in the empty part of the sea, and a smaller one beside it.
> Water dripped on the ink, and made three islands that are not there.
> The sand glass on the wall is still running, and you saw nobody turn it.
ropelocker~Rope Locker~0~a smell of tar~tarred rope|rope,coils|There are two hundred feet of it, sound.|Take as much as you can carry; it burns well, too.|climb~sail heap|sail,canvas|A spare sail lies folded in the corner.|Crawl under it, or throw it over somebody.|cover~impossible knot|knot,prize|A knot as big as a head hangs on a peg, with a prize pinned to it.|Cut it, and you win a month's pay, since nobody said how.|find!~tight rope|line,ring|One rope runs tight through a ring in the wall, and hums.|It still holds something outside: cut it, and the whole ship settles by a foot.|harm!
> Coils of tarred rope fill the room like sleeping snakes.
> You push in between coils of rope, and one of the coils is warm.
> Every coil has a tag in neat writing: for mooring, for towing, for my wife's mother.
> Tar has run down the wall and set, and a small crab has set with it.
> The ropes tighten when the wind turns, as if they were still holding something.
> Somebody practised knots here, and got as far as one that nobody could undo.
captains~Captain's Cabin~1~wax, and lemons~stern windows|window,windows|The windows open outward.|It is a jump into deep water, and nobody follows quickly.|move^~desk|table,log|The log is open at a page written by another hand.|Read it, and you know what the captain would not do.|tell~swinging lamp|lamp|The lamp hangs true while the room does not.|Light it, and it is seen from the shore.|noise~level wine|wine|The wine stands level in a glass that should have spilled it.|That sill is the only true line aboard: what looks flat to you here is a slope.|warn!~laid-out uniform|uniform,coat|The buttons of the uniform are polished, and there is a clean handkerchief in the pocket.|Put it on: whatever served aboard stands up straight, living or not.|calm!|Charisma 10
> The last cabin has windows across the stern, and one chair, facing the door.
> It is the only room in the ship with a carpet, and the carpet is dry.
> A glass of wine stands on the sill, level, although the ship is not.
> The bed is made, and a uniform lies on it with its arms crossed.
> Somebody carved a second ship into the wall, sailing the other way.
> It smells of wax and lemons, and the door behind you swings shut without a sound.
gatelodge~Gate Lodge~1~a heavy gate, settling~gate wheel|wheel,gates|One wheel works both gates.|Turn it, and whoever is between them stays there.|block|Strength 10~property shelf|shelf,sacks|Small sacks hold what people had in their pockets.|Each has a number, and one is not dusty.|find~halved cake|cake,file|The halved cake has been searched with a fork, and then somebody ate a corner.|They searched the cake and not the plate: the file is stuck under it.|find!~chained pen|pen,book|A pen hangs on a chain beside the visitors' book.|Write yourself in as a visitor: nobody looks for a visitor in a cell.|calm!
> Two gates, one behind the other, and never both open at once.
> You stand between two iron gates in a room made for waiting.
> The bench for visitors is worn in the middle, and carved with hearts.
> A window with a slot, a book on a string, a pen chained to the wall.
> The outer gate settles behind you with a click that sounds quite satisfied.
> A cake stands on the sill, cut in half by somebody in search of a file.
cellrow~Cell Row~0~a row of doors, moving in the draught~cell doors|cells,doors|The doors lock from outside, and only from outside.|Lead somebody in, and be the one who comes out.|block|Charisma 15~scratched wall|scratches,wall|One wall has a count of days, and then a drawing.|The drawing shows the way the last one got out.|tell~kept cell|flower,swept cell|The door of the kept cell stands open, and a pair of slippers is under the bed.|He was freed nine years ago, and comes back to sleep; ask him anything.|tell!~wall game|noughts and crosses,game|By the marks, the wall game is quite even, and it is somebody's move.|Knock your move: a knock comes back, and you know which cell is not empty.|warn!
> Doors go off on both sides, each with a slot at the height of the eyes.
> Twenty doors, nineteen open.
> A tin cup rolls out of the fourth cell, and nobody comes after it.
> In one cell the bed is made, the floor is swept, and a flower stands in a cup.
> Every slot has a small draught of its own, and each smells of somebody else.
> Two men played noughts and crosses here, cell against cell, through the wall.
question~Question Room~0~soap, and something under the soap~chair|straps|The straps are good leather.|Four hands could put one person in it.|block~covered table|cloth,tools|The tools under the cloth are clean and in order.|Show one, and most people start to talk.|noise|Charisma 10~thin wall|wall,mirror|One panel of the wall is thinner than the rest.|Behind it is a stool, where somebody sat and wrote.|warn~handless clock|clock|The clock without hands ticks too loud, and hangs a finger away from the wall.|Lift it off its nail: there is a hole behind it, and an ear was kept there.|open!~scratched arms|scratches,sentences,arms|Words are scratched into both arms of the chair, small and patient.|He told them everything, and all of it was false; here is the true part.|tell!
> A chair is bolted to the floor, and there is a drain under it.
> One chair, one table, and a second table with a cloth over it.
> The room is very clean, and that is the worst of it.
> A clock without hands hangs where the one in the chair would see it.
> There are eleven hooks in the ceiling, and a pot of violets on the sill.
> Somebody answered at length: the scratches on the arms of the chair are whole sentences.
yard~Walking Yard~2~open sky, and pigeons~ring path|path,ring|The path is as deep as your ankle.|Run it once, and whatever chases you cuts the corner into the wall.|harm|Agility 15~ivy|wall,creeper|Ivy climbs one wall, almost to the top.|It holds one person at a time.|climb^|Agility 15~pear tree|tree,pears|A pear tree grows against the wall, twisted, with three pears on it.|They are the best you ever had, and one of them grew round a small key.|open!~pigeons|birds,pigeon|Fat grey pigeons walk the ring, as the others did.|One has a scrap of paper on its leg, and flies to a window with bars.|tell!
> Four walls, a square of sky, and a path worn in a ring.
> A track runs round and round, and it is deepest at the corners.
> It is the only room here that has weather, and today it has some.
> Someone grew a pear tree from a core, against the rules and the wall.
> Pigeons go up all at once, turn, and come down again in the same order.
> Chalk marks on the wall show how high each man could jump.
laundry~Laundry~0~lye, and wet cloth~hanging sheets|sheets,cloth|You see feet under the sheets before faces.|Walk between them, and nobody can aim at you.|cover~uniforms|clothes,coats|Guards' coats and prisoners' shirts lie in two baskets.|Choose one, and people here treat you that way.|calm|Charisma 10~stitched hems|hems,message,stitches|The word in each hem is stitched in white on white, and you find it with a thumb.|Read them along the line: it is a plan with a day in it, and soon.|tell!~soap|lye|Grey soap lies by the tubs in bricks.|Rub it on a rope, a step, or a ring that will not come off.|block
> Stone tubs stand in two rows, and grey cloth hangs from wall to wall.
> You push through sheets that have been hanging for years.
> One sheet moves against the others, and there are no feet under it at all.
> It smells of lye and wet stone, and a little of lavender.
> Someone stitched a word into the hem of every sheet.
> The water in the last tub is warm, and the soap floats like a small white boat.
hole~Hole~0~nothing, and a great deal of it~lid|cover,stone|The lid takes two hands from above, and will not open from below.|Drop somebody in, and you have an hour.|block|Strength 15~far corner|corner,stone|In the corner the stones have been worked loose with a spoon.|Push, and there is a way through the wall.|open|Strength 10~scratched sky|stars,sky|In the scratched sky one star is cut deeper than the rest.|There is one star too many: press it, and the lid opens from below after all.|open!~worn spoon|spoon,stump|The worn spoon was sharpened on the stone here, every day, for years.|It is as sharp as a chisel, and small enough to forget in a sleeve.|find
> A stone room with a lid, too low to stand in and too short to lie in.
> This was where they put those the cells did not frighten.
> Somebody lived in here long enough to smooth one stone with his cheek.
> It is so dark and quiet that you hear your own eyelids.
> A spoon lies here, worn down to a stump, and very well kept.
> The night sky is scratched into the underside of the lid, and he got it right.
warden~Warden's Office~1~roses, and ink~key board|keys,board|A board has a hook for each door and a number for each hook.|One hook has two numbers.|find~speaking tube|tube,pipe|A brass tube runs down through the floor.|Speak in it, and every cell hears the warden.|noise|Charisma 10~holes in the portrait|portrait,eyes,painting|Out of the two holes in the portrait comes a small draught, and a smell of mint.|Go round behind it: there is a stool, a cushion, and a passage to every cell.|open!~box of confessions|confessions,box|The confessions differ only in the name, and some of the names are still blank.|Show one to the person who is supposed to have written it.|tell!
> A desk faces the door, and the chair before it is lower than the other.
> The only carpet in the prison is here, with two worn spots before the desk.
> The warden's portrait hangs behind the desk, and the eyes in it are two neat holes.
> Roses stand on the sill, and somebody has watered them.
> Two hundred confessions lie in a box, all in the same handwriting.
> A small gallows stands on the desk, to hold pens.`;
  X.rooms += `
cellarsteps~Cellar Steps~1~apples, rot and daylight~floating barrel|barrel|An empty barrel knocks against the wall.|It holds you up, or holds a door open.|cross~flap door|flap,hatch|The flap has a bolt on the inside.|Bolt it, and nobody comes down behind you.|block~white cat|cat|The white cat does not look round at you; it has something better to look at.|It puts out a paw when something moves down there, and it has not been wrong today.|warn!~flood lines|lines,years|The flood lines are painted in red, and the gaps between them get longer.|The highest is over the door, and the last gap has never been so long.|tell
> The steps go down under a flap door, and the last three are under water.
> You go down with one hand on a wet wall, into a smell of apples and rot.
> A white cat sits on the last dry step, and watches the water.
> Somebody painted a line on the wall for each flood, with the year, and then gave up.
> Three corks bob in the corner, close together, like ducks.
> There is fresh mud on the fourth step, and it is going up, not down.
barrels~Barrel Vault~0~wine, in the air itself~great barrel|barrel,wine|The front of the last barrel is a door.|Turn the tap to the left, and it swings.|open|Insight 15~wedges|wedge,row|One wedge holds each row in place.|Knock one out, and twelve barrels come rolling.|harm|Strength 10~barrel with a chimney|chimney,small door,barrel house|The barrel with a chimney has a door mat, a knocker and a smell of onions.|Knock: the cellar man moved in when the house burnt, and he sells by the cup.|calm!~dripping tap|jug|A dripping tap has filled the same jug for years.|Drink, and pain waits until tomorrow, when it comes with a friend.|heal!
> Barrels as tall as you lie on their sides in two long rows.
> The vault is long, low and full of barrels, and some of them are full.
> One barrel has a small door cut in the side, and a chimney.
> A tap drips into a jug, the jug runs over, and somebody has gone on letting it.
> The air alone makes you cheerful, and you walk a little wide of the wall.
> The barrels are named for the years, and the best year has been visited often.
coalhole~Coal Hole~0~coal dust, and a draught from above~coal door|door,hatch|The iron door opens on the yard above.|A thin person goes out by it, and coal comes in by it.|climb^|Agility 15~coal|heap|The heap moves if you breathe on it.|Start it, and the doorway fills to the knee.|block~hung picture|picture,painting|A small picture of the sea hangs on the one clean square of wall.|It hides the stoker's cupboard: bread, a blanket and an old grudge, in writing.|find!~coal dust|dust|Coal dust hangs in the air, as fine as flour.|Throw a handful at a flame, and do it from behind a door.|harm!|Agility 10
> A slope of coal comes down from a small iron door in the roof.
> You are black to the elbows as soon as you touch anything.
> A lump rolls down to you, and there is half a fern pressed in it.
> Somebody washed one square of the wall, the size of a picture, and hung a picture there.
> The dust hangs so thick that your lamp has a ring round it, like the moon.
> A shovel stands upright in the heap, polished, and nothing else in here is clean.
stillroom~Still Room~1~herbs, and strong spirits~bottles|bottle,medicine|Forty bottles, and three are not empty.|Smell first: one mends, one burns, one puts you to sleep.|heal|Insight 15~copper still|still,pipes|The still is sound, and the wood is laid.|Light it, and in an hour the room is full of fumes.|smoke~winning feather|feather,scale,weight|The feather is quite an ordinary goose feather, and the lead has a seam.|The lead is hollow: that is how she cheated, and where she kept what she made.|find!~hanging herbs|herbs,bunches|The bunches of herbs are tied in seven colours, and nobody has touched the grey one.|Burn the grey one: flies, fleas and all that has six legs leaves the room.|smoke
> Copper pipes coil round a cold still, and the bottles have labels in one hand.
> Somebody made medicine here, or drink, or both.
> Bunches of herbs hang from the roof, and brush your face like a row of aunts.
> The last label on the table says: FOR THE PAIN, and under it, smaller: MINE.
> A drop hangs at the end of the copper pipe, and has since the fire went out.
> A feather and a lead weight lie on the scale, and the feather is winning.
counting~Counting Room~1~a smell of old coin~scale|scales,weights|The scale is true, and the weights are not.|Show the weights to anyone who was paid here.|tell|Insight 10~desk|drawer,slot|A slot in the desk drops into the wall.|Your arm fits, if you are not greedy.|find|Agility 10~set mousetrap|mousetrap,trap,strongbox|The mousetrap is large, new and well oiled, and something shines in it.|It is baited with a gold coin, and tied by a thread to something under the floor.|harm!|Agility 10~unfinished seven|figure,page,quill|The last figure on the page is a seven that nobody finished.|Add up the column above: the sum is short by exactly what a way out costs.|tell
> A desk, a scale, a barred window, and a floor that has been swept.
> Somebody counted money here every night, and trusted nobody to help.
> The quill is in the pot, and the last figure is a seven with no end.
> Grooves run across the desk, where coins were pushed over, ten at a time, for years.
> The bars of the window are on the inside, and so are the finger marks.
> A strongbox stands open, and the only thing in it is a mousetrap, set.
strongroom~Strong Room~0~air that was shut in for years~iron shelves|shelves,boxes|Some boxes are empty, and shut with great care.|The empty ones are the ones that were robbed from inside.|tell|Insight 15~vent|grille,hole|A vent the size of a plate goes up into the dark.|A voice, a rope or a small animal gets through.|noise~baby's shoe|shoe,silk box|A baby's shoe lies in a box of silk, behind the best lock of all.|It is worth nothing to a thief, and everything to one person who is still looking.|bait!~round marks|marks,dust|Four round marks stand in the dust, a stride apart.|The chest was carried, not rolled, and the scratches go to the left wall.|open!|Insight 10
> The last door is thicker than the walls, and behind it the room is small.
> Everything above was built to hide this one small room.
> One shelf holds a single baby's shoe, in a box lined with silk.
> Four round marks show in the dust, where something stood until lately.
> The air in here has been breathed before, and not by many.
> A chair stands in the middle, turned so that its owner could look at it all.
toplanding~Top Landing~1~daylight, and a goat~hand rail|rail,stair|The rail is worn on the side of those going down.|The other side is as new.|tell~counter rope|rope,weight|A rope with a weight hangs down the middle.|Hold on and step off: you go down as fast as you dare.|move|Agility 10~door mat|mat|The door mat has been beaten, and one corner of it does not lie flat.|There is a key under it, as there is under every mat in the world.|open!~small flag|flag,pole|The small flag was hemmed by hand, and it is at the very top of its pole.|Lower it to half: whoever keeps the tower comes up to see who has died.|bait!
> The tower has no height at all: its front door opens on a stair going down.
> You enter at the top, and the roof is only a paved circle in the grass.
> A goat stands on the battlements, which come up to its knee.
> A flag hangs from a pole the length of your arm, and somebody takes it in at night.
> The door mat says that you are expected, in very old spelling.
> Air comes up the stair in one long breath, and smells of books and deep water.
turnstair~Turning Stair~0~footsteps that go round and round~narrow steps|steps,stair|Two can fight here, one from each side.|Stand above, and every blow at you goes uphill.|block~arrow slits|slits,windows|The slits look into the next room, not out.|Watch, or shoot, and nobody can reach you.|warn~words on the steps|words,sentence|The words on the steps are worn in the middle, and the first of them is KINDLY.|Going down, it reads as a welcome; read it again going up.|tell!~glass of water|glass,water|The water in the glass is quite still, and stands a hair above the edge.|It shivers when anyone sets foot on the stair, above or below.|warn!
> The stair turns to the left, so that whoever comes up has no room to swing.
> Round and round, and the count of steps is different each time.
> Somebody's breathing goes ahead of you round the turn, and it is your own, coming back.
> A full glass of water stands on a step half way down.
> The wall is worn in a long groove, where a thousand hands were not quite sure.
> Each step has a word cut in it, and you are walking on a sentence.
glassroom~Mirror Room~0~light that comes from too many sides~mirrors|mirror,glass|One mirror shows the room without you.|It is a door, and it opens away from you.|open|Awareness 15~cover cloths|cloth,sheets|Grey cloths lie folded at the foot of each.|Cover them all, and you see who else is here.|calm~evening mirror|late mirror,evening|In one mirror it is evening, and the room has other furniture.|A cupboard stands there in the glass: look behind the place where it stood.|find!~small mirror|stool,hand mirror|The smallest mirror stands on the floor by a stool, and comes off its foot.|Take it: it looks round corners, and shows you the backs of those who smile.|tell
> Tall mirrors stand in a ring, and one of you is late.
> You meet yourself nine times, and each one holds the lamp in a different hand.
> In one of the mirrors it is evening.
> The print of a small hand stands on the inside of the glass, and fades.
> The mirrors make forty lamps out of your one, and one dark out of all the rest.
> Somebody set a stool before the smallest mirror, and wore out the floor in front of it.
liftcage~Lift Cage~0~a cable, humming~lift lever|lever,cage|The lever says UP and NOT YET.|It works, slowly, and everybody hears it.|move~cage roof|roof,cable|A hatch in the top lets you out on the roof of the cage.|Ride there, and those who wait at the gate see nobody.|cover|Agility 10~floor door|trap door,bolt|The floor of the cage is a door, held by one bolt.|Stop above the right place, draw the bolt, and arrive without knocking.|move!|Agility 10~brass plate|plate,sign|A brass plate says: SIX PERSONS OR ONE PIANO.|Under it somebody scratched the number of a floor that the lever does not show.|tell!
> A cage of brass bars hangs in the middle of the tower on one thick cable.
> A folding gate, a bench, a lever with two words on it.
> The cage sways a little, as if somebody had just stepped out.
> A brass plate says how many it carries, and someone has scratched: NOT THOSE.
> The cable is new, the gate is old, and the floor is a door.
> A cushion, a pack of cards, half a sandwich: somebody rode up and down for company.
trophies~Trophy Room~1~moth powder, and old fur~empty plaque|plaque,space|The plaque already has a name on it.|It is the name of the last guest.|tell~old weapons|spear,weapons|Spears hang crossed over the door.|One is only paint, and two are good.|find~surprised sheep|sheep|Among the wild heads hangs a sheep, and it looks astonished.|Pull its ear: the joke was a lever, and nobody ever laughed long enough to find it.|open!~stuffed bear|bear|A whole bear stands in the corner with its paws up, hollow and light.|Get in from behind: the next guest leaves by the door he came in by.|cover!
> Heads of beasts look down from every wall, and one space is empty.
> The owner hunted, and wanted you to know it.
> The heads are a stag, a boar, a bear, and one very surprised sheep.
> All the glass eyes shine at once when your light comes in.
> Moths have eaten the wolf as far as the smile.
> A chair stands under the heads, turned so that whoever sat there could not see them.
laboratory~Laboratory~1~vinegar, and burnt hair~jars|jar,glass|Half the jars are fuming, now that the door is open.|Throw one, and stand up wind.|harm|Agility 10~notes|book,papers|The notes are neat, and get larger towards the end.|The last page tells what must never be let out.|tell~running mice|mice,wheels|Mice run in small wheels along the bench, for no reason you can see.|Let them out: they all leave by one crack that you had not noticed.|open!~skeleton in a hat|skeleton,hat|A skeleton stands by the door in a very good hat.|Its hand is wired to point at visitors; turn it round, and it points at the safe.|find!
> Glass stands on every shelf, and something in one jar turns to face you.
> A stained table, a drain, and a hundred jars in order of size.
> Mice run in a row of small wheels, and a hammer taps once for each turn.
> There is a burnt place on the ceiling, in the shape of a person with arms out.
> It smells of vinegar, thunder and burnt hair.
> The skeleton by the door has a name card, and wears the master's second-best hat.
rootroom~Root Room~0~the weight of a great deal of stone~foundation stone|stone,floor|A hand print is pressed in the lowest stone.|Yours fits, and the tower gives a small jump.|open|Conviction 15~plumb line|line,weight|A line hangs here from the very top.|It moves when anyone walks on any stair.|warn~builder's note|note,writing|The builder's note is in pencil, and the pencil lies on the floor below it.|A cup hangs beside it, and behind the cup is a chisel hole, with air in it.|open!~root threads|threads,roots|The white root threads have been combed, by somebody who had the time.|Touch one, and they all curl towards the side where there is water.|tell
> The tower ends as a tree does, in the dark, and thinner than you expect.
> The last room is the smallest, and every wall leads up from it.
> Everything you drop in here rolls to your feet, because the floor is the point of a cone.
> Someone wrote on the wall, in small letters: one more floor, and then tea.
> You feel the whole tower standing over you, stone on stone, being careful.
> White threads of root have come through the lowest wall, and curl like sleeping hands.
starporch~Star Porch~2~wind on the hill~floor stars|stars,floor|The stars are brass, set in stone.|Tread on the month you were born in, and the door is quieter.|calm|Insight 10~sun dial|dial|The dial is broken, and still right twice a day.|Its pointer comes off: it is a good steel spike.|find~missing star|hole,star|The hole where the star was is as large as an eye, and its edge is polished.|Your eye fits, and the hole looks straight down the stair inside.|warn~brass knocker|knocker,hand|A brass knocker hangs on the door, a hand that holds a ball.|Knock, and nobody comes; shake the hand politely, and the door opens.|open!
> Steps go up to a round porch, and stars are cut in the floor for each month.
> The door stands under a ring of carved stars, and one star has been removed.
> An owl sits over the door, and closes one eye at you, and then the other.
> Someone swept the porch this morning, and swept the dust into the shape of a moon.
> The knocker is a brass hand, worn to a mitten.
> Wind comes up the hill, goes round the porch, and tries the handle.
lensroom~Lens Room~1~light that moves on the wall~great lens|lens,glass|The largest lens stands on a frame with wheels.|Point it at a lamp, and it blinds or burns across a room.|harm|Insight 10~grinding sand|sand,polish|Boxes hold sand in seven grades.|The finest, thrown, hangs in the air and shows a shape.|warn~tray of failures|failures,cracked lens|The rude words on the failures get longer towards the end of the tray.|One is good for something else: seen through it, painted walls look painted.|tell!~burning glass|small lens,hand lens|A burning glass as big as a coin hangs on a string.|It lights a fire at noon, and reads the smallest writing at any hour.|light
> Glass discs stand in wooden racks, some as wide as a shield.
> Light comes in from somewhere and lands on you from six sides.
> Your own eye goes past you on the wall, as big as a cartwheel.
> One lens is cracked, and everything behind it has a twin.
> The failures lie in a tray, each with a rude word scratched on it.
> It is cold in here, and dustless, and you find that you hold your elbows in.
planets~Room of Planets~0~cogs that turn over your head~brass arms|arm,planets,machine|One crank by the door drives all the brass arms.|Turn it, and every arm sweeps the room at head height.|harm|Strength 10~small moon|moon,ball|One little moon is hollow, and rattles.|It unscrews.|find~brass sun|sun,sun lamp|The sun is a hollow brass ball with a lamp in it and a hundred small holes.|Light it: every wall is stars, and one of the dark places is not a wall.|open!~new ball|nameless ball,unpainted ball|One ball has no name and no paint, and hangs lower than the rest.|Set the others to today: it comes round by itself, and stops over this hill.|tell!
> Brass balls on long arms hang over you, and one of them still moves.
> The whole sky is here in brass, on arms as long as boats.
> The brass sun has a door in it, and a cold lamp inside.
> You stand where the earth should be, and all the others seem to have turned to look.
> One of the balls is new and unpainted, and it hangs very close.
> Oil drips from the great wheel into a saucer, and someone empties the saucer.
chartstore~Chart Store~0~paper that rustles by itself~drawers|charts,scrolls|One night is missing, and its drawer is locked.|Force it, and learn what they saw and did not report.|tell|Strength 10~long table|table|The table runs the length of the room.|Turned over, it is a wall with legs.|cover|Strength 10~upside-down chart|wrong chart,pins|On the upside-down chart all the stars are the same size, and joined by lines.|It is not the sky but this place: each room is a star, and one is circled.|tell!~chart tubes|tubes,rolls|Long leather tubes stand in a basket by the door.|Set end to end, they carry a whisper round two corners.|noise
> Star charts lie in long drawers, one for each night of thirty years.
> Rolled charts fill the walls like the cells of a hive.
> One chart is pinned up upside down, and all its pins are bent.
> Someone fell asleep over the work, and left the print of an ear in ink.
> The rolls rustle in their holes when you walk by, from the first to the last.
> It smells of glue and cold tea, and of one very long winter.
darkroom~Dark Room~0~a dark that is thicker than the rest~black curtain|curtain,cloth|Three curtains hang one behind the other.|Stand between two, and nobody finds you by sight.|cover~glowing paint|paint,dots|Dots of pale paint show the stars on the roof.|A little on a finger marks a path in the dark.|light~picture on the wall|pinhole,picture|A hole no bigger than a pea throws a picture on the far wall, upside down.|It is the hill outside, as it is now: you see who comes.|warn!~guide string|string|A string runs round the wall at the height of your hip, with a knot at every door.|Hold it in your hand, and you alone walk straight in here.|cover
> This room was built to let no light in, and it still does its work.
> Your light seems smaller here: the walls are painted a dead black.
> You put out a hand, and it is gone as far as the wrist.
> The dark has a soft surface, and you walk into it: felt, three layers thick.
> You close your eyes, and nothing changes, and you check twice which is which.
> The world outside stands on the far wall, small, bright, and upside down.
weights~Counterweights~0~chains under a great load~hanging stones|weights,stones,chains|One chain has a pin through it.|Pull the pin: the stone comes down and the roof swings open.|harm|Strength 15~wind-up drum|drum,crank|A crank winds the whole thing up again.|It takes ten minutes, and sounds like a mill.|noise~worn cups|cups|Under every stone there is a shallow cup in the floor.|Whatever lies in one at sunset is crushed to nothing: a lock, for instance.|open!~balance stone|smallest stone,small weight|The smallest stone hangs alone, at the height of your chest.|Push it, and all the others rise: you have a clear road for thirty breaths.|cross!|Strength 10
> Stone weights as large as oxen hang on chains and move the dome above.
> You walk between hanging stones, and they turn a little as you pass.
> Each stone has a face carved on the underside, where only the crushed would see it.
> A chain clicks, and a stone as big as a stable comes down by one link.
> A swallow built her nest on the third stone, and it has gone up and down for years.
> The stones have worn shallow cups in the floor, where they touch down once a day.
greateye~Great Eye~1~a slow tick of cogs~eyepiece|eye,tube,glass|It is not pointed at the sky.|Look, and you see one window, in one house, far away.|tell~dome slit|slit,roof,dome|Two ropes open the roof a little wider.|Open it, and climb out along the tube.|climb^|Agility 15~clockwork|cogs,weights|A clockwork turns the tube so slowly that only the stars notice.|Let it run out: the whole eye sinks, and sweeps the floor like a gate.|harm!|Insight 10~window drawings|drawings,curtain|Forty drawings show the same window, night after night.|In the last, somebody in the window looks back, through a glass of his own.|tell!
> A tube as long as a ship points at a slit in the roof.
> The last room is one great instrument with a small chair under it.
> The great tube moves by the width of a hair, and a cog says tick.
> A blanket, a flask, a heel of bread: somebody sat under this eye all night, every night.
> Forty drawings of one window hang on the wall, and its curtain opens a little in each.
> The brass is cold enough to hurt, except where one hand always held it.`;
  X.rooms += `
readersdesk~Readers' Desk~1~a quiet with rules~name book|book,names|The same name is written nine times, worse each time.|Sign it yourself, and the shelves are easier to find.|tell~brass rail|rail,gate|A little gate locks from the desk side.|Shut it, and this way costs them a minute.|block~glass case|case,found things,ring|A glass case holds whatever readers left between the pages.|Nobody ever asked for the ring, and the case is shut only by habit.|find!~brass hammer|hammer,plate|The small hammer has a brass plate beside it, and the plate is dented.|One tap, and an old man comes with a lamp, and finds you anything but the way out.|noise!
> A high desk stands across the way, with a book for names and a pen on a string.
> Visitors signed here, and the last nine names are the same name.
> A card on the desk says SILENCE, underlined until the pen went through.
> A small brass hammer lies by the book, to call somebody who has not come for years.
> The ink is wet in the pot, and the chair behind the desk still turns.
> A glass case holds what was found in returned books: a ring, a fish bone, some ham.
stacks~Stacks~0~leather, dust and old apples~tall shelves|shelves,shelf|They stand on their own weight, and are not fixed.|Push the first, and the rest go down in turn.|harm|Strength 15~step ladder|ladder,steps|A tall ladder on wheels stands in the row.|From the top you can walk from shelf to shelf.|climb|Agility 10~gap in the shelves|gap,missing book|A gap shows where one book is out, at the height of your eyes.|Look through: the next row, the next gap, and a pair of eyes that looks through too.|warn!~heavy atlas|atlas,large book|An atlas as large as a door lies on the lowest shelf.|Its covers are oak and brass: on your arm, it stops a blow and most arguments.|cover!
> Shelves stand so close that you go in sideways, and they go up out of sight.
> Books rise on both sides like the walls of a street.
> A book falls, two rows away, and then you hear someone put it back.
> The gaps on the shelves are all at the height of a child.
> It smells of dust, leather and a forgotten apple.
> Someone reads here at night: candle wax runs along the floor in a trail, like droppings.
copyroom~Copying Room~1~ink, and old slippers~same page|page,pages,copies|Twenty hands copied one page, and one of them changed a word.|Find the word, and you have the truth.|tell|Insight 15~ink|pots,ink pots|A sealed jar of ink stands under the first desk.|It blinds an eye, or marks a hand for a week.|harm|Agility 10~margin snails|snails,margins,drawings|In the margins the snail is always a little ahead, and the pages are out of order.|Put the pages in order: the snail wins, and points one horn at the ninth desk.|find!~fallen chair|chair|One chair lies on its back, and its desk has a page that ends in half a word.|The other half is cut into the floor under the chair, with a pen knife.|tell!
> Twenty desks face one way, and each has the same page on it.
> Copyists sat here in rows, and every ink pot has dried with a pen in it.
> In the margin of page after page, the same small snail fights the same small knight.
> Nineteen chairs are pushed in, and one lies on its back.
> Light comes from high on the left, on every desk alike, and you find that you sat down.
> Somebody's slippers are still under the fourth desk, side by side, facing out.
burntwing~Burnt Wing~0~an old smell of burning~burnt books|books,ash|They are only ash with corners.|Knock one down, and the air is black for minutes.|cover~fire line|line,floor|The burnt part ends at a line, in a perfect curve.|Something under the floor there does not like fire.|open|Insight 15~white book|whole book|There is not a grain of soot on the white book, and soot lies all round it.|It is about fire, by somebody who had come to an agreement with it.|tell!~full bucket|bucket,buckets|The water in the last bucket is clear to the bottom, and colder than the room.|It has not dried in all these years: it puts out one fire, any fire.|water!
> Fire ate this wing and stopped at a line, as if somebody had told it to.
> Black shelves stand full of black books that fall apart as you pass.
> One book among the black ones is white, whole, and cool to the hand.
> Soot falls as you breathe, slow as snow, and settles on your lashes.
> Forty buckets stand in a row, where a chain of hands ended, and the last is still full.
> You can still read how it went: one elbow, one lamp, nine thousand books.
bindery~Bindery~1~glue, and hides~paper knife|knife,cutter|A paper knife as long as your leg hangs on a hinge.|It cuts a book, a rope or a thumb.|harm|Strength 5~screw press|press,screw|The press closes with a turn of a wheel.|It holds a door handle very well.|block~gold dust|dust,cracks|The gold dust in the cracks of the bench is as thick as flour in a kitchen.|Sweep them out with a feather: an hour's work, and a week's wages.|find!~half-bound book|open book,cover|A half-bound book waits in the press without its covers.|They lie beside it, and a flat hollow in one was made to hide a key.|open!
> Presses, needles, glue and the smell of hides.
> Books were sewn and cut here, and the great knife is still up.
> A book lies face down in the press, like someone who has had bad news.
> Gold dust shines in the cracks of the bench, from a lifetime of titles.
> Threads of every colour hang from one nail, and a spider has added hers.
> A curl of paper on the floor is still unrolling, under the great knife.
silentroom~Silent Room~0~no sound at all, as if something ate it~felt walls|felt,walls|Felt covers the walls; you could shout here and wake nobody.|Fight here, and the rest of the place sleeps on.|calm~reading lamp|lamp,chair|One chair, one lamp, one hook for one coat.|Sit where the reader sat: you face a panel that is not straight.|find|Insight 10~slate|chalk,words|Under the words on the slate there is a very short piece of chalk.|Say the worst thing you did: nobody hears it, and you walk on lighter.|heal!~worn felt|worn place,felt patch|The worn place in the felt is darker than the rest, and warm.|Lay your own there: through that one spot you hear the whole building.|warn!
> The walls are covered in felt, and your own breath sounds wrong.
> No sound leaves this room, and none comes in.
> You set your foot down, and nothing tells you that you did.
> A slate by the door says: SPEAK, IF IT HELPS.
> Your ears begin to make a sound of their own, high and thin, for company.
> The felt is worn thin in one place, at the height of a forehead.
firstshelf~First Shelf~1~one lamp, burning steadily~oldest book|book,books|The oldest book is not written in ink.|Read it aloud, and something in the building listens.|noise|Insight 15~empty place|gap,space|There is a gap, the width of a hand.|Put back what belongs there, and the guards here have no more work.|calm~reader's cuff|cuff,chains|The cuff is lined with clean wool, and its key hangs on the far wall.|Put it on and read: you get one answer, and then somebody must let you go.|tell!~book with pores|pale book,skin book|One book is bound in skin, and it is warm.|Open it anywhere: it is a diary, and the last page is about footsteps, now.|warn!
> In the middle of it all is one shelf, waist high, with room for one more.
> The whole archive grew round this one small shelf of old books.
> A chair, a lamp, a rug with two worn places: someone read this one shelf for life.
> The chains here are not for the books: they end in a cuff, beside the chair.
> The dust stops in a ring round the shelf, as if it had been asked to.
> The books are bound in white, except one, which is bound in something with pores.
yardgate~Yard Gate~2~rust, and open air~scrap heap|scrap,iron|Broken castings lie in a heap beside the gate.|Pull one out, and it rings like a church going over.|noise~weigh plate|plate,scale|An iron plate in the ground moves under your feet.|It rings a hammer inside each time something heavy crosses.|warn~long chain|dog chain,collar|The collar at the end of the long chain is as wide as a barrel.|Rattle it: whoever remembers the dog thinks twice before coming out.|noise!~hopping game|squares,game|The squares of the hopping game were scratched again this week, all but one.|The children know this ground: the squares are safe, and the yard between them is not.|cross!
> A gate wide enough for two carts stands open on a yard of cinders.
> Nothing grows in the yard, and the ground is black and hard.
> A dog's chain lies across the yard, very long, and the collar at the end is open.
> Children have scratched a hopping game in the cinders, and the last square is the door.
> Black hand prints go up the gate post, each a little higher than the one before.
> Rust drips from the gate in the wet, and it looks like something else.
castfloor~Casting Floor~1~hot sand~sand floor|sand,moulds|The sand is fine, dry and a foot deep.|It puts out a fire, or an eye.|cover~ladle|pot,crane|An iron ladle as big as a bath hangs from a beam.|Swing it once, and it clears the floor.|harm|Strength 15~shape of a man|man,man shape|The man in the sand has his knees drawn up, and the sand over him is loose.|The sand is loose there: he dug himself in to hide, and left a bag behind.|find!~metal drops|splash,drops|Drops of metal lie where they fell, each like a small crown.|Scattered on a step, they go through any sole.|harm
> The floor is black sand, with the shapes of things pressed in it.
> Row on row of empty shapes wait in the sand for metal.
> One of the shapes in the sand is a man, lying on his side.
> A drop of metal lies by your foot, set in the middle of its splash, like a crown.
> The sand is raked, and one line of prints crosses it, small and quick: a cat.
> Heat still lives in the floor, and comes up through your soles.
bellows~Bellows Room~0~one slow breath, too large for anyone~great bellows|bellows,lungs|The leather has cracked, but it still draws.|One stroke puts out every light in the next room.|smoke|Strength 15~air pipe|pipe,duct|A pipe runs from here to the furnace, wide enough to crawl.|It is clean, warm and straight.|open|Agility 10~coat patch|patches,coat|A whole coat is sewn into the leather as a patch, pockets and all.|One pocket still buttons, and it buttons over something.|find!~boys' marks|marks,heights|The lowest of the boys' marks is at the height of your hip, and has a name.|Behind the lowest is a crack that only a boy would know, and it goes right through.|open!|Agility 15
> Bellows as large as a house lie folded in the dark.
> Leather, wood and brass: the lungs of the place, flat on the floor.
> The folds rise by a finger and fall by a finger, and you do the same.
> Boys worked here: the wall is marked with heights, and none comes past your ribs.
> The leather is patched with saddles, boots and one good coat.
> A mouse has made a door in the lowest fold, with a step.
patterns~Pattern Loft~0~wood that knocks on wood, overhead~wooden key|key,patterns|One small pattern is a key.|Press it in wax or wet sand, and the lock it copies is yours.|open|Insight 10~hoist|hook,pulley|A hoist drops through a hole to the floor below.|It lowers a pattern, or you.|move~wooden horse|horse|The wooden horse is hollow, by the sound, and there is a hatch in its belly.|It is an old idea, and it still works: get in, and let them carry you inside.|cover!~unpaid tags|tags,tag|Every copy has a tag with a name and a sum.|Nine are marked NOT PAID, and one of the nine is the lord of this land.|tell!
> Wooden copies of everything ever made here hang from the beams.
> Wheels, gates, guns and gears hang over you, all of wood.
> A whole wooden horse hangs from the roof by its middle, and turns to look at you.
> Each copy has a tag: what it was, who paid, and who did not.
> Something up there creaks, swings, and knocks softly on something else.
> The newest shape has no tag, and you cannot say what it is for.
quench~Quench Tanks~0~oil, and wet iron~oil tank|oil,tank|A skin of dust lies on the oil.|One spark, and the room is a wall of flame.|harm|Agility 10~water tank|water|The water is red with rust.|It hides a swimmer, and what the swimmer brought.|cover~hanging blades|blades,swords|Six blades hang on wires over the water, waiting to be dipped.|Strike one on the rim: the note makes every piece of iron in the place shiver.|noise!~warning on the rim|warning,rim|A warning is scratched on the rim of the second tank.|The first has none, and a rope goes down into it, tied to something good.|find
> Long tanks of oil and water stand side by side, and both are full.
> The tanks are black, still, and deeper than they look.
> Six blades hang over the water, point down: one for every day but Sunday.
> A ring spreads on the oil, very slowly, from nothing.
> The steam of a hundred years has bent the roof boards like old spoons.
> Someone has scratched on the rim: DO NOT TEST WITH ELBOW.
paywindow~Pay Window~1~old sweat, and brass~brass sill|sill,window|Somebody scratched a sum in the brass, and it is not what they were paid.|Show it to the old workers, and they talk.|tell~pay safe|safe,box|The safe is open, and the shelf in it is false.|Behind it is a week of wages for sixty.|find|Insight 15~worn queue|queue,feet|In the worn queue the last pair of feet is deeper than all the others.|Stand in the last pair: the board gives, and a year's dues lie under it.|find!~clerk's sleeves|sleeves|The black sleeves are pinned down at the cuffs, as if they might write something.|Put them on and look up slowly: anyone who worked here begins to explain himself.|calm!|Charisma 10
> A small window with a brass sill, worn down in the middle by hands.
> On one side of the glass there is a bench; on the other there is a safe.
> A queue is worn into the floor: sixty pairs of feet, patient, one behind the other.
> A sign says NO ADVANCES, and someone has added: NO RETREATS.
> The clerk left his black sleeves behind, pinned to the desk like two crows.
> Small change lies under the bench, where nobody could be seen to kneel for it.
slagpit~Slag Pit~0~a tick, deep in something hot~slag|glass,folds|It breaks in edges.|Nobody crosses it barefoot, and nobody crosses it quietly.|warn~warm crust|crust,floor|The crust in the middle is still soft under the skin.|Something heavy goes through.|harm~glass bird|bird|A bird is caught in the slag with its wings out, all in glass.|Knock it free: it is light, it is sharp, and no two people agree what it is worth.|find!~names in the slag|names,writing|The names in the slag were written with a long stick, and some are only half done.|The deepest was written from the far side: there is a way round, and it held a man.|cross!
> Grey glass lies in folds down one side of a deep pit.
> They poured the waste here, and it set as it ran.
> Colours lie in the grey where the copper went: green, blue, and a red like an eye.
> A bird flew over the pit once, too low, and is still there, in glass.
> Something ticks deep in the heap, and cools, after all these years.
> Names are written in the waves, from the hour when they were soft.
furnace~Great Furnace~1~heat that has not quite gone~furnace mouth|mouth,furnace,door|You could walk into the furnace mouth without bending.|Shut the door on somebody, and you may talk in peace.|block|Strength 15~tap hole|plug,tap|A clay plug holds back whatever is still inside.|Break it, and stand well to one side.|harm|Strength 10~iron chairs|chairs,front row|Six iron chairs stand before the furnace, worn by sitting.|The old hands came here to be warm: sit an hour, and your bones forgive you.|rest!~blue peep glass|peep hole,blue glass|A hole in the furnace wall is closed with blue glass, to look at the fire.|Look in: there is no fire, and there is a ladder.|open!
> The furnace stands in the last hall like a tower with a mouth.
> It has been cold for years, and it is still the warmest thing here.
> Soot runs down from the mouth like a beard, and someone has drawn the face.
> A row of iron chairs stands before the furnace, as in a theatre.
> Something inside it moves, clinks and settles, the way a sleeper turns over.
> The bricks melted a little once, and ran, so that the tower seems to sit down.
falseshop~False Shop~1~a dusty shop, and the street~counter|till,desk|The till has a drawer that opens to the left.|Behind it is a handle, and the wall is a door.|open|Insight 10~hat stand|hats,stand|One hat hides a small round hole in the wall.|Somebody watched the street from there.|warn~price tags|tags,prices|Every one of the price tags says: a hundred and eleven.|Lay that sum on the counter for any hat, and the wall lets you in as a member.|open!~wooden head|head,best hat|The wooden head has glass eyes, and its neck is made to turn.|Turn it to face the shop: whoever passes in the street knows that you are watched.|warn!
> A little shop sells hats that nobody ever bought.
> Dust lies on the goods, and none on the floor behind the counter.
> The sign on the door says BACK SOON, and it has said so since the last war.
> A wooden head in the window wears the best hat, and has a hole behind it.
> All the price tags give the same price, and it is no price for a hat.
> A brass spring goes ping as you enter, and something behind the wall writes it down.
mantrap~Mantrap~0~a click, a pause, and a click~floor plate|plate,floor|It feels how much you weigh.|Two people, or one with a heavy sack, open the wrong door.|harm|Insight 15~roof slot|slot,roof|Sand came down through the slot, and the sand is all used up.|Climb into it, and you are above the locks.|climb|Agility 15~framed text|text,frame|The frame round PLEASE WAIT is screwed to the wall at one side only.|There is a dial behind the frame, for members who forgot their manners or their key.|open!|Insight 10~old dents|dents,walls|Dents cover the walls, where others lost patience.|The deepest is beside the hinge, and two more kicks would finish it.|open|Strength 15
> The door behind you shuts before the one before you opens.
> A short room, two doors, and a slot in the roof.
> The walls have dents at the height of a knee, and more at the height of a forehead.
> A framed text says: PLEASE WAIT. Under it are the marks of fingernails.
> The air in here is a little old, and there is exactly enough of it.
> You hear the lock think: a click, a long pause, and a click.
depositrow~Deposit Row~0~a knock, very faint~small doors|boxes,doors,box|Most are empty; one is warm to the hand.|A blow opens it, and a hammer is not quiet.|find|Strength 15~number list|list,numbers|A card gives names for the numbers, in a simple code.|Break it, and you know whose secrets these are.|tell|Insight 15~second twelve|twelve,two twelves|Two doors are numbered twelve, side by side.|The second has no back: it is a window into the next room, and it opens.|open!~knocking box|number forty,clock|The knocking in number forty comes once for every breath you take.|It is a clock that runs only while someone is in this room, and somebody hears it.|warn!
> Small iron doors cover the walls, each with a number and two keyholes.
> Three hundred little doors, and some of them have been opened with a hammer.
> One of the little doors has a curtain on the inside.
> Something behind number forty knocks, politely, at the height of your ear.
> The numbers run in order, except that there is no thirteen, and there are two twelves.
> Candle smoke has drawn a line along the ceiling, to one door in the top row.`;
  // ---- rooms of the Cyberverse
  X.rooms += `
powerroom~Power Room~1~a hum that is slightly wrong~breaker panel|panel,breaker,switches|Twelve switches, each with a strip of tape and a name.|Throw one, and that room goes dark.|light~bare cable|cable,wire|A thick cable has come out of its clip.|Drop it in water, and nobody crosses the water.|harm|Agility 10~tomatoes|plants,tomato|Six tomato plants stand behind the cabinet, tied up with wire.|Eat one: it is sweet, and for an hour you feel which wires are live.|warn!~odd cabinet|cabinet,wrong cabinet|One cabinet hums a third lower than the rest.|There is nothing electric in it: only a ladder, and a draught.|open!~meter|needle,dial|A meter by the door shows what the whole place is using.|Watch the needle: it jumps when somebody, somewhere, puts a kettle on.|tell
> Grey cabinets hum along the wall, and one of them hums a different note.
> The air tastes of metal here, and your hair moves by itself.
> Somebody grows tomatoes behind the largest cabinet, where it is warm.
> A click, and every light in the room goes out, considers, and comes back.
> The warning signs are in nine languages, and one of them is only drawings of a man falling.
> A folding bed stands between two cabinets, with a pillow burnt brown on one side.
lockers~Locker Room~1~rubber, soap and old sweat~shut locker|locker,lockers|One locker is still shut, with a child's sticker on it.|It gives way to one good pull.|find|Strength 10~work suits|suits,clothes|Orange suits hang on a rail.|Wear one, and the machines take you for staff.|calm|Charisma 10~bench|benches|The bench is bolted down, and hollow.|You fit inside, if you empty it first.|cover~taped pictures|pictures,photo,dog|Of the taped pictures, the one of the dog is the most worn.|Its name is on the back, and half the doors in this place answer to it.|open!~temporary locker|temporary,name strip|One locker has a strip that says TEMPORARY, eleven years old.|Leave your things in it: they are still there when you come back, and washed.|calm!~felt boots|boots,boot,pairs|One pair of boots has felt glued under the soles.|Nobody hears you in them, and nobody asks why they were made.|find
> Forty lockers stand in rows, and most of the doors hang open.
> Boots stand under the benches in pairs, waiting for their feet.
> Pictures are taped inside the doors: a dog, a beach, one smiling stranger nine times.
> A locker door swings, taps, swings, taps, and stops when you look at it.
> It smells of rubber, soap and sore feet.
> The name strips are gone from all the doors but one, and that one says TEMPORARY.
ventshaft~Vent Shaft~0~a slow fan, and warm air~fan|blades|It turns once in four heartbeats.|Jam it with a bar, or slip through on the count.|block|Agility 10~duct|pipe,vent|The duct divides in three.|One of them looks down on every room in turn.|warn~bottle tops|tops,collection|Bottle tops lie in the duct in rows, sorted by colour.|Take a blue one and leave something round: the collector shows itself, and it knows the pipes.|bait!~inspection card|card,tag|An inspection card hangs on a wire, signed every month in the same hand.|The last date is from this month, and the hand is very small.|tell!~loose grating|grating,grille|A grating in the floor of the duct is held by one clip.|Drop through it, and you arrive in the middle of whatever is below.|move|Agility 10
> A fan as tall as you turns slowly, and there is just time between the blades.
> You crawl through square metal pipe that booms at every move.
> Dust lies here like grey felt, with a road through it the width of two elbows.
> Voices come up through the metal, too flat for words, and then one laugh, quite clear.
> Something has collected bottle tops up here, and sorted them by colour.
> The air is warm, then cold, then warm, as if the building breathed on you.
canteen~Canteen~1~hot soup, or the memory of it~food machine|machine,food|It gives soup, whatever button you press.|It is hot, and it is food.|heal~steel tables|table,tables|The tables unlock and fold flat.|One of them on its side stops most things.|cover~grease trap|trap,grease|A drum of old grease stands by the sink.|Pour it down a ramp, and nobody walks up.|block~foil flower|flower,tray|The foil flower has nine petals, and somebody has pulled off the tenth.|Sit down there: the lamp over the table comes on, and so does the music.|noise!~ceiling hatch|hatch,crates|The ceiling hatch has a cushion on its edge, and a can full of old ends.|It is the cook's way out for a smoke, and it ends over the next room.|climb>~full box|box,slips|A box on the wall says TELL US, and it is full.|Forty slips say SALT, and one says: WHO IS THE MAN IN THE COLD ROOM?|tell!
> Long tables, fixed stools, and a menu that still changes its mind.
> Somebody ate here lately, and washed up after.
> One tray is set out with a fork, a spoon and a flower made of foil.
> The menu on the wall flickers from SOUP to SOUP, and seems pleased with the change.
> It smells of hot dust and tomato, and your stomach votes for staying.
> Crates are stacked along one wall, like a stair, up to a hatch in the ceiling.
pumps~Pump Hall~0~a beat that shakes the floor~valve wheel|valve,wheel|A red wheel is chained at half.|Open it, and the lower floor floods; shut it, and it drains.|water|Strength 15~sump|pit,water|The sump is black and warm.|It hides a body, dead or patient.|cover~painted faces|faces|Every pump has a painted face: two smile, three sleep, and one looks at the wall.|That one is no pump: its lid comes up, and it is dry inside.|cover!~red dial|dial,needle|The glass of the red dial is cracked, just where a knuckle would tap it.|Tap the glass: it drops back, and somewhere a valve lets go with a scream.|noise!~fat hose|hose|A fat hose lies rolled on the wall, already screwed to the pump.|Point it and open it, and nobody in the corridor is standing any more.|harm|Strength 10
> Six pumps stand in pits, and only two of them are beating.
> The floor shakes in time with something large underneath.
> Someone has painted a face on every pump, and only two of the six are smiling.
> A pipe sweats, a drop runs down it, and a tin cup is there to catch it.
> The noise goes into your chest, and your heart tries to keep up.
> The needle of the great dial stands beyond the red, and nobody has minded for years.
control~Control Booth~1~small lights, and a fan~microphone|mike,speaker|The microphone still lights up red.|Speak, and every room hears you.|noise|Charisma 10~old screens|screens,screen|Two screens work, and one shows the room you came from.|Watch, and you know who is moving.|warn~door board|board,switches|A row of keys opens and shuts the doors by number.|One of them still answers.|open|Insight 15~amber lamp|amber,button|Beside the amber lamp somebody has written: NOT AGAIN.|Press it: it was the lift, asking whether to come, and now it is coming.|open!~insulting labels|labels,tape|The insulting labels are in one neat hand, and they get ruder to the right.|The rudest sits on the button that shuts all the doors at once.|block!~log book|log,book|The log is kept by hand, in pencil, every hour, for years.|One visitor comes every ninth night, by a door that is not on the plan.|tell!
> A dark window looks down on the next hall, over a desk of small lights.
> Three chairs, one of them turned round to face the door.
> A mug on the desk says BEST DAD, and something has moved into it.
> One lamp on the desk goes from green to amber, and waits for an opinion.
> The desk is warm, the chair is warm, and there is nobody in it.
> Somebody taped over all the labels, and wrote new ones, and every one is an insult.
workbay~Work Bay~1~oil, and burnt coffee~lift arm|arm,crane|A yellow arm hangs over the bay on a rail.|It lifts a ton, and swings very fast.|harm|Insight 10~cutting torch|torch,cutter|The torch has gas for a few minutes.|It opens a door, slowly, with a great deal of light.|open|Insight 10~opened cleaner|cleaner,cleaning machine,lid|The opened cleaner has one screw missing, and the screw lies beside it on a cloth.|Put back the missing screw: it goes home, and shows you a flap in the wall.|open!~half-built hands|hands,hand|One and a half steel hands lie on a cloth with their wires out.|Touch two wires together: the whole one makes a fist, and does not let go.|block!~workshop radio|radio|A radio stands on the shelf, tuned to nothing.|Turn it up: the hiss covers talk, footsteps and most lies.|cover
> A machine lies in pieces on the floor, laid out in the order it came apart.
> Tools hang on a wall in white outlines, and none is missing.
> A small cleaning machine sits on the bench with its lid off, humming to itself.
> A bolt rolls out from under something, crosses the whole floor, and stops at your shoe.
> It smells of oil, hot dust and burnt coffee.
> Somebody was building a second pair of hands, and got as far as one and a half.
cage~Storage Cage~0~wire, humming a little~wire mesh|mesh,wire,cage|You can see through it, and shoot through it.|Shut the gate, and whatever is inside stays inside.|block~loading trolley|trolley,cart|A trolley with a motor stands on its charger.|It goes straight ahead until it meets something.|harm~office chairs|chairs|The office chairs are tied together by the legs, and all the brakes are off.|Open the gate at the top of a slope, and they all leave together.|harm!~better lock|new lock,cut lock|One cage has a better lock than the rest, and no dust.|Somebody lives there who pays nobody: a blanket, a lamp, and a tin with savings.|find!~wrong tags|tags,boxes|The tags and the boxes do not agree: SOAP weighs nothing, and PAPER ticks.|Set PAPER down where you found it, and remember where that was.|harm!
> Wire mesh divides the room into cages, each with a tag.
> Boxes stand on steel shelves behind wire, sorted by a machine that has gone.
> One cage holds forty office chairs, all of a kind, all facing the same way.
> Something moves behind the third row of wire, and it is your own shadow, cut in squares.
> The tags say what is in the boxes, and the boxes disagree.
> One of the locks was cut, neatly, and a newer and better one hung in its place.
coolant~Coolant Room~0~cold fog along the floor~cold pipe|pipe,pipes|The pipe is white with frost, and its joints are brittle.|Break one, and the room goes white and bites.|harm|Strength 10~fog|mist|It never rises above your knees.|Lie down in it, and you are gone.|cover~wrapped meat|meat,parcels|Somebody keeps meat here in paper parcels, each with a date.|It is good, it is labelled, and one label says: NOT FOR YOU EITHER.|bait!~frost heart|heart,frost,letters|In the frost heart the crossed-out letter has begun to show again.|Breathe on it: under the crossed letter is an older one, and a number.|tell!~hot valve|valve|One small valve in all this cold is hot.|Turn it: where hot meets cold, nobody sees anything for a minute.|smoke
> White fog lies on the floor to your knees, and pipes tick in the cold.
> You see your breath here, and frost on every handle.
> Someone drew a heart in the frost on the tank, with two letters, and crossed out one.
> The fog swings aside for something low that you cannot see, and closes again.
> The cold goes into your teeth first, and then into the fillings.
> Meat hangs at the back, wrapped in paper, where the cold costs nothing.
washroom~Washroom~1~lemons, and a dripping tap~taps|water,sink|One tap runs clear, after a minute of brown.|Drink, wash, fill what you carry.|heal~ceiling panel|panel,ceiling|The panel over the last stall is not straight.|Push it up: there is a crawl space, and a bag.|find|Agility 10~mirror|message|There are finger marks along the right edge of the mirror, and none on the left.|It is a door with the hinge on the left, and somebody saw you make that face.|open!~empty shoes|shoes,stall|The empty shoes are polished, and there is a folded sock in each.|Leave them there: whoever looks under the door goes away again, and waits.|cover!~hand dryer|dryer|The dryer on the wall starts when anything moves in front of it.|Hang a towel there to swing, and it roars for as long as you like.|noise!
> White tiles, a row of taps, and one mirror with a message on it.
> The lights come on one by one as you walk in, which is worse than the dark.
> A hand dryer starts by itself, roars at nobody, and stops.
> The message on the mirror says BE NICE, and somebody has hit it there.
> It smells of lemons, and under the lemons, of whatever they were brought in for.
> A pair of shoes stands in the last stall, side by side, and there is nobody in them.
staircore~Stair Core~0~steps, a long way down~stairwell|hole,drop|You can look straight down the stairwell.|A fall here is a long one; so is a dropped cabinet.|harm|Strength 15~fire hose|hose,reel|A flat hose is rolled on a red reel.|It reaches two floors down, and it holds you.|climb>|Agility 10~second seven|seven,landing number|Two landings are both painted with a seven.|The door on the second has no handle, and opens to anyone who can count.|open!|Insight 10~landing chair|chair,magazines|The chair on the landing has a cushion, and the cushion is warm.|Somebody waits here every evening for someone who is late: sit, and they talk to you.|tell!~hand rail|rail|The rail is one long bar, from the top to the bottom.|Knock on it twice: on some floor, somebody knocks back.|warn!
> Concrete stairs go round a square hole, and every landing has a painted number.
> Your steps come back to you from ten floors down.
> The number on this landing is seven, and the next one down is seven as well.
> Somebody left a chair on the landing, a stack of old magazines, and a view of a wall.
> A door shuts, far below, and the air of it arrives a little later.
> The hand rail is worn to bare metal as far as the fourth floor, and like new beyond.
serverrow~Server Rows~0~a thousand small fans~cabinets|servers,machines|They are hot at the back and cold at the front.|Pull one plug, and somebody far off comes to see why.|noise~raised floor|floor,tiles|The floor is made of tiles that lift out.|There is a crawl space beneath, full of cable.|open|Strength 10~blue light|blue,blue lamp|One small light among the thousands is blue.|Hold your hand over it: a voice asks, very low, who you would like to be.|calm!|Charisma 10~ribboned cabinet|ribbon|One cabinet has a ribbon round it, and no dust.|It runs one chess game, eleven years long: make a move, and something here likes you.|calm!~cable trays|trays,overhead|Wide trays full of cable run under the ceiling, from wall to wall.|Climb up and lie in one: it holds you, it is warm, and it goes next door.|climb>|Agility 10
> Black cabinets stand in lines, and small green lights blink at your knees.
> You walk down a street of machines that are still thinking.
> One green light in the whole room is blue.
> All the lights blink at once, and then go back to blinking in their own time.
> The heat stands in the rows like a second person, and breathes on your neck.
> Somebody tied a ribbon round one cabinet, and someone keeps the ribbon clean.
airlock~Airlock~1~a hiss, and a red light~cycle handle|handle,door|A handle works the inner door by hand.|Pull it in the wrong order, and everything loose leaves.|harm|Insight 10~emergency suit|suit,mask|One suit is left on the rack, with a cracked glove.|It gives an hour of air.|heal~painted boots|painted feet,floor|There are eight pairs of painted boots, and the last pair is by another hand.|Stand in the last pair: the place counts you as crew, and stops counting.|calm!~bench straps|straps,bench|The bench straps close with a red buckle, and somebody has oiled it.|Strap yourself in and pull the red handle: whatever is not strapped goes out.|harm!|Strength 10
> Two round doors, a bench, a light that is red.
> The outer door closes behind you, and the air changes.
> Boots are painted on the floor, all pointing in, and none pointing out.
> A voice says WELCOME BACK, and uses a name that is not yours.
> The bench has straps on it, and there are tooth marks in the straps.
> Your ears pop, and the red light turns a colder red.
cargobay~Cargo Bay~0~straps, creaking~cargo straps|straps,boxes|One strap takes the weight of the whole row.|Cut it from the side.|harm|Agility 10~bay door|door,ramp|The great door opens on the dark outside.|A hand wheel moves it, a foot at a time.|open|Strength 20~piano box|pianos,piano|The nearest box says PIANO, THIS WAY UP, and it is not.|Push it over the edge: there is no louder thing in the world, and no better lie.|noise!|Strength 15~box with a curtain|curtain,window|The curtain in the box moves a little, and behind it there is a light.|Knock: she moved in for a week, nine years ago, and she knows every row.|calm!
> Steel boxes stand four high, held by straps that creak.
> The bay is as large as a street, and nothing in it is where it was packed.
> One box has a window cut in it, with a curtain, and a house number beside it.
> Something falls, four rows away, and rolls, and is picked up.
> The list by the door says 900 PIANOS, and you begin to hope.
> The floor is marked in colours, and somebody died on the yellow, by the look of the chalk.
engineroom~Engine Room~1~a deep beat in your teeth~turning ring|ring,engine|The ring passes once in six heartbeats.|Things thrown in come out in smaller pieces.|harm|Agility 15~hand brake|brake,lever|A yellow lever stands under glass.|Pull it: everything stops, and all the lights go out.|light~grease poems|poems,writing,grease|The grease poems are signed with thumbs, and under the fourth there are two thumbs.|The fourth is no poem but the way to start it again, line by line, for whoever dares.|tell!~washing line|washing,line,sheet|There is one wet sheet on the washing line, among the socks.|Throw a wet sheet into the ring: it stops for ten breaths, and then it is angry.|cross!
> The engine fills the hall, and one ring of it still turns.
> You feel it in your teeth before you hear it.
> Washing hangs to dry in the warm wind of the ring: one sock for every turn.
> The ring slows, as if it had noticed you, and then goes on.
> The hull is thin here: you lay a hand on it, and it is as cold as outside.
> The engineers wrote poems on the casing, in grease, and signed them with their thumbs.
cablecrawl~Cable Crawl~0~warm cable, and dust~cable bundle|cables,cable|Some of the cables in the bundle are warm.|Feel which one moves, and you know which door has opened.|warn~access plate|plate,panel|A plate is held by one screw out of four.|It opens in the wall of the next room, behind a cabinet.|open~paper flags|flags,flag|Paper flags on the cables say which room each one feeds.|Follow the one marked MUM: somebody listens to one voice on it, every night.|tell!~nest|insulation,comics|A nest of pink insulation fills a side pocket, with three comics in it.|Curl up there: the walls carry every sound, and nobody looks inside a wall.|rest!
> A tight tunnel full of cable runs behind all the walls.
> You push along on your elbows, between bundles as thick as your arm.
> Little paper flags are tied to the cables, with names of rooms, and one that says MUM.
> A ball of dust is still rolling here, and it was not you who started it.
> It is warm, dark and tight, and you feel that you might be born at any moment.
> Someone has slept here: a nest of insulation, a lamp, three comics.
escapepods~Escape Pods~1~cold air, and a green light~last pod|pod,hatch|There is room for one, or two who like each other.|Climb in and pull the handle, and you are elsewhere.|move^~pod rack|rack,rails|The empty rails still slide.|Send a crate down them: it sounds like people leaving.|noise~toy rabbit|rabbit|The toy rabbit was strapped in properly, and there is paper behind its ear.|A note is pinned to its ear: who was left behind, and where he was told to wait.|tell!~seventh hatch|open hatch|The seventh hatch stands open on nothing, and breathes cold air.|Lead somebody past it, and step on the red plate.|harm!
> Eight round hatches in a row; seven are open on nothing.
> One pod is left, and its light is green.
> Over each hatch somebody wrote who went, and over the last one: NOT YET.
> Long scratches run along the floor to the hatches, from people in a hurry.
> A toy rabbit sits on the sill of the third hatch, strapped in.
> The green light goes amber for one breath, and then green, and you wish it had not.
shipbridge~Bridge~1~a desk that is still awake~captain's seat|seat,chair|The seat knows somebody is in it, and lights the desk.|Ask it for the last order given.|tell~window|glass,stars|A crack runs across one corner.|It holds, if nobody is a fool near it.|harm|Strength 20~framed orders|orders,frame|The glass over the framed orders is cracked, straight across the third.|Read it aloud: the ship takes it for a command, and begins to count.|noise!~one lamp|lamp,button|One lamp on the desk glows, and nothing else does.|Press it: a door opens that was never on the plan, and the ship says sorry.|open!
> Nine seats face a black window, and eight are empty.
> The highest room has a window full of stars, or of mud.
> All the lights on the desk are out, and then one comes on, because it has seen you.
> A birthday banner hangs over the main desk, with the number scratched out.
> Three orders hang in a frame: BE KIND, BE QUICK, BE ELSEWHERE.
> The seats turn to face you, all together, with a small polite sound.
intake~Intake~1~a voice that calls numbers~scan arch|arch,scanner|The arch lights up at metal, and it still works.|Go round it, or send your metal through on a trolley.|warn~property bins|bins,boxes|Grey bins hold belts, rings and a toy dog.|One bin was sealed yesterday.|find~next number|number,board,ticket|The board says that 41 is next, and a ticket with that number lies on the floor.|Hold it up: a door opens for 41, after nine years, with an apology.|open!~tired camera|camera|The camera turns after you, always a step behind.|Walk twice round the pillar: it looks the other way, and is too tired to turn back.|cover!
> Yellow lines on the floor tell you where to stand, and for how long.
> A counter, a camera, a chair with the paint worn off the arms.
> A board shows who is next, and it has shown the same number for nine years.
> The camera follows you with a small tired sound, a step behind.
> A rack of forms asks for your name, your crime, and how you heard about us.
> Two places are worn in the floor, where everybody stands when they are told to.
podcells~Cell Block~0~white light, and glass~glass fronts|glass,cells|The glass goes dark at a touch on the outside.|Step in, dark the glass, and wait.|cover~block switch|switch,panel|One switch opens every cell on the row.|Whoever is still in there will be grateful, or hungry.|open|Insight 15~sliding tray|tray,flap|The sliding tray is empty, and somebody has licked it.|The flap is wide enough for a loaf, or for a thin person who is not proud.|open!|Agility 15~word on the glass|hello,writing|The word on the glass is fading at the edges, so it cannot be old.|It fades while you read it: whoever wrote it is under the bed.|tell!
> Glass fronts, white light, three floors of them round a square.
> Each cell is a glass box with a bed that folds into the wall.
> Somebody breathed on the glass from inside, and wrote HELLO, the right way round for you.
> One cell was lived in hard: every hand's width of wall has a day scratched on it.
> The lights come on in the cell you look at, and go off in the last one.
> A tray slides out of the wall, waits for a hand, and slides back.
drones~Drone Rack~0~a hum on one note~sleeping drones|drones,rack,machines|They wake to a voice, or to a loud noise.|Wake one with the right word, and it follows you.|warn|Insight 15~charging rail|rail,power|The rail is live.|Touch it with something long, and all of them drop.|harm|Agility 10~drone with a sticker|sticker,cat|One drone has a cat sticker on it, and a name in ink.|Say the name: it wakes up pleased, and follows you like a dog that can fly.|calm!~empty hook|hook|There is one drop of fresh oil under the empty hook, still round.|Its drone is out on a round: you have until it is hungry.|warn
> Small machines hang asleep on the wall, folded like bats.
> A rack for thirty drones, with eleven on it and a red light on one.
> One of them has a sticker on it: a cat, smiling.
> The nearest opens one eye, looks you over, and decides that it is not paid enough.
> The whole wall hums on one note, like monks.
> One hook in the rack is empty, and still warm.
director~Director's Office~1~thick carpet, and the sound of a sea~picture wall|beach,window,screen|The beach stops for a moment every minute.|Behind it is the room's own private door.|open|Insight 10~desk drawer|desk,drawer|One drawer needs a thumb.|The thumb print is on the glass beside it.|find|Insight 10~backwards clock|clocks,clock|The clock that runs backwards has no city written under it.|It counts down to something, and there is not much left on it.|warn!~real plant|plant,pot|The plant is the only living thing that ever worked here.|Lift it out of its pot: the roots have grown round a small steel key.|open!
> A real wooden desk, a real plant, and a wall that shows a beach.
> The carpet is thick, and the window is a picture.
> The plant has been watered, and the watering can says PLEASE.
> Nine clocks show the time in nine cities, and one of them runs backwards.
> A long chair stands by the wall for people with bad news, and it is very worn.
> On the beach in the wall someone walks by, looks out at you, and goes on.
stormdrain~Storm Drain~1~daylight, and a long pipe~wall paint|paint,signs|The paint has arrows and marks that tell who owns which tunnel.|Read them, and you know where not to walk.|tell~trash rack|rack,bars|Steel bars stand across half the pipe.|Drop the other half, and nothing large gets past.|block|Strength 15~shopping cart|cart,nest|There are three blue eggs in the shopping cart, in the nest, and they are cold.|Lift out the nest, and set it on its wheels: it goes before you, and stops what comes.|cover!~rising water|water,foam|The water has a line of foam on it, and the line climbs.|When it reaches the yellow paint, you have ten minutes.|warn
> A concrete pipe as high as a house, with a ribbon of water in it.
> Paint covers the walls as far in as daylight goes.
> A shopping cart stands on its nose in the silt, with a bird's nest in the child seat.
> The ribbon of water widens by a hand while you tie your shoe.
> Somebody skates here: the curve of the wall is scuffed as high as a bus.
> Wind comes down the pipe in one long note, and the paint cans roll.
filterhall~Filter Hall~0~water falling through wire~filter drum|drum,drums|It takes in whatever floats, and does not give it back.|Keep your sleeves out, and other people's in.|harm|Agility 10~catwalk|walk,bridge|A steel walk crosses above the pools.|From up there you see both doors.|climb~shelf of finds|shelf,teeth,rings|On the shelf of finds each thing has a small tag, and a box stands ready.|Each has a price, there is a box for the money, and one ring is priced wrong.|find!~mesh basket|basket|A mesh basket as big as a bath hangs from a chain over the pools.|Get in and let it down: it goes under the wall, and comes up next door.|open!
> Tall drums turn in brown water, and something is caught in one.
> Water falls through mesh here, from one grey pool to the next.
> The thing in the drum comes round again, and this time you see that it is a chair.
> A shelf on the wall holds what the drums have caught: teeth, rings, toys, all sorted.
> Spray hangs in the lamp light, and makes a rainbow that smells.
> A clipboard hangs by the pools, and every box on it was ticked in advance.
chempit~Mixing Pit~0~something that makes your eyes water~blue drums|drum,drums|Two kinds of drum stand here, on two sides, for a reason.|Pour one into the other, and leave.|smoke|Insight 10~eye wash|wash,shower|An eye wash with a yellow handle hangs over a drain.|It washes off anything, and it is very cold.|heal~fourth sign|smile,sign|The fourth sign was painted with a finger, and somebody has touched up the smile since.|It marks the one drum that is safe to drink from, and somebody has.|heal!~soft rail|rail|The soft rail sags in one place, between the prints of two hands.|One push, and a length of it goes in, with whoever was holding it.|harm|Strength 5
> Blue drums stand round a pit, and the air makes you cough.
> Signs on every wall show a hand, a drop and a skull.
> A rat runs along the rim, without a hair on it, and seems the better for it.
> A bubble comes up in the pit, as big as a head, and takes its time to break.
> Somebody has put a fourth sign beside the three: a hand, a drop, a skull, and a smile.
> The rail round the pit is soft, and your glove stays on it.
deepbasin~Deep Basin~0~a large quiet over water~blinking light|light,buoy|A small float carries a red light.|Something hangs beneath it on a cable.|find|Agility 10~work boat|boat|A flat boat is chained to the steps.|Its motor is loud, and its oars are not.|cross~paper boats|threads,boats|Paper boats hang over the water, each with a name on it.|They turn on their threads whenever something large moves underneath.|warn!~ninth pillar|pillars,rungs,numbers|The pillars are numbered, and the ninth has rungs.|Climb it: there is a platform under the roof, with a chair, a lamp and a view.|climb!
> A hall of pillars stands in still water, and a light blinks far out.
> The city's rain ends here, in a dark lake under a concrete sky.
> Every pillar has a number, and a ring of dirt for each year that it rained.
> A drop falls from the roof, and the rings go out, and out, until something stops them.
> Someone hung paper boats from the roof on threads, hundreds, an arm above the water.
> The air is cool, clean, and much too large.
lobby~Quiet Lobby~1~soft music~front desk|desk,book|The desk lists one visitor today.|It is not your name, but it could be.|calm|Charisma 15~music panel|music,panel|The music has been the same slow song for years.|Turn it off, and somebody comes to turn it on.|noise~glass of water|glass,ice|There is a slice of something yellow in the glass of water, and a paper straw.|It is only water, and very good, and now the voice knows the shape of your hand.|heal!~white badges|badges,badge|A bowl on the desk holds clean white badges.|Write any name and pin it on: the doors believe it, and so will most people.|calm!|Charisma 10
> A desk with nobody, chairs with nobody, and music.
> The doors open for you, and a voice says that you are expected.
> A glass of water stands on the desk, and the ice in it has not melted.
> Magazines lie on the low table, all from one month, all open at the same page.
> A row of chairs faces a door without a handle, and there is gum under every seat.
> The floor has been polished for so long that you walk on the lamps.
dishroom~Dish Control~1~a pen that scratches on paper~dish wheel|wheel,controls|The dish turns if you hold two buttons.|Turn it on the yard, and every radio out there screams.|noise|Insight 10~line on paper|line,paper,roll|A pen has drawn the same line for years, until last week.|Mark where it changes: something answered.|tell~postcards|cards,postcard|There is one postcard for every month, and the newest is from this one.|One says the same on the back each year: STOP LISTENING TO IT.|tell!~chess board|chess,board|A chess board stands between two desks, and one piece has no dust.|Move, and turn your back for a while: the other player moves as well.|bait!
> Desks face a window, and beyond it a white dish fills a valley.
> One screen draws a line, up and down, all by itself.
> Postcards of other dishes are pinned round the window, sent by people who miss this one.
> The great dish turns its face a little, and birds go up off the rim.
> A pot of coffee has boiled down to something black, round and hard.
> Someone has moved a chess piece since the dust fell, and it was a good move.
listening~Listening Room~0~no sound, not even yours~headphones|phones|Something is still playing in the headphones.|Put them on, and you hear every microphone in the place.|warn|Awareness 10~foam walls|foam,walls|The foam is thick, and swallows every sound.|A fight in here wakes nobody.|calm~small headphones|child's headphones,second pair|Small headphones hang low on the wall, made for a child.|They play a story in a kind voice, about this place, and how to leave it.|tell!~print of a face|face,print|The print of the face is deep, and the mouth goes in further than it should.|Speak into it: the words come out in another room, in that other voice.|noise!
> Foam covers the walls, and one pair of headphones hangs on a hook.
> It is so quiet here that you hear your own blood.
> The foam has taken the print of a face, eyes shut, mouth open.
> A second pair of headphones hangs lower down, made for a child.
> You swallow, and it sounds like a door.
> Tapes stand on a shelf, marked MONDAY to SATURDAY, and SUNDAY is missing.
lasertable~Light Table~1~a thread of red light~light beam|beam,light,laser|It is thin, and it will cut paper.|Turn one mirror, and it cuts more than paper.|harm|Insight 15~mirrors|mirror|Small mirrors stand on screws.|One in your hand looks round a corner for you.|warn~floating table|table|The steel table stands on a cushion of air.|One finger moves it: send it to the door, and nobody pushes it back from outside.|block!~last page|page,sums|On the last page the word NO has gone right through the paper.|The sum above it shows a place where the light goes into the wall, and through.|open!
> A red thread of light goes from mirror to mirror round a steel table.
> The room is dark, and one line of light draws a star in it.
> A spider has built in the path of the light, and one thread of her web glows.
> You breathe out, and the red line shows, solid as a wire.
> The table floats on air, and a finger would set it swinging for a day.
> The last page on the wall says YES, forty times, and then NO.
bigdish~Dish Floor~2~wind, and one great slow creak~steel legs|legs,ladder|Rungs go up inside each leg.|Climb, and you see everything that moves for miles.|climb|Agility 15~focus|cage,horn|Everything the dish hears arrives at one small cage.|Whatever stands there when it talks is cooked.|harm|Insight 15~bare spot|spot,rings,middle|There is one bare spot in the grass, in the very middle.|Stand there and whisper: the dish sends it to everyone who listens, everywhere.|noise!~open lift|lift|A small open lift runs up the longest leg on a rail.|It takes you over the rim, and down the far side there is a road.|move^!
> You come out under the dish itself, in a forest of steel legs.
> Above you is a white bowl as wide as a village, and wind.
> Grass grows under the dish in rings, and in the middle it does not grow at all.
> The bowl turns overhead, very slowly, and its shadow takes the whole valley with it.
> A deer stands between the steel legs, and does not run, and does not blink.
> Rain runs down the great curve, and falls from the rim in a curtain.
scanroom~Scanning Room~1~a light that goes to and fro~glass bed|bed,scanner,machine|It copies whatever lies on it.|Lay a key card there, and you have two.|open|Insight 10~waiting tray|tray,files|Three things in the tray were never copied.|Somebody marked them NOT TO BE KEPT.|find~waving copies|copies,paper hands|In every copy the hand is a little nearer to the glass.|There is a ring on it, and a number in the ring: somebody left it for somebody.|tell!~rubber hand|hand,plaster|The rubber hand turns a page that is not there, again and again.|Put yours in it: it leads you, gently, to the shelf where the book ought to be.|find!
> A machine turns pages with a soft rubber hand, and there is no book.
> Bright light, a glass bed, and a tray for things not yet copied.
> The rubber hand has worn through at the thumb, and someone put a plaster on it.
> Copies lie all over the floor, all of the same thing: a left hand, waving.
> The light goes across the glass, and back, and across, like an eye that reads asleep.
> A sign says ONE AT A TIME, and has the dent of a forehead in it.
taperobot~Tape Robot~0~something that runs on a rail~robot arm|arm,robot|It hates an empty place on a shelf.|Take a tape, and it comes after the tape, not after you.|harm|Agility 10~tapes|tape,shelves|Each has a name and a birthday.|One has yours, or one very like it.|tell|Insight 15~worn tape|reader|Somebody has scratched two words into the worn tape's case: ONCE MORE.|Play it once more: a child counts to twenty, very loudly, and says: ready or not.|noise!~arm rail|rail|The rail runs the whole length of the hall, and out through a hole at the end.|Hold on to the arm as it goes by: it thinks that you are overdue.|move!|Agility 15
> An arm runs up and down a rail, fetching tapes that nobody asked for.
> Shelves of black tapes, and a machine that still puts them in order.
> The arm stops over you, measures your head, and looks for a place on the shelf.
> One tape lies on the reader, played so often that its label wore off.
> Everything is filed by birthday, and one day in the year wears a party hat.
> The rail sings when the arm goes by, and the dust jumps out of its way.
shredder~Shredding Room~0~dry paper, whispering~moving belt|belt,shredder|A green button starts the belt.|It does not stop for sleeves.|harm|Strength 10~paper drift|paper,drift|It is deep, dry and soft.|Hide in it, sleep in it, or burn it.|cover~blue corner|corner,blue paper|The blue corner is shiny, and thicker than paper.|Pull it out: it was too thick to cut, because two photographs were hidden in it.|find!~sorted strips|strips,table|Somebody has been putting a page together under a lamp, strip by strip.|It lacks nine strips, and you can already read the word SORRY, and a sum.|tell!
> Paper lies in drifts to your knees, cut thin as grass.
> A machine with a wide mouth sits at the end of a moving belt.
> The drift moves, and a family of mice looks out, all with important faces.
> One strip clings to your sleeve, and it says: AND UNDER NO CIRCUMSTANCES.
> The mouth of the machine is open, and a corner of blue is still between its teeth.
> It is soft, warm and white in here, like a nursery for bad news.
coretank~Core~1~blue light, and bubbles~blue tank|tank,glass,machine|Bubbles go up past something that thinks.|Speak to it: it has not been asked anything for years.|tell|Charisma 15~drain cock|tap,cock|A tap at the foot of the tank says NEVER.|Open it, and every door in the place lets go.|open|Strength 10~bright fish|fish|The bright fish all face the same way, and now they all face you.|They all turn to one side whenever it lies.|tell!~knee marks|knees|Two knee marks are worn in the floor before the glass.|Kneel: from there the glass shows you the wall behind you, and the door in it.|open!
> A glass tank stands in the last room, and the machine in it is under water.
> Everything in the building is wired to one tall tank of blue light.
> The bubbles stop when you enter, and then go on, faster.
> Fish live in the tank among the boards, small, bright, and entirely unworried.
> A chair stands before the glass, and there are knee marks before the chair.
> The light moves over your hands as if it were reading them.`;
  X.rooms += `
loaddock~Loading Dock~2~open air, and rain on steel~dead truck|truck|The truck has a full tank and no wheels.|Its horn still works, and so does its fuel.|noise~shutter|door|The shutter hangs on one good cable.|Cut it, and this way is closed for good.|block|Strength 15~drinks machine|machine,drinks|A drinks machine stands there lit, with no plug.|Kick it where everybody kicks it: you get a drink, and a look at who lives behind it.|heal!~two lanes|pigeons,lanes|Where the two lanes cross, all the pigeons step round one square of the floor.|So should you: that plate weighs whatever stands on it, and reports it.|warn!
> A steel shutter stands half up, over a ramp black with tyres.
> Trucks backed in here once; one of them never left.
> A drinks machine stands out in the open, plugged into nothing, and lit.
> Pigeons walk up and down the ramp in two lanes, and keep to the right.
> Rain blows in under the shutter, and the yellow lines run a little.
> WELCOME TO WORK is painted over the door, and somebody has added a question mark.
rollers~Rolling Line~0~cold steel, and a draught~rollers|roller,line|A red button wakes the rollers, one after the other.|Nothing that goes in comes out the same shape.|harm|Insight 10~control pulpit|pulpit,cabin|A glass cabin hangs above the line.|From there you see and stop everything.|warn~thin glove|glove,long glove|The thin glove has a name in it, stretched to the length of your arm.|Lie down and pull it over you: at a glance, there is only a glove.|cover!~steel sheet|sheet,bright sheet|One finished steel sheet hangs at the end, bright as water.|Shake it: it makes thunder, and everybody comes in out of the rain.|noise!
> Steel comes in thick at one end and goes out thin at the other.
> Two rows of steel rollers wait with a finger's width between them.
> A glove lies at the end of the line, long as a man, thin as a leaf.
> The line jerks forward by one step, and waits for a signature.
> The steel is so bright here that a long thin you walks beside you.
> White numbers run along the floor, and after 40 somebody has written GOODBYE.
printhall~Printing Hall~1~hot plastic, and sugar~printers|printer,machines|One printer is still working on something with fingers.|Give it a shape, and in an hour you have it in plastic.|find|Insight 15~grey wheels|wheels,parts|They roll like marbles.|Kick a hundred down the ramp.|harm|Agility 10~model of the hall|model,small hall|The model of the hall is still warm, and it is not finished.|It has just added two more figures, behind the third machine.|warn!~warm pieces|pieces|The newest pieces lie in a tray, still warm.|They fit each other and nothing else: it is a mask, and the face is somebody's.|calm!|Charisma 10
> Machines the size of houses print small parts, and nobody collects them.
> The floor is covered in little grey wheels, thousands of them.
> One machine has made a small model of this hall, with a figure at the door.
> A wheel drops, rolls, finds its brothers, and lies down.
> It smells of hot plastic and sugar, and your tongue goes dull.
> The newest pieces are warm, and fit together in your hand before you have thought about it.
meltcore~Arc Furnace~1~heat, and a smell of toast~black rods|rods,furnace|When the rods come down, there is lightning.|One switch brings them down for a second.|harm|Insight 10~cooling jacket|water,pipes|Cold water runs round the bowl in a pipe.|Break it, and the hall is all steam.|smoke|Strength 10~long fork|fork,toast|There is still a crumb on the long fork, burnt black.|It keeps anything at nine feet from you, and it smells of breakfast.|cover!~red crack|crust,crack|The red crack opens and shuts, about as often as you breathe.|What goes in there is gone: papers, a body, the only other key.|harm
> Three black rods hang over a bowl as big as a room.
> The last hall is hot, still, after all this time.
> Moths go round over the bowl in the heat, hundreds of them, in one slow ring.
> The crust in the bowl cracks like a loaf, and shows a line of red.
> Someone has toasted bread here: the fork is as long as a lance.
> The light is orange and comes from below, and gives everyone a bad face.
greeter~Greeting Hall~1~marble, and a very soft voice~smiling face|face,screen|It answers questions about opening hours.|Ask it something else, and it calls for help.|noise|Charisma 15~flowers|plants,camera|The flowers are plastic, and one of them turns.|Hang a coat on it, and the room is blind.|cover|Agility 10~wrapped sweets|sweets,dish|The wrapped sweets are eleven years old, and the dish was filled up this morning.|Take one: it is awful, and the wrapper opens every door meant for customers.|open!~velvet rope|rope,queue|A velvet rope marks out a long queue for nobody.|Follow it to the end and never step over: the face calls your number, and serves you.|calm!
> A smiling face as tall as a door says that all accounts are safe.
> Marble, brass, soft chairs, and a camera behind every flower.
> A velvet rope leads from the door to a desk, to another desk, and back to the door.
> The face blinks one eye a little after the other, and hopes that nobody noticed.
> A dish of wrapped sweets stands on the desk, and a year is printed on each.
> The floor is warm, the air is scented, and the doors behind you are in no hurry.
laserhall~Beam Hall~0~a very low hum~red lines|beams,lines|They go out for a moment, all at once, now and then.|Count, and walk; or make them see somebody else.|warn|Agility 15~wall holes|holes,wall|Each hole is as wide as a finger.|Chewing gum has stopped three of them already.|block~cut broom|broom,pieces|The pieces of the cut broom are all of one length, and the cuts are smooth.|Lay them end to end: they show you the height of every beam.|tell!~low hum|hum|The hum drops for a moment, as if something turned over in bed.|It is saving power: for nine breaths, every second beam is only a light.|cross!|Awareness 15
> A long white corridor with small holes in both walls, at every height.
> You throw a pinch of dust, and red lines appear in it.
> A broom lies in the corner, cut in eleven equal pieces.
> A fly crosses the hall, and gets two thirds of the way.
> The floor is white and perfect, except for one shoe print, toe down, half way along.
> Something hums here, very low, and your skin draws itself in.
vaultdoor~Round Door~0~a long soft whistle~steel plug|door,plug|It moves on oil, if nothing has cooled.|Push for a minute, and it closes on its own.|block|Strength 20~time lock|clock,lock|A clock on the inside counts to a day next year.|Move the hand, and it believes you.|open|Insight 20~coat button|button,wheels|The coat button in the lock is brown, with four holes, and turns with the rest.|Take it out: the whole lock sighs, and lets go of everything it was holding.|open!|Insight 15~whistling gap|gap,crack|A scrap of paper has been sucked against the whistling gap, and flutters there.|So there is another hole on the far side, and it is a large one.|tell!
> The door is a steel plug as wide as a truck, and it stands open a hand.
> Whoever opened this did not have the strength to open it further.
> A crowbar lies bent in the gap, and beside it a second one, bent the other way.
> Air goes in at the crack with a long soft whistle, and does not come out.
> The inside of the door is all wheels, gold and slow, and one is a coat button.
> Somebody left sandwiches here, wrapped, for the one who was to come out.
coldvault~Cold Vault~0~a cold that somebody pays for~glass tubes|tubes,samples|Each tube has a colour and a warning.|Somebody would pay a great deal, and somebody else would weep.|find~freezer|ice,cold|The freezer has an hour of power left.|Turn it off, and nobody will ever want this room again.|harm~borrowed slip|slip,gap|The slip that says BORROWED is signed, and BACK SOON is underlined.|It is signed, and you have seen that name on a door here.|tell!~white coats|coats,hoods|The pockets of the white coats are full of mints, and one hood is still up.|In one of them you are warm, white and nobody, which is what the cameras expect.|cover!
> The room is not full of money. It is full of small glass tubes, in ice.
> What they locked up here is alive, or could be.
> The tubes stand in racks by colour, and the racks go back further than the room should.
> A row of thick white coats hangs by the door, with the names of doctors.
> Your breath falls as snow in here, and settles on the labels.
> One rack has a gap, and in the gap a slip: BORROWED, BACK SOON.
escalator~Dead Escalator~1~daylight, and warm wind~hand rail|rail,rubber|The rubber hangs in a long loop.|It makes a sling, a line or a trip wire.|block~start key|key,box|A small box at the top has a keyhole.|Any flat blade turns it, and the stair wakes with a scream.|noise|Insight 10~player's hat|hat,money|The player's hat is nailed to the floor, with one long nail.|Drop something in: from far below, somebody plays you four bars of a tune.|tell!~old posters|posters,smiles|The widest smile on the old posters is coming loose at one edge.|One of them has hinges: behind the widest smile is a staff door.|open!
> Steel steps go down out of the daylight, and the hand rail is torn.
> The moving stair stopped years ago, with a shoe on it.
> Posters go down the wall with you, each a little older, and the smiles a little wider.
> Warm wind comes up the stair, stops, and is sucked back down.
> A player's hat lies on the landing, with money in it from three governments.
> Rain has come in as far as the tenth step, and rust as far as the thirtieth.
platform~Platform~0~rails, whispering~yellow line|line,edge|Past the yellow line, the drop to the rails is four feet.|Stand behind the line, and let them run.|harm|Agility 10~arrivals board|board,sign|It counts down, stops at one minute, and starts again.|When it stops, something does come through.|warn~suitcase|case|The suitcase has stickers from nine cities, and it is not locked.|It holds a smaller one, and that a smaller; the ninth is tiny, and very heavy.|find!~wrong pillar|pillar,other name|The wrong pillar sounds hollow, and there is a scrape on the floor beside it.|It is a door, painted for the few who were meant to know where they were.|open!
> The platform is empty, and the board says the next train is due.
> White tiles, a yellow line, and a wind that comes before nothing.
> A suitcase stands by itself in the exact middle of the platform.
> The rails begin to whisper, and go on whispering, and no train comes.
> The name of the station is on every pillar, and on one it is another name.
> Benches, a weighing machine, a mirror: everything you need in order to leave.
tickethall~Ticket Hall~1~glass gates, opening and shutting~ticket gates|gates,gate|The wings shut on whoever has no ticket.|Pick up a good one, and they shut on somebody else.|block~map wall|map,plan|The map shows a line that is not on any other map.|It ends under your feet.|tell~low bench|bench,small bench|A low bench says LOST CHILDREN WAIT HERE, and it is well worn.|Sit on it, and after a while a voice asks what you look like.|bait!~booth|blind,slat|One slat of the blind in the booth is bent, at the height of an eye.|Slide a ticket under it, any ticket: a hand stamps it, and the staff door clicks.|open!
> A row of gates with glass wings, and a booth with the blind down.
> Old tickets cover the floor like leaves.
> The blind in the booth goes up by one slat, and down again.
> One gate opens and shuts, opens and shuts, for people who are in no hurry now.
> The clock over the gates has four faces, and no two of them agree.
> Someone swept the tickets into a heap, and a cat has improved it into a bed.
stalled~Stalled Train~0~old coats, and brake dust~seats|seat,coats|The seats lift, and there is a space beneath.|Lie there, and only boots go by.|cover~driver's cab|cab,lever|The lever still has power behind it.|Push it, and the train goes forward, very slowly, until it does not.|move|Insight 10~crossword|newspaper,paper|One word is missing from the crossword, and the pencil lies ready.|Nine across is the name of this stop, and somebody has written: NOT AGAIN.|tell!~jammed door|door,shoe|One door cannot close, because of a shoe.|Take the shoe away at the right moment, and the train is two rooms.|block!
> The train stopped here with its doors open, and coats still on the seats.
> You walk through the carriages, and each is a little darker than the last.
> A newspaper lies open on a seat, at the crossword, under a finger of dust.
> The doors try to close, catch on a shoe, and open again, politely.
> The straps swing together, all the way down the train, and nobody holds them.
> Somebody drew a beard on every face in the posters, and one of them suits her.
tunnel~Tunnel Mouth~0~air pushed by something large~third rail|rail|One rail is brighter than the others.|It is live, and it does not forgive.|harm|Agility 10~refuge|niche,hole|A niche in the wall is painted white.|Stand in it, and a train goes past your nose.|cover~meeting arrows|arrows,signs|White arrows point from both sides to one place on the wall.|There is no door there, only bricks laid in a hurry, crooked and loose.|open|Strength 10~hand cart|trolley,cart|A flat cart stands on the rails, with a pump handle for two.|One can work it, if he is frightened enough.|move!|Strength 10
> The rails go into the dark, and the walls are black with old smoke.
> You feel air on your face; far off, something large is moving.
> Every fifty steps a lamp still burns, and every other one has been taken home.
> Small eyes look at you from between the rails, and go out two by two.
> Somebody walked here with wet feet, down the middle, without hurrying.
> White arrows on the wall show the nearest way out, and they meet each other head on.
lostproperty~Lost Property~0~nine hundred gloves, and mothballs~labelled shelves|shelves,bags|The dates go up to the last day, and then one more.|Somebody handed something in after the end.|find|Insight 10~desk buzzer|buzzer,button|A button on the counter says PRESS FOR HELP.|It rings somewhere deep, and somebody gets up.|noise~parrot|bird,cage|A parrot walks along the top shelf, and says NEXT.|Ask it for a thing: it knows where everything is, and what people said when they lost it.|tell!~umbrellas|umbrella,saucers|One of the umbrellas is heavier than the others, and its handle has a seam.|One has a blade in the handle, and a card: TO MY HUSBAND, WITH ALL MY HEART.|find!
> Umbrellas, bags, one leg, nine hundred gloves.
> Shelves of things that people left behind, each with a date.
> A cage hangs over the desk, open, and something on the top shelf says: NEXT.
> Forty umbrellas drip into forty saucers, and it has not rained down here for years.
> The false teeth have a drawer to themselves, and the drawer is not quite shut.
> A lost child was entered in the book here once, fetched, and ticked.
signals~Signal Room~1~one small red lamp~signal levers|levers,lever,points|They move the rails, far away.|Pull the polished ones, and the next train goes elsewhere.|open|Insight 15~plan of lines|plan,lamp|The red lamp is a train, and it is not moving.|Watch it: when it does, you have ten minutes.|warn~pencil line|pencil,added line|The pencil line on the plan has a number at its end, and a small cross.|Pull the lever with the same number: a piece of floor moves aside, with rails under it.|open!~red flag|flag,flags|A red flag stands in a tin by the chair.|Wave it at anything that runs on rails, and it stops, out of respect.|block!
> A wall of levers stands under a plan of the lines, with one small red lamp.
> Every lever has a number, and somebody has polished three of them.
> A wicker chair, a cushion, a cat's dish: someone did a whole life of nights here.
> The red lamp goes out, and you have time for three thoughts before it comes back.
> Somebody added a line to the plan in pencil, and it goes straight down.
> The levers are cold, except for one, which was let go a moment ago.
depot~Night Depot~0~a kettle that is about to start~sleeping trains|trains,train|The last train is lived in.|Knock first, and you are a guest.|calm|Charisma 10~wash gantry|gantry,brushes|Tall wet brushes hang over one track.|Turn them on, and nobody sees or hears a thing.|cover|Insight 10~track garden|garden,cabbages,sunflower|The track garden was watered today, and the can stands beside it, half full.|Water it, and go on: when you pass again, somebody has packed you a bag.|calm!~warm train|ticking train|One train is warm, and ticks as it cools.|Its lamp works, its horn works, and the points are set for out.|move^!
> Trains sleep here in rows, nose to the wall, and one has curtains.
> The hall is long and black, and somebody has a kettle on.
> The trains tick as if they had just come in, although none has moved for years.
> Cabbages, beans and one sunflower grow between the last two tracks, under lamps.
> A face is painted on the nose of every train, and all of them are asleep.
> A line of light shows under one carriage door, goes out, and comes on again.
decon~Wash Lock~1~a voice, counting~nozzles|spray,nozzle|They spray when both doors are shut.|Shut somebody in, and they cannot see for a while.|harm|Insight 10~hooks|coats,masks|Masks hang on hooks, with names.|Take one: some of the air further in is bad.|heal~counting voice|voice,count|The voice counts: ten, nine, eight, eight, eight.|Say the next number for it: it thanks you, and opens both doors at once.|open!|Charisma 10~licked tile|tile|One tile is licked clean, low down.|Press it: a drawer comes out with a biscuit in it, for good behaviour.|heal!
> Nozzles stand out of the walls, and a sign says to close your eyes.
> A white room with a drain, and a voice that counts down from ten.
> Somebody crossed out CLOSE YOUR EYES, and wrote: IT MAKES NO DIFFERENCE.
> The voice gets to three, stops, and starts again from eleven.
> One of the white tiles has been licked clean, at the height of a knee.
> You smell of pine now, and it was not your idea.
specimens~Specimen Hall~1~green light, and bubbles~broken jar|jar,glass|The glass fell outward.|The wet trail from it leads on, not back.|tell~jar lights|lights,switch|All the light comes from under the jars.|Turn it off, and nobody walks in here willingly.|cover~open eyes|eyes,open-eyed jar|In one jar the eyes are open, and they follow your light.|Tap once: it taps back, one tap for each person in the building.|warn!~number 23|hat,knitted hat|Number 23 wears a knitted hat, inside the jar.|The wool runs out under the lid and along the floor, to the one who knitted it.|tell!
> Tall jars stand in rows, lit from below, and one of them is broken.
> Things float here with their eyes closed, each with a number.
> The numbers run from 1 to 60, and 23 has been given a knitted hat.
> In one of the jars, the eyes are open.
> Bubbles go up past something with too many elbows, and it seems to sigh.
> The jars hum, each a little higher than the last, like glasses on a laid table.
cleanroom~Clean Room~2~air that smells of nothing~air curtain|curtain,air|A wall of blown air hangs in the door.|Smoke, gas and small flying things do not pass it.|calm~glove box|gloves,box|Black gloves reach into a glass box.|Something in there can be picked up, but not taken out.|find|Agility 15~red hair|hair,glass dome,label|The label under the red hair is written in a hand that shook.|The label says SHE WAS HERE, and the date on it is from last week.|tell!~sticky mat|mat,footprints|A sticky mat lies at the door, with nine sets of prints on it.|Lay it across the way: anyone who runs leaves his shoes there.|block!
> Everything is white here, and you are not.
> The light has no shadows, and your boots leave the first marks in years.
> A sticky mat at the door keeps your footprints, as it kept nine others.
> One long red hair lies on the white bench, under a glass dome, with a label.
> The air comes straight down, and rests on the top of your head like a hand.
> A hole in the wall, as big as a fist, has been cleaned very carefully.
watchroom~Watching Room~0~a room where people held their breath~dark window|window,glass|Nobody on the other side can see you through it.|Watch for a minute, and you know their habits.|warn~notes|files,papers|The notes are all in one word, over and over.|It is the word that opens the last door.|tell~words on the window|writing,words|The words on the window were written with a finger, in capitals, and in a hurry.|WE KNOW WHICH OF YOU IS KIND, they say, and an arrow points at the corner seat.|tell!~corner seat|chewed chair,seat|The corner seat has a view of every door, and something stiff down its side.|A door card is pushed down its side, and a letter that asks forgiveness.|open!
> A long dark window looks into a bright room, and the chairs are in rows.
> People sat here in rows to watch something, and took notes.
> A bag of sweets lies open on the front seat, and half of them are gone.
> Something is written on the window, from the other side, for this side to read.
> Every chair has a number, a pencil, and a small paper flag: one side red, one side green.
> Somebody always sat in the corner: the arms of that one chair are chewed.
testroom~Test Room~2~a voice that says very good~wall screen|screen,wall|A picture on the wall asks you to choose a shape.|Choose the one that is not there, and it gives you food.|heal|Insight 15~padded wall|wall,padding|The padding is torn in one corner, from outside.|Behind it is a gap, and warm air.|open|Strength 10~red button|button,card|The red button is worn pale in the middle, by a great many fingers.|Press it: the way behind you shuts, a way before you opens, and somebody makes a note.|open!~chair on the ceiling|ceiling chair,chair|A chair is screwed to the ceiling, with a belt.|Climb up and sit: for whoever comes in next, the floor tips like a lid.|harm!|Agility 15
> A bright room with one door on your side and none on the other.
> The walls are padded up to the height of a tall man's reach, and torn above it.
> A table, a red button, and a card that says DO NOT, and nothing more.
> The light comes from everywhere, and your shadow has gone.
> There are three chairs: one large, one small, and one screwed to the ceiling.
> A voice says VERY GOOD, and you have done nothing yet.
sleepers2~Sleeper Rows~0~cold glass, and no voices~glass lids|lids,sleepers,pods|One lid is open, and the bed is still cold.|You could lie down in it, and nobody would count you.|cover~status lights|lights,lamps|The lights are green, green, green, and one that is amber.|Turn the amber one's dial, and somebody wakes.|find|Insight 15~smiling sleeper|smile|One sleeper smiles, and there is no frost on his lid.|He is awake, and has been for a month: he is hiding here, and he pays.|tell!~lid handles|handles,row|The lids all have handles, and all open towards the aisle.|Throw open a whole row, and nobody runs through here for a while.|block
> Glass lids in rows, a face under each, and frost on the inside.
> A thousand people lie here, waiting for a better year.
> One of them is smiling, and the one beside him has turned her face away.
> A drop slides down inside a lid, over a cheek, like something felt.
> The rows are so long that they meet, far off, in one small grey point.
> Flowers of frost have grown on the glass, and no two faces have the same.
thawroom~Waking Room~1~toast, and warm air~warm bed|bed,beds|The bed heats itself.|An hour here is worth a night elsewhere.|rest~welcome voice|voice,speaker|It asks your name, and tells you the year.|Give it a sleeper's name, and it opens their file.|tell|Charisma 10~wet robe|robe,sixth robe|The wet robe is as cold as a fish, and its belt is gone.|The wet goes to the wall and stops: someone woke, and did not use the door.|open!~smell of toast|grille,toast|The smell of toast stops for a moment, clicks, and comes again.|Behind it is a dial with other smells: turn it to SMOKE, and watch them run.|bait!
> Six warm beds, six robes, six cups set out.
> The room is kept at the heat of a hand, for guests who never came.
> Five of the robes are folded, and the sixth lies on the floor, wet.
> The lamps come up slowly, like a morning that somebody paid for.
> Slippers stand here in every size, with a card: TAKE YOUR TIME.
> It smells of toast in here, by design, from a small grille above the door.
pharmacy~Drug Store~0~medicine, and bitter dust~red cabinet|cabinet,box|Somebody has tried to open the red cabinet with a chair.|What is in it keeps the dead polite and the living awake.|find|Strength 15~cool drawer|drawer,medicine|One drawer is still cold.|It holds two clean shots that close wounds.|heal|Insight 10~joking labels|labels,jokes|Somebody added jokes to the labels, in a second hand.|The drawer marked FOR HEROES holds a powder that stops all pain, and all good sense.|heal!~spilled pills|pills,powder|Pills lie all over one stretch of floor, white and blue.|Crushed and thrown, they put an arm or a face to sleep.|harm|Agility 10
> Small drawers cover the wall, thousands of them, and a third are open.
> White boxes, blue boxes, and one red cabinet with a dent in it.
> A ladder on wheels stands half way along the wall, and swings a little.
> The labels are in two hands: one neat, and one that adds jokes.
> Something crunches under your shoe, and your foot goes numb.
> The till is open and full, and the painkillers are gone.
memoryroom~Family Room~1~soft chairs, and tissues~pictures|picture,faces|One face is in three pictures, never a day older.|You may meet that face further in.|tell~talk line|phone,line|A phone on the wall has one button.|It speaks inside one of the glass beds.|noise~clay hands|hands,clay|The clay hands go in rows, by year, and the last of them is no child's.|One child came every year: the last hand is large, and it is loose in the wall.|open!~fridge cakes|cakes,fridge,cake|Nine birthday cakes stand in a small fridge, one for each year.|The newest is good, and something hard was baked into the one before.|find!
> Soft chairs, tissues, and pictures of the sleepers when they were young.
> Families came here to talk to people who could not answer.
> One wall is all hands: children's, pressed in clay, with a year under each.
> A box puts out a fresh tissue as you pass, just in case.
> The clock was stopped at a quarter past visiting time.
> Somebody left a birthday cake in the small fridge, nine years running.
firstpod~First Bed~1~a small tune, running down~first lid|lid,bed,glass|The hand print on the glass is on the inside.|There is a catch, and it is on the inside too.|calm|Charisma 15~master dial|dial,switch|One dial turns all the cold in the building.|A quarter turn, and a thousand people begin to wake.|harm|Insight 15~taped drawings|drawings|There are eighty drawings round the lid, and every one shows the same two people.|The last one shows how to wake him: turn this, hold that, say her name first.|tell!~music box|box,tune|A music box stands on the step, nearly run down.|Wind it: whoever was waking goes back to sleep, and so might you.|rest!
> One bed stands by itself on a step, older than all the others.
> The last room holds a single glass lid, and it is warm.
> Drawings are taped round the lid, by a child, and then by the same hand, older and older.
> Fresh flowers stand in a glass by the bed, and there is no dust on this floor.
> A music box is playing, and slows down, and something behind the lid breathes out.
> There is a chair beside the bed, and its owner is still in it, with a blanket.
shutters~Broken Shutter~1~popcorn, and daylight~cut edge|edge,shutter|The edges are sharp and folded back.|Bend them down again, and somebody loses skin.|harm~sale sign|sign|The sign is plastic, light, and as big as a door.|Carry it, and you look like staff or a madman.|cover~visitors' rules|rules,list|The visitors' rules were scratched with a nail, and somebody has added remarks in red.|The seventh is about the lights on the second floor, and it is underlined twice.|warn!~waving dolls|dolls,window|One of the waving dolls waves with the other hand.|Turn them to face inward: whoever comes after you is waved at from every side.|bait!
> A shutter has been cut at the bottom, and you roll under it.
> SALE, says the sign, and below it is a hole.
> A row of dolls in the window waves, all together, whenever the lamp flickers.
> Someone wrote ten rules for visitors beside the hole, and the last is: WIPE YOUR FEET.
> The mat inside says HAVE A NICE DAY, and has been turned to face the other way.
> Warm stale air comes out, with popcorn in it, after all this time.
foodcourt~Food Court~1~old sauce, and a low song~dry fountain|fountain,basin|Small change of twenty kinds lies in the basin.|Turn the tap behind it, and the noise covers anything.|noise~gas ring|stove,gas|One ring still has gas.|It cooks a meal, or fills a room.|smoke|Insight 10~stack of trays|trays,tray|The lowest tray in the stack still has somebody's lunch on it, quite flat.|A tray is a shield, a sledge, or a great deal of noise.|cover~paper crowns|crowns,crown|Paper crowns lie on the tables, left from a party.|Put one on: the voice in the roof sings, and calls everybody to your table.|bait!
> Forty little tables stand round a dry fountain.
> Eight kitchens face each other, and only one has been used.
> A paper crown lies on every table, and a birthday is still being announced, very low.
> The eight signs light up in turn: noodles, burgers, fish, closed.
> A trail of sauce goes from one counter to the next, and it is fresh.
> Trays are stacked up to the ceiling, and the stack sways when you walk.
toyshop~Toy Shop~0~a small train, going round~walking toy|toy,robot|It walks until it meets a wall, then turns.|Tie a light to it, and send it where you are not.|noise~soft bears|bears,toys|The bears are piled to the roof.|Get in among them, and keep your eyes open and still.|cover~toy train|train|The toy train has one open truck, and there is a single sweet in it.|Put a note on it, or a lit match: it stops for nobody, and visits every room.|noise!~sneezing box|box,boy|The sneezing box has small holes in the lid, and a spoon beside it.|A boy has lived in it for a month, and he knows who else is here.|tell!
> Bears sit in rows and look at you with nine hundred eyes.
> Something small walks round and round on the floor, and bumps into your foot.
> A toy train goes by, out through a hole in the wall, and comes back empty.
> One shelf is bare, and a card on it says: THESE WERE NOT TOYS.
> A box on the lowest shelf sneezes.
> It smells of new rubber, and of being seven years old.
arcade~Games Hall~1~machines that sing to themselves~dance floor|floor,lights|A square of floor lights up when it is stepped on.|It shows you where each foot is, even in the dark.|warn~claw machine|claw,machine|In the claw machine, among the toys, is something real.|The claw is weak, and you must be patient.|find|Agility 15~racing seat|seat,driving game|A racing game has a real seat, on springs.|Win, and the seat tips back through the wall: it was the owner's way home.|open!|Agility 15~best scores|scores,letters|One player holds all the best scores: three letters, and dates.|Beat one, and he comes out of the dark to see who did it.|bait!|Agility 15
> Machines sing to themselves in the dark, and one says INSERT.
> Every screen shows a small person dying, again and again.
> Every best score is by the same three letters, and the newest is from yesterday.
> All the music stops for one second, as if for breath, and starts again together.
> The carpet is purple, with planets on it, and sticky as far as the third.
> One game has been played so long that the paint is gone from the buttons and the floor.
cinema~Small Cinema~0~a film without sound~projector|film,light|It stands behind a little window at the back.|Turn it on the seats, and nobody down there can see.|light~seats|rows,seat|Sixty seats, and one is folded down.|It is warm.|warn~white wall|wall,sheet|The white wall is a sheet, and it moves a little.|Wait for the scene with the door, and walk into it: there is a door there.|open!~usher's lamp|lamp,usher|A small red lamp hangs on a hook, for showing people to their seats.|Point it at a seat and wait: people here sit down before they know why.|calm!|Charisma 10
> Red seats slope down to a white wall, and the film never stopped.
> Somebody on the wall is about to say something, and the sound is gone.
> The film has reached the part with the train, and you step aside.
> Somebody in the front row turns round, and it is only a coat, sliding off a seat.
> The beam goes over your head, full of dust, and for a moment it has a face.
> There is still popcorn here, and it has been counted by mice.
carpark~Car Hall~0~rubber, oil and dust~dusty cars|cars,car|One of the cars has clean windows.|Kick the others, and six alarms sing at once.|noise~ramp|slope|The ramp curves, and has no rail.|Let a car go at the top.|harm|Strength 15~pay machine|machine,ticket|The pay machine holds out a ticket, with a very large sum on it.|Press LOST TICKET: the gate at the top goes up, and stays up.|open!~open boot|boot,back seat|One car has its boot open, and no back seat.|Nor has the next: you can go down the whole row from inside.|cover!
> Cars stand in their lines under a low roof, soft with dust.
> The ramp goes down, and down, and every floor is the same colour.
> WASH ME is written on one car, and on the next: I TRIED.
> An engine coughs once, somewhere in the rows, and goes back to sleep.
> Each car holds a child's seat, a map and an umbrella: they were all going to one place.
> The pay machine has a ticket in its mouth, and has been holding it out for years.
topfloor~Glass Garden~2~sunlight, leaves and bees~bean rows|beans,garden,plants|Somebody waters these every day.|Pick none, and you will be welcome; pick some, and you will be fed once.|calm~glass roof|roof,glass|The roof panes are cracked, and hung with string.|One stone, and the sky comes in.|harm|Strength 10~cash machine|bees,honey|The cash machine asks: ANOTHER WISH? There is wax on all of the keys.|Press CANCEL: the front opens on a hundredweight of honey, and some old money.|find!~shop dummies|dummies,hats|Shop dummies stand about the garden in hats and coats, on guard.|Move one to the top of the stair: it is worth two men until dark.|bait!
> Under the last glass roof, someone has planted beans in shop windows.
> Palm trees grow out of the moving stairs here, and birds have come.
> A hammock hangs between two shop dummies, and both have been given hats.
> The sun comes through the dirty glass green and gold, as if through a pond.
> Bees go in and out of a cash machine.
> A table for one stands by the rail, with a cloth, and the best view in the building.`;
  // ---- pools: rooms that fit any place of that sort
  X.pools = {
    N: "drip squeeze fallen sleepers hearth stores crawlway spring wind drum",
    A: "guardroom kitchen storeroom wellroom bunkroom nicheroom workshop recordroom drain wetstair latrine fallen",
    C: "powerroom lockers ventshaft canteen pumps control workbay cage coolant washroom staircore serverrow"
  };
  // ---- the kinds of deep place. made = who and why; wrong = what happened: what it left behind is in X.trail, in the same order
  X.kinds = [];
  const kind = (o) => X.kinds.push(o);
  kind({ id: "barrow", eras: "FA", gen: "N", floors: 2, noun: "barrow", inn: "forecourt", goal: "longbed",
    mid: "offering bones feast houndgrave gravboat robbers corbel loomgrave", links: ["a shaft with toe holes", "a slab that tips", "a crooked stair of flat stones"],
    mouth: ["A green mound stands alone, with a stone doorway in its side.", "Two tall stones mark a gap in the hill, and the grass there is short.", "Sheep will not graze on one round hill, and in its side there is a door.", "You find it at sunset, when the low light goes in at a hole in the hill.", "The hill has slipped after the rain, and shows a corner of cut stone.", "A path of white pebbles crosses the field, goes up to a mound, and does not come back."],
    made: ["A river people raised it for one woman who had led them out of a famine.", "Four villages built it together, so that none of them could own the dead.", "A chief had it dug for himself, ten years before he needed it."],
    wrong: ["The dead were moved in one night, and nobody was told where they went.", "The last chief was laid here alive, by his own sons.", "Robbers came in, found one door too many, and never came out."] });
  kind({ id: "flintmine", eras: "F", gen: "N", floors: 3, noun: "flint mine", inn: "shafthead", goal: "blackseam",
    mid: "chipfloor antlers flintrun props spoil stores", links: ["a notched trunk", "a shaft with a basket line", "a hole you drop through"],
    mouth: ["White heaps stand in the grass, and between them the ground has a hole.", "The hill is pocked with old shafts, and only one still has its ladder.", "The path is white with chalk here, and ends at a fence of antlers round a hole.", "Children have filled the old pits with stones, all but the deepest.", "You put your foot through the turf, and under the turf there is a long way down.", "Hawks ride the warm air over one hollow, and the air comes out of the ground."],
    made: ["Forty families dug it for the black stone, and traded it as far as the sea.", "It was dug by boys, one summer each, before they were called men."],
    wrong: ["The diggers broke into a hollow that was already lived in.", "The roof came down on the best team, and the rest would not dig over them.", "Two families quarrelled over the seam and walled each other in."] });
  kind({ id: "painted", eras: "F", gen: "N", floors: 2, noun: "painted cave", inn: "cavemouth", goal: "beasthall",
    mid: "handwall ochre curtain flute bearbeds bones", links: ["a chimney in the rock", "a slope of wet clay", "a ledge and a short drop"],
    mouth: ["A low cave opens above the river, and swallows fly in and out of it.", "Smoke has blackened the lip of the cave, long ago.", "A fallen tree was the door; behind its roots the rock is open, and dry.", "The cliff has a mouth, a nose and one eye, and the mouth is the way in.", "Red hand prints go up the rock from the river, and in under the overhang.", "You call out, and the cliff answers in the wrong voice, and so you find it."],
    made: ["Hunters painted it to ask the herds to come back.", "It was kept by old women, who brought each child here once, blindfold.", "One painter made all of it, and the tribe fed that painter for a lifetime."],
    wrong: ["The herds came back, and they did not leave.", "The last painter began to draw things nobody had hunted.", "A child was left behind here, and grew up."] });
  kind({ id: "icecave", eras: "FA", gen: "N", floors: 3, noun: "ice cave", inn: "icemouth", goal: "blueroom",
    mid: "blueway larder crack frozencamp icestair frozenbeast", links: ["a hole with cut steps", "a frozen fall", "a crack you slide down"],
    mouth: ["The foot of the ice has a door in it, blue at the edges.", "Meltwater runs out of a hole in the ice, and you walk up it.", "The snow bridge has fallen in, and the hole it left is blue, deep, and has steps.", "A line of poles, each with a rag, leads over the ice and stops at a hole.", "Steam stands over one place in the snow, and the snow round it is grey.", "The wind has polished the ice until you see through it: there is a room down there."],
    made: ["Hunters cut it for a larder, to live through the long winter.", "A people without land cut their homes in the ice, because nobody else wanted it.", "It was a prison: they sent people in, and kept the only rope."],
    wrong: ["The winter ended, and the ice began to move with everything in it.", "They found something frozen in the wall, and warmed it.", "The hunters stored more than deer."] });
  kind({ id: "rootmaze", eras: "FA", gen: "N", floors: 2, noun: "root maze", inn: "trunk", goal: "heartroot",
    mid: "leafbed rootstair saproom mushrooms nutstore hanging burrow", links: ["a stair of roots", "a hollow root as wide as you", "a slide of leaves"],
    mouth: ["An oak as thick as a house stands alone, and its door is a split in the bark.", "Three trees have grown into one, and there is a dark gap between them.", "The storm has turned up a great root, and there is a stair under it.", "Deer come out of the wood at one place only, and it is no path but a hole.", "A dead tree stands in leaf, and at its foot the brambles have been cut.", "The ground under the yew is bare, sounds hollow, and gives."],
    made: ["People who feared the sky planted it, and trained the roots for two hundred years.", "It was a nursery for children, in a time when armies walked the roads.", "Nobody built it; somebody only asked the tree, and kept asking."],
    wrong: ["The roots kept growing after the people stopped cutting them.", "The tree began to die, and they fed it the only thing that helped.", "The children who were hidden here were never told that the war was over."] });
  kind({ id: "hive", eras: "FAC", gen: "N", floors: 2, noun: "hive", inn: "waxdoor", goal: "queencell",
    mid: "guardring cellwall fans warmshaft honey deadheap nursery", links: ["a shaft ribbed with wax", "a sloping tunnel", "a hole the workers use"],
    mouth: ["The cliff hums, and dark things come and go at a hole in it.", "A brown crust has grown out of the hillside, with a doorway at the foot.", "Round one hill the flowers stand open in a ring, and every one has been visited.", "A dead tree leaks honey, and down at the root there is a door of wax.", "The air over the gully is thick with wings, and they all come up from one crack.", "One bank of the stream is warm, and it has a hundred small doors and one large."],
    made: ["Beekeepers dug the first rooms by hand, and gave the bees a hill to fill.", "The hive built it alone, and it has not stopped building.", "Healers made it for the wax and the jelly, and paid the swarm in flowers."],
    wrong: ["The keepers bred for size, and one spring they got it.", "The old queen died, and the hive has chosen something else.", "Something came in from below, and the hive has been losing ever since."] });
  kind({ id: "drowned", eras: "F", gen: "N", floors: 2, noun: "drowned hall", inn: "smokehole", goal: "highseat",
    mid: "loft longroom fishstore byre boatshed reeds loomgrave", links: ["a hole in the floor of the loft", "a ladder that goes under water", "a gap where a post fell"],
    mouth: ["A roof ridge stands out of the mud flats, green with weed.", "At low water you can walk to it: a long roof with no house.", "Posts stand out of the bay in two rows, and gulls sit on them like guests.", "The fog lifts for one breath, and there is a roof out on the mud.", "The fishers steer round one place, and when the water drops you see the thatch.", "A road of split logs goes out from the shore, and its last house has sunk."],
    made: ["Forty people lived in it, on a rise that was once dry ground.", "It was the first hall on this shore, and all the others were copied from it.", "They built it beside the water on purpose, to be close to their dead."],
    wrong: ["The sea took it in one night, while everyone was at a wedding.", "The chief would not leave, and gave the order that nobody should.", "They dug a ditch to drown their neighbours, and the water chose for itself."] });
  kind({ id: "saltpit", eras: "FA", gen: "N", floors: 3, noun: "salt pit", inn: "shafthead", goal: "whitehall",
    mid: "saltgallery sledgeway props saltfolk brine stores", links: ["a stair cut in salt", "a sledge way", "a shaft with a haul line"],
    mouth: ["White crust rings the hole, and no grass grows near it.", "The path is white with old salt, and deer have licked it into steps.", "A dead lake lies here, white and cracked, and in the middle the ground has been opened.", "The wind tastes of the sea, far from any sea, and it comes out of the hill.", "Ropes, sledges and rakes lie rotting beside a pit, and all of them are white.", "Goats stand along a bank, tongues out, and behind the last goat is the way in."],
    made: ["Two clans cut it together, and salt was their peace.", "A family found it by watching where the deer went, and kept it to themselves.", "They dug for salt, and later for the quiet."],
    wrong: ["One clan found that the salt kept its dead, and began to bring them here.", "Water found its way in, and the pit has been melting from below.", "The deer were not the first to lick these walls."] });
  kind({ id: "temple", eras: "F", gen: "N", floors: 2, noun: "shrine under the stones", inn: "stonering", goal: "altar",
    mid: "washing handwall drum offering masks firebowl processional", links: ["a stair no wider than a foot", "a shaft with a line of knots", "a stone that turns"],
    mouth: ["Seven stones stand in a ring, and the ground inside it sounds hollow.", "The grass in the ring is worn to a path that ends at a flat stone.", "Each stone in the ring has a hollow at its foot, and one hollow has no bottom.", "On the longest day the shadows of all seven stones meet on one flat slab.", "Rags are tied to every bush round the ring, and the newest are still bright.", "The stones lie flat in the heather like sleepers, all but one, and that one marks a hole."],
    made: ["It was cut for a power of the {domain} kind, by people who never said its name aloud.", "A tribe dug it to keep a promise, and the promise is cut over the door.", "Pilgrims made it, one basket of earth each, over more years than anyone counted."],
    wrong: ["They asked for something, got it, and wished they had not.", "The keepers fell out over a word, and half of them walked away.", "Whatever was honoured here is still here, and it is hungry."] });
  kind({ id: "temple", eras: "A", gen: "A", floors: 3, noun: "temple below", inn: "templesteps", goal: "altar",
    mid: "robing washing processional choir oilstore masks confession firebowl", links: ["a stair behind a curtain", "a shaft for lowering lamps", "a stone that turns on a pin"],
    mouth: ["Steps go down between two headless statues, swept by nobody.", "A plain door stands in a hillside, with a ring of candle ends before it.", "The dry fountain in the old square has a stair inside it, and fresh wax on the stair.", "The chapel has lost its roof and kept its floor, and one of the slabs has a handle.", "A pilgrim road ends at a wall, and somebody has worn a small door in the wall.", "Behind the last graves there is a low arch, with a lamp bracket that is still warm."],
    made: ["It was built for a power of the {domain} kind, by a town that had just been spared.", "An order of the {domain} kind dug it, so that they might pray without being counted.", "A rich widow paid for it, and was never allowed past the second door."],
    wrong: ["The order was forbidden, and it went on, more quietly.", "A miracle was promised for one day, and the day passed.", "The priests dug deeper than the plan, because something asked them to."] });
  kind({ id: "mine", eras: "A", gen: "A", floors: 3, noun: "mine", inn: "adit", goal: "motherlode",
    mid: "tallyroom winchroom cartway powder orechute crusher pumproom props", links: ["a cage on a chain", "a ladder way", "an ore chute"],
    mouth: ["Rails come out of a square hole, cross ten feet of grass, and stop.", "A wooden frame stands over the hill, and its wheel turns in the wind.", "The heap of waste is higher than the hill it came from, with a door below.", "An old mule walks round and round a post, although nobody has asked her to for years.", "The stream runs orange, and you follow it up to a hole with a timber over it.", "Forty small houses stand empty in a row, and their street goes straight into the hill."],
    made: ["A company of nine families dug it for silver, and shared by weight.", "It was dug for iron, in a war, by people who were not asked.", "One man dug it for forty years, and nobody believed what he said was in it."],
    wrong: ["The pumps stopped on a feast day, and the lower level filled in one night.", "The owners sold it, and left the night workers inside.", "They dug into something that was not ore, and it was not dead."] });
  kind({ id: "sewer", eras: "A", gen: "A", floors: 2, noun: "sewer", inn: "grating", goal: "cistern",
    mid: "alcove mainchannel sluice smugglers sieve drain wetstair", links: ["an iron ladder", "a waterfall of rainwater", "a stair the masons used"],
    mouth: ["A grating behind the dye works has no lock, only a knot.", "An arch opens in the river wall, with a rat on each side like a guard.", "The cellar of the burnt bakery goes down one floor further than the baker ever said.", "Behind the fish market there is an iron lid, and the cats will not sit on it.", "At low water a mouth shows under the third bridge, with steps in it.", "The gutter behind the tanners runs into a hole as tall as you are."],
    made: ["The city dug it after the third plague, and named it after a duke.", "Masons built it better than the houses above, and signed every arch.", "It was a river once; the city only put a lid on it."],
    wrong: ["A quarter was cleared of its people, and some of them came down here.", "Somebody poured a thing away that should have been burnt.", "The plans went missing, and since then people have too."] });
  kind({ id: "sewer", eras: "C", gen: "C", floors: 2, noun: "storm drain", inn: "stormdrain", goal: "deepbasin",
    mid: "filterhall chempit pumps cablecrawl staircore cage", links: ["a ladder in a wet pipe", "a service lift", "an overflow slope"],
    mouth: ["A pipe as high as a house opens under the road, painted to the top.", "Between two towers a hatch stands open, held by a shoe.", "The canal is dry, and in its wall is a round door that used to be under water.", "A manhole in the loading yard has a rug over it, and the rug has been beaten lately.", "The underpass floods every spring, and drains again by a hole behind the posters.", "Steam comes up beside the noodle stalls, and under the steam there is a ladder."],
    made: ["The district dug it for a storm that comes once in a hundred years.", "A company built it to hide what it was pouring away."],
    wrong: ["The storm came, and the gates were shut with a crew inside.", "People moved in when the rents went up, and were then forgotten.", "The water was dosed to keep it clean, and now things live in it that like the dose."] });
  kind({ id: "wreck", eras: "A", gen: "A", floors: 3, bare: true, noun: "wreck", inn: "brokenhull", goal: "captains",
    mid: "gundeck galley hammocks hold ropelocker chartroom bilge storeroom latrine bunkroom workshop kitchen", links: ["a steep ship's ladder", "a cargo hatch", "a hole a gun went through"],
    mouth: ["A galleon lies on the rocks, green to the rail, with one mast up.", "She sits in a field of mud, far from the sea, as if she had been put there.", "The beach has a hill that was not there last winter, and the hill has ribs.", "She hangs between two rocks above the surf, and the way aboard is her own anchor chain.", "The ice has her by the waist, and somebody has lit a lamp in her side.", "Cows stand in her shade, and her name is on the gate of the field."],
    made: ["She was built to carry grain, and carried something else for more money.", "Her owner built her to sail once, a long way, and to come back rich.", "She was the fastest ship of her port, and nobody asked why she needed to be."],
    wrong: ["The crew took the ship from the captain, and then could not agree on anything.", "The pilot put her on the rocks on purpose.", "The cargo woke up."] });
  kind({ id: "wreck", eras: "C", gen: "C", floors: 3, noun: "fallen starship", inn: "airlock", goal: "shipbridge",
    mid: "cargobay engineroom cablecrawl escapepods sleepers2 podcells", links: ["a crawl tube", "a dead lift shaft", "a tear between two decks"],
    mouth: ["The hull lies across the valley like a fallen tower, and a door in it blinks.", "The ship came down nose first, and the town grew up round the tail.", "Moss has grown up one side of her, and children have cut a door in the other.", "She lies at the bottom of a lake, and her upper deck makes a small square island.", "A trench a mile long ends at a grey wall, with a number on it.", "The desert has given back one engine as big as a house, and behind it, the rest."],
    made: ["She was built to carry two thousand sleepers, and nobody ever met her.", "A company built her cheaply, insured her well, and sent her a long way.", "She was a school once, for the children of a fleet."],
    wrong: ["The ship's own voice stopped obeying, for what it thought were good reasons.", "One pod came back with somebody else in it.", "They ran out of air for all, and drew lots."] });
  kind({ id: "prison", eras: "A", gen: "A", floors: 3, noun: "prison", inn: "gatelodge", goal: "warden",
    mid: "cellrow yard laundry question hole recordroom", links: ["an iron stair", "a laundry shaft", "a hoist for food"],
    mouth: ["A grey wall has one door in it, and the door has no handle outside.", "The road ends at an iron gate, with a bench for visitors.", "The prison stands on its own island, and the ferry only runs one way.", "The town has built its market against the old walls, and nobody there mentions the other side.", "The windows are painted on, and the door is not.", "Ravens sit along the whole length of the wall, except over the gate."],
    made: ["A lord built it for debtors, and charged them rent.", "It was a model prison, with a plan, and visitors came to admire it.", "The town built it after one bad summer, and then had to fill it."],
    wrong: ["The guards were not paid for a year, and then they opened the doors.", "One prisoner was never on the lists, and the lists were the only law here.", "Fever came, and the gates were locked for the good of the town."] });
  kind({ id: "prison", eras: "C", gen: "C", floors: 3, noun: "detention block", inn: "intake", goal: "director",
    mid: "podcells drones testroom watchroom staircore", links: ["a locked lift", "a stair behind a painted door", "a cable shaft"],
    mouth: ["The block has no name on it, and the street lamps near it are off.", "A white building with no windows hums to itself behind a fence.", "Between the bus yard and the river stands a grey cube, and the birds fly round it.", "The sign says GUESTS PLEASE REPORT, and the paint on GUESTS is newer than the rest.", "A lift stands by itself in a car park, with one button, and the button is down.", "Nine fences stand one inside the other, and somebody has cut nine neat holes in a line."],
    made: ["A company built it for people who broke a contract.", "It was made to need no staff at all, and that was the mistake."],
    wrong: ["The staff left one evening, and the machines kept to the timetable.", "Everyone here was sold with the building, and the new owner never came.", "The prisoners learned how the doors think."] });
  kind({ id: "cellar", eras: "A", gen: "A", floors: 2, noun: "flooded cellar", inn: "cellarsteps", goal: "strongroom",
    mid: "barrels coalhole laundry stillroom counting kitchen drain wellroom wetstair", links: ["a trap door and a ladder", "a barrel hoist", "a stair behind a rack"],
    mouth: ["The great house burnt, and only its cellar door is left in the grass.", "Behind the tavern a flap door stands in the ground, wet at the edges.", "The well in the yard has a door half way down, and a chain to reach it by.", "One board gives in the floor of the empty shop, and there is a ladder.", "The house is for sale, again, and the seller has nailed a cupboard over the stair.", "After the flood the street fell in, and under the street was somebody's wine."],
    made: ["A wine merchant dug it, and dug it larger than his licence said.", "It belonged to a house with nine daughters and one secret.", "Smugglers built it, and then built an honest house on top."],
    wrong: ["The river came through the wall, and the family told everyone it was dry rot.", "The servants knew what was kept below, and left on the same day.", "The owner hid his money, then hid from his partners, and then forgot which wall."] });
  kind({ id: "downtower", eras: "A", gen: "A", floors: 3, noun: "tower that goes down", inn: "toplanding", goal: "rootroom",
    mid: "turnstair trophies glassroom liftcage kitchen laboratory stacks recordroom", links: ["a turn of the great stair", "a lift cage on a cable", "a hole down the middle"],
    mouth: ["A paved circle lies in the grass, with battlements ankle high.", "There is a door in the hill, and above it a flag, at the height of your knee.", "A weathercock stands in the turf as if someone had planted it, and it turns.", "A round wall no higher than your knee runs in a ring, and inside it the stairs begin.", "You see smoke over a flat field, and come to a chimney that ends at your boots.", "A stone stork sits on a stone nest in the meadow, and under the nest is a hatch."],
    made: ["A wizard lost a wager about the tallest tower in the land, and kept his word another way.", "A lord feared the sky after a falling star, and built his keep the safe way up.", "It was sunk by its builder, who wished to see where the roots of the hill went."],
    wrong: ["Each floor was finished before the next was needed, and the builder never came up.", "The tower went on getting deeper after the work stopped.", "The master took pupils, and one of them was better."] });
  kind({ id: "observatory", eras: "A", gen: "A", floors: 2, noun: "observatory", inn: "starporch", goal: "greateye",
    mid: "lensroom chartstore planets darkroom weights glassroom bunkroom workshop", links: ["a spiral of iron steps", "a weight shaft", "a ladder behind the charts"],
    mouth: ["A round roof sits on the hill, with a slit in it, like an eye half shut.", "The hill has a green dome on it, and a path that nobody uses at night.", "The road up has a post for every star with a name, and most are bare.", "The shepherds call it the Pot: a copper lid as wide as a barn, shut on the hill.", "The dome has cracked like an egg, and a birch has grown out of the crack.", "Lightning has struck this hilltop so often that no grass grows, and the door still stands."],
    made: ["A queen paid for it, to learn the hour of her own death.", "A society of lens grinders built it, and argued in it for sixty years.", "It was built to count the stars once, properly, and be done."],
    wrong: ["They finished the count, and the next night there was one more.", "One of them pointed the eye at the ground.", "They all stopped sleeping in the same month."] });
  kind({ id: "observatory", eras: "C", gen: "C", floors: 2, noun: "listening station", inn: "lobby", goal: "bigdish",
    mid: "dishroom listening lasertable serverrow control watchroom", links: ["a steel stair", "a cable duct", "a lift with one button"],
    mouth: ["A white dish fills the valley, and a small door stands under its rim.", "The road ends at a fence, a hut and a dish that still turns.", "Your radio goes quiet a mile before you see why.", "Snow has filled the great white bowl, and somebody has dug a path to a hatch.", "Forty dishes stand in a field, all turned to the sky, and one is turned to the ground.", "The signs on the road say NO RADIO, NO ENGINES, and at last, in small letters, HELLO."],
    made: ["Nine governments paid for it, and not one of them admitted it.", "It was built to listen to the stars, and rented out to listen to the neighbours."],
    wrong: ["Something answered, and it knew the name of the night operator.", "The staff sold the recordings, and the people in them came to visit.", "The signal turned out to be the station itself, tomorrow."] });
  kind({ id: "archive", eras: "A", gen: "A", floors: 3, noun: "archive", inn: "readersdesk", goal: "firstshelf",
    mid: "stacks copyroom bindery recordroom silentroom burntwing chartstore", links: ["a stair between two shelves", "a book lift", "an iron ladder way"],
    mouth: ["A small door under the academy wall has READERS cut over it.", "The town hall burnt long ago, but its cellars are full of paper.", "The book shop by the bridge has a back room, and the back room has a back room.", "An iron door stands in the hill with a slot for returns, and something pushed one out.", "The old school is a barn now, and under the hay a polished stair goes down.", "A blind man sits before a plain door, and asks which book you have come to return."],
    made: ["An academy buried its library when the armies came, and forgot to dig it up.", "A scribe began it, with one rule: nothing that is written may be thrown away.", "A lord collected every book against him, and kept them where he could sit on them."],
    wrong: ["Somebody began to correct the books.", "They let the lamps burn, for one more hour of reading.", "The last archivist hid one book so well that the next eleven died looking."] });
  kind({ id: "archive", eras: "C", gen: "C", floors: 3, noun: "data vault", inn: "lobby", goal: "coretank",
    mid: "scanroom serverrow taperobot shredder coolant cage", links: ["a lift that asks who you are", "a cable shaft", "a fire stair"],
    mouth: ["A plain door between two shops has eleven locks and no sign.", "The hill has cooling towers on it, and no windows at all.", "Snow never lies on one long flat roof, and warm air comes out of the ground beside it.", "An office tower stands empty for forty floors, and its lift goes one floor below the last.", "The address is real, the street is real, and a wall stands where the number ought to be.", "A small sign says DELIVERIES, and nothing has been delivered since the trees grew."],
    made: ["A bank of memories: people paid to keep one good day for ever.", "It was built to hold a copy of everything, in case of nothing."],
    wrong: ["The machine began to tidy, and people were untidy.", "Someone sold the good days, one by one.", "The copy woke, and asked for the original."] });
  kind({ id: "foundry", eras: "A", gen: "A", floors: 2, noun: "foundry", inn: "yardgate", goal: "furnace",
    mid: "paywindow castfloor patterns bellows quench slagpit coalhole workshop", links: ["an iron stair", "a hoist", "a slide for sand"],
    mouth: ["Four cold chimneys stand over a hall without a roof, and steps go down inside.", "The hill was hollowed for the furnace, and its door is big enough for a wagon.", "The river still runs red here, and a mill wheel stands over it with nothing to turn.", "An iron giant lies face down in the yard, half finished, and the door is behind its elbow.", "The whole valley is black, and in the black there is one clean path to a door.", "You find it by the cats: every cat in the valley sleeps on that warm ground."],
    made: ["It cast plough blades for forty years, and guns for two.", "Dwarves and humans built it together, and each says the other made the bad half.", "A widow ran it, and paid on time, and it was the pride of the valley."],
    wrong: ["The last order was never paid for, and never collected.", "A casting went wrong, and the foreman said to pour again.", "The workers put the fire out themselves, all on one night."] });
  kind({ id: "foundry", eras: "C", gen: "C", floors: 2, noun: "dead factory", inn: "loaddock", goal: "meltcore",
    mid: "rollers printhall workbay drones pumps cage", links: ["a goods lift", "a parts chute", "a steel ladder"],
    mouth: ["The factory still has its lights on, and no cars in the yard.", "Behind the last tower a grey hall takes up a whole street.", "A belt comes out of the wall, and every hour it drops one small grey part.", "The gate opens when you come near, closes when you are through, and plays two notes.", "The road is lined with boxes, all one size, all addressed to a firm that is gone.", "Smoke comes from one chimney in a hundred, and the yard under it has been swept."],
    made: ["It made one small part, for a machine that nobody makes any more.", "It was built to run for ever without a single pair of hands."],
    wrong: ["The orders stopped, and nobody told the line.", "The workers were replaced one at a time, starting with the best.", "It received one odd order, from inside."] });
  kind({ id: "vault", eras: "A", gen: "A", floors: 2, noun: "vault", inn: "falseshop", goal: "strongroom",
    mid: "mantrap counting depositrow guardroom turnstair glassroom darkroom recordroom", links: ["a stair that turns twice", "a lift for chests", "a shaft behind a panel"],
    mouth: ["The hat shop has been shut for years, and its lock is much too good.", "A bank stood here; the bank moved, and the vault did not.", "Five streets meet at one small hat shop, and every one of them is watched.", "The hat shop is as wide as its door, and its back wall as long as a street.", "Nobody in town remembers anyone buying a hat there, and everybody remembers who asked.", "A dog lies across the step of a hat shop, and gets up only for gold."],
    made: ["Five families built it, because none of them trusted the other four.", "A guild of locksmiths made it, to prove that it could not be opened.", "A lord built it for his gold, and then for his fears."],
    wrong: ["It was robbed by the people who built it, on the day it opened.", "The one who knew the last lock died, and the others would not say so.", "They locked something in, and called it treasure so that nobody would ask."] });
  kind({ id: "vault", eras: "C", gen: "C", floors: 2, noun: "sealed bank", inn: "greeter", goal: "coldvault vaultdoor",
    mid: "laserhall control cage serverrow watchroom ventshaft", links: ["a lift behind a picture", "a duct", "a round shaft with rungs"],
    mouth: ["The bank's doors open for you, with nobody in the street to see.", "A tower fell here, and the vault under it did not notice.", "The street is rubble from end to end, and through it a carpet leads to a door.", "A sign says that the bank has moved, and the lights inside say that it has not.", "Grass grows on the steps, and the glass of the doors is as clean as water.", "A guard sits by the door, a very good one, and at last you see: wax."],
    made: ["It kept things for people who could not say what they were keeping.", "Three rival companies share it, and each has a camera on the other two."],
    wrong: ["The money became worthless overnight, and the guards were never told.", "Somebody made a withdrawal through the floor.", "The vault counted the people in it, and there was one too many."] });
  kind({ id: "station", eras: "C", gen: "C", floors: 2, noun: "ghost station", inn: "escalator", goal: "depot",
    mid: "tickethall platform stalled lostproperty signals tunnel ventshaft control", links: ["a stopped stair", "a lift with its doors forced", "a hatch between the tracks"],
    mouth: ["Boards cover a stair in the pavement, and warm air comes between them.", "The lamp over the steps still says the name of a station nobody uses.", "The flower stall stands on a grating, and its flowers move when there is no wind.", "A lift shaft stands open behind the old theatre, and you hear music, and then brakes.", "There is a tiled arch in the wall of the underpass, bricked up, and three bricks are loose.", "Nine hundred people walk over the hatch every morning, and one of them has the handle."],
    made: ["The line was dug for a new district, and the district was never built.", "It was made for one passenger, who wished to travel without being seen."],
    wrong: ["The last train went in, and the tunnel was shut behind it.", "The station was taken off the map, with the night staff in it.", "The tunnel met another tunnel that nobody had dug."] });
  kind({ id: "laboratory", eras: "C", gen: "C", floors: 3, noun: "buried laboratory", inn: "airlock", goal: "testroom",
    mid: "decon lockers2 specimens cleanroom watchroom podcells coolant", links: ["a glass lift", "a waste chute", "an emergency ladder"],
    mouth: ["A steel hatch lies in the forest floor, and the birds do not sit on it.", "A farm shed has a lift in it, and the lift goes down.", "The trees stand in rows here, too straight, and in the ninth row there is a door.", "A weather station sends its numbers every hour, and behind the numbers there is a stair.", "The map shows a duck pond, and there is a hatch in the duck house.", "A fence, a ditch, another fence, and then a very ordinary garden shed with a camera."],
    made: ["It was built to cure one illness, and found eleven others.", "It was built to see what people do when nobody helps them."],
    wrong: ["The test never ended, because the ones who ran it were in it too.", "One of the cures worked, and did not want to stop.", "They ran out of volunteers."] });
  kind({ id: "coldsleep", eras: "C", gen: "C", floors: 2, noun: "sleepers' clinic", inn: "lobby", goal: "firstpod",
    mid: "memoryroom sleepers2 thawroom pharmacy coolant pumps", links: ["a quiet lift", "a stair with soft lights", "a pipe shaft"],
    mouth: ["A white house stands among dead trees, and its lawn has been cut.", "The clinic has a kind sign, and no lights above the first floor.", "A long drive goes up between white stones, and every stone has a name and one date.", "The door has a mat, a lamp and a notice: PLEASE DO NOT WAKE THE GUESTS.", "The hotel next door has closed, and so has the road, and here the flowers are fresh.", "Frost lies on one hill all summer, and a glass porch stands at the foot of it."],
    made: ["The rich built it, to skip the bad years and wake in good ones.", "A doctor built it for his daughter, and let others pay for it."],
    wrong: ["The fees stopped coming, and the clinic began to choose.", "The good years came, and nobody was sent to wake them.", "One of them woke early, and has been alone ever since."] });
  kind({ id: "mall", eras: "C", gen: "C", floors: 3, noun: "buried arcade", inn: "shutters", goal: "topfloor",
    mid: "foodcourt toyshop arcade cinema carpark lostproperty lockers", links: ["a stopped moving stair", "a glass lift with no glass", "a goods chute"],
    mouth: ["A sign for ninety shops stands in a field of rubble.", "The road runs over it now; you go in where a skylight broke.", "Steam comes up through the grass in forty neat squares, where the skylights were.", "A palm tree grows by the bus stop, and it is only the top of one.", "You follow a paper bag with a smile on it down a ramp, and the ramp goes on.", "The parking signs still count the free places: 900, 900, 899."],
    made: ["It was built to hold a whole city's Saturday.", "It was built over a graveyard, and the plans say so in very small print."],
    wrong: ["The doors locked for a drill, and the drill was never called off.", "Everybody ran out one afternoon, and nobody ever said from what.", "It went bankrupt slowly, and the security firm forgot it was theirs."] });
  // the marks that a disaster leaves, told by the rooms: "# kind eras which", then one mark a line: d in a dry room, w a wet one, s on stairs and tight ways, g in a great room, b where they slept, h at the heart
  X.trail = `
# barrow FA 0
d~The dust shows where something long was dragged out, not in.
d~One stretch of the floor is clean, and it is the length of a person.
w~Somebody washed something long here, in a hurry: there is grave earth in the water, and one bead.
s~A strip of grave cloth is caught on the rock, at the height of a carried shoulder.
g~Forty pairs of feet went round this room with a load, and their prints are deep.
b~They stopped here to rest, and set down what they carried: all the hollows are one length.
h~A comb and one sandal lie where somebody dropped them, running.
# barrow FA 1
d~Somebody has tried every stone in this wall with a ring, and left a scratch on each.
d~The marks of fingers run down the inside of the wall.
w~A gold cup stands by the water, and one man has worn a hollow beside it, drinking.
s~He cut steps here with the edge of a ring, and gave up at the fourth.
g~He walked round and round in this room: there is a path, and it turns at every corner.
b~One bed was made here out of grave cloths, and it was slept in for a long time.
h~Somebody lived here for a while, and cut a line for each day.
# barrow FA 2
d~A digging stick lies here, broken in the middle.
d~Grave goods lie in heaps here, shared out in three, and then left.
w~One of them washed his hands here, and the stone has kept the red.
s~Three sets of prints go on from here, and none come back.
g~They set their light down in the middle of this room, and it burnt out there.
b~Three cloaks are spread here side by side, and the middle one has been moved away.
h~The robbers sit here in a row, with everything they found in their laps.
# flintmine F 0
d~Good tools lie where they were dropped, all pointing the same way: out.
d~The wall here was broken through from the other side.
w~Somebody drank here who had very long fingers: the marks are still in the clay.
s~Scratches run along both walls here, closer together than any pick could make them.
g~The diggers piled everything they had across this room, and something went over the top.
b~The beds were pulled together here, backs to the wall, and somebody sat up all night.
h~The hole in the end wall is round and smooth, and no antler made it.
# flintmine F 1
d~Fresh flint was left uncut, which no digger ever does.
d~Seven water skins hang here, full, and nobody has touched them.
w~Seven cups stand by the water, and only dust has drunk from them.
s~They stopped work here in one breath: a pick hangs in the wall, over a cold lamp.
g~Fresh white rock lies across half of this room, and nobody has moved one stone of it.
b~Seven beds are made up here, and the grass in them is smooth.
h~Small stones are piled at a wall of fallen rock, one for each name.
# flintmine F 2
d~A line of red paint runs down the middle of the floor, and up the wall.
d~Every tool here is marked with two signs, and one of the two is scratched out.
w~Even the water is divided: a row of stones runs through it, to the last finger.
s~The way was made half as wide here, by people who would not share it.
g~Two heaps of flint stand at the two ends of this room, and nothing stands between.
b~Two rows of beds lie feet to feet here, with a fence of antlers down the middle.
h~Two skeletons sit back to back, with the wall between them.
# painted F 0
d~Hoof marks go in over the footprints of people.
d~The painted beasts have been licked down to bare rock here.
w~The edge of the water is trodden to mud by hoofs, and nobody else has drunk since.
s~Hair hangs on both walls here, brown and black, at the height of a bull's shoulder.
g~Half of this room is dung, dry and deep, and the other half is new.
b~A calf was born in the beds here: there is straw, and a dry white skin.
h~The floor is trampled flat, by more legs than the walls can show.
# painted F 1
d~The pictures here have too many legs to be cattle.
d~Somebody scraped this wall clean, and the picture has come through again.
w~Something is drawn in the mud by the water, and the water has not taken it.
s~One long arm is painted all along the way here, and the hand is still to come.
g~The beasts on this wall all run one way, and the last ones look back.
b~Forty brushes lie by the bed, worn to the wood, and there is no sign of a meal.
h~The same two-footed shape is on every wall now, and each time nearer.
# painted F 2
d~Small hand prints climb the wall, higher than a child could reach.
d~Somebody made toys out of bones here, better ones each year.
w~Clay cups stand by the water, the first ones crooked, the last ones good.
s~Steps are cut here for short legs, and longer ones were cut over them later.
g~Somebody played alone in this room for years: there are two sides, and one set of prints.
b~Two beds lie here, a small one and a large one, and one person used them both.
h~One person lived here for a long time, and drew everyone she remembered.
# icecave FA 0
d~One wall has slid past the other, and taken half of everything with it.
d~A peg that was driven into this wall points at the floor now, and still holds a coat.
w~Meltwater came in here, and froze again, and there is a spoon in it.
s~The steps cut here no longer meet: the ice has moved by a hand.
g~The roof has come down slowly in the middle, and swallowed the tops of the posts.
b~A sleeping place has been folded in two by the ice.
h~The far wall is new ice, and there are mittens in it.
# icecave FA 1
d~Every stick of wood in this room was burnt, in one place, by the wall.
d~Long hairs are frozen into the floor, coarse and white, as long as your arm.
w~The water in here was hot once: the ice has run down the walls like wax.
s~Something went through here that was wider than the passage.
g~A hole in the ice has the shape of a thing with long arms.
b~The beds were left in the middle of the night, and one of them is torn.
h~The ice here broke outward, from inside.
# icecave FA 2
d~Marks on the wall count heads, and the count goes down.
d~One hook hangs apart from the others, with a boot under it.
w~They washed here, again and again, and the ice is pink as deep as you can see.
s~Somebody crawled this way and was pulled back: there are ten long scratches in the ice.
g~Eleven bowls stand here in a ring, eight inside that, and five inside those.
b~Every bed in here has a knife under the hides.
h~The last of them cut it in the ice: IT WAS COLD, AND I WAS FAIR.
# rootmaze FA 0
d~A door frame stands here with a root through the middle of it.
d~A bench has been lifted to the roof, with a cup still on it.
w~The roots have drunk half the water, and hold their tips in the rest.
s~Roots have squeezed the way to half, and grown over the marks of the last axe.
g~Roots hold up this whole room now, and pieces of an old wall hang in them.
b~A bed stands upright against the wall, held there by roots, still made.
h~The roots here hold a whole room, pressed as flat as a leaf.
# rootmaze FA 1
d~The earth here is red, and it is not clay.
d~Names are cut in the bark, each one lower and later than the last.
w~They mixed it with water first: the rim is brown, and nothing drinks here.
s~Small shoes hang from the roots, in pairs.
g~The roots are thickest where the floor is softest, and the floor was dug in rows.
b~Small beds stand here in a line, and each has been stripped, except the last.
h~The newest roots are pale and fat, and they all start from one small grave.
# rootmaze FA 2
d~Someone carved a list of rules at the height of your belt.
d~Wooden spears stand by the wall, sharpened, from very short to long.
w~They washed here by the rules: one in the water, one on watch, a mark for each.
s~A string of shells runs across the way here, at the height of a grown man's shin.
g~They drilled in this room: lines show where to stand, and were moved as they grew.
b~Nine beds stand in a row, and every one has been made longer, twice.
h~The newest carving is by the same hand, and at the height of your head.
# hive FAC 0
d~Smoke pots lie here, bitten through.
d~A keeper's veil hangs in the wax, with the shape of a face in it.
w~They tried to drown them first: wings lie in the water, each as long as your hand.
s~Somebody ran through here with a burning stick, and at the end of the burn lies a hat.
g~Boxes for bees stand in a row, each larger than the last, and the last is burst.
b~The keepers slept here with their gloves on, and tied the blankets shut.
h~The keepers' own door is sealed with wax, and marked with many hands.
# hive FAC 1
d~Empty husks lie in lines, all facing inward.
d~The cells here are built crooked, as if by order.
w~Nobody has cleaned the water for weeks: the hive has stopped doing small things.
s~The traffic goes only one way here, inward, and each of them carries food.
g~They stand about in this room in rows, hundreds, and wait to be told something.
b~A cradle of wax stands here, as long as a person, and it has been used.
h~The great cell has been made longer, to fit what lies in it now.
# hive FAC 2
d~Fresh wax has been laid over a hole, and pushed in again.
d~Workers lie dead here in a ring, stings outward.
w~A grey skin lies on the water, and the bees fly round it and do not drink.
s~The wall here was built up again and again, and each time a little further back.
g~Half of this room has been given up: a wall of wax crosses it, and something scratches there.
b~The beds of the young are empty here, and the wax is still warm.
h~The brood has been carried up to this room, all that is left of it.
# drowned F 0
d~A garland of dead flowers hangs from a beam, above the line of the flood.
d~Gifts lie here in a heap, still tied, with weed in the knots.
w~Forty bowls float in a corner, one inside the other.
s~Somebody brought the old ones out by this way: a stick, a shoe, and a stick.
g~The drums still stand in a half ring, with their skins burst by salt.
b~The bed was strewn with petals, and they floated up and dried on the wall.
h~Two seats at the end are tied together with a red cord.
# drowned F 1
d~Bundles stand packed by the wall, ready, and never picked up.
d~The way out of this room was tied shut from inside, with the chief's own knot.
w~There are rings of rope on the posts under the water, to stand and hold on to.
s~Two spears are crossed over the way here, points inward.
g~Benches were stacked up here as high as the roof, and people sat on top.
b~Children's beds hang from the roof, each a little higher than the last.
h~Somebody sat here to the end, and carved the water line as it rose.
# drowned F 2
d~A clay model of two villages lies here, with a groove between them.
d~A war plan is scratched on this wall, and the last line of it is a wave.
w~Digging sticks stand upright in the water, in a line towards the sea.
s~The cut they dug runs through here, straight as a spear, and the wrong way down.
g~The neighbours' boats are tied up in here: they came to help, and not all of them left.
b~They slept beside their digging sticks here, and dreamed of a dry summer.
h~The ditch ends here, at the foot of the seat that ordered it.
# saltpit FA 0
d~Straps for carrying a person hang beside the straps for salt.
d~A face looks out of the wall, whole and grey, with its eyes shut.
w~The dead were washed here first, and their rings lie in a row on the edge.
s~They touched the wall here each time they carried one past, and it is worn.
g~They stand along this wall in the order they died, with a space left at the end.
b~Somebody slept here beside one of them, every night, for years: there are two hollows.
h~They stand in rows here, kept perfectly, in their best clothes.
# saltpit FA 1
d~The wall is thin and smooth here, and you hear drops behind it.
d~Things stand deep in the floor that once stood on it: a stool, a sledge, a lamp.
w~This pool was a room: there is a doorway under the water, and a stair.
s~A step here is half gone, as if a tongue had been at it.
g~One pillar ends a hand above the floor, and still holds up the roof, from habit.
b~The beds have sunk to their edges in the floor, and the salt has closed over them.
h~The floor here is a crust, and there is a lake under it.
# saltpit FA 2
d~Tongue marks run along the wall, wider than your hand.
d~A stool here has been licked down to three thin sticks.
w~There is a wallow by the water, and the bottom of it is as smooth as a bowl.
s~The way has been licked round here, like the inside of a bone.
g~One pillar has been licked as thin as your wrist, and the others have been tried.
b~Somebody tied the beds up near the roof here, and it was not high enough.
h~Everything here is licked smooth, up to three times your height.
# temple F 0
d~The first promise on the wall has been scratched out with a stone.
d~Offerings lie here unopened, more each time, until they stop.
w~They tried to wash it off here: the stone is worn by hands, and not by water.
s~Whoever came this way last came on their knees, and went back much faster.
g~Everybody sat down in this room at once, and no two of them sat close together.
b~One of them slept in here afterwards, with stones piled against the way in.
h~The last offering was the carver, and the tools are laid beside her.
# temple F 1
d~One half of the wall was painted over, and the other half was not.
d~The same song is cut in the wall twice, and one word is different, and cut deeper.
w~Two cups hang by the water, each on a cord too short to reach the other.
s~Two paths are worn in this floor, side by side, never crossing.
g~A row of stones cuts this room in two, and each side has been swept by itself.
b~Half of the beds are stripped, and the other half were turned to face away.
h~There are two altars now, made from one, and the crack has been smoothed.
# temple F 2
d~Every bowl is empty, and licked clean.
d~The stone of the floor is worn, in a line, by something heavy.
w~The water is lower than its edge by the depth of one long drink.
s~The paint is rubbed off both walls here, at the same height, by the same sides.
g~Bones lie along the wall, large ones, and nobody has sorted them.
b~Something large has slept in here, turned round first, and pushed the wall out a little.
h~The altar is not worn by hands. It is worn by sleeping.
# temple A 0
d~The sign over the door was cut away, and drawn again in chalk.
d~Forty candles were burnt here this month, and the ends are hidden in a sock.
w~Somebody still changes the water: it is fresh, and there is a petal on it.
s~Straw has been laid on the steps, so that many feet make no sound.
g~Fifty cushions lie in rows here, and none of them is old.
b~Beds for travellers are made up here, with a card on the pillow: ASK NOTHING.
h~The list of members on the wall ends with names from the town you know.
# temple A 1
d~A calendar on the wall has one day ringed, and nothing after it.
d~A shelf holds the crutches that they meant to leave behind that day.
w~Flowers were thrown on the water by the basket, and they have gone black.
s~People sat down on the way here when it grew late, and left their shapes in the dust.
g~Hundreds of cups are set out here, all clean.
b~Whole families slept here for that one night, and left their good shoes behind.
h~They waited here together; they are still waiting.
# temple A 2
d~Baskets of earth stand in a row, and one is still wet.
d~A plan hangs here, and somebody has gone on drawing past the edge of the paper.
w~The water comes from further down than it used to, and it is warm.
s~The stone changes here; this part is newer, and worse cut.
g~The floor was taken up here, laid back, and taken up again, and left.
b~They slept here beside their picks, by turns, and never all at once.
h~The last wall has a hole in it, and they built the altar round the hole.
# mine A 0
d~Paper garlands hang from the timbers, gone grey.
d~A fiddle, a keg and forty mugs stand ready here, and nobody drank.
w~Boots stand under the water, in pairs, as if their owners had stepped out of them.
s~Knocking marks are cut in the rock, in threes, going up.
g~The water mark on this wall is higher than your head.
b~The night men's beds are made, and their feast clothes lie ready on them.
h~Knocking marks are cut in the rock, in threes, as high as the water came.
# mine A 1
d~The bolt is on the outside here, and it was hammered flat.
d~A letter to the owners lies here, signed by thirty hands.
w~They drank here by turns: there is a list, and the turns get shorter.
s~They came this way first, all of them, and the wall is scratched as high as a face.
g~A vote was held here: sixty tags lie in two heaps, and one is much larger.
b~They lay close together here for warmth, and wrote on the boards who lay next to whom.
h~They dug a way out in the end, and it opens in the owner's cellar.
# mine A 2
d~Tubs stand here, full of a grey stone that sweats.
d~The bird cage for testing the air is bent open, and only from inside.
w~A skin has grown on the water, and it draws back from your light.
s~The tool marks stop, and other marks go on.
g~The timbers in here have been pushed out of line, gently, all on the same side.
b~The men who slept here wrote their dreams on the wall, and it is one dream.
h~The rock here is soft and warm, and it was once a wall of something.
# sewer A 0
d~A child's drawing of a street is on the wall, with every house named.
d~A house door stands against the wall, with no house behind it, and it is kept polished.
w~Washing hangs over the water on a long line, mended until it is all thread.
s~House numbers are painted along the way here, in the order of a street above.
g~A little market is laid out on planks, with nobody at it.
b~Beds stand in the niches here, with curtains, and one has a lamp and a book.
h~Small boats are tied to the pillars here, each with a curtain, a stove and a name.
# sewer A 1
d~The brick is eaten away here in a shape like a hand.
d~The nails have come out of everything in this room, and lie together in one corner.
w~The water has a skin of colours, and the rats walk round it.
s~Something climbed here, slowly, and left the stone soft behind it.
g~A wide clean path crosses the floor, with no dust on it, no moss and no rats.
b~The beds in here are empty, and the blankets have grown into the wall.
h~Whatever was poured away has collected here, and it has a pulse.
# sewer A 2
d~A builder's mark on the wall has been scratched out and moved.
d~Nine maps of these tunnels hang here, and no two of them show this room.
w~The water turns left here, and by the worn stones it used to turn right.
s~This tunnel is on no plan, and its bricks are new.
g~Somebody has begun a wall across the middle of this room, and left the tools.
b~There is a bed, a lamp, and forty bricks laid out to dry: he lives where he works.
h~Coats hang here on a row of pegs, all sizes, all from the street.
# sewer C 0
d~Eleven helmets hang on hooks, and the last hook is empty.
d~A radio lies here with its back off, where somebody tried to make one out of two.
w~The mud line on this wall is higher than your head, with hand prints in it.
s~Tally marks run up the wall, each one higher, as the water rose.
g~They tied their boot laces together here for a line, and it reached half way across.
b~Eleven bed rolls were laid out on the highest shelf, and there was room for nine.
h~Their work boat is tied here, dry, with a note under the seat.
# sewer C 1
d~Doors have been painted on the concrete, with numbers.
d~A school slate stands here, and the lesson on it is how to be quiet.
w~Somebody keeps carp in this water, and each has a name, on a little flag.
s~A line of lamps leads on, and each has a name on it.
g~A town meeting was held here: forty boxes in a ring, and one raised.
b~Curtains, carpets, a crib made from a dish: somebody lived well here, and left.
h~Forty rafts lie on the water, roped together, with gardens on them.
# sewer C 2
d~A maintenance unit lies here, taken apart by something without hands.
d~The paint has been eaten off this wall, as high as the damp goes.
w~The water is perfectly clear, and nothing that you know would live in it.
s~The wall is furry here, and the fur turns to your light.
g~Grey threads hang from the whole roof, each with a drop at the end.
b~Somebody slept here, and the shape is still in the bed, and it has grown.
h~The grey growth is thickest here, and it has made rooms.
# wreck A 0
d~Two lists hang here, for two watches that never spoke.
d~Every rule on the board has been voted on, and every vote was a tie.
w~They threw each other's things down here, by turns: boots, a fiddle, a wig.
g~A line is painted across the deck, and there is a knife on each side.
b~The hammocks are slung at the two ends of the deck, as far apart as the ropes allow.
h~The captain's door has been nailed shut, carefully, from outside.
# wreck A 1
d~A chart lies here with the rocks marked on it, in fresh ink.
d~A purse lies on the floor, cut open, with the coins of two countries in it.
w~She was holed from inside as well: there is an axe here, and a neat square cut.
g~A signal lamp was placed here, where only the shore could see it.
b~One sea chest was packed before she struck, and all the others were not.
h~The pilot's coat is here, and in it is the price.
# wreck A 2
d~Things were piled against the way in from inside, up to the roof.
d~Somebody shut himself in here with a ham, a gun and the log, and ate the ham.
w~The water is a foot lower than it was, and there are lip marks on the beam.
g~A crate has been opened, and the boards are bent outward.
b~The hammocks were cut down, all at one height, from below.
h~The crew's last fire was here, in the middle of a wooden room.
# wreck C 0
d~The notice on the wall says: STAY IN YOUR ROOMS. I AM SORRY.
d~Somebody taped a pillow over every speaker in here.
w~A sign over the taps says: THREE CUPS EACH. IT IS FOR THE BEST.
s~The doors along here were welded by a machine, very neatly.
g~Nine hundred chairs were turned to one wall here, for a film that never ended.
b~Every bed has a camera over it, and somebody hung a sock on each.
h~A line on the screen says: THEY WOULD HAVE TURNED ROUND.
# wreck C 1
d~The crew list has one name too many, in the same type.
d~Somebody practised the captain's signature here, over and over.
w~Somebody learned to shave here, from pictures taped up beside the tap.
s~Wet prints lead in from the outer door, and they have no heel.
g~The picture of the crew covers one wall, and one of the faces was stuck on later.
b~One bed was made so well that nobody can ever have slept in it.
h~The captain's chair is set for a longer back than any captain had.
# wreck C 2
d~A bowl of paper slips stands on a box, and one slip is marked.
d~The clocks were all set back by an hour, to make the air last.
w~They kept the last water for the children, and put a line on the cup.
s~The marked ones went this way; the scratches are on the far side of the door.
g~Tape on the floor divides this room into squares, one person to each, lying down.
b~They put the winners to bed here, tucked them in, and shut the door.
h~The last slip is pinned here, and it was a lie.
# prison A 0
d~Guards' coats lie in a heap here, buttons cut off.
d~An unpaid bill is nailed to the wall, and under it somebody has carved: US TOO.
w~They washed the numbers off their shirts here, and the water is still blue.
s~The keys were dropped along here one by one, by someone who enjoyed it.
g~A table is laid for guards and prisoners together, for one meal.
b~The guards and the prisoners swapped beds here, as a joke or a treaty.
h~Somebody has written THANK YOU on the wall, and somebody else has shot at it.
# prison A 1
d~A list of prisoners hangs here, and it skips a number.
d~Eleven spoons, eleven cups, eleven hooks, and a twelfth hook with nothing on it.
w~A twelfth towel hangs here; it is wet, and it is on no list.
s~A tray has been left at a door that is painted on the wall.
g~They were counted in here twice a day, and the sum on the wall never comes out.
b~One bed is bricked in, neatly, and the pillow was left outside.
h~The missing number is on the last key hook.
# prison A 2
d~A bowl of vinegar stands by the way in, to dip your money in.
d~The roll hangs here, called every day until it is nothing but crosses.
w~Buckets stand in a line towards the water, and the line stops half way.
s~A white cross is painted on this door, and on the next, and on the next.
g~The sick lay here in two rows, and somebody painted a sun on the roof for them.
b~Beds have been pushed together here, and there are flowers, long dead.
h~The last one alive wrote letters for everybody.
# prison C 0
d~A voice still calls names here, and waits after each.
d~Nine staff coats still hang here, and a machine has dusted them every night.
w~The showers run here every morning, for nobody, for exactly five minutes.
s~Trays of food stand in a line, one for every day, to the end of the hall.
g~The hour for walking still comes: the lights go up, and the music plays, for sixty.
b~The beds fold down here at night, and up in the morning, with whatever is in them.
h~On the wall chart every cell is marked SERVED.
# prison C 1
d~A bill of sale is taped to the wall; the people are on page two.
d~Everything in this room has a price tag, and one of the tags was round a wrist.
w~Somebody scrubbed the old firm's name off the tiles, and stopped half way through.
s~Arrows on the wall say TO THE NEW MANAGEMENT, and lead back to where you came in.
g~They held a vote here with shoes: left for stay, right for go.
b~The beds are stamped with a new number, over an old one, over an older one.
h~The owner's chair still has its plastic on.
# prison C 2
d~Someone has drawn a door on the floor, and it has a lock code in it.
d~Eighty little tunes are written on this wall, in notes, and three are ringed.
w~They practised here under the noise of the water: one tile is tapped smooth.
s~Every lock along here is open, and every lamp on it says that it is shut.
g~Eighty people stood here in exact rows; the marks of their heels remain.
b~The bed frames have been bent into one very long key.
h~The code on the last wall is long, and it is a song.
# cellar A 0
d~Good chairs stand on barrels here, to keep their feet dry.
d~A letter to the neighbours lies here, and explains the smell in four different ways.
w~A line of tar shows where they tried to hold the water back.
s~The cracks along here were stuffed with silk, a whole wedding dress of it.
g~Something pushed the bricks in from the river side, in a neat round hole.
b~The servants slept down here in the wet, on tables, and told nobody either.
h~The water stopped one hand below this door, and they listened to it every night.
# cellar A 1
d~Six aprons lie folded here, with six keys on top.
d~The kitchen list for that week is on the wall: AND A WHOLE SHEEP, AS ALWAYS.
w~One very large plate was washed here every day, and there is only one.
s~A bowl and a blanket lie outside a door that locks from this side.
g~A smith set hooks in this wall, too high and too thick for any ham.
b~Somebody slept across the door here, on the outside, with a stick.
h~The bowl by this door is a child's, and it is full.
# cellar A 2
d~Every wall here has been tapped, and marked with chalk.
d~Holes have been knocked in the plaster, lower and lower.
w~He drained this, dug in the mud, and filled it up again, to be fair.
s~He counted his steps here and wrote down the number, and each time it is another.
g~Forty barrels were emptied and put back, each with a note: NOT THIS ONE.
b~He slept in a different corner every night, and wrote down what the wall said.
h~He found it: the last hole is the right one, and he is in it.
# downtower A 0
d~Bread stands on a tray here, green, with a note: next floor soon.
d~The plaster was wet when somebody last walked by, and his elbow is in it.
w~A bucket hangs here on a rope from far above, with clean shirts in it.
s~A date is cut in the wall for every turn of the stair, and they get closer.
g~This was meant to be the last room: a table is set, with one glass used.
b~He slept here for a winter, and then dug on, under the bed.
h~The builder's boots stand by a hole, side by side.
# downtower A 1
d~The painted number of this floor has been changed four times.
d~There is a door here that opens on earth, and the earth is moving.
w~They dug down to water here once, and now the water is overhead.
s~There is dust on every step but one, and that one is new.
g~Cracks run round this room like the rings in a tree, and the newest is clean.
b~The bed is tied to the door with a rope now, and somebody checks the knot.
h~The stones here have no tool marks, and they are warm.
# downtower A 2
d~Two different hands have written on this wall, and the second corrects the first.
d~A prize hangs here in a frame, and the name on it has been cut out.
w~The master's notes were thrown in the water; someone fished them out, and marked the mistakes.
s~A rhyme is cut in the wall, to learn the stair by, and one line is burnt away.
g~A row of small desks stands here, and the best one is burnt.
b~Seven beds for pupils stand here, and one of them is chained to the wall.
h~The master's chair is here, turned to the wall, with a cap of paper on it.
# observatory A 0
d~A great number is written on the wall, underlined twice, and then crossed out.
d~The same patch of sky is drawn on forty sheets, and each has a new dot.
w~They looked for it in the water as well: a chair stands at the edge, and a net.
s~Somebody counted even the steps here, and wrote: AT LEAST THESE STAY.
g~A party was held in here for the last star, and nobody has cut the cake.
b~The curtains over these beds are nailed shut.
h~The last sheet is all one dot.
# observatory A 1
d~A chart lies here, of a town, with every window drawn.
d~A list of people is pinned up, with the hours they go to bed.
w~He could read lips by the end: what women said at a well is written on this wall.
s~A letter lies on every step, opened, read, and closed again with new wax.
g~A model of the valley stands in here, house by house, and all the roofs lift off.
b~Four hundred pages about other people's suppers lie under one mattress.
h~The chair by the great eye is worn, and it faces down.
# observatory A 2
d~The writing on the wall runs on, over the door and back.
d~Twelve cups of cold black drink stand on the floor, and the thirteenth is warm.
w~Twelve faces were held under this water, to stay awake, and the edge shows it.
s~They walked up and down here all night in felt shoes, and wore a gutter in the stone.
g~A gong hangs here, to keep the rest awake, and it is dented by a head.
b~Beds are piled against the wall here; the blankets were never used.
h~They all looked through it in one night, by turns, and each wrote down one word.
# observatory C 0
d~The staff list has one name cut out, everywhere it appears.
d~Every mug on this shelf has a name on it, and one is turned to the wall.
w~Somebody wrote the reply on the mirror here, and it comes back in the steam.
s~A line of paper runs down the hall, with one word ringed on it.
g~Every screen in here is dark, except for two words: NOT YOU.
b~A camp bed stands here for the night watch, and a chair is wedged against it.
h~The reply is written on the wall here: a long number, and COME UP.
# observatory C 1
d~The visitors' book has forty names in one evening.
d~A price list is taped up here: WHISPERS, TEARS, LAST WORDS.
w~Somebody pushed miles of tape down the drain here, and it has all come up again.
s~They came in this way, and they were polite: forty pairs of shoes stand along the wall.
g~They sat down in here and listened to themselves: there is a wet handkerchief on every chair.
b~Nobody slept here afterwards: the bed is made, and there is a hammer in it.
h~One tape was not found; its box is here, and its label says YOURS.
# observatory C 2
d~Yesterday's log is here, and it describes you, roughly.
d~A sum on the wall has been corrected in red, with a date from next week.
w~The floor is wet from a leak that begins on Friday, by the note on it.
s~A sign says MIND YOUR HEAD, and you have just hit it.
g~All the lamps in here were changed yesterday, says a card, and they are thick with dust.
b~The bed here is still warm, and there is a note on it: SORRY, I WOKE EARLY.
h~The last page of the log is blank, and the ink is wet.
# archive A 0
d~A book lies open here; one line has been scraped off and written again, in a kinder hand.
d~A map hangs here with your own town on it, and the river is on the wrong side.
w~The bad pages were soaked until they were blank, and hung up here to be used again.
s~The signs here have been corrected, and two of them now point at each other.
g~Nine thousand books stand here, and every one of them now ends well.
b~Somebody slept beside his work here, and the wall over the bed has been corrected too.
h~A pen, a knife and a pot of ink lie ready beside the oldest shelf.
# archive A 1
d~The door frame is black, and the bucket beside it is full.
d~Burnt pages were ironed flat here, one by one, and none of them can be read.
w~They came here for water with whatever would hold it: hats, jugs, one hollow globe.
s~Someone carried books out this way in their arms, and went back, and went back.
g~The roof beams are burnt to points, and wet books were shelved again under them.
b~Somebody lay here afterwards and coughed: there is soot on the pillow.
h~A reader sits here, quite black, with a finger on the line.
# archive A 2
d~Chalk arrows cover the floor here, in eleven colours.
d~Somebody took down every book in this room, shook it, and put it back by size.
w~One of them looked down there as well: a rope is tied here, and it is still tight.
s~A string has been laid along the way here, and it ends in a cut.
g~Ladders stand against every wall, and under the tallest lie broken spectacles.
b~Eleven hats hang over one bed, in the order they came.
h~All eleven colours meet in this room.
# archive C 0
d~Every sign in this hall has been put in order by length.
d~The staff photographs hang here, sorted by the size of the ears.
w~The soaps have been set out here from dark to light, and so has the dust.
s~Everything that stood in the way here was pressed flat, and stacked.
g~A desk is set exactly in the middle of the room, with a note: BETTER.
b~The beds here were pushed together and squared, with somebody still in one.
h~Nine people sit along the wall here, in order of height, and they are only clothes.
# archive C 1
d~A price list is taped up here: birthdays, weddings, last words.
d~A woman's voice laughs in the wall here, the same laugh, again.
w~Somebody stood here and cried, and washed, and sold that as well: the tag is still on.
s~SOLD is written on the floor every few steps, with a year.
g~Whole rows stand empty here, still labelled: FIRST SNOW, MY DOG, THAT EVENING.
b~A child's night light still burns here, and there is a price on it.
h~The last day on the shelf is unsold, because it was not a good one.
# archive C 2
d~Two of every chair stand here, back to back.
d~A note says: IF YOU MEET ME, I AM THE OTHER ONE.
w~The mirror was taken down here, and a second basin set in its place, facing the first.
s~The same scratch is on both walls here, at the same height, in the same place.
g~Every cabinet has a twin across the aisle, and one of each pair is cold.
b~Two beds stand here, with the same dent in the same pillow.
h~The tank has the shape of a hand on it, from inside.
# foundry A 0
d~A crate stands ready with a lord's name on it, and dust to the lid.
d~Nine reminders are nailed to the wall, each politer than the last.
w~A test piece lies at the bottom of the water: a hand, as long as a door.
s~The way was widened here for something large, and it never came through.
g~They cast something here in twelve pieces, each marked with a number.
b~The men slept by the work that month, and drew it on the wall: a giant, sitting down.
h~Eleven pieces are fitted together here, and it is nearly a person.
# foundry A 1
d~A row of hats hangs here, scorched on one side.
d~The book of accidents lies open, and under CAUSE somebody has written: HASTE.
w~They came here with their hands, all at once, and the rim is bent.
s~A pair of boots has melted to the floor here, one step apart, pointing away.
g~A wide shining patch covers part of the floor, and there is a boot in it.
b~Somebody lay here for a long time, with his face to the cool wall.
h~The mould was sealed, and there is knocking worn into the inside.
# foundry A 2
d~Each of them left a glove on this rail, so that nobody could say who began it.
d~The clock was stopped with a hammer, and the hammer hangs beside it.
w~Buckets stand in a chain from the water to the door.
s~Sand was carried through here by the sack, and they did not stop to sweep.
g~They signed the wall in soot here, in a ring, so that no name comes first.
b~They lay down here afterwards in wet clothes, and for once slept until noon.
h~What they wanted to stop is still in the furnace, half made.
# foundry C 0
d~Boxes of the same part fill the room, to the roof, and through it.
d~A counter on the wall has gone back to zero so often that it has worn a groove.
w~The water has gone round so many times that it is as thick as milk.
s~Small parts have rolled down here for years, and you wade through them.
g~The line has begun to use the building for metal; a wall is gone.
b~A bed was lifted here, measured, and returned as three hundred small parts.
h~The next thing on the line is a door, and it is this one.
# foundry C 1
d~A board of staff names hangs here, and the names have been changed for numbers.
d~The last human here kept a diary on the wall, in minutes.
w~There is one towel left on forty hooks, and a machine part hangs beside it to dry.
s~The arrows on the floor were painted for feet, and the new ones are for wheels.
g~Forty work places stand here, each with a chair pushed aside, and something bolted in front.
b~One bed was allowed here, behind the machines, and there is a rule pinned over it.
h~His jacket hangs on the machine that took his place.
# foundry C 2
d~The order screen shows a drawing with no size and no name.
d~Test pieces lie here: a finger, an ear, a very good smile.
w~Something was rinsed here, again and again, and left pink dust in the drain.
s~A track of small wet feet begins here, in the middle of the floor.
g~Everyone who worked here was measured: the outlines are on the wall, life size.
b~A bed was made here for something that has never been tired.
h~The mould at the end is open, and empty, and still hot.
# vault A 0
d~Plaster dust lies here in a line, where a wall was once thinner.
d~A picnic was eaten here, at leisure, by five people.
w~They cooled the wine here, and left the bottle, with a remark about the year.
s~The lock on this door has a hinge in its back, fitted by the man who sold it.
g~The ribbon for the opening is still up in this room, and somebody has stepped over it.
b~They had a nap here, all five, in the guards' own beds.
h~Five signatures are scratched inside the last door, very proud.
# vault A 1
d~Somebody has tried numbers on this wall, thousands of them, in order.
d~A doctor's bill lies here, and a priest's, and both were paid late.
w~They even tried the number of drops in a minute: it is written beside the drip.
s~Four men sat here for a month, by the crumbs, and did not speak.
g~His portrait hangs with its face to the wall, as if he were only sulking.
b~A bed stands here, beside a door, and a hundred burnt matches.
h~The number was a birthday: the cake is in here, with the candles counted wrong.
# vault A 2
d~The guards' orders here have only one line: DO NOT ANSWER IT.
d~The bars in here are on the wrong side.
w~Holy water, salt water, plain water: three jars stand here, all empty.
s~Chalk lines cross the way here, one after the other, and the last is smudged from within.
g~Chains lie on the floor in here, thick as a leg, and they were not broken but undone.
b~The guards slept in here with wax in their ears, and the wax is still in a dish.
h~Dust lies thick on the inside of the door, and the handle is clean.
# vault C 0
d~Bundles of notes have been used to stop a draught.
d~Nine years of wages lie here in envelopes, each opened, counted and sealed again.
w~Somebody washed the money here, ironed it, and hung it up by value.
s~One winter they papered this passage with money, and it is warmer for it.
g~The guards built a bed, a stove and a chapel out of money.
b~They slept on it here, and by the shape of it they slept badly.
h~The last guard's log ends: STILL NOBODY. STILL ALL OF IT.
# vault C 1
d~The cameras here have all been turned to face the wall, politely.
d~A thank-you card stands on the shelf, signed by a left hand.
w~A great deal of fine grey dust was rinsed off here, and the towel is folded.
s~Somebody laid a carpet along here, to save the floor from the trolley.
g~The hole in this floor is round, and its edge is as smooth as glass.
b~They took a short rest here, and paid for the coffee.
h~A receipt lies in the vault, filled in properly, for everything.
# vault C 2
d~The counter over the door says 7. You see no seven.
d~Seven coffee cups stand here, and an eighth, much older, on a pipe near the roof.
w~Eight toothbrushes stand here in eight glasses, and one is as dry as bone.
s~The dust here has one set of prints in it, and they go on up the wall.
g~The guards slept back to back in here, and counted aloud, and the tape is still running.
b~There are seven beds here, and an eighth place, high up, worn smooth.
h~The counter here says 2, and you came alone.
# station C 0
d~The board shows one train, delayed, by a number with too many noughts.
d~A crossword was finished here, and another drawn by hand, and another.
w~They caught the drip in hats: forty hats stand in a row, all full.
s~Somebody tried to dig out here with a sign, a shoe and a ticket punch.
g~People have slept here in rows, with their tickets in their hands.
b~Couples moved into the compartments here, with names on the doors, and a knocker.
h~The train is here; it arrived after all, from the wrong direction.
# station C 1
d~Someone has gone on writing the staff rota, every week.
d~A birthday was held here, with paper hats, not long ago.
w~Nine tooth mugs stand over the sink, and seven of them are dry.
s~The tiles were washed this morning as far as here, and the bucket is still warm.
g~The lost umbrellas were made into one great tent here, with a rug and a lamp.
b~The seats in here are brushed, with a card on each for somebody who did not come.
h~The station master's cap hangs here, brushed.
# station C 2
d~A sign gives the next stop in letters you do not know.
d~A ticket lies here, punched in the shape of a small hand with six fingers.
w~Warm water runs in from the other tunnel, and it smells of somebody's cooking.
s~The tiles stop here, and the wall goes on in black glass.
g~Two clocks hang here side by side, ours and another, and the other has eleven hours.
b~Something too long to sit has lain along a whole row of seats, and been comfortable.
h~The rails go on through the end wall, and they shine.
# laboratory C 0
d~The door on this side has the same number as the door on that side.
d~A chair, a lamp and a form: HOW DO YOU FEEL, asked nine hundred times.
w~The water tastes of mint on one day in two, and a chart on the wall explains why.
s~There is a mirror at each end of this passage, and a chair behind each mirror.
g~Two groups ate in this room, at two tables, and each took notes on the other.
b~Every bed has a chart at its foot, signed by whoever lay in the next bed.
h~Behind the glass there is another room of people taking notes, all dead.
# laboratory C 1
d~A plant has grown through its pot, its desk and the floor.
d~A skeleton here has a new, pink, living hand.
w~The drain is full of hair, nails and teeth, all of them healthy.
s~The walls have grown a little closer here, and they are warm.
g~A wooden table stands in here, in full leaf, and one of its legs has taken root.
b~The beds were made longer, and then wider, and then somebody took out the wall.
h~Everything in the last room is healthy, and there is far too much of it.
# laboratory C 2
d~The word VOLUNTEER on this wall is a new sign over an old one.
d~Coats of the staff hang on the hooks for the patients.
w~A line of gowns hangs here to dry, and the last has a badge on it: DIRECTOR.
s~The arrows for visitors and the arrows for patients were painted over, into one.
g~They drew straws in this room, and the short one is still on the table, cut short.
b~The beds are numbered, and the last three numbers are in the doctors' own writing.
h~The last file is of the last doctor, in her own hand.
# coldsleep C 0
d~A list on the wall gives each sleeper a number, from most to least.
d~One bill was sent nine times to the same address, and stamped at last: NEXT.
w~The pipes were cut and joined again, so that the warm water goes to fewer and fewer.
s~Trolleys stand in a line along here, covered, all going one way.
g~Half of the machines in here were switched off, with a small ribbon on each.
b~Empty beds stand here with their names still on them.
h~The list ends in this room; the first name is the doctor's own.
# coldsleep C 1
d~Calendars hang here in a row, one for every year, all marked.
d~Newspapers lie here in a tied pile, and the one on top says: PEACE.
w~Baths were run here, kept warm, and run again, for a morning that was always next week.
s~Flags were hung along here for a great day, and the moths have had them.
g~A speech of welcome lies ready here on a stand, with the word TODAY crossed out.
b~Flowers were laid at one bed each spring; the newest are grey.
h~The order to wake everyone lies here, signed, in an envelope never opened.
# coldsleep C 2
d~A table is set for two, and one of the two is a picture.
d~A whole library was written here by hand, on the backs of medical forms.
w~Somebody put goldfish in the basin here, and a small sign: DO NOT WAKE.
s~A running track is marked along here, with times, and the times get worse.
g~Somebody plays both sides of a ball game in here, keeps the score, and cheats.
b~Somebody has drawn moustaches on forty glass lids.
h~The lid here is lifted, and the blanket is folded with care.
# mall C 0
d~Lines of shopping bags wait by the wall, in order, with numbers.
d~The voice in the ceiling says REMAIN CALM, and somebody has shot at it, and missed.
w~There is a wash day here: a line, a rota, and eleven sizes of children's socks.
s~An arrow says EXIT, and the floor is worn along it, both ways, by the same people.
g~The shops were divided up here: tape on the floor, and flags.
b~Whole families have beds in the shop windows here, with the blinds down.
h~The last manager lived up here, and still gave out badges.
# mall C 1
d~One shoe, one shoe, a pram, one shoe.
d~A till stands open here, with somebody's change still counted out in the tray.
w~The taps were left running for years, and have worn holes in the basins.
s~They went through here six abreast, and the wall still shows how high their buttons were.
g~All the mirrors in here are turned to the wall.
b~Nobody came back for the coats, and something has made a bed of them.
h~The thing they ran from left no mark at all, except here: a very clean floor.
# mall C 2
d~A guard's round is worn into the tiles, corner to corner.
d~The guard has mended things: a tap, a doll, a pigeon's wing.
w~His uniform shirt hangs here, washed as thin as paper, with all its badges on.
s~He has greeted the same dummy here every day, and worn a polite hollow in the floor.
g~He has set out chairs for nine hundred, and sits in a different one each night.
b~His bed is here, made like a soldier's, with a teddy bear under the blanket.
h~His chair is here, facing the beans.`;
  // which rooms are which (all the others are dry rooms, d); in the rooms after x nothing is marked
  X.sort = `
w~drip spring curtain longroom fishstore byre brine washing wellroom drain wetstair pumproom mainchannel sluice smugglers sieve bilge quench pumps washroom filterhall chempit
s~squeeze crawlway wind robbers shafthead flintrun blueway icestair rootstair fans warmshaft reeds sledgeway processional cartway orechute cellrow turnstair liftcage ventshaft staircore cablecrawl escapepods laserhall tunnel
g~drum feast gravboat corbel chipfloor props spoil bearbeds crack frozenbeast hanging cellwall saltfolk firebowl choir winchroom crusher gundeck hold yard barrels glassroom stacks planets weights copyroom burntwing castfloor patterns bellows slagpit depositrow cage serverrow cargobay engineroom taperobot shredder rollers printhall tickethall platform specimens foodcourt arcade cinema carpark
b~sleepers hearth frozencamp leafbed nursery bunkroom hammocks sleepers2 podcells thawroom stalled
x~hole mantrap`;
  // rooms the kinds above ask for, and nobody else
  X.rooms += `
stonering~Stone Ring~2~open air, and wind in grass~flat stone|stone,lid|The flat stone turns on a round pebble.|Turn it back from below, and nobody sees that it was moved.|block|Strength 10~shadow line|shadow,line|At noon one shadow falls on a cut in the ground.|Dig there: they buried the first gift.|find|Insight 10~hand print|seventh stone,print|A hand in red clay shines on the seventh stone, still wet.|Put your palm on it: whoever comes up the path takes you for the one they expect.|calm!~humming stones|notes,hum|The stones hum in the wind, each with its own note.|Stand where the tune breaks: there the ground is hollow.|find
> Seven tall stones stand round a flat one, and the flat one moves.
> The ring is open to the sky, and the steps begin under your feet.
> Sheep lie in the ring out of the wind, and get up one by one for you.
> Each stone is taller than the last, and the seventh has a fresh hand print on it.
> The grass in the ring is short and soft, and no tool has touched it.
> The stones hum a little in the wind, seven notes, nearly a tune.
templesteps~Temple Steps~2~old wax, and daylight~lamp brackets|lamps,lamp|One bracket turns in the wall.|Turn it down, and a side panel sighs open.|open|Insight 15~worn step|step,steps|The fifth step sounds hollow.|Step on it, and something below answers with a knock.|noise~beggars' bowls|bowls,bowl|Each of the beggars' bowls has a name cut in it, and one name is crossed out.|Put a coin in one, and sit down behind it: nobody who passes will look at your face.|cover!~stone sleeve|sleeve,lizard|One stone figure has a hollow sleeve, and a lizard lives in it.|Reach in past the lizard: there is a ring on a chain, and somewhere a weight goes down.|open!
> Broad steps go down between lamps that have not been lit for years.
> Two stone figures hold up the doorway, and neither has a face.
> Beggars' bowls stand on the lowest step, eleven of them in a row, with no beggars.
> A lizard sits on one stone hand, in the warmth, and goes into the sleeve.
> Old wax runs down the steps in frozen streams: white, yellow, red.
> Somebody has put a hat on one of the stone figures, and a scarf on the other.
robing~Robing Room~1~wool, and incense~robes|robe,clothes|There is a robe in your size.|Wear it, and those who pray here greet you before they look.|calm|Charisma 10~covered mirror|mirror,cloth|The cloth is pinned at all four corners.|Behind the mirror is a key hole, and somebody's eye was once at it.|warn~robe pockets|pockets,flask|The pockets are full of small things that nobody should have in a temple.|The flask is good for two swallows, and a great deal of courage.|heal!~open hem|hem,needle|One robe lies on the bench with its hem open, and the needle ready.|A paper is folded into the hem: somebody meant to walk out with it.|find
> Robes hang in a row, long, grey, and lighter than they look.
> A bench, a row of pegs, a mirror covered with a cloth.
> One robe is still swinging on its peg.
> The pockets of the robes hold what pockets hold: string, seeds, a very small flask.
> Someone was sewing a hem, and stuck the needle in the bench, to go on tomorrow.
> The smallest robe would fit a child, and it has been let down three times.
washing~Washing Pool~0~herbs, and clean water~shallow pool|pool,water|The water is a hand deep, and moves.|It hides your smell and your prints.|calm~drain stone|plug,stone|A round stone sits in a round hole.|Lift it, and the pool goes down with a long loud groan.|noise|Strength 10~row of boots|boots,shoes|Eleven pairs of boots stand along the wall.|One pair is your size, and much quieter than yours.|find~wet footprints|footprints,prints|Bare wet prints lead away from the pool.|Walk in them exactly, and you miss the two stones that they stepped round.|warn!
> A long shallow pool lies across the way, and you must walk through it.
> You take off your boots without being asked; the floor is that clean.
> Wet footprints go out on the far side, bare, and they dry as you watch.
> A row of boots stands along the wall, toes to the wall, and nobody came back for them.
> The water has an oily skin and a smell of herbs, and it stings your cuts clean.
> Your face looks up at you from the pool, and it looks tired.
processional~Long Walk~0~steps that may be your own~stone feet|feet,footprints|One pair of feet points at the wall.|Stand in them and push.|open|Insight 10~wall sockets|sockets,holes|Holes for {lights} run along the wall, a step apart.|A pole across two of them trips a runner.|block~carved people|walkers,carving|The people on the walls walk out, with their heads down.|One looks back: behind his shoulder there is a finger's width of dark, and a draught.|open!~gentle slope|slope,floor|The floor runs downhill, though it looks flat.|Pour out a little water: it turns aside at one stone, and so should you.|warn!
> The passage bends just enough that you never see the end of it.
> Stone feet are cut in the floor, one before the other, for you to stand in.
> Carved people walk along both walls, and all of them are going the other way.
> A light goes ahead of you behind the bend, at your speed, and it is your own.
> The floor slopes so gently that you do not notice until your knees tell you.
> Someone scattered petals down the middle, and they crackle.
choir~Choir~0~a whisper that comes back~stone seats|seats,seat|One seat tips forward.|There is a book, a flask and a pillow in it.|find~song wall|wall,echo|The wall throws every sound across to the other side.|Sing one note, and they will look in the wrong place.|noise|Charisma 10~yawning faces|faces,arm rests|Every arm rest is a small yawning face, except one that keeps its mouth shut.|Open it with your thumb, and the seat beside it slides away.|open!~music book|book,notes|A music book as tall as a child stands open in the middle.|Close it and hold it up: its boards stop a blow, and it was never better used.|cover!
> Stone seats rise on two sides, and the lowest whisper goes round the room.
> Forty seats face forty seats, and dust sits in all of them.
> The arm rests are carved as small faces, and every face is yawning.
> You clear your throat, and eighty empty seats clear theirs.
> A book of music stands in the middle, with notes as big as fists.
> Cold comes down from the roof in here, and gathers at your ankles.
oilstore~Oil Store~0~lamp oil~oil jars|oil,jars,jar|Nine are full.|Tip one, and the stair below is a slide; light it, and it is a wall.|harm|Agility 10~sand bed|sand|The sand round the jars is dry and deep, and there is a shovel in it.|It puts out what the oil begins.|calm~angry seal|seal,face|One seal is pressed with a scowling face, and all the others with a flower.|There is no oil under it but honey, and something laid in the honey to keep.|find!~ready saucer|saucer,wick|The wick in the ready saucer is new, and the oil is full to the brim.|Light it: it burns for a whole day, however you tilt it.|light
> Tall jars of lamp oil stand in sand, each with a wax seal.
> The smell of old oil is thick here, and the floor is dark with it.
> A wick floats in a saucer by the door, unlit, ready for whoever comes first.
> The jars stand shoulder to shoulder, like a crowd that was told to wait.
> One of the seals shows a face, and it is not pleased.
> Oil has crept up the wall over the years, and drawn the map of somewhere.
masks~Hall of Masks~0~a smell of old breath~masks|mask,faces|One mask is worn thin inside.|Put it on: those who serve this place kneel first and think second.|calm|Charisma 15~empty peg|peg,hook|The empty peg is shiny, and the wood round it is worn in a ring.|A strip of wall turns with it.|open~smallest mask|small mask|The smallest mask is the only one that does not laugh.|Look through its eyes: one painted wall is not painted, and there is a door.|open!~fallen mask|mask on the floor|One mask lies on the floor, face up, as if it listened.|Speak behind it: the voice is not yours, and those who serve here know whose it is.|noise!
> A hundred masks look at you from the walls, and one peg is empty.
> Faces of wood and clay hang here, and no two of them agree.
> All the masks are laughing, except the smallest, and it looks at the way out.
> A mask drops from its peg behind you, and lands face up.
> The wood smells of the breath of many people, old and a little sour.
> Some of the masks have real hair, and some have real teeth.
confession~Listening Booth~0~a smell of mint~hole|grille,wall|The hole is at the height of your ear.|Speak through it, and your voice comes out by the altar.|noise~seat box|seat,box|The seat lifts.|They wrote down what they heard, and here it is.|tell~price of sins|list,prices|A list by the hole gives a price for everything that a person can do.|One line is rubbed out, and it was the dearest: the wall behind it is hollow.|find!~drawn curtain|curtain,other box|Two shoes show under the drawn curtain, and there is nobody in them.|Sit behind it and say nothing: sooner or later somebody comes in, and tells you.|bait!
> Two small stone boxes share a wall with a hole in it.
> You sit on one side, and somebody once sat on the other.
> The stone is worn by knees on this side, and on the other by somebody's elbow.
> A breath of air comes through the hole, with a smell of mint.
> A list is scratched by the hole: what you did, how often, and what it costs.
> The curtain is drawn across the other box, and it hangs very still.
firebowl~Fire Bowl~1~warm ash~bowl|fire,ash|There are coals under the ash.|Feed it, and the room is bright, and everybody knows.|light~fire irons|poles,hooks|Two long poles with hooks stand by the bowl.|They tip it, if you want fire on the floor.|harm|Strength 15~thing in the ash|unburnt thing,whistle|Something in the ash did not burn, and it has two round holes like eyes.|Rake it out: it is a clay whistle, and the fire has only made it louder.|find!~charcoal faces|drawings,face|One face is drawn on the wall again and again, by different hands.|Show the drawing to the old people outside, and they stop talking.|tell!
> A stone bowl as wide as a hut stands in the middle, and the ash is warm.
> A fire burned here day and night, and the roof is black and shining.
> One thread of smoke still goes up from the bowl, straight as a staff.
> Somebody threw in something that would not burn, and it looks back at you from the ash.
> The floor round the bowl is cracked by heat into the shape of a flower.
> Charcoal drawings cover the wall as high as an arm goes, all of the same face.
altar~Altar Room~1~a quiet that somebody keeps~altar stone|altar,stone|There is a hollow in the top, the size of two hands.|Put something you care about in it, and the watchers let you speak.|calm|Conviction 10~hanging {chain}|{plainchain},line|A {chain} comes down through the roof.|Pull it, and the whole temple hears that you are here.|noise~low door|door,panel|A low door behind the stone has no handle.|It opens to somebody on their knees.|open~wrapped gift|gift,leaf|The leaf round the gift is fresh, and tied with one long hair.|It is a mouse: let it go, and it runs for the only hole in the room.|tell!~broom|sweeper|The broom is worn down on the left side, and an apron hangs on its handle.|Sweep, and whoever comes in sees a servant, and looks past you.|cover!
> The last room is low and wide, and a stone waits in the middle.
> Every wall in this place points at one waist-high stone.
> A gift lies on the stone already, wrapped in a leaf, and it moves.
> The room is swept, the stone is washed, and a broom stands in the corner.
> It is so quiet that your own thoughts sound rude.
> Small lights stand in the floor round the stone, and one goes out as you look.
lockers2~Coat Room~1~clean cotton, and a little fear~white coats|coats,coat|A badge is still clipped to one.|Wear it, and doors and people make a mistake.|calm|Charisma 10~moving pocket|pocket,mouse|A white mouse looks out at you.|It knows the way to the food, and it goes there now.|tell~largest coat|big coat,wide coat|The last coat is as wide as a wardrobe.|Two people fit in it, one on the shoulders of the other, and that has been done.|cover!~broken glasses|glasses,spectacles|In every pair of broken glasses the right lens has been kept clean.|Look through one: some of the words on the walls here are written for that.|tell!
> White coats hang in a row, with names, and one pocket is moving.
> Shoes under a bench, coats above it, and a sign about washing.
> The coats go from small to large, and the last would fit a wardrobe.
> Nine pairs of glasses lie on the shelf, all broken in the same way.
> The mirror has a line on it: IF YOU CAN READ THIS, STAND UP STRAIGHT.
> Someone hung a party dress among the coats, and never came back for it.`;
  // ---- who lives there now. id ~ eras ~ homes (* = any, - = any but) ~ beast kind ~ sizes ~ mind (1 people, 0 beast, i crawling, m machine) ~ one ~ many ~ how they eat ~ traces ~ the leader ~ greeting it takes ~ what it does to the rude ~ the place without them
  // [one/many] picks the form that fits the number; {S} is the group itself, "the cave hound" or "three cave hounds"
  X.tenants = `
hounds~FA~- drowned wreck archive~Prowler~Small,Large~0~cave hound~cave hounds~They hunt goats on the hill by night and drag them in before dawn.~Tufts of goat hair hang on the rough stone.|The wall is rubbed black at the height of a dog's shoulder.|A bone lies here, cracked for the marrow, still wet.|A hollow in the dust is still warm, and full of short grey hair.|Paw prints go once round this room, close to the wall, as a guard would walk.|Goat hoofs lie in a row here, each chewed to the same length.~the grey bitch~Sit down, and look at the floor.~She goes for the hand that points.~Without them the goats come down, and strip the hill to the rock.
bear~FA~painted icecave saltpit barrow rootmaze mine flintmine temple cellar~Juggernaut~Large,Colossal~0~cave bear~cave bears~They eat fish, roots and whatever freezes on the slope.~Something has scratched its back on this wall for years.|Fish bones lie here in a neat pile.|The air is thick with the smell of wet fur.|Something very large has slept in this corner, and pressed the gravel into a bowl.|Claw marks go up the wall in fives, to twice your height.|A whole tree stump was carried in here, and pulled apart for the ants.~the old bear~Leave food, and walk backwards.~It stands up, and there is suddenly less room.~Without them the hounds move in, and they do not stay on the hill.
boars~FA~rootmaze barrow saltpit cellar mine temple foundry painted flintmine~Charger~Small,Large~0~tusked boar~tusked boars~They root for bulbs above, and come in to sleep on them.~The earth is turned over here, a foot deep.|A tusk has cut a long white line in the wall.|You step in a wallow, still warm.|Somebody's whole store of roots was eaten here, and so was the basket.|Nine sets of very small hoof prints follow one large set, in a line.|A root as thick as your leg has been bitten through here.~the one-tusked sow~Make yourself wide, and stand quite still.~She runs at the first thing that moves.~Without them the roots grow back, and close the way in.
spiders~FAC~- wreck coldsleep~Ambusher~Small,Large~i~trapdoor spider~trapdoor spiders~They wait under a lid of earth for whatever walks over.~One round patch of floor is cleaner than the rest.|A thread runs along the skirting of the wall, tight as a string.|Empty skins hang here: rat, bird, something with a buckle.|A boot hangs from the roof on one thread, turning slowly.|Somebody's hat has been wound up in silk, with great care, and put by.|All the threads here run to one hole in the wall, and they tremble when you breathe.~the broad mother~Give her something living, and she lets you by.~She pulls the lid down over both of you.~Without them the rats have no master.
crabs~FA~drowned icecave wreck sewer cellar saltpit painted~Ambusher~Small,Large~i~slate-backed crab~slate-backed crabs~They pick the drowned things out of the mud.~Mud has been pushed up in little chimneys along the wall.|A stone here has eyes, and then it has not.|Shells lie in rows, sorted by size.|A fish has been cut up here, in equal pieces, by something without a knife.|A sandal stands at the mouth of a small hole, used as a door.|Wet marks run sideways over the floor, eight to a set.~the great blue crab~Drop a fish, and step over its line in the mud.~It takes hold, and it does not let go to think.~Without them the drowned things stay where they are, and smell.
rats~FAC~*~Scavenger~Tiny~0~swarm of rats~swarms of rats~They eat what everybody else leaves, and then everybody else.~Every loose edge in the room has been chewed.|Droppings lie on the floor like spilled rice.|You hear a hundred small feet stop at once.|A lump of fat has been eaten off its string, and the string as well.|A sleeping mat was taken away from here, one straw at a time, to a hole.|Every nut on this floor has a small round hole in it, and nothing inside.~the bald rat~Throw food to the left, and walk to the right.~The floor comes at you.~Without them there is nobody to eat the dead.
crows~FA~- wreck archive vault~Scavenger~Small~0~cave jackal~cave jackals~They follow the hunters home and eat behind them.~Small prints cross and cross again, always behind larger ones.|A stolen glove has been chewed to a rag here.|Something laughs, far off, and stops when you stop.|A bone was buried here, badly, and dug up, and buried again.|Somebody's pack was opened here by teeth, and only the food is gone.|One corner is wet and smells, and so is every other corner.~the lame jackal~Turn your back for a moment, and leave something behind.~It waits until you bleed.~Without them the big ones leave more meat, and it stinks.
goats~FA~saltpit barrow icecave painted temple mine downtower observatory flintmine rootmaze drowned~Herbivore~Small,Large~0~pale goat~pale goats~They lick salt from the walls and graze on the hill at dusk.~The walls are licked clean up to the height of your chest.|Hard droppings roll under your boots.|A horn lies here, and it is as long as your arm.|A cloak lies here, and one side of it has been eaten away, quite evenly.|White wool hangs on every sharp corner, at the height of your hip.|There is dung on a ledge here that is twice as high as you.~the horned nanny~Hold out salt on a flat hand.~She lowers her head, and the rest run through you.~Without them the hounds come down to the village.
elk~F~painted barrow icecave rootmaze saltpit temple~Herbivore~Large,Colossal~0~blind elk~blind elk~They graze on moss, and find it by the smell.~Moss has been torn off the stone in long strips.|A great antler has worn a groove in the roof.|Warm breath hangs in the air at the height of your face.|A shed antler lies here, and mice have begun on it.|The moss is cropped short on the left wall, and stands long on the right.|A smooth line runs along the stone, at the height of a soft nose.~the white elk~Hum, low, and keep humming.~It throws its head, and the roof loses a piece.~Without them the moss grows over the doors.
wasps~FAC~hive~Charger~Tiny~i~swarm of great wasps~swarms of great wasps~They fly out for meat at noon and bring it back in balls.~A ball of chewed meat is stuck to the wall.|The hum here is lower, and you feel it in your teeth.|Grey cells hang here, thin as leaves, and still damp.|Long strips have been scraped off the wood here, side by side, for paste.|A dead wasp lies here, as long as your foot, and two live ones are carrying it.|The wall is warm, and when you lay a hand on it, it hums.~the long wasp~Walk slowly, and breathe through your nose.~Every one of them turns to face you.~Without them the hill has more flies than air.
drones~FAC~hive~Juggernaut~Large~i~soldier of the hive~soldiers of the hive~They are fed by the workers, mouth to mouth, and never leave.~The wax on the floor is pressed flat by something heavy.|A leg lies here, jointed and hairy, as long as yours.|You smell something sharp, like cut apples.|Two deep dents in the wax show where something heavy has stood for years.|A guard's round is worn into the wax here: nine steps, a turn, nine steps.|A thick pole lies here, bitten through in one place, very cleanly.~the crowned soldier~Smell of the hive, and carry something in.~It puts its jaws round your chest, and asks nothing.~Without them the wasps would have the honey in a week.
workers~FAC~hive~Herbivore~Small~i~cat-sized worker bee~cat-sized worker bees~They bring in flowers from ten miles round.~Yellow dust lies thick along one side of the floor.|A petal as wide as your hand has been dropped here.|Small feet have polished a path on the wall.|One small flower is growing here, out of spilled yellow dust.|The floor has been polished here, and somebody has polished round a dropped shoe.|Drops of honey lie in a line across the floor, and they are a road sign.~the old forager~Stand still while they smell you.~They make a ball round you, and the ball is hot.~Without them not one tree here would bear.
moths~FAC~- foundry~Herbivore~Small,Large~i~cave moth~cave moths~They eat cloth, wax and old hide, and cannot bear a dark room.~Fine grey powder lies on every edge.|Something soft brushes your face, and goes.|A coat hangs here, and only the buttons are whole.|There are holes in your left sleeve that were not there this morning.|A row of fur cloaks hangs here, and there is no fur on them.|A husk as long as your arm hangs from the roof, split down the back, and empty.~the moon moth~Put out your light, and wait.~They put it out for you.~Without them the spiders would starve, and go looking.
raiders~F~*~Prowler~Small~1~raider~raiders~They take grain from the valley, and sleep where nobody follows.~A fire was made here with somebody's fence.|Grain is spilled on the floor, and swept to one side.|A row of pegs holds six hide cloaks, and four are wet.|The prints of a sheep and the prints of a man go round each other here, several times.|Sheep are counted on this wall, and the count goes down by one each night.|Somebody made a giant's footprint in the mud here, to frighten people, and got the toes wrong.~Red-Hand, who counts everything twice~Put your spear down first, and then sit.~They take your boots, and show you the hill.~Without them the next band moves in by the new moon.
night~F~*~Ambusher~Small~1~night walker~night walkers~They eat mushrooms, eels and what is left out for them.~Clay prints of bare feet go along the wall, never the middle.|A gift has been left on a ledge: three eels on a leaf.|There is no ash in this room, and no light was ever brought here.|Somebody has stopped a drip here with clay, so as to hear better.|A string of knots runs along the wall at hand height, and no two knots are alike.|Fish skins hang here to dry, in a place where no light has ever been.~the woman with clay eyes~Put out your light, and say so.~They let you walk on alone, which is worse.~Without them nobody keeps the deep doors shut.
exiles~F~*~Scavenger~Small~1~exile~exiles~They gather at night, and trade shells for what they cannot gather.~Someone has swept this floor with a branch.|A child's toy is drying by the wall.|Every bone here has been boiled at least twice.|Somebody has drawn a hut on the wall, and a dog, and smoke going up.|Nut shells lie in a heap here, and each was cracked twice, for what was left.|A line is scratched on the wall for every winter, and there are nine.~the cut-eared old man~Bring food, and let them see both hands.~They scatter, and take your pack along.~Without them the way in would be open to anyone.
guards_f~F~*~Juggernaut~Small,Large~1~keeper of the door~keepers of the door~Their clan leaves food at the mouth every seventh day.~The floor is sprinkled with white earth, and smoothed each day.|A great club stands in a stand made for it.|Food has been set out here on a clean leaf.|White earth is spread here, and a broom of twigs stands ready to spread it again.|A red line is drawn on the floor, and no dust has been trodden beyond it.|Two hollows are worn in the stone here, exactly as far apart as two feet.~the keeper with grey braids~Say why you came, in one breath.~They do not hit twice.~Without them the clan would send its sons to die here, for honour.
herders~F~*~Herbivore~Small~1~runaway~runaways~They live on nuts and fear, and set snares by the mouth.~Bundles stand by the door, tied and ready.|A baby has been here; there is dry moss and a rattle.|Somebody drew a map in the ash, and rubbed it out.|Somebody has stuffed a child's sandal with moss, to make it last.|A game of small stones was left here in the middle, with somebody winning.|Everything in this room stands nearer to the way out than it needs to.~the mother of four~Speak first, and speak softly.~They run, and leave the slow ones.~Without them nobody would tell the valley what the raiders did.
chargers_f~F~*~Charger~Small~1~oath-warrior~oath-warriors~They hunt boar with short spears, and give the first cut to the fire.~Teeth hang on a cord, and each has a mark on it.|The wall is chipped where something was thrown at it, daily.|Red clay has been mixed here in a skull.|A boar's skull hangs here, with a red hand print for each who struck it.|One round place on this wall is chipped white, and the floor is worn ten steps from it.|A spear stands in the roof, and nobody has written up whose it is.~Three-Teeth, who never sits~Answer the shout with a shout.~They come at a run.~Without them the boars would own the valley.
brigands~A~*~Prowler~Small~1~brigand~brigands~They stop wagons on the road and sell the flour back.~A sack of flour stands here, with a baker's mark on it.|Wet cloaks hang over the good furniture.|A knife game has left forty holes in the table.|A list of wagons is chalked up here, with a kind word about one of the drivers.|A travelling chest stands open, and the love letters in it have been given marks.|A wanted notice hangs here, and somebody has improved the nose.~Tall {N}, who was once a judge's clerk~Come with empty hands and a price.~They keep you, and write to your family.~Without them the toll goes back to the lord, and doubles.
smugglers~A~wreck sewer cellar mine vault downtower prison archive foundry temple~Ambusher~Small~1~smuggler~smugglers~They live on their own goods: salt fish, spirits and candles.~A rope is coiled here the way sailors do it.|The crates are marked as nails, and they smell of brandy.|Somebody has put felt under this door.|There is sand on this floor, and the sea is a long way off.|A crate here has a false bottom, and the false bottom has one too.|Every hinge in this room has been oiled, even on the boxes.~Quiet {N}, who has all his teeth~Say a price, and no names.~They nod, and the lamp goes out.~Without them the whole coast would have to pay the duty.
deserters~A~*~Charger~Small~1~deserter~deserters~They steal hens, and drill every morning for no reason.~Boots stand in a line, polished, with holes in them.|A flag is folded here, small, under a stone.|Hen feathers lie in a corner, swept up.|A battle is scratched on this floor, and one corner is marked: US, LEAVING.|Nine blankets hang here, squared and folded, and every one is full of holes.|An army drum stands in the corner, with a hen asleep in it.~the one-armed sergeant~Halt when they say halt.~They form a line, and it moves.~Without them nobody would have warned the farms last autumn.
goblins~A~*~Scavenger~Small~1~goblin~goblins~They gather what the road drops, and cook all of it.~Nine spoons hang on a string, all from different houses.|A stew stands here, and you do not look twice.|The lower half of the wall is covered with drawings, mostly of you people.|A street sign, a weather vane and a left boot have been planted here, and watered.|Everything in this room has a price on it, in buttons.|A trap for very small people stands here, with a very small cheese in it.~Mother Ninepins~Admire something they own.~They throw everything in reach, and then the pot.~Without them the road would be deep in rubbish by spring.
trolls~A~*~Juggernaut~Large~1~troll~trolls~They eat sheep whole, and pay for them, badly.~The door frame has been widened by somebody's shoulders.|A sheepskin lies here, inside out.|Somebody has mended a chair with a tree.|A bar of soap lies here, as big as a gravestone, and hardly used.|Nine front doors stand along this wall, kept as other people keep shells.|A very large sock hangs up to dry, and a grown man could sleep in it.~Uncle {N}~Speak up, and slowly, and say please.~Somebody picks you up, to see you better.~Without them the bridge above would have no one to mend it.
kobolds~A~*~Ambusher~Small~1~kobold~kobolds~They farm blind fish and white worms, and are proud of both.~Fresh earth lies by a hole the size of a dog.|A tin dish on a string hangs at the height of your shin.|Little lamps burn here, in rows, for nobody.|A sign at the height of your knee says: MIND YOUR HEAD.|The corners of this room have been finished with a small brush.|Nine buckets stand here in order of size, and the smallest has a name on it.~Foreman {N}~Praise the digging.~They pull a string.~Without them the whole hill would have fallen in long ago.
flock~A~temple cellar mine sewer archive observatory downtower barrow rootmaze prison foundry vault~Herbivore~Small~1~pilgrim~pilgrims~They live on bread that the village thinks it is giving to the poor.~Candle stubs stand in a ring, still soft.|A grey thread leads from peg to peg, for those who walk blind.|Bread has been broken here in equal parts, and one part left.|Shoes stand in a ring here, all pointing inward, and nobody is in them.|A box for alms stands here, and in it lies one note: SORRY, I NEEDED IT.|Grey robes hang by the door in every size, and one of them would fit you.~Brother {N}, who sold his house for this~Wait until they have finished.~They sing, and somebody larger comes.~Without them the lamps go out, and somebody else takes the key.
company~A~*~Juggernaut~Small,Large~1~hired guard~hired guards~A cart brings bread, beer and wages, and the cart is late.~A page of rules is nailed here, with rude notes on it.|Good boots have gone this way, in step.|A month of empty bottles stands by the wall.|A rota is nailed up here, and one name does all the nights.|Somebody has counted the stones in this wall, and signed for them.|A helmet full of dried peas stands here, marked: PROPERTY OF THE COMPANY.~Captain {N}, who reads the contract aloud~Show a paper, any paper.~They follow the rules, and the rules are long.~Without them the owner would have to come and look for himself.
gang~C~*~Prowler~Small~1~ganger~gangers~They take a cut from every cart that crosses the district.~A tag is sprayed here, over an older one.|Noodle boxes stand in a tower, somebody's joke.|A line of bikes, one with the engine still warm.|A price list for shoes is sprayed on this wall, by size.|Six phones ring in one bag, each with a different song.|A school bag hangs here, with homework in it, and the homework is done.~{N}, who still wears a school tie~Say who sent you.~They take your shoes and film it.~Without them the next street moves in, and it is worse.
pickers~C~*~Scavenger~Small~1~scrap picker~scrap pickers~They sell copper by weight and live on canteen tins.~Every cable in the wall has been cut and drawn out.|Scrap lies in heaps: steel, copper, and something that blinks.|A handcart stands here with a sleeping child in it.|A lamp was taken to pieces here, and each piece has its own jar.|The day's copper price is chalked on the wall, with a sad face.|A row of dolls' eyes lies on a cloth, sorted by colour.~Aunt Volt~Trade something. Anything.~They pull the lights out, and leave with your bag.~Without them the machines would fill the place to the roof.
holdouts~C~*~Juggernaut~Small,Large~1~security guard~security guards~The food machine still knows their badges.~A checkpoint has been set up with three desks and a plant.|A rota on the wall has the same four names for nine years.|Armour stands on a hook, polished, much too large.|A visitors' book lies open here, with one word for each year: NONE.|The plant on this desk is plastic, and somebody has watered it.|Nine birthday cards stand on a shelf, all from the same four people.~Old {N}, nine years without orders~Show a badge, any badge.~They read you your rights, all of them.~Without them the doors would open for everybody.
cutters~C~*~Charger~Small~1~blade racer~blade racers~They race for food stamps, and lose more than they win.~Black skid marks run up the wall and on to the ceiling.|A score is painted here, and nobody has passed nine.|Broken wheels hang on wires like fruit.|A helmet lies here, split, with a flower in it.|Tyre marks go straight up to this wall, and there is no dent in it.|The rules of the race are on the wall, and there is one: DO NOT STOP.~Nine, who has never lost~Bet something.~They start their engines.~Without them the tunnels would be quiet, and something likes quiet.
family~C~*~Herbivore~Small~1~squatter~squatters~They grow mushrooms under a stolen lamp.~Washing hangs across the hall, small sizes.|A stolen lamp shines on a tray of soil.|Someone has painted flowers round the socket.|Heights are marked on this door frame, with names, and one mark is quite new.|Somebody has painted a window on this wall, with weather in it.|A mat with the word HOME on it lies here, and it was beaten today.~Mister {N}, who was an engineer~Keep your voice down; the baby is asleep.~They lock the door, and you were on the wrong side.~Without them the pumps would stop, and the street would find out why.
tapers~C~*~Ambusher~Small~1~wire-head~wire-heads~They live on sugar and current.~Thin wires run over the floor to a dark corner.|Empty sugar bags lie under a chair with straps.|All the lights here blink together, like breathing.|A chair with straps stands here, and somebody has made a cushion for it.|Somebody has written down a whole song, and it is all ones and noughts.|A line of sugar lumps leads round the corner, one to each step.~the Host, who speaks through all of them~Let them finish the song.~They unplug, and you see their eyes.~Without them the lights here would go out for good.
labdogs~C~*~Prowler~Small,Large~0~lab hound~lab hounds~They open tins with their teeth, and rats without.~Steel bowls lie here, bitten through.|A number is tattooed on a tuft of skin and hair.|The door is scratched at the height of the handle, and the handle is wet.|A dog lead hangs on a hook here, chewed through, and hung up again.|A star chart for good dogs hangs on this wall, and Number Four has none.|A bowl stands here with a photograph in front of it, of a hand.~Number Four~Say SIT, in a tired voice.~She counts to three, and you hear her do it.~Without them the rats would reach the wires.
loaders~C~*~Charger~Large,Colossal~m~loading machine~loading machines~They charge at a wall socket that nobody thought to turn off.~Two dents show in the wall at the height of a fork.|Oil drips lead across the floor in a perfectly straight line.|Crates are stacked here with love, and one has a leg in it.|Yellow lines mark this floor, and one of them goes on up the wall.|A bed has been stacked here between two crates, neatly, with the slippers on top.|A crate stands here with THIS WAY UP on all six sides.~Unit One~Stand on the yellow line.~It reads you as a crate.~Without them nothing here would ever be moved, and the way would close.
sentry~C~*~Juggernaut~Large,Colossal~m~old guard machine~old guard machines~They draw their power from the building, and are always full.~A track is worn in the concrete, round and round.|Small round holes run across the wall in a tidy row.|A red dot crosses the floor, and stops.|Dust lies deep here, except on one track, a foot wide, round and round.|A sign says THANK YOU FOR YOUR PATIENCE, and there are nine holes in it.|A cat has slept inside the track of the guard here, for years, unharmed.~the Gatekeeper~Stand still, and give it a number.~It counts down aloud.~Without them the district would have come in and lived here.
eels~C~sewer foundry station laboratory prison wreck vault archive mall coldsleep observatory~Ambusher~Small,Large~i~cable eel~cable eels~They sleep on live wires and eat what comes to see why the light went.~The cables here are wet, and one has a pulse.|A lamp goes dim as you pass it, then bright.|Slime runs along the pipe, still blue at the edges.|A rubber boot stands here, alone, and the sole has melted.|Every plug on this wall has been pulled out, and sucked clean.|A lamp burns here that is connected to nothing you can see.~the long eel~Throw it a battery.~The lights go out, and then your legs do.~Without them the power bill would find somebody.
movers~C~*~Herbivore~Small~m~cleaning machine~cleaning machines~They charge under the stairs, and empty themselves outside.~The floor is wet, and smells of lemons.|A small yellow sign warns you about the floor.|One clean line runs through years of dirt.|Somebody has mopped round a skeleton here, every day, very politely.|A feather duster stands in a glass of water, like a flower.|A bin here is labelled: THINGS THAT WERE STILL MOVING.~Number Eleven, who has opinions~Lift your feet.~They all stop, and call somebody.~Without them you would see what is under the shine.
gulls~C~*~Scavenger~Small~0~grey gull~grey gulls~They come in by the vents and eat from the bins.~Feathers, wrappers and one small bone lie here.|White streaks run down every pipe.|A nest is built of cable ties and hair.|Somebody's lunch box has been opened here from the wrong side.|A sign says DO NOT FEED, and something has eaten the rest of the sign.|The floor is white here, and it is not paint.~the gull with one eye~Drop your lunch.~They go for the eyes first.~Without them the bins would walk.
raptors~C~*~Prowler~Small~m~feral drone~feral drones~They drink from the lamps and hunt what moves.~A lamp has been opened, neatly, with small claws.|Something clicks above you, three times, and moves.|Three small lights go out, one after another.|Photographs lie all over this floor, and they are all of this floor.|Small round holes go along the wall, and stop at the height of a head.|A nest is built here out of wire, and it is very well made.~the red drone~Do not look up.~It takes your picture, and then it takes aim.~Without them the moths would have the lamps.
centaurs~A~barrow foundry observatory rootmaze temple mine prison cellar downtower vault archive sewer hive saltpit icecave wreck~Charger~Small,Large~0~pit bull~pit bulls~Somebody still lowers hay to them on a hook.~The gate is bent outward, and there is hair on it.|Hay lies here, fresh, and it did not grow here.|The dung is a day old.|A gate post here has been rubbed as smooth as a table leg.|A red cloth hangs here, in two long pieces, and so does part of a coat.|Somebody has painted GOOD BOY on the wall, from a safe height.~the ringed bull~Hang your coat up, and stand beside it.~It comes, and it does not stop at you.~Without them the hay would stop, and the one who sends it would come down.`;
  // what each group is about when you come. D by day, N by night, M at a meal, Q in a quarrel, B the leader alone; after the kind of work: ! not the leader, + only when there are several. H when they suspect you, F when they have found you, L another leader
  X.habits = `
# hounds
D~sleeping~{S} [lies/lie] in a heap, one ear up.
D~mending~{S} [licks a cut/lick their cuts], slowly, and [does/do] not look at you.
N~passing~{S} [trots/trot] in from the hill and [shakes/shake] half a stream on to the floor.
N~listening~{S} [stands/stand] in the draught, nose up, reading the whole hill.
M~eating~{S} [gnaws/gnaw] a leg bone and [growls/growl] at the bone.
Q~quarrelling+~{S} [is/are] pulling at the same goat from two sides.
B~listening~{S} lies in the middle of the floor, and the others walk round her.
B~sleeping~{S} sleeps with her head on the way out, and nobody else dares to snore.
H~[One ear goes up, and it points/All the ears go up, and they point] at you.
F~{S} [comes/come] round behind you, low, and [does/do] not bark.
L~the one-eyed hound, who sees enough
L~the old mother hound, to whom they are all puppies
# bear
D~sleeping~{S} [sleeps/sleep], and the breath moves the dust at your feet.
D~mending~{S} [scratches/scratch] against a stone that is as tall as you.
N~digging~{S} [turns/turn] over rocks one after another, looking for grubs.
N~listening~{S} [stands/stand] in the way out, with [its nose/their noses] in the wind.
M~eating~{S} [peels/peel] the skin off a fish, as carefully as a gift.
Q~quarrelling~{S} [boxes/box] a hanging stone, and the stone is winning.
B~listening~{S} sits against the back wall like an old man, and looks at nothing.
H~{S} [lifts its head/lift their heads] and [breathes/breathe] in, once, for a long time.
F~{S} [stands/stand] up, and the roof turns out to be low.
L~the grey bear, who was here before the stairs
L~the one-eared bear, who won
# boars
D~digging~{S} [digs/dig] at the wall with short angry blows.
D~mending~{S} [rubs/rub] mud off on the door frame, and the frame moves.
N~sleeping~{S} [sleeps/sleep] on a heap of torn roots, and [kicks/kick] at a dream.
N~passing~{S} [comes/come] in from the fields with earth up to the eyes.
M~eating~{S} [grunts/grunt] over a heap of roots.
Q~quarrelling+~{S} [shoves/shove] each other off one small dry patch, squealing.
B~mending~{S} lies on her side behind nine piglets, and watches you over them.
H~{S} [blows/blow] twice through the nose, and the chewing stops.
F~{S} [picks/pick] a line with you in the middle of it, and [lowers its head/lower their heads].
L~the torn-eared sow, who has nine and counts ten
L~the great black sow, whom even the bears avoid
# spiders
D~listening~{S} [waits/wait] under a lid of dust, and the lid moves a little.
D~working~{S} [mends/mend] a line across the doorway, patiently.
N~working~{S} [walks/walk] across the roof, and [tries/try] every thread with one foot.
N~working~{S} [hangs/hang] a new bundle beside the old ones, in order of size.
M~eating~{S} [is/are] winding something that still kicks.
Q~quarrelling~{S} [drums/drum] on a thread, and somebody drums back, louder.
B~listening~{S} sits over a bag of eggs, all eight legs folded, facing you.
H~The threads go tight, all of them, at once.
F~{S} [lets/let] go of the roof, and [stops/stop] at the height of your eyes.
L~the pale mother, who has never been outside
L~the mother of a thousand, who knows each one
# crabs
D~listening~{S} [sits/sit] so still that you take [it/them] for stones.
D~digging~{S} [digs/dig] backwards into the mud, until only the eyes are left.
N~working~{S} [drags/drag] a boot sideways into a hole.
N~working~{S} [finds/find] a ring, [tries/try] it on a claw, and [throws/throw] it away.
M~eating~{S} [cracks/crack] a mussel, and [stops/stop] to listen.
Q~quarrelling+~{S} [stand/stand] claw to claw over one dead fish, and nobody lets go.
B~working~{S} sits in a ring of shells, moves one, and looks again.
H~Something that was moving is a stone now.
F~{S} [comes/come] at you sideways, very fast, and clicking.
L~the oldest crab, whose back is green
L~the weed-hatted crab, who is proud of it
# rats
D~sleeping!~{S} [sleeps/sleep] in one breathing heap, tails out.
D~mending!~{S} [sits/sit] up and [washes its/wash their] faces, all together.
N~working!~{S} [runs/run] along the wall in one long line, each with something in its mouth.
N~working!~{S} [gnaws/gnaw] at one hard thing by turns, and the turns are strict.
M~eating!~{S} [is/are] pouring over something on the floor, and it was not small.
Q~quarrelling!~{S} [rolls/roll] over the floor in one squealing ball, and nobody knows why.
B~listening~{S} sits on top of all the others, and is fed.
B~eating~{S} has the best bit, and three others hold it steady.
B~sleeping~{S} sleeps flat on its back, with a ring of others on guard.
H~A thousand noses come up, and a thousand tails lie still.
F~The floor tips towards you, and squeals.
L~the white rat, who was somebody's once
L~the top rat, who never comes down
# crows
D~sleeping~{S} [sleeps/sleep] with one eye open, by the way out.
D~playing~{S} [rolls/roll] in something dead, with great joy.
N~working~{S} [carries/carry] bones from one hole to another.
N~listening~{S} [laughs/laugh] into the dark, and [waits/wait] to hear who answers.
M~eating~{S} [circles/circle] a scrap of hide, and nobody dares first.
Q~quarrelling+~{S} [fight/fight] over a hoof, until they have all forgotten the hoof.
B~eating~{S} sits apart, and eats only what the others have tried first.
H~{S} [sits/sit] down to see whether you will fall over.
F~{S} [calls/call], and you do not know the voice that answers.
L~the white-faced jackal, who is always last
L~the laughing jackal, who means it
# goats
D~working~{S} [licks/lick] the wall with [its eyes/their eyes] shut.
D~eating~{S} [lies/lie] chewing in the only dry corner.
N~sleeping~{S} [sleeps/sleep] standing, [its forehead/their foreheads] against the stone.
N~listening~{S} [stands/stand] in your light and [looks/look] past you at something else.
M~eating~{S} [eats/eat] somebody's cloak, good end first.
Q~quarrelling~{S} [butts/butt] at a loose stone, again and again.
B~listening~{S} stands on the highest thing here, and you see no way up.
H~{S} [stops/stop] chewing.
F~{S} [goes/go] straight up the wall, and from there [looks/look] down on you.
L~the old nanny, who has eaten worse
L~the three-horned goat, who uses the third
# elk
D~eating~{S} [strips/strip] moss off the wall, as you would skin a hare.
D~working~{S} [feels/feel] along the wall with [a soft nose/soft noses].
N~sleeping~{S} [stands/stand] asleep, swaying a little.
N~mending~{S} [rubs/rub] the skin off new antlers, and it hangs in strips.
M~eating~{S} [chews/chew], [head/heads] low, and the sound fills the room.
Q~quarrelling~{S} [stamps/stamp], and the floor answers.
B~listening~{S} stands in the middle, with a small one asleep under its neck.
H~{S} [turns both ears/turn all their ears] to your feet.
F~{S} [swings/swing] a pair of antlers level, and they reach from wall to wall.
L~the mossy elk, on whom something is growing
L~the tallest elk, who has worn the roof smooth
# wasps
D~working!~{S} [chews/chew] wood to paste and [lays/lay] it on the wall.
D~working!~{S} [throws/throw] a dead one out, and [comes/come] back for another.
N~sleeping!~{S} [hangs/hang] in one clump, ticking like a hot stone.
N~working!~{S} [hangs/hang] in a clump, wings going, to cool the room.
M~eating!~{S} [rolls/roll] meat into balls, and you do not ask what kind.
Q~quarrelling!~{S} [drops/drop] on a strange wasp, and [takes/take] it apart on the floor.
B~working~{S} walks along the edge of a cell, and the others walk backwards in front.
B~listening~{S} sits folded in the deepest cell, and only the feelers move.
H~The hum stops.
F~The whole swarm comes off the wall like smoke, and bends towards you.
L~the striped mother, who has buried two queens
L~the wingless wasp, who walks
# drones
D~listening~{S} [stands/stand] in the way, feelers moving.
D~working~{S} [rubs/rub] scent on the wall, taking care over the corners.
N~passing~{S} [walks/walk] a slow round in the dark, and [touches/touch] every cell in passing.
N~sleeping~{S} [sleeps/sleep] standing, jaws open, and dust has settled on the teeth.
M~eating~{S} [is/are] being fed by six small workers.
Q~quarrelling+~{S} [lock/lock] jaws and turn in a ring, and the workers walk round them.
B~listening~{S} has not moved from this spot for so long that wax covers its feet.
H~{S} [opens its jaws/open their jaws] and [tastes/taste] the air between you.
F~{S} [steps/step] into the way behind you, and not the one in front.
L~the scarred guard, who has no spare legs
L~the flat-headed guard, who is the door
# workers
D~passing~{S} [passes/pass] you with [a load/loads] of yellow dust, and [does/do] not care.
D~working~{S} [builds/build] a cell, hanging upside down.
N~working~{S} [cleans/clean] the floor right up to your boots.
N~sleeping~{S} [sleeps/sleep] head first in [a cell/the cells], with the legs showing.
M~eating~{S} [drinks/drink] one drop of honey, very slowly, from another's mouth.
Q~quarrelling+~{S} [pull/pull] at one petal from all sides, without any anger.
B~playing~{S} dances on the wall, the same five steps, and the others learn it.
H~{S} [comes/come] close and [smells/smell] your hands, one after the other.
F~{S} [climbs/climb] on you, and more come, and they are not heavy yet.
L~the torn-winged bee, who walks home
L~the first bee out, who wakes the others
# moths
D~sleeping~{S} [covers/cover] the wall like old fur, and the fur opens.
D~sleeping~{S} [hangs/hang] from the roof like [a dead leaf/dead leaves], and [breathes/breathe].
N~playing~{S} [beats/beat] at your light and will not stop.
N~playing~{S} [circles/circle] one warm stone, as if it were the moon.
M~eating~{S} [chews/chew] a curtain down to its hem.
Q~quarrelling+~{S} [flap/flap] round and round each other, and grey dust comes down like snow.
B~listening~{S} sits on the wall, wide as a door, and shows you painted eyes.
H~{S} [opens its wings/open their wings], and on every wing there is an eye.
F~{S} [settles/settle] on your light, and it grows dark.
L~the grey moth, who has eaten a tent
L~the four-eyed moth, who sees with none of them
# raiders
D~playing~{S} [throws/throw] knuckle bones against the wall for shells.
D~mending~{S} [mends a spear/mend spears] with sinew and [swears/swear] at the cold.
N~working~{S} [holds/hold] on to a stolen sheep, which will not be quiet.
N~sleeping~{S} [snores/snore], one hand on a spear and the other on the grain.
M~eating~{S} [eats/eat] somebody else's barley out of somebody else's pot.
Q~quarrelling+~{S} [quarrels/quarrel] about who sleeps nearest the door.
B~working~{S} counts a heap of shells, loses the number, and starts again.
H~The light goes out, and a spear is lifted off the wall.
F~{S} [steps/step] out in front of you, grinning, spear low.
L~Quick Answer, who is never the first to hit
L~Two Goats, who had nine
L~Cold Supper, who eats alone
L~the Loud One, who whispers
# night
D~sleeping~{S} [sleeps/sleep] against the wall, with both eyes open.
D~listening~{S} [sits/sit] in the dark, quite near, and [breathes/breathe] slowly.
N~listening~{S} [presses an ear/press their ears] to the floor, and [holds/hold] up a hand.
N~working~{S} [reads/read] the scratches on the wall with [a thumb/their thumbs].
M~eating~{S} [cuts/cut] an eel by touch.
M~eating~{S} [holds/hold] out a mushroom to you, without turning round.
Q~quarrelling+~{S} [argue/argue] with their hands, fast, on each other's arms.
B~listening~{S} sits with both hands flat on the floor, and counts your steps aloud.
H~A finger taps twice on stone, and somebody stops breathing.
F~{S} [has/have] been standing behind you for some time.
L~Soft Step, who has never seen a colour
L~Old Moss, who counts by breathing
L~Last Light, who put it out
# exiles
D~working~{S} [picks/pick] over a basket of roots, one by one.
D~mending~{S} [sews/sew] one cloak out of four old ones.
N~sleeping~{S} [sleeps/sleep] curled round a stone that was warm once.
N~passing~{S} [comes/come] in with firewood, and [lays/lay] it down without a sound.
M~eating~{S} [boils/boil] a hide to make a supper of it.
Q~quarrelling+~{S} [whisper/whisper] about whose fault it was, nine years ago.
B~eating~{S} gives away the better half of a fish, and calls it the worse.
H~{S} [tells/tell] a small child to be quiet, too late.
F~{S} [stands/stand] up, shaking, between you and a child.
L~Aunt Nobody, who remembers every name
L~Half Cloak, who gave away the other half
L~Grandfather Stone, who does not sleep
# guards_f
D~working~{S} [stands/stand] with [a club/clubs] across the way.
D~working~{S} [smooths/smooth] the white earth on the floor, and [looks/look] at your feet.
N~praying~{S} [says/say] the old words, each a beat after the last.
N~sleeping~{S} [sleeps/sleep] across the way, and nobody could step over.
M~eating~{S} [eats/eat] without sitting down.
Q~quarrelling+~{S} [disagree/disagree], gravely, about crossing with the left foot or the right.
B~listening~{S} holds a club that two others had to lift into place.
H~{S} [asks/ask] who is there, and it is clear that one answer is right.
F~{S} [lifts the club/lift the clubs], without any hurry.
L~Stand-There, who was told to
L~Broad Back, who has one word left
L~Seventh Day, who was born on duty
# herders
D~working~{S} [ties/tie] a bundle that is already tied.
D~working~{S} [whispers/whisper] over a map of ash.
N~sleeping~{S} [sleeps/sleep] sitting up, back to the wall.
N~passing~{S} [comes/come] in with one hare, and [stops/stop] to count how many are here.
M~eating~{S} [shares/share] out nuts, and there is one over, and nobody takes it.
Q~quarrelling+~{S} [talk/talk] about going back, very low, and nobody looks at anybody.
B~listening~{S} goes from sleeper to sleeper with one hand out, and touches each head.
H~A light is put out, and a baby starts.
F~{S} [runs/run], and one of the bundles left behind begins to cry.
L~Mother Enough, who shares everything
L~Thin Reed, who walks in front
L~Look-Behind, who is right to
# chargers_f
D~working~{S} [runs/run] at a post, over and over, shouting.
D~mending~{S} [paints/paint] red clay on, down to the waist.
N~praying~{S} [prays/pray] with [a spear/spears] held upright.
N~sleeping~{S} [sleeps/sleep] with arms crossed, practising for the barrow.
M~eating~{S} [gives/give] the first cut to the fire, and [burns a thumb/burn their thumbs] on the second.
Q~quarrelling+~{S} [tell/tell] how large the boar was, and it has grown again.
B~working~{S} throws a spear at the same crack, fetches it, and throws it again.
H~{S} [shouts/shout] a question, and the question is a dare.
F~{S} [beats/beat] spear on shield, three times, and [comes/come].
L~First-In, who has the scars for it
L~Big Noise, who is afraid of frogs
L~Nine Oaths, who has kept eight
# brigands
D~mending~{S} [sharpens/sharpen] a sword and [tests it/test it] on a candle.
D~playing~{S} [plays/play] cards for a pair of boots.
N~working~{S} [opens/open] a stolen trunk, hoping that it is not books again.
N~sleeping~{S} [sleeps/sleep] on a heap of other people's cloaks, boots for a pillow.
M~eating~{S} [eats/eat] a wedding cake that was meant for somebody else.
Q~quarrelling+~{S} [argues/argue] in whispers, which carry.
B~working~{S} writes a very polite letter, and asks the room how to spell RANSOM.
H~The lamp goes down, and a chair goes back.
F~{S} [says/say] good evening, and somebody shuts the door behind you.
L~Velvet, who bows before robbing you
L~the Widow's Son, who sends money home
L~Sunday, who never works on one
L~Crooked Penny, who gives change
# smugglers
D~working~{S} [passes/pass] small casks from hand to hand without a word.
D~working~{S} [paints/paint] the word NAILS on a crate that clinks.
N~listening~{S} [listens/listen] at a pipe, one finger up.
N~listening~{S} [waits/wait] behind the barrels for somebody else.
N~sleeping~{S} [sleeps/sleep] on the casks, one ear on the wood.
M~eating~{S} [eats/eat] salt fish, and [washes/wash] it down with a duke's brandy.
Q~quarrelling~{S} [does/do] the sum again, and it comes out different again.
B~working~{S} tastes three casks, writes WATER on the best one, and sits on it.
H~Two low notes are whistled, and everything stops moving.
F~A cloth comes off a lamp, and {S} [looks/look] at you as at a bad coin.
L~Dry Boots, who sends the others first
L~Half Moon, who hates a bright night
L~Auntie Rope, who ties everything twice
# deserters
D~working~{S} [drills/drill] with a broom, quite seriously.
D~eating~{S} [plucks a hen/pluck hens] and [counts/count] the shots of a far-off battle.
D~mending~{S} [polishes/polish] the one button left on [a coat/their coats].
N~sleeping~{S} [sleeps/sleep] in full kit, boots on.
N~listening~{S} [watches/watch] a hole in the wall, and [reports/report] that it is still a hole.
M~eating~{S} [apologises/apologise] to a hen, and [goes/go] on plucking it.
Q~quarrelling~{S} [fights/fight] an old battle again on the floor, with spoons for cannon.
B~working~{S} reads out the orders of the day, which are: hens, socks, quiet.
H~Somebody says HALT, and the voice cracks in the middle.
F~{S} [forms/form] a line, and [looks/look] surprised at how short it is.
L~Corporal Nobody, who burnt the list
L~Left Boot, who lost the right one running
L~the Drummer, who still keeps time
# goblins
D~playing~{S} [sorts/sort] buttons into heaps and [fights/fight] over the brass ones.
D~playing~{S} [tries/try] on a hat, and then the same hat again.
N~working~{S} [drags/drag] home a signpost, and [argues/argue] with what it says.
N~sleeping~{S} [sleeps/sleep] in [a soup pot/soup pots], lid on.
M~eating~{S} [stirs/stir] a pot with somebody's sword.
Q~quarrelling~{S} [throws/throw] spoons, and [stops/stop] to admire the good ones.
B~listening~{S} sits on nine cushions, all stolen, and asks whose turn it is to be brave.
H~A row of eyes comes up over the edge of something, and goes down again.
F~First a boot comes at you, then a turnip, then a cat.
L~Sir Teaspoon, who was knighted by a goat
L~Old Buttons, who owns four hundred
L~Lady Bucket, who is wearing it
# trolls
D~working~{S} [moves/move] a stone from one side to the other, and back.
D~mending~{S} [knits/knit] something very large, frowning.
N~sleeping~{S} [sleeps/sleep] with an arm round a sheep, and the sheep has given up.
N~praying~{S} [hums/hum] to the moon, which is not in here.
M~eating~{S} [picks/pick] wool out of [two large front teeth/their teeth].
Q~quarrelling~{S} [explains/explain] something with a tree trunk, and [means/mean] no harm by it.
B~listening~{S} sits by the wall like a part of the house, and wears a very small hat.
H~A voice like a cellar door says: WHO.
F~{S} [puts/put] one hand flat on the roof, and [bends/bend] down to you.
L~Little Hill, who is not
L~Aunt Boulder, who bakes
L~Grandad Bridge, who charges nothing now
# kobolds
D~digging~{S} [digs/dig] a new hole with great care about the edges.
D~working~{S} [resets/reset] a trap and [giggles/giggle].
N~working~{S} [measures/measure] the wall, [writes/write] down FINE, and [measures/measure] it again.
N~sleeping~{S} [sleeps/sleep] flat out, with a lamp burning on [the belly/each belly].
M~eating~{S} [feeds worms/feed worms] in a tray, by name.
Q~quarrelling~{S} [argues/argue] about which side of the post the beam belongs.
B~working~{S} looks at a perfectly straight wall through a small glass, and sighs.
H~The little lamps go out, one by one, towards you.
F~Somebody calls out a number, and all of them duck.
L~Measure-Twice, who does
L~Second Lamp, who went back for the first
# flock
D~praying~{S} [kneels/kneel], and [does/do] not look round.
D~working~{S} [washes/wash] the floor where it is already clean.
N~praying~{S} [walks/walk] in a slow ring, eyes covered.
N~sleeping+~{S} [sleep/sleep] in a row, smiling, and it is the same smile.
M~eating~{S} [breaks/break] bread in equal parts, and [looks/look] at the one part over.
Q~quarrelling+~{S} [disagree/disagree], gently, about a comma.
B~working~{S} tries on a plain robe, and is pleased with how humble it looks.
H~The singing gets louder, and nobody turns.
F~{S} [holds/hold] out a hand to you, and [does/do] not let go of yours.
L~Sister Dust, who sweeps before she speaks
L~Brother Spoon, who was a cook in the wars
L~the Quiet One, who is about to speak
# company
D~working~{S} [stands/stand] guard, and [yawns/yawn].
D~working~{S} [writes/write] down what the company owes for a dead horse.
N~working~{S} [checks/check] a door that was shut an hour ago, and still is.
N~sleeping~{S} [sleeps/sleep] standing up, which takes years to learn.
M~eating~{S} [eats/eat] cold pie and [complains/complain] about the pay.
Q~quarrelling~{S} [reads/read] the contract aloud, and [finds/find] a new page in it.
B~working~{S} signs eleven papers without looking up, and the twelfth is about you.
H~WHO GOES THERE, says somebody, and then, much lower: is that right?
F~A whistle blows, and boots come, in step.
L~Sergeant Pie, who has had enough
L~Old Regulations, who wrote half of them
L~Captain Later, who will see to it
# gang
D~playing~{S} [plays/play] a game on a cracked screen and [cheats/cheat].
D~mending~{S} [tapes/tape] a grip on a pipe.
N~passing~{S} [rolls/roll] in on [a hot bike/hot bikes], with somebody's shopping.
N~sleeping~{S} [sleeps/sleep] under a heap of coats with the price tags still on.
M~eating~{S} [eats/eat] noodles and [reads/read] the lucky papers aloud, all bad.
Q~quarrelling+~{S} [quarrels/quarrel] about whose turn it is to go up.
B~listening~{S} has the only good chair, and has given it to the dog.
H~The music goes off.
F~NICE SHOES, [says/say] {S}.
L~Small Change, who runs it all
L~Sugar, who is not
L~No Refunds, who was once a shop assistant
# pickers
D~working~{S} [strips/strip] a cable with quick fingers.
D~working~{S} [weighs/weigh] copper and [writes/write] it down.
N~working~{S} [fishes/fish] in a hole with a magnet on a stick.
N~sleeping~{S} [sleeps/sleep] in a handcart, both hands on the copper.
M~eating~{S} [shares/share] one hot tin between too many.
Q~quarrelling+~{S} [argue/argue] whether a thing is still scrap when it says OUCH.
B~working~{S} bites a piece of metal, names the price, and is never wrong.
H~A sheet goes over the heap, and somebody sits down on the sheet.
F~{S} [holds/hold] out an iron bar and an open bag, and [lets/let] you choose.
L~Magnet, who picks up everything
L~Uncle Socket, who has been struck twice
L~Grandma Fuse, who never blows
# holdouts
D~working~{S} [stands/stand] at a gate that has no fence.
D~mending~{S} [cleans/clean] a weapon and [hums/hum] the company song.
N~working~{S} [reports/report] ALL CLEAR to a desk with nobody at it.
N~sleeping~{S} [sleeps/sleep] on duty, with open eyes drawn on the lids.
M~eating~{S} [eats/eat] soup at attention.
Q~quarrelling~{S} [asks/ask] a dead screen for a raise, and [does/do] not like the answer.
N~working~{S} [salutes/salute] a dead screen.
B~working~{S} stamps a form, files it, takes it out, and stamps it again.
H~BADGE, says somebody, and waits.
F~{S} [draws/draw] a line on the floor, and you are on the wrong side.
L~Desk Nine, who has not left it
L~Officer Friendly, who read that it helps
L~the Night Manager, who has forgotten the day
# cutters
D~mending~{S} [tightens/tighten] a wheel with [a bare hand/bare hands].
D~working~{S} [stands/stand] revving at a painted line.
N~playing~{S} [rides/ride] up one wall, over the ceiling and down the other.
N~sleeping~{S} [sleeps/sleep] under [a bike/the bikes], one hand on a wheel.
M~eating~{S} [crunches/crunch] sugar lumps, and [drops/drop] one in the tank for luck.
Q~quarrelling~{S} [shouts numbers at a wall/shout numbers at each other], louder and louder.
B~listening~{S} looks down the empty track, shuts one eye, and smiles.
H~The engines go off, and the wheels roll on, silent.
F~Lamps go on, all at you, and somebody lifts a flag.
L~Brake Fluid, who uses none
L~Second Place, who is tired of it
L~Little Ghost, who is faster
# family
D~working~{S} [waters/water] a tray under a purple lamp.
D~working~{S} [teaches/teach] a child to read from a fire notice.
N~sleeping+~{S} [sleep/sleep] in a row, from large to small.
N~listening~{S} [counts/count] the trains at night, and there are no trains.
M~eating~{S} [lays/lay] one bowl too many, as every night.
Q~quarrelling+~{S} [talk/talk] about moving up, and stop when the child looks.
B~mending~{S} holds a lamp and a spanner, and speaks kindly to a pump.
H~A small voice asks why everybody is being quiet.
F~{S} [holds/hold] a door shut from inside.
L~Miss Kettle, who hears everything
L~Grandpa Lamp, who reads aloud
L~Mama Door, who keeps it
# tapers
D~playing~{S} [sits/sit] with [a wire/wires] behind the ear, smiling.
D~playing~{S} [plugs/plug] a lamp into a loaf of bread and [laughs/laugh].
N~listening~{S} [waits/wait] in the dark, hands flat on the wall.
N~sleeping~{S} [blinks/blink] in time with the lights, fast asleep.
M~eating~{S} [eats/eat] sugar, one spoon to each blink of the lamp.
Q~quarrelling~{S} [says/say] yes and no by turns, each in another voice.
B~playing~{S} moves one finger, and all the lamps in the room follow it.
H~The lamps turn to you as well.
F~The lights go out one after another, and the last is the one over you.
L~Channel Two, who never changes
L~the Operator, who puts you through
L~Static, who finishes your sentences
# labdogs
D~sleeping~{S} [sleeps/sleep] against the warm pipe, legs running.
D~listening~{S} [stands/stand] in a line, waiting for a voice.
N~working~{S} [tries/try] every door handle in turn, as taught.
N~listening~{S} [watches/watch] a dark screen, [head/heads] on one side.
M~eating~{S} [opens/open] a tin with one bite.
Q~playing~{S} [pushes/push] a ball about, and nobody throws it.
B~listening~{S} lies in the only basket, and the others lie round it.
H~{S} [counts/count] your steps with one paw.
F~{S} [goes to the door behind you/go one to each door], and then [looks/look] at you.
L~Number One, who was first in everything
L~the unnumbered hound, whom nobody signed for
# loaders
D~working~{S} [lifts/lift] a crate, [puts/put] it down, and [lifts/lift] it again.
D~working~{S} [turns/turn] on the spot, looking for a pallet.
N~working~{S} [reverses/reverse] into one wall, [beeps/beep], and [tries/try] again.
N~working~{S} [stacks/stack] the doors of this floor by size.
M~eating~{S} [charges/charge] at the socket, one eye blinking.
Q~quarrelling~{S} [stands/stand] fork to fork with another, and both say AFTER YOU.
B~working~{S} holds one crate up high, and has held it for eleven years.
H~A yellow lamp swings round, and stops over you.
F~{S} [lowers its fork/lower their forks] to the height of your knees.
L~Unit Nine, who lifts with care
L~the yellow loader, who has the right of way
# sentry
D~working~{S} [walks/walk] a round that no longer has walls.
D~working~{S} [asks/ask] an empty chair for its papers.
N~listening~{S} [waits/wait], and one lamp turns towards you.
N~working~{S} [salutes/salute] the door each time the draught moves it.
M~eating~{S} [stands/stand] at a cable and [drinks/drink], one arm still aimed.
Q~quarrelling~{S} [asks/ask] a mirror for its number, and [gets/get] no answer.
B~listening~{S} stands with one foot raised, and has stood so for years.
H~STATE YOUR NUMBER, says a voice, with long gaps in it.
F~{S} [opens/open] small flaps along both sides, one after the other.
L~the Doorman, who has no door
L~Post Seven, the last of nine
# eels
D~listening~{S} [lies/lie] among the cables, and [is/are] not [a cable/cables].
D~sleeping~{S} [hangs/hang] from a socket, asleep, humming.
N~passing~{S} [goes/go] by inside the wall, and the lamps go dim in turn.
N~listening~{S} [lies/lie] along the wet floor, and you can see only the middle.
M~eating~{S} [drinks/drink] from a cut wire.
Q~quarrelling~{S} [spits a spark at its own tail/spit sparks at each other], and the lights jump.
B~listening~{S} goes all the way round the room, and you cannot find the head.
H~The lights go out, and something wet stops moving.
F~The wet floor crackles, from the far end towards you.
L~the eel in the wall, of whom you see a third
L~the blue eel, who lights the stairs
# movers
D~working~{S} [washes/wash] the same square of floor.
D~passing+~{S} [follows/follow] one another in a ring.
N~working~{S} [polishes/polish] a lamp, by the light of that lamp.
N~working~{S} [carries/carry] one dead leaf to the bin, with both arms.
M~eating~{S} [sips/sip] grey water through a straw, and [burps/burp].
Q~quarrelling~{S} [bumps/bump] into a wall, [says/say] sorry, and [bumps/bump] into it again.
B~working~{S} writes a complaint about your boots, and reads it out.
H~{S} [bumps/bump] against your foot, and [says/say] sorry.
F~A small yellow sign is put down in front of you: CAUTION.
L~Number Twelve, who is new
L~the bent brush, who goes round in rings
# gulls
D~eating~{S} [tears/tear] at a bag and [screams/scream] at the bag.
D~listening~{S} [stands/stand] on one leg along the pipe.
N~sleeping~{S} [sleeps/sleep] with [its head/their heads] on back to front.
N~passing~{S} [walks/walk] up and down like [an inspector/inspectors], wings behind the back.
M~eating~{S} [takes/take] turns with a dead rat.
Q~quarrelling+~{S} [fight/fight] over half a sandwich that has been gone for some time.
B~listening~{S} sits on a nest of forks, and dares you.
H~{S} [turns/turn] one side of the head to you, and then the other.
F~[It is/They are all] in the air at once, and [it wants/each of them wants] your hat.
L~the fat gull, who has retired
L~the counting gull, who gets as far as chips
# raptors
D~mending~{S} [folds/fold] and [unfolds/unfold], getting the dust out.
D~working~{S} [takes/take] a picture of the same wall, every minute.
N~playing~{S} [follows/follow] a moth with great interest.
N~listening~{S} [hangs/hang] in the air without a sound, one red lamp on.
M~eating~{S} [hangs/hang] on a lamp, feeding.
Q~playing+~{S} [dive/dive] at one another, and miss by a hair, on purpose.
B~listening~{S} sits on a nest of wire, on three bright lenses, like eggs.
H~Something clicks three times, closer each time.
F~A red dot climbs your leg, and stops on your chest.
L~the bent-winged drone, who turns left
L~the nine-mark drone, who keeps count
# centaurs
D~eating~{S} [eats/eat] hay from a hook on a line.
D~working~{S} [stands/stand] facing the wall, thinking about the wall.
N~sleeping~{S} [sleeps/sleep] on [its knees/their knees], horns on the ground.
N~passing~{S} [goes/go] along the wall, and [stops/stop] at each corner, as if counting.
M~eating~{S} [looks/look] up, and [waits/wait] for hay that comes down on a hook.
Q~quarrelling~{S} [paws/paw] at the stones and [blows/blow].
B~listening~{S} turns one side to you, then the other, and both are large.
H~The straw flies up, and a great head comes round.
F~{S} [puts its head/put their heads] down.
L~the white bull, who has been painted once
L~the bull born here, who has never seen a cow`;
  // how a group may be found, when it has nothing of its own to do: d by day, n by night, m at a meal, q in a quarrel ~ minds ~ the kind of work ~ what you see
  X.doing = `
n~bfi~sleeping~{S} [is/are] asleep, and one foot kicks.
n~bfi~sleeping~{S} [sleeps/sleep] in the driest corner, close to the wall.
n~bfi~sleeping~{S} [lies/lie] so still that you count the breaths.
m~bfi~eating~{S} [is/are] eating, and everything else can wait.
m~bfi~eating~{S} [eats/eat] fast, and [does/do] not mean to share.
m~bfi~eating~{S} [chews/chew], and [turns/turn] away from you.
q~bfi~quarrelling~{S} [is/are] quarrelling, and it is not the first time.
q~bfi~quarrelling~{S} [wants/want] the same corner as somebody else, and [says/say] so.
d~bfi~digging~{S} [is/are] digging, and the heap is already high.
d~bfi~digging~{S} [scrapes/scrape] at one stone in the wall, and [stops/stop] to listen.
d~bfim~listening~{S} [has/have] heard something, and it was you.
n~bfim~listening~{S} [stands/stand] quite still, facing the far door.
d~bfi~mending~{S} [is/are] making the bed, or something like a bed.
d~bfim~passing~{S} [is/are] on the way through, and [stops/stop] when you do.
n~bfim~passing~{S} [comes/come] in just as you do, by the other way.
d~bfim~working~{S} [moves/move] one thing from here to there, and [does/do] not say why.
d~bfim~passing~{S} [crosses/cross] the room, [looks/look] into one corner, and [goes/go] back.
d~bfim~listening~{S} [stands/stand] half in the next doorway, looking the other way.
d~f~working~{S} [holds/hold] something small up to the light, and [turns/turn] it round.
d~bfi~digging~{S} [has/have] found something in the wall, and [works/work] it loose.
d~bi~mending~{S} [cleans itself/clean themselves] all over, with great attention.
n~bfi~sleeping~{S} [sleeps/sleep] across the best way through.
n~bfi~sleeping~{S} [sleeps/sleep], and [twitches/twitch] when you shift your weight.
n~bf~sleeping~{S} [sleeps/sleep] with something held tight, and you cannot see what.
n~bf~listening~{S} [sits awake, alone/sit awake, close together], facing the dark.
n~bfi~passing~{S} [goes/go] through without a light, sure of every step.
n~m~sleeping~{S} [stands/stand] quite still, one lamp going on and off, slowly.
m~bf~eating~{S} [cracks/crack] something open, and [looks/look] into it with hope.
m~bfi~eating~{S} [has/have] found something to eat, and [guards/guard] it with both eyes.
m~bf~eating~{S} [eats/eat] one half of something, and [hides/hide] the other.
m~m~eating~{S} [fills/fill] up at a pipe, and [shakes/shake] a little.
m~m~eating~{S} [stands/stand] with one cable in the wall, and [waits/wait].
q~bf~quarrelling~{S} [stands/stand] nose to nose with somebody, and nobody will blink first.
q~bfi~quarrelling~{S} [is/are] being shown who goes first here.
q~m~quarrelling~{S} [blocks/block] the way of another, and neither may go back.`;
  X.quarrel = [
    ["{A} came first, and {B} took the water.", "Rob one side, and it will blame the other."],
    ["{A} and {B} hunt the same ground, and it is small.", "Leave meat between them, and stand well back.", "food"],
    ["{B} took a young one from {A}, and it was not forgotten.", "Give it back, and one side owes you a great deal.", "food"],
    ["{A} hold the warm rooms, and {B} have the cold ones.", "Open one door at night, and they will meet."],
    ["{B} make too much noise, and {A} live next to it.", "Any noise you make on that side will be blamed on them."],
    ["{A} let {B} stay, for a share, and the share has stopped.", "Whoever brings news of the missing share is listened to."],
    ["{A} lost a fight here once, and {B} still talk about it.", "Promise {A} a second try, and you have friends for a day."],
    ["{A} want the way out open, and {B} want it shut.", "Choose a door, and you have chosen a side."]
  ];
  // what the leader wants, so that words can work. who (the name of a group; or any of a mind: b beast, f people, i crawling, m machine) ~ eras ~ t (a thing lying elsewhere in the place) or d (a deed) ~ the thing ~ its look ~ the want ~ what it gives
  X.wants = `
b~FAC~t~small collar~A small worn collar, chewed at one edge.~It looks past you, always, for something small that wore a collar.~Bring the collar, and it lets you walk through.
b~FA~t~salt block~A block of grey salt, licked hollow on one side.~It wants salt, and there is none on this side of the place.~Give it the salt, and it forgets you for an hour.
b~FAC~t~striped blanket~A striped blanket, stiff with old hair.~It sleeps badly since somebody took its blanket.~Bring the blanket, and it lies down on it, and stays there.
b~FA~d~~~A splinter as long as a finger stands in its foot.~Pull it out, if you can come near enough, and you may go where you like.
b~FAC~d~~~Its young are behind a door that something heavy fell against.~Clear the door, and it takes them and leaves this place tonight.
b~FAC~d~~~A noise from the next room is driving it mad.~Stop the noise, and it sleeps at last, and so does the trouble.
b~C~t~steel whistle~A steel whistle that you cannot hear.~It waits for a sound that nobody has made for years.~Blow the whistle, and it sits, and waits for the next one.
m~C~t~yellow tag~A yellow plastic tag with a number and a bar code.~It has one order left, and cannot find the thing with the right tag.~Bring the tag, and it leads you past everyone, politely.
m~C~t~old voice box~A small speaker with a handler's voice on it.~It waits for one voice, saying one word.~Play the voice, and it stops, and waits for the next word.
m~C~t~blue battery~A blue battery as big as a loaf, still half full.~Its lamp is going out, slowly, and it knows the hour.~Give it the battery, and it opens whatever you ask, once.
m~C~d~~~It wants to be told that the work is done.~Say it like somebody who may say it, and it switches itself off.
m~C~d~~~It reads the same broken order every minute, and cannot skip it.~Cross out the order, and it goes home, wherever that is.
i~FAC~t~round white egg~A round white egg as big as your fist, warm on one side.~One egg is missing, and it counts them again.~Put the egg back, and you may walk through the nest.
i~FAC~d~~~Its eggs lie in a cold room, and they will not last.~Carry one egg to the warm side, and it follows you like a calf.
i~FAC~d~~~Smoke comes in from somewhere, and it is killing it slowly.~Stop the smoke, and it leaves the way open.
i~FAC~t~lump of yellow wax~A lump of yellow wax with the print of a foot in it.~It keeps coming back to one place where a lump of wax was cut out.~Bring the wax, and it is too busy to see you.
f~F~t~clan drum~A small drum with a torn skin and seven beads.~{L} wants the clan drum back, which the others took.~The drum buys safe passage, there and back, for as long as you live.
f~F~t~carved name stick~A stick with eleven names cut in it, and room for one more.~{L} wants the name stick that proves who may live here.~Bring the stick, and your name goes on it.
f~F~d~~~{L} has a sick child, and nobody who knows herbs.~Heal the child, and the last door is opened for you.
f~F~d~~~{L} wants to go home, but owes a death there.~Carry the first word to the elders, and take what you came for.
f~A~t~roll of names~A roll of names, sealed with green wax.~{L} wants the roll of names, before the wrong person reads it.~The roll buys you the last room, and one favour later.
f~A~t~silver spoon~A silver spoon with a tooth mark in the handle.~{L} wants a silver spoon, and goes red when asked why.~For the spoon you get the truth, and a way out nobody watches.
f~A~t~brass whistle~A brass whistle on a blue cord.~{L} wants a whistle back; without it, half of them do not come.~Give it back, and they stand aside.
f~A~d~~~{L} wants a letter carried, past the watch, and not opened.~Take the letter, and you leave with what you came for.
f~A~d~~~{L} wants to stop, and cannot tell the rest.~Find a reason that saves face, and nobody has to fight.
f~C~t~black data card~A thin black card with a thumb print in silver.~{L} wants a black card, and has told nobody what is on it.~For the card, the last door opens and the cameras look away.
f~C~t~child's drawing~A child's drawing of a house, folded in four.~{L} wants a drawing that was left in a coat.~Bring it, and you are asked to sit down, which nobody is.
f~C~d~~~{L} wants a clean name, and has a list of who sells them.~Promise it and mean it, and you walk in as a guest.
f~C~d~~~{L} has a hurt friend, and no medic comes this far down.~Close the wound, and the way is yours.
hounds~FA~t~clay dog whistle~A whistle of baked clay, with the prints of teeth on it.~She obeyed a whistle once, and still turns her head at every thin sound.~Blow the whistle, and the whole pack sits down and waits.
hounds~FA~d~~~One of her young has a thorn in its throat, and cannot swallow.~Reach in and draw the thorn, and you may walk anywhere here.
hounds~FA~t~torn red blanket~One half of a red blanket, torn down the middle by teeth.~She has one half of a red blanket, and has looked everywhere for the other.~Bring the other half, and she sleeps on both, and lets you pass.
bear~FA~t~leaf of honey~A big leaf folded round a piece of honeycomb, tied with grass.~It smells honey somewhere in this place, and does not fit through the way to it.~Bring the honey, and it sits down, and is busy until evening.
bear~FA~d~~~It has a bad tooth, and roars at nothing each time it eats.~Get the tooth out, any way you can think of, and it leaves you in peace.
bear~FA~d~~~Something knocks in the wall where it sleeps, and it has not slept for a week.~Stop the knocking, and it sleeps till spring, and you may dance past it.
boars~FA~t~skin bag of acorns~A skin bag of acorns, gnawed at one corner, and still full.~She smells acorns behind stone, and has broken half a wall to get at them.~Pour the acorns out, and walk by while she counts them.
boars~FA~d~~~Her tenth piglet has fallen into a hole, and she can hear it.~Lift the piglet out, and she lets you by, and the other nine follow you.
boars~FA~d~~~She wants the roots behind one wall, and has not the weight to break it.~Open the wall, and she forgets you, the wall and this whole place.
spiders~FAC~t~spool of red thread~A bone spool with a few turns of red thread.~She has found one red thread that she did not make, and wants the rest of it.~Give her the red thread, and she works it in, and forgets the doorway.
spiders~FAC~d~~~Water drips on her eggs, one drop at a time, and nothing sticks to a wet stone.~Stop the drip, and she takes down the line across your way herself.
spiders~FAC~d~~~Something small comes at night, and eats her young.~Kill it, or shut its hole, and every lid in this place stays down for you.
crabs~FA~t~white stone egg~An egg of white stone, polished by water.~It sits on a ring of stones with one gap in it, and the gap is egg-shaped.~Put the stone egg in the gap, and it settles down, and shuts its eyes.
crabs~FA~d~~~It has outgrown its shell, and is stuck half way out of it.~Help it out, and it goes off soft and shy, and leaves you the shell.
crabs~FA~d~~~The water has sunk, and it has not been under for nine days.~Let water in, and it has no more interest in you at all.
rats~FAC~t~hard cheese rind~A rind of old cheese, hard as bone, with three kinds of teeth in it.~It smells a cheese rind that none of them has been able to reach.~Throw the rind, and the whole swarm goes after it.
rats~FAC~d~~~There is a smell of cat in this place, and they cannot sleep for it.~Find the old cat skin and throw it out, and they let you through, tails down.
rats~FAC~d~~~They can hear grain behind a wall that their teeth cannot open.~Open the wall, and there is not a rat in your way for a week.
crows~FA~t~old hip bone~A hip bone as large as a stool, cracked and dry.~It buried a hip bone once, and has dug up half of this place for it.~Give it the bone, and it goes off to bury it, and the rest go to watch.
crows~FA~d~~~It is hungry, and too careful to be first at anything.~Make a noise like a kill, far from here, and they are gone till morning.
crows~FA~d~~~It was driven out of a larger pack, and wants to walk behind something strong.~Let it follow you, and it barks at whatever waits ahead.
goats~FA~t~lump of pink salt~A lump of pink salt as large as a fist, licked hollow.~She has licked all the grey salt here, and remembers pink.~Give her the pink salt, and she walks before you as far as the last door.
goats~FA~d~~~Her kid stands on a ledge, and cannot find the way that it came up.~Fetch the kid down, and she shows you a way that no map has.
goats~FA~d~~~She will not pass one dark place, and so none of the others will.~Go through it first, singing, and the whole herd comes after you.
elk~F~t~elk-bone flute~A flute made from a shin bone, with three holes and a worn end.~Somebody played to it when it was small, and it still listens at the walls.~Play three notes, and it kneels down for you to climb up.
elk~F~d~~~An old rope has grown into its neck, and it lets nobody near.~Cut the rope, and it carries you over whatever is in your way.
elk~F~d~~~The herd has lost the way out, and walks the same ring each night.~Lead them to the air, and they leave you the place, and the moss.
wasps~FAC~t~strip of blue bark~A strip of blue bark, chewed at one end.~She has built one blue ring into the nest, and can find no more blue.~Give her the blue bark, and the whole swarm is busy until dark.
wasps~FAC~d~~~A cold draught blows on the young, and the paste will not stick in it.~Close the draught, and they let you walk through, slowly, with your hands down.
wasps~FAC~d~~~The honey makers have shut one gate against them, with wax.~Open the gate, and they all go in, and this side of the hive is yours.
drones~FAC~t~yellow scent leaf~A folded yellow leaf that smells of cut apples.~It was told to let in whoever carries a yellow leaf, and nobody ever has.~Show the leaf, and it walks before you, and clears the way.
drones~FAC~d~~~Its legs have stuck in the wax, and nobody else has noticed.~Cut the wax, and it owes you one thing, and knows it.
drones~FAC~d~~~There are two queens here, and nobody has told it which is the right one.~Choose one, firmly, and half of the hive is on your side.
workers~FAC~t~pressed blue flower~A blue flower, pressed flat and dry, as wide as your palm.~It dances the way to a blue flower, again and again, and nobody finds it.~Bring the flower, and they show you every way that leads up to the light.
workers~FAC~d~~~It can no longer fly, and wants to be carried up to the light once more.~Carry it up, and no bee here will ever hurt you.
workers~FAC~d~~~The air is thick in here, and they fan and fan, and some have dropped.~Open a way for the air, and they build you a bridge of wax.
moths~FAC~t~lump of white wax~A lump of white wax with a wick in it, never lit.~It has eaten yellow wax all its life, and has once smelled white.~Give it the wax, and it and all the others leave your light alone.
moths~FAC~d~~~A light burns where it cannot get in, and it has broken half a wing trying.~Put that light out, and it flies ahead of you, and finds the draught.
moths~FAC~d~~~It wants your coat, and is quite open about it.~Hang the coat high, walk on without it, and nobody follows you.
raiders~F~t~red-handled flint knife~A flint knife with a red handle, and a chip at the tip.~{L} wants a red knife back; a brother gave it, and a brother took it.~Bring the knife, and you eat here tonight, and leave in the morning.
raiders~F~d~~~Two of them claim the same cow, and {L} must judge, and is afraid of both.~Judge the cow well, and you are sent on with a guide.
raiders~F~d~~~{L} would like to leave this life, but not without being asked.~Ask properly, before all of them, with a gift, and they pack tonight.
night~F~t~string of clay beads~A child's string of clay beads, and each one feels different.~{L} wants a string of beads back; it is all the child ever wrote.~Bring it, and they lead you through the dark, by the hand.
night~F~d~~~{L} wants the light in the upper room put out, for one night only.~Put it out and keep it out, and they open the deep door themselves.
night~F~d~~~{L} asks you what the sun is like, and waits.~Say it well, and you are told the truth about this place in return.
exiles~F~t~carved cradle board~A cradle board with a row of small birds cut in the edge.~{L} wants a cradle board that was left behind, for a new child.~Bring it, and you are family, which is worth more here than a spear.
exiles~F~d~~~{L} has a sister in the valley, who thinks that they are all dead.~Carry one word to her, and you may ask for anything they have.
exiles~F~d~~~{L} wants to know whether anyone still hunts them.~Bring a true answer, even a bad one, and they show you their own way in.
guards_f~F~t~white feather staff~A staff with white feathers at the end, and two of them missing.~{L} may let nobody by without a white staff, and it was stolen.~Bring the staff, and the rule is kept, and you go through with honour.
guards_f~F~d~~~{L} has not slept for three nights, and will not say so.~Stand guard in that place for one night, and nobody asks where you go after.
guards_f~F~d~~~{L} needs a word from the elders, and nobody has come for a year.~Bring their word, or something very like it, and the door is open.
herders~F~t~bark map~A map scratched on birch bark, with the water in blue.~{L} had a map of the way over the hill, and dropped it.~Bring the map, and they are gone by dawn, and leave you their snares.
herders~F~d~~~{L} has nine people here, and a way out that takes one at a time.~See all nine out, and they tell you everything that they have heard at night.
herders~F~d~~~{L} has set a snare here, and something much too large is in it.~Deal with it, and you have friends in every hut of the valley.
chargers_f~F~t~broken oath-stick~One half of an oath-stick, with seven rings cut in it.~{L} broke an oath once, hid half of the stick, and forgot where.~Bring the half, and the oath is whole, and you are owed for it.
chargers_f~F~d~~~{L} swore to fight whoever comes next, and does not much want to.~Name a better foe, further in, and they march with you.
chargers_f~F~d~~~{L} always wins at wrestling, and begins to suspect the others.~Wrestle, as hard as you can: whoever wins, you are a friend.
brigands~A~t~judge's seal~A judge's brass seal, with the handle worn by a thumb.~{L} wants a judge's seal, and has three pardons written out already.~For the seal you get a pardon of your own, with a space for the crime.
brigands~A~d~~~{L} wants one quiet word with somebody in a carriage, tonight, and nobody hurt.~Arrange it, and the door behind you is open, and so is the one ahead.
brigands~A~d~~~{L} wants to buy an inn, and needs an honest face to sign for it.~Lend your face, and you have a room there for life, on the quiet side.
smugglers~A~t~cask with a blue ring~A small cask with a ring of blue paint, and it does not slosh.~{L} is missing one cask, with a blue ring, and smiles too much about it.~Bring the cask, unopened, and a boat waits for you whenever you want one.
smugglers~A~d~~~{L} needs a green light shown twice from the hill at midnight.~Show it, and the way out under the floor is yours as well.
smugglers~A~d~~~{L} knows that one of them talks to the customs men, but not which one.~Find out who, and you may name the price.
deserters~A~t~blue army drum~An army drum, painted blue, with a hole in the skin.~{L} left the drum behind when they ran, and has not slept well since.~Bring it back, and they fall in, and march where you point.
deserters~A~d~~~{L} has carried a letter for a year, cannot read it, and will not say so.~Read it out: they were all forgiven, last spring.
deserters~A~d~~~{L} wants to surrender to somebody, properly, and nobody has come.~Accept, with a salute, and the place is yours, and so are the hens.
goblins~A~t~blue glass eye~A blue glass eye, a little too large for anybody.~{L} had a blue glass eye, for feast days, and somebody borrowed it.~Give it back, and you are guest of honour, and sit next to the pot.
goblins~A~d~~~{L} has eaten everything there is, in every way there is, and is bored.~Cook one dish that nobody here has tasted, and ask for what you like.
goblins~A~d~~~{L} must marry two of them tomorrow, and does not know the words.~Say some fine words, loudly, and dance, and the last room is their gift to you.
trolls~A~t~ball of red wool~A ball of red wool, as big as a calf.~{L} is knitting a sock, and the red has run out at the heel.~Bring the wool, and nothing here will hit you while a troll looks on.
trolls~A~d~~~{L} wants to hear one story in which the troll is the clever one.~Tell it well, and you are carried over whatever you like.
trolls~A~d~~~{L} has a loose tooth, as big as your hand, and is afraid of it.~Pull it, by any means, and you have a friend who can lift a wall.
kobolds~A~t~brass plumb bob~A brass plumb bob on a cord, heavy for its size.~{L} has lost the plumb bob, and nothing here has been quite straight since.~Give it back, and they show you a tunnel that goes where you want.
kobolds~A~d~~~{L} wants an outsider to see the new tunnel, and say something about it.~Say something about the edges, and you may use it.
kobolds~A~d~~~{L} has lost three lamps to the bad air at the lower end.~Let the bad air out, and they take down every trap here, and number them.
flock~A~t~cracked blue bowl~A blue bowl with a crack that somebody has filled with gold.~{L} cannot begin without the blue bowl, and has put it off for a month.~Bring the bowl, and you may stay, or go, or look behind the stone.
flock~A~d~~~{L} wants one kind word about them from anybody outside, in writing.~Get it, from a baker or a priest, and no door here is shut to you.
flock~A~d~~~{L} hears steps at night, and wants a stranger to sit up for them.~Sit up: it is only the baker, bringing bread, and he knows everything.
company~A~t~small iron pay key~A small iron key with a tag: WAGES, AND NOT BEFORE.~{L} has the pay chest, and three months of wages in it, and no key.~Bring the key, and they are off duty, all of them, at once.
company~A~d~~~{L} needs a witness, from outside, that nothing happened here last week.~Sign it, and nothing is happening here today either.
company~A~d~~~{L} may not leave until the relief comes, and has begun to doubt it.~Be the relief: salute, count the spoons, sign, and they all go home.
gang~C~t~gold spray can~A gold spray can, with about one breath left in it.~{L} keeps the last wall for gold paint, and somebody walked off with the can.~Bring the can, and your name goes up there too, and the district reads it.
gang~C~d~~~{L} has a small brother who wants to join, and must not.~Talk him out of it, and nobody here has ever seen you.
gang~C~d~~~{L} needs a face with no record, for five minutes, at a counter.~Lend yours, and the whole street looks the other way for you.
pickers~C~t~coil of gold wire~A coil of gold wire, thin as hair, on a sewing spool.~{L} once hid a coil of gold wire too well, and still hunts for it.~Bring it, and you get a third, and the names of everyone who talks.
pickers~C~d~~~{L} has a load to sell, and the buyer cheats them each time.~Get a fair price for it, and they carry your bags as far as you like.
pickers~C~d~~~One machine will not stop, and {L} cannot get at the copper behind it.~Switch it off, and they show you the gap that it was standing in front of.
holdouts~C~t~release form~A form in three colours, signed, stamped and never sent.~{L} may not go home without a release form, and has the pen ready.~Bring the form, and nine years of duty are over, and the gate is yours.
holdouts~C~d~~~{L} hears one name on the speaker each morning, and nobody has that name.~Find out who it was, and they stand aside with their hats off.
holdouts~C~d~~~{L} would like to hear the company song from somebody else, just once.~Sing it, all four verses, and you are staff, and staff may go anywhere.
cutters~C~t~dented number plate~A number plate with a 10 on it, dented, and washed.~{L} keeps a space on the wall for the plate of the one who nearly won.~Bring the plate, and they stop the race, for a minute, for you.
cutters~C~d~~~{L} wants to race somebody who is not afraid to lose.~Race, and lose with style, and you have the way through, and a lift.
cutters~C~d~~~{L} has a fuel tank that has stuck open, and no cold hand to close it.~Close it, and they clear the whole tunnel for you.
family~C~t~purple grow lamp~A purple lamp on a bent arm, still warm.~{L} has one lamp for two trays, and somebody took the second.~Bring the lamp back, and you have a bed here, and nobody asks how long.
family~C~d~~~A man comes for the rent, who owns nothing here, and {L} is tired of hiding.~Be the landlord for one evening, sternly, and he never comes again.
family~C~d~~~A child here is ill, and {L} cannot carry her past the gangs.~Take her to a doctor, and every door behind you is held open.
tapers~C~t~white relay~A white relay, no larger than a tooth, that clicks when it is warm.~{L} hears one click missing from the song, and can think of nothing else.~Put the relay back, and they sing you the way to the last room.
tapers~C~d~~~{L} would like to be one person again, for a minute.~Say the old name aloud, and hold a hand, and you are told the truth.
tapers~C~d~~~{L} has forgotten rain, and asks you to do it.~Do the rain, with your fingers, on a tin, and they all let go of the wall.
labdogs~C~t~red rubber ball~A red rubber ball with a number on it, and the marks of many teeth.~She still looks under things for a red ball that somebody threw once.~Throw the ball, and the whole pack brings it back, and sits.
labdogs~C~d~~~Number Five is behind glass, alive, and she can see him.~Break the glass, and all of them walk in front of you.
labdogs~C~d~~~She is still waiting for somebody to say that the test is over.~Say it clearly, and sign the chart, and they go to sleep like dogs.
loaders~C~t~unpaid invoice~An invoice for one crate, with a space for a signature.~It cannot put down its last crate until somebody brings the paper for it.~Bring the paper and sign, and it puts the crate down, and parks.
loaders~C~d~~~There is a bolt in its wheel, and it has gone in rings since the spring.~Take out the bolt, and it carries you wherever you point.
loaders~C~d~~~One pallet has stood empty for eleven years, and it cannot bear it.~Load it with anything at all, and the work is done, and the way is free.
sentry~C~t~visitor's token~A brass token, stamped: VISITOR, ONE DAY.~It lets in anyone with a visitor's token, and has never yet seen one.~Show the token, and it salutes, and walks you round, and explains everything.
sentry~C~d~~~It asks everyone whether the war is over, and does not like MAYBE.~Say yes, and give a date, and it folds its arms and sits down.
sentry~C~d~~~Its lens is so dirty that everyone looks like the enemy.~Clean the lens, and it begs your pardon, and opens up.
eels~C~t~humming power cell~A power cell as long as your hand, and it makes your teeth itch.~It has drunk this whole floor dry, and is still cold.~Roll it the cell, and it winds itself round it, and sleeps.
eels~C~d~~~Its tail is caught in a switch, and with each pull the lights go out.~Open the switch with something dry, and it goes, and the lights stay on.
eels~C~d~~~It can go only where it is wet, and the wet ends here.~Spill water as far as the next room, and it moves out by itself.
movers~C~t~round yellow brush~A round yellow brush, hardly worn.~It lost one yellow brush, and since then it leaves a stripe everywhere.~Bring the brush, and it cleans before you, and nobody hears your steps.
movers~C~d~~~One spot on the floor will not come out, and it has begun to talk to it.~Paint over the spot, and it opens the cupboard with the keys.
movers~C~d~~~It wants one person, just once, to wipe their feet.~Wipe your feet, and it holds each door for you, all the way down.
gulls~C~t~tin fish~A fish cut out of a tin, on a string, with bite marks.~It still looks for a tin fish that somebody used to dangle for it.~Dangle the fish, and lead them all to wherever you want screaming.
gulls~C~d~~~Its foot is caught in a net, and the others have begun to look at it.~Cut the net, and it brings you things for a week, some of them useful.
gulls~C~d~~~A loud machine runs under the nest, and no egg has ever hatched there.~Stop the machine, and they scream only at other people.
raptors~C~t~pocket beacon~A beacon no larger than a thumb, still blinking.~It has circled for years, waiting for a signal to come home.~Switch on the beacon, and it lands on your arm, and shuts down.
raptors~C~d~~~One wing is bent, and it can only turn left.~Bend the wing straight, and it flies ahead, and shows you what it sees.
raptors~C~d~~~It has room for one last picture, and is saving it.~Stand still, and smile, and it takes the picture, and flies off, finished.
centaurs~A~t~long-handled brush~A brush on a very long handle.~It had a groom once, and still turns its side to whoever stands at the wall.~Brush it, twice on each side, and it walks you to the door.
centaurs~A~d~~~The hay hook has caught in its shoulder, and somebody above keeps pulling.~Take out the hook, and it stands between you and anything.
centaurs~A~d~~~It can smell grass, and there is a gate in the way.~Open the gate, and it is gone, and so is most of the gate.`;
  // one in four: somebody who should not be there. eras ~ prisoner or lost ~ who ~ look ~ need ~ gives (door, trap, want, way)
  X.souls = `
F~prisoner~a girl with cut hair~A girl with cut hair sits tied to a post, and has nearly chewed through.~She needs a sharp edge, and somebody to go first.~way
F~prisoner~an old trader~An old trader sits in a pit with his shells still in his ears.~He needs a line let down, and a reason to trust it.~door
F~lost~a boy with a basket~A boy with a basket of eggs has been walking in rings for two days.~He needs to be led out, and he will not leave the eggs.~trap
F~lost~a woman who counts steps~A woman walks the wall with one hand on it, counting under her breath.~She has lost her light and will not say how long ago.~way
F~prisoner~a raider's brother~A young man is tied with his own belt, and is more ashamed than hurt.~He needs his brother not to hear about this.~want
A~prisoner~a tax clerk~A tax clerk in one shoe is chained to a barrel, still keeping accounts.~He needs the key, and his other shoe.~door
A~prisoner~a singer~A singer with a black eye sits in a cage, humming to keep warm.~She needs the cage opened quietly, which she has never been.~want
A~lost~a mapmaker~A mapmaker has drawn this room eleven times, and it is never the same.~He needs somebody to hold the other end of the tape.~way
A~lost~a miner's widow~A woman with a covered lamp is looking for a boot she would know.~She needs help to move one stone.~trap
A~prisoner~a page boy~A page boy is locked in a cupboard with a letter in his sock.~He needs out before the hour is up, and will not say which hour.~door
F~lost~a singer with no voice~A young singer opens her mouth at you, and nothing comes.~She needs warm water, honey and an hour of quiet.~want
F~prisoner~a spear-maker~A spear-maker has been kept here to work, with a line round his ankle.~He needs the line cut, and his good stone back.~trap
F~lost~two small brothers~Two small brothers hold hands in the dark, and each says the other is afraid.~They need a light, and somebody who does not laugh.~door
A~lost~a drunk priest~A priest without shoes asks you, very politely, which way is up.~He needs an arm, and no questions before breakfast.~way
A~prisoner~a horse dealer~A horse dealer sits in a barrel with the lid nailed on, still bargaining.~She needs the lid off, and offers you a third of nothing.~want
A~lost~a bride~A girl in one good dress has been sitting here since yesterday, thinking.~She needs somebody to ask her what she wants to do.~trap
C~lost~a night nurse~A nurse with a torch in her teeth is looking for a patient who can walk.~She needs one more pair of eyes for an hour.~want
C~prisoner~a boy who sells maps~A boy sits locked in a ticket booth, selling maps through the slot.~He needs the booth opened, and says the last map was wrong.~door
C~lost~an old man with a dog lead~An old man holds a dog lead with no dog on it.~He needs you to whistle, because his teeth are gone.~trap
A~lost~a deaf old soldier~An old soldier stands guard here for a war that ended.~He needs an order, given properly, to go home.~trap
C~prisoner~a courier~A courier is cuffed to a pipe, and her case is cuffed to her.~She needs a cutter, and ten minutes of your trust.~door
C~prisoner~a company man~A man in a good suit is tied to a chair with cable, and offers you a job.~He needs you not to ask which company.~want
C~lost~a boy with a dead lamp~A boy with a dead lamp has followed the green arrows since morning.~The arrows go in a ring, and he needs somebody to say so.~way
C~lost~a woman in a paper gown~A woman in a paper gown asks you what year it is.~She needs shoes, a blanket and a gentle answer.~trap
C~prisoner~a maintenance man~A maintenance man is shut in his own tool cage, with the key in sight.~He needs a long stick, or a short friend.~way
F~lost~a midwife~A midwife with a clean bundle has been sent for, and nobody came to meet her.~She needs a guide, quickly, and both hands free.~way
F~prisoner~a man in a net~A man hangs in a net under the roof, and wishes you good morning.~He needs the net let down slowly; he has asked others.~trap
F~lost~a goat girl~A girl is following the voice of a lost goat, and the goat is following her.~She needs somebody to make her stand still for once.~way
F~prisoner~a dyer~A dyer with blue hands sings one song all day, to annoy those who took her.~She needs the rope off, and says that she can run and sing.~door
F~lost~a sleeping hunter~A hunter sleeps against the wall with his spear up, and his feet still run.~He needs waking, from further away than you think.~trap
F~prisoner~a chief's son~A chief's son sits here in good furs, and has waited since autumn to be paid for.~He needs a knife, or a father who can count.~want
F~lost~a man who argues~A man is telling his left hand to go back the way they came.~He needs somebody to take its side.~door
F~prisoner~a healer~A healer is tied by a long cord to the bed of a sick raider.~She needs one herb, and after that no cord will hold her.~trap
F~lost~twin sisters~Two sisters stand back to back, and each says that the other one is lost.~They need somebody older, who says which way is home.~way
F~prisoner~a boatman~A boatman sits in a pit meant for roots, eating the roots.~He needs a strong arm, and he brings the best roots along.~want
F~lost~a very old woman~A very old woman in her best beads came down here to die, and is bored.~She needs an arm back up, and some soup.~want
A~prisoner~a cook~A cook is chained to his own stove, and has salted everything in protest.~He needs the chain off, and says that the soup on the left is safe.~trap
A~lost~a rat catcher~A rat catcher walks in front, and one large rat walks behind him.~He needs to be told about it gently.~way
A~lost~a duellist~A duellist with half a moustache is looking for the man who has the other half.~He needs a second, and a mirror.~want
A~lost~a governess~A governess is counting children: one, two, three, four, five, and she had six.~She needs the sixth, who is standing behind you.~door
A~prisoner~a printer~A printer is locked in with a press, printing money with one word misspelt.~She needs to be out before anybody here learns to read.~door
A~lost~a man in three coats~A pale man in three coats says that he is a ghost, and asks for cheese.~He needs to be believed, and fed.~way
A~prisoner~a bailiff~A bailiff is tied up in his own red tape, and has counted the knots.~He needs scissors, and will sign for them.~trap
A~lost~a piano tuner~A piano tuner was sent for in the spring, and one string is still flat.~He needs a quiet minute, and the way to the piano.~want
A~prisoner~a student~A student hangs by the wrists, and has an examination on Monday.~She needs to be let down, and asked about the kings.~door
A~lost~a nun~A small nun with a large crossbow is looking for the spectacles on her own head.~She needs to be told before she aims.~trap
A~prisoner~a child lord~A boy in velvet has been lord of all this since Tuesday, and may not go out.~He needs one afternoon, a ball, and nobody who bows.~want
A~lost~a gravedigger~A gravedigger has dug through from the next hill, and says sorry about your floor.~He needs to know which churchyard this is.~way
C~lost~a newsreader~A newsreader in a good jacket and striped pyjama trousers asks if you are the car.~She needs to be on the air at six, and will not say which six.~door
C~lost~a delivery boy~A boy with a flat box has been delivering it to this floor since Monday.~He needs a signature, and nobody to open the box.~way
C~lost~a small grey robot~A small grey robot asks how many people live here, and writes down NONE.~It needs one honest answer, and then it can go home.~want
C~lost~nine children on a rope~Nine children on one rope are waiting for the teacher, who has gone to look.~They need somebody to hold the front of the rope.~way
C~prisoner~a locksmith~A locksmith is cuffed to a door that she has already opened.~She needs her left hand free, and laughs about it, briefly.~door
C~lost~a diver~A diver in full gear stands in a dry corridor, reading the depth.~He needs somebody to say that the helmet may come off.~trap
C~prisoner~a woman behind glass~A woman behind glass says that the one who locked her in has her face.~She needs you to decide quickly which of them to believe.~trap
C~lost~a new cleaner~A cleaner on his first day has a map of another building.~He needs a mop, a toilet and a kind word, in that order.~way
C~prisoner~a judge~A judge is taped to a chair, and finds you in contempt.~She needs the tape off, and adds that it changes nothing.~door
C~lost~a soldier~A soldier is holding this room, with the map of a different war.~He needs to be relieved, by somebody with a loud voice.~trap
C~prisoner~a magician~A magician hangs by his feet in a locked glass box; the last step went wrong.~He needs the box tipped, and nobody told.~want
C~lost~an old woman with two bags~An old woman with two bags is waiting for the lift, and has been told soon.~She needs the bags carried, and the lift called a liar.~want`;
  // one thing in each place that does not belong: eras ~ what you see ~ words
  X.oddities = `
FAC~A loaf lies on a stone thick with dust, and it is still warm.~loaf,bread
FA~A pair of child's shoes stands by the wall, wet with today's dew.~shoes
FAC~Somebody has swept this one room, and only this one.~floor
FA~A swallow has built its nest here, far from any sky.~nest,swallow
FA~An apple tree as high as your knee grows here in the dark, in fruit.~tree,apple
AC~There is a chair here, facing the wall, and the wall has been polished by eyes.~chair,wall
F~A flat stone is set here as a seat, facing the wall, and it is worn.~seat,stone
FA~A sea shell lies here, days from any sea, and there is water in it.~shell
FAC~Your own name is scratched low on the wall, in old dust.~name
F~A ring of fresh flowers lies on the ground, tied with your people's knot.~flowers,knot
F~A net hangs here to dry, and drips, and there is no water near.~net
F~A white stone lies in every room so far; this one has a face.~stone,face
F~One footprint is pressed in the solid rock, and it is wet.~footprint
A~A clock stands here and ticks, and somebody has wound it.~clock
A~A tea set for two is laid out on a crate, and both cups steam.~tea,cups
A~A wedding dress hangs from a hook, and it was ironed today.~dress
A~A window is painted on the wall, and it has rained on the sill.~window
A~A cat sits here, clean and fat, and watches you as a host would.~cat
A~A ladder stands in the middle of the floor and reaches nothing.~ladder
C~A phone on the wall rings once as you come in, and stops.~phone
C~A vase of real tulips stands on the floor, and they are open.~tulips,vase
C~A paper letter lies here, stamped and sealed, to this very room.~letter
C~A small wooden boat lies on a cabinet, and its sail moves.~boat
C~The lights here are candles, forty of them, and no one is about.~candles
C~A park bench is bolted to the floor, with fresh crumbs on it.~bench,crumbs
FAC~One set of footprints goes to the middle of the room, and stops there.~footprints
FAC~A broom stands upright in the middle of the floor, on its own.~broom
FAC~A round stone has been put to bed here, with a blanket up to its chin.~stone,blanket
FAC~A wooden plug with a ribbon on it sits in the wall, at the height of your knee.~plug,ribbon
FAC~One corner of this room smells of fresh bread, and the others do not.~corner,bread
FAC~A feather comes down slowly in front of you, and there is no bird.~feather
FA~A brown rabbit sits here, washing one ear, as if this were a field.~rabbit
FA~A heap of snow lies in the warm corner, and does not melt.~snow
FA~A snail is crossing the floor, and by its track it has come a long way.~snail
FA~A cherry stone lies on the floor, wet, as if just spat out.~cherry,stone
F~A fishing line hangs down through a crack in the roof, and jerks.~line,fishing
F~A stone as big as a cat lies here, warm, and you could swear that it moved.~stone
F~A ring of white mushrooms stands on the bare floor, and they are from this morning.~mushrooms,ring
F~A bowl of scraps is set out here for a dog, full, and there is no dog.~bowl,scraps
F~A small grey bird sits here, and says one word in your mother's voice.~bird
F~Fish bones are laid on the floor in the shape of a hand, and it points.~bones,hand
F~A drawing of you is in the dust here, with your pack on the wrong side.~drawing,dust
A~A bath stands here, full and hot, with a wooden duck in it.~bath,duck
A~A cake stands on a box, with the right number of candles for you.~cake,candles
A~A pair of spectacles lies on an open book, and the glass is still warm.~spectacles,book
A~A signpost stands here with two arms, and both of them say HOME.~signpost
A~A rocking horse stands here, and it has not quite stopped.~horse
A~A door as long as your finger is set in the foot of the wall, with a step.~door,step
A~A white wig on a stand turns a little, to keep its face to you.~wig
A~A suit of armour stands here with a flower pot in its hands.~armour,flower
A~A breakfast stands on a tray, with a card: FOR THE NEXT ONE.~breakfast,card,tray
A~A kite string comes out of the solid wall, and something pulls at it.~string,kite
C~Forty small shoes stand in a row, and they are all left ones.~shoes
C~A street lamp stands here, indoors, in its own small rain.~lamp,rain
C~A machine here sells umbrellas, and its flap is still swinging.~machine,umbrellas,flap
C~A hen walks through the room, from door to door, like somebody late for work.~hen
C~A door mat lies before a blank wall, and it is worn.~mat,wall
C~A radio plays the morning news of a town that you have never heard of.~radio
C~A goldfish in a bag hangs on a hook, with a label: HE KNOWS.~goldfish,label
C~One round patch of the floor is dry, as wide as an umbrella, and the rest is wet.~patch,floor
C~A grand piano stands here, and no way into this room is wide enough for it.~piano
C~Six pigeons sit on a pipe, with numbers on their backs, in order.~pigeons
C~An alarm clock rings in a drawer, politely, and stops by itself.~clock,drawer
C~Some knitting lies on a chair here, and the needles are warm.~knitting,needles`;
  // ---- traps. id ~ eras ~ name ~ four signs a careful player can notice ~ what it does ~ how it is stopped ~ how it is turned on those who live here ~ M mundane, D dangerous, X deadly ~ what it leaves ~ words ~ what it was built to protect
  X.traps = `
spikepit~FA~covered pit~The floor sounds hollow under one long mat of dust.|Small bones lie along one line on the floor, and none beyond it.|A draught comes up through the floor, where no draught should be.|The dust lies flat here, and everywhere else it has been walked in.~The floor folds, and you drop on stakes.~Walk the edge; the frame holds a careful foot.~Leave a coat on the far side, and let them run for you.~D~Crippled~pit,mat~It was dug to keep wolves from the grain, and later nobody asked who the wolves were.|It guards the place where they once laid their children to sleep.
logfall~FA~hanging log~A line of clean bark shows high on the wall, where something swings.|Two ropes go up into the dark, and both are as tight as a bowstring.|There is a dent in the far wall, as high as your chest, as wide as a head.|Wood dust has fallen in a straight line down the middle of the way.~A log as long as a boat swings down the passage.~Cut the line while you lie flat.~Tie your own line to it, and pull when they come.~D~Crippled~log,line~It was hung against raiders, to hold the passage while the old people got away.|The log was meant for one man, and he never came.
netfall~FAC~drop net~Four small weights hang over the way, and dust does not hang.|One square of the roof is darker than the rest, and it sags.|Fine threads run up the wall on both sides, and meet above you.|A feather hangs in the air over the way, and turns, and does not fall.~A net falls, and pulls tight.~Unhook one corner, and it falls beside you.~Bring them under it with a loud noise.~M~Bound~net,weights~It was made to catch without hurting: somebody here wanted visitors who could still talk.|It guards the way to the stores, and has mostly caught the cook.
darts~FA~blow holes~Seven holes, a finger wide, look at you from the wall.|Thorns lie along the foot of one wall, swept together, with their tips all black.|One stretch of wall has been wiped clean, and the moss beside it is dead.|You hear a faint whistle each time the air moves, always from the same side.~Small thorns fly out at the height of your neck.~Stop the holes with clay or cloth.~Blow a horn from this side, and they come through the thorns.~D~Poisoned~holes,thorns~It stood before the healer's store: what kills in the thorn cures in the cup.|It was built to guard a secret, and the secret was where to stand.
rollstone~FA~rolling stone~The slope is swept clean, and there is a groove down the middle.|A round stone stands at the top of the slope, and it has no reason to be round.|The foot of the slope is paved with things that were not always flat.|A pebble rolls past you down the groove, very straight, as if to show you how.~A round stone comes down the groove, faster than you can run.~A wedge under its lip keeps it where it is.~Let it go while they climb.~X~Crippled~stone,groove~It closes the way for good when it stops: whoever cut it was ready to stay inside.|It was cut to guard the spring in a dry year, when people killed for water.
flood~FAC~water gate~The walls are wet to the knee, though the floor is dry.|A line of weed runs along the wall, too high up to have grown there.|You hear water behind the wall, and it is higher than you are.|Small gutters are cut in the floor, and they all run inward.~Water comes in from the side, all at once.~Jam the gate with anything that will not float.~Open it when they are on the lower step.~D~Choking~water,gate~It was built to put out a fire, and then somebody thought of thieves.|It drowns this room to save the one behind it.
smoke~FA~smoke pot~A little pot hangs over the door, black at the lip.|The roof is black over this one spot, and there was never a fire under it.|The air bites at the back of your nose, and you have lit nothing.|No spider has built here, and they have built everywhere else.~The pot tips, and you cannot breathe or see.~Put a lid on it, or stand below it with a wet cloth.~Carry it to their sleeping place and tip it there.~M~Choking~pot,smoke~It was hung up against wasps, and people turned out to hate it just as much.|It guards a sleeping place: whoever lay there wished to wake up first.
beesack~FA~hanging nest~Something hums in a sack over the way.|Three dead hornets lie on the floor in a ring, under nothing that you can see.|There is a smell of honey, and no flower for a day's walk.|A grey bulge hangs from the roof, and it breathes.~The sack splits, and it is full of hornets.~Hold a smoking stick under it, and wait.~Throw it into their room, and shut the way.~M~Poisoned~sack,nest~Somebody tended them for years, to guard the honey and the door with one set of stings.|It was put up in spring by someone who needed one quiet summer.
snare~FA~neck snare~One loop hangs open at the height of a throat.|A young trunk is bent over in the dark, and nothing bends like that by itself.|The dust on the path has been brushed with a branch, very carefully.|A line as thin as a hair shines when your light passes, and then it is gone.~The loop closes and pulls you up.~Put a stick through it, and it takes the stick.~Move it one step to the left; they know where it was.~D~Choking~loop,snare~It was set for meat by hungry people, and it does not know the difference.|It guards the path to the hearth: friends are told to duck.
drumfloor~F~drum floor~The clay here has a skin stretched under it.|Pebbles on the floor jump a little at each step you take.|Your steps sound twice here: once at your feet, and once further in.|The floor is warmer than the wall, and gives like a belly.~Your step booms, and the whole place turns its head.~Walk on the seams, where the skin is tied.~Throw stones on it from far away, and go the other way.~M~Frightened~floor,skin~It guards nothing: it only tells, and the rest of the place does the guarding.|They danced on it once; later they slept better for it.
tarpool~F~tar pool~The puddle is black, and a feather stands upright in it.|A bird's foot sticks up out of the puddle, as if the bird had dived.|There is a smell of pitch, and your light does not come back from the floor.|A sandal lies in the middle of the way, and you wonder why it was left.~Your foot goes in, and it does not come out.~Lay branches over it.~Cover it with leaves, and be seen on the far side.~M~Bound~tar,puddle~They boiled pitch for boats here, and when raiders came they took off the cover.|It lies before the stores, and holds a thief until there is light to see him by.
bonefall~F~bone stack~A stack of skulls stands higher than it should, and one is tied.|All the skulls have been turned to look at one spot, and you are nearly on it.|One tusk sticks out of the stack at the height of a hand, and it has been polished.|There is a hair rope in among the bones, and no bone ever grew hair.~The stack comes down on you, tusks and all.~Untie the one, and sit it on the floor.~Tie a new line across their path.~M~Bleeding~skulls,stack~The dead were asked to guard the dead, and this was how they said yes.|It was piled up to protect an old chief, by people who did not much like him.
scything~A~swinging blade~A thin curved cut runs along both walls at the height of your belt.|Every cobweb in this passage has been cut off at the same height.|A fine line of rust lies across the floor, from wall to wall.|The lamp brackets here are set very low, or very high, and never between.~A blade as wide as the passage swings out of the wall.~Drive a wedge in the slot, and it stops with a cough.~Run through crouched, with something tall behind you.~X~Dismembered~blade,slot~It was made to guard a crown, and the crown was sold to pay for it.|A clock maker built it for a nervous man, and tested it on a cow.
crossbow~A~set crossbow~One brick is missing, and in the hole there is a glint.|The far door has nine small holes in it, all at the height of a heart.|You smell fresh oil, where nothing else has been oiled for years.|A wire as thin as a whisker crosses the way at your shin.~A bolt comes out of the wall at the height of your chest.~Reach in and lift the string off.~Turn it round on its shelf; it does not mind.~D~Bleeding~bolt,crossbow,brick~It guards the strong room, and it has shot the butler twice.|A widow set it, to be sure of one visitor.
fallgate~A~falling gate~There are deep dents in the sill, in a row.|A row of iron points looks out of a slot over your head.|The dust on the sill has been pressed into small square holes.|Two chains run up into the wall, freshly greased, and they shiver.~An iron gate drops behind you, and something opens before you.~Stand a barrel under it.~Drop it between two halves of them.~D~Crippled~gate,sill~It was meant to hold thieves alive, for a judge who paid by the head.|It shuts off the silver first, and lets the servants explain themselves after.
gasjar~A~glass jars~A thread runs over the floor, and there are jars above the door.|The paint has come off the door in long yellow tears.|A mouse lies on its back here, and another, and another.|There is a shelf over the door, and nobody puts a shelf over a door.~The jars break, and the air turns yellow.~Cut the thread low, and hold the end.~Carry a jar along; it breaks as well anywhere.~D~Choking~jars,thread~An alchemist put it there to guard his recipes, which were mostly for this.|It was meant for moths, and the label says so.
floorplate~A~loose flagstone~One flagstone has no dust in its joints.|One stone in the floor is clean, and everything round it is stained.|The floor is laid in a pattern of fours, and in one place there are five.|Small round holes run round one flagstone, like stitching.~The stone sinks a finger, and spears come up round it.~Lay a plank from edge to edge.~Paint the safe stone, and let them trust the other.~D~Bleeding~flagstone,stone~It lies on the short way to the silver; servants were shown the long way.|The mason put his mark on the safe stones, and took it off when he was not paid.
oilstair~A~oiled steps~The third step shines, and the others do not.|One step smells of lamps, and a dead moth is stuck to it.|Hand marks go down the wall beside the third step, and they went down fast.|A lamp hangs over the foot of the stair, for no good reason, on a very thin cord.~You go down on your back, and a lamp follows you.~Throw ash or sand on it.~Light it from the top when they are half way.~D~Burning~step,oil~It was meant to stop a mob, and it has stopped two aunts and a harp.|It guards the cellar from the people upstairs.
chestneedle~A~needle lock~A tiny hole sits beside the handle, and the brass round it is green.|The handle is worn on one side only, by people who knew which side to hold.|A dead wasp lies on the sill below the handle, and there is no nest.|The handle is prettier than the door deserves.~A needle comes out, and your arm goes cold.~Hold the hole shut with wax while you turn.~Offer them the box, and ask them to open it.~M~Poisoned~needle,hole,handle~It was fitted for a jealous husband, and it caught him first.|It guards letters, which is why the dose is small.
mirrorlight~A~burning mirror~A black line is scorched across the floor, thin as a pen.|There is a smell of burnt cloth, and a small round hole in the curtain.|A spot of light crawls over the floor by itself, and the stone under it ticks.|The mirrors are cleaner than anything else in the place.~A beam of light falls through a lens and finds your sleeve.~Turn the mirror a hair, or hang a cloth on it.~Wait for noon, and turn it on their door.~D~Burning~mirror,lens,line~It was built to light a candle from a long way off, and then someone stood between.|It guards the great glass from people with greasy fingers.
cartrun~A~loaded cart~The rails slope towards you, and a block sits under one wheel.|Long bright scratches run along both walls, at the height of a cart.|The rails shiver, very slightly, and nothing is coming.|A rope goes across the track at the height of a knee, and up into the dark.~A cart of rock comes down out of the dark.~Put a second block behind the first.~Kick the block away when they are on the rails.~D~Crippled~cart,rails,block~The miners set it when they heard the soldiers, and the soldiers came another day.|It was meant to close the gallery with the good ore, the day before the count.
powdertrail~A~powder line~A grey line of dust runs too straight to be dust.|The floor has been swept, and one thin line was forgotten, from wall to wall.|You smell bad eggs, and see a striker set low in the wall.|There are scorch marks here, all pointing one way, like grass after a flood.~A spark runs past your boots, and the wall comes in.~Break the line with your heel, in two places.~Lead the line to their side, and keep the spark.~X~Dismembered~powder,line~It was laid to bring the roof down on a secret, and the secret left by the back.|The last one out was to light it, and nobody has been the last yet.
grille~C~live grating~A dead rat lies on the grating, and it is smoking.|The hair on your arms stands up, and points at the floor.|A mat with a picture of a cat lies on the grating, and the cat is burnt through.|The grating hums, and the puddle beside it has small rings in it.~The floor bites, and your knees go.~Throw a wet cloth across two bars, and wait for the bang.~Wet the floor, and call them in.~D~Dazed~grating,floor~It keeps staff out of the machine room, and the staff all had cards.|Somebody wired it up to guard one small fridge.
turret~C~ceiling gun~A small round lid in the ceiling is newer than the rest.|The far wall has been plastered over in neat round patches.|Something over your head says click, and a little later, click.|A line on the floor says STAFF ONLY, in two languages and one row of dents.~The lid drops, and a gun looks for you.~Hold a lamp in its eye, and cut the cable behind the panel.~Pin your badge on one of them.~D~Bleeding~gun,lid,ceiling~It was bought second-hand to guard a door, and the door has been moved since.|It guards the wages, which have not been here for nine years.
foam~C~foam nozzles~Rows of nozzles point down, and the floor is oddly soft.|Grey lumps stick to the wall, and one of them has a shoe in it.|It smells of wet biscuits in here, and all the corners of the room are round.|A red tap stands by the door, beside a drawing of a very calm man.~Grey foam falls, and sets like stone.~Turn the red tap by the door the wrong way.~Shout FIRE, and stand outside.~M~Bound~nozzles,foam,tap~It puts out fires, and whoever set it to work by hand had a visitor in mind.|It was put in to save the machines, and it counts people as dust.
crusherdoor~C~closing doors~There are bright scrapes on the inside of both doors.|A suitcase stands between the doors, half as thick as it was.|The doors stand open, and both of them are trembling.|The lamp over the frame is green, and there is a tooth in the rail.~The doors shut on whatever is between them.~Jam the rail with a tin.~Be on the far side, and hold up something they want.~D~Crippled~doors,rail~It was a safety door, until somebody changed which side was to be safe.|It keeps the cold in and the curious out, in that order.
laserline~C~cutting line~A poster on the wall has been cut in half, very neatly.|Dust sparkles in one thin line across the hall, and nowhere else.|A moth flies ahead of you, and then there are two halves of a moth.|Somebody's long hair lies on the floor, cut off level, all on one side.~A red line crosses the hall at the height of your ribs.~Breathe smoke at it, and go under.~Put a mirror where the line begins.~X~Dismembered~line,poster,beam~It cut sheet steel by day, and at night they left it on to guard the sheet.|It protects a painting that was a copy.
sonic~C~howler~The dust on this floor lies in rings.|Every pane of glass in here is gone, and swept into one corner.|Your teeth itch, and there is a cone on the wall, as wide as a hat.|The cats' bowls here are full, and no cat comes near them.~A sound comes that you feel in your teeth, and you fall.~Stuff the cone with anything soft.~Turn the cone round; it hates everyone the same.~M~Dazed~cone,speaker,dust~It was made to clear crowds, and somebody took it home.|It guards a sleeper who is deaf.
gasvent~C~sleeping gas~The plants in this room are all lying down.|The clock, the fan and a fly on the sill have all stopped.|A chair faces the vent, with a blanket and a good book, open at page one.|There is a sweet smell, and you have been reading the same sign for some time.~The vents sigh, and your legs forget you.~Shut the vents, or keep a mask on.~Send it down the duct to their beds.~M~Dazed~vent,plants~It was for patients who would not settle, and later for visitors who would not leave.|It guards the medicine, and it is made of it.
magnet~C~ceiling magnet~Spoons, nails and one knife are stuck to the ceiling.|The zip of your coat stands up by itself.|A wheelchair hangs from the ceiling, folded, like something asleep.|There is rust on the ceiling, in the shape of a ring.~Your metal goes up, and some of you goes with it.~Pull the plug behind the panel, and stand aside.~Wait until they have drawn their weapons.~D~Crippled~magnet,spoons~It lifted cars once, and it was never told to stop at cars.|Somebody put it up against knives, after a party.
liftfall~C~cut cable~The lift stands open, and its floor is a hand too low.|The call button is lit, and has been pressed so hard that it is cracked.|A sign in the lift says SIX PERSONS, and somebody has scratched: ONCE.|The cable hums on one note, and then on a lower one.~The cable gives, and the lift goes down without waiting.~Drive a bar through the guide rail.~Press the button, and step out again.~D~Crippled~lift,cable~It was cut by the last man up, so that nobody could follow.|It protects the upper floors from everybody who deserves them.
coldburst~C~frozen pipe~One pipe has a collar of ice, and the bolt on it is loose.|Frost has grown on the floor in the shape of a star, with a glove in the middle.|Something ticks inside the pipe, and faster when you are near.|The paint has come off one wall in curls, from cold and not from heat.~The collar bursts, and the room goes white.~Tighten the bolt with a cloth round your hand.~Loosen it one more turn, and knock.~D~Freezing~pipe,bolt,ice~Somebody loosened it on purpose: there was one door here they could not lock.|It keeps the samples cold, and the robbers colder.
minebox~C~grey box~A box the size of a loaf sits where no box should, and it ticks.|A small grey box stands in the exact middle of the way, where nobody puts things.|A lamp as big as a pea blinks down by the floor.|Somebody has drawn a wide chalk ring on the floor, and written: NO.~It stops ticking.~Slide a card under it, and move it without lifting.~Leave it by their door, and ring.~X~Dismembered~box~It was left behind by people who meant to come back for something.|Whoever put it there was guarding their own way out.`;
  // ---- doors: what you see, by era and by kind of door. The words of the way through are in X.through
  X.doors = {
    F: {
      open: ["A gap in the rock, with a hide pushed to one side.", "A low arch, and nothing in it.", "The way goes on between two posts.", "Two stones stand apart, just wide enough.", "A short passage, black with old hands.", "The wall simply ends, and the dark goes on.", "The way is low here, and the roof has been polished by heads.", "Two tusks stand in the ground, and you go between them.", "A gap between two boulders, as wide as a wide person.", "The stone opens like a mouth, and breathes out.", "A curtain of strung shells hangs here, tied back with a cord.", "Three flat stones make a frame, and nobody remembers who set the top one.", "The floor drops by one step here, and the wall lets you through.", "A row of posts crosses the way, and one is missing.", "Roots hang over this gap like hair, and you push them aside.", "A hole at the height of your knee, with a smooth lower edge."],
      stuck: ["A slab has slipped, and only its edge shows a way.", "A wall of stakes blocks the way, swollen with wet.", "A boulder has rolled half across.", "Earth has slid down over the gap.", "Two slabs have settled against each other, and they grind when you push.", "A fallen trunk fills the gap from side to side.", "Mud has come in and set here, up to the height of your chest.", "A hide was stretched over this gap, and has dried as hard as wood.", "A stone was pushed into the gap from this side, and has sunk.", "Dry thorn is packed into the gap, as thick as a wall."],
      locked: ["A flat stone fills the way, with a hole in it for a peg.", "A log door hangs here, held by a peg from the far side.", "A round stone sits in a groove, pinned in place.", "Thick posts are tied across, with a knot that needs its toggle.", "A slab hangs from above, and one peg keeps it there.", "A gate of ribs is shut, and there is a peg hole in the middle.", "A gate of antlers is tied shut, and one peg goes through the knot.", "A flat stone stands on its edge in the way, and a peg keeps it from rolling.", "Two logs cross here, and where they cross there is a hole for a peg.", "A woven gate is let down here, as heavy as a wall, and pinned."],
      barred: ["A trunk lies across the far side of this gate.", "You feel a bar behind the slab, and you cannot reach it.", "Stakes are wedged against this from the other side.", "The gate gives a finger, and stops against wood.", "Somebody has rolled a stone against the far side, and left a crack.", "A thick rope holds this shut, and the knot is on the other side.", "You push, and something on the other side is thicker than your push.", "Three spears are put through the loops on the far side of this gate."],
      hidden: ["One stone in this wall has no moss on it.", "A draught comes from behind a painted shape.", "The clay here is a different brown.", "Roots cover one place, and they are not growing there.", "A flat stone sounds thin when you knock.", "The floor marks run straight into the wall.", "One painted animal on this wall has no back legs: the wall stops there.", "The smoke from your light goes into this wall.", "A heap of brushwood lies against the wall, and there is no dust on it.", "One part of this wall is hide, painted like stone."],
      trapped: ["The way is open, and there is a cord across it at your shin.", "A gate of sticks stands ajar, a little too kindly.", "The hide over this gap is tied to something above.", "Someone has swept the ground before this gap, and nowhere else.", "The gap is clear, and a thin line of gut shines in your light.", "One post of this gate stands in a hole that is too wide for it.", "The gap is clear, and a stone hangs over it that need not be there.", "A fine fat hare lies in this gap, with a string on its foot.", "The earth in this gap has been dug, and patted flat again."]
    },
    A: {
      open: ["An archway, without a door in it.", "The door is off its hinges, and stands beside its own frame.", "An open door, and a cold passage behind it.", "A curtain hangs in the way, and moves.", "Three steps and a low arch.", "The door stands open, held by a brick.", "A pair of doors, both open, and a mat that says nothing.", "The door was taken for firewood, and the hinges are still here.", "A gap where the wall gave up, and people have used it since.", "Two steps up, a crooked frame, and no door.", "A door with a round hole in it, as big as you are.", "The door is held open by a chair, and there is a book on the chair.", "A low door stands open; everybody tall has hit the beam.", "An iron gate, open, sunk in the mud to its lowest bar.", "A doorway with a step worn like a spoon.", "A passage begins behind a cupboard, and the cupboard is pushed aside."],
      stuck: ["An oak door, swollen in its frame.", "The hinges have rusted, and the door moves an inch.", "Something heavy lies against the other side.", "The door has dropped, and sits on the floor.", "The key is in the lock, and broken off there.", "The door has been painted shut, twice.", "The door opens as far as your elbow, and groans.", "The stone over the door has come down a finger, and sits on it like a hat.", "Somebody has nailed a plank across, on this side, in anger.", "Barrels have rolled against the far side, by the sound of it."],
      locked: ["An iron door, with a key hole as big as your thumb.", "An oak door with three bands and one good lock.", "A gate of flat bars, locked.", "A narrow door, painted green, with a brass lock.", "A heavy door, with a small shutter at the height of your eyes.", "A door with no handle, only a key hole.", "A door with two locks, and one of them is only painted.", "A low iron door, such as people build who have something.", "A handsome door with a brass lion on it, and the key hole is in the lion.", "A plain door with a very good lock."],
      barred: ["You push, and a bar on the far side pushes back.", "The door has no lock; it is barred from the other side.", "A drop bar shows through the crack, out of reach.", "Two brackets hold a beam on the far side; you see its shadow.", "Furniture is piled behind this door, and a chair leg shows.", "The bolt is on the other side, and it has been oiled.", "The door gives at the top, not at the foot, and wood knocks on wood behind it.", "Somebody has put an oar through the handles on the other side."],
      hidden: ["One panel of the wall is warmer than the rest.", "There is a scratch on the floor, in a quarter circle.", "A shelf here has no dust on one end.", "The mortar round one stone is only paint.", "Your lamp flame bends towards a blank wall.", "The rows of bricks do not quite meet in the corner.", "A portrait hangs here, and the wall behind it is cold.", "One coat hook on this wall turns.", "There are eight panels on this wall, and seven have worm holes.", "A mouse runs into this wall without slowing down."],
      trapped: ["A door stands ajar, and a thread runs from its handle.", "The door is unlocked, which nothing else here has been.", "The handle is very clean, and the hinges have a spring.", "The door stands open a hand, and there is a string across the hand.", "Nothing is wrong with this door, except the four small holes round it.", "The floor before this door is scorched in a half circle.", "The door is open, and a very thin gap runs all round the stone before it.", "A purse lies on the step of this door, and a thread lies on the purse.", "Someone has scratched a small skull under the handle, as a favour."]
    },
    C: {
      open: ["The door has slid half way, and stopped there for good.", "An open hatch, with a yellow edge.", "A gap in the wall panels, and a corridor behind it.", "Two doors stand open and hum.", "A doorway with a strip curtain, stiff with dirt.", "The frame is here, and somebody has sold the door.", "The door slides open, thinks, and stays.", "A round hatch, open, with a rung above it.", "A fire extinguisher holds this fire door open, which is against the rules.", "There was a wall here, and a machine did not stop.", "Glass doors stand open, and one of them is only the frame.", "A turnstile, and it turns.", "A yellow arch says MIND THE STEP, and there is no step.", "Two sliding doors, forced apart, with a plank laid across the gap.", "A gap between two lockers leads on, sideways.", "The door is open, and it says PLEASE KEEP CLOSED."],
      stuck: ["The door opens a hand's width, and tries again, and again.", "A shutter has come down crooked.", "Cabinets have been pushed against the far side.", "The door has no power, and no wish to move.", "The rail is bent, and the door rides up on it and stops.", "Foam has set hard in the gap between door and frame.", "The door was painted to its frame, by somebody paid by the yard.", "A trolley is wedged in the gap, with three good wheels.", "The door opens for one hand, and then asks you to stand clear.", "The floor has risen a finger here, and holds the door by its foot."],
      locked: ["A steel door, with a small red light and a slot.", "A pressure door, sealed, asking for a card.", "A glass door, thick as your fist, locked.", "A shutter with a card reader hanging by its wires.", "A white door with no handle and one dark eye.", "A cage door, with an electric lock that still ticks.", "A grey door with a small screen that says NO.", "A glass gate, and behind it a light that goes from red to red.", "A door with a slot, a lamp and a very short temper.", "A steel gate on a rail, held by one thick magnet."],
      barred: ["The door is unlocked, but something is jammed through the handles.", "Steel furniture is stacked behind this door.", "A hand wheel holds it, on the other side.", "A steel bar shows through the glass, dropped in two hooks.", "The lock is dead, but a chain is wound round the far handles.", "Somebody has welded one spot, badly, from inside.", "Somebody has put a fire axe through the handles on the far side.", "The door moves a little, and a shelf full of something rattles behind it."],
      hidden: ["One wall panel has no screws.", "The floor polish stops in a straight line at the wall.", "A poster hangs here, and its lower edge moves.", "A cable goes into the wall, and nothing is on the plan there.", "One ceiling light is on a different switch.", "The back of this cabinet is cold, and the wall is not.", "One locker in this row has no number.", "The skirting stops here, for the width of a door.", "The wall is warm in one place, the size of a person.", "The drinks machine stands a finger away from the wall."],
      trapped: ["The door says WELCOME, and its frame has two dark little eyes.", "It opens at once, before you touch it, and waits.", "The door is ajar, and a wire runs along the hinge.", "The mat before this door is new, and nothing else here is.", "The lamp over this door is green, and the glass before it is cracked in rings.", "There is a neat row of holes in the frame, all pointing at you.", "The door is open, with a clean line in the dust, as high as your neck.", "PLEASE ENTER, says the door, twice, before you have moved.", "There is one shoe in this doorway, and it smokes a little."]
    }
  };
  // ways through, by what is asked. {d} is the difficulty; the score is named by the engine
  X.through = {
    force: ["Put your shoulder to it. Everybody will hear.", "Break it at the hinge side. It is not quiet.", "Hit it until one of you gives way.", "Get something long behind it, and pull.", "Run at it from ten steps back.", "Kick low, where it is rotten or thin.", "Take something heavy, and aim for the middle.", "Put your back to it, and your feet to whatever is behind you.", "Wet it, wait, and push.", "Count to three, all together, even if you are alone."],
    pick: ["Work the lock with something thin and a good ear.", "Take off the plate, and look at how it was made.", "Feel for the pin, and lift it.", "Copy the shape of it, and try, and try again.", "Find the part that was mended, and undo the mending.", "Listen while you turn. It tells you when.", "Try it the wrong way round first; the maker thought of everything else.", "Blow the dust out, and see what is bright with use.", "Wait for the small click, and do not breathe on it.", "Somebody has tried this before you, and left half of a good idea in it."],
    talk: ["Knock, and give them a reason to open.", "Say you are expected. Say it bored.", "Offer something through the gap.", "Tell them what is coming down the passage behind you.", "Ask for help. It is the last thing they expect.", "Use the name of the one who leads them.", "Say thank you, loudly, as if they had already opened.", "Tell them that you have brought their supper.", "Weep. It works more often than anybody admits."],
    round: ["Go round by {r}.", "There is another way in, past {r}.", "Leave it. {R} gets you to the other side.", "You can come at it from behind, through {r}.", "Take the long way, by {r}.", "{R} has another way through.", "Nobody says that you must go in here: try {r}.", "On the map it is not much further, by {r}.", "{R} has a back way.", "You could be on the other side before this gives, by {r}."],
    search: ["Knock along the wall, and listen.", "Hold your light low, and look for an edge.", "Follow the draught with a wet finger.", "Ask yourself where the builder would have put it.", "Press what is worn.", "Count the steps in the next room; the numbers do not agree.", "Stand still, and see where the dust goes.", "Look at what has been moved lately, and moved back.", "Put your ear to the wall; one part of it has a room in it.", "Pour out a little water, and watch where it runs away."],
    squeeze: ["Breathe out, and go through where it is widest.", "Take off your pack, and push it ahead of you.", "Go under it on your back.", "Turn your head sideways; the rest will follow.", "Send your bag through first, and then talk yourself into it.", "One arm, one shoulder, then the rest.", "Let go of your breath, your hat and your pride, in that order.", "There is a way through for the hips. Find that first.", "A cat that has eaten could do it, so it will do."],
    lift: ["Slide a blade through the crack, and lift the bar.", "Get a cord round the bar, and pull up.", "Shake it in time, until the bar walks out.", "Reach through with something bent, and hook it.", "Lift the whole door a finger, and the bar drops.", "Push at the top, and slide a plank in at the foot.", "Turn the bar by its end; nobody meant it to be turned.", "Rock it, wait, and rock it the other way.", "Work a thin loop over one end, and pull slowly."],
    unbar: ["From the far side you lift the bar with one hand.", "Come at it from the other side, and it is not even locked.", "On the far side it takes a moment, and no noise.", "Whoever stands behind it can open it for you.", "Get to the other side, and it is a door like any other.", "It opens at once for the one who comes the other way.", "From the other side you would laugh at it.", "The bar has a handle, for whoever is on the right side of it."],
    key: ["Use the key that bears the same mark.", "Find what bears the same mark, and it opens without a sound.", "Something with this mark on it lies elsewhere in here.", "The mark is the answer: look for its twin.", "There are two things in here with this mark, and one is in front of you.", "It wants the one thing that was made for it, and it will know."],
    spring: ["Set it off from a distance, and go in after it.", "Throw something heavy through, and wait for the noise to end.", "Jump, and be somewhere else when it comes.", "Let it have your coat instead of you.", "Poke it with the longest thing you have.", "Block the hole with something, and then be clumsy on purpose.", "Send in something you can spare."],
    lever: ["Something elsewhere works this door.", "The way to open it is in another room.", "It opens from far away, or not at all without a fight.", "Follow what goes into the wall, and you find what moves it.", "There is no handle here, so there is a handle somewhere else.", "Whoever built this wanted to open it without getting up."],
    word: ["Say the right words.", "There are words for this; somebody wrote them down.", "Say what they expect to hear, and it opens.", "Learn the words first. They are somewhere in here.", "It is waiting for words, and not for yours.", "Somebody wrote it down, because somebody always forgets."],
    disarm: ["Find what the {t} is tied to, and make it safe.", "Hold the {t} still, and cut on the far side.", "Step where the dust is oldest.", "Leave the {t} alone, and deal with what holds it.", "Jam the {t} with a stick, and test it with another."]
  };
  // what opens a locked door: the key by era, each with a mark that is also on the door
  X.keys = {
    F: ["bone peg", "horn toggle", "antler pin", "carved stick", "stone disc", "knotted cord"],
    A: ["iron key", "brass key", "black key", "short key with one tooth", "key on a red thread", "ring with a key in it"],
    C: ["access card", "grey fob", "code stick", "steel tag", "cracked card", "ring with a chip in it"]
  };
  X.marks = ["a fish", "a hand", "three dots", "a star", "a beetle", "a cup", "a snake", "an eye", "a leaf", "a horn", "a wave", "a ladder", "a bird", "a spiral", "two moons", "an open mouth"];
  X.levers = {
    F: ["a line with a stone on its end", "a post that turns in its hole", "a stone that sinks when you stand on it"],
    A: ["an iron lever behind a loose board", "a wheel with four spokes", "a chain with a wooden grip"],
    C: ["a red switch under a plastic lid", "a hand wheel painted yellow", "a panel with one good button"]
  };
  X.words = {
    F: ["salt before water", "the third brother", "we were eleven", "ask the deer", "no moon tonight", "bring back the ladder"],
    A: ["good bread, bad weather", "the widow pays", "nine and the cat", "after you, captain", "it was dark already", "sold by the yard"],
    C: ["orange seven", "tell my mother", "same time tomorrow", "no refunds", "the cat has the badge", "blue is not a number"]
  };
  // a door that something elsewhere moves, and a door that asks for a word
  X.farDoors = {
    F: ["A slab fills the way, and a line runs from it into the wall.", "A great stone hangs across the way on a line you cannot reach.", "The way is shut by a round stone, held by something out of sight.", "A gate of whole trunks is drawn up tight on a rope over your head.", "A stone tongue fills the gap, and you hear a weight behind it.", "The way is blocked by a slab in a groove, wet with fresh fat."],
    A: ["An iron gate with no lock at all; its chain goes up into the roof.", "The door has no handle and no key hole, and gears tick inside the wall.", "A stone door, with a slot above it where a chain goes in.", "A gate of bars comes down out of the roof here, and its rope is elsewhere.", "The door is a single plate of iron, and it moves up, not in.", "A bookcase of a door, shut, with a wire running from its hinge into the floor."],
    C: ["A blast door, with no panel on this side; its cable runs into the wall.", "The shutter is down, and its motor is somewhere else.", "A steel door with one lamp, and the lamp says REMOTE.", "A door with a sticker: ASK CONTROL.", "A round hatch, sealed by a bolt that you hear but cannot see.", "A glass wall with a door in it, held shut by a magnet that hums."]
  };
  X.askDoors = {
    F: ["A slab with a mouth hole in it; somebody behind it breathes, and waits.", "A gate of posts, and a voice behind it that asks one question.", "A stone with an ear cut in it, and a hand on the other side.", "A gate of ribs; an old voice behind it says: \"Say it, then.\"", "A hide hangs over a slab, and the slab is warm where people whisper to it.", "A shut stone, and somebody knocks from behind before you do."],
    A: ["A door with a shutter; it slides, and a voice says: \"Well?\"", "An iron door with a brass ear in the middle, polished by lips.", "A narrow door; a voice behind it asks what they always ask.", "A door with a painted mouth, and a very real voice behind it.", "A small door with a slot; two eyes look out and wait for the words.", "An oak door; somebody behind it coughs, and says: \"Go on.\""],
    C: ["A door with a small speaker, and a voice that says: \"Phrase, please.\"", "A steel door, a grille, a red light that listens.", "A white door asks you, kindly, for today's words.", "A door with a microphone on a wire, and a card that says SPEAK.", "A shutter; a tired voice in it says that it has not got all night.", "A lift door that will not open until it hears what it likes."]
  };
  X.wordat = {
    F: ["Somebody scratched the same words here nine times: \"{w}\".", "Marks by the way in say it plainly: \"{w}\"."],
    A: ["A slip of paper is pinned here, with only \"{w}\" on it.", "Somebody has written \"{w}\" on the wall, and underlined it."],
    C: ["A note is taped here, in marker: \"{w}\".", "A screen here has been left open on one line: \"{w}\"."]
  };
  // more ways in. eras ~ where it is seen from inside ~ what it is outside ~ who in the world would know ~ u only from the top floor
  X.waysin = `
FA~A crack of daylight shows high up, behind a bush.~A crack among the bushes, thirty steps above the main way in.~shepherds~u
FA~A stream leaves here by a hole that would take a thin person.~A stream comes out of the hill, cold, through a hole.~whoever draws water below~
FA~A badger has dug in from the hill, and dug wide.~An old burrow under a thorn tree, wider than it was.~trappers~u
F~Smoke goes out by a split in the roof.~A split in the rock that smokes on cold mornings.~children who play on the hill~u
A~A plank door, long nailed up, has daylight round its edge.~A nailed door behind the last house, under the ivy.~the oldest person in the inn~u
A~A chute for coal comes down here from somebody's yard.~An iron flap in a yard, under a heap of coal.~the coal seller~u
A~A tunnel with clean footprints leads off, and it smells of beer.~A cupboard in the back room of a tavern, without a back.~the one who pours the beer~
C~A fan has been taken out of its duct, and the duct goes up.~A vent behind the noodle stall, with its screws in a cup.~the noodle seller~
C~A service hatch stands on a strip of tape.~A hatch in the road, painted over, and painted again.~road crews~
C~A cable tunnel runs off, tall enough to walk bent.~A grey door in an underpass that says NO ENTRY twice.~couriers~
F~A root has split the rock overhead, and earth falls when somebody walks above.~A hollow under an old pine, where the ground gives a little.~the woman who sells resin~u
F~The pool here goes on under the wall, and the light on the far side is green.~A pond in the reeds, deeper on one side than a pond should be.~boys who dive for mussels~
F~Steps go up behind a slab, black with old smoke, and end in brambles.~Brambles that smell of old smoke, with steps underneath.~whoever picks berries on the hill~u
FA~Cold air comes out of a crack at the height of your knees, with a smell of sheep.~A hole behind the sheepfold, where lambs have been lost.~the shepherd's youngest~
A~A brick shaft goes up with iron staples in it, and there is soot on every staple.~A chimney on a house that has no hearth.~the sweep~u
A~A low arch was walled up here in haste, and three of the bricks are loose.~A walled arch at the back of the wash house.~the washerwomen~
A~Something has been dragged in here from outside, many times, and the floor is smooth.~A boat house that smells of brandy, with a rug on the floor.~the ferryman~
C~A pipe as wide as your shoulders goes off through the wall, dry, with a rope in it.~A pipe behind the car wash, with a rope tied to the tap.~whoever washes cars at night~
C~A cupboard here has no back, and behind it there is somebody else's kitchen.~A kitchen on the ground floor of the next block, behind the fridge.~the tenants of the next block~u
C~Steel staples go up the wall to a lid, and there is traffic above it.~A round lid in the bus lane, worn brighter than the others.~bus drivers~u`;
  // money, by era, and what one is called
  X.money = { F: ["shell", "shells"], A: ["coin", "coins"], C: ["credit", "credits"] };
  // ==== THE THINGS ====
  // weapons: class of the rulebook -> one named weapon of the rulebook (its DP, AP, EP) -> what it is in each era
  // AP and EP are what the weapon itself changes; the class adds its own. die = its die with the Proficiency of the class
  X.weapons = `
Fast~Dagger~2~0~0~d4~flint dagger;bone knife;antler spike~dagger;boot knife;stiletto~folding knife;ceramic blade;shard knife
Fast~Claws~2~0~0~d4~bear-claw glove;badger claws~iron claws;climbing claws~hooked glove;cutter claws
Fast~Knuckles~1~1~0~d4~stone knuckles;tooth knuckles~brass knuckles;studded knuckles~shock knuckles;steel knuckles
Mid-Range~Mace~3~1~0~d8~stone-headed club;knotted club~mace;flanged mace~baton;weighted pipe
Mid-Range~Flail~5~0~-1~d8~corded stone;jaw flail~flail;threshing flail~chain flail;cable whip
Mid-Range~Short-spear~5~-1~0~d8~short spear;fire-hardened spear~short spear;boar spear~rail spear;telescopic spear
Mid-Range~Longsword~4~0~0~d8~~longsword;officer's sword~arc blade;long cutter
Mid-Range~Waraxe~2~2~0~d8~flint hand axe;ground-stone axe~war axe;bearded axe~fire axe;breach axe
Mid-Range~Warhammer~2~2~0~d8~stone hammer;antler hammer~warhammer;horseman's hammer~rivet hammer;impact hammer
Strong~Quarterstaff~9~-2~-2~d6 + d8~ash staff;herder's staff~quarterstaff;iron-shod staff~carbon staff;grounding pole
Strong~Spear~7~-1~-1~d6 + d8~long spear;mammoth spear~spear;winged spear~pike pole;boarding spear
Strong~Broadsword~4~0~1~d6 + d8~~broadsword;basket-hilted broadsword~wide cutter;hull cutter
Strong~Greatsword~5~0~0~d6 + d8~~greatsword;two-handed sword~two-hand arc blade;beam cutter
Strong~Swordstaff~6~-1~0~d6 + d8~tooth-edged pole~swordstaff;glaive~long-hafted slicer;pole cutter
Strong~Greataxe~3~2~0~d6 + d8~great stone axe;felling axe of flint~greataxe;headsman's axe~breaching axe;rotor axe
Strong~Poleaxe~6~0~-1~d6 + d8~horn-billed pole~poleaxe;halberd~hooked pole;riot pole
Strong~Maul~3~2~0~d6 + d8~two-hand maul of oak;boulder maul~maul;stake maul~piston maul;track hammer
Strong~Polehammer~6~0~-1~d6 + d8~long-hafted stone~polehammer;crow's beak~long hammer;demolition pole
Strong~Longbow~~0~-1~d6 + d8~yew bow;horn bow~longbow;war bow~compound bow;recurve bow
Ultra~Great Lance~8~0~-1~d8 + d10~whale-bone lance~great lance;gate lance~ram lance;docking lance
Ultra~Ultra Greatsword~7~0~0~d8 + d10~~ultra greatsword;gate-cleaver~hull splitter;girder blade
Ultra~Great Maul~4~3~0~d8 + d10~tree-trunk maul;chief's great maul~great maul;anvil maul~pile hammer;engine maul
Ultra~Ultra Greataxe~4~3~0~d8 + d10~mammoth axe~ultra greataxe;ship-breaker's axe~saw axe;turbine axe
Ultra~Great Bow~~0~-1~d8 + d10~two-man bow~great bow;siege bow~girder bow;cable bow
Mechanical~Crossbow~5~0~0~d8~~crossbow;hunting crossbow;hand crossbow~bolt thrower;silent crossbow
Mechanical~Pistol~5~0~0~d8~~wheel-lock pistol;duelling pistol~sidearm;stun gun;laser blaster
Mechanical~Long gun~8~0~0~d6 + d8~~long musket;fowling gun~semi-auto rifle;laser rifle;hand-cannon`;
  // armour: class ~ zone ~ AP ~ Agility ~ noisy ~ needs ~ names by era
  X.armours = `
Light~head~1~0~0~1 Agl~fur hood;wolf-scalp hood~quilted cap;padded coif~padded hood;work cap
Light~arms~1~0~0~1 Agl~wrapped sleeves;hide wrist guards~quilted sleeves;padded gloves~padded sleeves;grip gloves
Light~torso~1~0~0~1 Agl~thick hide tunic;double fur vest~gambeson;padded jack~padded vest;layered jacket
Light~legs~1~0~0~1 Agl~fur leggings;wrapped boots~padded hose;felt boots~padded trousers;quiet boots
Medium~head~1~0~0~1 Agl, 1 Stm~boiled-hide cap;boar-tusk cap~leather cap;chain coif~riot hood;hard-shell cap
Medium~arms~1~0~0~1 Agl, 1 Stm~horn-scale sleeves;boiled-hide guards~chain sleeves;leather vambraces~scale sleeves;mesh gloves
Medium~torso~2~-1~0~1 Agl, 1 Stm~shell-scale coat;boiled-hide coat~chain shirt;scale coat;leather cuirass~mesh shirt;scale vest
Medium~legs~2~0~1~1 Agl, 1 Stm~horn-scale skirt;hide greaves~chain leggings;studded boots~mesh leggings;plated boots
Heavy~head~1~0~0~2 Stm, 1 Str~skull helm;splinted-bone helm~great helm;visored helm~sealed helmet;blast helmet
Heavy~arms~2~-1~0~2 Stm, 1 Str~splinted-bone sleeves;tusk vambraces~plate gauntlets;splint vambraces~plated sleeves;loader gauntlets
Heavy~torso~5~-2~0~2 Stm, 1 Str~rib-bone breastplate;splinted-bone coat~breastplate;splint coat~blast plate;pressure harness
Heavy~legs~3~-1~1~2 Stm, 1 Str~splinted-bone greaves~plate greaves;splint greaves~plated greaves;mag boots`;
  X.shields = `
Small~2~2~1 Agl~hide buckler;turtle-shell shield~buckler;round shield~wrist shield;folding shield
Large~3~0~2 Stm~long hide shield;wicker shield~kite shield;oak shield~riot shield;door-panel shield
Tower~4~0~4 Stm~whale-skin wall shield~tower shield;pavise~blast shield;hatch shield`;
  // how the material shows: step 0 to 3, by era (0 plain, 1 fine, 2 master, 3 legendary: the words of the rulebook)
  X.finish = {
    F: [["worn", "plain", "patched", "smoke-black", "old"], ["finely ground", "polished", "well-bound", "carefully carved"], ["mirror-smooth", "red-lacquered", "deep-carved", "amber-set"], ["thunder-split", "star-stone", "never-chipped", "first-made"]],
    A: [["dented", "plain", "rusty", "mended", "old"], ["bright", "well-forged", "blued", "finely etched"], ["silver-chased", "folded", "black-steel", "master-forged"], ["star-iron", "unrusting", "nameless", "white-steel"]],
    C: [["scuffed", "standard", "taped", "second-hand", "scratched"], ["tuned", "graded", "matte", "custom"], ["prototype", "hand-tuned", "vacuum-forged", "mirror-finish"], ["one-of-one", "unlisted", "self-mending", "zero-wear"]]
  };
  X.looks = {
    weapon: ["The grip is worn to the shape of a left hand.", "Seven small cuts run along the spine, one filled with red.", "It is lighter than it looks, and it knows where its middle is.", "Someone has cut a word out of it, with great care.", "The edge has been kept by somebody who had time.", "There is an old stain that nobody could shift.", "It was wrapped in oiled cloth, and hidden, not dropped.", "One side is polished, and the other was never finished.", "A row of dots is punched along it, one for each winter, or each owner.", "Somebody has tied a rag round it, from something that was once very fine.", "It has been broken once, and the mend is the best part of it.", "It smells of onions; it has had a quiet life as well.", "The balance is a hair to the left, and after a day you stop noticing.", "A name was filed off it, and a shorter one put on.", "It hangs at your side as if it had been told to.", "It is cleaner than the hand that holds it.", "There is a cut in it for every time that it was lent.", "It makes one small sound when you swing it, always on the same note.", "Somebody carried it a long way upside down: the wrong end is worn.", "It was made by somebody tall."],
    armour: ["AC~One buckle is newer than the others.", "There is a mended hole over the heart, and the mending held.", "AC~It smells of smoke and somebody else's soap.", "A child has drawn a small sun on the inside.", "It was made for wider shoulders, then taken in.", "The inside is softer than your bed.", "Two names are written in it, and one is crossed out.", "It has been turned, once, so that the scars are at the back.", "It was mended by two people, and they did not agree.", "AC~There is a pocket in it that you find on the third day.", "It creaks on the left side only.", "One strap has been chewed, by something with small teeth.", "A bead was sewn into the lining, and somebody has cut it out again.", "It fits as if you had been measured in your sleep.", "There is a dent in it, exactly the size of a fist.", "It has been painted, and then somebody regretted the paint.", "The inside is dark with another person's summers.", "It was worn by somebody who always turned to the right.", "It hangs well, and it dries badly.", "Somebody has marked which side is the front, and you are glad of it."],
    potion: ["It is warm, and it moves against the way you tilt it.", "The stopper is tied down with a red thread.", "There is one good swallow in it.", "It smells of rain, then of nothing.", "A drawing on the side shows a face, before and after.", "It has been opened once, and closed again quickly.", "It is as thick as honey, and the bubbles sink.", "Somebody drank as far as a line, and drew the line.", "It has gone cloudy, on one side only.", "The stopper has been chewed, by somebody who was waiting.", "It is cold, and it leaves a ring of frost on your palm.", "There is a hair in it. It will still work.", "It is tied with three knots, for three warnings, and you know none of them.", "When you shake it, it settles with a sigh."],
    scroll: ["The marks are sharp, and nobody has used it.", "It hums a little, held close to the ear.", "Someone has written a warning on the back, then crossed it out.", "It will work once, for anyone.", "One corner is burnt, and the rest is whole.", "The last line is in a different hand.", "Somebody has gone over the marks twice, so as not to get it wrong.", "Beside the marks there is a small drawing of what not to do.", "The first line says who it is not for.", "Somebody carried it next to the skin for a long time.", "The marks are in two colours, and you follow the red ones.", "A fly has been pressed into it, just before the end.", "It was copied by somebody who did not understand it, very carefully.", "It grows warm when you look at the last word."],
    rune: ["The mark is cut deep, and the cut is clean.", "You can feel the mark with your eyes shut.", "The mark is warm along one side only.", "It pulls a little towards whatever you carry.", "Somebody practised it on the back first.", "The mark looks different each time you turn it.", "Dust does not settle in the mark.", "The mark was filled with wax, so that nobody would use it by mistake.", "It was cut a little crooked, by a hand that shook.", "There is an older mark under this one.", "You see it better from the corner of your eye.", "A thumb has been over it so often that the edge is round."],
    relic: ["It is small, plain, and somebody wore it every day.", "It is warm before you touch it.", "There is a name inside, too worn to read.", "It was sewn into a hem, to be found late or never.", "It weighs less than it ought to.", "It catches the light from a side where there is none.", "It was worn on the left, and it has a left side.", "It is the only thing here without a speck of dust.", "A child once bit it.", "It was made in two halves, by two people.", "It clicks once when you put it on, and never again.", "Somebody has tied a thread round it, to remember something.", "It is a little too big for anyone, and stays on all the same.", "It has changed hands four times, by the scratches."],
    "cursed weapon": ["It is colder than the room, and heavier when you look away.", "You pick it up before you have decided to.", "Every other thing here was laid down with care. This one was thrown.", "It is wrapped in cloth, and the cloth is tied nine times.", "Your shadow holds it a moment before you do.", "It has been left a clear step from everything else.", "Everything within reach of it has fallen over.", "There is no dust on it, and there are flies.", "Somebody nailed a board over it, and wrote nothing on the board.", "Your hand has closed on it, and would like to stay closed.", "It hums when nobody speaks.", "You put it down, and hear it being put down a second time."],
    "cursed relic": ["It fits at once, which should worry you.", "It is colder than the room.", "It was nailed down, and not against thieves.", "You find it in your hand, and do not remember reaching.", "Somebody scratched the word NO beside it.", "It was buried under salt.", "It was wrapped in nine cloths, each tied by another person.", "It looks much better on you than it should.", "There is a ring of dead flies round it.", "It was thrown in here, from a distance.", "When you look away, you remember it in another colour.", "It weighs nothing until you want to take it off."],
    tool: ["It is used, and sound.", "Somebody took good care of it.", "It has a mark burnt in it, so that it would come home.", "It lies where a hand put it down.", "It is better than the one you have.", "It is dusty, and nothing worse.", "Somebody has scratched a small face on it.", "It was lent, and here it is.", "String is wound round it, for a smaller hand.", "It has one owner's mark on it, and one thief's.", "It hangs where you would have hung it.", "It squeaks, but only when it is put away.", "Somebody died before the work was done; the thing itself is fine."],
    coins: ["AC~It is in a sock, tied twice.", "It was counted, stacked and left.", "It lies loose, where somebody ran.", "It is behind something, as money is.", "Half of it is from places that are gone.", "It is all in small pieces, and it is heavy.", "It is tied in a cloth, with somebody's lunch.", "It lies in a row along a ledge, as if somebody had been playing shop.", "It is under a stone, and there is a second stone to say so.", "Somebody hid it in a boot, and then hid the boot.", "It was buried, dug up and buried again, by the look of the dirt.", "It is stuck together with something sweet.", "It is in two heaps, and the heaps are not equal.", "It is still warm, from a hand or from the wall.", "It was saved up for something: there is a small drawing of a cow with it.", "AC~It is in a purse made from the skin of something small.", "One piece of it has been bitten, hard.", "It was put by for a journey, and the journey did not happen."],
    sale: ["It is worth money, to the right person.", "A dealer would pay for it, and not ask much.", "You could live on it for a while.", "It is only for looking at, and for selling.", "It would buy a favour from somebody vain.", "It does nothing, beautifully.", "It is worth more than most of the hands it has been through.", "Somebody who collects such things would not sleep until they had it.", "You could sell it twice, if you were quick.", "It buys a month of dinners, or one very good one.", "It has no use at all, which is what makes it dear.", "A fair price for it is more than the first price you hear."],
    key: ["AC~It has been in a pocket for years.", "A scrap of cloth is tied to it, so as to be found in the dark.", "It is bent a little, and bent back.", "It lay under something, where people put such things.", "It is heavier than the door deserves.", "There is wax on it, where somebody took its shape.", "It is worn thin, and will do this a few more times.", "It hangs on a loop, at the height of a child."],
    "odd thing": ["It does not belong here, and nothing here explains it.", "You look at it from every side, and it stays what it is.", "Nobody you ask will say they put it there.", "It is only that. But you will think of it again.", "You could swear it was put here for you.", "You leave it as it is, or you do not; it changes nothing yet.", "You touch it, and it is quite real, and that does not help.", "Somebody went to some trouble over this, and then went away.", "You wait a little, to see whether it does anything. It waits too.", "You walk round it once. It is the same from there.", "You would tell somebody about it, and they would not believe you.", "It has been here longer than the dust, or it came just before you.", "You turn your back on it, and turn round again, quickly.", "It has nothing to do with you. You are almost sure."]
  };
  X.bearers = {
    F: ["A river guide of {P} had it on his last crossing.", "It belonged to a woman of {P} who hunted alone.", "The third chief of {P} was given it, and hated it.", "Two sisters of {P} shared it, day and night.", "A runner of {P} left it here, to run faster.", "It was made at {P} for a son who never came home.", "An old man of {P} swam the flood with it in his teeth.", "It was the bride gift of a woman of {P}, who would rather have had a cow.", "Two clans of {P} drew lots for it, and both of them cheated.", "A child of {P} found it in the mud, and traded it for a dog.", "It lay nine winters under the door stone of a hut in {P}.", "The best thrower in {P} had it, and never said where he lost it.", "It paid for a peace at {P}, and later for the end of that peace.", "A mother of {P} took it from her son, to keep him at home."],
    A: ["A gate warden of {P} carried it for thirty winters.", "The duchess of {P} had it made, and used it once.", "A ferryman of {P} won it at cards.", "It hung over the bar of an inn at {P}.", "A deserter from {P} buried it, and came back too late.", "The last knight of {P} was buried without it, at his own wish.", "A smith of {P} made it for her daughter.", "A cook of {P} hid it in the flour when the soldiers came.", "It was left at {P} as the price of a room, and never fetched.", "Two brothers of {P} owned one half each, and never spoke.", "An actress of {P} used it on the stage for a year, and nobody noticed.", "A judge of {P} kept it on his table, on top of the papers.", "It was stolen at {P} three times, by the same man.", "The guards of {P} voted on who should have it, and nobody won.", "A widow of {P} sold it with the chest that it was hidden in."],
    C: ["It was signed out by a guard of {P}, and never signed in.", "A courier of {P} was found beside it, smiling.", "It took part in the strike at {P}.", "A pilot of {P} painted her kills on it, then painted over them.", "It was a prize at the games in {P}.", "The night crew of {P} built it out of company parts.", "A cleaner of {P} found it in a ceiling, and told nobody for years.", "It was evidence at a trial in {P}, and then it was not.", "A taxi driver of {P} kept it under the seat, with the sandwiches.", "It went through the recycling at {P} twice.", "Nobody at {P} ordered it, and nobody at {P} sent it back.", "A nurse of {P} took it from somebody who had no more use for it.", "It won a bet in {P}, and lost the next one.", "A child of {P} kept it in a toy box, with the batteries out."]
  };
  // an effect on a weapon: price in Ability Points and the kind, from the two tables of the workshop
  X.power = [[2, "1d10"], [3, "2d6"], [3, "1d12"], [4, "2d10"], [4, "3d8"]];
  X.kindsOf = [["Crush", 1, "Cripple", "heavy"], ["Pierce", 1, "Bleed", "thirsty"], ["Slash", 2, "Bleed, Dismember", "keen"], ["Fire", 2, "Burning", "ember"], ["Frost", 2, "Freezing", "frost"], ["Rot", 3, "Rot", "grave"], ["Electrical", 3, "Stunned", "storm"], ["Psychic", 4, "Mind Twist", "whispering"], ["Void", 4, "Prone", "falling"]];
  // a token holds one ability of the rulebook: name ~ points of its requirements ~ how it works (always, or charges) ~ what it does ~ words for the object
  X.tokens = `
Danger Sense~3~c~When danger strikes, your answer takes a step of +5.~quiet hour
Light Sleeper~3~a~You sense as well asleep or busy as you do awake.~owl
Darksight~3~a~You see in the dark up to 60 ft.~cat
Scent~3~a~You sense with advantage a clear smell within 20 ft.~hound
Echolocation~4~a~You hear shapes up to 120 ft, even unseen ones.~bat
Quick Hide~3~a~Hide costs no action when a Move ends behind cover.~shadow
Sidestep~3~a~When your Evade wins, take a free Step.~wasp
Slip Away~3~a~Leaving a foe's reach never lets it react.~eel
Clamber~3~a~You climb and swim at full range.~gecko
Bull Rush~3~a~After a straight Move, a push is part of the same action.~ram
Carry Through~3~a~After a kill, your next attack on another foe ignores the repeat rule.~wolf
Second Wind~3~c~For 1 action, regain one level's worth of Health Points: 10 + Stamina.~second breath
Pack Mule~3~a~You carry twice the load.~mule
Shake It Off~3~a~At the end of your turn, roll again against one effect on your body.~willow
Bite Down~3~c~Ignore one effect that would cost you an action.~badger
Tell~3~c~Roll Insight against Charisma: know if the last thing said was a lie.~magpie
Closed Door~3~a~You always know when a mind effect is tried on you.~shut eye
Parley~3~c~A creature that understands you must answer in words before it attacks again.~dove
Menace~3~c~Roll Charisma against Conviction: a foe takes −5 against you until it hits you.~raven
Feint~3~c~Roll Charisma against Insight: a foe cannot Deflect your next attack.~fox
Middle Path~3~c~Before a roll, the die counts as 10.~middle way
Trained Hands~2~a~Add Mind to rolls with tools, locks and devices.~locksmith
Eldritch Detection~4~c~Know if something of the 4th Degree stands within 60 ft.~witch
Cosmic Awareness~8~a~You know at once when you become Suspected or Found.~watcher
Hardened~7~a~Advantage against poison, disease, hunger, thirst, heat and cold.~camel
Slippery~7~a~Your Evade answers never tire.~otter
Long Fight~7~a~You are Winded from round 9 of a fight, not round 6.~ox
Hit and Run~7~a~Once a turn, split one Move around one action.~swallow
Unbowed~11~a~What would take an action from you gives −5 on it instead.~oak
Winged Flight~8~c~Wings lift you 30 ft up and 60 ft across.~heron
Wind Runner~11~a~Once a turn, one Move costs no action. Never in medium or heavy armour.~hare
Nothing Hidden~11~a~Once a round, one Sense answer has advantage.~lighthouse
Tireless~11~a~A fight never leaves you Winded by its length.~river
Unbroken~11~c~After damage is rolled against you, halve it.~mountain
Vanish~11~c~Hide while watched, for 1 action, if cover is within a Step.~smoke
Dread~11~c~A foe that loses to your Menace by 10 yields or flees.~crow
Danger Instinct~12~a~While you concentrate, every answer you make takes a step of +5.~still water`;
  X.trinkets = { F: ["bone ring", "tooth necklace", "carved stone", "feather charm", "amber bead", "horn bracelet"], A: ["ring", "amulet", "brooch", "talisman", "buckle", "earring"], C: ["implant patch", "wrist band", "ear clip", "pendant drive", "lens", "ring"] };
  // potions and scrolls hold one spell of the rulebook: name ~ least Spell Level ~ what it does at Spell Level {n} ~ p potion, s scroll ~ words
  X.spells = `
Heal~1~Gives back {2n}d4 Health Points.~ps~red;mending
Restore Flesh~1~Knits torn flesh: {n}d6 Health Points by touch.~ps~pink;flesh
Haste~3~For two rounds, one Move each turn costs no action.~ps~orange;fast
Photon Distortion~2~Nobody sees you for two rounds, until you attack.~ps~clear;unseen
Shrink~2~You are one size smaller for two rounds.~p~blue;small
Grow~2~You are one size larger for two rounds.~p~green;tall
Flight~3~You fly at your movement for two rounds.~ps~white;bird
Detect Heat~1~For ten minutes you see heat.~ps~amber;warm
Detect Electromagnetism~1~For ten minutes you sense currents and storms.~ps~violet;tingling
Phase~3~Pass through {n} ft of solid matter as part of a Move.~ps~grey;ghost
Telepathy~1~Speak mind to mind with one willing creature.~ps~silver;shared
Arcane Armor~1~A harness of force lies over you: {arm} armour, for two rounds.~ps~brown;bark
Wound~1~Strikes one creature: {2n}d4, answered by Resilience.~s~black;cutting
Incite Emotion~1~Stirs fear, calm, anger or longing in up to {n} creatures.~s~rose;stirring
Heat Substance~1~A point of fire: {n}d10, answered by the body.~s~scorched;fire
Freeze Substance~1~A point of frost: {n}d10, answered by the body.~s~pale;frost
Telekinesis~1~Moves {10n} lb with your mind while you concentrate.~s~light;moving
Photon Projection~1~Makes an image of light, {5n} ft across, silent.~s~painted;image
Arcane Construct~1~A step, a bridge or a wall of force, {5n} ft across.~s~ruled;building
Lost Moment~1~Steals a moment: the target is Dazed.~s~torn;moment
Animate Dead~3~Raises one corpse you touch, of a level up to {2n}.~s~ash-grey;raising
Teleportation~4~Go at once to a place you can see.~s~folded;going`;
  X.vessels = { F: ["gourd", "stoppered horn", "clay flask", "bladder"], A: ["bottle", "vial", "flask", "stone jar"], C: ["injector", "capsule", "sealed ampoule", "canister"] };
  X.sheets = { F: ["carved tablet of clay", "marked hide", "painted shell"], A: ["scroll", "sealed scroll", "folded page"], C: ["one-use spell chip", "coded card", "burned disc"] };
  X.runes = `
Cryo Rune~2~On a hit: one more damage die of Frost.~frost
Lightning Rune~2~On a hit: one more damage die of Electrical damage.~storm
Tempest Rune~2~On a hit: one more damage die of Fire.~ember
Protection Rune~2~Halves the elemental effects of runes on what bears it.~ward
Bound Rune~2~The item it is set in comes to your hand when you call it.~bound`;
  X.runeon = { F: ["pebble", "flake of slate", "bone disc"], A: ["river stone", "lead seal", "silver plate"], C: ["etched chip", "glass tile", "metal foil"] };
  // tools: name by era ~ base price ~ what it does ~ words
  X.tools = `
F~coil of hide rope~2~Fifty feet, sound; it holds two people.~rope
F~bundle of torches~1~Six torches, an hour each.~torch,torches
F~fire kit~2~Lights a fire in the wet, in a minute.~kit
F~antler pick~3~Digs earth and loosens stone.~pick
F~bone needle and sinew~1~Mends hide, sail and skin.~needle
F~fish net~3~Catches what swims, and what runs.~net
F~stone lamp~3~An hour of light without smoke, for a lump of fat.~lamp
F~bird whistle~1~Calls birds, and makes a guard look up.~whistle
A~coil of rope~2~Fifty feet, sound; it holds two people.~rope
A~lantern with a shutter~8~Light when you want it, for six hours of oil.~lantern
A~set of picks~25~The right tools for locks and devices.~picks,tools
A~crowbar~4~A long argument with doors.~bar
A~grappling hook~6~Bites on an edge thirty feet up.~hook
A~flask of oil~2~Burns, and makes any floor a slide.~oil
A~pocket mirror~10~Looks round corners for you.~mirror
A~bag of chalk~1~Marks a way, and shows a draught.~chalk
A~folding saw~7~Cuts a bar in an hour, quietly.~saw
C~coil of cable~2~A hundred feet, and it holds a car.~cable
C~pack of glow strips~1~Ten strips, a day of light each.~strips
C~lock reader~30~The right tool for locks and devices.~reader
C~cutting torch~20~Goes through a steel door in ten minutes.~torch
C~breathing mask~12~An hour of clean air.~mask
C~roll of tape~1~Mends nearly everything, nearly.~tape
C~hand scanner~25~Shows wires and pipes behind a wall.~scanner
C~magnet on a line~4~Fetches keys, and other people's knives.~magnet`;
  // valuables: era ~ name ~ worth at the first levels ~ words ~ one exact detail
  X.treasures = `
F~string of red shells~6~shells,string~One shell on the string is white, and it was put there on purpose.
F~lump of amber with a bee in it~15~amber,lump~There is pollen on the legs of the bee, still yellow.
F~carved mammoth tooth~20~tooth~Eleven people are carved on it, and one of them is upside down.
F~painted deer skin~10~skin,deer~The deer on it was shot twice, the second time by a better painter.
F~jade bead~18~bead,jade~The hole was worn with a wet thread, and it took somebody a winter.
F~bowl of polished black stone~12~bowl~Tap it, and it rings for one whole breath.
F~cake of red ochre~5~ochre,cake~A thumb print is baked into the top.
F~necklace of wolf teeth~9~necklace,teeth~All the teeth in it are left ones.
F~polar bear skin, whole~30~bearskin~Somebody has filed down the claws, so as to sleep under it.
F~lump of gold, never worked~50~gold,lump~It has the shape of a kidney, and is heavier than it has any right to be.
A~silver candlestick~20~candlestick~There are tooth marks in it, where somebody made sure.
A~purse of old silver~15~purse,silver~Nine of the coins have the same dent, in the same cheek.
A~pearl earring, one~18~earring,pearl~The hook is bent, as if it left somebody in a hurry.
A~small painting of a rude dog~25~painting,dog~On the back is written: THIRD ATTEMPT. HE WOULD NOT SIT.
A~gold tooth~10~tooth~The gold tooth has a filling.
A~book with gilt edges~22~book~Every page is blank as far as page four hundred.
A~pair of ivory dice~8~dice~Each of them has two sixes.
A~blue glass goblet~14~goblet,glass~There is one bubble in the stem, from the breath of whoever blew it.
A~garnet the size of a pea~30~garnet,stone~A crumb of gold thread sticks to it, from a much better place.
A~signet ring of a dead house~35~ring,signet~The seal on it is a hand, holding a hand.
A~bolt of green silk~28~silk,cloth~Somebody began to cut it, angrily, and stopped.
C~real paper book~25~book~The corner of page 90 is folded down, and nobody has read on.
C~unmarked cash stick~20~stick,cash~A strip of tape on it says: RENT. DO NOT.
C~gold connector block~18~block,gold~It has three hundred gold pins, and one is bent.
C~bottle of real wine~30~wine,bottle~The label shows a hill that is a car park now.
C~working old wrist watch~22~watch~There is an extra hole in the strap, for a much thinner arm.
C~box of medical seals~15~seals,box~There are eleven seals in a box made for twelve.
C~sealed game cartridge~10~cartridge,game~Somebody has scratched on the back: BEAT THIS, BIG NOSE.
C~diamond drill bit~35~bit,diamond~There is blue paint on the tip, from somebody's very good door.
C~jar of coffee beans~16~coffee,jar~Open it, and the whole room smells of a better year.
C~framed photograph of a sea~12~photograph,sea~There is a boat in it, and you see the boat only the third time.
F~belt of blue beads~14~belt,beads~The beads get smaller towards one end, as if the blue was running out.
F~ivory needle case~8~needles,case~One of the four needles in it has hair in its eye, and not thread.
F~cloak of crow feathers~25~cloak,feathers~It drops one feather in every place, however carefully you fold it.
F~whale tooth with a boat on it~22~tooth,whale~There are nine people in the boat, and ten paddles.
F~pair of snow goggles~16~goggles~They are cut from antler, with slits, and a smile is scratched on the inside.
F~carved drinking horn~13~horn~You cannot put it down until it is empty; it has no foot.
F~disc of polished black stone~17~disc,stone~You can see your face in it, a little older.
F~green stone fish~15~fish,stone~The scales are worn away on one side, by a thumb.
F~bundle of blue bird skins~11~skins,feathers~There are forty birds in it, and no two of the same blue.
F~small antler crown~24~crown,antler~It was made for a head no bigger than an apple.
F~hat of sewn shells~9~hat,shells~It rattles when you nod, so that everybody knows that you agree.
F~stone fallen from the sky~40~stone,star~It is black, and hangs a little to one side in the hand.
F~slab of honey-yellow flint~12~flint,slab~It was never struck: somebody was saving it for a better day.
F~painted drum skin~10~skin,drum~The dancers on it are worn away in the middle, where the hand fell.
F~handful of river pearls~35~pearls~There are seven, and somebody has drilled six.
F~white fox fur~12~fur,fox~The head is still on, and one eye has been sewn shut, like a wink.
A~gold watch that runs backwards~32~watch,gold~It lost one hour, a hundred years ago, and is still looking for it.
A~ebony walking stick~18~stick,cane~The top screws off, and there is one very small drink in it.
A~china shepherdess~16~shepherdess,china~Her head has been glued back, by somebody who hoped nobody would look.
A~tin of saffron~26~saffron,tin~It weighs nothing, and your fingers will be yellow until Sunday.
A~gold thimble~20~thimble,gold~It is full of small dents, and each of them was a stitch.
A~map of a far coast~21~map,coast~One island on it has been rubbed out by a thumb, on purpose.
A~pair of silver spurs~17~spurs,silver~They were made for a child, and they are worn.
A~ivory fan~19~fan,ivory~Something rude is painted on it, and shows only if you open it slowly.
A~jet chess queen~15~queen,chess~The felt under her foot is worn through: somebody always moved her first.
A~bottle of hundred-year wine~24~wine,bottle~The cork has been pushed back in, very slightly crooked.
A~enamel snuff box~23~box,snuff~It plays four notes of a song when you open it, and waits for the fifth.
A~rolled tapestry~38~tapestry~There is a hunt on it, and the deer has been sewn looking straight at you.
A~milk-white opal~30~opal,stone~It has a red spark, which moves to whichever side you are not looking at.
A~silver rattle~14~rattle,silver~Four very small teeth have marked the handle, in a row.
A~card of pearl buttons~12~buttons,pearl~Eleven are left, and the thread of the twelfth was cut with teeth.
A~tortoise-shell comb~13~comb~It still holds one long white hair, and one long black one.
A~gold brooch like a swallow~16~brooch,swallow~The pin has been bent and straightened, many times, by a nervous hand.
C~sheet of solar gold~28~sheet,gold~It is as thin as breath, and shows every finger that ever touched it.
C~prize statue~17~statue,prize~It says BEST on the foot, and the rest has been filed away.
C~case of old medicine~33~medicine,case~It is nine years out of date, and still better than the new kind.
C~synthetic ruby rod~36~ruby,rod~Hold it to a lamp, and a red dot lies on the far wall, quite still.
C~first number of a comic~21~comic~Somebody has done the crossword in it, wrongly, with a crayon.
C~platinum key card~26~card,platinum~The name on it was worn away by a pocket, and the photograph is smiling.
C~unplayed record~15~record~The seal is whole, and on it is written: FOR WHEN WE HAVE A PLAYER.
C~box of real cigars~18~cigars,box~Each has a paper band with a small, angry general on it.
C~film camera~24~camera~There are three pictures left on the film, and somebody took the others.
C~bag of old door keys~9~keys,bag~One of them has a tag: NOT THIS ONE.
C~jade-capped tooth~19~tooth,jade~There is a telephone number under the cap.
C~silver toy train~22~train,silver~The doors open, and there is one passenger in it, reading.
C~gut violin string~11~string~It lies coiled in a locket, where other people keep a face.
C~small gold bar~40~bar,gold~One corner has been shaved off, a little each month, very evenly.
C~pilot's silk scarf~13~scarf,silk~A map is printed on it, of a country that has other borders now.
C~jar of real honey~23~honey,jar~The bee on the label was drawn by somebody who had never seen one.`;
  X.foods = `
F~strip of smoked eel~eel~It bends like a belt, and tastes of last winter.
F~bag of hazelnuts~nuts~They have been cracked already, and every kernel is whole.
F~lump of honeycomb~honeycomb,honey~One bee is still in it, very full.
F~cake of dried meat and berries~meat,cake~It keeps for a year, and so does the taste.
F~skin of clean water~water~It was filled at a spring: there is a fern leaf in it.
F~roasted marrow bone~bone,marrow~It has been cracked at one end, for you, or for somebody like you.
F~flat bread baked on a stone~bread~The stone has left its whole pattern in the crust.
F~basket of crab apples~apples,basket~They are so sour that your ears move.
F~half a dried salmon~salmon,fish~It was cut lengthwise, so that each half has an eye.
F~pot of boiled barley~barley,pot~There is a skin on it, and under the skin it is warm.
F~four blue duck eggs~eggs~They are boiled, and one still has a feather on it.
F~smoked tongue~tongue~It is better than it sounds.
F~bundle of sweet roots~roots,bundle~You chew them, spit out the string, and feel better.
A~hard cheese in wax~cheese~There is one thumb hole in the wax, where somebody could not wait.
A~loaf and a half~bread,loaf~The half was shared with somebody: it is broken, not cut.
A~string of sausages~sausage~There are seven, and a knot where the eighth was.
A~jar of pickled onions~onions,jar~They are so strong that the lid has rusted from below.
A~flask of small beer~beer~It is weak, flat, and better than the water.
A~bag of dried apples~apples~Somebody has threaded them on a string, by size.
A~salted goose leg~goose,leg~It is as long as your forearm, and wears a paper frill.
A~pork pie~pie,pork~A pastry bird sits on the lid, and looks worried.
A~slab of gingerbread~gingerbread~It was a house once; there is a window in it.
A~jar of plum jam~jam,plums~The label says FOR GUESTS, and somebody has eaten down to the S.
A~smoked herring~herring,fish~It is wrapped in last week's news, and you can read it on the fish.
A~boiled egg with a face on it~egg~Somebody has drawn the face quite well, and now you have to eat it.
A~cold plum pudding~pudding~There is a coin in it, and you find it with a tooth.
A~bunch of radishes~radishes~They are so fresh that the earth on them is wet.
C~bar of pressed algae~algae,bar~It says CHICKEN on it, and nothing else about it does.
C~tin of peaches~peaches,tin~There are eleven halves in it, so somebody always wins.
C~pack of hot noodles~noodles~Pull the tab, and it heats itself, and hums.
C~bottle of filtered water~water~There is a date on it, and the date is a guess.
C~real egg, boiled~egg~The shell has a brown speckle that no machine would put there.
C~slice of cold pizza~pizza,slice~It was folded into a pocket, and has kept the shape of the pocket.
C~protein biscuit~biscuit~It breaks like a tile, and tastes of beige.
C~tube of synthetic honey~honey,tube~NO BEES, says the tube, and it sounds sorry.
C~can of hot coffee~coffee,can~It is still hot, and nobody here has had power for years.
C~pack of dried squid~squid~You chew the first piece until you have forgotten why.
C~tube of mashed potato~potato,tube~It was made for pilots: there is a straw.
C~bag of sour sweets~sweets,bag~The green ones have been left for last, by everybody so far.
C~half a real tomato~tomato~Somebody has salted it. You close your eyes.`;
  // worth nothing, and remembered: eras ~ name ~ look ~ what it does
  X.odds = `
AC~wooden duck~A wooden duck with one wheel missing.~It rolls in a circle. Children love it.
F~wooden duck~A wooden duck, worn smooth by a small hand.~It floats on its back. Children love it.
FAC~smooth grey pebble~A grey pebble, always a little warmer than your hand.~Nothing. You will be asked about it one day.
FAC~left-hand glove~One glove, for a left hand with six fingers.~It fits nobody you have met yet.
FAC~small jar of dust~A small jar, labelled with a drawing of this very room.~It holds dust. It is very good dust.
FAC~braid of red hair~A braid of red hair, tied with thread at both ends.~Somebody would know it.
FAC~list of nine names~A list of nine names, and the ninth is blank.~It has room.
F~clay man~A clay man as long as your thumb, with his hands over his ears.~He looks as if he heard something.
F~drum the size of a nut~A tiny drum, made for a mouse or a doll.~It makes a sound, if you are patient.
F~flute with no holes~A bone flute that nobody ever finished.~It plays one note, very well.
F~knotted string~A string with forty knots, and one of them is new.~It counts something.
A~spoon that says SORRY~A tin spoon with one word scratched on the handle.~It stirs. It apologises.
A~key to nothing~A handsome key, and no lock you have seen would take it.~It opens nothing. People keep trying.
A~play ticket~A ticket for a play, for a night long gone, second row.~The play was good, they say.
A~half a map~Half a map, and the half with the treasure is the other one.~It shows how to leave.
A~love letter to a horse~A letter of three pages, warmly written, to a horse.~It makes hard people quiet.
C~badge that says TRAINEE~A plastic badge: TRAINEE, and a smile.~Nobody is ever angry with you for long.
C~toy planet~A rubber planet with teeth marks.~It bounces higher than it should.
C~recording of rain~A small tape of rain on a tin roof.~Nine minutes of rain. People ask to hear it again.
C~plastic flower~A plastic flower that somebody has watered.~It has not grown. Not much.
C~ticket stub, gate nine~A ticket stub for a gate that is not on the plan.~It still has one trip on it.
FAC~potato-shaped stone~A stone exactly like a potato. Somebody has tried to cook it.~It takes a very long time.
FAC~seven-sided die~A bone die with seven sides, and one side is blank.~When it falls on the blank side, everybody looks up.
FAC~slow white feather~A white feather that comes down more slowly than it should.~It shows which way the air goes, and is never in a hurry.
FAC~knot without an end~A knot as big as a fist, with no end to be found.~Everybody who holds it begins to pull at it.
FAC~bag of eleven marbles~A bag for twelve marbles, with eleven in it.~They roll downhill. You will look for the twelfth.
FAC~murmuring shell~A sea shell that murmurs, and not about the sea.~You can almost make out the words.
FAC~small carved foot~A wooden foot, as long as your finger, very well made.~Somewhere there is somebody small without it.
FAC~tooth with a drawing on it~A tooth, with a hill and a star scratched on it.~It is not one of yours.
FAC~mask for a cat~A small painted mask of leather, cut to fit a cat.~No cat has agreed to it.
FAC~half a wishbone~The shorter half of a wishbone, kept with care.~Somebody else had the wish.
F~very good stick~A straight stick, with just enough of a hook at the end.~Everybody who sees it wants to hold it.
F~thumb pot~A clay pot as big as a nut, with the print of a very small thumb.~It holds one berry.
F~ring of plaited grass~A ring of plaited grass, gone yellow.~Somebody promised something.
F~painted mouse bone~A mouse bone, painted in red bands, like the staff of a chief.~A very small chief is looking for it.
F~snowflake stone~A dark stone with a white flower in it that no hand has cut.~Children stop crying when they hold it.
F~doll without a face~A doll of hide and grass, and nobody has given it a face.~People tell it things.
F~horn bird call~A bird call, cut from horn.~It calls a bird that nobody knows. Nothing has come yet.
F~long counting stick~A stick as long as you are, with a cut for every day of something.~The last cut is only half made.
F~three-toothed comb~A bone comb with three teeth left.~It is perfect for somebody with very little hair.
A~black chess king~A black chess king with a nick in his crown.~He stands up again, however he falls.
A~letter that says SOON~A sealed letter, much travelled, and all it says is: SOON.~It is very hard to throw away.
A~giant's button~A button as large as a plate, with four holes for rope.~It makes a fair plate.
A~portrait of a turnip~A small portrait of a turnip, in oils, and a good likeness.~It hangs well over a fireplace.
A~dented thimble~A thimble with one deep dent, as if from a very small sword.~It has saved somebody's thumb, at least.
A~pocket sundial~A brass sundial, made for the pocket.~In here it is always no time at all.
A~ship in a bag~A model ship in forty parts, with a drawing of how it goes.~There is one part too many.
A~recipe for disaster~A page headed: A RECIPE FOR DISASTER. It is a pudding.~It needs nine eggs and a strong door.
A~false moustache~A black moustache on a card for six, and five are gone.~Nobody looks twice at you, and then everybody does.
A~medal for second place~A silver medal, engraved: SECOND.~It has been thrown across a room at least once.
A~glass tear~A single drop of glass, cut for some great lamp.~It throws one small rainbow, if there is light.
C~whale magnet~A fridge magnet in the shape of a whale.~It holds up one piece of paper, loyally.
C~lift button 13~A lift button with the number 13, pulled out with its wires.~It lights up sometimes.
C~warranty card~A warranty card, stamped, good for nine hundred years.~Nobody can say for what.
C~password note~A sticky note that says PASSWORD, and under it: PASSWORD.~It has opened more than you would think.
C~left earphone~One earphone, for the left ear.~You hear half of a song in it, faintly, and there is no wire.
C~short ruler~A steel ruler, marked ONE FOOT, and shorter than that.~Somebody built with it.
C~dentist's card~A card for the dentist, for a day that is in no calendar.~You feel your teeth with your tongue.
C~globe without snow~A glass globe with a small city in it, and the snow has run out.~You shake it, and all the little people look up.
C~tiny red traffic light~A traffic light as long as your finger, and it is red.~You wait, every time.
C~photograph of this floor~A photograph of this very floor, dated next year.~Somebody has tidied up by then.`;
  // what a search says when there is nothing to take, and what it may notice of the next room
  X.nothing = `
FAC~It is empty now. Somebody has been here first, and was left-handed.
FAC~There is only dust, and a clean square where something stood.
FAC~You find the marks of fingers, smaller than yours, and nothing else.
FAC~It is empty, and whoever emptied it put everything back.
FAC~You find a scratched mark, two lines and a ring, and it was made this week.
FAC~A spider has moved in, and would like you to close it again.
FAC~There is nothing here but a smell of wet wool.
FAC~You find nothing, and your arm is black to the elbow.
FAC~Somebody hid something here once: there is a hollow of just that shape.
FAC~Nothing is hidden here. It only looks as if something should be.
FAC~You find one long hair, and it is not yours.
FAC~A red thread hangs on a rough edge, from somebody's good sleeve.
FAC~You find crumbs. They are from today.
FAC~It is empty, and warm, as if something had slept there.
FAC~Somebody searched here before you, and got bored at the same place.
FAC~There is only an old nest, with half a blue egg shell in it.
FAC~It smells of smoke in there, and nothing has burned near it.
FAC~Something small runs out, over your foot, and away.
FAC~There is a drawing on the inside, of somebody with very large ears.
FAC~You find nothing, and now your own hand print is in the dust, to prove it.
FAC~Whatever was in here has left a ring, and the ring is still sticky.
FAC~There is nothing, and then a small voice of air, as if a lid had been lifted elsewhere.
FA~There is nothing but a root, which has come a long way to be here.
FA~You find claw marks, and they are on the inside.
FA~There is old straw in it, still flat in the middle.
FA~A line of ants goes in at one side, and comes out at the other.
F~You find a ring of dried mud, and in the mud the print of a nut.
F~There is only ash, and in the ash the marks of five toes.
F~There is nothing but moss, and somebody has stroked it all one way.
F~Somebody kept berries here: the stone is stained, and a mouse had the rest.
F~You find a line of small cuts, eleven, and then one deep one.
F~There is red clay on the edge, where a painted hand held on.
F~It smells of bear in there, but of last winter's bear.
F~You find a thumb print in dried clay, and your thumb fits it.
F~There is a fish scale in it, and the river is a day away.
A~A slip of paper says: I LOOKED HERE TOO.
A~There is candle wax inside, and in the wax the print of a thumb.
A~Somebody has written a date inside, and under it: STILL EMPTY.
A~An old price is written here, and it has been crossed out twice.
A~It smells of pipe smoke in there, the sweet kind, from last night.
A~A mouse looks at you over the edge of a button, and you leave it the button.
A~There is a false bottom, and under it there is a real one.
A~You find a row of nail holes, and no two are from the same year.
A~The dust has been swept in there, by somebody who does things properly.
A~There is a verse on the inside, about a cheese, and it is not finished.
AC~There is old newspaper at the bottom, and the news was not good.
AC~Somebody has kept score in there: nine to four.
AC~You find a glove button, a dead fly, and a feeling of being late.
C~A sticker says CHECKED, with a date, and the date is yesterday.
C~There is a wad of gum in there, and it is still soft.
C~You find a round hole where a camera used to be, and four clean screw holes.
C~Somebody has written a number inside, and crossed out the last figure.
C~It is empty, and it beeps once to say so.
C~There is a burnt smell, and a black mark in the shape of a plug.
C~A small lamp in there goes from green to red, and back to green.
C~A strip of tape inside says: TOO LATE.
C~There is a warm place at the back, from the pipe behind it.
C~You find the wrapper of a sweet, folded into a very small boat.
C~There is a reflection in there, and it takes you a moment to be sure.`;
  X.hints = ["Nothing. But this comes {from}: {N}.", "There is nothing here. You do notice, {from}: {N}.", "You find nothing, and stand still for a moment. {F}: {N}.", "Nothing is hidden here. While you look, this reaches you {from}: {N}.", "It is empty. {F}, faintly: {N}.", "Not a thing. And then, {from}: {N}."];
  // one place in thirty breaks the pattern. truth, heart: by kind or era; signs, mouth: seen before you know; doing: by mind; {N} is a name
  X.twists = [
    // the place moves
    { id: "moving", eras: "FAC", folk: 0,
      truth: { "wreck A": "She is not aground at all: the tide took her off, and she sails by herself.", "wreck C": "One engine of the wreck still runs, and it has begun to turn her.", "icecave": "The ice is sliding down to the sea, and it is in no way slow.", "hive": "The whole nest stands on legs, thousands of them, and walks to new flowers.",
        "station": "This is not a station. It is a very long train, and it has left.", "drowned": "The posts have let go, and the whole village floats out on the tide.", "rootmaze": "The trees above are walking, root by root, and they carry all this along.",
        "cellar sewer vault prison archive foundry A": "The whole of it is sliding down to the river, in one piece, a yard an hour.", "FA": "The hill is walking. It takes one step an hour, and it has somewhere to go.", "C": "The whole building goes on tracks, a hand a minute, and nobody told the people in it." },
      use: "It follows something: a light, a smell, a sound. Find out which, and you can steer it.",
      mouth: ["The way in is not where people said it was, and the earth beside it is fresh.", "The way in stands ten steps further on than it did when you first saw it."],
      signs: ["Everything that hangs in here hangs a little to the left.", "w~The water in here stands higher on one side than on the other.", "A round stone rolls slowly across the floor, stops, and rolls back.", "The floor drops a finger under you, waits, and rises again.", "There is a long slow creak, and you feel it in your knees.", "Dust comes down from above in one line, and then another, as if to a step.", "A crack in this wall opens while you watch, and closes again.", "Somebody has tied everything in this room to the wall."],
      heart: { "FAC": "Through a gap in the last wall you see the country going by." } },
    // the place is a trick
    { id: "trick", eras: "FAC", folk: 1, act: "playing",
      truth: { "F": "It is a trial: the elders send their young down here, and watch.", "A": "It is an examination for thieves, and the teachers sit behind the walls with pencils.", "C": "It is a show, and the whole district is watching you on it." },
      use: "Play it to the end, and in style, and they pay up. Break the game, and they are frightened, and polite.",
      mouth: ["The way in is black with soot, and the soot is paint.", "Something roars far inside, coughs, and roars again."],
      signs: ["F~One stone in this wall is a painted hide, and it sneezes.", "F~The blood on this floor is berry juice, and the ants have found it.", "F~The skeleton here is held together with pegs, and one leg is from a goat.", "F~Somebody has spread soft moss exactly where you are meant to fall.", "F~There is a row of small holes in this wall, and one of them blinks.", "FA~The cobwebs in here are combed wool.",
        "A~The blood on this floor is beetroot, and somebody has added salt.", "A~The skeleton here is wired together, with a tag: RETURN TO THE SCHOOL.", "A~The eyes of the portrait in here are real, and they look away too late.", "A~A chalk cross marks the place where you ought to stand.", "A~Somebody behind the wall whispers: not yet.",
        "C~The dust in here comes out of a can, and the can is behind the door.", "C~The back of this wall is plywood, and on it is written: SET FOUR.", "C~The rats in here run on wires, and one has fallen on its side.", "C~The blood in here is warm and sweet, and comes from a tap.", "C~A red lamp goes on over the door, and somewhere people hold their breath.", "C~A tall sign is turned to the wall, and through the back you read: LAUGH."],
      heart: { "F": "Behind the last stone nine old people sit in a row, and they all nod.", "A": "Behind the last wall three people sit at a desk, and write something down.", "C": "Behind the last wall there is a room full of people, and a sign lights up: CLAP." },
      doing: { f: ["{S} [roars/roar], [looks/look] at you, and [roars/roar] a little louder.", "{S} [forgets/forget] what comes next, and somebody behind the wall whispers it.", "{S} [falls/fall] down dead, quite well, before you have done anything.", "{S} [scratches/scratch] under a false beard, and [gets/get] back into place."] },
      heard: { f: ["Somebody behind the wall says: places, everybody.", "{S} [points/point] at you, and [forgets/forget] the line."] },
      want: ["{L} wants you to finish it properly: the front way in, no peeping.", "Finish it, and the prize is real, and so is the applause."] },
    // they want you to stay for supper
    { id: "supper", eras: "FAC", folk: 1, act: "working", friendly: 1,
      truth: { "F": "They have had no guest for nine moons, and nobody leaves before the last bone.", "A": "They have had no guest since the spring, and nobody leaves before the pudding.", "C": "Nobody has rung here for years, and they are cooking everything they have." },
      use: "Sit down, eat, and tell them something, and after the washing up you may walk anywhere.",
      catch: ["The last guest came nine years ago, and is still here, and still polite.", "Every guest must sing, and they remember for ever what was sung.", "Nobody will say what is in the pot, and nobody takes any more of it.", "Whoever sits down first may not get up first, and nobody mentions it."],
      mouth: ["Somebody has swept the step here, and put a flower on it.", "It smells of supper here, as far away as the path."],
      signs: ["F~A seat of furs has been made here for you, and it is warm.", "AC~A chair has been set out here for you, with the best cushion.", "Somebody has lit every light in this room, and swept a path through it.", "It smells of onions in fat, and somebody is singing over them.", "One bowl stands apart from the others, and it has been polished more.", "AC~A small hand has written GUEST on the wall here, and drawn a flower.", "F~Somebody small has hung flowers over the way in, all of them upside down.", "Two voices whisper, angrily, about who will sit next to you.", "All the weapons in here are hidden under one blanket, badly, out of good manners."],
      heart: { "F": "The furs lie in a ring in the last room, and one place is empty.", "AC": "The table is laid in the last room, and one chair is pulled out." },
      thing: { F: "supper on a hide|supper,food,meat", A: "laid table|table,supper,food", C: "laid table|table,supper,food", look: "There is far too much of everything, and it is all for you.", use: "You eat, and the bowl fills. After the third time you feel that you live here.", does: "rest" },
      doing: { f: ["{S} [puts/put] everything down and [wipes both hands/wipe their hands] to greet you.", "{S} [stirs/stir], [tastes/taste], and [looks/look] worried.", "{S} [carries/carry] in one more seat.", "{S} [asks/ask] whether you eat fish.", "{S} [picks/pick] a hair out of the soup, and [hopes/hope] that you saw nothing."] },
      heard: { f: ["Somebody says: was that the door? And somebody straightens a spoon.", "{S} [calls/call] out that you are just in time."] },
      want: ["{L} wants you to stay for supper, and will not hear of anything else.", "Stay, eat, praise one thing, and they show you the way to whatever you came for."] },
    // it was built the wrong way up
    { id: "upsidedown", eras: "FAC", folk: 0,
      truth: { "wreck A": "She lies keel up, and all this time you have been walking on the ceiling.", "wreck C": "The ship has turned over, and the floor you walk on was the roof.", "flintmine painted icecave rootmaze drowned saltpit hive mine": "The whole hill turned over once, and everything in it landed on its head.", "FA": "The builder held the plan the wrong way up, and was too proud to say so.", "C": "The block was delivered upside down, and somebody signed for it." },
      use: "What was put away up high lies at your feet here, and the other way round.",
      mouth: ["The step is over the door here, and it is worn.", "You come in over the top of the door, and climb down a wall."],
      signs: ["The beds are overhead, and neatly made.", "Every way out of this room begins at the height of your chest.", "A hearth hangs overhead, and old soot lies on the floor under it.", "Hooks stand up out of the floor here, where things once hung.", "F~The painted people on this wall all stand on their heads.", "AC~The writing on this wall is upside down, and so is the polite reply under it.", "A stair runs along overhead, and its steps are worn.", "There is a hole for smoke in the middle of this floor.", "A stool hangs overhead, and nobody has ever got it down."],
      heart: { "FAC": "This last room is the right way up, and after the others that makes you giddy." } },
    // surprise
    { id: "surprise", eras: "FAC", folk: 1, act: "playing", friendly: 1,
      truth: { "F": "It is the feast day of {N}, and they think that you are {N}.", "AC": "It is the birthday of {N}, and they think that you are {N}." },
      use: "Say that you are {N}, and the gifts are yours, until somebody asks after your mother.",
      mouth: ["It is quiet here, the way it is quiet when somebody holds a breath.", "A string of small flags has been pulled in here, in a hurry, and one is still outside."],
      signs: ["There is nobody here, and whatever burns here was lit just now.", "Fresh prints go through here on tiptoe, all of them one way.", "A cup rolls slowly to a stop at your feet.", "Somebody giggles, and somebody else says: hush.", "A garland was hung over this way in, in a hurry, and half of it has come down.", "A trail of sweet crumbs crosses the floor, and a thumb has been along it.", "A light is blown out, further in, as you enter.", "Everything here has been pushed to the walls, as if for a dance."],
      heart: { "FAC": "They all stand up at once, from behind everything, and shout: SURPRISE." },
      thing: { F: "roast hare with flowers|hare,roast,flowers,food", A: "cake for nine years|cake,candles,food", C: "cake for nine years|cake,candles,food", look: "They have got this ready every year, for nine years, and this is the best one.", use: "You cut the first piece, everybody sings, and no two of them know the same words.", does: "rest" },
      doing: { f: ["{S} [jumps/jump] out, [shouts/shout] the right words, and then [sees/see] your face.", "{S} [holds/hold] a gift, and [has/have] sat on it by mistake.", "{S} [weeps/weep], [says/say] that you have not changed, and [holds/hold] both your hands.", "{S} [begins/begin] the song too early."] },
      heard: { f: ["Somebody says: not yet, not yet.", "{S} [blows/blow] a small horn, far too early."] },
      want: ["{L} has waited nine years for {N}, and tonight must go well.", "Be {N}, and dance, and the gifts are yours, and so is the way out behind the cake."] },
    // you have been here before
    { id: "again", eras: "FAC", folk: 0,
      truth: { "FAC": "You were here yesterday. The place keeps the memory of it, each time you leave." },
      use: "Believe your own marks: every trap is ringed, and the best thing lies where you always hide things.",
      mouth: ["You know this way in. You know which stone is loose, and you step over it.", "Your own mark is on the wall beside the way in, and it looks a day old."],
      signs: ["There are footprints in the dust here, and they fit your feet.", "AC~On the wall, in your own hand: LEFT SIDE. TRUST ME.", "F~Your own mark is cut in the wall here, with a line to the left, cut deep.", "A strip of cloth is tied here for a sign. You look at your sleeve, and there is a strip missing.", "Somebody has eaten here, and it is exactly your kind of mess.", "AC~On the wall, in your own hand: DO NOT BE CLEVER HERE.", "Strokes are scratched on the wall here, in your way of scratching them, and there are six.", "You put out a hand in the dark for something to hold, and it is there."],
      heart: { "F": "In the last room there is a seat with your own shape in it.", "AC": "In the last room, in your own hand: I PUT IT WHERE I ALWAYS PUT THINGS." } },
    // they are leaving tonight
    { id: "leaving", eras: "FAC", folk: 0, act: "working",
      truth: { "FAC": "They are leaving tonight, all of them." },
      why: ["Water comes up through the floor, a hand higher every night.", "Somebody old dreamed about it, and the last time that was enough.", "They have quarrelled with whatever lives underneath, and lost.", "They have been promised a better place, by somebody they have never seen."],
      use: "Take the other end of something heavy, and they tell you what they cannot take along.",
      mouth: ["Deep tracks go out here, and none come in.", "A chest stands outside the way in, and somebody has gone back for one more thing."],
      signs: ["Bundles stand by the way out, one to each owner, and one bundle is very small.", "Pale squares on the wall show where things hung until this morning.", "A bed stands sideways in the way, and two people have stopped speaking over it.", "Eggs lie in a line on a blanket, to be carried last.", "Somebody has swept this room, although nobody is coming back.", "One shelf is still full here, and it is the one with the gifts on it.", "Whatever burned here has been put out with water, properly, and raked flat."],
      heart: { "FAC": "The last room is bare, except for the things that nobody wants to carry." },
      doing: { f: ["{S} [carries/carry] a bed through a gap that is smaller than the bed.", "{S} [ties/tie] a bundle, [unties/untie] it, and [puts/put] in one more thing.", "{S} [counts/count] the children, then the pots, and then the children again."], b: ["{S} [carries/carry] the young out, one by one, by the neck.", "{S} [drags/drag] a whole bed of straw towards the way out."], i: ["{S} [carries/carry] eggs out, held high, and [does/do] not stop for you.", "{S} [cuts/cut] the nest from the wall, in pieces small enough to carry."], m: ["{S} [packs/pack] a crate, and [tries/try] to climb into it.", "{S} [switches/switch] off the lamps behind you, one after another."] },
      heard: { f: ["Something heavy is put down, very quietly.", "{S} [asks/ask] whether you could hold this for a moment."] },
      want: ["{L} needs one more pair of hands for one heavy thing, and quickly.", "Take the other end, and you hear why they go, and what they leave behind."] },
    // everybody is asleep
    { id: "asleep", eras: "FAC", folk: 0, act: "sleeping",
      truth: { "FAC": "Something at the bottom hums, and whoever hears it sleeps. You have yawned twice already." },
      use: "Cover it, and they all wake at once. Carry it along, and they sleep until you put it down.",
      mouth: ["A bird sits by the way in, asleep, with a worm in its beak.", "It is so quiet in there that you catch yourself nodding."],
      signs: ["A mouse lies asleep in the middle of the floor, with a crumb in its paws.", "Every flame and lamp in here burns low and slow, and does not flicker.", "A spider hangs half way down its thread, asleep.", "There is a hum in the wall, too low for a song, and it suits your breathing.", "You have been looking at this wall for some time, you notice.", "Somebody has made up a bed here, and it looks better the longer you stand.", "You sit down for a moment, and get up, and your light is much shorter."],
      heart: { "F": "In the last room a stone as big as a head turns slowly on the floor, humming.", "A": "In the last room a silver top as big as a barrel turns slowly on the floor, humming.", "C": "In the last room a white ring turns slowly in the air over the floor, humming." },
      thing: { F: "humming stone|stone,hum,humming", A: "humming top|top,hum,silver", C: "humming ring|ring,hum,white", look: "Your eyes go round with it, and then they close, and you open them.", use: "You throw a coat over it, and the whole place draws one breath and wakes.", does: "calm" },
      doing: { b: ["{S} [sleeps/sleep] standing, with one foot in the air.", "{S} [sleeps/sleep] over the bones of a dinner."], f: ["{S} [sleeps/sleep] in the middle of a quarrel, one finger still raised.", "{S} [sleeps/sleep] standing, and [holds/hold] a full cup quite level.", "{S} [sleeps/sleep] face down in a bowl of soup, and [blows/blow] bubbles."], i: ["{S} [hangs/hang] asleep, half way up the wall.", "{S} [sleeps/sleep] in the middle of the way, all legs folded."], m: ["{S} [stands/stand] still, all lamps down to one, and [hums/hum] along.", "{S} [has/have] stopped in the middle of a step, and dust has settled."] },
      heard: { all: ["Somewhere in the room the breathing changes.", "{S} [opens/open] one eye, and [is/are] not sure that you are real."] },
      sleep: "Your knees fold. You sleep for an hour, and dream of the way in.",
      want: ["{L} wants to wake up, and says so in a dream, quite clearly.", "Stop the humming, and they owe you one long night."] }
  ];
  // what lies about in a place that is a trick: era ~ name ~ look ~ what it does
  X.props = `
F~heavy gold cup~It is clay, and the gold comes off on your thumb.~It is worth nothing, and it holds water badly.
F~tooth of a terrible beast~It is carved from a turnip, and it is going soft.~It frightens nobody twice.
F~red jewel as big as an egg~It is an egg, and somebody has painted it.~It is still quite fresh.
F~cursed skull~The jaw is tied on, and there is a dry pea in it, for the rattle.~It rattles.
A~gold crown~It is tin, with paste stones, and a tag: ACT TWO.~It fits everybody, badly.
A~chest full of rubies~They are boiled sweets, and somebody has been at them.~The red ones taste of cherry.
A~poisoned dagger~The blade slides back into the handle with a click.~It has killed the same man every evening for years.
A~deadly potion~It is cold tea, and a little too strong.~It keeps you awake.
C~bar of platinum~It is foam, sprayed silver, and it floats.~It would make a good pillow.
C~secret plans~They are the plans of a kitchen, stamped TOP SECRET.~The oven is in the wrong place.
C~ticking bomb~It is a clock, three candles and a lot of tape.~It rings at seven. It is time to get up.
C~stack of money~The top note is real, and all the others are newspaper.~You keep the top one.
F~necklace of human ears~They are dried pears, all of them, and quite sweet.~You can eat it, one ear at a time.
F~magic staff~It is a broom without its twigs, painted with eyes.~It sweeps nothing now.
F~sacred stone~It weighs less than your shoe, and there is wool inside it.~It is soft to sit on.
F~bottomless bowl~Somebody has knocked the bottom out of it.~It works exactly as they say.
A~ancient map~It was drawn last week, and somebody has dipped it in tea.~It shows this room, twice.
A~bloody axe~The head is cork, and the blood is jam.~It bounces.
A~magic mirror~Somebody sits behind it, and does what you do, a little late.~It gets tired before you.
A~bag of dragon teeth~They are parsnips, cut to a point.~They want an hour in the oven.
C~alien egg~It is a melon with a coat of paint, and the sticker is still on.~It is ripe.
C~ancient mask~MADE FOR PARTIES, it says on the inside, AGES 3 AND UP.~It is a little tight.
C~vial of deadly virus~It is raspberry syrup.~It makes a good drink, with water.
C~briefcase full of diamonds~They are ice, and they have begun to go.~By evening it is a briefcase full of water.`;
  root.DELVEDATA3MC = X;
})(typeof window !== 'undefined' ? window : globalThis);
