/* 3MC: the weapons of the rulebook (1.3 and 2.3.1), as data.
   ladder = the ten steps of Die Power (step 1 = the first); levelDie = the levels at which a weapon's dice are rolled once more (what is added is added once); kinds = the four kinds of blow, the armour each one bites (armour: '' = none) and its steps;
   classes: dp, ap, ep, hit = what the class gives; toHit = the scores of the attack roll; add = what is added to damage (sum: score x part, a half is rounded up; best: the better one);
   steps = the step of its die with Proficiency, then with Mastery 1, 2, 3;
   weapons: dp = its own number, ap and ep = added to the class, all = the three together, kinds, trick, reach in ft. */
(function (root) {
'use strict';
const API = {
ladder: ["d2","d4","d6","d8","d10","d12 or 2d6","d6 + d8","2d8","d8 + d10","2d10 or d20"],
levelDie: [10,20,30],
kinds: {"Slash":{"on":"Skin, fur and cloth: no armour, or Light armour","steps":1,"armour":["","Light"]},"Chop":{"on":"Leather, hide, mail, scale and wood: Medium armour","steps":2,"armour":["Medium"]},"Crush":{"on":"Plate, shell, bone and stone: Heavy armour","steps":3,"armour":["Heavy"]},"Pierce":{"on":"An opening: a foe who is Prone, Held, open or surprised, or who came at you this round","steps":2,"armour":[]}},
kindRules: ["A step that the ladder cannot take is worth +1 damage.","A Fast weapon or a small thrown one climbs one step at most. An empty hand climbs none.","Armour of the self counts as skin. A harness of force counts as the armour it stands for.","The World Master says what a beast wears the first time it is seen: fur, hide or shell."],
classes: {
  "Unarmed": {"name":"Unarmed","dp":1,"ap":0,"ep":0,"hit":0,"toHit":["Agility"],"req":"2 Agl, 2 Str","text":"Damage d4 - 1.","add":{"sum":{}},"steps":{"one":[2]},"less":1,"hands":1},
  "Fast": {"name":"Fast Weapon","dp":2,"ap":0,"ep":1,"hit":1,"toHit":["Agility"],"req":"2 Agl","text":"+1 to hit, +1 EP. Agility to damage. A weapon that is too small to be any more effective in two hands (d4). Every Fast weapon is Silent.","add":{"sum":{"Agility":1}},"steps":{"one":[2,3,4,5]},"hands":1,"silent":true},
  "Flowing": {"name":"Flowing Weapon","dp":3,"ap":0,"ep":1,"hit":0,"toHit":["Agility"],"req":"3 Agl","text":"+1 EP. Agility to damage. Sticks, blades and weights on a chain or a cord, worked with both hands (d6). It builds momentum: each hit in a row moves its die one step up, three steps at most. A blow that fails, or a turn without one, stops it.","add":{"sum":{"Agility":1}},"steps":{"two":[3,4,5,6]},"hands":2},
  "Thrown": {"name":"Thrown Weapon","dp":2,"ap":0,"ep":1,"hit":1,"toHit":["Agility"],"req":"1 Agl","text":"+1 to hit, +1 EP. A weapon made to leave the hand: it is drawn and thrown in one action. A small one (d4) adds Agility to damage and is Silent. A heavy one (d6) adds Strength.","steps":{"small":[2,3,4,5],"heavy":[3,4,5,6]},"hands":1},
  "Keen": {"name":"Keen Weapon","dp":5,"ap":0,"ep":1,"hit":0,"toHit":["Agility"],"req":"2 Agl, 1 Str","text":"+1 EP. Agility and half your Strength, rounded up, to damage. A blade that is drawn through the cut, in one hand (d6) or in two (d8).","add":{"sum":{"Agility":1,"Strength":0.5}},"steps":{"one":[3,4,5,6],"two":[4,5,6,7]},"hands":[1,2]},
  "Mid": {"name":"Mid-Range Weapon","dp":5,"ap":1,"ep":0,"hit":1,"toHit":["Agility"],"req":"1 Agl, 1 Str","text":"+1 to hit, +1 AP. Agility or Strength to damage. A weapon that can be used in one hand or two: d4 becomes d6 in one hand, d6 becomes d8 in two.","add":{"best":["Agility","Strength"]},"steps":{"one":[3,4,5,6],"two":[4,5,6,7]},"hands":[1,2]},
  "Sweeping": {"name":"Sweeping Weapon","dp":6,"ap":1,"ep":-1,"hit":0,"toHit":["Agility"],"req":"2 Agl, 2 Str","text":"-1 EP, +1 AP. Strength and half your Agility, rounded up, to damage. A long blade for both hands, swung from the hips (d8). It reaches 10 ft, and it is cramped in a narrow place.","add":{"sum":{"Strength":1,"Agility":0.5}},"steps":{"two":[4,5,6,7]},"hands":2,"reach":10,"cramped":true},
  "Strong": {"name":"Strong Weapon","dp":6,"ap":2,"ep":-1,"hit":0,"toHit":["Agility"],"req":"1 Agl, 2 Str","text":"Agility to hit, Strength to damage, +1 Die Power, -1 EP, +2 AP. A weapon that requires both hands to use effectively without trained proficiency: d8 becomes d10.","add":{"sum":{"Strength":1}},"steps":{"two":[5,6,7,8]},"hands":2,"cramped":true},
  "Ultra": {"name":"Ultra Weapon","dp":8,"ap":3,"ep":-2,"hit":1,"toHit":["Strength"],"req":"6 Str or 3 Powerlift, and 2 Stm","text":"+1 to hit, Strength to hit and to damage, -2 EP, +3 AP. A two-handed weapon that cannot be used effectively without trained proficiency: d10 becomes d12.","add":{"sum":{"Strength":1}},"steps":{"two":[6,7,8,9]},"hands":2,"cramped":true},
  "Mechanical": {"name":"Mechanical Weapon","dp":5,"ap":0,"ep":0,"hit":1,"toHit":["Agility","Mind"],"req":"1 Mind, 1 Agl","text":"+1 to hit, and Mind added to hit. Crossbows, pistols, long guns and whatever the technology of the world allows (3.2). A pistol or a crossbow rolls d8, a long gun or a hand-cannon d6 + d8, and nothing is added to that damage.","add":{"sum":{}},"hands":1},
  "Arcane": {"name":"Arcane Weapon","dp":null,"ap":0,"ep":0,"hit":0,"toHit":["Agility"],"req":"3 Mind","text":"Mind to damage. A weapon that creates, or was created by, arcane means: it carries an effect on a hit, with a number of charges a day.","add":{"sum":{"Mind":1}},"hands":1},
  "Divine": {"name":"Divine Weapon","dp":null,"ap":0,"ep":0,"hit":0,"toHit":["Agility"],"req":"5 Spirit","text":"Spirit to damage.","add":{"sum":{"Spirit":1}},"hands":1}
},
weapons: [
  {"n":"Dagger","cls":"Fast","dp":2,"ap":0,"ep":0,"kinds":["Pierce","Slash"],"trick":"In an opening it climbs two steps","all":{"dp":2,"ap":0,"ep":1},"reach":5},
  {"n":"Claws","cls":"Fast","dp":2,"ap":0,"ep":0,"kinds":["Slash","Pierce"],"trick":"Your hands stay free to climb, to hold and to grapple","all":{"dp":2,"ap":0,"ep":1},"reach":5},
  {"n":"Knuckles","cls":"Fast","dp":1,"ap":1,"ep":0,"kinds":["Crush"],"trick":"They count as an empty hand for every ability of the empty hand","all":{"dp":1,"ap":1,"ep":1},"reach":5},
  {"n":"Nunchaku","cls":"Flowing","dp":2,"ap":0,"ep":0,"kinds":["Crush"],"trick":"Its momentum starts one step up","all":{"dp":2,"ap":0,"ep":1},"reach":5},
  {"n":"Kusarigama","cls":"Flowing","dp":3,"ap":0,"ep":-1,"kinds":["Slash","Crush"],"trick":"The sickle strikes beside you, the weight at 10 ft. When the weight wins by 5 or more, it drags the foe 5 ft toward you","all":{"dp":3,"ap":0,"ep":0},"reach":5},
  {"n":"Three-section staff","cls":"Flowing","dp":4,"ap":0,"ep":-2,"kinds":["Crush"],"trick":"It strikes at 5 ft or at 10 ft, as you like, and it has two clean Deflects a round","all":{"dp":4,"ap":0,"ep":-1},"reach":5},
  {"n":"Meteor hammer","cls":"Flowing","dp":1,"ap":0,"ep":1,"kinds":["Crush"],"trick":"It reaches 15 ft","all":{"dp":1,"ap":0,"ep":2},"reach":15},
  {"n":"Throwing knife","cls":"Thrown","dp":2,"ap":0,"ep":0,"size":"small","kinds":["Pierce"],"trick":"One action throws up to three, in one roll: the second lands if the same roll would still win at -5, the third at -10, each for its dice alone","all":{"dp":2,"ap":0,"ep":1},"reach":5},
  {"n":"Star","cls":"Thrown","dp":1,"ap":0,"ep":1,"size":"small","kinds":["Slash","Pierce"],"trick":"A hit also spoils the foe's next roll: -5","all":{"dp":1,"ap":0,"ep":2},"reach":5},
  {"n":"Chakram","cls":"Thrown","dp":2,"ap":0,"ep":0,"size":"small","kinds":["Slash"],"trick":"If the same roll would still win at -5, it also hits a second foe within 10 ft of the first, for its dice alone. It comes back to your hand","all":{"dp":2,"ap":0,"ep":1},"reach":5},
  {"n":"Throwing axe","cls":"Thrown","dp":2,"ap":0,"ep":0,"size":"heavy","kinds":["Chop"],"trick":"When a shield stops it, it stays in the shield: the shield gives nothing until 1 action pulls the axe out","all":{"dp":2,"ap":0,"ep":1},"reach":5},
  {"n":"Javelin","cls":"Thrown","dp":4,"ap":0,"ep":-2,"size":"heavy","kinds":["Pierce"],"trick":"It is near up to 40 ft","all":{"dp":4,"ap":0,"ep":-1},"reach":5},
  {"n":"Katana","cls":"Keen","dp":4,"ap":0,"ep":0,"kinds":["Slash"],"trick":"While it is in its sheath, you roll at +5 for who starts","all":{"dp":4,"ap":0,"ep":1},"reach":5},
  {"n":"Wakizashi","cls":"Keen","dp":2,"ap":0,"ep":2,"kinds":["Slash","Pierce"],"trick":"It follows the first blade even in a narrow place, and nobody asks you to leave it at the door","all":{"dp":2,"ap":0,"ep":3},"reach":5},
  {"n":"Jian","cls":"Keen","dp":5,"ap":0,"ep":-1,"kinds":["Slash","Pierce"],"trick":"A foe whose answer is tired is an opening","all":{"dp":5,"ap":0,"ep":0},"reach":5},
  {"n":"Sabre","cls":"Keen","dp":3,"ap":0,"ep":1,"kinds":["Slash"],"trick":"After a run of 20 ft, or from the saddle, its slash climbs two steps","all":{"dp":3,"ap":0,"ep":2},"reach":5},
  {"n":"Mace","cls":"Mid","dp":3,"ap":1,"ep":0,"kinds":["Crush"],"trick":"Each of its dice counts for no less than half its size","all":{"dp":3,"ap":2,"ep":0},"reach":5},
  {"n":"Flail","cls":"Mid","dp":5,"ap":0,"ep":-1,"kinds":["Crush"],"trick":"It goes around the shield: a shield adds nothing to the foe's answer","all":{"dp":5,"ap":1,"ep":-1},"reach":5},
  {"n":"Short-spear","cls":"Mid","dp":5,"ap":-1,"ep":0,"kinds":["Pierce"],"trick":"It reaches 10 ft, and it can be thrown","all":{"dp":5,"ap":0,"ep":0},"reach":10},
  {"n":"Longsword","cls":"Mid","dp":4,"ap":0,"ep":0,"kinds":["Slash","Pierce"],"trick":"Name the kind after you see the foe's answer","all":{"dp":4,"ap":1,"ep":0},"reach":5},
  {"n":"Waraxe","cls":"Mid","dp":2,"ap":2,"ep":0,"kinds":["Chop"],"trick":"A win by 5 or more hooks the foe's shield or weapon aside: until your next turn, it adds nothing to the foe's answers","all":{"dp":2,"ap":3,"ep":0},"reach":5},
  {"n":"Warhammer","cls":"Mid","dp":2,"ap":2,"ep":0,"kinds":["Crush","Pierce"],"trick":"A win by 10 or more dents the armour: that piece Absorbs 1 less until it is mended","all":{"dp":2,"ap":3,"ep":0},"reach":5},
  {"n":"Naginata","cls":"Sweeping","dp":7,"ap":-1,"ep":-1,"kinds":["Slash"],"trick":"A blow at a leg rolls without the -5 of an aimed attack","all":{"dp":7,"ap":0,"ep":-2},"reach":10},
  {"n":"Washing Pole","cls":"Sweeping","dp":5,"ap":0,"ep":0,"kinds":["Slash"],"trick":"Once a turn, when its blow loses by less than 5, the blade turns back: roll that blow again","all":{"dp":5,"ap":1,"ep":-1},"reach":10},
  {"n":"Guandao","cls":"Sweeping","dp":3,"ap":2,"ep":0,"kinds":["Chop"],"trick":"A win by 5 or more unseats a rider, or pushes a foe on foot 5 ft","all":{"dp":3,"ap":3,"ep":-1},"reach":10},
  {"n":"Quarterstaff","cls":"Strong","dp":9,"ap":-2,"ep":-2,"kinds":["Crush"],"trick":"After you attack with it, your next Deflect of the round does not tire","all":{"dp":9,"ap":0,"ep":-3},"reach":5},
  {"n":"Spear","cls":"Strong","dp":7,"ap":-1,"ep":-1,"kinds":["Pierce"],"trick":"It reaches 10 ft, over the shoulder of an ally","all":{"dp":7,"ap":1,"ep":-2},"reach":10},
  {"n":"Broadsword","cls":"Strong","dp":4,"ap":0,"ep":1,"kinds":["Slash"],"trick":"Its slash climbs one step on Medium armour too","all":{"dp":4,"ap":2,"ep":0},"reach":5},
  {"n":"Greatsword","cls":"Strong","dp":5,"ap":0,"ep":0,"kinds":["Slash","Pierce"],"trick":"Once a turn, if the same roll would still win at -5, the swing also hits a second foe beside the first, for its dice alone","all":{"dp":5,"ap":2,"ep":-1},"reach":5},
  {"n":"Swordstaff","cls":"Strong","dp":6,"ap":-1,"ep":0,"kinds":["Slash","Pierce"],"trick":"It reaches 10 ft","all":{"dp":6,"ap":1,"ep":-1},"reach":10},
  {"n":"Greataxe","cls":"Strong","dp":3,"ap":2,"ep":0,"kinds":["Chop"],"trick":"When its blow fells a foe, the damage that is left goes to another foe in reach","all":{"dp":3,"ap":4,"ep":-1},"reach":5},
  {"n":"Poleaxe","cls":"Strong","dp":6,"ap":0,"ep":-1,"kinds":["Chop","Crush","Pierce"],"trick":"Three heads: name one with each attack","all":{"dp":6,"ap":2,"ep":-2},"reach":5},
  {"n":"Maul","cls":"Strong","dp":3,"ap":2,"ep":0,"kinds":["Crush"],"trick":"A win by 10 or more also leaves the foe Prone","all":{"dp":3,"ap":4,"ep":-1},"reach":5},
  {"n":"Polehammer","cls":"Strong","dp":6,"ap":0,"ep":-1,"kinds":["Crush","Pierce"],"trick":"It reaches 10 ft","all":{"dp":6,"ap":2,"ep":-2},"reach":10},
  {"n":"Galvaknuckles","cls":"Strong","dp":1,"ap":2,"ep":2,"kinds":["Crush"],"trick":"Each blow is Electrical too, whichever of the two the foe bears less","all":{"dp":1,"ap":4,"ep":1},"reach":5},
  {"n":"Longbow","cls":"Strong","dp":null,"ap":0,"ep":-1,"kinds":["Pierce"],"trick":"1 action to aim: your next shot this turn ignores cover and the -5 of a long shot","all":{"dp":0,"ap":2,"ep":-2},"reach":5},
  {"n":"Great Lance","cls":"Ultra","dp":8,"ap":0,"ep":-1,"kinds":["Pierce"],"trick":"It reaches 15 ft. After a run of 20 ft, or from the saddle, every foe is an opening","all":{"dp":8,"ap":3,"ep":-3},"reach":15},
  {"n":"Ultra Greatsword","cls":"Ultra","dp":7,"ap":0,"ep":0,"kinds":["Slash","Crush"],"trick":"The edge or the weight: name the kind after you see the foe's answer","all":{"dp":7,"ap":3,"ep":-2},"reach":5},
  {"n":"Great Maul","cls":"Ultra","dp":4,"ap":3,"ep":0,"kinds":["Crush"],"trick":"A win by 5 or more also leaves the foe Prone","all":{"dp":4,"ap":6,"ep":-2},"reach":5},
  {"n":"Ultra Greataxe","cls":"Ultra","dp":4,"ap":3,"ep":0,"kinds":["Chop"],"trick":"When its blow fells a foe, the damage that is left goes to the next, and to the next","all":{"dp":4,"ap":6,"ep":-2},"reach":5},
  {"n":"Great Bow","cls":"Ultra","dp":null,"ap":0,"ep":-1,"kinds":["Pierce"],"trick":"If the same roll would still win at -5, the arrow goes through and also hits a foe behind the first","all":{"dp":0,"ap":3,"ep":-3},"reach":5}
],
notes: ["Bolts and bullets Pierce. The shot of a hand-cannon Crushes.","An Arcane or a Divine weapon takes the dice, the Deflect, the kinds and the trick of the weapon it is shaped like, plus its own effect.","A weapon of another land goes with the one it moves like: a yari is a Spear, a bo a Quarterstaff, a kanabo a Maul, a zanbato an Ultra Greatsword, a yumi a Longbow, a sai or a kama a Dagger, and tekko are Knuckles. A whip is a Meteor hammer that Slashes."]
};
API.byName = {}; for (const w of API.weapons) API.byName[w.n] = w;
root.WEAPONS3MC = API;
if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
