/* 3MC - the open world, part 1: THE TABLES OF THE LAND (version 1). Only words here; world.js draws from them.
   One line = one row, cells parted by |. Words in {braces} are filled: era words from ERA below, names from the world itself.
   {N} this place, {Q} the next town, {A} and {B} people who live here, {F} the power close by, {num} a small number,
   {she} {her} {hm} the person in question. Three cells side by side = First Era | Age of Arcanus | Cyberverse. */
(function (root) {
  'use strict';
  const L = (s) => s.trim().split('\n').map(x => x.trim()).filter(x => x && !x.startsWith('//'));
  const C = (s) => L(s).map(x => x.split('|').map(y => y.trim()));
  const D = {};

  // ---- era words: the site's lexicon first, then the words this land needs beside it
  D.ERA = C(`
inn|longhouse|inn|capsule hotel
tavern|mead hall|tavern|bar
statue|standing stone|statue|memorial screen
fire|hearth fire|campfire|heat lamp
cell|pit|dungeon cell|holding cell
court|elders' circle|courtroom|tribunal
gallows|stake|gallows|execution chamber
boat|raft|boat|skiff
ship|great canoe|ship|freighter
school|teacher's hut|academy|training facility
guild|clan|guild|corporation
lord|chief|lord|director
lords|chiefs|lords|directors
guards|spear-bearers|guards|security officers
guard|spear-bearer|guard|security officer
soldier|spear-bearer|soldier|trooper
soldiers|spear-bearers|soldiers|troopers
army|war band|army|strike force
armies|war bands|armies|strike forces
raiders|raiders|brigands|gangers
raider|raider|brigand|ganger
thieves|band of thieves|thieves' guild|syndicate
herald|runner|herald|courier
healer|herb-wife|healer|medic
healers|herb-wives|healers|medics
scribes|oldest voices|scribes|archivists
gate|gate|gate|gate
lantern|torch|lantern|glow strip
lanterns|torches|lanterns|glow strips
coin|shells|coin|credits
sword|spear|sword|sidearm
swords|spears|swords|sidearms
mule|ox|mule|cargo drone
mules|oxen|mules|cargo drones
scroll|carving|scroll|data file
scrolls|carvings|scrolls|data files
scribe|oldest voice|scribe|archivist
castle|great hut|castle|tower block
fortress|palisade|fortress|bunker
settlement|village|town|district
caravan|migrating band|caravan|convoy
engines|traps of logs|siege engines|siege machines
rite|rite|ritual|protocol
cutpurse|trickster|cutpurse|hacker
portal|dream-walk|portal|transfer gate
relic|carved bone|ancient relic|pre-collapse device
lore|taboo|forbidden lore|classified file
letter|knotted cord|letter|message chip
letters|knotted cords|letters|message chips
ledger|tally stick|ledger|account file
key|bone peg|key|key card
lock|knot|lock|lock
wagon|sledge|wagon|hauler
wagons|sledges|wagons|haulers
road|trail|road|road
armour|hides|mail|plating
bow|bow|bow|rifle
ale|mead|ale|beer
cloak|fur|cloak|coat
gong|drum|gong|siren
house|hut|house|flat
houses|huts|houses|flats
mount|ox|horse|bike
wizard|spirit-singer|wizard|code-mage
priest|bone-reader|priest|chaplain
temple|sacred ring|temple|chapel
coffin|burial basket|coffin|casket
tax|tribute|tax|levy
wall|fence of stakes|wall|barrier
paper|bark|paper|printout
iron|flint|iron|steel
nail|peg|nail|bolt
barrel|basket|barrel|crate
barrels|baskets|barrels|crates
shop|stall|shop|shop
street|path|street|street
cellar|root pit|cellar|basement
bottle|gourd|bottle|bottle
chimney|smoke hole|chimney|vent
window|doorway|window|window
map|way hide|map|map
ferry|raft|ferry|ferry
seal|thumb mark|seal|code stamp
crown|antler crown|crown|chair
candle|rush light|candle|lamp
stamp|burnt mark|stamp|stamp
contract|sworn cord|contract|contract
sign|painted hide|painted sign|lit sign
clerk|counter|clerk|clerk
clerks|counters|clerks|clerks
book|story hide|book|book
bed|sleeping fur|bed|bunk
kitchen|cooking pit|kitchen|kitchen
poster|painted hide|notice|wanted feed
tower|watch-post|tower|relay mast
mill|grinding stone|mill|processing plant
plough|digging stick|plough|tiller
bucket|gourd|bucket|bucket
rope|hide rope|rope|cable
glass|shell|glass|glass
shoes|hide wraps|shoes|boots
hammer|hammer stone|hammer|hammer
uniform|war paint|uniform|uniform
city|gathering|city|city
hall|great hut|hall|hall
`);

  // ---- the kinds of places: key | First | Arcanus | Cyberverse | how it is named | people from-to | rest | market | dungeon in 100 | size
  // name: N = the name alone, L = name + label, inn = an inn's own name, ship = a ship's own name
  D.KINDS = C(`
city|great gathering|city|city|N|9-12|safe|1|40|Colossal
town|village|town|district|N|6-10|safe|1|16|Large
village|hamlet|village|block|N|2-5|safe|0|6|Medium
harbour|landing|harbour|docks|N|5-9|safe|1|12|Large
market|trading ground|market town|exchange|N|5-8|safe|1|6|Large
camp|camp|camp|camp|L|2-4|safe|0|0|Small
inn|longhouse|inn|roadside hotel|inn|2-5|safe|0|18|Small
keep|palisade|keep|bunker|L|2-5|poor|0|72|Large
tower|watch-post|tower|relay mast|L|1-2|poor|0|78|Medium
temple|sacred ring|temple|chapel|L|1-4|safe|0|62|Large
shrine|spirit stone|shrine|memorial|L|0-1|poor|0|8|Small
mine|flint pit|mine|ore shaft|L|0-3|poor|0|92|Large
quarry|stone cut|quarry|quarry|L|0-3|poor|0|45|Large
wreck|wreck|wreck|crash site|ship|0-1|poor|0|82|Medium
ruin|burnt village|ruin|dead block|L|0-1|poor|0|90|Large
cave|cave|cave|cave|L|0-1|poor|0|95|Medium
barrow|burial mound|barrow|vault|L|0-0|none|0|95|Medium
bridge|log bridge|bridge|bridge|L|1-3|poor|0|14|Medium
ford|ford|ford|crossing|L|0-2|poor|0|0|Small
heart|old forest|old forest|old forest|L|0-1|poor|0|55|Large
marsh|marsh|marsh|marsh|L|0-1|none|0|35|Large
battlefield|battlefield|battlefield|battlefield|L|0-2|poor|0|15|Large
prison|prison pit|prison|detention hall|L|2-5|none|0|85|Large
observatory|sky circle|observatory|sky station|L|1-2|safe|0|68|Medium
pass|pass|pass|pass|L|0-2|poor|0|12|Medium
beacon|fire beacon|lighthouse|beacon|L|1-2|safe|0|35|Small
hermitage|lone hut|hermitage|lone cabin|L|1-1|safe|0|12|Small
farm|goat pen|farmstead|grow farm|L|1-4|safe|0|6|Medium
stones|stone ring|stone ring|pylon ring|L|0-0|poor|0|40|Medium
crossroads|trail fork|crossroads|junction|L|0-2|poor|0|0|Small
spring|spring|spring|spring|L|0-2|safe|0|4|Small
mill|grinding place|mill|processing plant|L|1-3|safe|0|12|Medium
toll|toll post|tollhouse|checkpoint|L|1-3|poor|0|6|Small
gallows|stake hill|gallows hill|execution yard|L|0-1|none|0|10|Small
graveyard|bone field|graveyard|cemetery|L|0-1|poor|0|66|Medium
saltworks|salt pan|saltworks|salt plant|L|1-3|poor|0|10|Medium
orchard|wild orchard|orchard|orchard dome|L|0-2|safe|0|4|Medium
water|open water|open water|open water|L|0-0|none|0|0|Large
islet|islet|islet|islet|L|0-1|poor|0|60|Small
shoal|shoal|shoal|shoal|L|0-0|none|0|14|Medium
plain|plain|plain|plain|L|0-1|poor|0|0|Large
wood|wood|wood|wood|L|0-1|poor|0|6|Large
hills|ridge|ridge|ridge|L|0-1|poor|0|18|Large
dunes|dune field|dune field|dune field|L|0-1|none|0|18|Large
crag|crag|crag|crag|L|0-0|poor|0|28|Large
`);

  // ---- which wild kinds a ground may carry (a kind written twice is twice as likely)
  D.WILD = {
    plain: 'battlefield farm barrow stones ruin gallows graveyard orchard hermitage camp mill shrine spring prison cave'.split(' '),
    forest: 'heart hermitage ruin camp cave shrine barrow orchard tower stones graveyard temple keep heart spring'.split(' '),
    hills: 'quarry mine keep barrow tower shrine cave observatory stones farm ruin prison camp mine spring'.split(' '),
    mountain: 'mine cave pass observatory temple keep hermitage tower ruin shrine quarry prison cave pass spring'.split(' '),
    marsh: 'ruin hermitage wreck graveyard heart shrine barrow camp gallows temple stones cave ruin hermitage shrine'.split(' '),
    desert: 'ruin spring barrow temple saltworks cave battlefield camp tower wreck stones prison observatory spring ruin'.split(' '),
    coast: 'beacon wreck saltworks cave shoal hermitage ruin shrine camp graveyard farm keep temple beacon barrow'.split(' '),
    sea: 'islet shoal water wreck water'.split(' ')
  };
  // the empty land itself, and how much of each ground is only that (in a hundred)
  D.EMPTY = { plain: ['plain', 48], forest: ['wood', 50], hills: ['hills', 48], mountain: ['crag', 50], marsh: ['marsh', 60], desert: ['dunes', 55], coast: ['dunes', 25], sea: ['water', 82] };
  // on a road between towns
  D.ONROAD = 'inn village crossroads farm toll shrine inn village camp gallows orchard village mill crossroads farm temple battlefield keep graveyard inn'.split(' ');
  D.LETTER = { city: 'C', town: 'T', village: 'v', harbour: 'H', market: 'M', camp: 'c', inn: 'i', keep: 'K', tower: 't', temple: 'P', shrine: 's', mine: 'm', quarry: 'q', wreck: 'w',
    ruin: 'r', cave: 'o', barrow: 'b', bridge: '=', ford: '-', heart: 'F', marsh: '~', battlefield: 'x', prison: 'J', observatory: 'O', pass: ')', beacon: '!', hermitage: 'h', farm: 'f',
    stones: 'S', crossroads: '+', spring: '*', mill: 'l', toll: '$', gallows: 'g', graveyard: 'y', saltworks: 'a', orchard: 'e', water: '.', islet: 'n', shoal: ',', plain: '_', wood: '"', hills: 'u', dunes: 'd', crag: '^' };

  // ---- a sight of each kind: five each, so that neighbours never share one
  D.LOOK = {
    city: L(`
You hear {N} before you see it, and you smell it before that.
{N} has outgrown its {wall} twice and is eyeing the next hill.
Every roof in {N} was built by someone who disliked the neighbour.
{N} climbs its own hill in rings, and the rents climb with it.
The streets of {N} were planned once, by someone who then left.
{N} has a clean side, a rich side and a side that does the work.
It takes half a morning to cross {N}, and longer if anyone knows you.
In {N} there is always someone moving house, and someone else already sitting in it.
{N} never sleeps. It lies down with its eyes open.
You can buy anything in {N}, and by the evening you can buy it back.`),
    town: L(`
{N} is big enough to have two sides and small enough for them to share a well.
{N} sits where the ground allows it, and complains about the ground.
The first {house} of {N} is for sale. So is the second.
{N} has one good {street}, and everyone gives directions from it.
Somebody has swept {N} this morning, right up to the last {house} and not beyond.
{N} begins with a gate, and beside the gate there is a gap that everyone uses.
In {N} the {street}s are narrow, so that people have to say good morning.
{N} has burnt down {num} times, and has got better at it each time.
Two towers were planned for {N}. The money lasted for the holes.
{N} looks its best from behind, at dusk, with the wash taken in.`),
    village: L(`
{N} is a handful of {houses} and one opinion.
You could walk through {N} without noticing, but {N} would notice you.
There are more goats than people in {N}, and the goats have better manners.
{N} was meant to be bigger. The unused gateposts still wait.
Smoke stands over {num} {houses}. That is all of {N}.
{N} is one well, one tree, and a long discussion.
The road goes through {N} without slowing down.
In {N} every door faces the same way, and none of them faces you.
{N} has a wall on one side only. They ran out of enemies, or of stone.
Someone in {N} is chopping wood, badly, and the rest are listening.`),
    harbour: L(`
{N} faces the water and keeps its back to everyone else.
Half of {N} is tied up, and the other half is waiting for it.
In {N} the streets smell of rope, and the rope smells of the last voyage.
The quay at {N} is longer than the town, which tells you who paid.
Gulls run {N}. The people only work here.
{N} has two smells, high water and low water, and you have come for the second.
All the {houses} of {N} have their good rooms at the back, away from the wind.
The people of {N} count their children when a {ship} leaves.
In {N} every second door is a {boat}'s, with the number still on it.
{N} was built by people who had meant to go further.`),
    market: L(`
{N} has a price for everything, including the way out.
The stalls of {N} begin a good while before {N} does.
In {N} even the shade is rented, and by the hour.
Three languages shout in the middle of {N}, and all of them are bargaining.
{N} was a field until two people met in it and disagreed about a cow.
{N} is loud from far off, and from close by it is about onions.
Everybody in {N} walks slowly, with one hand on their own pocket.
The best corner in {N} has belonged to one family for ninety years. They sit on it.
{N} is empty five days out of nine, and on the other four you cannot see your feet.
In {N} somebody is always just closing, and has been since the morning.`),
    camp: L(`
A ring of shelters stands around one {fire}, all with their backs to you.
The camp has been here a week, or a year. The mud does not say.
Washing hangs between two poles, and someone quickly takes down a {uniform}.
Somebody here cooks well. That is the first thing anyone notices.
The shelters are patched with pieces of better shelters.
Children, goats and pots: whoever stops here has brought everything.
The fires are small, and well apart, and nobody sings.
A line of boots stands outside a line of tents, and there is one boot too many.
Someone is sharpening something, slowly, for company.
They have dug the ditch around the camp a little deeper than rain requires.`),
    inn: L(`
A light, a roof and a trough: the {inn} has all three and charges for two.
The {inn} is the only warm thing between here and {Q}.
Someone has added rooms to the {inn} whenever they had wood, not a plan.
Every traveller has scratched a mark by the door. The landlord charges for that too.
The {inn} looks shut. It always looks shut, and it never is.
A lamp hangs over the door of the {inn}, and under it sits a very fat dog.
The {inn} has a new roof, an old floor, and stairs that were added in anger.
You can hear the {inn} before the bend: someone is losing at cards.
The porch of the {inn} has {num} chairs, and cats have taken all of them.
The {inn} was a stable once. The beds are still a good length for horses.`),
    keep: L(`
The {fortress} was built to look at, and to look back.
The gate has been mended with a door from somewhere kinder.
Whoever built this expected company, and not the good kind.
Thick walls, thin windows, and one line of washing.
The road goes around it in a wide curve. Roads learn.
From the highest wall somebody is fishing in the moat, with no luck.
It has {num} flagpoles and not one flag.
The {fortress} is far too big for whoever still lives in it.
Every arrow slit has a flower pot in it, and behind every flower pot there is an eye.
There is a gate, in the gate a door, and in the door a hatch. The hatch opens.`),
    tower: L(`
It stands alone, and it is not quite straight.
One light burns near the top, at an hour when nobody has a reason.
The door is a man's height above the ground, and there is no stair.
Birds circle it but never land.
It throws a shadow like a hand on a clock nobody wound.
It is taller than it needs to be and thinner than it ought to be.
One side has windows, and the other side has reasons.
The upper half is newer. Nobody says what happened to the old upper half.
A rope ladder hangs from it, and stops well above your reach.
The grass around it is cut in a perfect ring, and there is no one to thank.`),
    temple: L(`
The steps are worn in the middle by people who wanted something.
It was built for a crowd. The crowd has gone home.
The doors stand open, and the dust inside has no footprints but one set.
Every stone here was carried by hand, and you can tell the stones that were dropped.
There is a clean place on the floor in the shape of a person kneeling.
The roof has fallen in, and the sky does the work now.
One pillar is missing, and the rest pretend not to have noticed.
Bees live behind the altar, and the whole {temple} tastes faintly of honey.
Whoever built it could not count: there are {num} doors on one side, and none on the other.
The floor slopes toward the middle, so gently that only a marble would notice.`),
    shrine: L(`
It is no higher than your hip, and somebody has washed it today.
Small gifts lie around it: a button, a tooth, half a biscuit.
The face has been rubbed away by hands asking for the same thing.
Someone comes here daily. The grass has been told where not to grow.
A bowl stands in front of it, full of rain and {num} small debts.
A post, a roof, a shelf: it is a very small house for a very large wish.
It stands where two fields meet, and both owners mow around it.
Ribbons are tied to it, some bright, some down to one thread.
Somebody has given it a scarf, for the winter, and nobody has dared to take it off.
There is a crack in it, and in the crack there is a folded note.`),
    mine: L(`
A black mouth in the hill, propped open with old timber.
The hill has been emptied, and it knows it.
Rust-red water runs out of the mine and nothing drinks it.
The tools stand in a row by the entrance, as if the crew stepped out to eat.
The air that comes out is warmer than it should be.
Carts, rails, a hut and a silence with an edge to it.
They have hung a cage with a bird at the entrance. The bird is singing a warning, or a song.
Half of the slope has slid down, and it has uncovered an older entrance.
The beams at the mouth are carved with {num} hands, all of them held up.
Black dust has painted the trees around the mine, up to the height of a man.`),
    quarry: L(`
A hill has been cut in half here, neatly, like cheese.
Blocks lie ready to be carried off. Moss has claimed most of them.
The quarry is a bowl of echoes, and it answers a little late.
Steps go down the cut, each as high as your chest.
Someone left a face half carved in the wall, and it looks relieved.
Everything here is cut square, even the puddles.
Half a stone giant lies on his back in the quarry, waiting for his legs.
The cranes still stand, and one of them is holding something.
White dust covers the bushes, and the bushes have got used to it.
There are {num} ways down into it, and one that is quicker.`),
    wreck: L(`
It lies on its side, ribs open, a long way from where it meant to be.
Somebody has taken everything that shone and left everything that explains it.
The hull is broken in {num} places. Only one of them is from the landing.
It creaks when the wind drops, which is the wrong way round.
Things grow inside it now, in neat rows, as if planted.
The mast has taken root, or something has.
It came in far too high and far too fast, by the look of the trench.
A line of chairs stands on the slanting deck, facing the view.
There is a name on the side, and it has been painted out by somebody in a hurry.
One lamp is still burning in it, low down, where the water should be.`),
    ruin: L(`
Walls without roofs, doors without walls.
People lived here until one particular day. The table is still laid.
Trees have moved into the better rooms.
Everything that burns has burnt. The rest stays up out of spite.
You can still see where the {street} went, and who had the bigger {house}.
A gate stands alone in the grass, closed, and somebody has oiled it.
The stones have fallen outward. Whatever happened here began inside.
Ivy holds up what the builders did not.
There is a floor of coloured stones, and in the middle a hole with neat edges.
A chair stands at the broken {window}, and there is no dust on it.`),
    cave: L(`
The hill opens here like a mouth that has just thought of something.
Cold air walks out of the cave and past you, on its own business.
The ground before the cave is bare, trodden, and swept by something wide.
Someone once chalked a line across the entrance, then a second line, further out.
Water ticks inside, slow and regular, and once in a while it skips.
It is a low cave, and the ceiling has been blackened by a hundred small suppers.
Two entrances lie side by side, and only one of them has flies.
Roots hang over the opening like a curtain, parted in the middle.
Something has dragged branches in there, and arranged them.
The cave breathes in for a while, and then it breathes out.`),
    barrow: L(`
A long green hump, too even to be a hill.
The door is a flat stone, and it has been shut from the inside.
No birds, no goats, very good grass.
Somebody important lies here, or somebody they wanted to be sure of.
The mound has sunk in the middle, as if it had breathed out.
Sheep graze on it, all with their backs to the door.
A ring of small stones lies around the mound, and one has been taken away.
The mound is taller than last year, says the shepherd, who is not a joker.
Someone has laid bread on the door stone, and something has eaten only the crust.
There are three mounds in a row, and the middle one is warm.`),
    bridge: L(`
The bridge is older than the road, and the road came to it out of respect.
One side of the bridge is new. The river still has the old one.
It hums a little when someone crosses, and once just before.
There is a gap in the planks the width of a leg.
Each bank says the other should repair it.
Someone lives under it. There is a chimney.
The bridge has {num} arches, and one of them is only painted on.
A line has been drawn across the middle, and both halves are swept by different people.
It is just wide enough for one {wagon} and one argument.
Bunches of dry flowers hang from the rail, one for each year.`),
    ford: L(`
The water is knee-deep, it says on a post. The post is under water.
Flat stones cross the river, all but the fourth.
The bank is cut by {wagons}, and by something with claws.
The river spreads out here and pretends to be harmless.
On the far bank somebody is waiting, or it is a stump.
You can cross here if you do not mind being watched by ducks.
The water is brown and quick, and carries somebody's fence.
Ropes hang between two poles, for those who have changed their minds halfway.
The tracks go in on this side, and come out lower down, and fewer.
It is a good crossing. A row of small crosses says what it was before.`),
    heart: L(`
The trees here are so old that they have stopped competing.
It is quiet, the way a room is quiet when you walk in on a talk.
No path leads here. There are only paths that end.
The light comes down green and stays where it falls.
One tree is dead, and all the others stand a step back from it.
There is one path in, and it is only as wide as a fox.
Moss has covered everything here so evenly that you look for the edges.
The trunks stand so close that the dark has nowhere to go.
Somebody has hung small mirrors in the branches, and they all show you from behind.
You can hear water, and wherever you turn it is behind you.`),
    marsh: L(`
The ground here is an opinion, and it changes.
Posts mark the way. Some of them were moved.
Bubbles rise in a line, as if someone were walking under the mud.
Everything here is brown, or was, or will be.
A single shoe stands upright on the black water.
Reeds, water, reeds, and a heron that looks like a tax collector.
The marsh has swallowed a road here, and burps now and then.
Something has worn a path through the reeds, as wide as a {barrel}.
Steam lifts from the pools at dusk and stands about in groups.
A fence runs into the water, and the last posts have small roofs on them.`),
    battlefield: L(`
The grass grows in long low waves here, one for each row of them.
Every spring the field gives back a few {swords} and a jaw.
A {statue} says who won. Someone has scratched the name out and put another.
Crows still come by in the evening, out of habit.
Nobody ploughs here. The {plough} hits things, and the things have names.
The ground is lumpy here, like a badly made bed.
Two lines of trees face each other. They were planted by the two sides.
A {wagon} sells old arrowheads here in summer, most of them new.
Rust has painted the brook, and no cow will drink from it.
Somebody still comes to call the names. You can hear where the answers would be.`),
    prison: L(`
It has more doors than windows, and more locks than doors.
From outside it looks like a warehouse, and that is the idea.
You can hear someone counting inside, and losing count, and starting again.
The wall is high, and the marks on it are on the outside.
Families wait by the gate with baskets, on benches worn to their shape.
There is a garden in front, and it is weeded by people with numbers.
The walls are clean, the windows are small, and somebody inside is laughing too long.
Four towers look inwards, and one, the new one, looks out.
Laundry hangs in the yard, all of it the same size.
It was built for forty. The smell says four hundred.`),
    observatory: L(`
It is all roof, and the roof has a slit in it, open to the sky.
Someone has painted the paths of the stars on the floor and corrected them in red.
It stands where no lights reach, and it still draws its curtains.
Everything here points up, except the person who lives in it.
The instruments are clean, the plates are not.
The roof turns by the width of a finger, stops, and seems satisfied.
Somebody has cut down every tree on the west side, and left the east side alone.
A path of white stones leads up to it, for feet that come at night.
The door has no {lock}, only a card that says PLEASE BE PATIENT.
There is a light in the dome, red, so that nobody's eyes are spoiled.`),
    pass: L(`
Two cliffs, one way, and wind enough for {num} countries.
The road squeezes through here sideways and holds its breath.
Snow lies on the left side of the pass. The right side has never seen any.
Stones roll down now and then, always just after the last traveller.
Somebody has built a small wall here and stood behind it for a long time.
The wind goes through here with its head down, and so do the people.
An arch of ice hangs over the road, and it has been hanging for longer than is comfortable.
Someone has cut {num} steps, then lost heart.
On both sides the rock is polished to the height of a loaded {mule}.
You can see two countries from here, and neither of them looks up.`),
    beacon: L(`
The light turns, and for a moment you are the most visible person alive.
It was built after a disaster, and polished ever since by guilt.
White stripes, salt, and a door that sticks.
The keeper's washing is hung on the storm rail, in order of size.
The rocks below have collected planks from every kind of {ship}.
It is the last roof before a great deal of water.
A second, smaller light burns at the back, for somebody in particular.
Every stone of it was brought here by {boat}, and dropped on somebody's foot.
The stair goes round so often that the keeper walks in circles on land.
It has been struck by lightning {num} times, and it looks proud of it.`),
    hermitage: L(`
One {house}, one chair, one path, and a sign that says NO.
Whoever lives here has built a fence, and then a fence for the fence.
The garden is perfect and the roof is not.
The path to the door goes three times around, so the visitor can think again.
Smoke comes out of the {chimney} the moment you stop to look at it.
There is a boat in the garden, a day from any water, and it is ready.
{num} scarecrows stand around the {house}, all of them facing inwards.
Books are stacked against the wall, on the outside, under a little roof of their own.
A string runs from the door to the gate, and from the gate to a very loud tin.
Somebody has laid a table for two outside, and turned one chair away.`),
    farm: L(`
Fields in straight lines, a dog in none of them.
The barn is painted, the {house} is not. You know who matters here.
Something has been digging along the fence at night, from the inside.
The scarecrow wears a better coat than you do.
Every tool hangs in its place, and one place is empty.
A wheel, a ditch, a row of beans: somebody here gets up early.
The gate is tied with string, and the string is the best thing about it.
There are {num} cows, and they have been told about you.
The farm lies in a hollow, as if it were hiding from the tax.
A child on the wall is keeping count of travellers. You are number {num}.`),
    stones: L(`
They stand in a ring, and none of them casts its shadow quite where it should.
You count {num}, and on the way back you count one more.
The stones are warm on the side away from the sun.
People have carved their names low down. Nobody has carved anything above the knee.
Whatever they were built to keep in or out, the grass is not taking sides.
Two of them are taller, and the others seem to be listening.
A child has tied a scarf round the smallest one.
They hum at noon, so low that you take it for your own blood.
There is a gap where one stone has walked off. A groove in the ground shows the way.
The birds fly over in a straight line, and break it here.`),
    crossroads: L(`
Four roads meet here, and none of them wants to be the first to leave.
The signpost has been turned. The holes in the ground show how often.
Someone buried something in the middle, and someone else has looked for it.
A flat stone makes a seat, warm from the last person who could not decide.
{Q} is that way, says one arm. {Q} is that way, says the other.
Three of the roads are used. The fourth has flowers on it.
A dead tree serves as signpost, notice wall and meeting place for crows.
The ground is flat from centuries of people turning round.
Somebody has built a small roof here, for those who wait, and carved a clock on it.
The milestone says {num}. It does not say of what.`),
    spring: L(`
Clear water comes out of plain rock, and asks for nothing.
Every track for a day around bends toward this spring.
Cups hang on a branch, one for each family that still speaks to the others.
The water is so cold that your teeth have opinions.
Beasts and people drink here by turns, and there is a bitten post about it.
Somebody has built a small roof over the water, and carved a wet nose on it.
The moss is greener here than any green has a right to be.
There are stones to kneel on, and they are worn in pairs.
The spring bubbles up in threes, and rests, like something counting.
Ribbons, coins and one single glove lie on the bottom.`),
    mill: L(`
It turns, it groans, and everything around it is slightly white.
The wheel goes round with nobody near it.
Sacks stand in rows by the door, each with a mark, and one with two.
The {mill} is the loudest neighbour for a day in every direction.
Cats sit on every ledge, fat and professional.
The {mill} has been mended with parts of a {boat}, a door and a bed.
Everything here shakes a little, including the dog.
The path is white to it and white from it, and there are no footprints in the middle.
It works at night as well, by the sound of it, though nobody asked it to.
Swallows live under the eaves, and flour has made them old before their time.`),
    toll: L(`
A pole lies across the road, and somebody has painted it with real love.
The list of tolls is longer than the road.
There is a price for walking, a price for riding, and a price for asking.
The queue is short, because people have learnt to go round at night.
A chair, a box, a pole: it takes no more than that to own a road.
Two people sit at the pole, and one of them is asleep in {uniform}.
There is a flower box under the {window}, and a {bow} in the flower box.
A sign says STOP in {num} languages, and one of them is a drawing.
The pole is up, the door is open, and nobody is there. It feels like a test.
The road is very good for exactly as far as you can see from the {window}.`),
    gallows: L(`
The hill is bare, so that everyone could see.
The rope is new. The wood is not.
Grass grows under it, longer than anywhere else.
There is a bench for the families, and it is the best-made thing here.
Somebody has hung a small coat there, for no crime you can think of.
There are three posts, and only one of them is weathered.
Nothing grows in a ring around it, and children know exactly how wide the ring is.
Somebody has nailed a horseshoe to it, for luck, and one wonders whose.
A stool stands under it, and it has been wiped.
The path up is broad and worn. The path down is hardly there.`),
    graveyard: L(`
The dead here lie in better order than the living in {Q}.
Half the stones face the road, as if expecting someone.
One grave is open, and the earth beside it is neat.
Fresh flowers lie on {num} graves, all from the same garden.
The gate is locked, on the outside, with a lot of chain.
The gravestones stand very close together, as if it had got cold.
One corner has no names, only numbers, and it is the best kept.
There is a {house} in the middle of the graves, with washing on the line.
Every stone has a small stone on top of it, but one.
A path has been trodden from the gate to a single grave, and round it, and round it.`),
    saltworks: L(`
White heaps stand in the sun, and it hurts to look at them.
Salt has eaten the fences, the buckets and the good mood.
Shallow pools lie in squares, each a different pink.
Nothing rots here, which is useful and slightly alarming.
Workers cross the white with cloths over their eyes, singing to keep in line.
The whole place crackles when the sun comes out.
A row of rakes stands in the white, each as tall as two people.
Everything here is the colour of the sky, and it is hard to know where to step.
There is a fence, a gate and a {guard}. Beyond them lie a thousand years of soup.
The boards of the hut have gone grey, and so has whoever sits in front of it.`),
    orchard: L(`
The rows are straight and the fruit is not.
Ladders stand in the trees, and nobody stands on the ladders.
The fruit on the outer trees is picked. The fruit in the middle has been left.
Bees own the place and tolerate visitors.
Every tree wears a tag with a name. One tag has been turned round.
The trees have been cut so often that they have begun to look like people.
A swing hangs from one tree, far too high for a child.
There is a basket under every tree, full, and nobody to carry them.
It is in flower, all of it, and it should not be, at this time.
The last row is planted closer than the others, like a fence that gives fruit.`),
    water: L(`
Water in every direction, and all of it moving somewhere else.
There is no mark here except the one your {boat} makes.
The swell comes from the left, long and slow, like a thing asleep.
Something floats by, looks at you, and turns out to be a plank.
Birds sit on the water, which means that nothing under it is hungry.
Far off there is a sail, or a tooth.
The water is so clear that you see your shadow on the bottom, waving.
Three currents meet here and cannot agree.
A ring of foam turns slowly, with nothing in the middle.
There used to be an island here, says the {map}. The {map} is very sure.`),
    islet: L(`
A rock, a bush and a goat that nobody admits to bringing.
You could walk around the islet before your {shoes} dry.
Somebody has lived here: there is a wall, a pot and a row of scratched days.
The birds were here first and mention it constantly.
From one side it looks like a face, and from the other like the same face, closer.
There is one tree on it, and somebody has built a floor in the tree.
It has a jetty, a path and a gate, and that uses up the whole of the islet.
Seals lie on one side and gulls stand on the other. They have an understanding.
At high water it is three islets, and none of them is the one you landed on.
A cross stands on the highest point, made of oars.`),
    shoal: L(`
The water turns pale here, and the {boat} begins to whisper along the bottom.
At low tide it is land, and at high tide it is a grudge.
Masts stick out of the water like a badly kept fence.
Sand, water, sand, water, and one line of footprints going out.
The birds stand on nothing at all, a long way from the shore.
The waves break here for no reason that you can see from above.
A line of poles marks the safe way, and somebody has taken every third one.
The sand moves under the water like something turning over in bed.
There is a cow standing far out, up to her knees, chewing.
You can see the bottom, and on the bottom you can see a street.`),
    plain: L(`
Grass to the edge of the sky, and one tree that nobody has explained.
There is nothing here to hide behind, for anyone.
The wind combs the grass one way, and something else combs it back.
You will see trouble coming here for half a day before it arrives.
Flat land, a wide sky, and the feeling of being the tallest thing.
A road once crossed the flats. The grass remembers it, in a lighter green.
There is a stone in the middle of all this, and someone has sat on it lately.
Something large slept here. The grass has not got up yet.
You walk for an hour, and the hill in front of you walks as well.
The only shade for miles belongs to a cloud.`),
    wood: L(`
The path goes in confidently and loses heart after a while.
Somebody cuts wood here, takes too much, and hides it badly.
Mushrooms stand along a fallen trunk like an audience.
Every tree has a twin, and you have passed both before.
The wood is full of small noises, and then it is not.
Birches first, then oaks, then something that nobody has planted.
There is a clearing with one chair in it, facing the trees.
The wind goes over the wood, and never into it.
Old cart tracks run between the trunks, and the trunks are older than the tracks.
A stream follows the path, or the other way round. They have been together for years.`),
    hills: L(`
From each hill you can see the next one, which looks easier and is not.
Sheep paths run along the slopes, older than any map.
The hills are round and green and give nothing away.
A wall runs over three hills and stops, as if it had been called to dinner.
It is always the hill behind you that has the view.
Every hill has a name, and the names are all rude.
The path climbs, looks around, and goes down again without comment.
Somebody has cut a white figure into the slope. It is running.
There are caves in the southern side, and washing in front of one of them.
The hills stand close together here, like people keeping a secret.`),
    dunes: L(`
The dunes have moved since the map was drawn. They moved since breakfast.
Sand, and more sand, and the top of a door.
Your tracks fill in behind you, quickly, like someone tidying up.
Glass lies here in long ropes where lightning went into the ground.
The wind draws lines on the sand and rubs them out before you can read them.
The sand is ribbed like the roof of a dog's mouth.
A line of poles crosses the dunes, and someone has hung a shirt on one.
It is hot above, cold below, and quiet on both floors.
Half a {boat} looks out of the sand. There has been no water here in living memory.
One dune is darker than the others, and flat on top.`),
    crag: L(`
Rock above, rock below, and a path that was a goat's idea.
The stone here splits in straight lines, like a stack of plates.
Something has built a nest up there out of whole branches.
Every sound you make comes back, a little lower.
The wind has polished one side of everything.
One wrong step here, and you will be in the next valley before your hat.
The cliff has faces in it, and they have got older.
A ladder of roots goes up the rock. It has been used.
Clouds sit on the crag like hens.
Whatever falls here takes a long time over it.`)
  };

  // ---- the ground, in one sentence (the second one of a wild place). Ten each.
  D.GROUND = {
    plain: L(`
The grass comes to your belt, and it moves in more than one direction.
Old furrows show under the turf. Someone gave up here.
Larks go up like thrown stones and stay there.
The path is a cart's width of dust between two walls of thistle.
Cloud shadows cross the land faster than you do.
A dry ditch runs beside the path, deep enough to sleep in.
Hares sit up, consider you, and go back to eating.
The earth is black and soft here, and it keeps every footprint.
Somebody has burnt a strip of grass, straight as a border.
One fence post is left of a fence, and a crow has it.`),
    forest: L(`
Roots cross the path like sleeping dogs.
The trees close behind you without any fuss.
Moss covers everything up to the height of a child.
Old axe marks show on the trunks, all at the same height.
A woodpecker works somewhere, stops, and starts again further off.
Ferns grow in the track. Nobody has come this way since the rain.
The branches drip, though it has not rained since yesterday.
It smells of mushrooms and of something that ate mushrooms.
A trunk lies across the path with a step cut in it.
There are eyes in the bark. They are only knots, most of them.`),
    hills: L(`
The slope is short grass and loose stone, half and half.
Stone walls run up the hill to nowhere in particular.
A cairn marks the top, and every traveller has corrected it.
The wind waits for you at the ridge.
Sheep look down at you like jurors.
The path takes the long way round a patch of darker grass.
Old terraces step down the slope, empty and well made.
You can see smoke from here, two valleys off.
Gorse has eaten the lower path.
Stones have been piled at every turn, by someone patient.`),
    mountain: L(`
The path is as wide as a tray, and it tilts.
Snow lies in the shade and has no plans to leave.
Your breath comes short, and the stones do not care.
A stream falls off the edge and never seems to land.
Iron rings are set in the rock, for hands that were colder than yours.
The rock is red here, and it comes off on your palms.
An eagle passes below you. That takes some getting used to.
The path has been mended with bigger stones than one person can lift.
Ice hums in the cracks when the sun reaches it.
Far down there is a green valley, with nothing wrong in it at all.`),
    marsh: L(`
Every step makes a sound like a kiss from an aunt.
The reeds are taller than you, and they talk.
Green water, white mist, and midges with good memories.
A plank path goes on for a while and then becomes a suggestion.
Frogs stop when you come, all at once, and that is worse.
Dead trees stand in the water up to their knees.
The mist moves in one piece, like a flock.
A stick goes in and finds no bottom. Then something lets go of it.
Small lights drift over the pools, at the height of a hand.
The mud is warm here, which nobody has explained.`),
    desert: L(`
The heat stands on the ground like a second ground.
Bones of something large lie half in the sand, very clean.
You can see a wall far off. It may be a wall, or the heat.
Nothing moves but the light.
The sand is red up to a line, then white, as if two people had argued.
Small round stones have rolled here, and left long tracks behind them.
At night the sand gives the warmth back, grudgingly.
A thorn bush holds a scrap of blue cloth out to the wind.
The crust breaks under your feet with the sound of old bread.
Lizards do push-ups on every stone and think little of you.`),
    coast: L(`
The tide has left weed, rope and one glove.
Gulls argue over something you would rather not look at.
Salt dries on your lips and your {shoes} squeak.
The cliff has lost a piece lately, and the path went with it.
Crabs carry small shells across the sand like people moving house.
Waves come in sevens here. The locals say eights.
Driftwood lies in a line, white as ribs.
A row of posts walks out into the water and does not come back.
The foam is yellow and shivers in the wind.
Somewhere below, the sea is hitting the same rock as yesterday.`),
    sea: L(`
The water is green, then blue, then a colour you do not trust.
The wind comes round behind you and pushes.
There is land on the horizon, or a cloud with ambitions.
A rope drifts by, knotted, with something still tied at the lower end.
The swell lifts you, shows you the world, and takes it back.
Fish jump on the left, all of them away from something.
Salt gets into the bread, the bedding and the talk.
It is so calm that you can hear the {boat} think.
Weed floats in a long line here, like a border.
Something big breathes out nearby, and then nothing.`)
  };

  // ---- what makes a town that town and not the other one. Forty rows each.
  D.TRADE = C(`
rope|{N} makes rope, and everyone here has views about knots.
salt|{N} lives on salt, and so does everything in it, down to the cheese.
honey|{N} sells honey. The bees are counted every evening, and so are the children.
leather|{N} tans hides. Rich people live upwind, and there are three of them.
masks|{N} carves masks and sells one side of the story.
eels|{N} catches eels, smokes eels, and talks about eels.
dye|{N} makes a blue dye. Nobody in {N} has clean hands, and they are proud of it.
bone|{N} carves bone. It is best not to ask from what until you have paid.
seed|{N} sells seed, and gives a poem with every sack.
hats|{N} makes hats. A bare head is taken as a question.
cheese|{N} makes a cheese that is stored outside the walls, by law.
charcoal|{N} burns charcoal, and coughs in chorus at dawn.
boots|{N} makes boots, left ones on the north side and right ones on the south.
glue|{N} boils glue. Old horses do not like to come here.
wool|{N} lives on wool, and every quarrel here begins with a missing sheep.
coffins|{N} builds {coffin}s, sanded inside as well as out.
pepper|{N} grows a red pepper that visitors try once.
stone|{N} cuts stone, and half the graves in the land began here.
nets|{N} knots nets. Even the curtains here would hold a fish.
drums|{N} makes drums and tests them early.
tar|{N} boils tar, and everything here closes with a sticky sound.
fish|{N} dries fish on every roof, and cats come from other towns.
ink|{N} makes ink from river beetles, and signs everything twice.
wine|{N} makes a thin sour wine and blames the hill.
clay|{N} turns pots. The broken ones pave the way in.
silk|{N} breeds worms and does not say so until you have admired the cloth.
teeth|{N} trades in teeth: for charms, for combs, for mouths.
birds|{N} trains birds to carry messages, and reads all of them.
locks|{N} makes the best {lock}s in the land and has the worst thefts.
apples|{N} presses apples, and nobody here is fully awake in autumn.
feathers|{N} plucks geese. It snows here all year, warm and grey.
songs|{N} sells songs. Bring your own names and they will put them in.
ashes|{N} makes soap from ash, and washes strangers for free.
snails|{N} farms snails, and is the only place where that sounds like hurry.
oil|{N} presses oil from a black seed, and nothing in {N} squeaks.
moss|{N} gathers a healing moss, and everybody here has once cut a finger on purpose.
ice|{N} cuts ice in winter and sells it in summer to people who swear it is glass.
baskets|{N} weaves baskets, one of them large enough for the {lord}.
horn|{N} works horn into spoons, combs and one enormous thing nobody asks about.
paint|{N} grinds colours, and the dogs here are three shades of green.
`);
  D.PROBLEM = C(`
well|The well tastes of metal since the new moon, and nobody wants to say it first.
wall|A piece of the {wall} fell last week, outward, though nobody was pushing.
missing|{num} people have walked out of {N} at night this season, dressed for a feast.
tax|The {tax} went up twice this year, and the second time nobody came to explain.
rats|The rats have gone. All of them, in one night, in good order.
feud|{A} and {B} have not spoken for nine years, and the whole town carries messages.
bridge|The road to {Q} is watched, and only honest people seem to get robbed on it.
judge|There has been no judge since spring, and arguments are piling up in the {street}.
crop|The last harvest came up beautiful and tasted of nothing at all.
wedding|A great wedding was paid for, cooked for and danced for. The couple never came.
theft|Someone steals {shoes} one at a time, never a pair.
sick|A cough goes from {house} to {house} in the order they stand in the {street}.
wolf|Something takes a goat every ninth night, and leaves the collar, buckled.
work|There is too much work and too few hands, since {F} pays better.
stranger|A stranger has bought the {house} by the gate and never opens the shutters.
music|At midnight someone plays the same tune, wrong in the same place.
debt|Half of {N} owes the other half, and nobody remembers which half.
fire|There were {num} fires this month, all of them small, all of them on a corner.
graves|The graveyard is one grave fuller than it should be.
children|The children all draw the same house, and it is not in {N}.
water|The river has dropped by a hand, and {Q} upstream says it is the weather.
rival|{Q} has started to sell the same goods for less, with the maker's mark of {N} on them.
election|Two people both say they are in charge. They are both quite convincing.
ghost|A dead man was seen paying his bill, in good {coin}.
dog|The dogs of {N} sit in a row every evening and look at the same hill.
bread|Bread costs double since the {mill} was sold, and the new owner has no face yet.
soldiers|{num} {soldiers} of {F} are staying in town for one night. That was in spring.
oath|The oldest promise of {N} falls due this year, and nobody has kept the wording.
silence|Nobody here will talk about the night of the green light. They mention it often.
flood|The {cellar}s are wet from below, and the water is warm.
beasts|The beasts come closer each week, as if someone were calling them politely.
lamp|The {lantern} at the gate goes out at the same moment every night.
heir|The richest house in {N} has no heir and nineteen cousins.
letter|A {letter} came for somebody who has been dead for thirty years. It wants an answer.
poison|Somebody has been putting flowers in the soup of {F}'s people. So far it is only flowers.
road|The road moved. Not much, but the last {house} is on the other side of it now.
queue|There is a queue in front of an empty {shop}. People join it to be safe.
smell|Something under the {tavern} smells sweet, and it is not the {ale}.
name|Somebody has scratched one name off every wall, stone and list in {N}.
sleep|Nobody here has slept well since {A} came back.
bees|The bees of {N} have moved into the {hall}, and they will not be spoken to.
`);
  D.CUSTOM = C(`
hat|Here a guest speaks first, sitting down. Standing guests are taken for tax collectors.
salt|You pay a pinch of salt at the door. The door keeps it.
left|People pass each other on the left here, and remember those who did not.
names|Nobody uses your name before the third meeting. Until then you are "the visitor".
silence|From sundown until the first star nobody says a word.
bread|The end of the loaf belongs to the oldest at the table, and there are fights about age.
shoes|You leave your {shoes} at the door and go home in somebody else's.
debts|Small debts are paid in chores, and nobody lets you do the easy ones.
dead|The dead keep their chair at the table for a year, and are served last.
door|No door is locked here, and a locked one brings the whole {street} to help.
dance|A bargain is sealed by dancing a few steps. Dull bargains have dull dances.
stone|Every visitor adds a stone to the heap. It is now the highest point in {N}.
bird|If a bird flies into the {house}, the owner must sell something that day.
lies|One day a month everybody may lie, and that day has the most honest talk.
red|Red is worn only by people who are owed an apology.
eggs|A quarrel is settled by throwing eggs over the roof. The {shop} sells them old for that.
candle|A {candle} in the {window} means "come in". Two mean "he is home".
goat|The head goat walks through {N} first every morning, and the mayor second.
knock|You knock three times. Two is a collector, four is a funeral.
birth|Every newborn is shown to the river and told the price of land.
silver|Money is never handed over. It is put down, looked at, and then taken.
marry|Couples marry for a year and a day, and then there is a queue.
tale|Whoever sleeps here owes a story in the morning, and it must have an animal in it.
broom|A broom across the door means the people inside are not speaking.
finger|They count on the left hand only. The right hand is for swearing.
soup|There is one pot in the middle of {N} that has not been empty for forty years.
bow|People bow to the old oak, and look away if you ask since when.
fool|One person is chosen as the town fool each spring. It is the best paid post.
beard|Beards are grown for grief and cut for joy, and the barber knows everything first.
gift|A gift must be refused twice. Take it at the first offer and you have bought it.
cat|Cats may enter any {house}. People follow them in when they are curious.
rain|When it rains, all work stops and everybody goes out to look at it.
sit|The chair by the fire is for whoever had the worst day. They argue it properly.
wall|On market days the insults are written on the {wall}, signed, and answered.
moon|Nobody signs anything under a full moon. The moon is held to be a bad witness.
coat|A guest gets a coat to wear, so that the others know who is feeding them.
sing|People answer bad news by humming. It is unsettling, and it works.
grave|You greet the graveyard when you pass, and you leave a pause for the answer.
measure|Everything is measured against the {lord}'s forearm, and the {lord} is short.
key|The {key} of the town is given to a child each week. The child takes it seriously.
stairs|On a stair the one who goes up waits. People have grown old on landings.
spoon|You bring your own spoon to a feast, and swap it with whoever you like best.
window|News is never told at the door. It is told through the {window}, and the {window} is then shut.
`);
  D.SIGHT = C(`
fish|A stone fish as long as a {boat} lies in the middle of {N}. Nobody remembers why it smiles.
tree|A tree grows through the roof of the {tavern}, and drinkers toast it by name.
clock|Forty {lanterns} hang over the {street}, and one of them is always lit by day.
statue|The {statue} in the middle has no head. A new one is put on every year.
stair|A stair climbs the {wall}, ends in the air, and is swept daily.
well|The well has a lid, the lid has a {lock}, and the {lock} has a guard.
ship|A whole {ship} stands on a hill in {N}, a long way from any water.
door|There is a blue door in the {wall} with no house behind it.
bridge|A small bridge crosses nothing at all, and the old people use it.
faces|Faces are painted under every roof, looking down, and no two look away.
tower|{N} has the lower half of a very tall {tower}.
bones|The arch over the way in is a pair of jaws, and it is not carved.
washing|All the washing in {N} is hung in order of colour, without a word about it.
garden|There is a garden behind a fence, with a sign that says it is dangerous in {num} languages.
stones|The stones of the {street} carry names, face up, polished by feet.
wheel|A huge wheel turns slowly behind the {houses}, and drives nothing you can find.
horse|A {mount} stands before the {tavern}, saddled. It has been waiting for years, in turns.
pit|{N} has a round hole in the middle, with a rail. People drop their rubbish in it, politely.
moss|One {house} is covered in moss up to the roof, and the moss is trimmed.
rope|Ropes run from roof to roof, with things travelling along them.
table|One stone table fills the square, long enough for everyone, and laid for one.
shadow|At noon a shadow lies on {N}, and there is nothing in the sky that makes it.
crow|A white crow sits on the tallest {house}. It is fed first.
fence|One {house} has {num} fences, and the last one still has wet paint.
mask|People have hung masks on the trees along the way in, and the masks have hats.
pillar|A black pillar stands by the way in. Snow never stays on it.
boat|Upside-down {boat}s serve as roofs on the poorer side, and stay the driest.
paint|One wall shows the whole town painted small, with every person in it. One is painted over.
steam|Steam comes out of the ground behind the {tavern}, and people cook eggs on it.
cage|An open cage hangs over the gate, big enough for one, with fresh straw in it.
hands|Hundreds of hands are pressed in the clay of one long wall. Some have six fingers.
owl|Owls sit on the {hall} in daylight, in a row, like clerks.
kites|There is always a kite over {N}, and nobody on the other end of the string.
cannon|The {gong} of {N} stands in a pit of sand, because of last time.
arch|Two halves of an arch stand on both sides of the {street}, and do not quite meet.
scales|The town scales are as tall as a {house}. A cat sleeps on one side, balanced by a brick.
chain|A chain as thick as your leg comes out of the ground, crosses {N} and goes in again.
star|A black stone as big as a cow lies where it fell, with benches round it.
puppets|Puppets of all the past {lords} hang in the {tavern}, and one still has its strings.
mirror|A sheet of polished metal hangs at the crossing. People check behind themselves in it.
hats|Forty hats hang on a line across the {street}. They are the hats of everyone who left in anger.
hole|One {house} has a round hole through it, front to back, and the family waves from both sides.
bed|[AC]A brass {bed} stands on a pillar in the middle of {N}, made up, with a pillow.
bed|[F]A fur lies on top of a tall pole in the middle of {N}, neatly folded.
hand|A stone hand comes out of the ground near the gate, palm up, and children sit in it.
roofs|Every roof in {N} has a small second roof on top, for the birds.
eye|An eye is painted on the back gate, and it has been given eyelashes.
pots|A tower of pots stands by the way in, one for each year without a flood.
`);
  D.SMELL = L(`
It smells of tar, onions and somebody's birthday.
The air tastes of smoke and wet dog, and there is no dog.
{N} smells of bread in the morning and of regret by the evening.
It smells of fish, and of people who have stopped noticing fish.
There is a smell of cut grass here, and nobody has cut any.
Everything smells of soap, a little too much of it.
It smells of hot stone and cold soup.
The wind brings goat, then smoke, then goat again.
It smells of rain that fell on somebody else.
A sweet smell hangs over the lower end, and people breathe through their mouths there.
{N} smells of wood shavings and vinegar.
It smells of old {rope} and new paint.
There is cinnamon in the air, and nobody can say who can afford it.
It smells of horses, or of whatever people here have instead.
The place smells of wax and wet wool.
It smells of burnt sugar near the gate and of the tannery after it.
You smell onions frying, and your purse gets nervous.
It smells of dust, ink and apples.
The air is thick with {ale}, and it is not yet noon.
It smells of mint, trodden into the ground by everyone.
There is a smell of singed hair, and a man with a hat who will not discuss it.
It smells of the sea, though the sea is nowhere near.
It smells of pine and of something hiding behind the pine.
Old smoke has settled in every coat, bed and loaf in {N}.
It smells of mushrooms, ducks and thunder.
There is a clean smell here, like a room that was emptied in a hurry.
It smells of garlic, by order of somebody's grandmother.
The {street} smells of lamp oil and secrets kept badly.
It smells of leather and hot dust, with a note of plums.
It smells of roast chestnuts and, further down, of the reason for the river.
{N} smells green, like a cut stem.
It smells of ash after rain.
There is pepper in the air. Everyone here talks between sneezes.
It smells of sour milk and flowers, and the flowers are losing.
The air smells of hot metal and of someone working late.
It smells of hay, and hay makes everybody forgive a little.
The smell is beeswax above, cabbage below.
It smells of mud with a good upbringing.
A cold smell comes up between the stones, like a cave clearing its throat.
It smells of tea, very strong, and of the people it is keeping awake.
It smells of cut lemons and floor wax, and nobody here can afford either.
Something is always boiling here, and it is never supper.
The air is all candle and cough.
{N} smells like the inside of an old {barrel}.
It smells of dog roses, until the wind turns, and then of dog.
There is a smell of warm iron here, and of warm words behind it.
It smells of new bread and old quarrels.
The place smells of rain on dust, though the dust is dry.
It smells of nothing at all, and that takes a moment to notice.
`);

  // ---- features: name | act | what you see | what it is good for.  A row may begin with [F], [A], [C] or two letters: only in those eras.
  D.FEAT = {
    town: C(`
{tavern}|talk|The {tavern} has {num} tables and one good one. {A} has the good one.|Buy a round and three people start talking at once.
well|drink|The well is deep, and the {rope} is newer than the {bucket}.|Drink, fill up, or listen: voices carry up from it.
notice wall|read|Papers cover the wall, one over another, like leaves.|[AC]Read what people want badly enough to write it down.
great tree|climb|The tree is hollow on one side, and somebody has swept inside.|Hide in the hollow, or climb and look over the roofs.
{hall}|talk|The {hall} of {N} has a high door and a low chair in front of it.|Ask for work, for justice, or for the one who decides.
smithy|trade|Sparks, heat, and an apron with a history of small fires.|Have something mended, sharpened, or melted before anyone asks.
bath|rest|Steam, stone benches, and gossip with its shoes off.|Wash. People tell the truth more easily without a coat.
baker's oven|eat|The oven is taller than the baker, and in a better mood.|Eat. A warm loaf opens more doors than a {key}.
old {statue}|read|The {statue} points at a hill. The hill has nothing on it.|Read the base: the last line was cut later, by someone else.
back gate|cross|A low gate at the back, with grease on the hinges.|Leave {N} without being counted.
rooftops|climb|The roofs of {N} touch each other like people at a fair.|Cross the town above everyone's head.
{healer}'s door|rest|Herbs hang over the door, and somebody inside says "next".|Get patched up. Payment is in {coin} or in stories.
pigeon loft|send|Grey birds, white floor, and a list of towns on the ladder.|Send a few words to {Q}. Someone here reads them first.
burial yard|read|The yard is behind the bath, which has saved some time.|Read the names. One grave has two dates of death.
bridge of planks|cross|It joins two upper floors whose owners do not greet each other.|Stand there and hear both sides of the {street}.
{shop} of old things|trade|[AC]Everything in it has belonged to someone who would like it back.|Buy, sell, or recognise something.
dog yard|talk|A dozen dogs, one bowl, and a very fair system.|Make a friend with a good nose.
stage|perform|Planks on {barrels}, and a curtain with a burn in it.|Sing, lie or fight in public. {N} pays in fruit, sometimes thrown.
store house|open|The door has {num} {lock}s, and the wall beside it has none.|Look at what {N} is keeping, and from whom.
schoolroom|read|[AC]Small benches, big map, one window at grown-up height.|Look at the map. The children have added things.
stables|trade|Warm, loud, and full of opinions about you.|Hire a {mount}, or sleep where nobody asks for a name.
{guards}' house|talk|Two {guards} play a game with stones and one of them is winning too much.|Report a crime, or learn which ones they prefer not to hear about.
public oven|burn|Anyone may cook here, and no one may ask what.|Burn something you would rather not carry.
cistern|swim|Cold steps go down to black water under the {street}.|Follow the water: it comes out beyond the {wall}.
moneylender|trade|[AC]A small table, a small scale, a very large dog.|Borrow {coin}. The dog is how you give it back.
barber|talk|The barber knows everyone's neck.|Change your face a little, and hear the week.
weighing stone|play|A round stone with a handle, polished by proud people.|Lift it, and {N} will remember your name.
beggars' step|talk|{A} sits on the third step, which is the best one.|Pay for what the step has seen today.
tannery drain|hide|A round hole in the {wall} with a very good reason to stay out of it.|Go in or out of {N} unseen and well smelled.
lost and found|open|[AC]A box of gloves, a crutch, and a {letter} nobody dares to open.|Claim something. Nobody checks very hard.
clothes line|take|[AC]A {uniform} hangs there, wet, about your size.|Dress as somebody who is allowed in.
speaking stone|perform|Whoever stands on the stone may talk until sundown.|Tell {N} something. It will be in {Q} before you are.
fountain|wash|Three stone fish spit into a basin, and one of them has given up.|Wash off blood, dye or bad luck.
guest {house}|rest|{num} beds, one blanket each, and a rule list as long as a bed.|Sleep safely, if you can live with the rules.
{lord}'s balcony|watch|A balcony with a chair, and curtains that move without wind.|Watch who comes to be seen there, and when.
dye pools|wash|Blue, yellow, and one pool everybody walks around.|Colour a cloak, a hide or a thief.
cellar hatch|enter|The hatch is behind the {barrels}, and the {barrels} are empty.|Go down. The {cellar}s of {N} know each other.
archive|read|[AC]Shelves to the ceiling, and a {clerk} who has not looked up since noon.|Look up a debt, a birth or a border.
toy maker|trade|[AC]Little wooden people stand in the {window}. One is you, nearly.|Buy a small thing that children and guards like.
gambling corner|play|Three cups, one pea, and a man with a very honest hat.|Win or lose {coin}, and learn who cheats for whom.
wash house|talk|Women, men and steam, and every stain has a story.|Learn who came home late, and with what on the sleeve.
old gatehouse|climb|[AC]Nobody lives in it, and somebody keeps the stairs dry.|Watch both roads at once.
bird seller|trade|Forty cages, and one of them is open, and that bird stays.|Buy a bird that has heard things.
hat rack of the {hall}|read|Every hat has a hook, and the hooks have names.|See who is inside before you go in.
crooked {house}|enter|It bends over the {street}, and the owner says that it is the {street} that bends.|Climb in at the upper floor from next door.
mud corner|dig|Everything that is lost in {N} ends up here after rain.|Dig for spoons, teeth and the odd {key}.
rope walk|climb|A hundred steps of twisted {rope}, under one long roof.|Get a {rope} that holds, or a view into the yards.
broken fountain|read|No water, but the names of the ones who paid are easy to read.|Find a family that used to be rich.
{A}'s kitchen|eat|The door is open, and the pot is never for fewer than nine.|Eat, peel, and be told everything twice.
swing between two trees|play|It moves, though the children have gone home.|Sit down. You can see into the {lord}'s garden from up there.
{lock} smith's wall|open|Three hundred {lock}s hang on it, and one has no {key} at all.|Buy the one nobody could open.
clay pit|dig|A yellow hole, with steps cut in it and a very old shoe.|Leave a thing here, and it will be there in a hundred years.
house with the red door|talk|Everybody knows what it is, and everybody tells you something else.|Knock. It is a chess club.
street of stairs|climb|{num} families live on it, one above the other, by rank.|Go to the top. The rich throw things away unmended.
old man's garden|take|Pears hang over the fence, just high enough to be an insult.|Take one. He has been waiting for company.
{candle} maker|trade|She makes {candle}s for births, for deaths and for reading in bed.|Buy a light that burns exactly one hour.
wall with ears|talk|Clay ears are pressed into it. People whisper their troubles there.|Whisper, or stand behind the wall.
dancing floor|perform|Boards, polished by a hundred years of trying.|Dance with somebody. It is the shortest way to a name.
goose yard|cross|Thirty geese, and not one of them can be bribed.|Cross it at night only if you want the whole town awake.
well-keeper's hut|open|Buckets, a chair, and a drawer with other people's rings.|Ask what else was pulled up this year.
small museum|read|[AC]One room. The sign says that the stuffed bear is a loan.|Look at the third case: the label is newer than the thing.
{mount} trough|drink|Deep, mossy, and with a coin on the bottom that everyone knows about.|Drink beside a rider, and learn how the road is.
backstage|hide|[AC]Beards on hooks, crowns on nails, and a dead king eating soup.|Borrow a face for the evening.
debt stone|read|Names in chalk, sums in chalk, and one that has been cut in with a chisel.|Wipe one off, and make a friend for life.
sick room|talk|Eight beds, seven people, and one who only comes for the quiet.|Bring water. The sick hear everything and are never asked.
narrow gap|hide|Two houses have never agreed on this strip, so nobody may touch it.|Wait there. Nobody is allowed to look for you.
clock without hands|climb|[AC]It strikes the hour, and people take its word for it.|Go up. Someone keeps bedding behind the wheels.
wood yard|hide|Planks in stacks as high as a {house}, with gaps like small streets.|Lose somebody who is following you.
snail race|play|Six snails, a wet board, and grown people shouting.|Bet {coin}. The race takes until evening, and people talk.
wishing pit|take|People throw things in and look away.|Climb down. Wishes are mostly spoons.
quiet {tavern}|rest|Nobody speaks in this one. They come here for that.|Think, or watch who meets whom without a word.
rat catcher's cart|trade|Forty tails hang on it, and one of them is much too long.|Ask where the long one came from.
sewing room|talk|Nine people sew one very large thing and will not say what.|Hold the other end. You will be told by noon.
laughing stone|climb|Whoever sits on it is laughed at, and nobody knows why it works.|Sit down, once, and be forgiven for something.
{lord}'s old coach|enter|[AC]It has no wheels, and a family of five.|Knock on the coach door. They have seen every feast from outside.
wall of handles|open|[AC]A wall with thirty door handles, from thirty houses that burned.|Turn them all. One turns back.
mushroom {cellar}|eat|White heads in the dark, in rows, all facing the stairs.|Eat the small ones. Ask about the big one.
street barrier|cross|A chain hangs across, and both ends say that they are in the right.|Step over, and take a side by doing it.
singing teacher|perform|Every window here is shut, and a cat is leaving.|Take one lesson. It opens every feast in {N}.
place of the three pumps|drink|[AC]Three pumps, three tastes, and three families who defend them.|Drink from all three in public, and be a legend.
house of locks|break|[AC]The owner has forgotten what is in it, and pays whoever finds out.|Open it for {coin}. Or for what is inside.
old theatre|enter|[AC]The roof is gone, and the painted sky still hangs.|Look under the stage. That is where the other road starts.
chalk line|read|[AC]A line runs down the middle of the {street}, and people jump over it.|Follow it to where it starts.
stone nose|read|It fell from a {statue} nobody has. It is as big as a goat.|Ask three people whose nose it is.
apprentices' bench|talk|[AC]Seven boys and girls on it, all waiting to be shouted at.|Buy them something warm. They carry every message in {N}.
{candle} window|watch|One {window} is lit all day, on the top floor, behind bars.|Wave. Somebody waves back.
cheese vault|open|The door is as thick as the smell.|Nobody searches this place for long.
blind man's stall|trade|He sells knives, and knows each by its sound.|Buy one. He will tell you what the last one was used for.
grass roof|climb|A goat lives on it and pays in butter.|Go up by the goat's steps, and see into three yards.
hanging garden|hide|Beans, washing and ivy, all the way across the {street}.|Drop into it from above. It has held heavier people.
night market|trade|It opens when the {lanterns} go out, and nobody has a face.|Buy what is not for sale by day.
bee wall|take|Bees live in the {wall}, and the {guards} pretend that it is on purpose.|Take honey and a very good reason to run.
house of the twins|talk|Two doors, one table, and no agreement on who is the elder.|Ask both the same question, separately.
bone mill|trade|It grinds what the butchers leave, and it never stops at night.|Ask what the last sack was.
pawned saints|take|[AC]A shelf of small holy figures, each with a ticket on its foot.|Free one, and see who thanks you.
umbrella tree|rest|[AC]All the lost umbrellas of {N} hang in it, open.|Sit there in the rain, where nobody else will.
floating {house}|enter|It is tied up under the bridge and goes up and down with the river.|Go aboard. It belongs to nobody on land.
tooth door|read|People nail their milk teeth to it, with the date.|Look for the date that is too old.
furnace|burn|The mouth is as high as you are, and it is always hungry.|Make something disappear for good.
long table|eat|It stands in the open, and whoever sits down is served.|Sit down between two people who hate each other.
{guards}' pigeon|take|One fat bird, one gold ring, one very bored {guard}.|Borrow the bird, and the {guards} are late for something.
seat of apology|perform|A chair with no back, in the middle of everything.|Sit there and say sorry. It is taken seriously here.
ice {cellar}|hide|Straw, cold, and things under cloths that are not all fish.|Keep something from going bad. Or somebody.
knot shop|trade|A woman ties what you wish for, and tells you not to open it.|Buy a knot. Do not open it.
weather post|read|A stone hangs on a string. If it is wet, it is raining.|Everybody meets here to disagree with the stone.
backwards {shop}|trade|You bring a thing, and she tells you what you paid for it.|Learn what something is truly worth.
drying loft|climb|Herbs hang from the beams with their names, and one has no name.|Take a bundle. Leave the one with no name.
{num} steps down|enter|Steps go down from the {street} and end at a wall, freshly painted.|Knock on the wall.
glass blower|trade|[AC]He makes bottles and one eye a week.|Order an eye, and see who else has ordered one.
bone pile|read|[F]Every feast of {N} lies here, in layers, like years.|Dig down to the year nobody talks about.
painted rock|read|[F]Red hands, black beasts, and one white figure that is added to every spring.|Find out who holds the white paint.
smoke tent|rest|[F]Heat, dark, and somebody humming two notes.|Sit until you see something. It is usually true.
skin racks|hide|[F]Hides hang in rows, and the wind walks between them.|Stand behind one. Everything smells of everything here.
raft of the dead|enter|[F]It is tied up and ready, with a place for one more.|Lie down on it, and hear what people say when they think you are gone.
stone seat|perform|[F]Whoever sits in it may ask one question of everyone.|Sit. Choose the question first.
fish trap|take|[F]A fence of sticks in the water, and something in it that is not a fish.|Pull it out before the owner does.
first fire|burn|[F]It has never gone out, and one child is always awake for it.|Take a flame from it. That makes you kin, a little.
hollow log|talk|[F]Beat it, and the next {settlement} answers.|Send two words to {Q}, no more.
ring of skulls|read|[F]Beasts' skulls, all but one, and that one is smiling.|Ask who it was. Ask quietly.
dog's grave|rest|The best-kept grave in {N}, with a bench and shade.|Sit there. The owner comes at dusk, with biscuits.
{caravan} yard|talk|Beasts, bales, and people who were somewhere else yesterday.|Get news of {Q} that is only a day old.
loose cobbles|dig|The stones here lie on sand, not on earth.|Lift them at night. Someone did, and put them back.
lamp oil {shop}|burn|Everything in it is slippery, including the prices.|Buy oil, or be seen near it before a fire.
children's court|talk|They hold it every afternoon, on boxes, and it is feared.|Bring your case. The judge is nine and very fair.
fish ladder|climb|A row of wet steps for fish, up to the {mill}.|Climb it at night, with the fish.
tall gate|open|It was built for something taller than {N} has ever seen.|Ask what it was for. Watch who changes the subject.
shoe wall|take|Everyone who left {N} for good has hung up a pair.|Find a pair that fits. Find out why they left.
kiln|hide|Still warm, and big enough for two.|Sleep there. Leave before they load it.
retired cannon|climb|[AC]Children sit on it, and somebody keeps the powder dry.|It works. Nobody has told the mayor.
paper garden|read|[AC]Every page of a lost {book} hangs on a line, drying.|Read the page that somebody has turned round.`),
    village: C(`
pond|swim|Green water, eight ducks, and one post that marks something.|Pull the post, or feed the ducks. Both are watched.
long bench|talk|The bench holds five old people and all the news.|Sit at the end and wait. They cannot stand the silence.
goat shed|rest|Warm straw, warm goats, no questions.|Sleep. You will smell of it, and dogs will respect you.
shared barn|open|One door, {num} owners, and a line painted down the middle.|Look for tools, sacks and hiding children.
rope swing|play|It hangs over the river from a branch with a good memory.|Cross the water in one go, or get wet in style.
smoke house|eat|Hams hang in the dark like bats.|Get food that lasts a week on the road.
{A}'s fence|repair|Half the fence is new, and the other half is asking.|Lend a hand. A fence is a slow way into a conversation.
stone oven|eat|It is baking day, or it was. The ash is warm.|Trade work for bread.
field of stones|dig|They clear the field each year, and each year the stones are back.|Dig. One of the stones has a handle.
bee hives|take|Straw hives in a row, and a hum you feel in your teeth.|Take honey, if you are calm or very fast.
{herald}'s post|send|A post with a hook, and a bag on the hook.|Leave a {letter}. The bag goes to {Q} when somebody does.
hedge gap|hide|Every child in {N} fits through it, and one thin adult.|Leave quietly, or listen to the road.
old sow|talk|She lies in the middle of the path, and the path goes around.|Scratch her ear. People will like you by evening.
empty {house}|enter|The {house} is clean, the fire is laid, and nobody has lived there for years.|Go in. {N} pretends not to see.
drying racks|hide|Fish, herbs and socks, in rows as high as a {house}.|Stand among them until they have gone past.
council log|talk|They sit on it to decide things. It is a long log.|Sit at the left end. That is the end for objections.
blind goose|talk|She knows everyone by their step, and screams at strangers.|Walk by her twice, slowly. Then you are not one.
weaver's window|watch|The whole village goes into the cloth: who came, who went, who limped.|Ask to see last month's.`),
    harbour: C(`
long quay|talk|Ropes, crates, and men who sit on both.|Ask for passage. Half the answers are lies about the weather.
harbour chain|break|It can close the water in the time it takes to swear.|Raise it or drop it, and somebody's plan changes.
fish market|eat|Everything on the stone is dead, except the conversation.|Eat well and hear what came in at night.
customs shed|open|Piles of goods that somebody forgot to mention.|Find out what is worth hiding here.
crane|climb|A wooden arm with a wheel in it, and {num} people walking in the wheel.|Lift what no one can lift, or see what a ship carries.
sailors' wall|read|Names are cut in the wall. Some have a second mark.|Find a name, and learn if it came home.
half-sunk {ship}|enter|Only the back end floats, and somebody lives in it.|Hide, trade, or ask {A} who lives there.
net lofts|hide|Nets hang from the beams like brown fog.|Hide in them. Take a knife.
tide steps|swim|{num} steps are dry, and the rest belong to the sea.|Leave by water, at the right hour.`),
    market: C(`
cloth row|trade|Colours on lines, snapping in the wind like flags of soft countries.|Buy a cloak that was made for someone less interesting.
scale house|open|Every weight in {N} is checked here, by a woman with one eyebrow up.|Prove a cheat, or become one.
spice stall|eat|A hundred small sacks, and a merchant who sneezes in only one direction.|Buy a taste that a cook would kill for.
beast pens|trade|Bleating, mud, and a bull that has read your mind.|Buy a {mule}, or let all of them out.
knife thrower|play|A board, a tired wife, and {num} knives.|Take the wife's place for {coin}, or the husband's.
letter writer|read|A table, a stool, and other people's love.|Have a {letter} written, read or slightly changed.
auction block|trade|A flat stone, a loud man, and goods with short histories.|Buy something cheap, before the owner arrives.
soup stall|eat|One pot, one ladle, one secret she will take to the grave.|Eat, and hear who has not paid.
pawn bench|take|Rings, boots, a wooden leg. Everything has a tag and a date.|Buy back somebody's bad week.`),
    camp: C(`
cook {fire}|eat|A pot, a spoon, and a circle that opens a little for you.|Eat with them. After that it is harder to rob each other.
{wagon} row|open|{num} {wagons} stand wheel to wheel, and one is watched.|See what they carry, or what they say they carry.
picket line|take|Beasts doze in a line, with one eye on the thief in you.|Borrow a {mount}, with or without a word.
lookout rock|watch|A flat rock, warm, with a fan of nutshells round it.|See who comes, an hour before they do.
big tent|talk|Something is being decided in there, in low voices.|Listen through the cloth, or walk in as if you were expected.
rubbish pit|dig|It says more about the camp than the camp does.|Learn who they are, how many, and what they ate last.
washing line|take|Shirts, a flag, and a child's dress with a very long hem.|Learn how many they are, and what they wear on other days.
sick tent|talk|A cough comes from it, and a hand that waves you off.|Go in with water. They will not forget it.
half-packed {wagon}|read|They are leaving, or arriving, and will not say which.|See what they packed first.`),
    inn: C(`
guest list|read|The names of all who slept here, some in the same hand.|Find out who came through, and who was lying.
low table by the wall|talk|Three people stop talking when you sit down, and one of them smiles.|Sit there long enough and someone makes you an offer.
upstairs corridor|hide|{num} doors, one lamp, and a board that tells on everybody.|Learn who visits whom.
{kitchen}|eat|The cook has burns up to the elbow and no patience above it.|Eat at the source. Cooks hear every word that is carried.
back {cellar}|open|The {barrels} go back further than the {house} does.|See where the {ale} comes in, and what else.
stable loft|rest|Hay, warmth, and somebody else's boots in the corner.|Sleep for nothing. You will not be alone.
chair by the {fire}|rest|The chair is always empty, and everyone looks at you when you take it.|Sit. {A} will come to tell you whose it is.
row of boots|read|Eleven boots stand by the door, and there are five guests.|Find out who has gone out barefoot.
marked cards|play|[AC]A pack lies on the table, and the queen has been bitten.|Play. Everybody knows, so it is fair.
well in the yard|drink|The water is good, and the {bucket} comes up with a note in it.|Read the note, and put another one in.`),
    keep: C(`
gatehouse|cross|Two doors with a short dark room between them.|Talk your way in, or find out why the room is dark.
walls|climb|Rough stone, good holds, and one patch rubbed with fat.|Climb, but not there.
drill yard|fight|Straw men in a row, all of them stabbed in the back.|Show what you can do. People here only trust that.
{kitchen} yard|hide|Baskets go in, buckets come out, and nobody looks at either.|Go in as a basket.
{cell}s|open|Six doors, five of them open.|Speak to the one behind the sixth.
armoury|take|Racks along the wall, a list on the door, and the two disagree.|Take a {sword} nobody will miss until the count.
long table|eat|It is laid for thirty, and four people sit at one end.|Sit at the other end, and see who gets up.
kennels|talk|Nine dogs, eight names on the wall.|Give the ninth one a name, and it is yours.
muster list|read|Every second name has been crossed out, and written in again.|Learn who came back, and was not expected.`),
    tower: C(`
high door|climb|Too high to reach, with a hook above it for a {rope}.|Get in the way the owner does.
spiral stair|climb|The steps are worn on the wrong side.|Climb, and keep to the wall.
top room|watch|A chair, a view and a {window} on every side.|See three days of road, and who is on it.
walled-up door|break|The new stones are cut better than the old ones.|Open it. Somebody will hear.
lamp|burn|Oil for one night stands ready every evening.|Light it, or put it out. Both are messages.
drop hole|hide|A shaft from top to bottom, for things nobody wanted to carry.|Leave quickly, once.
wall of clocks|read|[AC]All of them are stopped, and no two at the same hour.|Wind one. Somebody upstairs will come down.
basket on a {rope}|send|It goes up empty and comes down with a list.|Fill it, or get in.
cold hearth|enter|There is no soot in it, and there are steps at the back.|Go up behind the fire.`),
    temple: C(`
offering bowl|pray|Teeth, {coin}, and a very small shoe.|Give something you would miss. Then look at what changes.
great door|open|It takes four people to open, or one who knows where to push.|Push at the height of a child.
wall of pictures|read|A power of the {kindgod} kind is shown {num} times, and smiles once.|Read the story in the right order.
crypt stair|enter|Cold steps, clean edges, and a smell of old wax.|Go down.
bird nests|climb|They have built in the mouths of the carved faces.|Reach the ledge, and what the birds have stolen.
sleeping mats|rest|{num} mats, one folded differently.|Rest here. Nobody is robbed in this place, by habit.
wall of names|read|Those who gave something, in letters as large as the gift.|Look for the name that has been polished.
dry basin|open|There is a ring in the bottom of it, and the ring turns.|Turn it, and stand back from the water.
seat of the silent|rest|One seat faces the wall. It is the only one that is worn.|Sit down, and see what the wall has to say.`),
    shrine: C(`
small bowl|pray|Rain, a leaf and a thumbnail of wax.|Leave a gift for a power of the {kindgod} kind.
knotted strings|read|Every knot is a wish, and the lower ones are black with age.|Read the fresh ones: they are about someone near.
loose stone|open|One stone at the back has clean edges.|Look behind it. People who pray also hide things.
worn step|rest|The stone has kept the shape of {num} hundred years of knees.|Rest. Beasts keep away from here at night.
carved warning|read|The letters are old, the meaning is "not after dark".|Take it seriously.
row of teeth|read|Milk teeth, in order of size, and one that is not a child's.|Ask in {Q} who has a gap.
empty plate|give|It is empty, clean and warm.|Put something on it, and look away.
ring of ash|read|Someone has burnt a letter here, all but the corner.|Read the corner.`),
    mine: C(`
mouth of the mine|enter|Timber, dark, and a breath that comes and goes.|Go in.
ore {wagon}|push|It has one good wheel and a great wish to go downhill.|Let it go. It opens doors.
lamp shelf|take|{num} hooks, and one lamp too few.|Take a light, and wonder who has the other.
spoil heap|dig|Grey rubble, and here and there a stone that shines a little.|Dig for what the crew was too tired to see.
air shaft|climb|A square hole in the grass, with a rope that goes a long way.|Go in from above.
crew board|read|The names of the crew, with a mark for each day. The marks stop together.|Learn who was below, and when.
line of helmets|take|Nine on the pegs, one on the ground, and one that has been licked clean.|Take one that fits.
canary post|read|Eleven small graves in a row, with tiny names.|Learn how bad the air is, and on which days.
heavy door|open|It is locked from out here, with the {key} still in it.|Open it. Say something first.`),
    quarry: C(`
cut steps|climb|Steps for giants, or for a crane.|Climb down out of the wind and out of sight.
half-carved face|read|The eyes are done, and they are good.|Learn who was meant to stand in {Q}.
block sled|push|A cut stone on rollers, held by one wedge.|Pull the wedge, from the uphill side.
green pool|swim|The deep end has filled with rain and something square.|Dive. The square thing has a {lock}.
stonecutters' marks|read|Each cutter had a sign. One sign appears on no list.|Follow it to what that cutter built.
rope and wheel|climb|It would carry a block as big as a cow, or a cow.|Go down in style, if someone holds the brake.
foreman's hut|open|A chair, a list and a hat that nobody has dared to move.|Read the list. The last block went to {F}.
echo corner|call|What you say here is heard on the other side, and nowhere else.|Talk to somebody without being seen with them.`),
    wreck: C(`
broken hull|enter|A hole tall enough to walk through, with the edges bent out.|Go in where something else came out.
{lord}'s cabin|open|The door is locked, and the wall beside it is missing.|Look for the {ledger} of the voyage.
cargo|take|Rows of {barrels} with the marks scraped off.|Open one. Stand to the side.
mast|climb|It lies like a bridge from the wreck to nothing.|Look for the rest of the wreck.
painted name|read|The {ship} had another name under this one.|Learn who she used to be.
grave with an oar|dig|One grave, one oar, no name, and it is too short.|Dig, if you must.
row of hammocks|read|All of them are slung and made, and one is still swinging.|See who was the last to get up.
list of passengers|read|Forty names, and a mark by the ones who knew each other.|Look for a name that you have heard in {Q}.
sealed hatch|open|It is nailed shut, from above and from below.|Open it from the side that you like better.`),
    ruin: C(`
laid table|take|{num} plates and a stone where the bread was.|Take the good spoon, if you believe in luck.
standing {chimney}|climb|It has outlived the {house}, the family and the smoke.|Climb and see the plan of the place.
{cellar} door|enter|A flat door in the weeds, with a new {rope} on the ring.|Go down.
children's marks|read|Heights on a doorpost, with names. One of them went on growing.|Ask in {Q} about that name.
dry well|enter|No water, footholds, and a draught from below.|Climb down. Wells lead to places.
burnt beam|read|Someone wrote on it with a finger while the ash was warm.|Read the last thing anyone said here.
fallen {hall}|dig|The roof lies on the floor like a hand on a table.|Dig along the wall, where people would have stood.
garden gone wild|eat|Cabbages as high as your knee, and roses round the drain.|Eat. Somebody planted it for somebody.
writing on the {wall}|read|It was meant for one person, and it says where they went.|Read it before the ivy does.`),
    cave: C(`
wide mouth|enter|The floor is polished down the middle by something heavy.|Go in, and stay to the side.
bones in a row|read|They have been sorted by size.|Learn what lives here, and that it is tidy.
painted wall|read|Beasts, hands, and a figure that is much too tall.|Follow the hands: they point.
crack|hide|Just wide enough for you, if you breathe out.|Hide, or come out somewhere else.
black pool|drink|No ripple, no bottom, very sweet water.|Drink, throw a stone, or do not.
warm ash|read|Someone was here last night and had eggs.|Wait for them, or follow.
hanging stones|break|They ring like glasses if you tap them, each a little higher.|Play something, and listen for who joins in.
bed of leaves|rest|It is deep, dry, and the size of two horses.|Lie down, if the owner is out.
stopped-up hole|open|Someone has filled a hole with stones, and written SORRY on one.|Take the stones out, one at a time.`),
    barrow: C(`
door stone|open|One flat stone, scratched on the inner side.|Move it. That takes strength, or three friends.
grass ring|read|Nothing grows in a ring around the mound, a step wide.|Do not sleep inside it.
grave gifts|take|Pots, beads and a dagger with a clean edge.|Take one, and it will be known.
robbers' hole|enter|Someone dug in from the side. Nobody dug out.|Go in the way they did.
name stone|read|The name is cut deep, and then cut away.|Rub it with ash and read it anyway.
ring in the turf|open|An {iron} ring lies in the grass, warm from the sun, or not.|Pull. It was not meant for one person.
sheep track|follow|It goes straight up to the mound and then around it.|Walk where the sheep walk.
bread on a stone|take|It is fresh, and there is salt beside it.|Do not eat it. See who comes to look.`),
    bridge: C(`
middle of the bridge|watch|You can see both banks from here, and both can see you.|Meet someone where nobody can listen.
under the arch|hide|Dry sand, old ash, and a blanket, still warm.|Sleep dry, or find who does.
missing plank|repair|A gap the width of a leg over brown water.|Mend it, or leave it for someone.
toll box|open|A box on a post, with a slit and a dent.|Pay, or look at what others have paid.
carved names|read|Lovers, soldiers, and one name repeated {num} times.|Learn who waited here.
fishing seat|talk|Somebody has fished here for thirty years, and never caught the one he means.|Sit down beside him. He has seen everyone who ever crossed.
loose railing|break|It would hold a goat, and it has not held a drunk.|Loosen it a little more, for somebody.
low door in the pier|enter|A door the size of a dog, with steps behind it.|Go in, down to where the river can be heard from inside.`),
    ford: C(`
stepping stones|cross|Flat, wet, and one of them turns.|Cross with dry feet, if you guess which.
depth post|read|Marks for every flood, and one far above your head.|Learn when to be elsewhere.
{wagon} in the mud|push|Sunk to the axle, loaded, and nobody near.|Push it out, or see what it carries.
far bank|watch|The reeds over there move against the wind.|Wait. They get bored before you do.
old {ferry} post|read|There was a {ferry} here once. The post still has rope marks, deep ones.|Find out what became of the ferryman.
wet cloth|read|Somebody washed something here, and left in the middle of it.|Look at what would not wash out.
sleeping horse stone|rest|It looks like a horse asleep, and is as warm as one.|Rest against it, and dry your feet.`),
    heart: C(`
oldest tree|climb|You would need {num} friends to reach around it.|Climb, listen, or put your hand where it is worn.
ring of mushrooms|rest|Perfectly round, and there is a bed of moss in the middle.|Sleep there and dream something useful. It has a price.
dead tree|break|White, bare, and warm to the touch.|Open it. Something was put inside while it lived.
silent clearing|pray|No birds, no wind, and your own heart, quite loud.|Ask a question. Do it once.
wolf path|follow|Narrow, clean, and used every night.|Follow it to water, or to them.
hanging cradle|read|It hangs in the branches, empty, rocked by the wind and well kept.|Put something in it. In the morning there is something else.
black pool|drink|Leaves fall on it and do not float.|Look in. It shows the sky from another evening.
door in a trunk|enter|It has a handle, a mat and no {key}hole.|Knock. It is only polite.`),
    marsh: C(`
plank path|cross|Old boards on old posts, over old water.|Walk it. Skip the green ones.
sunken {house}|enter|Only the roof is dry, and there is a hole in it.|Go down into the upper floor.
marsh lights|follow|They keep the same distance, whatever you do.|Follow them, if you have nothing else planned.
peat bank|dig|Cut in neat bricks, and in one of them, a hand.|Dig. The marsh keeps what it is given.
flat {boat}|cross|A pole, a boat, and a knot tied by a left-handed person.|Borrow it and leave no tracks.
line of poles|follow|Each has a rag on it, and each rag is a different colour.|Follow the red ones. Never ask about the blue.
floating garden|eat|Somebody grows beans on a raft, and moors it in a new place each week.|Pick a few, and leave something on the raft.
bubbling hole|burn|It smells of eggs, and it burns blue if you let it.|Light it, from as far off as you can throw.`),
    battlefield: C(`
broken {statue}|read|The names of one side only.|Look on the back.
long mound|dig|They were buried in the order in which they fell.|Dig for iron, rings and trouble.
rusted {engines}|repair|One arm still moves when you pull the {rope}.|Make it work once more.
crow tree|watch|The crows look at one spot and wait.|Go and see what they know.
old trench|hide|Knee-deep now, and full of poppies.|Cross the field unseen.
drummer's grave|read|A small mound with two sticks crossed on it.|Tap twice. They say that it is lucky.
pit of buckles|dig|Belts, buckles, buttons, and not a single {coin}.|See who has already been through here.
two stone chairs|rest|The two commanders sat here and talked, before.|Sit down with somebody that you ought to talk to.`),
    prison: C(`
gate and hatch|talk|A small hatch opens. One eye, no greeting.|Ask to visit, to work, or to be let in for a bribe.
yard|talk|They walk in circles, and one of them walks the other way.|Pass a word to somebody inside.
wall marks|read|Days in bundles of five, in {num} different hands.|Find the one who counted something else.
laundry {wagon}|hide|It leaves every third day, full, and nobody sniffs at it.|Get in or out.
drain|enter|One bar is thinner than the others.|Work on it. It takes patience, and a cold.
visitors' bench|talk|{A} has come every week for eleven years, and brings cake.|Share the bench. She knows every {guard} by his first name.
broken window|climb|One bar is new, and painted to look old.|Find out who sleeps behind it.
book of visits|read|Someone signs in every ninth day, and never signs out.|Look at the hand. It is the same as on the orders.`),
    observatory: C(`
great tube|watch|It points at one empty patch of sky, and it is locked there.|Look. It is not quite empty.
floor of stars|read|The paths are painted in white, the mistakes in red.|Learn the night on which something comes back.
wall of notes|read|One hand, forty years, and the last page is torn.|Look for a date.
roof wheel|open|It turns the whole roof with two fingers, if you know the trick.|Open the roof, and light the valley.
{bed}|rest|It has not been slept in at night for a long time.|Sleep here by day, like everyone else.
map of the dark|read|A map of the sky with everything left out but the gaps.|Look for the gap that has moved since.
counting stones|play|Ninety stones in a row, and the row is moved by one each night.|Move one more, and see what comes early.
cold tea|drink|A cup stands by the tube, full, with ice on it.|The owner went out to look at something. Go the same way.`),
    pass: C(`
windbreak wall|rest|Chest high, black with old fires, and dry on one side.|Rest out of the wind.
loose slope|break|One stone holds {num} hundred others.|Close the pass behind you.
high ledge|watch|A goat could stand there. A goat does.|See who is coming up, before they see you.
snow hut|enter|A door of ice, a bench, and a frozen loaf.|Shelter. Leave something for the next one.
cairn of names|read|Those who did not cross, on flat stones.|Learn which month to avoid.
frozen {gong}|sound|It hangs from a beam, to call out when the snow comes.|Strike it once, and everybody below stays at home.
old {wagon} brake|take|Somebody lost a {wagon} here and carried the brake up again, out of pride.|Take it. The way down is long.
shelf of bones|read|Goats, mules, and something with a very fine ring.|Look up. That is where they fell from.`),
    beacon: C(`
great lamp|burn|A light as big as a room, and hot as a stove.|Change its rhythm, and a {ship} changes its mind.
keeper's {ledger}|read|Every {ship}, every night, in tiny writing.|Find out what passed without a light.
storm rail|climb|It rings when the wind is right.|Go round the outside, if you must.
landing steps|swim|Wet, green, and cut for longer legs.|Get to the water, or from it.
oil {cellar}|open|Forty {barrels}, and thirty of them are oil.|Knock on the other ten.
row of shells|read|One for each {ship} saved, and a black one now and then.|Count the black ones, and ask about the last.
speaking tube|listen|[AC]It goes from the lamp to the kitchen, and further.|Put your ear to it. The sea is not the only one that talks.`),
    hermitage: C(`
garden|eat|Beans in rows, and a rake laid across the gate.|Ask first. The rake is not the only thing across it.
one chair|talk|There is one chair, and the hermit is not offering.|Sit on the floor. It is noticed.
wall of jars|take|Roots, rain, and something that turns to look.|Ask for a cure, and for its side effects.
woodpile|repair|Stacked like a wall, with one log missing.|Chop some. It is the rent here.
letter box|open|It is full, and none of them has been opened.|Offer to read them aloud, from the oldest.
second path|follow|It is narrower, better kept, and hidden behind the beans.|See who really visits.
wall of notches|read|Every ninth notch is cut twice as deep.|Work out what happens on the ninth day.`),
    farm: C(`
barn|rest|Hay up to the beams and a cat on every one.|Sleep dry, and wake to chores.
scarecrow|take|A good coat, a straw face, and something in the pocket.|Search it. The farmer watches from the {house}.
long {cellar}|enter|Cool, dark, and longer than the {house} above.|Go in and count the walls.
dog house|talk|It is empty, and the chain has been bitten through.|Follow the chain.
night field|watch|The rows lie flat here in a wide ring.|Wait up for whoever makes it.
broody goose|take|She sits on eleven eggs and something that shines.|Lift her. You have two hands, and she has a neck.
new fence|repair|It runs across the field and keeps nothing apart from nothing.|Ask what it was built against.
milk {shop}|eat|A jug, a bowl and a box for money, and nobody there.|Drink, and pay. The farmer is behind the hedge, counting.`),
    stones: C(`
tallest stone|climb|The top is flat, and there are cups worn into it.|Stand there at sunrise, once.
fallen stone|break|It fell inwards, which stones do not do.|Look at what it was holding down.
stone with a hole|cross|Children are passed through it for luck.|Look through. The far side has other weather.
grass circle|rest|The grass is short, and nothing grazes here.|Sleep. No beast crosses the ring.
stone table|rest|It is flat, waist-high, and has a runnel cut round the edge.|Put down your pack, but not your head.
buried stone|dig|Only the top shows, and there is a face on it.|Dig down to the mouth.
white pebbles|take|There is one in front of every stone, and it is always the same number.|Take one, and count again tomorrow.`),
    crossroads: C(`
signpost|read|{num} arms, and two of them argue.|Turn it. Someone will be late.
buried box|dig|The ground in the middle is softer than it ought to be.|Dig, before the next {wagon}.
waiting stone|talk|Somebody always sits here, and today it is a stranger.|Ask them which road they are avoiding.
poor box|give|A box for travellers with nothing, kept by travellers with little.|Take some, or leave some. It is remembered.
milestone|read|It says how far, and somebody has added: "too far".|Turn it over. The other side is older.
heap of dropped things|take|A pot, a cage, a clock: what people could not carry any longer.|Take something. Leave what you cannot carry either.
hanging lamp|burn|Someone fills it every evening, and nobody has ever seen who.|Wait up, and see.`),
    spring: C(`
clear pool|drink|You can count the stones on the bottom, and one of them is a ring.|Drink. Fill everything you have.
hanging cups|read|One cup for each family. One hangs upside down.|Learn who is not on speaking terms.
bitten post|read|Tooth marks at three heights.|Learn what drinks here, and how tall it is.
warm rock|rest|The sun stays in it half the night.|Sleep here. The beasts keep a truce.
thank-you stones|read|"For my leg." "For my boy." "For nothing, but it was nice."|Learn who has been healed, and of what.
stone pipe|open|It runs into the ground, away from the spring, and it is not old.|Follow it, and find out who drinks for free.
frog king|talk|One very large frog, one very small crown of moss.|Be polite. Somebody is watching how you treat him.`),
    mill: C(`
great wheel|break|It turns with the patience of someone paid by the day.|Stop it, and the whole valley comes to ask.
flour loft|hide|White dust, white beams, white footprints.|Hide, but bring no flame.
marked sacks|open|{num} marks, and one sack has been filled twice.|Open it, and find what is not flour.
{mill} pond|swim|Still, deep, and full of eels.|See what the {mill} throws away.
miller's {ledger}|read|What came in, what went out, and a third column with no name.|Add it up. The miller hopes that you cannot.
sack hoist|climb|A {rope}, a hook and a hole in every floor.|Go up as a sack. Come down as a surprise.
cat ladder|follow|It goes up the outside to a hatch that is far too big for a cat.|Look who else uses it.`),
    toll: C(`
painted pole|cross|It lifts for {coin}, for a good story, or for a push.|Get past, one way or another.
strong box|open|Bolted to the floor, and the floor is bolted to nothing.|Take it, floor and all.
toll list|read|"Dwarves, half. Musicians, double. {A}, never."|Find the line that lets you through for nothing.
goat track|cross|A path goes behind the {house}, and it is well used.|Go round, like everyone who lives here.
row of confiscated things|take|Umbrellas, a cheese, a stuffed owl, a very good knife.|Ask for "your" knife back.
back {window}|open|It looks out on the goat track, and it has a stool in front of it.|See who is let through for nothing, and who writes it down.
box of false {coin}|take|They keep what they were cheated with, in a box, sorted by quality.|Borrow the best one.`),
    gallows: C(`
trapdoor|break|It drops if you look at it.|Jam it, and somebody lives a day longer.
bench for the families|talk|Smooth, wide, and never quite empty.|Sit by whoever is there. They will talk.
new {rope}|take|Good, soft, and paid for by the town.|Take it. That is not a small thing to do.
wall of verdicts|read|Name, crime, date. One line has no crime.|Ask in {Q} about it.
carved rail|read|Last words, cut small. Most of them are about soup.|Look for the one who gave a name.
grass sandals|take|Everyone leaves their shoes here. It is the custom.|Find a pair with something in the heel.
watchman's {lantern}|burn|It is lit every night, although nobody is up there.|Put it out, and see who comes to light it.`),
    graveyard: C(`
open grave|enter|Neat edges, a ladder, and no {coffin}.|Look at what the ladder is for.
stone house of the dead|open|The {lock} is on the outside, and it is big.|Open it. Knock first.
gravedigger's hut|talk|Spades, tea and a very relaxed person.|Ask who pays for flowers on a stranger's grave.
fresh flowers|read|All of them were cut with the same knife this morning.|Wait for the one who brings them.
grave with a pipe|listen|A clay pipe comes out of the ground, with a string in it.|Pull the string. Listen at the pipe.
watch chair|rest|A chair, a blanket and a horn, turned toward one grave.|Sit the night here, for good {coin}, if you ask in {Q}.
broken angel|read|It has lost a wing, and it is pointing down.|Look where it points.`),
    saltworks: C(`
white heap|climb|It crunches, and it cuts.|See over the pans, and who walks between them.
drying shed|hide|Dry, white, and so quiet that you hear your own salt.|Hide something here. It will keep.
pink pool|wash|Warm, thick, and impossible to sink in.|Float. It cleans wounds and regrets both.
{wagon} track|push|Rails of wood, worn to a shine, down to the water.|Ride down, and be there first.
salt figure|read|It looks like a person, and people here say good morning to it.|Scratch it, if you want to know.
raker's gate|open|It opens the sea into the pans, a hand's height at a time.|Open it, and a month's work is gone.
brine pit|dig|Nothing sinks in it. Things come up, now and then, very well kept.|Bring a long hook.`),
    orchard: C(`
heavy tree|eat|The fruit is dark, sweet and slightly too warm.|Eat, and fill your pockets.
turned tag|read|Someone's name, and a date that has not come yet.|Ask who hung it.
ladder|climb|It goes up into the leaves and is tied at the top.|Climb. There is a box up there.
bee wall|take|{num} hives in a stone wall, humming one note.|Bring smoke, or a very steady hand.
wasp tree|break|It hums, it drips, and everybody picks around it.|Knock on it, and run in a useful direction.
grafted tree|eat|One tree, five kinds of fruit, and one that has no name.|Try them in order. Keep the last for a friend.
old ladder hut|enter|Ladders stand along every wall, and one goes down.|Go down.`),
    water: C(`
floating plank|take|Painted on one side, burnt on the other.|Learn which {ship} is looking for the rest.
line of weed|follow|It runs straight for as far as you see.|Follow it: there is a current that saves a day.
slow shadow|watch|It is under you, and it is as long as the {street} of {Q}.|Stay still until it is bored.
drifting {barrel}|open|It floats low, so it is not empty.|Fish it out.
ring of birds|watch|They sit on the water in a perfect circle, and look inwards.|Row round it, not through it.
old net|pull|It is heavy, and it was not cut. It was let go.|Pull it in, a little at a time, and stop when you want to.
cold patch|swim|The water is as cold as a {cellar} here, in one place only.|Put your hand in. There is a stair.`),
    islet: C(`
stone hut|enter|Three walls and a goat.|Shelter from the wind, and from nobody.
scratched days|read|Four hundred and nine, and then a drawing of a {boat}.|Learn who left, and where they meant to go.
seabird cliff|climb|Eggs, noise, and white rock.|Eat well, and be shouted at.
tide cave|enter|It opens at low water, for as long as a song.|Go in. Watch the water.
burnt patch|read|A fire was kept here, for years, always on the side toward {Q}.|Work out who was meant to see it.
goat path|follow|It goes round and round, and once, at one place only, up.|Climb after the goat.
bottle store|open|Forty {bottle}s in the sand, all empty, all with a letter ready to go in.|Read the letters. He got better at it.`),
    shoal: C(`
drowned mast|climb|The top is dry, and a gull has the lease.|See the way between the sandbanks.
line of footprints|follow|They go out. They do not come back.|Follow them until the water says no.
stranded {barrels}|open|{num} of them, tied together, and sealed in black.|Open one, before the tide does.
seal bank|talk|They lie there like uncles after dinner.|Walk by slowly. They know where it is safe.
sunken {street}|swim|Cobbles, doorsteps and a lamp post, as deep as you are tall.|Dive to the door that is still shut.
oyster bank|eat|Thousands of them, and every one closes as you come.|Open a few. One in forty has something to say for itself.
sand ladder|climb|Someone has set steps in the sandbank, and renews them every tide.|Go up and see what they come to look at.`),
    plain: C(`
lone tree|climb|One tree, one rag tied to it, no reason for either.|See half a day in every direction.
hare path|follow|A thin line in the grass, very sure of itself.|Follow it to water.
old wheel|take|A {wagon} wheel, half in the earth, a long way from any road.|Dig around it for the rest.
sunken road|hide|A forgotten road lies lower than the grass.|Walk it, and nobody will see you coming.
circle of stones|read|A ring no bigger than a table, and the grass inside is short.|Somebody eats here, regularly, alone.
dry well|enter|There is no village near it, and never was.|Climb down, and find out what it was dug for.
kite string|follow|It lies in the grass for as long as you care to walk.|Follow it to the hand, or to the kite.`),
    wood: C(`
fallen giant|hide|A trunk you could walk inside of, and someone has.|Sleep dry, or look at what was left.
charcoal ring|read|A black circle, a stool, and a cold pipe.|Learn who works here when nobody looks.
marked trees|follow|A small cross at shoulder height, every tenth tree.|Follow the marks. They are not for woodcutters.
snare line|take|{num} snares, and one of them is far too big.|Take supper, and think about the big one.
woodcutter's stump|rest|Forty axes have been tried on it, and it is still a stump.|Sit down. Everybody has carved something.
hollow way|hide|The path has sunk between its banks, deeper than your head.|Go along it unseen, like everybody who knows about it.
nest of coats|open|Somebody has stuffed nine coats into a hollow tree.|See whose names are in the collars.`),
    hills: C(`
top cairn|read|Everyone adds a stone. Someone has added a tooth.|Look around: from here you see {Q}.
shepherd's wall|rest|Three stones high and out of the wind.|Rest, with your back covered.
sheep hole|enter|The sheep go in here in bad weather, and more come out.|Crawl in after them.
echo slope|call|Whatever you shout comes back a little ruder.|Call to someone far away.
white figure|climb|A giant is cut into the turf, and someone has given him a hat.|Stand in his eye. You can see who comes from three sides.
sunken gate|enter|There is a gate halfway up the slope, with no wall to either side.|Go through it, not round it.
beacon heap|burn|Dry wood, stacked and covered, ready for bad news.|Light it, and every hill as far as {Q} will light its own.`),
    dunes: C(`
buried door|enter|The upper hand of a door, and a handle polished by sand.|Dig, and be quick. The wind helps the other side.
glass rope|take|Lightning made it, and it sings if you tap it.|Sell it, or use it as a very short warning.
shade rock|rest|One rock, one strip of shade, and everyone's old footprints.|Rest through the worst of the day.
moving ridge|climb|It hisses when you climb it, like a crowd.|See what the wind has uncovered today.
half a {boat}|enter|The front half. There has been no water here for a thousand years.|Look for the other half, further along.
line of jars|open|Their necks look out of the sand, in a row, all sealed but one.|Look into the one that is not.
singing sand|listen|It hums when the wind goes over it, always the same three notes.|Walk where it is silent. The ground is hard there.`),
    crag: C(`
iron rings|climb|Set in the rock at arm's length, for somebody with longer arms.|Climb where the path gives up.
huge nest|climb|Branches, bones, and a {uniform}, empty.|See what it collects.
split rock|hide|A crack that goes in {num} steps and turns.|Get out of the wind, or out of sight.
falling stream|drink|It drops so far that it arrives as rain.|Drink, wash, and stop being followed by your smell.
rope bridge|cross|Two {rope}s and some planks, and somebody has written ONE AT A TIME.|Cross it. Do not look at the third plank.
eagle's larder|take|Rabbits, a lamb, and a pouch that somebody will be missing.|Be quick, and keep one eye on the sky.
face in the rock|read|From here it is a face, and from two steps on it is only stone.|Stand where it looks at you, and look where it looks.`)
  };
  // one small thing more, anywhere outside a town: found once, and never twice near each other
  D.FINDS = C(`
laced boot|take|One boot, laced to the top, with nobody in it.|Look for the other one. Someone else is looking too.
fresh cairn|open|Seven stones, piled today. The grass under them is still green.|Lift the top stone.
name in the bark|read|A name is cut here, and yesterday's sap still runs from it.|Remember it. You will hear it again.
cold camp|read|Ash, a flat place in the grass, and an apple with one bite.|Learn how many they were, and that they left fast.
glove on a stick|follow|The glove points, as if somebody had meant it kindly.|Go where it points, or the other way.
broken {wagon}|take|Two wheels gone, the goods gone, the lunch still there.|Look for what thieves throw away.
ring of feathers|read|Black feathers stuck in the ground, all leaning the same way.|Go round it, or ask somebody older.
sealed {bottle}|open|A {bottle} stands on a stone, corked, at eye level.|Open it, sell it, or leave it standing there.
child's drawing|read|A house, a sun, and a tall person with no face.|Turn it over: there is a way drawn on the back.
trail of beans|follow|One bean every ten steps, going uphill.|Follow it. Somebody is afraid of getting lost.
dropped {letter}|read|It is wet, it is sealed, and the name on it is {A}.|Bring it, open it, or both.
warm stone|take|It fits in the hand, and it is warm like an egg.|Keep it for a cold night.
hanging coat|take|A coat hangs from a branch, brushed, with full pockets.|Search it. Somebody might be swimming.
tied goat|talk|A goat, a rope, a post, and no farm in sight.|Untie it, and see where it goes.
old trap|break|Its jaws are open, and it is set for something with hands.|Spring it with a stick.
half a {map}|read|The torn edge runs through the interesting part.|Keep it. The other half is somebody's treasure.
small grave|read|A stick, a stone, and a very good dog, it says.|Leave a stone.
painted egg|take|Blue and gold, on a bed of moss, unbroken.|Take it with two hands, or do not.
lost hat|take|A fine hat with a hole in it, front to back.|Wear it. It opens conversations.
spade in the ground|dig|Someone stopped digging in the middle of a stroke.|Finish the hole.
tooth on a string|take|As long as your finger, with a knot for luck.|Show it to a hunter.
line of salt|read|A white line across the path, unbroken.|Step over it, not on it.
split stone|open|Cracked in two like a loaf, with a hollow inside.|Feel around in the hollow.
humming post|listen|Put your ear to it and somebody is singing, far off.|Listen for the words.
handful of {coin}|take|{num} pieces, in a neat row, on a flat stone.|Take them, and wonder what you have agreed to.
sleeping dog|talk|Old, grey, and exactly in the middle of the path.|Step over it, or make a friend for a day.
bird with a ring|take|It lets you come close. There is something on its leg.|Read what the bird was carrying.
burnt chair|read|A good chair, burnt on the seat only.|Think about that, and walk faster.
row of shoes|read|{num} pairs, side by side, toes to the water.|Do not touch them. Look for who will.
{key} on a nail|take|It hangs at head height on a tree, with no door near.|Take it. Somewhere a door has the same mark.`);
  // ==================================================================== PEOPLE
  // the peoples of the campaign data, one by one, as you would say it of a single person (same order as the list there)
  D.FOLK = L(`
human
mutant
variant
dwarf
high elf
wood elf
star elf
goblin
orc
troll
gnome
tall gnome
leprechaun
fairy
half-beast
turtle-folk
winged one
elemental
spirit
spectre
Grey
Paralaxian
Ghariz
Khazarian
Lykwarian
Frezian
Levrosian
Idic
Orosian
Intactavian
Vyrohk
Unkovian
hybrid
engineered one`);
  // trades: First | Arcanus | Cyberverse | where: s settlement, w wild, r road, h harbour, x lonely house, t tower or temple, k keep or prison, m mine
  D.TRADES = C(`
basket maker|cooper|crate fitter|s
flint knapper|blacksmith|welder|s
fire keeper|innkeeper|desk clerk|sr
raft man|ferryman|ferry pilot|rh
path finder|mapmaker|surveyor|srx
bone-reader|priest|chaplain|st
herb-wife|healer|medic|sx
spear-bearer|guard|security officer|sk
story keeper|scribe|archivist|st
bead trader|merchant|dealer|srh
goat herder|shepherd|drone herder|wrx
hide tanner|tanner|recycler|s
grave singer|gravedigger|undertaker|sx
root digger|farmer|dome farmer|srx
fish spearer|fisherman|trawler hand|h
trapper|hunter|pest hunter|wx
stone cutter|mason|concrete worker|sm
flint miner|miner|driller|m
clay shaper|potter|printer hand|s
runner|messenger|courier|sr
dream teller|fortune-teller|odds seller|sr
drummer|musician|street player|sr
cook|cook|cook|srhk
honey thief|beekeeper|hive tender|swx
hide painter|sign painter|screen painter|s
shell counter|moneylender|loan officer|s
chief's widow|landlady|landlady|s
thief|pickpocket|data thief|srh
stake keeper|hangman|executioner|sk
net knotter|net maker|net mender|h
mead brewer|brewer|brewer|s
hut builder|carpenter|joiner|sr
charm carver|locksmith|lock coder|s
exile|deserter|deserter|wrx
birth-mother|midwife|midwife|s
tooth puller|barber|barber|s
trail guard|toll keeper|gate officer|r
salt gatherer|salt worker|salt worker|sm
sky watcher|astronomer|sky watcher|tx
hermit|hermit|recluse|xwt
beast caller|horse dealer|bike dealer|sr
mask carver|actor|actor|sr
weaver|weaver|weaver|s
bird catcher|falconer|drone pilot|swk
snake eater|apothecary|chemist|sx
quarrel judge|judge|arbiter|s
stone thrower|juggler|juggler|sr
night watcher|lamplighter|lamp tech|srh
water carrier|water carrier|pipe fitter|s
raid orphan|orphan|orphan|srh
boat burner|shipwright|hull mechanic|h
egg gatherer|poacher|poacher|wx
charcoal burner|charcoal burner|scrap burner|w
teacher|teacher|instructor|st
feast maker|baker|baker|s
fur trader|tailor|tailor|s
bone shaker|gambler|gambler|sr
war prisoner|prisoner|detainee|k
pit keeper|jailer|warden|k
scar-maker|sword teacher|combat trainer|sk
bone digger|treasure hunter|salvager|wrm
grave messenger|bailiff|debt collector|s
path sweeper|street sweeper|cleaner|s
rain caller|gardener|gardener|sxt
pit fighter|wrestler|cage fighter|sr`);
  // bynames, so that nobody shares a whole name
  D.BYNAMES = L(`
Two-Coats
Longstride
Half-a-Smile
Onion
the Quiet
the Loud
Nine-Fingers
Lastlight
the Elder
the Younger
Oxback
Saltbeard
Crooked-Nose
Early
Tallow
Barefoot
the Patient
Featherhand
Drybread
Mudlark
Redsleeve
No-Thanks
Threeknocks
Wideawake
Applecheek
the Third
Goosefoot
Kindly
Ashpocket
the Unlikely
Sidelong
Blackthumb
Overthere
Lowvoice
the Punctual
Stoneface
Hobnail
Sweetwater
Lefty
the Borrowed
Rainyday
Hatless
Ropeburn
Greycloak
the Fair
Candlewick
Backdoor
Broadsides
Never-Sits
Longspoon
the Damp
Cinder
Goodenough
Threadbare
the Polite
Halftooth
Dustfoot
the Spare
Moth
Whistler
Fishwife's-Luck
Smallchange
the Twice-Buried
Buttermilk
Thistle
Slowhand
Oldshoes
the Late
Pennywise
Hardcrust
Sevenstairs
Birdlime
the Honest
Muchado
Crumb
Wintercoat
the Third Choice
Hollowleg
Nosebleed
Tenderfoot`);
  // what is seen of a person: never told, always shown
  D.TELLS = L(`
Counts your fingers after {she} shakes your hand.
Keeps {her} hat on indoors and moves the lamp to suit it.
Laughs one moment too late, at every joke.
Has mended the same sleeve so often that no first sleeve is left.
Stands with {her} back to the wall and lets you have the chair.
Smells of smoke, and says {she} does not smoke.
Writes your name down before asking for it.
Looks at your {shoes} first and your face when there is time.
Wears a ring on a string, inside the shirt, and touches it through the cloth.
Speaks so softly that everybody else bends down.
Has one white eyebrow and never mentions it.
Eats fast, with one arm around the plate.
Whistles until someone listens, then stops.
Has clean hands and filthy cuffs.
Calls everyone "cousin", including the dog.
Always answers the question before the one you asked.
Carries a chair everywhere and lets nobody else sit on it.
Has a scar shaped like a letter, and will not say which alphabet.
Blinks slowly, like someone adding.
Folds paper, leaf or cloth into small birds while {she} talks.
Knows how many people are in the room without looking.
Wears two watches of string on {her} wrist and unties one knot a day.
Smiles with the mouth only. The rest of {her} face is on duty.
Sits only on the edge of things.
Has the arms of somebody twice as large.
Talks to {her} left hand when {she} thinks nobody hears.
Has a new coat, old boots and no explanation.
Peels an apple in one long strip and hands you the strip.
Never says "I". It is always "we", and there is nobody else.
Limps, but not always on the same side.
Pays for everything in very small change.
Has ink on {her} lower lip.
Touches the door frame twice when {she} goes through.
Hums while lying, the same three notes.
Wears black, and has flowers in every pocket.
Turns {her} cup upside down between sips.
Bows to children and nods at lords.
Has teeth from more than one owner.
Looks past you at the door, every time it opens.
Is very well dressed from the front.
Sleeps with open eyes, it is said, and also stands that way.
Carries {her} own spoon and wipes it after you look at it.
Has burnt fingertips and a taste for the hottest seat.
Laughs with {her} whole back.
Always knows the time and looks sorry about it.
Holds coins up to the light, and bread too.
Wears a {lord}'s old boots and walks like them.
Has a small bird in the breast pocket. The bird does the staring.
Corrects your words under {her} breath.
Shakes hands with the left and keeps the right in the coat.
Has rope marks on both wrists and very polite manners.
Stops talking whenever someone passes the window.
Wears somebody else's name on the collar.
Sniffs at you once, and seems satisfied.
Looks exactly like {her} own brother, and says so first.
Chews mint and spits north.
Has a map of small burns on one arm, and it is accurate.
Never steps on a threshold.
Has a voice much older than the rest of {hm}.
Gives you {her} full attention, which is like standing in the sun too long.
Sorts whatever lies on the table by size.
Sits very straight, as if somebody were drawing {hm}.
Keeps touching the place where a sword would hang.
Is always just finishing a story you were not told.`);
  D.FLAWS = L(`
cannot leave a closed box closed
lies about small things, to stay in practice
says yes to everyone, and then hides
must have the last word, even at funerals
drinks from the day the first snow falls until it is gone
trusts anybody who cries
forgives nobody who laughs at the wrong time
spends money as if it were on fire
is always late, and always has a good reason
cannot read, and would rather die than say it
steals spoons
keeps count of every favour, both ways
falls in love with whoever is leaving
is proud of a wrong decision and repeats it yearly
believes every {letter} that comes with a {seal}
never asks for directions
sends other people to do the apologising
gambles, and calls it arithmetic
cannot stand to be thanked
eats when frightened, and is frightened a lot
hides bad news until it has hatched
bets on the weak side out of spite
tells secrets to animals, loudly
is brave only in front of witnesses
gives good advice and never takes any
believes that the world owes {hm} one particular horse
cannot throw anything away, and the house shows it
fights whoever is tallest
thinks that silence means yes
always goes back for the hat
argues with {clerks} as others drink
cannot see a {rope} without pulling it
hears every joke as an insult, one day later
gives presents that {she} cannot afford
swears that this is the last one, each time
corrects people in the middle of a fight`);
  D.BONDS = C(`
P|{X}, who once carried {hm} home for two days and never spoke of it
P|{X}, who has {her} eyes and does not know why
P|{X}, the only one who came to the funeral
P|{X}, who taught {hm} the trade and lost it to {hm}
P|{X}, who took the blame for {hm} and served the time
P|{X}, whom {she} promised to outlive, by one day at most
P|{X}, who still sets a plate for {hm}
P|{X}, who believes {hm} to be a better person
L|{Y}, where {her} people are buried in a row with one place left
L|{Y}, because {she} built the first wall of it by hand
L|{Y}, where {she} was happy for eleven days
L|{Y}, where a light is still left on for {hm}
F|{Z}, who took {hm} in when no door was open
F|{Z}, by an oath {she} can recite in {her} sleep, and does
F|{Z}, who feed {her} mother as long as {she} behaves
S|a dog buried under the best tree in {N}, and the tree
S|a child's shoe that {she} carries, and the child
S|{her} good name, which is all that came out of the fire
S|the people of {N}, though {she} complains about each by name
S|a promise made to a dying stranger, word for word
P|{X}, who laughed at the right moment, once, in front of a {lord}
P|{X}, who knows the whole story and has never used it
P|{X}, whose {boat} {she} sank, and who built the next one with {hm}
P|{X}, who sends {hm} honey every spring, and no word with it
L|{Y}, where somebody still waters the tree that {she} planted
L|{Y}, where they still call {hm} by {her} first name
L|{Y}, which {she} has sworn never to see again, and dreams about
F|{Z}, who know what {she} did and have kept quiet so far
S|a song that only two people know, and {she} is one of them
S|the chair of {her} father, which {she} has carried through three towns
S|the debts of {her} brother, which {she} has nearly paid`);
  // the book's fear, in five lines: cue | expectation | misreading | reaction (cling, test, leave first) | payoff
  D.FEARS = C(`
someone counts money in front of {hm}|that {she} is about to be paid off and sent away|a purse on the table|leaves first|{She} walks out in the middle of a good offer, and the offer goes to somebody else.
a door is locked behind {hm}|that nobody means to open it again|a {key} turning, even in a cupboard|leaves first|{She} breaks the {lock}, and is locked up for that.
two people whisper|that they are saying {her} real name|a laugh across the room|tests: {she} drops a false secret and watches who reacts|The false secret spreads, and people begin to dig for the real one.
a child cries at night|that the fire is back|any orange light on a wall|clings: {she} wakes everybody and will not let them sleep|In the end nobody gets up when {she} calls, on the night it matters.
someone is late|that they have been taken, like the others|an empty chair|leaves first|{She} is gone when they arrive, and so they go out to look, and are taken.
it goes quiet|that something has just seen {hm}|birds stopping for the evening|tests: {she} throws a stone into the dark|The stone wakes what was asleep.
{she} is praised|that the bill comes next|a hand on the shoulder|leaves first|{She} spoils the work before the feast, so nobody praises {hm} twice.
a {letter} arrives|that it is from the family of the dead man|any black thread|clings: {she} reads it aloud to everyone, all but one line|The missing line gets around by itself.
water rises, even in a cup|that it will not stop at the brim|wet footprints|leaves first|{She} drops the rope {she} was holding for someone else.
somebody says "trust me"|that this is the voice that sold {her} brother|a soft voice, a clean collar|tests: {she} asks for something nobody could promise|Honest people say no, and only liars stay.
a stranger knows the name of {her} village|that they were sent to finish it|an old word, well pronounced|leaves first|The stranger was carrying an inheritance, and carries it home again.
{her} hands shake|that the sickness of {her} father has started|a cold morning|clings: {she} hides behind work and will not hand it over|A mistake is made at the end of a sixteen-hour day.
someone gives {hm} a present|that {she} will never be out of their debt|a ribbon|tests: {she} gives back twice as much, and waits|{She} has nothing left, and has to borrow it from them.
a {gong} sounds out of hours|that the gates are closing with {hm} outside|a dropped pan|leaves first|{She} spends the night outside, for nothing, with whatever is there.
a dog growls|that it smells what {she} did|a dog with a stomach ache|tests: {she} holds out {her} hand to it|It bites, and now everyone wonders why.
people sing|that the singing is to cover a sound|a tune with a gap in it|clings: {she} asks everyone to stay close|They remember {hm} as the one who stopped the song, and sit elsewhere.
the lamp goes out|that it was blown out|a draught|tests: {she} says a name into the dark|One night somebody answers, for a joke, and {she} strikes.
a debt is mentioned|that they have found the second {ledger}|the word "account"|leaves first|The books are opened because {she} ran.
somebody looks like {her} sister|that she has come to ask why|a green scarf|clings: {she} follows, and follows|The woman calls the {guards}.
{she} hears {her} own voice repeated|that there is another one of {hm}|an echo, a parrot, a cousin|tests: {she} asks trick questions of {her} friends|The friends begin to answer carefully, as one does with the mad.
someone sharpens a blade|that the talk is over|a cook at work|leaves first|{She} misses supper, the treaty and the only friend in the room.
it snows|that nobody will find the road|a white blossom|clings: {she} keeps the whole party indoors|The food runs out on the day the road was still open.
someone reads over {her} shoulder|that they can tell {she} cannot read|a finger on the page|tests: {she} asks them to read it aloud, to compare|They read it aloud, and it was private.
a feast is laid|that the last plate is poisoned|a servant who will not look up|tests: {she} swaps the plates|One day the swap itself kills the wrong guest.
{she} is asked for {her} full name|that it is being kept somewhere, on a list|a {clerk}, a cough|leaves first|{She} leaves under a third name, and the reward is paid out to the second.
somebody closes the shutters|that something will be said that nobody may hear|a hand on a curtain|clings: {she} talks without a stop until it is light|Nobody gets to say the one thing that would have helped.
a {mount} comes back without a rider|that it is {her} fault again|an empty saddle|tests: {she} counts everybody, twice, by name|{She} counts so long that the tracks are snowed over.
{she} has to wait alone|that the others have agreed on something|voices behind a door|clings: {she} finds reasons to come along everywhere|They begin to agree on things without {hm}, to get some rest.
someone says that there is nothing to fear|that something is there, and close|a smile with too many teeth|tests: {she} asks the same question three times|The third answer is different, because by then everybody is annoyed.
there is blood, even a drop|that it will not stop|berry juice on a sleeve|leaves first|The cut needed one more hand to press on it, and {hers} was gone.
everybody looks at {hm}|that they have seen through {hm} at last|a silence after a joke|leaves first|They were about to ask {hm} to be their {lord}.
a bird gets into the house|that someone in it will die within the week|a feather on the floor|clings: {she} sits at every bedside in turn, and asks how one feels|By the end of the week everybody does feel a little ill.
{she} meets an old friend|that the friend has come for the money|a wide smile, open arms|leaves first|The friend had come to bring it back.
somebody digs|that they are digging in the right place|a spade against a wall|tests: {she} asks what they are planting, and why there|They had only been planting beans. Now they dig deeper.
{she} smells {her} mother's cooking|that {she} is nine years old, and late|onions|clings: {she} will not leave the kitchen until somebody sends {hm} away|Nobody does, and the way out was open only until supper.
a mirror is carried past|that the face in it will be late|{her} own face, tired|tests: {she} makes a sudden movement, to see|{She} breaks it, and it was not {hers}, and it was not cheap.`);
  // secrets: type of what they touch | the secret, seen from the person who has it
  D.SECRETS = C(`
P|{She} is the one who wrote to {X}, unsigned, and told everything.
P|{She} has a second family in {Y}. {X} is the first to suspect it.
P|{She} let {X} hang for a theft. The rope broke, and nobody knows why.
P|{She} was paid to watch {X}. The payments stopped. {She} kept watching.
P|{X} takes {hm} for somebody else. The real one died on the road.
P|{She} owes {X} a life and has been avoiding {hm2} for years.
P|{She} buried something of {X}'s and told {hm2} it was stolen.
P|{She} knows that {X} did not start the fire, because {she} did.
P|{She} is married to {X}. It was meant as a joke, but the paper is good.
P|{She} sold the same goat to {X} three times.
L|{She} found a way into {Y} and has told nobody but the dog.
L|{She} was the last one out of {Y}. {She} shut the door while someone was calling.
L|One night a month {she} sleeps in {Y}. {She} wakes up with earth on {her} hands.
L|{She} sold the only true {map} of {Y}, and later the false ones.
L|{She} was born in {Y}, which was supposed to be empty then.
L|{She} buried a stranger near {Y}, and the stranger was not quite dead.
L|{She} takes food to {Y} every week, and it is always eaten.
F|{She} reports to {Z} every new moon. {She} makes most of it up.
F|{She} was one of {Z} once. {She} left with the cash box and another name.
F|{She} carries the {seal} of {Z} in {her} heel. It could sign any order.
F|{She} knows who really leads {Z}. It is not who sits in the chair.
F|{She} has sworn to the enemies of {Z} as well. Both pay on the same day.
F|{She} cooked for {Z}. {She} saw the last guest not get up.
T|{She} had {O} in {her} hands once, and put it back.
T|{She} knows that {O} is a copy, because {she} made it.
T|{She} was the one who carried {O} to {Y}. {She} was told not to look, and looked.
T|{She} broke {O} years ago, and there are two halves.
T|{She} dreams of {O} every night and wakes up knowing the way.
S|{She} cannot do the trade {she} is paid for. Someone in the back room can.
S|{She} is much richer than this, and counts it only when it rains.
S|{She} has already sold {N} once, to a man who has not come to collect.
S|{She} talks in {her} sleep, in a language nobody here has.
P|{She} sent the love {letters} that {X} thinks came from somebody else.
P|{She} gave the {guards} the name of {X}. {She} got a {mule} for it.
L|{She} has a {key} that fits {Y}. {She} is afraid to try it.
L|{She} was paid to find {Y}. {She} found it, and said that it was not there.
F|{She} has refused {Z} twice. The third time they will not ask.
F|{Z} believe that {she} is dead. It cost {hm} a finger.
T|{She} swallowed what was hidden in {O}, and it has not come back.
S|{She} remembers nothing from before {N}, and has made up the rest.`);
  // family, debts, old loves, rivals: word for the first | word for the second | what stands between them
  D.TIES = C(`
{her} elder sister|{her} little sibling|They shared one bed, one coat and one lie about the well.
{her} brother|{her} sister|They agreed never to talk about the father, and talk about nothing else.
{her} old love|{her} old love|It ended over a boat ticket for one.
{her} creditor|{her} debtor|The sum is small, and neither will say it first.
{her} rival in the trade|{her} rival in the trade|Each has a spy in the other's kitchen. It is the same boy.
{her} former comrade|{her} former comrade|They came home from the same war with different stories.
{her} mother-in-law|the one who married {her} child|They are very polite. It is terrible to watch.
{her} teacher|{her} best pupil|One of them has stopped learning.
{her} cousin|{her} cousin|They own a house together, half each, and the stairs are in dispute.
{her} neighbour|{her} neighbour|A tree stands on the border, and it bears fruit every second year.
the one who testified against {hm}|the one {she} testified against|It was true, and that did not help.
{her} partner in one theft|{her} partner in one theft|Each believes that the other has the rest of it.
{her} twin|{her} twin|They have not stood in the same room for twenty years, and people are glad.
the friend who stopped writing|the friend who stopped writing|Both are waiting for an answer.`);
  // ---- what people say. By agenda first, then for everyone
  D.GREET = {
    Helpful: L(`
You look like someone who has been walking uphill. Sit.
Come in, come in. Mind the cat. It minds you.
If you need the way, I have it. If you need supper, that too.
You are not from here. Good. Neither was my husband.
Ask me anything. I will tell you if I am making it up.
Whatever it is, we can start with soup.
Careful, that step bites. Now, what do you need?
There you are. I do not know you, but there you are.
Sit by the fire. The chair remembers everybody.
You have been carrying that for hours. Put it down, nobody bites here before supper.
Hello! We were just saying that nobody ever comes.
Lost? Everybody is, at first. Later one calls it living here.
I can lend you a coat, a spoon or an ear.
That cut wants washing. Do not argue, argue with the cloth.
You must be hungry. If you are not, you will be when you smell it.
What a face! Come in and take it off.
I have ten minutes and one good story. You choose.
Good, a pair of hands. Hold this. Now, what can I do for you?
Come in out of the weather, whatever kind you brought.
You have the look of someone with a question. I collect them.`),
    Hostile: L(`
You have come to the wrong door, and it opens inwards.
I count to five. I am not good at counting.
Say one kind thing and leave.
Your sort was here before. We still find pieces.
Keep your hands where the dog can see them.
You are standing in my light, my way and my patience.
I know your face. I have not decided from where.
Turn around. The road is much nicer from behind.
That is close enough. I can dislike you from there.
Your shadow is on my property.
I have buried nicer people than you, and I liked digging.
Who sent you? Wrong. Try again from further away.
You smell of trouble, and I already have some.
We do not get visitors. We get mistakes.
One more step, and I start calling you by a number.
I will be polite once. That was it.
Look at my hands. Now look at the door. Now choose.
You have a very hittable way of standing there.
Do you see anyone else who smiles? Then stop it.
I hope that you are lost, because the other thing would be worse for you.`),
    Unfriendly: L(`
We are closed. We are always closed to that coat.
If you are selling, no. If you are asking, also no.
You want something. People with that walk always do.
There is a bench outside for this kind of talk.
Make it short. I have a pot on.
I had a good morning until now.
Yes? No. What was the question?
Strangers bring weather. Which kind are you?
Whatever you broke, you are paying for it.
You are letting the cold in, and the cold was here first.
I am busy. This is what busy looks like.
Not another one.
Speak up, or better, speak elsewhere.
Yes, I live here. No, you may not see it.
If it is about the money, he is out. If it is about him, he is out too.
You have until I finish this turnip.
People who smile like that have usually sat on something.
I heard you coming. I was hoping you would go past.
Everything you want is in the next place along.
Say what you want, and then we can both be disappointed.`),
    Neutral: L(`
Morning, or whatever it is by now.
You are blocking the draught. Stay there.
New here? It wears off.
If it is about the goat, the goat is fine.
Yes. Can I help, or are you only looking?
Mind the bucket.
You have mud on you from two different roads.
Good day. That is not a promise.
You again? No, somebody else. You all have the same hat.
If you are here for the view, that was it.
Hm. Tall. Or is it the {shoes}?
Going, or coming? It is all the same to the road.
I was talking to myself. You may join in.
Take a seat, or do not. The seat has no feelings about it.
Quiet today. It was quiet yesterday, too, until it was not.
Do not mind me, I am only counting.
Rain later. That is all I know, and I am proud of it.
Somebody left that there. Step over it, everyone does.
I have seen worse walk in. I have seen better walk out.
You may stand there. It is where people stand.`),
    Greedy: L(`
Welcome. Looking is free, for now.
A guest! And with pockets!
I have what you need. I also have what it costs.
Sit, sit. The chair is included.
Everything here has a price, and I am in a good mood.
You have an honest face. That is ten in the hundred extra.
Tell me your trouble, and I will tell you the sum.
Between friends, half now. Are we friends?
Ah, a face I have not yet sold anything to.
Come closer, the light is free on this side.
You look like someone who pays once, and properly.
Buying, selling, or only touching? Touching is extra.
I just raised my prices. I heard your {shoes}.
Welcome! Here, hold this. Good. You have bought it.
I never haggle. I sigh, and then we agree on my number.
Time is money, so yours is on the table already.
I like you. I like everybody who carries a bag that full.
For you, a special price. It is special to me.
Ask me anything. The first word is free.
A pity about your coat. I have one just like it, without the pity.`),
    Devoted: L(`
It is you. I told them you would come.
Say what you need. I have already said yes.
I kept your place by the fire.
You should not go about without someone behind you. I am behind you.
My door, my table, my brother's {sword}: yours.
I would know those {shoes} anywhere.
They asked about you. I told them nothing, at length.
Sit where I can see that you are eating.
I heard your step, and I knew it from all the others.
They said that you were dead. I kept your supper warm.
Tell me who did that to your sleeve. I only want a name.
I have told my children about you. Half of it is even true.
You are here, so the day is saved. Sit.
I have been practising what I would say. Hello. That was it.
If you need an army, I am one, a small one.
Have my chair. Have my coat. Have an apple.
Wherever you are going, I have already packed.
I wanted to thank you, and then I did not stop for a year.
My house has a {window} on the road for a reason, and the reason is you.
Nobody touches you while I am standing. I am very good at standing.`)
  };
  D.ASK = L(`
I would not ask, but I have asked everybody else.
There is a thing. It is a small thing, with a large thing behind it.
You go places. I need somebody who goes places.
Do not say no until I have finished lying about how easy it is.
How are you with doors? Doors, and what stands behind them.
I can pay. I can also explain, but that takes longer.
Someone has to go, and I have a list of one.
Have you ever done something kind for a bad reason? It works too.
I sleep four hours a night because of this. I would like five.
If I go myself, they will know my face.
You have the look of a person with nothing planned.
Listen first, laugh after. That is all I ask, and then the rest.
It has to be done before the moon turns, and I have bad knees.
I had a friend for this kind of thing. He was good, until he was not.
Suppose, only suppose, that something had been stolen by its owner.
Everybody here knows about it. That is why I am asking you.
It is not dangerous. I say that first, so that you know.
I need a thing done by someone with no cousins in this town.
You could say no. I have a second speech ready for that.
There is a matter of honour, or of money. I forget which came first.
Come closer. Not that close.
I have one chance, and it has just walked in looking tired.
What would you want, for something I should do myself?
My mother always said never to trust strangers. She is why I need one.
You have two hands and no plans. I need exactly that.
I have asked the brave ones. They are all still here, being brave.
What do you know about digging? Forget what you know.
It is a simple errand. The last three said the same.
I want to hire your legs. The rest of you may come along.
Before I begin: how good are you at not being seen?
There is something I should have done nine years ago. Have you eaten?
If somebody asks, we talked about cheese. Now, about the other thing.
I will say it once, quickly, and then I will deny it.
You could make an old fool very happy, or a young one very sorry.
I am not begging. I am sitting down while I speak, that is all.
Would you carry something for me, and not shake it?
I have written it down, in case I lose my nerve. I have lost the note.
Every night I hear it. You would do me a kindness if you heard it too.
I need someone who looks harmless. Do not take that badly.
Let me tell you a story with a hole in it. You are the hole.
I have the money, the {map} and a bad feeling. You may have all three.
My brother-in-law says it cannot be done. That is reason enough.
It is a matter of one door. Behind the door it gets longer.
Do you believe in luck? Good. Neither does it.
How would you like to be owed something by someone who pays?
I would trust you with my life. This is more important.
There are people who would do it for nothing. I do not trust those.
You walked in, and the dog did not bark. I take that as a sign.
I made a mistake, and it has learnt to walk.
There is an easy way, which is wrong, and then there is you.
Have you got a minute? It will take a week.
I want something stolen back. It is not stealing the second time.
Nobody must know. I have told only four people.
If you see the thing I am going to describe, do not touch it. Bring it.
I need a witness, a porter and somebody to blame. You are three people, I can see it.
You remind me of someone who said yes.
I have tried prayer, and I have tried a ladder.
I shall be honest. It is a new thing for me, so be patient.
Do you see that hill? It is behind that hill. It is always behind that hill.
Some things one can only ask of a stranger. Sit closer.`);
  D.REFUSE = L(`
No. And the next answer costs you a drink.
I would rather swallow the {key}.
Ask me in spring. Ask somebody else in spring.
That is a very good question, and it can stay one.
I did not hear that, and you did not say it.
You are nice. The answer is no, nicely.
Not for {coin}, not for love, perhaps for a horse.
My mouth is shut. See? It is shut.
I promised, and I only have the one promise.
If I tell you, I have to move house again.
No. I have children, and they have a mother with sense.
You want a braver person. They lived next door.
I know nothing. I have worked hard for that.
The last one who asked is a scarecrow now. It is a good job, he says.
No. But do ask me something else, I like the company.
There is a word for that, and the word is no.
Half the town would tell you. I am the other half.
My answer is in the way I am holding this door.
Try the truth on somebody else. I have just eaten.
Shall we both pretend it is raining?
I have said too much already, and I have said nothing.
You ask like a {guard}. Go and practise.
No, no, and the third one is for later.
When it is over, I will tell you everything. That is a no.
That is locked, that is private, and that is my foot.
If I say yes, I shall have to explain it to my mother.
Not today. Today has been used up.
I am very fond of my fingers.
You have come to the right person and got the wrong answer.
I would help you, but I like it here.
Even the dog has shut its mouth.
Go on asking. I have wood to chop, I hear better when I chop.
You are the second one this week. The first one is still running.
I will forget that you asked, if you forget that I blinked.
What is it worth to you? No. It is worth more to me.
There are questions that sleep, and we walk softly round them.
I could tell you, and then we would both know, and then what?
My price is a quiet life, and you cannot pay it.
No. I say it kindly, because you look tired.
That name is not said in this house. It sours the milk.
I am a small person with a small secret, and I need all of it.
Shall I say no slowly, so that it lasts you the whole way home?
You have nice manners. They are not a {key}.
I would, if it were mine. I would not, even then.
Come back when I am dead. Knock first.
Do I look like somebody who knows? I practise not to.
Oh, that. No, no. That was never here, and it is staying here.
I have been asked by better people, with worse weapons.
Take a biscuit. That is all you are taking.
They told me you would come, and they told me what to say. No.
It would be a pleasure, and it would be my last one.
Ask the river. It has more to say, and it is leaving.
I have a good memory, and I use it to forget such things.
You are pushing at a wall and calling it a door.
Is that a threat or a question? I refuse both.
My lips say no, and the rest of me is already behind the counter.
Everybody has one thing they do not sell. You have found mine.
I like you. That is why you are leaving now, and by the front.
Let us talk about your {shoes} instead. They are a pity.
No, and I shall be saying so to everyone who asks what you wanted.`);
  D.THANK = L(`
I had a speech for this. I have lost it. Take the bread.
You did it. I had already chosen the flowers for you.
If anyone asks, I never doubted. If you ask, I did.
I owe you. Do not wave it away, I am keeping count.
Well. Well! Sit down before I cry on the wrong person.
Nobody has done that for me since the war, and he wanted my boots.
That is the best thing that ever came in through this door.
Thank you. I say it once a year, so enjoy it.
You are eating here tonight, and that is not a question.
You kept your word. We should put up a sign.
I shall name a goat after you. A good one.
There. Now I can hate you a little less than the others.
My house has a new rule: you do not knock.
I will tell my children. I will have some, and tell them.
You look terrible. You were wonderful. Drink this.
Remember this face. It opens doors in three towns.
I was wrong about you, and I would like it to stay between us.
Next time you need something, ask me first and them never.
I have nothing that is worth it, so have the second-best thing.
You make it look easy. Please do not teach the others.
So it can be done. I shall have to stop saying that it cannot.
I made you a pie. It has your name on it, and no meat, just in case.
You came back! They all said you would not, and I took their bets.
I did not know my shoulders could come down this far.
Tell me the whole thing, and leave out the part where it hurts.
If you are ever in prison, I bake.
I have been rude to you in my head for a week. I take it all back.
There are three words I never say. You have earned one of them.
You may call me by my first name. My sister still cannot.
Now I can go to the market with my face uncovered.
I had planned what to say if you failed. It was very moving.
Here is my hand. Do not look at the state of it.
The children want to touch your sleeve. Would you mind?
I shall sleep tonight, like a stone, like two stones.
I thought good people had gone out of fashion.
Keep the change. Keep the bag. Keep my coat, it is cold where you go.
You have made an enemy of somebody today, and a relative of me.
I will light a {candle} for you, a long one.
My father would have liked you. He liked nobody, so you see.
It is done? Really done? Say it again, a little slower.
I would dance, if my knee and my husband were both elsewhere.
Whatever they say about you from now on, they will say it outside.
Everything in this house is yours, except the cat, who decides for herself.
I will pay you, and then I will still owe you. It is very annoying.
You did it, and you did it kindly. That is two things.
Well, there goes my excuse for being miserable.
I shall tell it better than it was. You will be taller.
Let me look at you. Yes. I shall know you again in the dark.
You have no idea what you have done. It is wonderful.
We will name the calf after you, or the bridge, whichever comes first.
I would like to be useful to you once. Please have a small disaster.
My hands are empty, so take my word. It is still good in this town.
That thing has sat on my chest for years, and you just picked it up.
The soup is on, the door is off, and you live here now.
Stay until morning. Somebody should be awake for you, for once.
You were the last person I asked. I am going to start with the last from now on.
Do not say it was nothing. I know what it was.
Thank you. There, it did not hurt at all.
I owe you a story, a supper and a very large favour.
Go and rest. I will sit at the door, and nobody will wake you.`);
  D.LIE = L(`
Never heard of it. What was the name of that place I have never heard of?
I was asleep. Everyone will tell you, I told them to.
It was like that when I got here.
That? That is my cousin's. I have several cousins.
Of course I paid. You may ask the man, if you can find him.
I would tell you if I knew. I would be running, too.
There is nothing in the {cellar}. That is why it is locked.
You must mean the other one. We look alike from behind.
It is only a scratch. It is only somebody else's scratch.
Everybody was very fond of him, up to the end.
I do not even like money.
She left of her own free will, and quickly, and at night.
There was a noise, yes. It was the good kind.
I threw it away. You may look, but please not there.
We were playing cards. All of us. With one card.
I have no enemies. I had one, but he moved.
It is an old family custom. It started last week.
I signed it without reading. I read it without signing. One of the two.
The dog did that, and the dog feels bad about it.
Look at me. Is this the face of someone with a tunnel?
He gave it to me. He was very generous when I found him.
I only hold the bag. I have never asked the bag anything.
You can trust me. I have written that down somewhere.
There is no plan. If there were a plan, it would be going better.
I sold it to a man with a beard, or a woman with a scarf.
What a strange question to ask someone who has never been there.
We are only friends. Friends who do not speak, and meet at night.
I found it. It was lying in somebody's pocket.
Those are paint stains. I paint. I only use red.
It was dark, I was not there, and he started it.
The {ledger} is quite correct. It is the money that is wrong.
I have never seen this person before, and she still owes me for the horse.
I came by it honestly, through a window.
There were four of us, and I am the other three.
My hands always shake. It is a family thing. We are a nervous family.
He went to visit his aunt. He took no bag, no coat and no head for heights.
It fell on him. It fell on him twice.
I was only holding the {rope}. Somebody has to hold a {rope}.
That noise? The house is old. It coughs, and it says "help".
I forgot. I forget every year, on the same day.
Why would I burn my own barn, a week after I had paid for the hay?
You can search the whole place. Start upstairs, and take your time.
I would never. I did, once, and I would never.
No, I have not moved the stone. What stone? It is where it was.
I am terrible at lying. Ask anyone who has believed me.
I heard that they have left the country, and that they are very happy there.
It was a gift from a dear friend, whose name I am just about to remember.
You have mistaken me for my brother. He is dead, and also abroad.
That door leads nowhere. It is a decoration. Do not lift the latch.
I shut the gate. I remember it well, because it was open afterwards.
We buried it because it was tired.
I was with my wife. She will be surprised to hear it.
If I were guilty, would I have made this face?
I signed that for a joke, and I am still laughing.
There is no such place, and the food there is awful.
I have told you all that I know, and some of it more than once.
My word is as good as gold, and I have no gold.
The tracks stop here because that is where he learnt to fly.
Of course it is my real name. I chose it myself.
I have nothing to hide. That is why I have built such a big fence.`);
  // ==================================================================== THINGS
  // First | Arcanus | Cyberverse | kind | words the player may use for it. Slot 0 of a deep place = r (relic, tool, jewel, weapon), 1 = d (written), 2 = c (a cure), 3 = b (alive)
  D.THINGS = C(`
bone peg|key|key card|r|key open door
drinking horn|cup|cup|r|cup drink
bone ring|ring|ring|r|ring finger
antler crown|crown|chain of office|r|crown gold
flint knife|dagger|knife|r|knife blade
carved mask|mask|mask|r|mask face
drum|horn|siren|r|horn sound
necklace of teeth|necklace|necklace|r|necklace neck
painted shield|shield|riot shield|r|shield
small idol|idol|idol|r|idol statue god
spear head|{sword} hilt|{sword} grip|r|weapon hilt
polished shell|mirror|mirror|r|mirror glass
wooden leg|wooden leg|steel leg|r|leg
child's rattle|music box|music box|r|music toy
stone seal|seal|code stamp|r|seal stamp
weighing stone|pair of scales|test scale|r|scales weight
blue bead|blue jewel|blue jewel|r|jewel stone bead
bone flute|flute|flute|r|flute music
golden fish hook|compass|compass|r|compass way
bride's belt|wedding belt|wedding belt|r|belt bride
straw doll|doll|doll|r|doll toy
grinding stone|clockwork heart|spare heart|r|heart machine
way hide|map|map|d|map paper way
tally stick|ledger|account file|d|ledger debts book
knotted cord|letter|message chip|d|letter message
story hide|diary|diary|d|diary book
sworn cord|will|will|d|will testament
painted bark|portrait|portrait|d|portrait picture
bark list|list of names|list of names|d|list names
marriage cord|marriage contract|marriage contract|d|contract marriage
song stick|sheet of music|recording|d|song music
birth clay|birth record|birth record|d|birth record
bone curse|sealed order|sealed order|d|order seal
sand plan|building plan|floor plan|d|plan building
black moss|black moss|black moss|c|moss cure medicine
gourd of oil|bottle of oil|bottle of oil|c|oil bottle medicine
bitter root|bitter root|bitter root|c|root cure
red mushroom|red mushroom|red mushroom|c|mushroom cure
salt lick|deep salt|deep salt|c|salt cure
jar of ash|jar of ash|jar of ash|c|ash jar
snow flower|snow flower|snow flower|c|flower cure
cave honey|black honey|black honey|c|honey
pouch of seeds|pouch of seeds|pouch of seeds|c|seeds
goat|goat|goat|b|goat animal
singing bird|singing bird|singing bird|b|bird
snake|snake|snake|b|snake
dog|dog|dog|b|dog
cat|cat|cat|b|cat
crow|crow|crow|b|crow bird
hen|hen|hen|b|hen bird
bear cub|bear cub|bear cub|b|bear cub
moss calf|moss calf|moss calf|b|calf cow
big egg|big egg|big egg|b|egg`);
  D.THING_ADJ = L(`
crooked
grey
cracked
heavy
red
silver
small
mended
black
half-burnt
polished
green
unlucky
second-best
patient
warm
salt-eaten
yellow
nameless
borrowed
double
dull
bitten
striped
tarred
gilded
white
left-handed
stolen
drowned`);
  D.BEAST_ADJ = L(`
grey
one-eyed
patient
small
black
unlucky
polite
striped
stolen
borrowed
lame
loud
silent
left-handed
white
two-tailed`);
  D.CURE_ADJ = L(`
forbidden
last
sleeping
nine-year
stolen
borrowed
nameless
unlucky
patient
second-best
cold
small
lonely
widow's
silver
grey
old
slow
hermit's
singing
moonlit`);
  D.THING_LOOK = L(`
It is lighter than it looks, and it looks light.
Someone has wrapped it in blue cloth, and tied the cloth too well.
There is a tooth mark on it, a small one.
It smells faintly of smoke, wherever it is kept.
A letter is scratched into the underside, and scratched out again.
It is warm on one side, whichever side you turn to the fire.
One part of it is newer than the rest and tries not to show it.
It is ugly in a way that somebody took trouble over.
It fits the hand of a left-handed person exactly.
It has been dropped once, from high up, and mended with love.
There is dried wax on it, and in the wax a hair.
It makes a small sound when nobody touches it.
Everybody who sees it says that they thought it would be bigger.
Its shadow is a little late.
It has {num} notches on the edge, and room for one more.
It is clean. Everything around it was dirty, and it is clean.
It weighs more in the evening.
The back is worn smooth by a thumb.
It has been painted over, and the old colour shows at the corners.
Dogs do not like it. Cats sit on it.`);

  // ==================================================================== JOBS AND STORIES
  // what somebody wants. key | target: R D C B a thing in a deep place (relic, written, cure, beast), H a thing another person has, P a person, L a deep place, S a settlement, F a power | kind of job | verb
  // | the want in a sentence | three reasons that bite, parted by ;
  D.WANTS = C(`
heirloom|R|recovery|get back|{G} wants {O} back, which was lost at {P}.|{She} sold it for medicine, and the one it was for died anyway.;The brother says {she} stole it. Finding it would end nine years of silent dinners.;It is the only thing in the house that was ever {hers}.
bribe|R|recovery|lay hands on|{G} needs {O} from {P}. It will buy a man out of a {cell}.|The man took the blame for something {she} did.;The one with the {key}s collects such things and does not collect {coin}.;They hang him at the new moon, and he still thinks it is a mistake.
bride|R|recovery|bring home|{G} needs {O} from {P} before a wedding.|Without it the other family will not come, and they have the only priest.;{She} told everyone it was in the box. The box is empty.;The other suitor has a boat and all his teeth.
collector|R|recovery|own|{G} has to have {O}. It lies in {P}.|{She} has the other eleven, and an empty hook on the wall that keeps {hm} awake.;{She} promised it to a buyer who does not take bad news.;{She} once had it in {her} hand and was too honest. It has bothered {hm} since.
undo|R|elimination|destroy|{G} wants {O} broken in pieces, there, in {P}.|Everyone who has owned it has buried a child, and {her} name is next in the {ledger}.;{She} made it. It does what it was made for, and {she} was young.;As long as it is whole, {H} can prove who the land belongs to.
lure|R|recovery|use as bait|{G} wants {O} from {P}. It will bring a thief out of hiding.|The thief took {her} sister's name and has been living very well in it.;Everybody says the thief is dead. The thief sends flowers.;The thief is {her} father, and there is one thing {he2} never could leave alone.
proof|D|investigation|find|{G} needs {O}. The last one who had it went into {P}.|It proves that the hanged man was innocent, and that {T} knew.;Without it {her} house belongs to {H} at the end of the month.;It says who {her} mother was. {Her} aunt says it is better not to know.
will|D|recovery|find|{G} looks for {O}. An old aunt hid it in {P}.|Nineteen cousins are looking too, and two of them have stopped being polite.;The aunt was not mad. She was the only one who counted.;There is a line in it about {hm}. {She} has heard three versions.
forgery|D|elimination|make vanish|{G} wants {O} out of {P} and into a {fire}.|{She} signed it at sixteen, for bread. Now somebody has read it.;It has {her} handwriting and somebody else's crime.;If {F} find it first, half the {street} has to move at night.
truth|D|investigation|read|{G} wants to read {O} once before {she} dies. It lies in {P}.|{She} has told the story for forty years and has begun to doubt it.;The {healer} says there is time until the first snow.;{She} does not want it explained. {She} wants it read out loud, by someone with no reason to lie.
debtbook|D|recovery|steal|{G} wants {O} out of {P}. {H} must not see it first.|It holds the debts of the whole {street}, and one of them is a daughter.;{She} can pay. That is the trouble: then they will ask with what.;It lists who paid for the fire. {G} thinks {she} knows the name already.
cure|C|recovery|bring|{G} needs {O} from {P}, and soon.|The child is six and has started to be polite, which is a bad sign.;Half the {street} coughs in the same rhythm now.;{She} gave the sick man the wrong bottle, and only {she} knows that.
taste|C|recovery|taste once more|{G} would give a year for {O}. It is found only in {P}.|{Her} husband has forgotten everyone. {She} thinks he may remember that.;The {lord} eats here at the full moon, and was promised it.;{She} had it once as a child, on the last day when everyone was alive.
beast|B|recovery|catch alive|{G} wants {O} from {P}, alive and in a good mood.|{She} has sold it already, and spent the money, and it was a lot of money.;It is the last one. {She} ate the one before, and has not forgiven {hm}self.;The children in {T} have drawn it every day since it ran.
poison|C|investigation|get before anyone else|{G} wants {O} from {P}. It can cure, and it can do the other thing.|Someone has ordered it from {H}. {G} knows whose soup it is for.;{She} did the other thing once. {She} would like to do the first.;Two people in {T} are ill, and there is enough for one.
swindle|H|recovery|win back|{G} wants {O} back from {H}.|{She} lost it at dice, to a hand with six fingers and five of them busy.;It was a loan. It was a loan for a week, nine years ago.;{She} does not even like it. But every evening {H} walks past with it.
swap|H|recovery|swap for a copy|{G} wants {O}, and wants {H} not to notice.|{H} means to give it to the {lord}, and then there will be a war about it.;{She} has the copy ready. It took {hm} two winters and one eye.;If {H} knew what it opened, {hshe} would never sleep again.
gift|H|negotiation|be given|{G} wants {H} to hand over {O} freely.|Stolen, it is worthless. It has to be given, and they have not spoken since the funeral.;{She} could have taken it many times. {She} wants to be offered it.;It is a sort of apology, and {H} is the one who owes it.
pawn|H|recovery|get out of pawn|{H} has {O}. {G} has one week left on the ticket.|It is not {hers} to pawn. The owner comes home on the next boat.;It has something inside. {H} has not found the catch yet.;{She} pawned it to pay a {guard}, and the {guard} wants paying again.
find|P|investigation|find|{G} looks for {H}, who left {T} without a word.|{She} has the money now. {She} did not have it then, and said a terrible thing.;Everyone says {hshe} is dead. Somebody pays for flowers on an empty grave.;{H} is the only one who saw who opened the gate.
warn|P|protection|warn|Somebody has to warn {H}, and {G} is being watched.|There is a price on {H}. {G} wrote it down for {F}, with a steady hand.;{She} heard it through a wall, and the wall belongs to {F}.;The last warning reached the wrong person, who is now also in danger.
marry|P|negotiation|win over|{G} wants {H} to hear one question from someone who can pronounce it.|{She} asked once, and a horse sneezed, and everybody laughed.;{Her} family wants a no, in writing. {She} wants a yes, out loud.;They were promised as children, and only one of them still has the ribbon.
testify|P|negotiation|make talk|{G} needs {H} to say in public what {hshe} saw.|A man sits in a {cell} for it, and he is growing used to it.;{H} was paid to forget, and is an honest person who keeps a bargain.;Without {H} it is one word against another, and the other owns the court.
bringhome|P|protection|bring home|{G} wants {H} back in {T} before the feast.|The old man asks every evening, and every evening {she} invents a letter.;There is a chair, there is a plate, and the {lord} has begun to use both.;{She} sent {hhm} away. It was the right thing, and it was a mistake.
rivalry|P|elimination|ruin|{G} wants {H} out of business, out of town, and out of breath.|{H} sells the same thing at half the price, and it is the same thing. It is stolen.;{H} told the truth about {hm} once, in front of the whole market.;One of them has to go, and {G} has just paid for a new roof.
forgive|P|negotiation|be forgiven by|{G} wants {H} to take {her} hand once, before witnesses.|{She} left the gate open that night. {She} has said it to everybody but {H}.;{She} cannot sleep, and has tried everything else, including sleeping.;The {priest} says it does not count unless {H} knows what for.
duel|P|protection|get out of a fight with|{G} has to fight {H} at dawn in three days, and would rather not.|It was about a word, and neither of them knows what it means.;{She} has never held a {sword}, and {H} has never put one down.;Whoever wins, {T} will not forgive it. It is that kind of duel.
close|L|elimination|close for good|{G} wants {P} shut, so that it stays shut.|Something comes up from it at night, and it knows the names of the children.;{Her} two sons went in for a dare, and one of them came back, and is very quiet.;{She} opened it. It took {hm} one afternoon, a crowbar and no sense at all.
claim|L|investigation|own by law|{G} wants to claim {P}, and somebody has to sleep there once.|The law says one night, from dusk to dawn. Four have tried.;If {she} does not, {F} will, and they have already sent the paint.;It was {her} grandfather's. He lost it on a card, and the card was marked.
hide|L|protection|hide something in|{G} needs a thing put into {P}, and no questions.|It ticks. It has always ticked. Lately it ticks faster.;Three people know that {she} has it, and two of them are now very rich.;It must be where no honest person goes, and {she} knows only honest people.
map|L|investigation|have mapped|{G} pays for a true drawing of {P}, room by room.|The old drawing cost four lives. It has a room too many.;{She} says it is for a book. {She} cannot write.;{H} has a drawing as well, and one of the two is a trap.
rescue|L|recovery|get someone out of|Someone from {T} went into {P}, and {G} hears knocking.|{She} dared him. It was a joke, and there was {ale}.;The others say it is the wind. The wind does not knock in fours.;There is air for a while. Then there is not.
bury|L|recovery|bury someone in|{G} has a {coffin} that has to go to {P}.|It was a promise, and the dead woman keeps {hm} to it, mostly at night.;Every other graveyard has refused, and one of them sent it back.;The {coffin} is lighter than it should be, and {G} looks away when you say so.
feed|S|protection|bring food to|{G} wants {num} {wagons} of grain to reach {P}. {F} must not hear a word of it.|They are hungry there, and {F} say they are not.;{She} grew up there, on somebody else's grain.;The last {caravan} arrived empty, and the drivers had new boots.
peace|S|negotiation|make peace with|{G} wants {T} and {P} to stop, before the shepherds are used up.|It began with a pig. The pig is long dead, and so are eleven people.;{Her} husband is from there, and has to sleep in the middle.;Both sides are tired, and each waits for the other to say so.
escape|S|escape|get out of|{G} has to leave {T} tonight and be in {P} by the weekend.|{She} told the truth at a dinner where nobody had asked for it.;They count the houses tomorrow, and {hers} has one person too many.;{She} won, and {she} was supposed to lose.
infect|S|investigation|learn about|{G} wants to know why nobody has come from {P} in a month.|{Her} daughter lives there and writes every week. The letters still come. The hand is wrong.;The road is open, the smoke goes up, and every traveller turns round at the last hill.;{She} sent two people to look. They came back happy, and that worries {hm}.
join|F|negotiation|be let into|{G} wants to be taken in by {F}.|{Her} brother went in and came out as somebody else. {She} wants to know through which door.;They feed people. It is not more noble than that.;They have {her} name on a list, and {she} would rather be on the other list.
leave|F|escape|get free of|{G} wants to leave {F}. Nobody ever has.|{She} was asked to do one thing too many, and it had a face.;{She} signed for seven years, and the paper says seventy, in a different ink.;Everyone who left sent a postcard. The cards are all in the same hand.
expose|F|investigation|show up|{G} wants everyone to see what {F} do at {P}.|{She} carried the sacks. {She} did not ask, and the sacks moved.;The {herald} who tried it is now their {herald}.;{She} has proof, and nobody in {T} who can afford to look at it.
revenge|F|elimination|hurt|{G} wants {F} to lose something {pov} would miss.|They took the {house}, the name on the door and the door.;They said sorry. They sent a man with a list to say it.;It will not bring anyone back, and {she} has done that sum many times.
serve|F|protection|protect|{G} wants {F} kept from walking into {P}.|It is a trap, and {she} built part of it.;Her son is with them, in the first row, where they put the sons.;They are bad, and what comes after them is worse, and {she} has met it.`);

  // what stands in the way: D a deep place, S a place where people live, H a person, F a power, A any | the sentence | how : score : way | how : score : way | what it goes with:
  // d a thing in a deep place, l a deep place, h a thing somebody has, p a person, s a place where people live, f a power, * anything
  // sentence | how : score : way | how : score : way
  D.OBSTACLES = C(`
D|The way in belongs to a beast with a routine, and it has noticed that people are slow.|patience:Awareness:Watch it for a night. It drinks at the same hour, and is gone for as long as a meal.|force:Strength:Meet it in the narrow part, where its size works for you.|dl
D|The door has a {lock} with no hole, and a bowl of dry earth beside it.|wits:Insight:Water the earth. The {lock} is a plant, and it is thirsty.|force:Strength:Take the hinges. Whoever built the door was proud only of the {lock}.|dl
D|Half of it is under water, and the half that matters is that half.|craft:Stamina:Dive with a stone for weight and a {bucket} of air. Go twice, never three times.|patience:Insight:Find where the water comes in, and give it another way to go.|dl
D|Somebody else got there first, is still in there, and has stopped answering.|words:Charisma:Call out a name, any name. Frightened people correct you.|stealth:Agility:Go in without a light, and listen for the one who has one.|dl
D|The floor is a lid, and it knows what a person weighs.|craft:Agility:Cross on the beams, along the wall, with your pack on a {rope} behind you.|wits:Insight:Put a sack of the right weight on it first, and walk in after the noise.|dl
D|The air in the lower part puts people to sleep, and then nobody wakes them.|craft:Insight:Carry a small flame low. Where it goes out, you turn round.|patience:Resilience:Hold your breath in stages, from gap to gap in the wall.|dl
D|The {guards} at the entrance are paid well, and they have been told your description.|words:Charisma:Tell them that you are the one bringing the description.|trade:Fortune:Learn whose pay is late, and be early with it.|dls
D|There is one way in, and it closes behind you until sunrise.|patience:Stamina:Take food, take light, and let it close. Look around at your leisure.|craft:Insight:Wedge it with something the stone cannot chew.|dl
D|It moves. The rooms are not where they were for the last visitor.|wits:Insight:Mark the doors, not the rooms. The doors stay.|craft:Awareness:Follow the draught. It cannot be moved.|dl
D|The dead there were promised rest, and they take it seriously.|words:Conviction:Say who you are, why you came, and when you will leave. Then keep to it.|stealth:Agility:Walk where the dust is thick. They only watch the path.|dl
D|The ground around it belongs to {F}, down to the blackberries.|trade:Charisma:Ask for the blackberries. Pay for a season, and carry a basket.|stealth:Agility:Come over the back at the change of the {guards}, when both of them are complaining.|dls
D|A child lives there alone, and is very good at it.|words:Charisma:Bring food. Eat some first. Ask nothing until the second day.|patience:Awareness:Leave something each evening, and see what is left for you.|dl
D|Every {lantern} goes out at the third turn, always at the third.|craft:Awareness:Leave the light there and count your steps, with a hand on the wall.|odd:Resilience:Close your eyes before the turn. What waits there works only on people who look.|dl
H|{H} never lets it out of {hher} sight, and sleeps badly.|patience:Awareness:Find out what {hshe} does on the one night when {hshe} sleeps well.|words:Charisma:Offer {hhm} something better to worry about.|hp
H|{H} does not talk to strangers, and has begun to doubt friends.|words:Charisma:Bring news from someone {hshe} misses. It has to be true.|trade:Insight:Work for {hhm} for three days, and say little.|hp
H|{H} is under the protection of {F}, and enjoys it.|wits:Insight:Give {F} a reason to be embarrassed by {hhm}.|force:Strength:Be there on the road, where protection is one tired man with a {sword}.|hp
H|{H} thinks that you are someone else, and has prepared for that person.|words:Charisma:Be that person for an evening. It pays, and it hurts.|wits:Insight:Find the real one and bring them along.|hp
H|{H} is ill, and there is a line of people at the bed who all want something.|craft:Insight:Do what the others do not: open the window, change the water, sit down.|patience:Resilience:Outlast the cousins. They have dinner at seven.|hp
H|{H} swore an oath about it, on something that matters.|wits:Insight:Read the oath word for word. It says nothing about you.|words:Conviction:Give {hhm} a way to keep the oath and still do it.|hp
H|{H} wants a price that nobody can pay in {coin}.|trade:Charisma:Ask what it was for. Offer that instead.|words:Conviction:Tell {hhm} the worst thing you did for the same reason.|hp
H|{H} has a dog, two brothers and a temper, in that order of danger.|craft:Awareness:Make friends with the dog. The brothers follow the dog.|force:Strength:Take on the bigger brother in the yard, before witnesses, and help him up.|hp
H|{H} left this morning, and only the neighbour knows the road.|words:Charisma:Let the neighbour tell you everything else first.|craft:Awareness:Follow the {wagon}: one wheel is mended, and it writes in the mud.|hp
H|{H} is loved by the whole town, and rightly so.|words:Charisma:Tell {hhm} the truth in a room without the town.|patience:Insight:Stay until you hear the one voice that does not join in.|hp
F|Everyone who knows something about it works for {F} now.|trade:Fortune:Find the one they passed over, and buy {hm3} a drink and a chair.|stealth:Agility:Join for a week. They always need someone to carry things.|f
F|{F} have a list. Somebody has already read your name aloud from it.|wits:Insight:Get your name on a second list. Two lists never agree.|force:Conviction:Walk in at the front and ask about it. It has never happened to them.|f
F|There is a password, and it changes with the moon.|craft:Awareness:Listen to the washerwomen. They have to get in as well.|wits:Insight:Ask the last {guard} for the new one, angrily, as if he were late with it.|f
F|The one who gives the orders has never been seen by the ones who take them.|wits:Charisma:Send an order. Keep it short and unfair, and they will believe it.|patience:Awareness:Follow the food. Someone up there eats.|f
F|They have a good reason. That is what makes it hard.|words:Conviction:Say their reason better than they do, and then say the price.|trade:Charisma:Offer them the same thing with less blood on it.|f
A|There are only {num} days, and everybody else has known about it for a month.|craft:Stamina:Go at once and sleep there. The others are still packing.|trade:Fortune:Let them go first, and buy it from whoever comes back.|*
A|{G} has sent somebody before you, and did not mention it.|wits:Insight:Look for the tracks of one person who was sure of the way.|words:Charisma:Ask {G} for the name, and wait until {she} has finished with the cat.|*
A|The {guards} of {T} have been told to turn you back at every gate.|stealth:Agility:Go out as laundry.|words:Charisma:Have yourself arrested by the lazy one, and transferred.|*
A|A second party wants the same thing, and they are nicer than you.|trade:Charisma:Share the work, and decide about the end at the end.|stealth:Agility:Travel behind them. They open doors beautifully.|*
A|The one road goes past people who shoot first and are sorry after.|words:Charisma:Come singing. Nobody sneaks up singing.|craft:Awareness:Go by the stream bed, at noon, when they eat.|*
A|It rains, it will go on raining, and the last bridge has gone to look for the sea.|craft:Strength:Build a crossing from what is left of the bridge.|patience:Stamina:Walk round by the hills. It takes two days, and nobody expects you from there.|*
S|{P} has shut its gates, and nobody there will say against whom.|words:Charisma:Shout up that you have come about the wedding. There is always one.|craft:Strength:Climb where the {wall} was mended in a hurry.|s
S|Half of {P} wants it and half does not, and both halves are armed.|words:Charisma:Eat with one half at noon and with the other at night.|wits:Insight:Find the two families with children on both sides.|s
S|They remember in {P} what happened the last time, and you look like him.|words:Conviction:Say that you do look like him, and ask what he did.|patience:Resilience:Work there for three days without a word about it.|s
S|{F} count everyone who goes in or out of {P}.|stealth:Agility:Go in as two people and come out as one.|trade:Fortune:Pay the one who counts. He is bad at numbers, and ashamed of it.|s
S|There is a feast in {P}. Nobody there will do anything until it is over.|patience:Stamina:Dance. Keep dancing. Around dawn people agree to things.|words:Charisma:Give the speech that nobody else wanted to give.|s
S|The road into {P} has been moved, and only the people there know where to.|craft:Awareness:Follow the washing. Somebody has to bring it home.|wits:Insight:Stand still and look lost. They send a child for you.|s`);

  // the job a power gives: a step of its plan needs somebody nobody knows
  D.ERRANDS = L(`
{Gt} needs a stranger at {P}. {F} must never have seen you.
{Gt} wants something done at {P}. {She} will have been elsewhere.
{Gt} offers work at {P}, and calls it an errand.
{Gt} wants {P} made ready. {F} must not hear of it.
{Gt} asks for a small service at {P}. {She} says "small" twice.
Somebody has to stand at {P} and look bored, says {Gt}.
{Gt} pays for a pair of eyes at {P}. {She} pays more for a shut mouth.
{Gt} wants news of {F} from {P}. {She} knows it already. {She} wants to hear it said.`);

  // a third way that comes with the kind of target
  D.WAYS = C(`
dl|force:Strength|Walk in at the front with a light and a loud voice, and deal with what answers.
dl|craft:Awareness|Look for the way that the builders used. Builders hate carrying things up stairs.
dl|stealth:Agility|Go in behind someone else's noise. A storm will do.
dl|trade:Charisma|Hire the last person who came out. Pay {hm3} not to come along, only to draw.
d|patience:Resilience|Wait in {T} until somebody carries it out for you, then be very polite.
dl|wits:Insight|Ask who still brings food there. The food knows the way.
s|words:Charisma|Find the one person in {P} whom everybody visits, and visit {hm3} first.
s|trade:Fortune|Bring the thing that {P} is short of. There is always one thing.
s|patience:Awareness|Sit by the well in {P} for a day. They get used to you.
s|wits:Insight|Let {P} believe that it was planned there.
s|craft:Stamina|Go round by the fields at night, and come in with the goats.
s|force:Conviction|Stand in the middle of {P} and say aloud what you came for. Do not sit down.
hp|words:Charisma|Ask. Almost nobody has tried simply asking.
h|trade:Charisma|Do the thing {H} needs, which is not a small one, and be paid with this.
h|stealth:Agility|Be in the {house} while {H} is at the feast, and out before the singing.
hp|force:Strength|Make it plain that you will not go away, and that you are heavy.
h|wits:Insight|Let {H} hear that it is about to be stolen. {HShe} will show you where it is.
hp|patience:Awareness|Take a room across the {street}. In a week you will know when.
p|words:Conviction|Say it once, plainly, and then be quiet for as long as it takes.
p|trade:Charisma|Help {H} with the work until evening. People talk with their hands full.
p|wits:Insight|Ask {H} about something else, twice. The third answer is the one you came for.
f|words:Conviction|Go to the lowest rank and ask what they think of it. They are never asked.
f|wits:Insight|Play {F} against {E}. They want to believe the worst of each other.
f|force:Strength|Take their {wagons} on the road, three times. The third time they will talk.
f|trade:Charisma|Make them an offer that looks like their own idea.
f|stealth:Agility|Read the {letters} before they do. They go by way of {T}.
f|patience:Awareness|Wait for the day they are paid. Look who is not.
dl|craft:Stamina|Climb down at the back, where the wind has been working on the stone for years.
dl|words:Conviction|Shout down that you are coming, and say your name. Some things only want to be asked.
dl|patience:Awareness|Sit at the entrance until you know the sounds. Then the wrong one stands out.
dl|wits:Fortune|Buy two {map}s of it, from two liars. Go where they disagree.
dl|stealth:Awareness|Follow what lives there, at a distance, on its way home.
dl|craft:Strength|Dig in from the side, at a spot where nobody would.
dl|trade:Insight|Swap tales with the goat children. They have been in deeper than they admit.
dl|force:Stamina|Smoke it out, and be standing at the right hole.
d|wits:Charisma|Tell everyone that you have it already, and see who runs to look.
d|trade:Fortune|Borrow a tame rat, and a very long string.
l|wits:Awareness|Read what is scratched beside the way in. Read the rude part too.
s|words:Conviction|Speak in {P}, once, and leave before anybody can thank you.
s|trade:Charisma|Buy a round in {P}. Buy a second one, and let them talk.
s|stealth:Agility|Arrive in {P} with the market {wagons}, under the onions.
s|patience:Stamina|Help with the harvest in {P}. Nobody lies to a person with the same blisters.
s|wits:Awareness|Look for the door in {P} at which nobody ever knocks. Knock.
s|craft:Insight|Mend something in {P} that has been broken for years, and ask afterwards.
hp|words:Insight|Let {H} talk first, for as long as it takes. Then you know what to say.
hp|craft:Awareness|Learn where {H} goes on the last day of the week, and be there already.
hp|trade:Fortune|Win a bet against {H}, and ask for this instead of the money.
h|stealth:Awareness|Sit down beside {H} on the bench. Get up with more than you sat down with.
h|words:Conviction|Tell {H} whose it is, and what it cost. Then hold out your hand.
h|craft:Insight|Have a good copy made, and leave the copy in the same dust.
h|force:Agility|Take it and run. The way out is narrow, and you have counted the steps.
p|wits:Charisma|Let {H} hear it from somebody whom {hshe} trusts. Choose that somebody well.
p|craft:Stamina|Walk with {H} for a day. People say on a hill what they keep quiet in a room.
p|force:Conviction|Say the hard thing to {H}, in front of everybody, and do not take it back.
p|stealth:Awareness|Listen under the window before you knock. It saves an hour.
p|patience:Charisma|Come every evening, wish {H} a good night, and go. On the fifth evening there is a chair.
f|words:Charisma|Find the one who cooks for them. Cooks know who eats, and who has stopped.
f|wits:Awareness|Count the {lanterns} in their windows. Where one burns all night, somebody is thinking.
f|trade:Fortune|Sell them something a little too cheaply. They come back, and they talk.
f|stealth:Charisma|Wear one of their coats, and be in a hurry. Nobody stops a hurry.
f|force:Conviction|Stand in their gate and refuse to move. Do it on a day with a crowd.
f|craft:Insight|Put together what everybody knows, and say it aloud where all of them can hear.
f|patience:Insight|Do nothing until they make a mistake. They have had a good year, and they are due.
f|craft:Stamina|Cut off what they live on: the ford, the flour, the sleep.`);
  // the odd one: always possible, seldom sensible
  D.ODD = C(`
dh|Fortune|Play for it: one throw, all or nothing. {G} looks away, and so does everybody decent.
*|Charisma|Arrive as the inspector. There is always an inspector, and nobody ever knows him.
*|Awareness|Take a goat. No one has ever suspected a person with a goat.
dh|Charisma|Hold a funeral for it. People bring the strangest things to a funeral.
*|Insight|Do it backwards: thank them for it first, in public, with flowers.
*|Conviction|Tell everyone exactly what you are about to do. They will wait for the trick.
dh|Fortune|Sell it to them before you have it. Then let them help you.
*|Charisma|Get invited. Someone there is having a birthday, someone always is.
dls|Agility|Go as a pair of legs under a very large painting.
hp|Insight|Write a letter from {H} to {H}. {HShe} will be too curious to check.
*|Resilience|Do nothing, visibly, right in front of them, for two days.
dh|Charisma|Start a rumour that it is cursed, and offer to take it away.
*|Stamina|Challenge them to a race, a long one, away from here.
*|Fortune|Pick the day of the town fool. On that day the fool may give one order.
dhl|Awareness|Follow the cat. It has been in and out all week.
*|Charisma|Ask the children. They have a price, but it is honey.
*|Conviction|Give yourself up for something small, and be put in the right building.
dh|Insight|Bring back something else and be very sure of yourself.
dl|Strength|Move the whole wall. Nobody guards a wall from that side.
*|Fortune|Marry in. It has worked before, and the cake was good.
dh|Charisma|Lose an argument on purpose, and ask for it as comfort.
*|Agility|Swap the signs. Let {E} do the work by mistake.
*|Resilience|Eat with them, course by course, until the last one is asleep.
*|Insight|Read them the law about it. There is none, so read slowly.
dh|Stamina|Sing under the window until somebody throws it at you.
p|Charisma|Tell {H} that you have come to talk {hhm} out of it.
s|Charisma|Walk in with a band, and let them think that it is a feast.
f|Fortune|Ask them for work, and be so bad at it that they send you away with everything.
ps|Resilience|Fall ill on the doorstep. People cannot help themselves.
*|Insight|Ask for the opposite, loudly. Somebody has been waiting for years to contradict you.
dl|Fortune|Get lost on purpose. Everyone who ever found it was looking for something else.
*|Charisma|Weep. Do it well, and name an aunt. Everybody has an aunt.
dh|Agility|Go in as the new {statue}. Stand very still during the speech.
hp|Resilience|Let {H} win for a whole night. Nobody can refuse a person who has lost that much.
*|Strength|Carry something heavy through the front door, and complain. Nobody stops a person who complains.
s|Fortune|Open a stall there that sells nothing but hats. By evening you know everything.
f|Charisma|Thank them for the invitation. Somebody will be too proud to say that there was none.
*|Stamina|Walk round it seven times a day, singing. On the fourth day somebody comes out to ask.
p|Fortune|Bet {H} that {hshe} will never do it. Bet a great deal.
dl|Awareness|Read the webs. Where there are none, somebody has walked.`);

  // what turns out to be otherwise: what it goes with | the sentence | a key
  D.TWISTS = C(`
dh|{G} already knows where it is. {She} wants to know whether you will tell {hm}.|test
dhl|{H} wants the same thing as {G}, for a better reason.|better
*|It is not the first time. {num} others were sent, and {G} keeps their hats.|hats
*|The reward was {H}'s to begin with.|rewardh
hp|{G} and {H} are married, and this is how they talk.|married
*|Someone from {F} walks a day behind you and has been told to help.|helper
*|It would have solved itself by tomorrow.|tomorrow
*|The one who warns you against it is the one who planned it.|warner
*|The real danger sits in {T}, at the table where they asked you.|danger
hp|{H} has been waiting for somebody to come, with the bag already packed.|willing
*|Everything {G} said was true, and it happened forty years ago.|old
*|You are the bait. It is a good plan, and nobody told you.|bait
dl|The beast there has been keeping something worse inside.|worse
*|{G} does not want it done. {She} wants to have tried.|tried
dh|There are two of them, and both are the right one.|two
*|Somebody from {F} is paying {G} for this, and paying {H} to stop it.|paid
d|The thing cannot be moved without {P} coming down.|collapse
*|{H} saved {G}'s life once. {She} has just remembered.|life
*|Someone in {T} will be ruined by it who did nothing wrong.|innocent
*|The price has been paid already, by a stranger with your name.|paidname
dl|What they call a monster is sitting there with a splinter and a calendar.|splinter
hp|{H} is not {H}. The papers are very good.|falseh
*|The one who sent you will not be there when you come back.|gone
dh|It works. It works far too well.|toowell
*|{G} is not from {T} at all. People have only now noticed.|stranger
d|It was {G} who hid it there, drunk, and forgot.|drunk
dl|The way out is longer than the way in, and it goes past {F}.|longway
h|{H} will give it up at once, and that is the bad news.|atonce
dls|Someone has told the story of what you did there. You have not been there yet.|story
dh|Half of it is missing, and the other half has a new owner in {Q2}.|half
*|The {guards} are on your side. They hope you do not find out.|guards
d|It is guarded by someone {G} used to love, and {she} knows that.|loved
*|There was a time limit, and it ran out before you were asked.|late
*|If you do it well, the leader of {F} wins. If you do it badly, the leader wins later.|fwins
*|The old people of {T} beg you, one by one, not to.|beg
hp|{H} asks for only one thing in return: that {G} comes in person.|person
d|{She} thinks that it will bring back the dead. It will bring back one.|dead
dh|What you were sent for has a will of its own, and likes you.|likes
*|There is a child in the story, and everyone has been leaving that out.|child
dh|It was never lost. It was thrown away, very hard, by everyone in turn.|thrown
p|{H} knew that you were coming, and has written down what you will say.|knew
p|{H} is exactly where {G} left {hhm}.|whereleft
s|In {P} they have been told that you are the one who started it.|blamed
s|{P} and {T} were one place once. Then somebody moved the {wall}.|oneplace
f|{F} have wanted this all along, and they needed it to be your idea.|theiridea
f|Half of {F} would thank you for it, if they dared.|halfthank
l|Somebody has lived in {P} for years, happily, and pays rent to {G}.|tenant
l|The way into {P} was never barred. People only said so.|open`);
  // what the giver says that is not so
  D.LIES = C(`
*|{G} says it is not dangerous. {She} says it three times.
dl|{G} says that nobody has tried before. There is a wall of names in {T}.
*|{G} says that {H} is a thief. {H} has never stolen anything but time.
*|{G} says the money is ready. The money is an idea.
dh|{G} says it belongs to {her} family. {Her} family says the same of everything.
*|{G} says there is no hurry, and looks at the sky while saying it.
*|{G} says {she} would go {hm}self but for {her} knee. It is a different knee each time.
*|{G} says that {F} have nothing to do with it. They keep a chair for {hm}.
*|{G} says it is for the town. It is for one person in the town.
hp|{G} says that {H} will understand. {H} has told {hm} twice that {hshe} will not.
dl|{G} says the place is empty. It is full, on most nights.
*|{G} says it happened last week. The dust on the story is older.
*|{G} leaves out the last one who was sent. {She} calls it a detail.
*|{G} says that it is a secret. The barber has already asked you about it.
*|{G} says {she} is sure. {She} has bet against you with the baker.
*|{G} says {she} has told you everything, and then says "nearly".
*|{G} says that the law is on {her} side. The law was very surprised to hear that.
*|{G} calls it a favour. It is a crime with a favour's hat on.
*|{G} says {she} never met {H}. There is a painting of both of them in the {tavern}.
*|{G} says it will hurt nobody. {She} looks at the floor for the names.
*|{G} says that it was an accident. It took {hm} a month to prepare.
dl|{G} says there are two of them down there. {She} counted only the ones awake.
*|{G} says you were recommended. You were the first to come in.
*|{G} says {she} will wait here. The bags are already on the {mule}.
s|{G} says that they are friendly in {P}. {She} says it from behind a door.
f|{G} says that {F} are only a few. {She} means the ones {she} knows by name.
*|{G} says that nobody else knows. The boy with the goats has already wished you luck.
*|{G} tells it twice, and the second time there is a boat in it.
dl|{G} says the {key} is under the stone. {She} does not say which stone, or what sits on it.
*|{G} says {she} has never been afraid in {her} life. {She} says it with {her} back to the {wall}.
hp|{G} says {H} is an old friend. {H} keeps a stick by the door for old friends.
*|{G} swears on {her} mother. The mother is at the next table, shaking her head.
*|{G} says that it will be quick. {She} has packed food for you, for nine days.
d|{G} says it is worth nothing, except to {hm}. Three people in {T} have said the same.
s|{G} says that {P} has forgiven everything. They have a song about it there, and it is long.
f|{G} says that {F} are afraid of you. They had to ask who you were.
*|{G} says {she} would have done the same for you. {She} has met you once, and stepped on your foot.
h|{G} says that {H} has three of them. {H} has one, and sleeps on it.
*|{G} says it was all {H}'s idea. {H} was eleven years old then.
*|{G} says there are no more surprises. {She} has crossed two fingers, and hides the wrong hand.`);
  // what happens if nobody does it
  D.IGNORED = C(`
*|9|{G} goes alone, with a borrowed {sword}. {T} finds the {sword}.
hp|14|{H} finds out who was asking, and moves away with everything.
*|7|{G} sells the {house} to pay somebody worse than you.
*|21|{F} do it instead, and they do not stop at that.
*|12|{G} stops asking and starts drinking, and the whole {street} hears why.
dl|30|It comes to {T} by itself, on foot, at an hour when nobody is dressed.
*|10|Two people from {T} try it. One of them comes back, and will not say.
*|18|{H} gives in to {F}, and from then on the answer is always no.
*|25|Everyone gets used to it. That is the worst of the possible ends.
*|8|There is a wedding, a fire and a funeral, in one evening, with the same guests.
*|16|{G} forgives everyone, out loud, and leaves. Nobody feels better.
*|13|A {letter} explains it all, a day late, to the wrong person.
*|20|The price doubles, and now it includes you.
*|11|{G} tells the {guards}, and tells them it was your idea.
*|28|{T} chooses a side, and it is the wrong one, by four votes.
*|15|Someone younger is asked, and says yes at once.
dh|6|The rain gets in, and after that there is nothing left to want.
*|22|{H} dies, of nothing much, and takes the answer along.
*|17|A stranger does it for half the reward and becomes very popular.
*|24|{G} does something about it, at night, with oil.
dls|19|The road past {P} is given up, and {T} grows quiet.
*|27|They put a {statue} there, for the ones who should have come.
*|5|{G} loses the only thing you could have been paid with.
*|33|A child of {T} remembers that you said no. It grows up quickly.
*|14|{G} marries into the problem. The whole {street} is invited, and nobody brings a present.
dl|23|{T} sends its own people. They come back rich, loud, and fewer.
*|9|They make a law of it in {T}. From now on it is forbidden to want it.
hp|20|{H} comes to {T} in person and asks who it was. You are described very exactly.
*|12|{F} buy {G}, all of {hm}, for less than you would have cost.
*|26|{G} tells the story with you in it. It is a good story, and you come out of it badly.
d|18|It turns up on a stall in {Q2}, at a fair price. Three people die of it.
l|21|Something comes out of {P}, looks at {T}, and goes back in. Now it knows the way.
s|17|{P} does it without {T}. A very kind {letter} about it comes later.
f|15|{F} hear about it, and send {G} a basket of fruit. {G} leaves the same night.
*|7|{G} pays a cheaper one. {T} gets what it paid for.
p|11|Somebody else gets to {H} first, with a better story and a faster {mount}.`);
  // what you get: words, and what it is worth in the engine: coins x level, then a gift
  D.REWARDS = C(`
2|coins|{num} weeks' pay in a sock, and the sock.
1|bed|A bed in {T} whenever you come by, and no questions about the blood.
1|name|{G} will swear to anybody that you were at {her} table that night.
1|key|The {key} to a door that {G} says {she} has never opened.
2|mount|A {mount} with a bad character and very good legs.
1|secret|The name of the one who really sold {T}.
1|map|A {map} with one place on it that is on no other.
3|coins|Real {coin}, counted twice, and {she} hates every single piece.
1|teach|One thing {G} can do that nobody else in the land can. {She} will teach you.
1|favour|A favour from {F}, unwritten, and never to be mentioned.
2|weapon|A {sword} that belonged to someone who no longer argues.
1|friend|{G} at your side for one journey, with {her} own opinions and {her} own spoon.
1|pass|A paper with a {seal} that opens every gate but one.
2|potion|{num} small {bottle}s. The labels are in {her} handwriting, so taste carefully.
1|house|A {house} in {T}, small, with a roof on three sides.
1|dog|A dog that has chosen you already.
2|share|A tenth of whatever comes of it, for as long as it comes.
1|song|A song with your name in it. It is catchy, and that cannot be undone.
2|armour|Old {armour}. It has saved {num} people, and would like a rest.
1|truth|The answer to one question, and no lie in it, for once.
3|jewel|A stone the size of a tooth, which {she} would rather not have in the {house}.
1|table|A place at the table in {T}, with your own cup on the hook.
1|debt|{H} will owe you, which is worth more than {coin} and lasts longer.
2|coins|All the money there is. {She} says it with {her} pockets already turned out.
2|coins|A purse, thrown at you from the window. It hurts, so it must be full.
1|bed|The {bed} by the stove, and nobody will ask whose coat that is.
1|name|{G} will name the next child after you, whether it is a boy, a girl or a goat.
1|map|A {map} drawn from memory, by somebody who was running.
3|coins|{Coin} by weight, and for once {she} keeps {her} thumb off the scales.
1|secret|What was done in {T} with the last one who said no.
2|weapon|A {sword} with a name. The name is {H}, and that will need explaining.
1|dog|A pup from the litter that nobody could catch.
2|mount|{Her} own {mount}. {She} says goodbye to it for longer than to you.
1|truth|What {G} really wanted. Sit down before you ask for it.
2|share|One part in seven, and the right to complain about the other six.
1|favour|{F} will look the other way, once. You choose when.
2|armour|{Her} father's {armour}. He was wider than you, and he is past caring.
1|teach|A trick with three fingers that has kept {G} alive since childhood. {She} shows it once.`);
  // ==================================================================== POWERS
  // type: key | First | Arcanus | Cyberverse (what it is called) | what its leader is called, three times | best number, second, third | the kinds of place it sits in
  D.POWER_TYPES = C(`
crime|band|guild of thieves|syndicate|night chief|thief king|boss|KFL|harbour ruin mine
cult|circle|cult|cult|dream voice|prophet|prophet|LKF|temple cave observatory
guild|clan|guild|corporation|first hand|guild master|director|KLF|city mine market
military|war band|free company|strike force|war chief|captain|commander|FLK|keep camp tower
learning|teaching hut|academy|institute|oldest teacher|headmaster|dean|KLF|observatory tower temple
church|circle of bones|temple order|chaplaincy|bone-reader|high priest|head chaplain|LFK|temple keep graveyard
bloodline|family|house|family trust|family head|house head|heir in charge|FKL|keep city farm
government|council of elders|council|council|chief|lord|director|FKL|city town prison
company|trading band|trading house|company|first trader|merchant prince|chairman|KFL|harbour market saltworks
philosophy|walking circle|brotherhood|movement|walker|first speaker|first speaker|LKF|hermitage islet orchard`);
  // names of powers: {R} is an old-language root name
  D.POWER_NAMES = {
    crime: L(`
the {R} Cousins
the Open Hand of {R}
[AC]the {R} Night Market
[AC]the Left Pockets
[AC]the {R} Undertakers
the Friends of {R}
[F]the Quiet Feet
[F]the {R} Crows`),
    cult: L(`
the Listeners of {R}
the Unlit
the {R} Sleepers
the Second Morning
[AC]the Hollow Choir of {R}
the Patient Ones
[F]the Mouths of {R}`),
    guild: L(`
the {R} Hands
the Rope and Hook
the Makers of {R}
the Nine Benches of {R}
[AC]the {R} Measure
[AC]the Honest Weight
[F]the {R} Knots`),
    military: L(`
[AC]the {R} Company
[AC]the Grey Boots
[A]the {R} Lances
[AC]the {R} Reserve
the Broken Drum
the Hundred of {R}
[F]the {R} Spears
[F]the Red Hands of {R}
[C]the {R} Sentinels`),
    learning: L(`
[AC]the {R} School
the Listeners at {R}
the Questioners of {R}
[AC]the Unfinished Library
[AC]the {R} Lamp
the Seven Chairs
[F]the Long Memory of {R}`),
    church: L(`
the Keepers of {R}
the White Steps
[AC]the {R} Door
the Quiet Table
[AC]the Lampbearers of {R}
the Long Night
[F]the Bone Circle of {R}`),
    bloodline: L(`
the House of {R}
the Old {R}s
[AC]the {R} Inheritance
the {R} Family
the {R} Line
[AC]the Heirs of {R}
[F]the First Hearth of {R}`),
    government: L(`
the Council of {R}
the Seat at {R}
[AC]the {R} Stewards
[AC]the Long Table of {R}
the {R} Watch
[AC]the Benches of {R}
[F]the {R} Elders
[F]the Stone Seat of {R}`),
    company: L(`
[AC]the {R} Sail Company
[AC]the {R} Ledger
the Brothers {R}
the Fair Price
[AC]the {R} Road Company
[AC]the Silver Queue
[F]the {R} Baskets
[F]the Long Barter`),
    philosophy: L(`
the Walkers of {R}
the Empty Bowl
[AC]the {R} Argument
the Friends of Less
the Barefoot House
the Second Thought
[F]the Sitting Stones of {R}`)
  };
  D.CREEDS = L(`
They believe that everything can be bought, and that it is polite to ask first.
They believe that the world ended once already and that nobody was told.
They think of other people as children near a well.
They never raise their voices. They have never had to.
They write everything down and forgive nothing that is written.
They hold that a debt is the only true friendship.
They look after their own, and "their own" gets smaller every year.
They hate waste, noise and being thanked.
They are polite to the poor, short with the rich, and dangerous to the middle.
They think that whoever was here first was wrong.
They keep every promise, to the letter, and choose the letters with care.
They are proud of their history and hope that you do not look it up.
They say that fear is only respect with its hat off.
They feed anyone who comes, and remember the faces.
They want order, and they would like it to be theirs.
They pray standing up, armed, and quickly.
They laugh a great deal, and stop all together.
They believe in work, chiefly in yours.
They do not lie. They wait until you stop asking.
They hold that land belongs to those who are buried in it. They are adding to the number.`);
  // the crack: the order that the ranks would refuse
  D.CRACKS = L(`
to take the food out of {N} in winter
to open fire on people who are singing
to dig up their own dead at {D}
to give up {L2}, who once carried them home
to kneel to {E}
to swear the oath a second time, in the new words
to burn the {scrolls} at {D}, unread
to go to work on the day of the dead
to arrest the old woman who feeds them
to leave the wounded at {X}
to take a child from {N} as a pledge
to lie to their own families about {D}
to work beside {E}, as friends
to pull down the {statue} of their founder
to shut the gates while their own people are still outside
to poison the well at {N}, only a little
to hand in their {swords} and be counted
to shave, wear grey, and stop using their names
to collect the {tax} from widows
to swear that {X} never happened
to serve under the {lord}'s nephew
to eat first and let the prisoners watch
to sell the dogs
to forget the ones who are still down in {D}`);
  // goals: a line "key | the goal", then six steps: where ~ what happens ~ the sign it leaves.
  // where: N a small place, T a town, D a deep place, X where it meets the plan of the foe, S its own seat, E the seat of the foe
  D.GOALS = L(`
roads|to own every road in the land, and to be paid for each step on it
N~They buy the land on both sides of the road at {here}, strip by strip.~New white posts stand along the fields, at equal distances.
T~They lend {here} the money to mend its streets.~The streets are being mended, and nobody is asked for a hand.
X~They put a {guard} on a chair in the road at {here}. It is for your safety.~A chair stands in the middle of the road, and somebody sits in it.
D~They close the old way through {here} with stones.~The old path ends in fresh stonework, very neat.
E~They cut the road to {E} and call it repairs.~A sign says "closed", and the sign is older than the hole.
T~They ask a price for every step out of {here}.~People stand at the edge of town, count their {coin}, and go home again.
crown|to put their own person in the {lord}'s chair, by custom and by law
S~They find a baby, a paper and a priest who agree with each other.~A very old {seal} is suddenly on every door.
N~They give a feast at {here} in the name of a family that died out.~People in {here} drink to a name their grandparents were afraid of.
D~They bring a chest up from {here} and let everyone see that it is heavy.~{num} deep {wagon} tracks lead away from it.
X~They ask at {here} who would swear, and note who hesitates.~Half the doors in {here} wear a chalk mark.
T~They win a vote at {here} with more votes than there are people.~A crowd cheers at {here}, a little too evenly.
T~The {lord} abdicates at {here}, for reasons of health, and is carried out.~The old flag hangs on a line at {here}, being washed for rags.
bones|to find what is buried under the land, and to wake it
N~They hire every digger in {here} and pay by the week.~There is not a spade left to buy in {here}.
D~They open the lower door at {here} and post {guards} on the wrong side.~The {guards} at {here} stand with their faces to the door.
X~They fight over an old {book} at {here}, and get half a page.~A torn page, with a neat edge, is sold as a curiosity.
D~They carry something long out of {here} under wet cloth.~The birds have left {here}, in the wrong season.
S~They put the pieces in order. It takes them three tries.~Milk turns within an hour of their walls.
S~It stands up.~Every dog in the land lies flat and looks the same way.
debt|to hold the debts of everyone who matters
T~They buy the debts of {here}, at a good price, from tired lenders.~A new sign in {here} offers {coin} to anybody with an address.
N~They forgive one poor family at {here}, loudly.~A family in {here} has a new roof and will not talk about it.
X~They find the one debt that {E} never paid, and keep it warm.~A {clerk} walks around {here} with one single paper in a glass case.
T~They ask for everything back in {here}, on the same morning.~Beds, tables and a full wardrobe stand in the {street} at {here}.
D~They store what they took in {here}, and it does not all fit.~A line of {wagons} waits before {here}, loaded with chairs.
T~They own {here}, and put the rent up by a smile.~All the doors of {here} are painted in one colour.
peace|to end all quarrels in the land, whether people are done with them or not
N~They sit between two families at {here} for nine days, until both give in.~Two families at {here} share a table and do not look up.
T~They collect the {swords} of {here}, with receipts.~The {sword} racks in {here} hold brooms.
X~They stop a fight at {here} by breaking everybody's right hand.~A whole village waves with the left.
D~They keep those who will not be calm in {here}.~Singing comes from {here}, slow and all on one note.
E~They offer {E} a treaty with one empty line in it.~A white flag has hung before {here} for a week, freshly ironed.
T~It is quiet in {here}. It stays quiet.~Nobody in {here} has raised a voice for a month. The birds have noticed.
water|to hold the water, all of it, from the springs down
N~They fence the spring near {here} to keep it clean.~A fence stands round the water, and the gate has a slot for {coin}.
D~They dig sideways from {here}, toward the river.~The well-water tastes of fresh earth.
X~They trade {E} a year of water for a signature.~The river is low at {here}, and the fish are embarrassed.
T~They give {here} water on even days.~Buckets stand in line at {here}, with names on them.
S~They finish the dam, and hold a small party on it.~The mill wheels of the whole valley stop, one after another.
T~They sell {here} its own rain.~There are roofs over the gutters of {here}, and locks on the roofs.
faces|to have a person of theirs in every household
T~They open a house at {here} where servants are trained for nothing.~The maids of {here} all fold cloth in the same way.
N~They replace the {healer} of {here}, who retires at thirty.~The new {healer} at {here} already knows everybody's birthday.
X~The cook at {here} tells them what {E} mean to do.~A cook at {here} has bought a farm.
T~They stop a marriage at {here} with one sentence.~A bride at {here} walks home in the rain, alone, with the cake.
D~They teach the ones who failed something else, in {here}.~Lights burn in {here}, behind boards.
S~They know everything. They begin to correct it.~People find letters from themselves that they do not remember writing.
cure|to cure death, and to begin with their own
N~They pay well for the last words of the dying at {here}.~A polite man with a notebook sits by every sickbed in {here}.
D~They grow something in the dark of {here}.~Sweet air comes out of {here}, and flies sit around it in a ring.
T~They heal a child at {here}, before everybody.~A child in {here} has perfect teeth and never blinks.
X~They steal a stranger's {coffin} from {E}, at {here}.~An empty grave at {here}, and the flowers put back on it.
S~The first of them dies, and comes down to breakfast.~One of their people casts no breath in cold weather.
T~They sell it at {here}, one year at a time.~The rich of {here} have stopped buying {coffin}s.
map|to redraw the land so that a certain place was never on it
T~They buy every {map} in {here}, even the bad ones.~The wall in the {tavern} at {here} has a pale square on it.
N~They pay {here} to use another name for the hill.~An old man in {here} is fined for saying a word.
D~They wall up {here}, from outside, at night.~Somebody has planted grown trees at {here}, in rows.
X~They set fire to an archive that {E} were fond of.~Burnt paper falls on {here} like snow with writing on it.
T~They teach the new names at the school of {here}.~The children of {here} correct their parents.
S~They finish the new {map}, and everyone agrees that it was always so.~Travellers walk around an empty piece of land without knowing why.
army|to raise an army nobody has ordered
N~They hire the second sons of {here}.~Only first sons are left to dance at {here}.
T~They order nine hundred pairs of {shoes} at {here}, all left ones first.~Every shoemaker in {here} has sore thumbs and a full purse.
D~They drill in {here}, where no one can count them.~The ground near {here} hums at the same hour each night.
X~They try themselves out at {here}, on somebody small.~A camp at {here} is burnt very evenly.
E~They stand before {E} one morning, in good order.~The hill opposite {here} has changed its colour, and it is {uniform}s.
T~They need a reason, and {here} is where they make one.~Everyone in {here} has a different story of who shot first.
gold|to dig until there is nothing left to dig
D~They reopen {here}, against advice carved over the door.~Smoke rises from {here} for the first time in a hundred years.
N~They buy the houses of {here}, for what is under them.~The {houses} of {here} stand a hand lower than last year.
T~They pay in {here} with metal so new that it is warm.~Prices have doubled in {here}, and so have the hats.
X~They dig from their side, {E} dig from the other, and they meet.~People at {here} hear hammering under the floor, from two directions.
D~They break into something at {here} that was not a mine.~The miners of {here} came up in one minute, and left their coats.
N~They leave. {here} falls in.~There is a round lake where part of {here} was.
star|to be standing in the right place when the sky opens
S~They count the nights and shut their windows.~There is no light at their seat, not even in the {kitchen}.
D~They carve a floor in {here} to match the sky.~White dust lies on every leaf around {here}.
N~They ask {here} for a person born on a certain night.~An old woman of {here} has been given a horse, a coat and an escort.
X~They cut down the wood at {here}, to see better. {E} see it too.~A straight line has been cut through the trees at {here}.
T~They tell {here} to be indoors on the last night of the season.~The shops of {here} have sold every shutter.
D~It opens above {here}, for as long as a held breath.~For one night there is a star too many.
song|to teach the whole land one song
N~They pay the fiddlers of {here} to play only one tune.~Everyone in {here} hums while working, and it is the same hum.
T~They give {here} a choir, with free soup.~The choir of {here} breathes in at once, and the curtains move.
X~They drown out a speech by {E} at {here}.~People at {here} have lost their voices and look pleased.
D~They sing it down into {here}, and something sings the second part.~An echo at {here} comes back with one voice more.
T~They forbid every other tune in {here}.~A fiddle hangs on the {gallows} at {here}.
S~They all stop, together, on one note.~Glass cracks in a line from {N} to the sea.
children|to raise the next {lord}s of every town themselves
T~They offer the great families of {here} free lessons.~The rich children of {here} have become quiet and early.
N~They take in the orphans of {here}, all of them, politely.~{num} small beds are carried up the road from {here}.
X~{E} have had the same idea. They compare lists at {here}.~A child at {here} wears two different {uniform}s, one over the other.
D~They hold the examination in {here}.~A row of small shoes stands at the entrance of {here}.
T~The first of them comes home to {here}, and takes over the household in a day.~A boy of twelve sits in the {lord}'s chair at {here}, and is good at it.
S~They send all of them home on the same evening.~In every great house in the land the parents eat in the {kitchen}.
border|to join two lands that have been at war so long that they enjoy it
X~They build half a bridge at {here}, from their side.~Half a bridge stands at {here}, and on the far bank people are measuring.
N~They settle {num} families from both sides in {here}.~Two kinds of bread are sold at {here}, at two ends of the {street}.
T~They bribe the drummers of {here}.~The {gong}s of {here} have been sent away to be mended.
E~They invite {E} to dinner and do not poison it.~Cooks of two lands are shouting at each other in {here}, happily.
D~They bury the old treaty in {here}, under a new stone.~A new stone at {here} has no name and fresh flowers from both sides.
T~They hold a wedding at {here}, and count the {swords} at the door.~In {here} a hundred guests smile with their hands on the table.
beast|to own the last of the great beasts, and to breed it
D~They find tracks in {here}, and buy the silence of whoever found them first.~A track as long as a {wagon} has been raked over at {here}.
N~They buy cattle at {here}, more than anyone can eat.~The fields of {here} are empty, and the farmers are rich and nervous.
X~They lose it at {here}, for one night, to {E}.~A row of trees at {here} lies flat, all pointing one way.
S~They build a door that is far too high.~Every carpenter in the land has work, and is not allowed to say on what.
D~It lays, or bears, or splits, in {here}. Nobody agrees on the word.~Warm water runs out of {here}.
T~They show it at {here}, on a chain, and the chain is for the public.~The {street}s of {here} have been widened in one night.
bread|to be the only ones who may bake bread
N~They buy the oven of {here}, and let it go cold.~The oven at {here} has a cat living in it.
T~They sell bread at {here} for less than flour costs.~The old baker of {here} is selling his shovel.
X~They stop the grain of {E} at {here}. A stamp is missing.~{Wagons} of grain are sprouting at {here}, green on top.
D~They fill {here} with flour, up to the ceiling.~White dust blows out of {here}, and it is not snow.
T~The loaves at {here} get smaller, and then there is a picture on them.~A child at {here} is looking at a loaf through a {window}.
T~They ask {here} for a small favour, and hold up a loaf.~Everyone at {here} is wearing the same little loaf on a string.
votes|to have the dead vote, and to do it by the book
N~They copy the names from the graves of {here}.~Somebody has been rubbing the gravestones at {here} with {paper}.
D~They set up a table in {here}, with a box and a {candle}.~One light burns all night in {here}, and a pen scratches.
X~They prove at {here} that the dead have always counted. {E} cannot find the page.~Two {clerks} are shouting at each other at {here}, about commas.
T~The dead of {here} vote for the first time, early and all together.~There is earth on the floor of the {hall} at {here}.
E~They offer {E} the votes of their own grandfathers.~The graves near {E} have been given fresh numbers.
T~{here} is governed by people who have not breathed in years.~A new law at {here} forbids loud steps after dark.`);

  // what the ground looks like while a step is being taken (the engine lays it over the place)
  D.SEASON = L(`
{F} have been here. {sign}
{sign} Ask why, and people find work to do.
{sign} It was not so last month.
{sign} Whoever lives here has stopped looking at it.
You notice it by the silence first. {sign}
{sign} Two people from {F} stand by and look at nothing.
Something has changed here. {sign}
{sign} Nobody here says the name of {F}.`);
  // what a power says that it wants. Not one of them is true
  D.COVERS = L(`
to feed the hungry
to mend the roads
to keep the old songs alive
to look after the widows
to teach every child to count
to keep the peace, as everybody does
to be left alone
to plant trees
to find a cure for the winter cough
to honour the dead
to buy at a fair price
to give the young people something to do
to bring back the good manners of the old days
to make sure that nobody is lonely`);

  // ==================================================================== WHAT BECOMES OF A PLACE
  // key: three pictures of it ; then: what is gone ; what is new ; what people say ; rest, prices (in hundredths)
  D.AFTER = C(`
siege|The {wall} of {N} has a hole in it. People use it as a gate.;Every tree within a bowshot of {N} is a stump.;{N} is still standing, mostly out of stubbornness.;In {N} the {street}s are blocked with beds, carts and one very stubborn wardrobe.;Children in {N} sell arrowheads by weight.;The {gong} of {N} has gone, and everybody knows what was cast from it.|the food, the dogs and the good furniture|a row of new graves outside the {wall}|We ate the {lord}'s horse. It was the best day of the month.|poor|300
fire|Half of {N} is black, and the other half smells of it.;{num} {chimney}s stand in {N} without {houses}.;Ash lies on {N} like a second roof.;A ladder leads up in {N}, to a floor that is not there any more.;People in {N} wash their one good shirt and hang it on a black beam.;The dogs of {N} are grey, and so is the snow around it.|the roofs, the {scrolls} and the winter stores|a heap of {nail}s, sorted and for sale|It began in three places at once. Fires do not do that alone.|poor|180
flight|The doors of {N} stand open, and the soup is still warm.;Nobody is in {N} but a cat, who has become very important.;Washing hangs in {N}, and there is no one left to be cold.;A table stands in the {street} of {N}, where they tried to take it along.;One {window} in {N} is lit. It is a trick, or it is somebody very old.;The doors of {N} have been locked, all but one. The {key}s hang on it.|the people, the {mules} and every blanket|a trail of dropped things, dearest first|If you read this, take the hens.|poor|100
feast|Every table of {N} stands in the {street}, end to end.;Ribbons hang on everything in {N}, including the {guard}.;{N} has danced for two days and is now walking carefully.;Someone is asleep in the fountain of {N}, with a goose.;The {guards} of {N} are wearing flowers, and one is wearing the {lord}'s hat.;In {N} they are sweeping up ribbons, bones and two proposals.|the wine, the quarrels and one engagement|a very large pot that nobody can carry home|We do not remember what it was for, and it was worth it.|safe|80
plague|A white mark is on every third door in {N}.;In {N} people speak from {window} to {window}.;The market of {N} is a line of baskets on ropes.;Smoke stands over {N} from fires that nobody cooks on.;The road into {N} has a chalk line across it, and flowers on the far side.;In {N} the only one who still shakes hands is the gravedigger.|the crowds, the handshakes and {num} old people|a tent outside the gate, where somebody never sleeps|Do not touch the rope. Nice to see you.|none|220
flood|The water has left a brown line on {N}, at the height of your chin.;A {boat} lies on a roof in {N}, and somebody has moved into it.;Everything in {N} is hung out to dry, even the {scrolls}.;Fish have been found in the {tavern} of {N}, and were served.;The furniture of {N} has moved to {Q2}, on its own.;A cow stands on the steps of the {hall} in {N}. It refuses to come down.|the lower {street}, the bridge and the piano|good black mud on every field|The river came in and looked at everything we had.|poor|170
held|New flags hang in {N}, still creased from the box.;{Z} have put their own people at every door of {N}.;In {N} everyone now wears a number, and the number has a price.;There is a queue in {N} for a paper that lets you stand in the queue.;The old {uniform}s of {N} have been burnt, and the new ones itch.;At sundown a drum is beaten in {N}, and all the {window}s go dark at once.|the old {guards} and the back gate|a list on the wall, with names on it|It is not so bad. Say that louder.|poor|150
freed|Somebody has painted the {fortress} gate of {N} yellow.;People in {N} keep opening doors, only because they can.;The flags of {N} were made into trousers overnight.;In {N} they are cutting new keys for old doors.;Someone in {N} has hung the old list on a tree, for the birds.;Strangers hug each other in {N}, and then ask for names.|the list on the wall|an empty chair on a pole|We thought it would feel louder.|safe|100
famine|The dogs of {N} have gone, and nobody asks where.;In {N} they boil the same bone on a rota.;The scales of {N} weigh bread now like silver.;The trees of {N} have no bark, as high as a man can reach.;In {N} people walk slowly, and sit down in the middle of a sentence.;The baker of {N} has put a brick in the {window}, painted brown.|the seed corn, the geese and good manners|a {guard} in front of the baker's|We had a cook. We talk about him with our eyes shut.|poor|400
trial|Benches stand in the middle of {N}, and everyone has a cushion.;The whole of {N} is a witness, and none of them saw it.;Somebody sells nuts outside the {court} of {N}.;Every chair in {N} has been carried to the same place, and set in rows.;The accused in {N} is offered better food than the judge.;People in {N} practise looking surprised.|the truth, one page at a time|a platform with a rail, smelling of fresh wood|I have already been two of the witnesses.|safe|120
emptied|The way into {N} stands open, and a goat walks out.;Children play before {N} and dare each other to go further.;There is an echo in {N} now. There used to be something that ate it.;The dust in {N} has been swept into one corner, by somebody with time.;Someone has scratched a drawing of you on the wall at {N}. The nose is wrong.;Air moves through {N} again, and carries out old leaves.|whatever held it|small beasts, moving in, room by room|It was better when it was dangerous. The land was cheaper.|safe|100
haunted|After dark the {houses} of {N} put out their lamps and sit close together.;The {street} of {N} has footprints in the frost, and they start in the middle.;Somebody lays one more place at every table in {N}, and it is used.;A swing moves in {N}, and there is no wind.;In {N} they have turned all the mirrors to the wall.;The priest of {N} has moved to {Q2}, for his chest.|the night watch and most of the sleep|a circle of salt around the well|He was always punctual. Now he is punctual at midnight.|none|90
rich|{N} has new shutters, new teeth and a new way of saying "you".;The mud of {N} has been covered with planks, and the planks with carpet.;Everybody in {N} is having something built.;In {N} even the scarecrow has buttons.;The old well of {N} has been covered with a statue of a well.;Two carriages have met in the narrow {street} of {N}, and neither will go back.|the cheap rooms, the old songs and three friendships|a {shop} that sells only gloves|I used to know you.|safe|250
silent|People in {N} point at things instead of naming them.;{N} works, eats and sleeps, and not a word is said.;You hear your own steps in {N}, and then somebody else's.;A child in {N} drops a pan, and everybody stands still until it has stopped.;The market of {N} is held with fingers.;Someone has wrapped the {gong} of {N} in blankets.|every voice, even the geese|chalk boards, hung round people's necks|A hand is laid on the lips, and that is all.|safe|110`);
  // the same for a place without streets: a wood, a mine, a tower, a stretch of road
  D.AFTER_WILD = C(`
siege|There are trenches all round {N}, and a line of cold fires.;Every tree within a bowshot of {N} is a stump.;Broken ladders stand against {N}, and nobody has taken them down.;Somebody has cut a score into a stone at {N}. It is a draw.|the trees, the quiet and most of the goats|a heap of arrowheads, sorted by size|They were very polite about it. They stopped for meals.|poor|100
fire|{N} is black, and small green points come up through it.;The ground at {N} is warm through your {shoes}.;One single tree is left at {N}, and it looks ashamed.;Ash blows over {N}, and writes things, and wipes them out.|everything that could burn|a ring of burnt stones, still warm|It came from there, it went there, and it did not stop to talk.|poor|100
flight|Whatever lived at {N} has left, all in one direction.;There are tracks of every kind at {N}, and none of them stops.;The nests at {N} are empty, and the eggs are cold.;A fire was left burning at {N}, with a pan on it.|the beasts, the birds and whoever slept here|a wide trodden way, leading off|If everything runs, run, and ask while you are running.|poor|100
feast|Ribbons hang on everything at {N}, and so does somebody's hat.;The grass at {N} has been danced flat.;There are {num} cold fires at {N}, and a great many bones.;Someone is still asleep at {N}, with a smile and one boot.|the food, and the silence|a path, trodden by people going home|I was told that I sang.|safe|100
plague|A white cross is painted at {N}, and another one further out.;There are small new graves at {N}, in a very straight line.;At {N} somebody has burnt a heap of {bed}s.;Nobody has walked over the grass at {N} for a month.|the visitors|a bowl of vinegar by the way in|Stay over there. Talk loud. How are the children?|none|100
flood|Water stands at {N}, and the sky is in it.;There is a {boat} in a tree at {N}.;The mud at {N} has dried in plates, and each has curled up its edges.;Everything at {N} has moved a little, downhill.|the lower half of everything|a pond, with ducks on it already|The river was here. It left its things.|poor|100
held|{Z} have put up posts at {N}. Somebody stands at each.;New flags hang at {N}, still creased from the box.;The way to {N} is swept now, and it has a pole across it.;A board at {N} lists what is not allowed. It is a large board.|the old footpath|a hut with a stove and two bored {guards}|You cannot go there. I would not, if I could.|poor|100
freed|The posts at {N} have been pulled up, and used for a fire.;Somebody has painted the gate at {N} yellow.;The board at {N} has been turned into a table.;People walk through {N} with their hands in their pockets, for the pleasure of it.|the {guards} and their stove|a bench, facing the view|It is only a place. I had forgotten.|safe|100
famine|There is not one berry left at {N}, nor one leaf that could be soup.;Somebody has dug up the whole of {N}, looking for roots.;The snares at {N} are empty, and so are the people who set them.;The trees at {N} have no bark, as high as a man can reach.|the game, the berries and the mushrooms|small holes, everywhere|You can boil a belt. It helps if you never liked the belt.|poor|100
trial|Benches have been carried out to {N}, and set in rows.;There is a chair at {N}, alone, facing all the others.;Somebody sells nuts on the way to {N}.;The grass at {N} has been worn away in the shape of a crowd.|the quiet|a platform of fresh wood|I came for the view, and they made me a witness.|safe|100
emptied|The way into {N} stands open, and a goat walks out.;Children play before {N} and dare each other to go further.;There is an echo at {N} now. There used to be something that ate it.;Someone has scratched a drawing of you on a stone at {N}. The nose is wrong.|whatever held it|small beasts, moving in, one corner at a time|It was better when it was dangerous. The land was cheaper.|safe|100
haunted|At {N} the frost lies in the shape of people.;Something walks round {N} at night, and it is looking for the door.;Every {lantern} that is carried to {N} burns low, and blue.;The stones at {N} are wet on one side, the side toward you.|the night birds|a line of salt, with a gap in it|He only wants to know what time it is. Do not tell him.|none|100
rich|There is a new gate at {N}, and a fence round the gate.;Somebody has put up a small {shop} at {N}, and a large sign.;The path to {N} is paved, as far as one can see from the road.;At {N} you now have to wipe your {shoes}.|the free way in|somebody who sells small models of the place|It was just as nice when it was nothing.|safe|200
silent|No bird sings at {N}, and nobody can say since when.;You drop a stone at {N}, and do not hear it.;The wind goes over {N} without touching it.;At {N} your own steps are a little late.|every sound|a word scratched in the ground, and scratched out|A hand is laid on the lips, and that is all.|safe|100`);

  // ==================================================================== THE STORY OF THE LAND. Every table is free to meet every other, but for the few rules in CLASH.
  // {W} the one behind it, {Wt} their calling, {We} their people, {T} the town that pays, {H} the person at the heart of it, {Hr} what that person is, {S} where {W} sits
  D.WHO = C(`
wizard|great spirit-singer|great wizard|great code-mage|learning|{W} has not lit a fire by hand for thirty years, and apologises to nobody.|wits:Insight|{W} cannot leave a riddle alone. Send one that has no answer.
general|war chief|general|commander|military|{W} knows ten thousand names by heart, and calls them out when it rains.|words:Conviction|Ask the {soldiers} to say aloud what they are there for.
merchant|first trader|merchant prince|executive|company|{W} has never been seen to pay for anything, or to owe.|trade:Charisma|Buy from others for a month. {W} feels it by the second day.
judge|quarrel elder|judge|high arbiter|government|{W} has never been wrong in court, and keeps the court open late.|wits:Insight|Bring {W} to {wher} own court. The rules have no exception in them.
priest|bone-reader|high priest|head chaplain|church|{W} blesses people from a distance, and washes afterwards.|words:Conviction|Ask {W} to pray in public for the ones in {T}, by name.
heir|chief's younger child|younger heir|junior partner|bloodline|{W} waited twenty years for a chair, and somebody else sat down.|words:Charisma|Offer {W} the seat at table that nobody ever kept for {whm}.
widow|chief's widow|dowager|chairman's widow|bloodline|{W} wears white, eats alone, and is obeyed from two rooms away.|patience:Awareness|{W} visits a grave once a month. {WShe} goes there without {guards}.
oldlord|old chief|old {lord}|founder|government|{W} was a good {lord} once. People say it often, to remind {whm}.|words:Conviction|Bring the oldest servant. {W} still stands up when she enters.
physician|herb-master|physician|chief medic|learning|{W} has saved more lives than anyone, and keeps the number on the wall.|craft:Insight|Find the one patient who is not on the wall.
steward|store keeper|steward|administrator|government|{W} never gave an order. {WShe} only ever passed them on.|wits:Insight|Read what {W} signs. Then write something for {whm} to sign.
thief|night chief|thief king|boss|crime|{W} takes only from people who would be ashamed to report it.|trade:Fortune|Let {whm} steal the wrong thing. You choose which.
engineer|trap builder|master engineer|chief engineer|guild|{W} thinks that people are the loose part in every machine.|craft:Insight|Take out one {nail}. {W} has drawn you a plan of where.
unpaid|forgotten spear-bearer|unpaid {soldier}|unpaid trooper|military|{W} won the last war, and still has the bill for it.|trade:Conviction|Pay the bill. It is smaller than you think, and it wants a signature.
giver|feast giver|benefactor|donor|company|{W} has given {T} a well, a school and a very good reason to say nothing.|words:Charisma|Refuse a gift from {W}, politely, in front of everyone. Others will try it.
prophet|dream voice|prophet|prophet|cult|{W} was right once, about a very small thing, and it was enough.|patience:Resilience|Wait for the day {W} has named. Stand beside {whm} on it.
beastking|beast caller|beast master|head handler|cult|{W} talks to beasts gently and to people in short words.|craft:Awareness|The oldest beast follows {W} for a reason. Find the reason, and feed it.
spy|listener|spymaster|data broker|crime|{W} knows what you had for supper, and has something to say about it.|wits:Charisma|Tell three people three different lies, and see which comes back.
singer|singer|poet|broadcaster|philosophy|{W} has a voice that makes people put down their tools.|craft:Charisma|Learn the second voice. The song falls apart without a listener.
lender|shell counter|moneylender|creditor|company|{W} lends to anyone, smiles at everyone, and forgets nothing.|wits:Insight|{W} owes someone too. Buy that debt.
mapmaker|path finder|royal mapmaker|chief surveyor|guild|{W} has drawn this land so often that {wshe} thinks it is {wher} drawing.|craft:Awareness|Go where the {map} is empty. {W} will have to come and look.
teacher|oldest teacher|headmaster|dean|learning|{W} taught half the {lords} in the land, and still corrects them.|words:Insight|Bring one of {wher} old pupils, the one {wshe} failed.
hangman|stake keeper|hangman|chief executioner|military|{W} has done what was asked of {whm} for thirty years, and has begun to ask.|words:Conviction|Tell {W} which of them was innocent. {WShe} has always wondered.
hand|young chief's voice|regent|heir's guardian|bloodline|{W} stands behind a very young {lord} and moves only the lips.|words:Charisma|Talk to the young {lord} alone. {HShe2} has been waiting to be asked.
double|false elder|impostor|impostor|government|{W} died nine years ago, and has been doing very well since.|wits:Awareness|Bring somebody who loved the real one. {W} has kept away from them.`);

  // why: the reason, which is always small enough to be true.  key | the reason | a way that comes from it (how : score) | the way
  D.MOTIVES = C(`
refused|{W} asked {H} to marry. {H} said no, twice, the second time before guests.|words:Conviction|Let {H} say no a third time, alone, and slowly. Nobody ever told {W} why.
grief|{W} buried a child in {T}, and {T} sent a bill for the ground.|words:Conviction|Find the grave and give it back, with the money. Do not make a speech.
debt|{W} owes something far worse than {T} has ever seen, and the date is close.|trade:Insight|Find the one {W} owes, and read the small lines of the {contract}.
death|{W} has been told the day of {wher} own death, and is rearranging the world around it.|wits:Insight|Find who told {whm} the day. They made it up, to be rid of {whm}.
envy|The whole land calls {H} the kind one of the two. {W} has heard it at every table.|words:Charisma|Bring {H} to say what the kind one did. It was not kind.
vow|{W} promised it to a dying friend, and has never broken a promise.|wits:Conviction|Learn the exact words. The friend asked for something much smaller.
laughed|People in {T} laughed at {W} once. It lasted as long as a sneeze.|words:Charisma|Find the one who laughed first. {HShe3} has been sorry for thirty years.
love|{W} loves this land, and means to save it from the people in it.|patience:Conviction|Take {W} through {T} without a name or a {cloak}. One day is enough.
prophecy|An old verse says that {W} must do it. It is a bad copy of the verse.|wits:Insight|Find the first version. One word was changed by a tired {scribe}.
quiet|{W} has not slept for eleven years, and thinks that {T} is the noise.|craft:Insight|It is not {T}. Something under {S} hums. Make it stop.
name|{W} built half of {T}, and they put another name on the wall.|craft:Charisma|Put the right name on the wall. Do it by night, and let {whm} find it.
caught|{W} wants to be stopped, and nobody has been good enough yet.|words:Insight|Say it to {wher} face. {WShe} has kept a chair ready for that talk.
remembered|{W} would rather be cursed than forgotten, and has weighed the two with care.|craft:Charisma|Write {whm} into the story of the land, truly, and read it to {whm}.
wager|It began as a bet with a friend. The friend died before settling.|trade:Fortune|Take over the friend's side of the bet, and lose it.
blackmail|Somebody has a {letter} of {W}'s, and sends a new wish every month.|stealth:Agility|Steal the {letter}. {W} will stop on the same day.
home|{W}'s {house} was pulled down for a road, with the dinner still on the table.|craft:Strength|Build it again, as it was. Ask the neighbours about the table.
bored|{W} has won everything there was to win here, and there are many years left.|wits:Fortune|Give {W} an opponent. You will do for a while.
hidden|{W} did one terrible thing long ago, and all of this is to cover it.|patience:Awareness|Dig where nobody is allowed to dig. Then say it before {wshe} must.
return|{W} wants somebody back who went where nobody comes back from.|words:Conviction|Bring {W} the last words of the dead. They are kept in {D}.
right|{W} wrote a {book} that everyone called nonsense, and is making it come true.|wits:Insight|Show {whm} the one page where the {book} contradicts itself.
testament|{W} inherits the land if {T} is empty on a certain day. It is in the will.|wits:Insight|There is a second will. A lawyer in {T} has been paid to be deaf.
second|{W} was second at everything, and {H} was always first and never noticed.|words:Charisma|Have {H} say it once: "You were better at this than I was."
hatred|{W} and the {lord} of {T} were friends until one very bad joke.|words:Charisma|Put both of them in one room, with one {bottle} and no door.
called|{W} heard a voice, and says that it belongs to a power of the {kindgod} kind.|wits:Insight|Listen with {whm} for a night. The voice has a cough.
sorry|{W} wants one word from {T}. The word is "sorry", and {T} has offered {coin}.|words:Charisma|Get {T} to say it. That will be harder than the other ways.
parent|{W} has a child who is safe only as long as this goes on.|stealth:Agility|Bring the child out from where it is kept, and send {W} a shoe.
unmask|{W} knows something true about {T}, and nobody would listen to it.|words:Insight|Listen. Then make {T} listen. It is as bad as {wshe} says.
hired|{W} is paid for it, by the week, and has never liked the work.|trade:Charisma|Find who pays. They are in {T}, and they are nearly out of money.
mercy|{W} believes that it is a kindness, and cries while it is done.|words:Conviction|Bring {whm} one of the people it was kind to.
forgotten|{W} no longer remembers why it began, and is too proud to say so.|patience:Awareness|Find the reason for {whm}. It is in a drawer, and it is out of date.`);

  // what is done to the land: key | in a few words | if nobody stops it | if somebody does ; then six steps  where ~ what happens ~ the sign that is seen
  // the head of each: key | its name | late | after | what the one behind it is after, as "to ..."
  // where: V the town that pays, N a small place, D a deep place, X a place on the way, S the seat of {W}
  D.DEEDS = L(`
siege|the siege of {T}|{T} opens its gates, and there is nobody left inside to be glad.|The tents go home, and {T} plants beans in the trenches.|to lie before {T} until it opens its gates
X~{We} pitch tents at {here}. They say that it is a fair.~Tents stand at {here}. There is no music, and nobody sells anything.
N~They empty the barns of {here} and leave polite receipts.~Every barn door in {here} is nailed open.
V~They close the road to {here}. Nothing goes in but the rain.~Birds circle over {here}, and the gates are shut at noon.
D~They dig toward {T} from {here}, and sing to hide it.~The ground sings at {here}, in a deep voice, on every third night.
V~The first {wall} of {here} comes down, at supper.~People from {here} walk the road with one pot and two children each.
V~{W} rides into {here} and asks for one single person.~A list is read out at {here}, and it has only one name on it.
changed|an heir changed in the cradle|The wrong child sits in the chair of {T}, and does as it is told.|The right child comes home, and would rather have stayed with the goats.|to put a child of {wher} own choosing in the cradle at {T}
V~A nurse at {here} is given a farm.~The new nurse at {here} has soldier's hands.
N~A child is left with the shepherds of {here}. There is a gold {nail} in its blanket.~A shepherd at {here} buys milk that he does not need.
D~The other cradle is brought up from {here}.~Something cries in {here}, and stops when it is spoken to.
V~The heir of {here} speaks at nine weeks, and says "no".~People leave the {hall} at {here} backwards.
X~Those who knew the first child meet with accidents at {here}.~{num} fresh crosses stand along the road at {here}.
V~The old {lord} dies at {here}, in the middle of a sentence.~All the clocks of the great house at {here} have been stopped, by hand.
drought|the selling of a drought|The land turns to dust, with one green garden in it, and a wall round the garden.|The water comes back in one night, and half of {T} dances in it in nightshirts.|to hold the last water in the land, and to sell it by the cup
D~{We} turn a river under the ground at {here}.~The stream at {here} runs the wrong way for an hour, then not at all.
N~The well at {here} gives mud, then a shoe, then nothing.~A queue with {bucket}s stands at {here} before dawn.
X~Water {wagons} pass {here}, with {guards}, and do not stop.~The road at {here} is wet in a thin line.
V~A cup of water costs a day's work at {here}.~People at {here} wash in sand, and are proud of how well they do it.
V~{here} signs away its fields for a fountain.~A fountain plays in {here}, behind a fence, and children stand at it with open mouths.
S~{W} drinks a health to the land, in clear cold water.~There is a green stripe in the brown land, and it leads to {W}.
nameless|the forgetting of {T}|{T} is a place where nobody lives, says everyone who lives there.|People in {T} say their name aloud in the morning, all together, just to be sure.|to make {T} forget its own name
V~The sign at the gate of {here} is taken down to be painted.~There are two holes at the gate of {here}, where a sign was.
N~{here} gets a {letter} from {T}, and the sender's place is blank.~A {herald} sits at {here} with a full bag, and has forgotten for whom.
X~Travellers at {here} cannot say where they come from.~A man at {here} reads his own name from his hatband.
D~{We} carry the book of births down into {here}.~Whispering comes out of {here}: names, one after another, in order.
V~Mothers at {here} call their children "you".~The gravestones at {here} are smooth.
V~{here} is not on the road any more. The road does not remember it.~There is a town here, and you keep looking past it.
border|a border that moves at night|The border reaches {T} and goes through the middle of the {bed}s.|The posts are pulled up and burnt, and two villages keep the wrong side out of habit.|to move the border every night, until {T} lies on the other side
N~The border stones at {here} have moved by an arm.~A row of stones at {here} stands in fresh earth.
X~{We} ask for papers at {here}. Last week there was only a hedge.~A gate without a fence stands in the field at {here}.
N~{here} wakes up in another land.~People in {here} pay with the wrong {coin} and are arrested for it.
D~The old treaty is brought out of {here}, with one line added.~Someone has scrubbed a stone wall clean at {here}, in a hurry.
V~Families in {here} wave to each other over a ditch.~A table has been sawn in half at {here}, plates and all.
V~The border closes behind {here}, very softly.~All roads out of {here} lead back to {here}.
debts|the buying of a whole town|Everyone in {T} works for {W}, and has a number, and says "good morning" to it.|The papers burn for a whole evening, and {T} finds that it is poor and quite happy.|to buy up the debts of {T}, one by one
V~A kind stranger pays off a baker at {here}.~A baker at {here} is whistling, and his neighbours are not.
N~{here} is forgiven its {tax}, by somebody who never owned it.~A {seal} nobody knows hangs over every door at {here}.
X~Collectors with soft shoes set out from {here}.~Men with flat bags sleep in a row at {here}, in their hats.
D~The papers are kept in {here}, with a {guard} for each shelf.~{Wagons} full of paper go down into {here}.
V~On one morning, everything in {here} is asked back.~Everyone in {here} stands in the {street}, with the {house}s empty behind them.
V~{here} is sold to one person, and it takes a minute.~A ribbon is tied around {here}, all of it.
plague|a sickness sold with its cure|{T} is healthy, silent, and pays every new moon.|The cure is given away at every corner, and tastes so bad that people joke about it.|to sell {T} the cure for what {wshe} has put in its wells
D~{We} bottle something at {here}. Nobody breathes while they do it.~The rats at {here} have died in a straight line.
N~The first cough is heard at {here}, at a wedding.~{here} has hung sheets over the road.
N~A {healer} nobody sent for arrives at {here}, a day early.~A tent with a very clean flag stands at {here}.
X~The bottles go past {here} under guard. People there are told the price.~A broken {bottle} lies at {here}, and people are licking the stones.
V~The rich of {here} are well again.~In {here} you can tell by the cough who has money.
V~{here} signs, coughing.~A new flag hangs at {here}. It is spotless.
maps|the spoiling of every map|Nobody finds anybody any more, and {W} sells the way.|People draw their own maps, badly, and argue about them, and are never lost again.|to make every map in the land wrong but one
N~A signpost at {here} is turned by a hand's breadth.~{num} travellers sit at {here}, each sure that they are somewhere else.
V~The {map}s at {here} are replaced for free.~A man at {here} is giving away {map}s and will not take thanks.
X~A {caravan} goes past {here} three times in a week, always the same way.~{Wagon} tracks cross themselves at {here}.
D~The one true {map} is locked in {here}.~A light goes round and round in {here}, looking for the way out.
V~Messengers do not come back to {here}.~{Letters} lie in heaps at the gate of {here}.
S~{W} opens an office for lost people.~A long line of lost people leads to {W}, and it moves slowly.
dreams|the theft of all sleep|Nobody in the land has dreamt for a month, and people have started to do it awake.|{T} sleeps for three days, and the dogs run the place quite well.|to take the sleep of the whole land, and to keep it
N~Nobody at {here} remembers a dream since the new moon.~In {here} every {window} is lit at midnight.
D~{We} hang silk in {here}, and it fills from the inside.~Soft light pulses in {here}, like breath.
X~A pedlar at {here} buys nightmares, and pays well.~People queue at {here} with their eyes shut.
V~The bakers of {here} bake twice, because they forgot.~People in {here} walk into doors and thank them.
V~Someone in {here} does something in the night that nobody would do awake.~Two {guards} hold up a third at the gate of {here}.
S~{W} sleeps for the whole land, and smiles.~For one hour everybody yawns at once.
falsewar|a war made by hand|Both towns have won, and there is nobody left to hold the flags.|Two old enemies find out who wrote the {letters}, and go there together.|to start a war between two towns that do not want one
X~A {herald} is found dead at {here}, with the wrong arrow in him.~The arrow at {here} has fresh paint on it, in somebody's colours.
V~{here} reads an insult out loud that nobody wrote.~In {here} they are melting the garden gates.
N~{here} burns, and both sides say that it was theirs.~{here} is a black square with one pump in it.
D~{We} store {swords} in {here}, in two colours.~Crates of two kinds go into {here}, side by side.
V~The sons of {here} march out, singing, with new {shoes}.~There are only women, old men and one very ashamed boy at {here}.
S~{W} offers to settle it, for a price, with a sad face.~Two flags fly at the seat of {W}, and both are the wrong size.
stones|a tower made of houses|The tower is done, and it is the only {house} left.|The tower is carried home stone by stone, and every wall in {T} is a little crooked now.|to build one tower out of all the houses of {T}
N~The empty {houses} of {here} are taken away, one wall at a time.~There are doorsteps at {here}, with no {houses} behind them.
X~{num} {wagons} of stone pass {here} each day.~The road at {here} is a hand deeper than last month.
D~Something at {here} is woken, to do the lifting.~The hill at {here} has a handprint in it.
V~{here} gives up its {temple}, then its bath.~The people of {here} eat supper in the open, at the old address.
V~The {wall} of {here} is taken away, so there is no use in arguing.~{here} lies in the field without a wall, like a snail without a shell.
S~The last stone goes up. Someone is still inside it.~The shadow of a tower lies over three villages at once.
deadhired|the hiring of the dead|The dead work, the living watch, and nobody is paid.|The dead lie down in the middle of the {street}, and {T} buries them again, with better names.|to put the dead to work
D~{We} open {here} and take attendance.~The graves of {here} are open, and tidy.
N~The harvest at {here} is brought in by night, in total silence.~The fields of {here} were cut in one night, and there are bare footprints.
X~A gang mends the road at {here}, and none of them eats.~The road menders at {here} do not look up, and there are no flies.
V~Half the workers of {here} are sent home. They are too warm.~Idle people stand in {here} and watch their grandfathers carry bricks.
V~Someone in {here} knows a face in the row, and calls out to it.~A woman at {here} walks beside the workers and combs one man's hair.
S~{W} promises that nobody will be missed ever again.~A paper on every door says: your contract does not end.
winter|a winter that stays|Snow lies on the roofs of {T}, up to the {chimney}s, and it is very peaceful.|It thaws in one day. {T} finds three lost cows, a {wagon} and a tax man.|to keep the winter here, and to sell the firewood
N~It snows on {here}, and nowhere else.~A white ring lies round {here}, and the grass outside is green.
D~{We} carry blue fire down into {here}.~The door of {here} is so cold that it burns.
X~The pass at {here} closes, a season early.~Frozen {mules} stand at {here} like a monument to patience.
V~{here} burns its fences, then its chairs.~The people of {here} live in one single room, and share the stories out.
V~{W} sells wood at {here}, dry, by the stick.~A warm red light shines from one {shop} in {here}.
S~The sun comes up over {W} and nobody else.~There is a hole in the clouds. It has moved to where {W} lives.
roads|the closing of the roads|{T} is an island with fields around it.|The first {wagon} is kissed, driver and all.|to close the roads to {T}, one after another
X~A tree lies across the road at {here}. It was sawn.~A tree lies across the road at {here}, and its stump is very flat.
N~The bridge near {here} is taken apart by people with a plan and a flute.~The planks of the bridge near {here} are stacked by size.
X~A pit at {here} is as wide as the road. It has no bottom to speak of.~The road at {here} goes on, on the other side of nothing.
D~The old tunnel at {here} is filled with sand.~Sand runs out of {here} like out of a broken {glass}.
V~The last {caravan} for {here} turns round.~The {tavern} at {here} is shut, because there are no strangers left.
V~{W} offers {here} the only way out. It is through {whm}.~One single gate stands at {here}, new, and it opens inwards.
letters|the cheerful letters|There is nobody in {T} under forty, and the letters are very cheerful.|They come back with thin faces, and cannot stand the word "cheerful".|to have the young people of {T}, and to send home cheerful letters
V~{We} hire the young at {here}, for good money, far away.~Mothers at {here} are ironing the best shirts.
N~The first cheerful {letters} reach {here}.~{num} mothers at {here} compare {letters}, and go quiet.
X~A line of singing {wagons} passes {here}. Nobody on them is singing.~A shoe lies on the road at {here}, with a note in it, unreadable.
D~The work is in {here}, and it is not what was said.~From {here} comes the sound of many small {hammer}s.
V~{here} has a dance, and only the old come.~The dance floor at {here} is empty, and the fiddler plays on.
S~The young stop writing. The {letters} do not.~A room full of {clerks} is writing home.
coin|the ruin of the money|People in {T} pay with chickens, and the chickens know.|Somebody throws the new {coin} into the river. For a year nobody eats the fish.|to make the money in every purse worthless, and to own the rest
D~{We} strike new {coin} in {here}, day and night.~There is a steady beat under {here}, like a second heart.
V~{here} is given the new {coin}, one for one, with a smile.~At {here} someone finds out by accident that the new {coin} can float.
N~An egg at {here} costs as much as last year's hen.~A child at {here} plays shop with real money.
X~They take the old {coin} past {here}, under straw.~{Wagons} at {here} sink deep for a load of straw.
V~{here} pays its {guards} in promises, and they patrol in promises.~The {guards} of {here} are selling their boots.
S~{W} has all of the old {coin}, and one very strong table.~The seat of {W} has been given golden {nail}s.
beasts|the driving down of the beasts|The beasts live in {T} now, and keep it cleaner.|The beasts go home in a long line, and one of them shuts the gate.|to drive the beasts down onto the farms, and to be paid for driving them off
D~{We} light fires at the back door of {here}.~Every living thing runs out of {here}, and none of them eats another.
N~{here} loses its goats, its dogs and its courage.~The people of {here} sleep on the roofs.
X~Something large sits on the road at {here}, and is only tired.~The road at {here} has a bend in it since last night.
V~{W} offers hunters to {here}, by the head.~A row of trophies hangs at {here}, and they are all the same one.
N~{here} is left to them.~A bear looks out of a {window} at {here}.
S~{W} holds the only pen that is big enough.~There is roaring in the evening, and then it stops, on command.
words|the tax on words|{T} is quiet, and points.|On the first free day nobody in {T} stops talking, and most of it is about the weather.|to put a tax on every spoken word
V~{here} pays for shouting, which many find reasonable.~A box with a slit hangs in the {tavern} at {here}.
N~{here} pays for names, so everyone takes the shortest one.~All the children at {here} answer to one call.
X~Travellers at {here} are asked how many words they carry.~A {clerk} at {here} counts under his breath, and pays for it.
D~The unpaid words are kept in {here}.~A murmur stands in {here}, like water in a well.
V~A man at {here} is sold for a poem.~Someone has chalked a poem on a wall at {here}, and people walk by it slowly.
S~{W} alone may speak, and has nothing to say.~{Guards} pass by with cloth tied round their boots.
history|the writing of a new past|The {statue} in {T} has always been of {W}. Ask anyone.|The old names are cut back in, deeper, by the children.|to have the past written again, with {whm} in it
V~The {statue} at {here} is given a new face.~The {statue} at {here} has a clean head on a dirty neck.
N~A nice young man visits the old people of {here}, one at a time.~The old people of {here} agree with each other for the first time.
D~The records in {here} are copied, and the copies are kept.~Smoke comes out of {here} and smells of leather bindings.
X~A battlefield at {here} is moved to a nicer place.~{num} men at {here} are burying old {armour} in new ground.
V~{here} keeps a holiday that nobody remembers starting.~The people of {here} hold flowers and look at each other for help.
S~{W} reads aloud how it was. It was very different.~A {book} is given out at every gate, for free, and heavy.
wedding|a wedding without an end|{T} is married to {W}, all of it, for life.|The cake is eaten by the poor, and one swan is set free, and bites somebody.|to hold a wedding at {T}, and to let nobody leave it
V~Every {house} in {here} gets a golden card.~A golden card lies on every table at {here}, and no one has touched it.
N~{here} must give its cooks.~The kitchens of {here} are cold. A child is boiling an egg with great care.
X~{num} {wagons} of white cloth go by at {here}, with an escort.~The hedges at {here} are full of white threads.
D~The rings are brought up from {here}, in tongs.~The {guards} at {here} wear gloves and look away from the box.
V~{here} practises cheering.~Cheers go up at {here}, stop, and go up again a little louder.
S~The doors are closed behind the last guest.~Music comes out of the closed doors, and it has not changed since noon.
lamps|the taking of the light|It is dark in {T}, and people have stopped using their faces.|Every {window} in {T} is lit for a week, out of sheer spite.|to put out every light in {T}, and to keep them
N~The {lanterns} of {here} burn blue, and then do not.~{here} has gone to bed at sundown for a week.
D~{We} carry closed jars into {here}.~There is a line of light under the door of {here}, far too bright.
X~The beacon near {here} goes out, and a {ship} finds the rocks.~Planks and oranges lie about at {here}.
V~{here} buys {candle}s by weight, then by the thumb.~In {here} people carry one flame from {house} to {house}, like a baby.
V~The sun is late at {here}.~The cocks of {here} crow at noon, without conviction.
S~{W} sits in a very bright room, alone.~There is a glow on the clouds, over one single place.
idol|the digging out of an idol|It is standing now. It faces {T}.|The hole is filled in, and nobody plants anything on it.|to dig something very old out of a hill, and to stand it up
D~{We} dig at {here} and find a finger.~A mountain of fresh earth has grown beside {here}.
N~The men of {here} earn double, and talk half as much.~The men of {here} have earth under their eyelids.
X~A chain, each ring as big as a door, is dragged past {here}.~Two deep lines run along the road at {here}.
D~They free the face at {here}. Work stops for a day.~{num} diggers sit before {here} with their backs to it.
V~People in {here} dream the same face.~In {here} everyone draws in the dust with one finger, without looking.
D~It opens its eyes.~The shadow of the hill at {here} has moved, and the hill has not.
sea|the letting in of the sea|The {tower}s of {T} make good fishing.|The dam holds, and has a goat on it.|to let the sea in, as far as {T}
N~The salt line at {here} climbs by a finger a day.~The cabbages at {here} taste of tears, says the farmer. They taste of sea.
X~Someone takes the stones out of the sea wall at {here}, from below.~A seal looks over the wall at {here}.
D~The old gates under {here} are oiled.~A smell of oil and seaweed comes out of {here}.
V~{here} has crabs in the {cellar}.~The people of {here} are carrying their beds upstairs.
N~{here} is an island before the week is out.~Only the roofs of {here} show, and a hen on each.
V~The sea comes in at {here}, at night, like a cat.~There are waves at the end of the {street} at {here}.
faces|a watch of new faces|Everyone in {T} is very well behaved, and has the same small scar.|The real {guards} are found, thin and furious, and get their boots back.|to replace the watch of {T}, one by one
V~A {guard} at {here} comes home and greets his wife by her full name.~A {guard} at {here} salutes with the wrong hand.
D~The first one is kept in {here}, asleep.~{num} hammocks hang in {here}, and all of them are full.
X~A closed {wagon} goes through {here} every ninth night.~The dogs at {here} bark at one {wagon} and no other.
V~The {guards} of {here} no longer drink, joke or limp.~The {tavern} at {here} has stopped serving the {guards}. They have stopped coming.
N~{here} is searched by people who are too polite.~Every door in {here} has been closed again, very gently.
V~The {lord} of {here} smiles, and has a new scar.~At {here} the {lord} waves from the balcony, at the same speed for an hour.
harvest|the burning of the harvest|Bread is a word in {T}, and there is a man who sells it.|There is bread at the end. It is black, flat and shared.|to buy the harvest of the whole land, and to burn it
N~{We} buy the corn of {here} while it is still green.~The farmers of {here} have money, and look at their fields like strangers.
X~The corn goes past {here}, and not to any {mill}.~A trail of grain lies at {here}, and nobody is allowed to pick it up.
D~What cannot be burnt is walled up in {here}.~The rats are walking to {here}, from every side.
N~The fields of {here} burn for {num} nights.~The sky over {here} is orange, and it smells of toast.
V~A loaf costs a ring at {here}.~The bakers of {here} are guarded, and one has a wedding ring on every finger.
V~{here} opens its gate to anyone with a sack.~{W} hands out bread at {here}, one slice each, and shakes every hand.
door|the opening of a shut door|It is open. It is polite. It asks who is in charge here.|The door is shut, and somebody has to sit against it, in shifts.|to open a door that was shut for a reason
D~{We} find a door frame in {here}, standing by itself.~The wind at {here} blows out of the rock.
N~A traveller comes to {here}, and has never heard of rain.~A stranger at {here} pays with a kind of {coin} that has a third side.
X~The first {key} is stolen from {here}.~An empty box lies open at {here}, and the {lock} is not broken.
D~The door in {here} opens by the width of a hand.~Something has pushed letters out from under the door at {here}.
V~In {here} two of the same man meet, and one is upset.~There are too many people in {here}, and nobody arrived.
S~The door is put up in a better place, with a mat before it.~A bright straight line stands in the evening sky.
arms|the collecting of all weapons|{T} is perfectly safe, and has no say in it.|Every spoon in {T} is a {sword} again by the evening.|to collect every weapon in the land, for safety
V~{here} hands in its {swords} after a sad accident.~There is a {statue} of a broken {sword} at {here}, and it is not dry yet.
N~{here} must bring its axes, then its kitchen knives.~The bread at {here} is torn, not cut.
D~All of it goes to {here}, sorted by length.~There is a noise like cutlery in {here}, all night.
X~Travellers are searched at {here}, by armed men.~A heap of walking sticks lies at {here}.
V~Someone breaks into every {house} in {here}, by the front door.~There are no doors at {here} now, "since they are not needed".
S~{W} explains to a hall full of quiet people what happens next.~The {gong} sounds once, and everybody sits down.
trial|the trial of a whole town|{T} is found guilty, and is taken away in {wagons}, by the alphabet.|The case is dropped, and {T} keeps the cushions.|to put the whole of {T} on trial
X~A judge in a very good {cloak} asks the way at {here}.~Someone has left a visiting card on every stone at {here}.
V~{here} is accused of something, in a dead language.~A paper is nailed to {here}. It begins with "whereas".
D~The evidence is made in {here}, by careful hands.~People go into {here} with clean {scrolls} and come out with old ones.
N~{here} is asked to be a witness, and is told what it saw.~The people of {here} are learning something by heart.
V~The {gate}s of {here} are shut, so that nobody misses it.~Everybody at {here} is wearing their funeral clothes, to be on time.
V~The verdict on {here} was written before the crime.~{num} long {wagons} wait outside {here}, with straw in them.
treaty|a peace with a trap in it|There is peace. It says so on the fence.|The {contract} is read out line by line, and people laugh until line nine.|to sign a peace that nobody has read to the end
X~Two old enemies sign at {here}, and {W} holds the ink.~A white table stands in the field at {here}. It has two chairs, and a third behind.
V~{here} dances for peace, and sends its {soldiers} home.~The {soldiers} of {here} are planting onions, badly.
N~{here} finds itself in the small print.~A surveyor at {here} is measuring the children.
D~What the peace is for is hidden in {here}.~Songs of peace come out of {here}, with marching in them.
V~{here} may keep its {wall}, but not the gate.~The gate of {here} is carried off, politely, by twelve men.
S~{W} says the last line aloud, the one nobody read.~All flags in the land are taken in on the same evening, to be made alike.
luck|the locking up of all luck|Nothing goes right in {T} any more, and it goes wrong in the same order every day.|A coin is thrown in {T}, and stands on its edge, and everybody cheers.|to collect all the luck in the land, and to lock it up
N~A pedlar buys lucky things at {here}, and pays too much.~There is not one horseshoe left on a door in {here}.
V~Bread falls on the buttered side at {here}, every time.~The {tavern} at {here} has put its dice in a drawer.
X~{num} accidents happen at {here} on one morning, all of them small.~A {wagon}, a goose and a ladder lie in one heap at {here}.
D~What was collected lies in {here}, and hums.~A blind man walks out of {here} without a scratch.
V~{here} catches fire from a wet match.~People in {here} walk in the middle of the {street} and hold on to each other.
S~{W} throws a six, and another, and another.~Whatever is thrown in the air falls on the same side now, all over the land.`);
  // why it cannot simply be stopped: key | the fact | what the way out hangs on: K keepsakes in deep places, P a person, L a deep place, F a power, - any other place | how : score | how it is broken | which one
  // which one: H the person at the heart of it, O the one who governs the town, M the same and a thing that belongs to the one behind it, Y somebody close to them, 3 three people at the seat, L the deep place {D}, B a bridge, W a pass, I a mill, T the town, F another power, - a place on the way
  D.BARS = C(`
keepsakes|No blow reaches {W}. The strength is laid away in {kn} keepsakes, scattered in deep places.|K|craft:Insight|Bring the {kn} keepsakes together, and {W} bleeds like anybody else.|K
oath|The {lord} of {T} once swore never to raise a hand against {W}.|P|words:Conviction|The oath binds a {lord}. Somebody else would have to be {lord} for a day.|O
onlybridge|Everything {T} eats comes over one bridge, and {W} holds it.|-|craft:Strength|Feed {T} another way for nine days, and the bridge is only a bridge.|B
nobody|Nobody believes it. The people of {T} laugh, and then ask you to leave.|P|words:Charisma|Make one person see it whom nobody can laugh at.|O
law|{W} has the law on {wher} side, every line of it, with ribbons.|L|wits:Insight|The law was changed on one night. The older one still lies in {D}.|L
hostage|{W} holds somebody that {T} would never risk.|P|stealth:Agility|Get the hostage out first. After that {T} is not afraid any more.|H
unseen|Nobody knows that it is {W}. They bring {whm} their troubles about it.|P|wits:Insight|Prove it in public, with something {W} touched.|M
mirrorwound|Every blow that strikes {W} is felt by somebody in {T}.|K|craft:Conviction|Find the {kn} tokens that tie {W} to {T}, and break each one gently.|K
wages|Half of {T} is paid by {W}, and the other half would like to be.|-|trade:Charisma|Give them other work. It is slow and dull, and nothing hurts {W} more.|T
medicine|{W} has the only cure for something that half the {lords} suffer from.|L|craft:Insight|The cure is a common weed with a good name. It grows at {D}.|L
cannotdie|{W} cannot die while one certain person lives, and that person has done nothing.|P|words:Conviction|Bring the two together. One of them can let go, and it is not {W}.|H
worse|Behind {W} stands something worse, and {W} is the lid on it.|L|trade:Insight|Make another lid before you take off this one.|L
snowed|The only {army} that could help is on the wrong side of the pass.|-|patience:Stamina|Go over alone, and come back with a road and not with an {army}.|W
signed|The grandparents of {T} signed for it, all of them, and got a mill in return.|-|wits:Insight|Give back the mill. It was the price, and the paper says so.|I
moving|By night everything is moved, so that by day there is nothing to be seen.|-|patience:Awareness|Stay awake and follow one single {wagon} to its end.|-
witness|There was one witness, and the witness has lost every memory of it.|P|words:Insight|Walk the witness through that day again, step by step, in the same {shoes}.|H
beloved|{W} is loved for it. Children are named after {whm}.|-|patience:Charisma|Do not touch {W}. Show what it costs, one {house} at a time.|T
three|There are three of {W}, and nobody knows which one gives the orders.|P|wits:Awareness|Only one of the three is ever bored. Watch the hands.|3
halfdone|It is half done already, and to stop it now would bury {T}.|-|craft:Insight|Turn it. It cannot be stopped, but it can be led around {T}.|T
yourname|Your own name stands under the order. It is even your handwriting.|P|wits:Insight|Find the one who writes like you, and ask to see the pen.|Y
truename|{W} goes by a borrowed name, and nothing said against that name will hold.|L|wits:Awareness|The true name stands on a small stone at {D}.|L
thorns|A hedge has grown around {S} in one night, and it bites.|K|craft:Awareness|The hedge has {kn} roots, far apart, each in a deep place. Pull them.|K
spyfriend|{W} hears of every plan before it is finished. Somebody close is talking.|P|wits:Insight|Tell each friend another lie, and wait for the one that comes true.|Y
sanctuary|{W} never leaves holy ground, and nobody will draw a {sword} on it.|F|words:Conviction|Ask the ones who keep the holy ground whom it is meant for.|F
onehour|It can be undone in one single hour of the year, and that hour is close.|L|patience:Resilience|Be at {D} for that hour, awake, and do not talk to anyone in it.|L`);

  // the person at the heart of it: key | what they are (three eras) | who that is, in a sentence
  D.HEARTS = C(`
lordchild|chief's grown child|{lord}'s grown child|director's grown child|{H} is the {lord}'s only child, thirty years old, and tired of being called a child.
cook|cook of the great hut|cook in the {lord}'s {house}|cook on the top floor|{H} cooks for the {lord} of {T}, and hears everything that is said over soup.
partner|old partner in trade|former business partner|former business partner|{H} was {W}'s partner once, half and half, down to the last spoon.
twin|twin|twin|twin|{H} has {W}'s face, wears it better, and has suffered for it.
teacher|first teacher|old teacher|first teacher|{H} taught {W} to read, and is still a little afraid of how fast it went.
clerk|tally keeper|court {clerk}|court {clerk}|{H} wrote down what {W} said that day, and was told to write it again.
midwife|birth-mother|midwife|midwife|{H} was there at a birth in {T} that is in no {book}.
deserter|{soldier} who walked off|deserter|deserter|{H} was ordered to do it, looked at them, and went home instead.
liar|well-known liar|well-known liar|well-known liar|{H} has lied about everything for years, and this once it is the truth.
foundling|grown foundling|grown foundling|grown foundling|{H} was left at a gate forty years ago, with half a {seal} round the neck.
smith|charm maker|goldsmith|instrument maker|{H} made something for {W} long ago, and has not made anything since.
singer|singer of {T}|singer of {T}|singer of {T}|{H} sings one old song that {W} has forbidden, and sings it very well.
lord|chief of {T}|{lord} of {T}|director of {T}|{H} rules {T}, badly, kindly, and with a great many pillows.
spouse|one who left {W}|spouse who left {W}|spouse who left {W}|{H} was married to {W} for a winter, and came out of it with one bag.
gravekeeper|keeper of the bones|keeper of the graveyard|keeper of the cemetery|{H} buried someone for {W} once, and counted the fingers.
rower|raft man|ferry hand|ferry hand|{H} rowed {W} over the river on that night, and was paid far too well for it.`);

  // what became of that person: key | where they are: N hidden in a small place, S with the one behind it, D near a deep place, R on the road, T in the town, B at the place where you begin | in a sentence
  D.FATES = C(`
hiding|N|{H} has fled, and lives under another name, cutting hay with soft hands.
held|S|{H} is kept at {S}, in a good room with a bad door.
serving|S|{H} works for {W} now, of {hher} own will, and will not discuss it.
asleep|T|{H} has been asleep since that night. People bring flowers, and then stop.
thoughtdead|N|{H} is dead, people say. There is a grave, and it is a very light one.
wandering|R|{H} travels with a {caravan}, and never sleeps twice in the same {settlement}.
wrongname|D|{H} sits in a {cell} under somebody else's name, and finds that it is safer.
unaware|N|{H} has no idea of all this, and would like to get back to the goats.
yourstreet|B|{H} is living under your nose, and has already borrowed {coin} from you.
vows|N|{H} has gone to live among holy people, and may speak on one day a month.
rebel|D|{H} leads the ones who fight back, and is not good at it yet.
below|D|{H} lives underground with a lamp, a stove, and a list of whom to trust. It is short.`);

  // where the one behind it waits at the end: key | kind of place | in a sentence
  D.LAIRS = C(`
stronghold|keep|{W} waits in {S}, behind thick walls, with the table laid for two.
tower|tower|{W} waits at the top of {S}, and has had the stairs taken out.
ship|wreck|{W} waits aboard {S}, which has not sailed for years, and hums.
tent|camp|{W} waits in {S}, in the smallest tent. The big one is a joke.
guest|city|{W} lives in {S}, as an honoured guest, two doors from the {lord}.
crypt|temple|{W} waits below {S}, where the singing can only just be heard.
deep|mine|{W} waits at the bottom of {S}, where it is always the same hour.
island|islet|{W} waits on {S}, with one {boat}. The oars are kept in {wher} {bed}.
kitchen|farm|{W} waits at {S}, in an apron, peeling apples.
stars|observatory|{W} waits in {S}, and has seen you coming for three nights.
cellblock|prison|{W} lives in {S} by choice, in the last {cell}. {WShe} has the only {key}.
mound|barrow|{W} waits inside {S}, among people who do not interrupt.
counting|market|{W} waits at {S}, behind a counter, and will be with you in a moment.
green|heart|{W} waits in {S}, under the oldest tree, and has sent the birds away.`);

  // how you come into it: key | in a sentence
  D.DRAWS = C(`
nobody|You are a nobody from the road, and that is exactly what somebody was looking for.
paid|You were paid in advance, by a stranger who did not wait to say what for.
likeness|You look like someone. Three people have already crossed the street because of it.
debtor|You owe a small sum in {T}, and there is a way to work it off.
finder|You found the body. You were only looking for a place to sit down.
watcher|You were the only one looking out of the {window} at that moment.
carrier|You carry a {letter} for somebody who no longer exists.
wrongbed|You took the wrong {bed} at the {inn}. Somebody came for the one who had paid.
heir2|You have inherited a {house} in {T}, a leaking one, and what is under it.
promise|You promised a dying man something. You were being polite.
loser|You fought in the last war, for the ones who lost, and one of them remembers you.
dog|A dog has chosen you. It belongs to somebody who has disappeared.
listed|Your name is on a list. It is spelled wrong, and that has saved you once.
yes|Somebody asked a full room for help, and you were scratching your ear.`);

  // who pays first
  D.FIRSTS = L(`
the ferry people, who were told about it last
the bakers of {T}, who have to get up in it
the shepherds above {N}, whom nobody counts
the old, who say that it was worse before, and lock the door
the children of {N}, who have made a game of it
the {guards} of {T}, who are paid to stand in front of it
the {healers} of {T}, who have run out of thread
the pedlars, who carry it from place to place without knowing
the servants of the {lord}, who eat after everybody else
the prisoners, who cannot walk away from it
the widows of {N}, who had just begun to manage
the {scribes}, who know the numbers and are told to round them
the strangers in {T}, since somebody has to be to blame
the newly married of {N}, who had just painted the {house}
the miners, who feel it in the stone a week before the rest`);
  // who does well out of it
  D.PROFITS = L(`
{E}, who have bought {rope}, salt and {coffin}s in good time
a baker in {T}, who has two ovens and no conscience
the {lord}'s cousin, who has started to try on the {crown}
whoever sells {candle}s in {T}
a judge who is paid by the day
the {thieves} of {T}, who have never had such quiet nights
a landlord with {num} cold rooms and a warm smile
the {priest} of {T}, whose house is full again
{E}, who are the only ones still selling {mules}
a very small man in {N} with a very large {ledger}
the gravediggers, who are ashamed of it, and fed
a poet, who has found a subject at last
everybody who owed {coin} to somebody who has fled
the owner of the only {boat} at {N}
nobody at all, which is what frightens people most`);
  // what it costs to stop it
  D.COSTS = L(`
Whoever ends it will never be thanked, since it must never be known.
One of the good people of {T} will have to lie before the whole town.
{H} has to go back into the room {hshe} once ran out of.
The old bridge has to come down, and it was the only beautiful thing here.
Somebody has to take the place of {W}, at least until spring.
{T} will be poor for ten years. It will complain for twenty.
A friend of yours will be on the other side when it matters.
You will have to give back something that you have grown fond of.
{E} will get what they always wanted, unless someone thinks of that as well.
The truth comes out, all of it, and there is some about you.
There is not enough time for {N} and {T}. There is enough for one.
The last of a very old kind will not be here afterwards.
You will owe {F} a yes, and they do not ask for small things.
Someone has to stay behind and hold the door.
{W} will have to be forgiven by somebody, aloud.
The song, the cure or the {map}, whatever it was, will be lost with it.
Nobody will ever believe {H} again.
One night has to be spent alone in {S}.
The {gong} of {T} has to be melted, and people cry about it more than about the war.
You will know how it was done, and you will always be able to do it too.`);

  // what cannot go together: table, key, table, keys that are shut out then. Everything else may meet.
  D.CLASH = C(`
motives|refused|hearts|twin spouse
motives|refused|fates|asleep
motives|envy|fates|asleep
motives|second|fates|asleep
bars|witness|fates|asleep
deeds|changed|hearts|lordchild
motives|envy|hearts|foundling rower clerk
motives|second|hearts|foundling rower
who|double|motives|name remembered
who|oldlord|hearts|lord lordchild
who|hand|hearts|lord lordchild
who|general|motives|quiet
deeds|siege|bars|unseen moving
deeds|siege|lairs|guest
deeds|wedding|bars|unseen
deeds|wedding|lairs|deep
deeds|sea|lairs|island
hearts|lord|fates|unaware yourstreet
hearts|twin|fates|unaware
hearts|spouse|fates|unaware
hearts|lordchild|fates|unaware
bars|hostage|fates|hiding serving thoughtdead wandering unaware yourstreet vows rebel below
bars|cannotdie|fates|thoughtdead`);

  // what the land is like when it is over, by what the player did.  key | when | what it is like
  D.ENDINGS = {
    won: L(`
{after} {W} is gone from {S}, and somebody has already hung up washing there.
{after} On holidays people walk to {S}, to see how small it is.
{after} In {T} they argue about whether to put up a {statue} to you, and of which leg.
{after} The first {wagon} into {T} carries onions, and people cry over it before they cut one.
{after} Children play "{W}" now. Everybody wants to be {W}, and nobody wants to be you.
{after} The {gong} of {T} sounds for no reason at all, for a whole afternoon.`),
    talked: L(`
{W} opens the door in person. It ends at a table, and it takes until morning.
Nobody draws a {sword}. {W} listens, sits down, and asks what day it is.
It is over in one sentence, and {W} asks you to say it again.
{W} walks out of {S} alone, without a hat. Nobody in {T} knows where to look.
{H} and {W} talk for an hour. You stand outside and hold two cups.
{W} signs it all back, line by line, and keeps the pen.`),
    late: L(`
{late} You are a good story there, about somebody who nearly came.
{late} {S} has new curtains.
{late} The people from {N} walk past you on the road and do not stop.
{late} {W} sends you a card, with real sympathy.
{late} In {T} a chair is kept empty for you. It is not meant kindly.
{late} Then somebody very young asks you how it began.`),
    price: L(`
{T} is saved, and {F} hold the {key}s to it. They call it a loan.
It is over, and {E} have moved in, very quietly, with the same chairs.
{H} pays for it. {HShe} knew it before you did, and left you {hher} coat.
{N} is gone, and {T} is not. Nobody asks you which of them you chose.
{W} falls, and {T} finds out what {W} had been holding shut.
You win, and it is known how. People move their children to the other side of the {street}.`),
    joined: L(`
You sit down in the chair at {S}. It is warm, and it fits.
{W} grows old, and you do not mind the work. {T} learns to knock.
Someone comes up the road to {S}, a nobody, looking angry. You put some water on the fire.
You keep {W}'s {seal}, only for a while, and the while gets longer.
{T} is quiet, fed and afraid, and you have your reasons, all of them good.
You burn {W}'s name off the door of {S}, and stand there with the brush.`)
  };
  // what a person of that calling keeps their strength in: the keepsakes, drawn from here when there are any
  D.KEEPSAKES = C(`
shadow in a {bottle}|bottle shadow|{W} cut it off one evening and has cast none since.
milk tooth|tooth|It was {W}'s first, and it is still a little loose.
last {letter} from home|letter|It was never answered. That is where the strength is.
wedding shoe|shoe shoes|White, unworn, and size for size it is {W}'s.
lock of grey hair|hair lock|It goes on growing.
wax ear|ear wax|It hears what is said near it, and {W} hears it too.
little {gong}|gong|Nobody ever hears it, but {W} wakes up.
glass eye|eye glass|It looks toward {S}, whichever way you put it down.
broken {crown}|crown|{W} broke it and kept the smaller half.
child's {shoes}|shoes shoe|They are wet, and they have been wet for thirty years.
thimble of blood|thimble blood|It has not dried. It beats, very slowly.
{key} to no door|key|There was a door once. {W} had it taken away.
ring of rope|ring rope|Tied by a hangman, for a joke, which {W} did not forget.
burnt {book}|book|One page is left, and it is about a dog.
silver nail|nail|It held a picture. The picture was of {W} laughing.
stone heart|heart stone|It is an ordinary stone. {W} believes in it, and that is enough.
bird's skull|skull bird|It says {W}'s name when the moon is thin.
folded flag|flag|It belongs to a land that {W} was not allowed back into.`);
  D.KEEP_DEEP = L(`
It lies in the deepest room of {P}. Whoever laid it there did not run on the way out.
{W} carried it to {P} alone, and walked home for nine days.
Something in {P} was told to sit on it, and is still sitting.
It was bricked up at {P}, together with the bricklayer's lunch.
The people near {P} say that the frost never goes there now.
{W} had it walled in at {P}. The mason was paid with a very long journey.
It came to {P} in a {coffin}. There was a funeral, and people cried.
Someone has tried to take it out of {P}. He is still there, sitting beside it.`);
  // ==================================================================== HOW IT BEGINS
  // key | kinds of place it can happen in | something is happening (2 or 3 sentences) | what is there to grab : words | whom to speak to, in a sentence ({A}) | where to go, in a sentence ({P} deep place near, {Q} next town)
  D.OPENINGS = C(`
roof|town village inn city market|You have a roof, a bowl of soup, and a seat by the wall. {A} sits down across from you and puts a small box on the table. Then somebody shouts outside, and {she} runs.|the small box : box small|{A} is already at the back door, looking for a second way out.|The box has a drawing of {P} on its lid.
landmark|crossroads stones shrine battlefield bridge|You sleep at a landmark that everyone knows, and wake because it is being painted black. {num} people with brushes stop and look at you. One of them holds out a brush.|the spare brush, wet and black : brush paint|{A} holds the bucket and would rather hold anything else.|Black drops lead off down the road, toward {Q}.
sentenced|prison town city gallows|You are third in line before a judge who wants his dinner. The first is fined. The second is to hang. The judge looks at your paper, turns it over, and asks who wrote this.|the judge's {seal}, right in front of you : seal stamp|{A}, chained next to you, says that {she} can explain, for a favour.|Through the window you see the road to {Q}, and nobody on it.
passage|harbour bridge ford toll|You are a passenger, and the journey has just ended early. The {boat} sits on a sandbank, the crew argue, and you are ankle-deep in water. One crate has begun to knock.|the crate that knocks : crate box knocking|{A} is paying the crew not to open it.|There are lights on the bank. That must be {Q}.
newcomer|city town temple observatory tower|It is your first day in a house of learning. You have been given a grey coat, a broom, and one rule: not the third door. The third door is open.|the ring of {key}s left in the third door : keys ring key|{A} has been a newcomer here for eleven years.|On the wall inside hangs a plan of {P}, with today's date.
wanderer|camp plain wood hills spring crossroads|You travel alone, and tonight there is a fire already burning at your usual place. There is one bowl beside it, full. There are no footprints but yours.|the full bowl, still hot : bowl soup|After a while {A} steps out of the dark, and is as surprised as you.|From here you see one light, far off, about where {P} should be.
funeral|village town graveyard temple|You are at a funeral, because there was food. Six people carry the {coffin}. One of them stops, puts an ear to the wood, and turns white.|the hammer on the lid : hammer|{A} is the widow, and {she} is telling everyone to keep walking.|The grave was dug at {P}, which is odd, with a graveyard so near.
wedding|village town city inn|The wedding has everything but a groom. The guests look at the door, then at you, then at your {shoes}. Somebody puts a flower in your coat.|the ring on the cushion : ring cushion|{A} takes your arm and says, without moving {her} lips: "Smile, or we both die."|The groom's horse was seen on the way to {P}, without the groom.
auction|market town city harbour|They are selling the goods of a dead man, and lot seven is your own pack. You are fairly sure that you are not dead. The bidding is quite brisk.|lot eight, a locked case : case lot|{A} is bidding for your pack, and will not say why.|The dead man's {ledger} has one address in it, and it is {P}.
ferryrope|ford harbour bridge|You are in the middle of the river when the {rope} is cut. The ferry turns, slowly, like someone changing their mind. On the bank a man with an axe waves to you, kindly.|the loose end of the {rope} : rope end|{A} is the only other passenger, and {she} is packing stones into {her} coat.|The river goes to {Q}, whether you like it or not.
swap|inn town market|You wake up in the right room with the wrong hands. There is a ring on one and blood on the other. Someone knocks, and calls you by a very grand name.|the ring, a size too big : ring|{A} stands in the door with breakfast, and curtsies.|In the coat that is not yours there is an invitation to {Q}.
well|village town farm hermitage|A child has fallen into the well, and nine adults are discussing it. You have the longest {rope}. From below a voice says, quite calmly, that it is not alone.|the {rope}, already round your waist : rope|{A} says that the well was dry yesterday, and that {she} dug it.|Below, a passage leads off, toward {P}.
statue|town city market crossroads|At noon the {statue} is unveiled, and it is you. The nose is good. The crowd turns round, one after another, very slowly.|the veil, large enough to hide under : veil cloth sheet|{A} made the statue, and has gone the colour of plaster.|The base says that you died a hero, at {P}, next week.
hunt|wood hills plain marsh village|A white deer stops in front of you and drops something from its mouth. It is a hand's length of golden chain. Then you hear the dogs, and they are not after the deer.|the golden chain : chain gold|{A} arrives first, out of breath, and says "Run" as others say "Good morning".|The deer went up toward {P}, and looked back once.
lottery|town village city market|You bought a ticket to be polite, and you have won. Nobody claps. The mayor shakes your hand for too long, and somebody measures you across the shoulders.|the winner's red coat : coat red|{A} won last year. {She} has one minute, and talks fast.|The prize is at {P}, they say. They will take you there at dusk.
mistaken|inn town harbour city|"You are late," says a stranger, sits down, and slides half a {map} across the table. "They have changed the place." Then the stranger sees your face properly.|the half {map} : map half|{A} is that stranger, and {she} has a knife under the table, and hiccups.|The half you can see shows the way to {P}, and stops there.
fire|town village inn farm|The {inn} is on fire, and it is a very orderly fire. Everybody stands outside in their blankets. They count heads, they count again, and there is one too many.|the {bucket} that is being passed to you : bucket water|{A} is at the end of the line, dressed, with packed bags.|The extra guest is walking away up the road to {Q}.
bridge|bridge ford toll crossroads|Two armed bands meet in the middle of the bridge, and you are what is in the middle. Both have come to hand over a prisoner. Neither of them has brought one.|the white flag, on a good solid stick : flag stick|{A} speaks for the left side, and is looking at you with a sudden idea.|Under the bridge lies a {boat}, pointing toward {Q}.
barrow|barrow hills plain graveyard cave|You took shelter from the rain in the wrong hole. When the light comes, you are lying in a row, between two kings. Somebody has folded your hands.|the third king's {sword} : sword blade weapon|{A} is robbing the first king, and is having a terrible morning.|There are steps going down behind the last king, and warm air.
prisonbreak|prison keep|The wall of your {cell} falls down, and the people behind it say "Sorry, wrong one". They are about to leave. The {guards} are about to arrive.|the chain that held you : chain|{A} is in the next {cell}, and was the right one.|The hole leads out toward {P}, and somebody has marked the way with chalk.
parade|city town market|A parade goes by with music, horses and a cage. The person in the cage looks straight at you and says your name. The music stops so that everyone can hear it.|a drum that somebody has dropped : drum|{A} pulls you into a doorway and asks how long you have known {hm2}.|The parade will be in {Q} by tomorrow.
delivery|village farm mill hermitage inn|You have carried a parcel for nine days, and here is the door. The person who opens it reads the label, laughs, and shows you the date. It is forty years old.|the parcel, which has started to tick : parcel box package|{A} would like you to take it back outside now, please.|The sender's address is {P}. There is still time to complain.
tax|village town farm toll|The tax collectors have counted the village and found one person too many. Everybody points in a different direction. You are the only one who did not know that this is a game.|the tax roll, unwatched for a moment : roll list paper|{A} has pointed at you, and winks.|The rest of the {tax} waits at {P}, and it is not in {coin}.
storm|beacon harbour islet shoal inn|The storm has thrown a {ship} onto the rocks. You hold one end of a {rope}. Eleven people come up it. The twelfth is wearing chains, and says thank you.|the {rope}, and what is still tied to it : rope|{A} was the captain until an hour ago.|What the {ship} was carrying is on its way to {P}, by itself.`);
  // ---- how the header says what the land is
  D.LANDS = L(`
{L} is a land of {num} rivers, and each has somebody who says that it is theirs.
{L} lies between the hills and the water, and has been fought over by both.
People here call the land {L}. The maps are not so sure where it ends.
{L} is good country with bad memories.
{L} is a small land that has been drawn too large by everybody who has owned it.
Nobody ever meant to settle in {L}. The {wagons} broke down, one after another.
{L} was given to somebody as a present once, and not everyone who lived in it was told.
{L} is wide, green in the middle, and careless at the edges.`);
  D.HISTORY = [
    L(`The {d} came through here once, and people still date their quarrels from it.
Before the {d} there were twice as many towns. You can still find the doorsteps.
After the {d} everything was built again, a little lower and closer together.`),
    L(`Something was found here for the first time, and it has never been put back.
Somebody did a thing here that nobody had done before. The bench is still there.
It was here first, whatever it was. There are {num} museums, and they do not agree.`),
    L(`It has run out of one thing: {d}. People talk of it as of a dead uncle.
There used to be more of one thing: {d}. The place names have not noticed yet.
Everything here was made for something that is gone: {d}.`),
    L(`Everyone here knows the same tale, and everybody stops at a different place.
There is a tale here about a knock at the door. Nobody will tell it after dark.
Children here learn the tale before they learn to swim. In both cases nobody asks why.`),
    L(`A new power has got itself organised here, with stamps.
Somebody new gives orders here, and people are still learning when to stand up.
There is a new name on the gates, and the paint is wet.`),
    L(`Somebody warned them once. There is a {statue} of the ones who laughed.
There was a warning, long ago, and it was written down, and the paper was used for fish.
Half of the land believed the warning. They live on the hills now, and wave.`),
    L(`They rose against those who ruled here, and won, and then somebody had to do the accounts.
There was a rising. The {lord}'s chair was thrown in the river, and it is still used by the fishermen.
The rising failed, and is celebrated every year, a little louder.`),
    L(`One name made this land, and then the same name nearly unmade it.
Somebody great lived here. The great person's debts have not been paid.
One house rose so high here that the fall took {num} years.`),
    L(`There was a war here, against {d}, and both sides have kept the drums.
The war with {d} is over. It says so on a stone, which has been shot at.
They fought {d} here for nine years, and the grass is very good now.`)
  ];
  // ---- what people say about a place, a person or a power.  T true, W wrong.  {P} the place, {ten} the beast there, {ten2} one that is not there, {O} a thing that lies there, {X} a person, {Z} a power
  D.RUMOURS = {
    placeT: L(`
Do not sleep at {P}. {ten} lives there, and it does not sleep either.
Somebody went into {P} for {O}. We still have his hat.
There is {ten} in {P}. My brother has measured the footprints from a tree.
They say {O} is still lying in {P}. They say it from a good distance.
If you go to {P}, bring {candle}s. Bring one more than you have hands.
{P} is not empty. It was empty when I was young, and I liked it better.
My aunt left {O} in {P}. She says that "left" is not quite the word.
Stand on the road at {P} and listen. That is {ten}.
They pulled a man out of {P} by his belt. He only says one word now, and it is "big".
I would not go into {P} for {O}. I would not go there for two of them.
The goats turn round before {P}. They have met {ten}.
My cousin used to hunt near {P}. He has stopped, because of {ten}.
{O} is in {P}. I have it from the one who dropped it and ran.
There is {ten} in {P}. It is at home in the evenings.
Whoever brings {O} out of {P} can name a price. Nobody has named one yet.
I heard something breathe in {P}. My brother says {ten}. My brother does not joke.`),
    placeW: L(`
{P} is quite safe. Only {ten2}, and it is afraid of singing.
There is nothing in {P} any more. My cousin took it all, and lives in a {castle} now.
At {P} you only have to knock three times and say your mother's name.
{ten2} holds {P}, nothing else. Bring a big stick and you will be fine.
Nobody has ever been hurt in {P}. They have only been late.
The way into {P} is at the back, always. You cannot miss it.
The {lord} hid the good wine in {P}. That is all there is to it.
The thing in {P} died in the winter. We could smell it.
{P} has been swept and painted. They want to make an {inn} of it.
Children play in {P} all day. It is the safest place in the land.
If {ten2} comes at you in {P}, lie down. It respects that.
They caught the thing in {P}. It was {ten2}, and it was delicious.
In {P} there is only an old man who likes company.
You can walk through {P} with your eyes shut. I always do.
{O} was taken out of {P} years ago. I have held it in this hand.
The noise in {P} is the wind. It has always been the wind.`),
    personT: L(`
{X} pays well for silence. I would tell you more, but I have been paid.
Ask {X} where {hshe} was that night. Ask it from the doorway.
{X} is looking for somebody who is not from here. That is a hint.
{X} has not slept in {hher} own {bed} since the new moon.
{X} buys {rope}, lamp oil and bread for two. {HShe} lives alone.
There is something {X} wants so badly that {hshe} has stopped eating lunch.
{X} talks in {hher} sleep. It is all about {O2}, and the wall is thin.
You want {X} for a friend? Then ask about {O2}.
{X} {flaw}. Everybody knows it, and nobody says it.
{X} asked me nine questions. All of them were about {O2}.
Do not mention {X2} to {X}. {tie}
{X} is not unkind. {HShe} is only afraid of one thing, and will not say which.
{X} would be good to the right stranger. I am not the right stranger.
{X} cannot do it alone, whatever it is. {HShe} has said so to the dog.`),
    personW: L(`
{X} is a {lord}'s child in disguise. You can tell by the way {hshe} coughs.
{X} has buried {hher} money under the well. We have all dug there.
{X} killed a man once, with a spoon. It was a big spoon.
{X} never sleeps, and is in truth three people.
Do not take food from {X}. My neighbour did, and now he likes turnips.
{X} works for everybody. That is why {hshe} is always sitting down.
{X} won the {lord}'s hat at dice. On feast days {hshe} has to wear it.
{X} can talk to fish. The fish do not answer, and that is the sad part.
{X} is older than the {hall}. {HShe} remembers the tree it was made of.
{X} buried a husband, two wives and a {mule}, all in one week.
{X} used to be a pirate. You can see it from the way {hshe} holds a spoon.
{X} owns half of {Y}. {HShe} sleeps in a {barrel} to save on the {tax}.
{X} has a cousin with the same face, and they take turns.
{X} has never been seen in the rain. Think about that.`),
    powerT: L(`
{Z} have been seen at {P}. {sign}
Watch {P}. {sign} That is {Z}, or I am a goose.
{sign} That is at {P}. {Z} paid for it.
{Z} are up to something at {P}. They have brought their own chairs.
My sister cleans for {Z}. They have a {map} on the wall, with a mark on {P}.
People from {Z} asked me the way to {P}. They wrote down my answer, and my name.
There are strangers at {P}, polite ones. That is how you know {Z}.
The road to {P} has been busy at night. {Z} do not like the day.
Somebody asked too many questions at {P}. {Z} asked him to stop.`),
    powerTs: L(`
{sign} That is {Z}, or I am a goose.
{sign} {Z} paid for it, and they paid too much.
{sign} Two days before, {Z} came through and bought everybody a drink.
{Z} are up to something at {P}. They have brought their own chairs.
My sister cleans for {Z}. They have a {map} on the wall, with a mark on {P}.
People from {Z} asked me the way to {P}. They wrote down my answer, and my name.
{sign} Ask {Z} about it, and they talk about the weather.
{sign} I only say what I have seen. I have also seen {Z}.
{sign} Nobody has seen {Z} do it, and that is how one knows.
{sign} My uncle blames {Z}. My uncle is usually right, and always sorry.
{sign} You did not hear it from me. You did not hear it from {Z} either.`),
    powerW: L(`
{Z} are finished. They have not paid their cook since spring.
{Z} are all one family, and they are all called the same.
{Z} would never go near {P}. Something there laughed at them once.
{Z} give {coin} to anyone who can stand on one leg until noon.
{Z} are led by a very old goat. I have it from a man who sold them hay.
{Z} and {E} are the same people. They only change the hats.
{Z} are only a club for people with bad backs.
{Z} will be gone by spring. My knee says so.
{Z} and {E} have made it up. They share a cook now.
{Z} pay your debts if you learn their song.
{Z} are afraid of geese, every one of them.
{Z} were founded by my grandfather, for a joke.`),
    grand: L(`
{sign} That was at {P}, and nobody laughed.
Have you been at {P}? {sign}
My cousin comes from {P}. {sign} She has asked to sleep in our kitchen.
{sign} At {P}, yes. We have decided that it is the weather.
You came past {P}, did you not? {sign} Tell us that it is nothing.
{sign} That is at {P}. My mother has started to pack, and she never packs.
Nobody buys anything from {P} any more. {sign}
{sign} It was at {P}. A pedlar told us, and he had it in his face.
{sign} You will see it if you go to {P}. I would not go to {P}.
Somebody should do something about {P}. {sign} Somebody, I said.
{sign} They sent a man to {P} to have a look. He sends his regards.`),
    grands: L(`
{sign} Nobody laughed.
{sign} We have decided that it is the weather.
My cousin came from there last night. {sign} She has asked to sleep in our kitchen.
{sign} My mother has started to pack, and she never packs.
{sign} It was in nobody's interest to tell us. So somebody told us.
Have you heard? {sign} The dog will not go in that direction any more.
{sign} They say that it is nothing. They said it very quickly.
{sign} I have it from a pedlar, and he had it in his face.
{sign} My husband says that it is progress. He has stopped sleeping.
{sign} I am not worried. I have only moved the {bed}.
Listen. {sign} Now tell me that I am old and silly.
{sign} The {lord} calls it normal, and has packed.`)
  };
  // what somebody knows, told as a fact: T true, W wrong
  D.KNOWS = {
    placeT: L(`
{ten} keeps to {P}. {bad}
{O} lies in {P}. {She} has seen it, and has seen what it lies next to.
{P} is {days} away. The road is {road}.
{P} belongs to nobody on paper. {She} has read the paper.
{P} has one safe corner. It is {safe}.
Something lives in {P}. Those who saw it say {ten}. Those who ran say worse.
{O} went into {P} in a sack. The sack came out again.
{P} can be seen from the third hill, and it can see you.
Whoever goes to {P} should go by day, and eat first.`),
    placeW: L(`
{P} has been empty for years.
There is {ten2} in {P}, and nothing worse.
Nobody has ever found anything in {P}.
{P} can only be entered at midnight.
{P} was cleared out last spring by {soldiers}.
{P} is a wool store now, and very clean.
Whoever knocks at {P} is given soup.
{ten2} lived in {P} once. It was stuffed and sold.
{P} has sunk. You would need a {boat}.`),
    personT: L(`
{X} lives in {Y}, and does not like to be found.
{X} would give a lot for {O2}.
{X} {flaw}.
{X} and {X2} have history. {tie}
{X} has one fear. It comes when {cue}.
{X} asked about {O2} in three different places last month.
Say "{O2}" at midnight, and {X} opens the door.
{X} is easy to find. Go to {Y} and ask who is late.
{X} and {X2} do not eat at the same table. {tie}`),
    personW: L(`
{X} is dead, and {she} has been to the funeral.
{X} has never left {Y} in {hher} life.
{X} is a cousin of whoever leads {E}.
{X} can be bought with sweets.
{X} hates {X2} because of a horse.
{X} cannot swim, cannot ride and cannot count.
{X} has {num} children, all of them in the {guards}.
{X} gives {coin} to anyone who sings outside the {window}.
{X} left {Y} yesterday, and took the good chairs.`),
    powerT: L(`
{L2} leads {Z}, from {Y}.
There is one order that {Z} would refuse. It is {crack}.
{Z} and {E} are at each other's throats.
{Z} want only one thing. It is {goal}.
{Z} have people at {P}. {sign}
{Z} have been to {P}, and they counted the doors. {sign}
{L2} signs for {Z}, and reads what is signed.`),
    powerTs: L(`
{L2} leads {Z}, from {Y}.
There is one order that {Z} would refuse. It is {crack}.
{Z} and {E} are at each other's throats.
{Z} want only one thing. It is {goal}.
{sign} That is the work of {Z}.
{sign} {Z} did that, and they will not stop there.
{L2} signs for {Z}, and reads what is signed.
{sign} Ask who was seen there the evening before. It was {Z}.`),
    powerW: L(`
{Z} have made peace with {E}.
{Z} are broke.
{Z} are led by somebody from {N}.
{Z} have given up.
{Z} never carry {swords}.
{Z} only want {cover}. They have said so.
{Z} take anybody, at once, for good pay.
{Z} have split in two, and both halves are looking for a hall.
{Z} were bought last week, by a man with a small dog.`)
  };
  // what is hidden in a place: what | how it is found
  D.SECRET_PLACE = C(`
A door behind the {barrels} leads to {P}.|Follow the draught: the {candle} points at it.
{X} is being hidden here, in the room over the kitchen.|Count the plates that go up the stairs.
{O} was here for a night. It was on its way to {P}.|The floor shows where something heavy stood. The dust is a night old.
Every seventh stone in the {wall} is hollow.|Knock, and listen for the one that answers.
{F} keep a room here, and nobody admits to owning the {key}.|Ask who pays for the empty room.
A list of {num} names is cut under the big table. {X} is on it.|Drop something, and look up.
The well has a side door, a hand above the water.|Go down for the {bucket}, when the sun stands straight over it.
The graves here are in the wrong order. One of them is a stair.|Read the dates aloud, one after another.
Somebody from {F} is buried here under a goat's name.|The goat has flowers, and goats eat flowers.
The {letter} that began the quarrel with {Q} was written here.|The same bad pen is still on the {shop} counter.
{X} meets someone here on moonless nights, and pays.|Stay awake once, without a light.
There is a second {cellar} under the {cellar}, and it is warm.|Pour water on the floor and see where it goes.
The oldest wall here belongs to {P}. It was carried over, stone by stone.|Compare the mason's marks.
{O} is said to lie at {P}. The people here know that it was moved once.|Get the oldest person here to talk about the flood.
A {map} of {P} is painted on the back of the big picture.|The picture hangs a little too far from the wall.
{num} {swords} lie under the threshold, wrapped in oilcloth.|One step sounds different from the rest.
The dogs here will not go near one certain corner.|Walk a dog round the walls, slowly.
A bird comes here for {F} on the ninth day of every month.|Somebody buys seed, and keeps no hens.
{X} is owed a great deal here. Everybody has agreed not to mention it.|Say {X}'s name and count the coughs.
One picture here has eyes that were painted later. Behind it there is a hole.|Dust gathers on all the frames but one.
A child's bed is made here every day, and there is no child.|Look which {window} is lit at supper time.
The stream here comes out of {P}. Things float down it.|Put a net across it for one night.
The {tavern} waters its {ale} from a spring that comes out of {P}.|It tastes of iron, and the cook knows it.
Two families here have the same child, on different days.|Ask for the name twice, in two {houses}.
{X} is dead on paper here. There was even a good funeral.|The {coffin} was carried by two people, easily.
Somebody from {F} pays for one {window} to stay lit.|Stand under it on the first night of the month.
The old {seal} of {N} is still in use. It signs things for {F}.|Compare a new paper with a very old one.
A row of names is painted under the paint. All of them went to {P}.|Scratch a little, low down, by the door.
{O} was made here, and the one who made it regrets it.|Look for the workshop that has not been opened for years.
The way into {P} has a price. It is paid here, in the kitchen.|Order the dish that nobody orders.
The town fool is the cleverest person here, and works for {F}.|Watch who laughs last.
Every ninth {barrel} that comes in is empty, and goes out full.|Knock on them. It is a matter of ears.
The big bed upstairs has a false floor. {X} has slept under it.|Drop a pebble, and listen how far it rolls.
The bridge was built with one stone too many. It has a hollow.|Count the stones from the left bank.
{X} knows the way into {P}, and talks when drunk.|Buy a drink, and then buy none.
Whoever is buried behind the {hall} was still knocking.|Look at the grass. It was cut from below.
The way to {P} is much shorter from here, if you do not mind crawling.|The goats leave dry and come back wet.
Nobody here was born here. They came together, in one night, from {P}.|Ask three of them where they learned to swim.
{F}'s leader was born here, under a plainer name.|The doorpost has heights cut into it, and one name is scratched out.`);
  // what the ground does at four ticks of its clock: the warning | what comes
  D.HAZARD = {
    plain: C(`The larks stop, and the grass bends the wrong way.|A grass fire comes over the rise, as wide as you can see.
Dust stands on the horizon like a wall.|A herd comes through, and it is not going around.
The hares run past you, all in one direction, and do not look at you.|Fire, and it is faster than a horse.
The sky goes yellow at the edges.|Hail comes down, in pieces as big as your fist.
The ground trembles, a little, and does not stop.|A crack opens across the flat land, as straight as a street.
The wind drops, and every blade of grass stands up.|A whirlwind walks across the land, tall and thin, choosing.`),
    forest: C(`The birds leave, all together, without a word.|A storm brings down the old trees, one on top of the other.
There is a smell of smoke, and no smoke.|The undergrowth burns, low and very fast.
The wood creaks, though the air is still.|The ground slides, and the trees go with it, standing.
The mushrooms open, all of them, in one breath.|The air fills with yellow dust, and it burns in the chest.
Water runs down the path to meet you.|The brook comes through as high as your belt, with logs in it.
All the leaves turn their pale side up.|A storm breaks, and lightning takes the tallest tree, and then the next.`),
    hills: C(`Small stones begin to roll by themselves.|The slope lets go, with everything on it.
The mist comes up out of the valley, knee-high.|You cannot see your own hands, and the cliffs know it.
The sheep leave the slope, quickly, and do not eat on the way.|Half the hillside comes down behind them.
Thunder stands on the next hill, and it is looking at this one.|Lightning runs along the ridge like a rat on a beam.
The stream has stopped.|It had only gone to fetch the rest. It comes down as a wall.
It gets cold, all at once, as if somebody had opened a {cellar}.|Snow falls, out of season, so thick that the path is gone.`),
    mountain: C(`The snow above you sighs.|It comes down, all of it, and takes the path along.
Your hair stands up, and the iron rings hum.|Lightning strikes the ridge, again and again, like someone looking for you.
A single stone goes past, whistling.|The rest of the slope follows it.
The ice under your feet says one short word.|It opens, blue and very deep.
The wind turns, and brings up the smell of the valley.|A white storm closes over you, and up and down are gone.
The path ahead has begun to steam.|The mountain clears its throat, and hot ash falls.`),
    marsh: C(`The water is a hand higher than it was at noon.|The path goes under, and the current has plans.
The small lights come closer and form a line.|The gas catches, and the marsh burns blue.
The frogs have stopped, and now the midges stop as well.|A black wave comes through the reeds, slow, and full of trees.
The posts of the path are lower than they were.|The whole path sinks, by the length of an arm.
The mist turns green at the bottom.|It is bad air, and it is deeper than you are tall.
Something under the mud lets out a long breath.|The ground rolls over in its sleep, and you are on it.`),
    desert: C(`The horizon turns brown.|The sand comes, and it takes the skin off the paint.
The lizards all go underground at once.|The dune under you starts to slide.
Your shadow has gone soft at the edges.|The heat comes down like a lid, and nothing can walk in it.
Far off, the sand is lying in the air.|It arrives, and it does not stop for a day.
The ground sounds hollow, step after step.|The crust gives way, and there is a great deal of nothing below.
There is a smell of rain, and no cloud.|A river comes down the dry bed, brown, fast, and taller than a man.`),
    coast: C(`The sea goes out, much too far.|It comes back, much too far.
Foam blows over the cliff like snow.|The cliff edge breaks away, a street's length at a time.
The gulls walk inland, in a line.|A storm stands up out of the sea and comes ashore.
Every pool on the beach shivers at once.|The beach moves, and what was firm is soup.
The fog comes in with straight edges.|You cannot see the cliff. The cliff has not moved.
The caves below have begun to boom.|The tide comes up through the holes in the rock, as high as a {house}.`),
    sea: C(`The swell goes flat, and the wind holds its breath.|A squall hits from the side it was not watching.
The water grows a long dark line.|A wave without any relatives comes by, as high as a {house}.
The gulls sit down on the water, all of them, facing one way.|A wall of rain comes over, and the {boat} fills from above.
A cold breath comes up from below.|The water sinks in the middle, and begins to turn.
The rigging hums, and small blue lights sit on the mast.|Lightning strikes the water all around, like someone feeling for you.
You smell land, and there is none.|Rocks, everywhere, as if they had come up to look.`)
  };
  // roads: kind | First | Arcanus | Cyberverse | days in tenths
  D.ROADS = C(`
paved|the wide trail|the paved road|the highway|7
track|a trodden trail|a cart track|a service road|10
path|a footpath|a footpath|a footpath|12
wild|no path at all|no path at all|no path at all|15
boat|by {boat}|by {boat}|by {boat}|10`);
  D.DANGER_NONE = L(`
None worth telling.
Nothing has ever happened on it, and people are a little ashamed of that.
The worst thing on it is the walking.`);
  D.DANGER = L(`
None worth telling.
Loose stones and long shadows.
Something has been following the last {num} travellers.
{Raiders} ask for a toll, and are proud of being polite.
{ten} keeps to this way.
People go in pairs here, and even so.
Whoever took this road last week is still on it.
Some of the stones here turn under your foot, and they do not say which.
The edge of the road has been falling off, a little every year.
Whoever walks here alone sings loudly, to sound like two.
The people who live near it go the long way round.
Three went in at this end, and at the other end somebody is still waiting.
There are more boots lying along it than feet would explain.`);
  D.BLOCKED = C(`
The bridge is out, and the rest of it is in {Q}.|repair
A landslide covers the way, still warm.|dig
{F} have closed it, with a pole and two bored {guards}.|talk
Thorns have grown across, thick as an arm, in one summer.|cut
The river has taken this way for itself.|swim
The path ends at a cliff that was not there last year.|climb`);
  // names for inns and ships
  D.INN_A = L(`
Patient
Drowned
Second
Honest
Crooked
Sleeping
Golden
Late
Laughing
One-Eyed
Blue
Burnt
Merry
Thirsty
Grateful
Limping
Quiet
Lucky
Married
Forgotten`);
  D.INN_B = L(`
Goose
Bishop
Kettle
Mule
Widow
Lantern
Trout
Fiddler
Pig
Uncle
Hat
Heron
Magpie
Spoon
Miller
Badger
Crow
Barrel
Ghost
Cousin`);
  D.SHIPS = L(`
Late Apology
Good Cousin
Paid Debt
Sister's Share
Third Attempt
Warm Supper
Honest Mistake
Widow's Weather
Never Again
Long Way
Borrowed Star
Small Miracle
Quiet Uncle
Better Judgement
Almost There
Second Husband
Fair Warning
Empty Promise
Mother's Advice
Last Order`);
  D.NUMS = 'two three four five six seven eight nine'.split(' ');
  D.GODKINDS = 'Light,Nature,Storm,Magic,Madness,Order,Dream,Erudition,Destiny,Luck'.split(',');
  // ---- the beasts, as people call them (the kinds are the six of the rulebook)
  D.BEASTS = {
    Charger: C(`
a one-tusked boar|It has lost the other tusk in somebody, and it is still cross about it.
a bark-skinned bull|Its hide is bark, and things nest in it.
a ridgeback|It is all neck, bristle and bad news.
a door-high ram|It stands as high as a door, and it treats doors the same way.
a one-eyed ox|It pulled a plough once. It remembers who held the reins.
a neckless brute|It has horns, it has shoulders, and nobody has ever found the neck.
an old rhinoceros|It is a mother, and it has views on strangers.
a six-legged stag|It has six legs, and it uses all of them at once.`),
    Prowler: C(`
a pale cat|It is longer than a bed, and it moves like something poured.
a lone pack leader|Its pack is gone, and it still gives orders.
a grey wolf|It walks upright when it is tired.
a long-armed ape|Its arms are longer than your spear, and it knows that.
a lynx in a scarf|The scarf is knitted. Nobody has asked for it back.
a black hound|It casts two shadows, and only one of them moves with it.
a striped hunter|It hunts at the same hour every day, like someone paid for it.
a calf-sized fox|It steals first and wonders about it later.`),
    Juggernaut: C(`
a stone bear|It has slept so long that it has grown a crust.
a house slug|It carries a shell like a house, and there is smoke from the top.
a barn toad|It is the size of a barn, and the barn was good at jumping.
an armoured badger|It has grown its own armour, and polishes it on the walls.
an old tortoise|People had taken it for a hill, and one of them had built on it.
a mud giant|It is mud and roots, and it has learnt to stand.
a cave ox|It is blind, very wide, and quite sure of the way.
a mole with hands|It has hands, and it has begun to use tools.`),
    Herbivore: C(`
a grey herd|They are deer, tall and quiet, and they do not scatter. They close up.
a goose army|They have never lost. They sleep in shifts.
a moss goat family|Moss grows on them, and small birds live in the moss.
a line of tree cattle|Trees grow on their backs, and they walk as if not to spill them.
a crowd of hares|They move as one, and they turn to look as one.
a white elk|It lets nobody near, and it never quite leaves.
a long-necked troop|They see you before you see the hill they stand behind.
a shaggy herd|They are cattle, twice too large, and they lie down wherever they like.`),
    Ambusher: C(`
a lid spider|It lives under a lid of earth, and it opens the lid from inside.
a man-thick eel|It is as thick as a man, and it has learnt about steps.
a false stone|It is not a stone. It has been not a stone for years.
a trap-mouthed plant|It has a mouth like a trap, and it remembers faces.
a humming snake|It hums like a person who is busy with something.
a door crab|It wears a door on its back, with the handle still on.
a sand sleeper|It lies under the ground with nothing but patience.
a great heron|It stands like a post, and it eats bigger things than fish.`),
    Scavenger: C(`
a crow council|They have learnt a few words, and all of them are last words.
a bone-pecker|Its head is bald and red, and it is always just looking.
a rat parade|They walk in rows, and the first one carries something.
a limping jackal|It limps only when it is watched.
a polite hyena|It waits until everybody has finished. Then it asks for the bones.
a floor of beetles|There are so many that the ground seems to breathe.
a trio of old vultures|They have a friend with them, who is new and very eager.
a funeral bear|It follows funerals, at a decent distance.`)
  };
  // which row of the book's table "where they live" a kind of place belongs to: 0 open, 1 edges, 2 a door or a ford, 3 deep, 4 where others died
  D.LIVES = { plain: 0, hills: 0, farm: 0, dunes: 0, saltworks: 0, spring: 0, wood: 1, heart: 1, orchard: 1, hermitage: 1, tower: 1, beacon: 1, stones: 1, crag: 1, observatory: 1, camp: 1, town: 1, city: 1, village: 1, market: 1, harbour: 1,
    bridge: 2, ford: 2, inn: 2, crossroads: 2, toll: 2, mill: 2, pass: 2, shrine: 2, keep: 2, water: 2, marsh: 2, shoal: 2, islet: 2, mine: 3, cave: 3, quarry: 3, temple: 3, prison: 3,
    ruin: 4, barrow: 4, battlefield: 4, gallows: 4, graveyard: 4, wreck: 4 };
  D.AFTER_OF = { siege: 'siege', changed: 'trial', drought: 'famine', nameless: 'silent', border: 'held', debts: 'held', plague: 'plague', maps: 'flight', dreams: 'silent', falsewar: 'fire', stones: 'flight', deadhired: 'haunted',
    winter: 'famine', roads: 'famine', letters: 'silent', coin: 'famine', beasts: 'flight', words: 'silent', history: 'held', wedding: 'feast', lamps: 'haunted', idol: 'haunted', sea: 'flood', faces: 'held', harvest: 'famine',
    door: 'haunted', arms: 'held', trial: 'trial', treaty: 'held', luck: 'fire', crown: 'held', bones: 'haunted', debt: 'held', peace: 'silent', water: 'famine', cure: 'haunted', map: 'flight', army: 'held', gold: 'flood',
    star: 'haunted', song: 'silent', children: 'silent', beast: 'flight', bread: 'famine', votes: 'haunted' };
  D.TONES = ['Cartoonish', 'Legendary', 'Neutral', 'Legendary', 'Cartoonish', 'Neutral', 'Cartoonish', 'Neutral', 'Legendary', 'Neutral'];
  // ---- plain words that another era says otherwise (outside braces only): [First Era, Cyberverse]
  D.SWAP = {
    F: C(`
town square|meeting ground
shipping lists|fishermen's tales
customs shed|sorting shed
floor wax|beeswax
wall of clocks|wall of sun sticks
cranes|lifting poles
crane|lifting pole
rails|log tracks
balcony|platform
stove|hearth
sandwich|honey cake
mattress|bed of furs
rigging|ropes
lemons|sour berries
tea|herb brew
sheets|hides
sheet|slab
cupboard|corner
corridor|passage
upstairs|back
glasses|shells
tube|hollow log
trapdoor|trap
mirrors|polished shells
mirror|polished shell
buckles|beads
plaster|chalk
carriages|sledges
carriage|sledge
paving|stone floor
inspector|chief's cousin
account|tally
minute|moment
calendar|notched stick
gas|bad air
marble|pebble
helmets|hoods
helmet|hood
sugar|honey
bill|debt
stairs|steps
stair|row of steps
parrot|crow
choir|singing circle
tunnel|crawlway
ink|soot
gang|crew
which alphabet|which tribe's
ironing|brushing
shirts|hides
shirt|hide
carpenter|hut builder
shoemaker|shoe stitcher
shops of|stalls of
chess club|stone-game circle
tray|flat hand
warehouse|store hut
drawer|basket
cups|bowls
cup|bowl
toast|burnt cake
offices|huts
pump|post
cannons|war drums
towns|villages
town|village
city|gathering
inns|longhouses
inn|longhouse
taverns|mead halls
tavern|mead hall
statues|standing stones
statue|standing stone
gallows|stake
ships|great canoes
ship|great canoe
lords|chiefs
lord|chief
coins|shells
coin|shell
swords|spears
sword|spear
mules|oxen
mule|ox
horses|oxen
horse's|ox's
horse|ox
clocks|sun sticks
clock|sun stick
glassy|smooth
glass|polished shell
papers|marked hides
paper|bark
iron|flint
steel|flint
wardrobe|great drum
museums|story huts
museum|story hut
books|story hides
book|story hide
kings|high chiefs
king's|high chief's
king|high chief
queen|high mother
mayor|chief
barrels|baskets
barrel|basket
crates|baskets
crate|basket
wagons|sledges
wagon|sledge
judge's|elder's
judge|elder
court|circle
votes|raised hands
vote|raised hand
lawyer|loud cousin
ledgers|tally sticks
ledger|tally stick
letters|messages
letter|message
maps|way hides
map|way hide
keys|bone pegs
key|bone peg
locks|knots
locked|tied shut
lock|knot
notebook|tally stick
postcard|knotted cord
cards|bones
card|bone
fiddlers|drummers
fiddler|drummer
fiddle|drum
tax collectors|tribute collectors
tax|tribute
contracts|sworn cords
contract|sworn cord
candles|rush lights
candle|rush light
lamplight|firelight
lamps|torches
lamp|torch
schools|teachers' huts
school|teacher's hut
temple|sacred ring
bakers|bread makers
baker's|bread maker's
baker|bread maker
soldier's|spear-bearer's
soldiers|spear-bearers
soldier|spear-bearer
priest|bone-reader
chimney|smoke hole
windows|doorways
window|doorway
uniforms|painted faces
uniform|war paint
flagpoles|banner poles
flags|banners
flag|banner
landlord|owner of the hut
dice|bones
desk|flat stone
office|hut
clerks|counters
clerk|counter
shops|stalls
shop|stall
coffins|burial baskets
coffin|burial basket
buttons|beads
button|bead
biscuit|honey cake
plates|bowls
plate|bowl
carpet|furs
trousers|leggings
cutlery|flint on flint
fountain|spring
receipts|tally marks
signpost|marked post
barber|tooth puller
poems|songs
poem|song
poet|singer
tickets|marked stones
ticket|marked stone
maids|helpers
horseshoe|lucky bone
oranges|gourds
cabbages|roots
cabbage|roots
crowbar|pole
rents|shares
rent|share
curtains|door hides
curtain|hide
shutters|door flaps
the alphabet|age
commas|knots
servants|helpers
servant|helper
cannon|war drum
wine|mead
golden card|red garland
golden|bone
gold|amber
silver|polished bone
money|shell money
cash box|shell bag
purse|pouch
stamps|burnt marks
stamp|burnt mark
seal|thumb mark
hotel|longhouse
umbrellas|hats
umbrella|hat
bricks|clay lumps
brick|clay lump
chain|rope
chains|ropes
tin|gourd
wheel|roller
wheels|rollers
trader|bead trader
library|story hut
printed|painted
metal|flint`),
    C: C(`
taverns|bars
tavern|bar
castles|tower blocks
castle|tower block
swords|sidearms
sword|sidearm
scrolls|data files
scroll|data file
lords|directors
lord|director
heralds|couriers
herald|courier
mules|cargo drones
mule|cargo drone
horses|bikes
horse's|bike's
horse|bike
lanterns|glow strips
lantern|glow strip
kings|founders
king's|founder's
king|founder
queen|founder
candles|lamps
candle|lamp
cloaks|coats
cloak|coat
guilds|corporations
guild|corporation
scribes|archivists
scribe|archivist
crowns|badges
crown|badge
wagons|haulers
wagon|hauler
cart's|hauler's
carts|haulers
cart|hauler
inns|hotels
inn|hotel
gallows|execution chamber
ploughs|tills
plough|tiller
abdicates|resigns
arrows|darts
arrow|dart
bowshot|rifle shot
shoemaker|bootmaker
stables|garages
stable|garage
smithy|workshop
barrels|crates
barrel|crate
torches|lamps
torch|lamp
moat|ditch
messengers|couriers
messenger|courier
chalk|marker
axes|cutters
axe|cutter
carriage|car`)
  };
  // ---- an honest warning on arrival: what the kind of beast leaves behind (sign, smell or sound) ...
  D.WARN = {
    Charger: C(`
sign|Something has run into the rock here, again and again, at the height of your ribs.
sign|A {wagon} lies on its back here, with one round hole in the bottom.
smell|It smells of hot animal and crushed grass, close by.
sign|The earth is torn in long straight lines, and all of them start running at the same place.
sound|Something snorts, stamps twice, and waits.
sign|Whatever stood in the way here has been walked through, not round.`),
    Prowler: C(`
sign|There is not one bird here. They have gone to be somewhere else.
sign|A dog's rope lies here, bitten through, and there is no dog.
smell|It smells sharp, like a cat that owns the place.
sign|There are scratches above your head, in fours, and they are deep.
sound|Something small breaks behind you. When you stop, it is quiet at once.
sign|Something has been dragged up high here, and hung there to keep.`),
    Juggernaut: C(`
sign|Something has pushed its way out of here once, and took the edges along.
sign|There is one footprint here. You could sit in it.
sound|The ground gives a slow knock, and dust falls from a height.
sign|Stones as big as a cow have been pushed aside, like crumbs.
smell|It smells of old stone and warm breath, a great deal of breath.
sign|Everything up to the height of a roof has been rubbed smooth by something passing.`),
    Herbivore: C(`
sign|Everything green is gone here, up to your eyes, and the droppings are fresh.
sound|Many feet shift, somewhere near, and then stop together.
sign|A path as wide as a road goes through here, and no {wagon} has made it.
smell|It smells of hay and hide, and of being outnumbered.
sign|Someone has painted a warning on a board here, and the board has been trodden on.
sign|Tufts of hair hang on everything rough here, as high as you can reach.`),
    Ambusher: C(`
sign|There is a clean path here, and nobody uses it.
sign|All the tracks lead in. You look for the ones that lead out, and look again.
sign|A shoe, a hat and a bag lie here in a line, each a step further in.
sound|It is so quiet that you can hear something being quiet.
smell|It smells sweet here, like a kitchen, and there is no kitchen.
sign|One patch of ground here is much cleaner than all the rest.`),
    Scavenger: C(`
sign|The bones here are picked clean, and stacked.
sound|Something laughs, or coughs, and others answer from three sides.
smell|It smells of what is left when everything is over.
sign|Every pocket on the ground here has been turned out.
sign|Black feathers lie about, and a boot, and what was in the boot.
sound|There is a small sound of many small teeth.`)
  };
  // ... and how bad it is, by the level of the place: 1-2, 3-6, 7-12, 13-20, 21-30. Absolute, so that it is true for anyone who reads it
  D.HOWBAD = [
    L(`
Children come here on a dare, and most of them have a scar to show for it.
A stick, some noise and a friend would do here.
Somebody has hung a pan on a branch, to bang on. That seems to have been enough.
A farmer with a rake could deal with it, on a good day.
It is the kind of danger that people here call "the usual".
The locals warn you about it with a shrug.`),
    L(`
Grown people go round this place, and they do not go alone.
A good {sword} lies here, bent, with nobody attached.
There are three small graves beside the way, and the newest says "told you".
Whoever comes here comes in fours, and leaves in threes.
Two hunters came for it last spring. Their coats are still for sale.
Someone has scratched a tally of the lost here, and has run out of post.`),
    L(`
A band of armed people camped here. Their pots are still on the fire, and it is cold.
Nine shields lie here in a row, all dented from the same side.
They sent {soldiers}. There is a {statue} of the {soldiers} further down the road.
Whoever put up the last warning here was dragged off in the middle of a word.
A {fortress} stood here to keep it in. You are standing on the {fortress}.
No beginner has ever come back from here, and it is known by name in three towns.`),
    L(`
An {army} came here once. It is still here, under the grass.
The {road} was moved by two days' walk, only to go round this place.
Heroes come here to end their songs.
The nearest {settlement} was given up because of it, with the washing still out.
Whatever grows here grows away from it.
There is a wall of names here, and it is longer than you can read before dark.`),
    L(`
Nothing has lived near this place in living memory, not even grass with any sense.
The sky is a different colour over it, and birds fly around the colour.
Whole {armies} are only a paragraph in its story.
The stones here have melted once, and set again with their mouths open.
Even the wind takes the long way round.
You feel it in your teeth from half a day off, like a storm coming.`)
  ];
  // a town that has something under it shows it in its own way
  D.WARN_TOWN = C(`
sign|There is a {cellar} here that nobody rents out, at any price.
sign|Two {guards} stand by an old door here, with their backs to the {street}.
sign|The old well has a lid of {iron}, and the lid is bent upward.
sound|After dark there is a knock under the {street}. People here stamp back, twice, and go on.
smell|A cold smell comes out of one grating here, and the cats walk round it.
sign|One {house} here has been filled with stones, up to the {window}s.
sign|There is a list of names by the lower gate. It says "down there", and a date.
sound|Children here sing a counting song about steps, and it stops at nineteen.
sign|Somebody has nailed {shoes} over an old stair here, one of each pair.
sign|The lowest {street} here has new paving, very thick, and nobody builds on it.`);
  // what people believe about the story of the land, and it is not so
  D.GRAND_LIES = L(`
In {T} they say that it is the weather.
{We} say that it is for everybody's good. They say it in very good {shoes}.
People in {T} say that {H} is to blame for all of it.
In {N} they say that it has always been like this.
The {lord} of {T} says that everything is under control, and has sent the family away.
They say in {T} that {E} are behind it. {E} are flattered.
Everybody in {T} says that somebody else is already dealing with it.
They say that it will be over by the first snow.
In {N} they say that it is only happening to people who deserve it.
{W} says that it was like that already.`);
  // ==================================================================== WHAT FITS WHERE: the open land and the sea have their own
  // secrets of a place where nobody has a kitchen
  D.SECRET_WILD = C(`
Somebody has buried a bag here, and comes to look at it.|The grass lies the wrong way on one spot.
{X} sleeps here on some nights, and tells nobody.|There is ash under a flat stone, and it is this week's.
A second way leads from here to {P}. It is steep, and half a day shorter.|Follow the droppings of the goats, not the goats.
{O} was hidden here once. It has been moved to {P}.|The hole is still here, cut to the shape of the thing.
{F} leave messages here, under a white pebble.|Every pebble here is grey, but one.
A stone here can be turned, and there is a step under it.|Pour water on the ground, and watch it hurry.
Two people died here and only one was found.|Look where the crows look.
The echo here is one voice too many.|Shout your name, and count.
{X} lost something here and has never stopped coming back.|There are knee marks in the soft ground, old ones and new.
At noon a shadow points at one certain spot. Nothing stands there to throw it.|Come at noon, and bring a spade.
Someone from {F} is buried here, sitting up.|One mound is shorter than it should be, and higher.
A {rope} hangs down here behind the ivy, new and well greased.|Pull at the ivy. One piece of it does not rustle.
The ground here is hollow, all the way to {P}.|Drop something heavy, and lie down to listen.
There is a mark here that only pedlars know. It means "not this year".|Look at the height of a man's knee.
{X} knows this place from before, by another name.|Somebody has cut that name here, low down, in a child's hand.
What people take for a rock here was built.|Look for the straight line. Rocks have no use for one.
The beasts leave one corner of this place alone, and it is not the safe one.|See where no track goes.
Every full moon somebody puts out a bowl here, and in the morning it is empty.|The bowl is hidden close by, upside down.
{F} have counted the steps from here to {P}. They cut them on a stick.|The stick stands here among the others, and it is the only straight one.
The old border ran through here, and it still catches people.|Half of the stones have an eye on one side.
Somebody watches this place, from {P}.|Something shines there, for a moment, when you move.
There is food here for nine days, walled up and forgotten.|The mice are too fat.
{O} was dropped here, by someone who ran toward {P}.|One long scratch on the stone, and then another.
The spring that fed this place was stopped by hand.|Wet moss grows on one dry stone.
A bad map calls this place the end of the road. There is one more mile.|The last milestone stands a little too close to a bush.
{X} has paid somebody to forget this place.|The path has been swept away, and swept paths can be seen.`);
  D.SECRET_SEA = C(`
There is a line under the water here, tied at both ends.|It hums when the current turns.
A bottle has been anchored here, and somebody changes the letter in it.|The float is painted the colour of the water.
The bottom is only an oar's length down in one place, and it is a roof.|Watch where the birds can stand.
{X} threw something overboard here, and marked the place.|Two far hills stand exactly in line.
{F} meet here, at night, from two {boat}s, without a lamp.|Oil lies on the water, a thin new skin of it.
A current runs from here straight toward {P}.|Throw a crumb, and see how sure of itself it is.
Something down here still rings when the swell is right.|Put an oar in the water and your ear to the oar.
{O} went down here, says the story. It did not. It went to {P}.|The wreck has been searched already, very neatly.
The weed grows in letters here, over something that was written large.|Look from as high as you can stand.
Fish go round one place here, as if there were a wall.|Drop a line, and feel where it stops.`);
  D.FINDS_SEA = C(`
corked {bottle}|open|A {bottle} rides on the water, upright, like a small guest.|Read what is in it. It is for somebody else.
hat on the water|take|A good hat floats here, brim up, with a dry bird in it.|Take the hat, or the bird's advice.
rope's end|pull|A {rope} goes down here, and it is not slack.|Pull. Something pulls back, politely.
raft of planks|take|{num} planks tied with somebody's belt.|Learn who was on it, by the bite marks in the bread.
drifting chair|take|A chair floats by, legs down, as if someone had just got up.|Sit. It holds.
painted oar|read|One oar, and a name on the blade.|Ask in {Q} who rows in circles now.
ring of floats|pull|{num} floats in a ring, and no net under them.|See what they are really holding up.
tame gull|talk|It lands beside you and waits for its share.|Feed it. It knows the way to land.
patch of oil|read|The sea is smooth here, and smells of lamps.|Something is lying below, and still leaking.
floating shoe|take|It is laced and empty, and it is the third today.|Follow the line they make.`);
  D.SAFE_IN = L(`
the narrow ledge that looks the least safe
the spot under the leaking roof, since nothing likes the drip
the step below the last one
the corner with the broken {window}
the place where somebody has scratched a line of birds
the smallest room, the one that smells of mint
the inside of the big {chimney}
the heap of rags behind the door
the burnt corner, where nothing lives and nothing hunts
the flat stone in the middle, in plain sight of everything`);
  D.SAFE_OUT = L(`
the old goat pen, with the gate shut
the ditch behind the wall, on the thistle side
the circle of white stones that everyone walks around
the smallest hollow, the one that smells of mint
the ground between the two dead trees
the burnt patch, where nothing grows and nothing hunts
the flat stone that is always a little warm
the bare hump, in full wind, where nobody would camp
the nettles, as long as you stay in the middle of them
the narrow ledge that looks the least safe`);
  D.SAFE_SEA = L(`
the place where the birds sit on the water
the line where the green water meets the blue
the lee of the one ugly rock
the patch of weed that everybody steers around
the dead calm in the middle of the ring of foam
the shallow over the white sand, where you can see everything coming
the water just behind the old mast
the cold current, which every beast avoids
the spot where three waves cancel each other
the side toward the wind, uncomfortable and clear`);
  D.BEASTS_SEA = {
    Charger: C(`
a ramming whale|It is old and scarred, and it takes every hull for a rival.
a horned swimmer|One horn, very straight, and it aims with it.
a bull seal|It weighs as much as a {boat}, and it thinks that it owns this water.
a long blue eel|It comes straight at you and bends only at the end.
a crested serpent|The crest goes up when it is annoyed. The crest is up.
a tusked wave|It is a beast, not a wave, but it is only seen as one.`),
    Prowler: C(`
a grey fin|It has been behind you since the last headland.
a pack of pale seals|They swim in a ring, and the ring gets smaller.
a striped diver|It takes a bite, goes away, and thinks about it.
a black dolphin|It smiles, and it is the wrong kind of smile.
a long shadow|It keeps to your side of the {boat}, whichever side that is.
a silent otter|It is as long as a {boat}, and it floats on its back and looks at you.`),
    Juggernaut: C(`
a floating hill|There is grass on it, and it breathes twice a day.
a barnacled whale|It carries half a reef, and it does not turn for anybody.
a shell as big as a house|It opens in the evening, slowly, like a shop.
a raft of jelly|It has no eyes, no mouth and no hurry.
a stone turtle|People have landed on it, cooked on it, and been sorry.
a sunken bull|It walks on the bottom, and its horns come up like masts.`),
    Herbivore: C(`
a herd of sea cows|They graze the weed, belly to belly, and nothing wakes them but oars.
a cloud of small fish|There are so many that the water turns silver, then black.
a family of river horses|They have come down to the sea on holiday, and are not sharing it.
a field of drifting turtles|Each has a gull on it, like a hat.
a slow blue ray|It is as wide as a square, and it flies more than it swims.
a shoal of moonfish|They are flat, round and white, and there are nine hundred moons in the water.`),
    Ambusher: C(`
a net with eyes|It looks like a lost net, and it hopes that you will look closer.
a lamp fish|It holds up a small warm light, and stands behind it with its mouth open.
a closing reef|It is made of shells, and all of them are listening.
a weed-haired squid|Ten arms, one plan.
a hole in the water|The sea goes round and down here, and something lives at the bottom of it.
a patient clam|It has been open for forty years, and it can wait.`),
    Scavenger: C(`
a gull gang|The leader is one-legged, and the others wait for his nod.
a crab parade|They follow ships that are going to sink, and they are seldom wrong.
a coffin fish|It is square, grey, and always in time for the end.
a knot of white worms|They come up when it is calm. It is very calm.
an old sea dog|It is a real dog, and it lives off wrecks, with friends.
a knot of lampreys|They hold on to whatever goes down, and go down with it, singing.`)
  };
  D.WARN_SEA = C(`
sign|Half an oar floats here. The other half was bitten off.
sign|No birds sit on the water here. They sit a good way off, and look.
smell|It smells of old fish and warm breath, and there is no wind.
sound|Something knocks on the hull from below, twice, like a neighbour.
sign|A {boat} drifts here, whole, dry and empty, with supper on the plate.
sign|The water is flat in one long patch, as if somebody held it down.
sign|Planks float here, and all of them are broken in the same place.
sound|A long low note comes through the {boat}, and you hear it with your feet.
smell|It smells of blood and salt here, and the gulls are not eating.
sign|A rope leads down here, very tight, and slowly it moves sideways.`);
  D.HOWBAD_SEA = [
    L(`
Fishermen scare it off here with a pan and a rude song.
It takes nets here, and now and then a toe.
The children of the coast throw it bread.
It is a nuisance, say the fishermen, and hold up a bandaged hand.
A loud splash and a good stick are enough, people say.
It has eaten a few hats, and once a sandwich, with the hand still on it.`),
    L(`
Nobody casts a net here alone.
Two {boat}s went out for it last spring. One of them came back, under oars, very fast.
There is a mark here for lost {boat}s, and it has eight notches.
Whoever crosses here crosses at noon, singing, in company.
The ferrymen ask double for this stretch, and look at your boots.
Every {boat} that comes from here has teeth marks somewhere, and a good story.`),
    L(`
A whole crew went down here. Their names are cut on a rock, by the one who could swim.
Harpoons stand in the reef here, bent like grass.
No beginner has ever crossed here and told it.
They sent {soldiers} out against it. The helmets still wash up.
Three {ship}s lie on the bottom here, one across the other.
They sank a bait here as big as a cow. The {rope} came up very clean.`),
    L(`
A fleet came here to end it. You can walk on the masts at low water.
Old sailors turn their caps round here, and steer by night to see nothing.
The coast has been left empty on both sides, because of it.
It has its own line on every chart, and the line says "no".
Heroes come here in good armour, and it helps them sink.
There is a hole in the shipping lists where this water is.`),
    L(`
The sea itself goes round this place.
The stars look different from here, and nearer, and that is no comfort.
Whole harbours have been moved because of it.
There is no bottom under you here. Something is under you, but it is not the bottom.
Even the storms wait until they are past it.
The water is older here than it is elsewhere, and so is what is in it.`)
  ];
  D.DANGER_SEA = L(`
None worth telling.
Rocks that are not on any {map}.
Something has followed the last {num} {boat}s, at a polite distance.
{Raiders} in fast {boat}s ask for a toll, and for the {boat}.
{ten} keeps to this water.
Fog comes in quickly here, and it takes its time.
Whoever crossed last week is still crossing.`);
  D.BLOCKED_SEA = C(`
Ice has closed the water, thick enough to dance on and too thin to trust.|wait
{F} have hung a chain across, from rock to rock.|talk
The current runs the wrong way here, all day, like a crowd.|wait
Masts stick out of the channel. There is no room between them.|dig
Weed has grown here from shore to shore, as thick as a mattress.|cut
Three {ship}s are quarrelling about the channel, and none of them will move.|talk`);
  // where people live beside something dangerous, they show it themselves: something below or behind the place ...
  D.WARN_BELOW = C(`
sign|The stair down is blocked here with heavy furniture, from this side.
sign|Two people sit in front of a low door here, and they do not play.
sound|Somebody knocks below, and somebody up here begins to talk very loudly.
smell|Cold air comes up through the floor here, and it smells of old teeth.
sign|Food goes down a shaft here on a {rope}, and the {rope} comes up bitten.
sign|The lowest door here has been painted over, hinges and all.
sound|There is a hum under your feet here, and everybody walks along the walls.
sign|A tally is cut in the wall by the way down. The last line is not finished.
sign|The way down is open here, and there is a line of salt across it.
sign|The people here live in the upper rooms only, and have taken up the stairs.`);
  // ... or something round it; by the level of the place: 1-2 (nobody minds), 3-6, 7-12, 13-20, 21-30
  D.WARN_FOLK = [
    L(`
People here leave the door open at night.
The dogs here are fat, and none of them gets up for you.
Children play here, a long way from the {house}.
The gate here has no bar, and never had one.
Nobody here looks up when something rustles.
The people here wave at strangers, and go on hanging out the washing.`),
    L(`
The people here bar the door before dark, and the bar is new.
The fence here is higher than a fence needs to be, and it was mended today.
A {gong} hangs by the door here, and children may hit it for one reason only.
Nobody here goes to the well alone.
There are more {bow}s by the door here than people.
The people here have a word for the evening that means "now".`),
    L(`
They sleep by turns here, and whoever is awake holds a horn.
The {house} here has been moved three times, always further from the trees.
The people here count each other every evening, aloud.
Someone here has built a room without a door, and gets in by the roof.
The dogs here sleep indoors, on top of the {bed}s.
There is a wall round the vegetables here, and it is as high as a {house}.`),
    L(`
The people here have said goodbye to everybody, and stayed.
Nobody has come to collect {tax} here for twenty years.
They have dug their own graves here, to save time, and they grow beans on them.
Every wall here is as thick as you are tall.
They speak without moving their lips here, and only at noon.
The people here have forgotten how to be surprised, and they are good shots.`),
    L(`
Whoever lives here has made some arrangement, and does not want to talk about it.
The people here do not cast the shadows that you expect.
They offer you a chair here, look at the sky, and take the chair inside again.
There are no young people here, and no old ones.
They have stopped being afraid here. It is not a good sign.
Everybody here has the same scar, and calls it a birthday.`)
  ];
  root.WORLD_DATA3MC = D;
  if (typeof module !== 'undefined') module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
