/* 3MC - play solo: what each ability does in the solo game. One line for each ability of the rulebook's lists:
   the magic and the weapons of abilities_data.js, the perks and the class abilities of rules.js.
   A line is: name | effect and marks | the short name for the tale (only when the name is long).
   The effects: a = a strike or a spell with its own dice; b = gives back Health Points; c = a shield, a stance or a bonus in a fight;
   d = a sure thing, by its own text, at the tasks named; e = an edge, one advantage die, the call of a World Master; f = not played here, and why.
   Marks: @x = what it costs or how often (cast, m3 = 3 miracle levels, mv = as many levels as Conviction, day, day2, fight, game, enc, a pool and its number, hp5, burn, luck1, luckall).
   Scores: A Agility, T Stamina, S Strength, W Awareness, I Insight, R Resilience, C Charisma, V Conviction, F Fortune, * any.
   Tasks of d: R recovery, P protection, I investigation, X escape, E elimination, N negotiation, * any.
   roll:W:Nerve = your roll with that score against that number of the beast. free = it goes with the round; round = it is the round. */
(function (root) {
'use strict';
// why an ability is not played, in a few words
const WHY = {
  ally: 'it works on an ally, and you walk alone here', pool: 'it fills or saves a pool; its other abilities spend that pool', turn: 'a round is one choice here, not three actions', dist: 'steps and distances are not played here',
  bolt: 'nobody here throws a bolt at you', deflect: 'Deflect is not played here', foes: 'you fight one beast at a time here', cond: 'conditions of the body are not played here', magic: 'the beasts here use no magic', mind: 'nothing here strikes your mind',
  god: 'the power must be asked in person, and that needs a World Master', stand: 'Standing and creeds are not judged here', down: 'the count of the dying is not played here', road: 'the road between the zones is not played',
  hand: 'your weapon is always in your hand here', school: 'a school: it opens its spells', widens: 'it widens another ability, which is played in its plain form', conc: 'concentration is not counted here', spirit: 'no spirit and no undead holds a zone here',
  push: 'pushes and holds are not played here', sign: 'a signpost, not an ability', book: 'the creator does not list the spells of your book', chose: 'the creator does not say which one you chose', rest: 'a rest is simple here: nobody comes in the night'
};
// the pools: how many, by which scores (added), and when they come back (day, long = a long rest, fight). Subterfuge is a build type
const POOLS = {
  Reagents: ['I', 'long'], Overcharge: ['R', 'day'], Parts: ['I', 'long'], Plans: ['I', 'day'], Chaos: ['R', 'day'], Hexes: ['VI', 'day'], Verses: ['C', 'day'], Flux: ['R', 'day'], Focus: ['VW', 'day', 'Psychic'], Commands: ['C', 'day'],
  Staves: ['T', 'long'], Shade: ['Subterfuge', 'day'], Figments: ['W', 'day'], Marks: ['I', 'long'], Reserve: ['W', 'day'], Breath: ['R', 'fight'], Moments: ['R', 'day'], Bindings: ['W', 'day'], Temper: ['R', 'day'], Pigments: ['I', 'long'],
  Threads: ['F', 'day'], Visions: ['W', 'day'], Favours: ['C', 'day'], Seals: ['V', 'day'], Danger: ['RVF', 'day', '', 'Danger Sense']
};
const MAGIC = `
Spellbook|f book
Complex Memory|f book
Ritual Caster|e WI
Glyphic Caster|e WI
Hard Lesson|f magic
Aether Manipulation|f school
Heal|b 2d4*SL round @cast
Wound|a 2d4 Nerve @cast
Incite Emotion|c round next skip roll:W:Nerve @cast
Telepathy|e C @cast
Dimensional Manipulation|f school
Animate Dead|e SAW @cast
Restore Flesh|b 1d6*SL round @cast
Shrink|c round fight fs roll:W:Nerve @cast
Grow|c round fight dp1 grow @cast
Phase|d RX @cast
Flight|d X @cast
Transmutation|e I @cast
Transposition|e AI @cast
Creation|e I @cast
Conjuration|f widens
Conjured Wings|d X @cast
Conjured Arms|e SA @cast
Conjured Limb|c round next fd roll:W:Evade @cast
Arcane Weapon|c round fight aw @cast
Arcane Armor|c round fight arm @cast
Arcane Construct|c free next ac @cast
Arcane Aberration|e SAW @cast
Arcane Duplicate|e AW @cast
Inter-Dimensional Arsenal|e IA
Teleportation|d RX @cast
Warp|d RX @cast
Telekinesis|a point body @cast
Strings|c round next skip roll:W:Attack @cast
Electromagnetic Manipulation|f school
Detect Electromagnetism|e WI @cast
Detect Heat|e WI @cast
Electromagnetic Telekinesis|a point body @cast
Haste|e A @cast
Photon Distortion (Invisibility)|d RX @cast|Invisibility
Photon Projection (Illusion)|e CI @cast|an illusion
Irradiation|a point body @cast
Heat Substance|a point body @cast
Super-Heat Substance|a nova body @cast
Freeze Substance|a point body @cast
Super-Freeze Substance|a nova body @cast
Gravitational Manipulation|f school
Channel Gravitons|e SI @cast
Channel Gravitons II|f widens
Reality Manipulation|f school
Glitch|c free next fd @cast
Glitch II|f widens
Time Manipulation|f school
Lost Moment|c free next fd roll:W:Nerve @cast
Entropic Pulse|c free next skip ab @day
Aetherial Song|e C
Astral Perception|c auto addV
Eldritch Detection|e W
Danger Sense|c free next g5 @Danger1
Danger Instinct|c free fight g5 @fight
Supreme Instinct|c free fight g5 ga @fight
Cosmic Awareness|e AW
Lay of the Land|c free next sd1 @fight
Healing Word|b 1d6*V free @mv
Hateful Word|a word Nerve @mv
Staggering Word|c free next fd roll:V:Nerve @m1
Divine Weapon|c round fight dp1 xsSpirit @m3
Soulbound Weapon|c free fight xsSpirit @m5
Domain: Cosmic Spirit|f ally
Cosmic Spirit: Moderate miracle|f ally
Cosmic Spirit: Major miracle|f ally
Cosmic Spirit: Grand miracle|f magic
Cosmic Spirit: Divine Intervention|f god
Domain: Light|c free next fd @m1
Light: Moderate miracle|f ally
Light: Major miracle|b half round @m5
Light: Grand miracle|f =it is void against a beast you attack first, and by force you always strike first
Light: Divine Intervention|f god
Domain: Nature|e WI @m1
Nature: Moderate miracle|c round next fd ab roll:V:Attack @m3
Nature: Major miracle|f down
Nature: Grand miracle|d P @m7
Nature: Divine Intervention|f god
Domain: Natural Elements|f push
Natural Elements: Moderate miracle|e SA @m3
Natural Elements: Major miracle|e WT @m5
Natural Elements: Grand miracle|e SA @m7
Natural Elements: Divine Intervention|f god
Domain: Magic|f ally
Magic: Moderate miracle|f =the charges of items are not counted here
Magic: Major miracle|c free next h5 spell @m5
Magic: Grand miracle|e CI @m7
Magic: Divine Intervention|f god
Domain: Madness|e I @m1
Madness: Moderate miracle|c round next self roll:V:Nerve @m3
Madness: Major miracle|e I @m5
Madness: Grand miracle|c round next skip ha roll:V:Nerve @m7
Madness: Divine Intervention|f god
Domain: Order|f ally
Order: Moderate miracle|e CV @m3
Order: Major miracle|e C @m5
Order: Grand miracle|e CV @m7
Order: Divine Intervention|f god
Domain: Dream|e C @m1
Dream: Moderate miracle|e A @m3
Dream: Major miracle|f =there is no sleeper to watch over here
Dream: Grand miracle|f =there is no sleeper to watch over here
Dream: Divine Intervention|f god
Domain: Erudition|e WIC @m1
Erudition: Moderate miracle|d I @m3
Erudition: Major miracle|d I @m5
Erudition: Grand miracle|e I @m7
Erudition: Divine Intervention|f god
Domain: Destiny|e WI @m1
Destiny: Moderate miracle|e * @m3
Destiny: Major miracle|f cond
Destiny: Grand miracle|e * @m7
Destiny: Divine Intervention|f god
Domain: Luck|f ally
Luck: Moderate miracle|f =a Fortune Die that rolled worse has no other use here
Luck: Major miracle|f ally
Luck: Grand miracle|d * @m7
Luck: Divine Intervention|f god
Bound Rune ~ Summon Weapon|f hand
Bound Rune ~ Ranged Attack|e A||a thrown rune blade
Bound Rune ~ Ranged Attack II|e S||a thrown rune blade
Bound Rune ~ Conjure Weapon|f hand
Cryo Rune|c auto xd1
Lightning Rune|c auto xd1
Tempest Rune|c auto xd1
Protection Rune|f =nothing here strikes you with a rune`;
const ARMS = `
Unarmed Proficiency|c auto prof
Fast Weapon Proficiency|c auto prof
Mid-Range Weapon Proficiency|c auto prof
Strong Weapon Proficiency|c auto prof
Ultra Weapon Proficiency|c auto prof
Mechanical Weapon Proficiency|c auto prof
Arcane Weapon Proficiency|c auto prof
Divine Weapon Proficiency|c auto prof
Flowing Weapon Proficiency|c auto prof
Thrown Weapon Proficiency|c auto prof
Keen Weapon Proficiency|c auto prof
Sweeping Weapon Proficiency|c auto prof
Second Strike|f turn
Third Strike|f turn
Firm Guard|f deflect
Wall of Steel|f deflect
Turn the Blade|f deflect
Dual Wield|c auto dual
Paired Blades|c auto pair
Storm of Steel|c auto pair
Fast Weapon Mastery|c auto mast
One-Handed Mid-Range Weapon Mastery|c auto mast
Two-Handed Mid-Range Weapon Mastery|c auto mast
Strong Weapon Mastery|c auto mast
Ultra Weapon Mastery|c auto mast
Flowing Weapon Mastery|c auto mast
Thrown Weapon Mastery|c auto mast
Keen Weapon Mastery|c auto mast
Sweeping Weapon Mastery|c auto mast
Open Palm|f turn
Hand Over the Mouth|f turn
Cut the Strap|f turn
Between Two Breaths|f turn
Lunge|f turn
The Pommel|f turn
Hook and Haul|f turn
Held Breath|f turn
Through the Shield|f turn
Nobody Hears It Twice|f turn
The Chain Holds|f turn
Nailed Down|f turn
Look Over There|f turn
The Draw|f turn
A Leaf Falls|f turn
The Harvest|f turn
Long Shadow|f turn
Both Barrels|f turn
Wet Cloth|f turn
Sleeping Light|f turn
Called to Account|f turn
Bare-Handed|f bolt
Slip the Bolt|f bolt
Turn the Bolt|f bolt
Split the Bolt|f bolt
Stand Behind It|f bolt
Fed by the Bolt|f bolt
Something in the Way|f bolt
Keep the Fire|f bolt
Turn With It|f bolt
Shoot the Bolt|f bolt
Drink the Bolt|f bolt
Stay That Hand|f bolt
Face the Bolt|f bolt
The Fisher|f =there is no small thing to fetch here
Two at Once|f =your sheet names no charges of the weapon
No Trumpets|f ally
Linked Weapon|f hand
Linked Weapon Attacks: Sweeping|f dist
Linked Weapon Attacks: Thrusting|f dist
Light Armor|c auto worn
Medium Armor|c auto worn
Quiet Mastery|f =the noise of armour is not played here
Heavy Armor|c auto worn
Small Shield|c auto worn
Large Shield|c auto worn
Tower Shield|c auto worn
Hardened Body|c auto flesh
Hardened Body II|c auto flesh
Primal Armor|c auto flesh
Arcane Armor|c auto flesh
Divine Armor|c auto flesh`;
const PERKS = `
Quick Hide|e A
Shadow Run|e A
Vanish|e A
Sidestep|f dist
Slippery|f =one beast strikes once a round here, so answers never tire
Wrong Target|f foes
Slip Away|f =fleeing already works every time here
Hit and Run|f dist
Wind Runner|e A
Second Wind|b wind free @fight
Long Fight|f =a fight here ends before anyone tires
Tireless|c auto wind2
Shake It Off|f cond
Last Legs|f down
Unbroken|c free next half @day
Pack Mule|f road
Hardened|e T
Pace Setter|f ally
Clamber|e AS
Iron Grip|f push
Living Shield|f push
Bull Rush|e S
Staggering Blow|e S
Breaker|f deflect
Carry Through|f foes
Sweeping|f foes
Wide Arc|f foes
Light Sleeper|e W
Pinpoint|e W
Nothing Hidden|e W
Size Up|e AS
Call the Gap|f ally
First Move|e AS
Wide Net|f foes
Ready Mind|f =you may cast any spell you hold here
Many Hands|f turn
Tell|e CI
Find the Flaw|e I
Reconstruct|d I
Overcast|c auto cast5
Shaped Spell|f foes
Opening Spell|c auto openspell
Jury-Rig|e I
Fine Tuning|e I
Signature Piece|e I @day
Long Focus|f conc
Split Focus|f conc
Standing Spell|f conc
Closed Door|f mind
Second Thought|f mind
Mirror Mind|f mind
Bite Down|f cond
Stone Face|e CR
Unbowed|f cond
Feint|e AS
Plausible|e C
Vanishing Act|e A
Menace|c free hit fm roll:C:Nerve @fight
Cow the Crowd|f foes
Dread|c auto dread
Parley|c free next skip @fight
Rally|f ally
Sway the Room|e C
Creed|e * @day
Penance|f stand
Answered|e WI @day
Rebuke|f spirit
Hallowed Ground|f spirit
Cast Out|f spirit
Righteous Anger|f ally
Judgement|c free next dp1 @fight
Martyr's Hour|f down
Foretold|e * @day
Fatebender|c free next skip @day
Master of Destiny|e CI @day
Only If It Works|c auto onlyif
Jinx|c free next fd @luck1
Lucky Monkey|d * @day
Borrowed Luck|c auto onedie
All In|d * @luckall
Not Today|c auto save @game`;
const CLASSES = {
Barbarian: `
Inner Rage|c free fight rage
Reckless Striker|c free next ha fa
Plain Speaking|e C
Tenacious Dash|e A
Deep Rage|c free fight rage`,
Brawler: `
A style, chosen at a long rest. Grappling|e SA||your fighting style
Bodybreaker|e SA
The Winner Buys|e C
Everything Is a Weapon|c free next mid @fight
Chokehold|f push`,
Bowmaster: `
A style. Sniper|e AW||your shooting style
Quickshot|f turn
Fair Warning|e C
Read the Wind|e AW
Pin|e A`,
Gunslinger: `
a style|e AW||your shooting style
Quickslinger|f turn
Hand on the Grip|e C
Trick Shot|e A
Empty the Cylinder|f foes`,
Hunter: `
Prey|e ASW
Lay Trap|a mid Evade roll:I @enc
Trophy|e C
Bloodhound|e WI
Killing Ground|e AS`,
Ranger: `
Home Ground|e W
Two Fronts|f foes
Guide\u2019s Word|e C
Strider|e A
Trailblazer|f ally`,
Rogue: `
Dirty or Clean, chosen at the start of a fight. Dirty|e A||your dirty tricks
Cheap Shot|e AS
Street Sense|e CI
Infiltrator|e A
Slip the Noose|c free next half @fight`,
Warrior: `
Stance|e SA||your stance
Final Stand|c auto regen
Veteran\u2019s Eye|e WC
Soldier\u2019s Rest|f rest
Final Stand II|c auto regen`,
Alchemist: `
Reagents|f pool
Brew|e * @Reagents1||a brew
Flask|e AW @Reagents1||a flask
House Call|e C
Field Kit|f pool
Draught of Change|e AST @Reagents1`,
'Transmutation Savant': `
Focus Element|e I
Transmute|e IS
Brittle|e AS
Fool\u2019s Gold|e C
Open the Way|d RX
Second Element|e I`,
Arcanist: `
Overcharge|f pool
Surge|c free next sd1 @Overcharge1
Spell Break|f magic
Name the Working|e I
Residue|e IW
Overload|c free next sd1 ha spell @Overcharge2 @burn`,
Artificer: `
Parts|f pool
Device|e * @Parts1||a device
Sentry|e ASW @Parts2||a sentry
A Gift That Works|e C
Bypass|d RX @Parts1
Infuse|f ally`,
Loremaster: `
One Field|e I
True Fact|e IW
Known Weakness|f ally
Precedent|e C
Read Anything|e I
Living Library|f ally`,
Magus: `
Blade or Spell, chosen at a long rest. Blade|e AW||your stance
Spellstrike|a strike body @cast
Aegis|f ally
Two Schools|e C
Blade as Key|e W
Both at Once|e AW`,
Mastermind: `
Plans|f pool
Hand Over|f ally
As Planned|f ally
Leverage|e C
Contingency|e I @Plans1
Three Moves Ahead|f ally`,
Sorcerer: `
Chaos|f pool
Chaos Cast|e W @Chaos1
Odd or Even|c auto even
Something About You|e C
Wild Font|f pool
Ride the Surge|f =the Untamed Magic table is not played here`,
Witch: `
Hexes|f pool
Hex|e ASC @Hexes1||a hex
Evil Eye|c free fight fm roll:W:Nerve @Hexes1
Asked For|e C
Familiar|e W||your familiar
Coven|f ally`,
Wizard: `
One School|f school
Schooled|c auto freecast
Prepared Counter|f magic
Letters After the Name|e CI
Margins|f book
Closed School|c auto level1`,
Bard: `
Verses|f pool
Aetherial Song|e CV @Verses1
Cutting Word|c free next fm @Verses1
Everyone Knows That Song|e C
Marching Tune|f road
Borrowed Trick|f chose`,
Cleric: `
Domain|f chose
Daily Grace|c auto grace
Turn the Blow|f ally
Sanctuary of Office|e CV
Rites|f spirit
Intercession|f ally`,
Druid: `
Beast Form|e AW||your beast form
Shift|e CA
Fang and Claw|e AS
Speaker for the Wild|d I @day
Green Road|e A
Second Skin|e AS`,
Kineticist: `
Flux|f pool
Quick Force|f turn
Hurl|a mid Attack @Flux1
Parlour Trick|e C
Soft Landing|e A
Heavy Air|e A @Flux1`,
Psychic: `
Focus|f pool
Open Mind|e C
Flinch|c free next fd roll:V:Nerve @Focus1
Shared Silence|f ally
Object Reading|e IW
Open Channel|f ally`,
Shaman: `
The Spirit|e W||your spirit
Ask|e I @day||a question to your spirit
Spirit at Your Shoulder|f ally
Speak for the Dead|e IC @day
Spirit Sight|e W
Ridden|e *||your spirit`,
Warlord: `
Commands|f pool
Now|f ally
Set and Strike|f ally
Chain of Command|e C
Forced March|f road
Battle Plan|f ally`,
Warden: `
Chosen at a long rest|e ST||your stance
My Ground|f ally
Stand Between|e S
Shelter|f ally
Unmoved|c auto save @fight`,
Berserker: `
Red Mist|c free fight rage
Rampage|f foes
Terrible to See|e C
Break Through|e S
Past Dying|c free fight rage`,
Duelist: `
Chosen at the start of a fight|c free fight h5||Blade Forward
Riposte|f deflect
Challenge|e C
Footwork|e A
First Blood|f =a blow names no limb here`,
Twofold: `
The Echo|e AW||your Echo
Strike from Either|e A
Alibi|e C
Send Ahead|e W
Both of Us|e AS`,
Mindblade: `
The Blade|c free fight mid||the Blade
Thought Cut|e AS
Always Armed|e C
Throw and Recall|f dist
Two Edges|f turn`,
Ironwrit: `
Staves|c free next xd1 @Staves1||a Stave
Called to Arms|f hand
Name on the Steel|e C
Left on Watch|e W
Struck Off|f chose`,
Assassin: `
Study|e AW
Killing Stroke|e A
Other Lives|e C
Way In|e AW
Gone|e A`,
'Shadow Walker': `
Shade|f pool
Shadow Step|d RX @Shade1
Unremarkable|e C
Through the Crack|d RX @Shade1
Cloak of Night|c round fight fd @Shade1`,
Turnskin: `
The Skin|e AS||your beast shape
Half-Turned|e ASW
Only a Beast|e AC
Its Ground|e A
Fight as Both|e AS`,
'Magic-denier': `
Null|f magic
Spellbreaker|f magic
Dead Air|f magic
Iron Touch|e S
Still Zone|f magic`,
Illusionist: `
Figments|f pool
One sense|e CI||your illusions
Mirror Step|c free next skip mirror @Figments1
Borrowed Face|e C
False Wall|e AI @Figments1
Half-Real|a half body @cast||a half-real illusion`,
'Rune Mage': `
Marks|f pool
One family of runes|e I||your runes
Ward or Wrath|f ally
Binding Word|e C
Waymark|e WI
Living Rune|e I`,
Necromancer: `
Tithe|c free next sd1 @hp5
Flesh, bone or shade. Flesh|e I||your craft
Grave Grip|a point Evade drain @cast
Last Words|e I
Deathsight|e W
Standing Dead|e ASW||your dead`,
Psion: `
Reserve|c free next h5 spell @Reserve1
Focus|e CWI||your focus
Lance of Thought|a point mind @cast
Overheard|e CI
Far Hand|e IA
Shared Mind|f ally`,
Monk: `
Breath|f pool
one at a time, changed freely once a turn|c free fight fd||the Tortoise stance
Flowing Strike|f dist
Stillness|e CW
Light Step|d X @Breath1
Empty Hand|f deflect`,
Timekeeper: `
Moments|f pool
Focus|f pool
Stored Second|c free next g5 @Moments1
Said Again|e C @Moments1
Hold Still|e A @Moments1
Owed Turn|f turn`,
Summoner: `
Bindings|f pool
One kind of summon|f pool
Shared Turn|e ASW @Bindings1||your summon
True Name|e C
Small Servant|e IA||your small servant
Two Leashes|f conc`,
Elementalist: `
Temper|f pool
Focus|c auto freecast
It Stays|c free next burn spell @Temper1
Read the Warmth|e CI
Hearth and Ice|e T @Temper1
Any Shape of It|f foes`,
Limner: `
Pigments|f pool
One kind of form|f pool
Painted On|f ally
A Good Likeness|e CI
Painted Way|d X @Pigments1
Mixed Like a Draught|e * @Pigments1`,
Paladin: `
Lay on Hands|b lay free
The Oath|f stand
Stand Forth|f ally
Given Word|e C
Vigil|f rest
Take It Upon Me|f ally`,
'Pagan Avatar': `
One God|c auto less
The God\u2019s Own Miracles|f god
Sign of the God|c free next h5 @m1||your sign
Speak With Its Voice|e C @day||the borrowed voice
Sacred Place|f pool
Vessel in Part|c free next dp2 @day
The end of the line|f sign`,
Avenger: `
The Quarry|c free fight ha @fight
Closing In|f turn
The Name Known|e C
Unerring|e W
No Escape|f dist`,
Fatewright: `
Threads|f pool
The Swap|e * @Threads1
Cut the Thread|f ally
Chance Meeting|e CF @day
Follow the Coin|e WI @Threads1
The Loom|e * @Threads1
Its road|f sign`,
Oracle: `
The Burden, chosen once|e WC||your Burden
Visions|f pool
I Saw This|c free next fd vision @Visions1
A Reading|e C
Omen|e W
Prophecy|d * @game`,
Pactbound: `
The Pact|f mind
Favours|f pool
Patron\u2019s Brand|c free fight dp1 brand @Favours1
In Its Name|e C
A Door It Opens|d RX @day
Borrowed Shape|e ASC`,
Sealkeeper: `
The Letter|f stand
Seals|f pool
Under Seal|c round fight fd roll:V:Nerve @Seals1
Safe Conduct|e C
Kept Shut|d P @Seals1
Sealed Miracle|f ally`,
Beastmaster: `
Bond|e ASW||your beast
Shared turn|e AS||your beast
Pack Strike|e AS
Animal Witness|d I @day
Borrowed Senses|e W
One Life|c free next skip @fight`,
'God-denier': `
The Refusal|c auto deep
Unmake the Miracle|f magic
No Altar Here|f magic
The Empty Chair|e CV
Unhallow|f spirit
Cast Out the Messenger|f spirit`,
Juggernaut: `
Nothing Moves Me|f push
Wade In|f foes
Wall of One|e S
Unstoppable|c free next half no1 @day`,
Tactician: `
Eye for the Gap|e AS
Chosen Ground|e AS
Cold Head (each road its own)|f widens
Nowhere to Turn|c free next wa @day`,
Blademaster: `
Edge of the Art|c auto edge5
Answer in Kind|e AS
The School|f ally
The Perfect Cut|c free next hd best @day`,
Swornblade: `
The Named Blade|f hand
For the Cause|c auto cause
Blade Between|f ally
The Oath Cuts|c free next top na @day`,
Faceless: `
No One|e A
Any Face|e C
Death Comes Quietly|e A
Never There|e AC @day`,
Harbinger: `
The Warning|c free next fd hd roll:C:Nerve @fight
Dread Walks First|c free next fd hd roll:C:Nerve @fight
Fear Is the Door|e AS
The Appointed Hour|c free next ha @day`,
Grandmaster: `
Still Point|f widens
Open Hand, Closed Mind|c auto fist
The Lesson|e C
Empty Self|c free fight w10 @day`,
Thoughtforged: `
Mind Over Flesh|c auto absR
Carried by Thought|e SR
Weight of Will|c auto will
Iron Thought|c free fight half dp1 @day`,
Deathless: `
The Vessel|f =a fall ends the game here
Cold Hands|f pool
No Fear of Time|e T
One More Day|f =a day cannot be undone in this game`,
Remembrancer: `
Rest Now|f spirit
Hold the Door|f ally
The End Foreseen|c free fight ga @day
Remembered|e CI @day`,
Worldmaker: `
Made to Last|f conc
Real Enough|c auto real
Maker\u2019s Mark|f =it changes no roll here
A Place of My Own|d X`,
Worldspeaker: `
A Voice in the Work (each road its own)|e CI
It Listens|d I
Spoken For|e C @day
The World Answers|d RX @day`,
'Death Knight': `
Oath Reversed|a lay Evade
Grave Cold|c free next fm roll:V:Nerve
Not Again|f =a fall ends the game here
Marshal of the Fallen|e AS`,
Errant: `
My Own Word|f stand
A Day\u2019s Oath|e *
Neither Side|e CV
Unbind|f stand`,
Fatelord: `
Fatelord|f widens
Every Thread|f turn
Debt Collector|c auto collect
Loom of the World|d * @day`,
Fateborne: `
Borne Up|c auto borne
Right Place|f dist
The Hero\u2019s Share|f =the beasts here are of your own level
The Tale Needs You|f =a fall ends the game here`,
Incarnate: `
The God Walks (Pagan Avatar)|f god
The Seat Taken (Pactbound)|e CV
One Flesh (Beastmaster)|e AS
The Living Seal (Sealkeeper)|f widens
Indwelt (all four)|f mind
Its Mark (all four)|e V @day
Presence of the Power|e CV`,
Ritualist: `
By the Book|f widens
The Fine Print|f stand
What the Book Knows|e I @day
The Great Rite|f ally`,
Bastion: `
Two Stances|e S
All Behind Me|f ally
Mine to Take|f ally
The Wall Holds|f ally`,
Ravager: `
The Rage Obeys|f =the limits of a rage are not played here
Red Harvest|c auto harvest
Terror of the Field|c free next fd hd roll:S:Nerve @fight
Last One Standing|f =a rage lasts the whole fight here`,
Spellbane: `
Dead Ground|f magic
Breaking Hand|f magic
No Hold|f magic
The Silence|f magic`,
Champion: `
Both Guards|f widens
Quicker Answer|f deflect
Alone Together|f foes
Untouched|c free fight ga @day`,
Manifold: `
Three of Us|e AS
Harder Echo|f widens
Not Here|c free next skip @fight
None of Them Is Me|c auto save @day`,
Bladeless: `
Any Shape|e AS
Reach of Thought|c free fight an @fight
Clean Cut|f magic
The Unmaking Cut|e CI @day`,
Panoply: `
Twice Cut|f widens
Loosed Arms|e AS
Arms for the Company|f ally
The Whole Array|c free next xd1 g5 @day`,
Executioner: `
Marked for Good|e A
Read the Guard|e AS
Second Stroke|e AS
It Is Done|a kill body @day`,
Umbral: `
Deep Shade|f pool
Long Step|f widens
Loose Shadow|e W @Shade1
Night Falls|c free fight fd @day`,
Protean: `
Any Skin|e AS
Great and Small|e S
Mend in the Turning|f cond
No Shape of My Own|c auto save @day`,
Paragon: `
Deep Breath|c auto breath
Water and Stone|e AS
The Flow|f widens
One Breath|c free fight top topa @day`,
Archpsion: `
Deep Reserve|c free next h5 sd1 spell @Reserve2
Second Field|e CWI
Open Book|f widens
One Will|f ally`,
Gravelord: `
The Tithe Flows Back|f pool
Legion|f widens
Speaker for the Dead|e I
The Dead Rise|e ASW @day`,
Chronarch: `
Deeper Store|f pool
Done Again|e * @Moments2
Long Hold|c round next skip ab roll:W:Nerve @Moments1
The Second Pulse|c auto pulse2`,
Phantast: `
All Senses|f widens
Hall of Mirrors|c auto mirrors
Believed|f widens
The Waking Dream|c round next skip ab roll:W:Nerve @day`,
Runescribe: `
Rune in the Air|e I
Twice Marked|f widens
Unwritten|e I
The Word Written|e * @day`,
Gatekeeper: `
Three Leashes|f conc
Standing Bargain|e ASW @day
Closed Gate|f magic
Open the Gate|e ASW @day`,
Cataclyst: `
Both Tempers|f widens
Break by Heat and Cold|f cond
Walk Through|e T
Cataclysm|a best body @day`,
Illuminator: `
Fast Colours|f widens
Whole Scene|f widens
From Life|e I @Pigments1
The Picture Is the Place|d PX @day`,
Hallowed: `
Hands That Mend|f cond
Stand Forth, All|f ally
The Oath Shields|f ally
Martyr\u2019s Stand|c free fight no1 @day`,
Justiciar: `
No Price on Justice|f =no foe but your Quarry stands here
Sentence|e CW
Long Stride|f dist
The Verdict|c free fight crit @day`,
Iconoclast: `
No Hand on Me|f magic
The Miracle Unmade|f magic
Under My Roof|f ally
This Ground Is Ours|f magic`,
Loomkeeper: `
Free Hand|f pool
Wider Loom|f pool
Tied Fates|c round fight half back roll:F:Nerve @Threads1
Cut and Tie|c auto save @day`,
Prophet: `
Unburdened|f widens
Clear Sight|c auto sight
Second Omen|e W
It Is Written|d * @day`,
Hierophant: `
Keeper of the Rites|f pool
The God\u2019s Ear|c auto ear
Voice of the Many|c auto voice
Anointing|f ally`,
Herald: `
Open Purse|f pool
Brand of the House|f foes
Its Door, My Key|f widens
The Patron\u2019s Hand|e * @day||two borrowed gifts`,
Lawgiver: `
Standing Seal|f pool
Read Aloud|f widens
Greater Seal|f widens
The Law Given|e CV @day`,
Wildcaller: `
The Pack|e AS||your pack
Kin to All|c free next skip roll:C:Nerve
Shared Blood|f widens
The Wild Answers|d RPX @day`,
'Fool of Fortune': `
Fool\u2019s Luck|f chose
Deep in Debt|f =debts of fortune are not played here
Fall Upward|c auto fall
The Fool\u2019s Law|e * @day`
};
// nine perks whose text the rules data only points to: the words of the rulebook, 2.1
const TEXT = {
  Foretold: 'at dawn, roll one d20 and write it down. Roll two at Destiny 5 and three at Destiny 8. Before any roll of yours that day, you may use a written die instead of rolling.', Fatebender: 'once a day, the character can ignore an effect dealt upon them.',
  'Master of Destiny': 'once a day, the character can change one detail or adjective about an irrefutable fact that they know to be true.', 'Only If It Works': 'a Fortune Die that does not turn a failure into a success is not spent. Price: the same die can never be rerolled twice.',
  Jinx: 'spend a Fortune Die and a reaction when a foe within 30 ft rolls, and it rerolls with disadvantage.', 'Lucky Monkey': 'once a day, before rolling, the character chooses a number between 1 and 20 and uses that number as the d20.',
  'Borrowed Luck': 'with no use or die left, take one anyway. Price: you owe a Debt.', 'All In': 'turn one failed roll into a success. Price: every use and die you have left is spent, and you need at least one.', 'Not Today': 'a blow that would kill you leaves you at 1 HP instead. Price: your Fortune score drops by 1 for good.'
};
const read = t => { const o = {}; for (const l of t.split('\n')) { if (!l) continue; const p = l.split('|'); o[p[0]] = { code: p[1], say: p[p.length - 1] !== p[1] ? p[p.length - 1] : '' }; } return o; };
const cls = {}; for (const c of Object.keys(CLASSES)) cls[c] = read(CLASSES[c]);
/* THE FULL FIGHT (turn by turn). FULL: abilities that a quick fight leaves out and a full fight plays: name | how | what it does there.
   how: auto = always on; act = used on your turn, with its cost in actions and once a fight or a day where its text says so.
   ACTIONS: what the abilities played in both kinds of fight cost there, where the text names no number.
   LAYS: the condition an ability lays on the beast in a full fight, by its own text (rulebook 1.3). */
const FULL = {};
`
Second Strike|auto|your second attack in a turn with that weapon rolls without the 5
Third Strike|auto|your third attack rolls without the 5 and without the disadvantage die
Firm Guard|auto|your Guard also gives your first Deflect of the round +5
Wall of Steel|auto|your Deflect never tires
Turn the Blade|auto|a Deflect that wins by 5 or more leaves the beast open
Riposte|auto|a Deflect that wins by 5 lets you strike at once for a borrowed action; by 10 it costs none
Quicker Answer|auto|any Deflect that wins lets you strike at once; by 5 or more it costs no action
Empty Hand|auto|you may Deflect with bare hands
Shake It Off|auto|at the end of your turn Stamina rolls against one effect on your body; won, it ends
Bite Down|auto|once a fight, an effect that would cost you an action does not
Unbowed|auto|an effect that would take an action from you gives 5 less on your next roll instead
Break by Heat and Cold|auto|Frost on a Burning beast, or Fire on a Freezing one, ends the condition and does one step more of Die Power
Hands That Mend|auto|Lay on Hands also ends one condition of your body, short of a broken limb
Destiny: Major miracle|act 2 day|each condition the beast lays on you lands on it too; the first one you lay on it lands on you
Many Hands|auto|Quick Cast twice a turn
Quickshot|auto|a shot of your bow costs 1 action, not 2
Quick Force|auto|1 Flux makes Telekinesis cost 1 action, not 2
Two Edges|auto|with The Blade in force, your second attack in a turn rolls without the 5
Owed Turn|auto|you may borrow 2 actions a round from your next turn, not 1
Closing In|auto|your second attack in a turn on your Quarry rolls without the 5
Every Thread|auto|Jinx costs you no action
Iron Grip|auto|a beast you hold rolls the lower of two dice to break free
Living Shield|auto|while you hold a beast, the first blow of another each round is answered by its Absorb, and it takes the blow if that fails
Chokehold|act 1|a beast you hold is Choking: 1d4 for each of its levels a turn, and it goes limp after as many turns as its Stamina
Nothing Moves Me|auto|no beast can hold you or drag you
Hit and Run|auto|once a turn, after you close in, moving away costs no action
Throw and Recall|auto|with The Blade in force you strike from afar
No Escape|auto|when your Quarry moves away, a borrowed action keeps you with it
Long Stride|auto|once a round No Escape costs no action
Wrong Target|auto|with two foes near, once a round, an Evade that wins by 5 sends the blow to the other
Carry Through|auto|when your blow drops a foe, your next attack this turn on another forgets the repeat rule
Sweeping|act 1|one attack roll against every foe near you, half damage to each
Wide Arc|auto|your Sweeping with a Strong or Ultra weapon does full damage
Wide Net|act 0|with two foes, your next spell strikes both, at 5 less
Empty the Cylinder|act 3 fight|one roll of your gun against every foe, each answers
Two Fronts|auto|your second attack in a turn rolls without the 5 when it strikes another foe than the first
Rampage|auto|when your blow drops a foe, you close in on another for no action
Wade In|auto|leaving the reach of a beast never lets it strike
Brand of the House|auto|your Brand marks both foes
Slippery|auto|your Evade never tires
Slip Away|auto|leaving the reach of a beast never lets it strike
Long Fight|auto|you are Winded from round 9, not from round 6
Last Legs|auto|at 0 Health Points you stay on your feet with one action a turn, until you are healed or hit again
First Blood|auto|your first attack on each foe may name an arm or a leg without the 5, or the head without the disadvantage die
The Rage Obeys|auto|you may Guard in any rage
Last One Standing|auto|once a day, a rage that would starve does not
Quiet Mastery|auto|your Medium armour is not heard when you hide
`.trim().split('\n').forEach(l => { const p = l.split('|'), w = p[1].split(' '); FULL[p[0]] = { how: w[0], cost: Number(w[1]) || 0, once: w[2] || '', says: p[2] }; });
/* the weapon techniques in a full fight: the same shape as FULL. act = a button of its own, auto = it goes with the blow that it names */
`
Open Palm|act 1|a blow with the empty hand; won by 5, it leaves the foe Dazed and does no harm
Hand Over the Mouth|auto|a blow from hiding with the empty hand also Holds a foe of your size or smaller
Cut the Strap|auto|a blow at the arm that wins by 5 makes a person drop what that hand holds
Between Two Breaths|auto|after a blow from hiding with a Fast weapon, only those near you may hear it
Lunge|act 1|once a turn, a blow at a foe one step away; your next Deflect takes 5 less
The Pommel|act 1|from hiding, without harm: Stamina against your blow, or a foe of your level or lower falls senseless. Once on each foe
Hook and Haul|act 1|a blow; won by 5, it does half its damage and leaves the foe Prone beside you
Held Breath|auto|from hiding, if you have not moved this turn, your blow is silent and rolls one more die of the weapon
Through the Shield|auto|a person whose Deflect beats you by less than 5 still takes your Strength in damage
Nobody Hears It Twice|auto|from hiding, one more die of the weapon, and the nerve of all who see it land is tested at once
The Chain Holds|act 1|a blow; won by 5, the weapon winds around a limb: Held, no harm, and the weapon is busy as long as it holds
Nailed Down|auto|a throw that wins by 5 also pins the foe: it must spend an action to come loose
Look Over There|auto|after a throw from hiding, whoever listens rolls the lower of two dice
The Draw|act 1|the first blow out of the sheath rolls one more die of the weapon. This button puts the blade back
A Leaf Falls|auto|when a blow from hiding fells its target, nobody hears it
The Harvest|act 2|one roll against every foe in your reach; each gives its own answer
Long Shadow|auto|from hiding, a blow at a foe one step away leaves you hidden from all the others
Both Barrels|act 2|one shot with one more die of the weapon; the next shot costs one action more
Wet Cloth|act 1|your next shot is silent
Sleeping Light|auto|your Arcane weapon is silent
Called to Account|auto|one more die of the weapon against a foe that struck you while you were Prone, Held, Bound or Stunned
`.trim().split('\n').forEach(l => { const p = l.split('|'), w = p[1].split(' '); FULL[p[0]] = { how: w[0], cost: Number(w[1]) || 0, once: '', says: p[2], tech: 1 }; });
/* FULL_MAN: what a fight with people plays, because people Deflect and beasts do not */
const FULL_MAN = { 'Feint': { how: 'act', cost: 1, once: '', says: 'Charisma against Insight; won, a person cannot Deflect your next attack' }, 'Breaker': { how: 'auto', cost: 0, once: '', says: 'once a turn, a blow that beats a Deflect by 5 knocks the weapon out of the hand' } };
const ACTIONS = { 'Glitch': 1, 'Arcane Construct': 1, 'Lost Moment': 1, 'It Is Done': 1, 'Oath Reversed': 1, 'Lay Trap': 0, 'Under Seal': 2, 'Long Hold': 2, 'Tied Fates': 2, 'Sign of the God': 1, 'Domain: Light': 1, 'Domain: Natural Elements': 1 };
const LAYS = { 'Incite Emotion': 'Frightened', 'The Warning': 'Frightened', 'Dread Walks First': 'Frightened', 'Terror of the Field': 'Frightened', 'Strings': 'Held', 'Nature: Moderate miracle': 'Held', 'Conjured Limb': 'Bound', 'Lost Moment': 'Dazed',
  'Staggering Word': 'lose1', 'Madness: Grand miracle': 'Stunned', 'Long Hold': 'Paralysed', 'The Waking Dream': 'Paralysed' };
const BY5 = { 'Irradiation': 'Weakened', 'Super-Freeze Substance': 'Freezing' };          // what a spell that wins by 5 or more also leaves
const ELEMENT = { 'Heat Substance': 'Fire', 'Super-Heat Substance': 'Fire', 'Freeze Substance': 'Frost', 'Super-Freeze Substance': 'Frost' };
/* THE SIXTY-FOUR CURSES: what this game can play of each, where the text gives a number or a die that it rolls. boon and bane: what is played, in plain words ('' = not played, and no says why). */
const CURSES = {
  1: { boon: '+1 on every roll with Conviction', bane: 'you never Give ground: this game never asks you to' }, 3: { boon: 'in a full fight you are Winded two rounds later', bane: 'the first win by 10 in each encounter is a plain win' },
  4: { boon: 'twice a day, a lost roll may be rolled again', bane: 'in a full fight any two rolled actions of a turn count as the same one' }, 5: { boon: 'a night gives back all your Health Points, not half', bane: '', no: 'every night here is a full night' },
  7: { boon: '', bane: 'in a full fight, 1 less on your attacks: no ally is near', no: 'you have no ally here' }, 9: { boon: 'once a day no beast can hold you for the rest of the fight', bane: '', no: 'distances in feet are not played' },
  10: { boon: 'your answers roll two dice and keep the higher against the most dangerous foe', bane: '', no: 'you walk alone, so it aims at you anyway' }, 11: { boon: '', bane: 'after a day with no fight you lose one action of your first turn in a full fight', no: 'nobody here can be named so' },
  13: { boon: '', bane: 'a night with no ally near gives you nothing', no: 'you have no ally here' }, 23: { boon: 'in a full fight, twice a day, a blow that would drop you leaves you at 1 Health Point', bane: 'in a full fight a blow that wins by 10 also breaks a leg' },
  26: { boon: 'in a full fight your first attack each turn does 2 more; once a fight, holding two actions gives the third one step of Die Power', bane: 'in the first round of a full fight you may not attack' }, 28: { boon: '', bane: 'in a full fight a blow for a quarter of your Health Points costs you an action next turn', no: 'you have no ally here' },
  31: { boon: '+3 on Charisma rolls to persuade', bane: '', no: 'nobody here hears what you feel' }, 32: { boon: 'once a day you end one condition on you', bane: '1 Health Point less for each level' }, 33: { boon: 'once a day, in a full fight, you move away from every foe for no action', bane: 'in a full fight the beast always begins' },
  34: { boon: '+4 on your own moves with Strength that break something', bane: 'Medium armour costs 1 more Agility, Heavy armour 2 more' }, 35: { boon: 'the first roll after a night gets +2', bane: '', no: 'no hour of the day is kept here' }, 39: { boon: '', bane: 'in a full fight the first Move of each turn costs 2 actions', no: 'no wall or river stands alone here' },
  40: { boon: 'once a day no beast can hold you for the rest of the fight', bane: 'in a full fight breaking free takes 2 actions' }, 43: { boon: 'three times a day, in a full fight, a beast can only Evade your next attack', bane: 'in a full fight, after a blow for a quarter of your Health Points, your next turn holds only attacks' },
  46: { boon: '+2 on your own moves that climb', bane: 'your own moves that go down roll the lower of two dice' }, 47: { boon: 'twice a day, in a full fight, you shake off Winded for no action and your next roll gets +2', bane: 'after each fight you are Winded until a rest' },
  51: { boon: 'three times a day, in a full fight, your roar takes one action from the next turn of every foe', bane: 'the first time you are surprised in a full fight you are Stunned' }, 52: { boon: 'in a full fight nothing holds you once a day, and you Absorb 2 better after a turn without a Move', bane: 'in a full fight you never Move twice in a turn' },
  55: { boon: 'in a full fight, 2 more damage at full Health Points; twice a day a win by 10 gives your next roll +2', bane: 'in a full fight, after each win by 10 your next answer takes 2 less' }, 58: { boon: '', bane: 'in a full fight, at the first lost roll of the beast, Resilience rolls against a plain die, or you lose an action laughing', no: 'you have no ally here' },
  60: { boon: 'twice a day, in a full fight, a repeated attack rolls without the penalty', bane: 'each ability works once an encounter' }, 63: { boon: 'your last try at a task gets +2', bane: '', no: 'the wounds healed by magic are not counted apart' },
  64: { boon: 'twice a day, a last try that fails succeeds instead', bane: 'your last try at a task rolls the lower of two dice' }
};
const API = { TEXT: TEXT, magic: read(MAGIC), arms: read(ARMS), perks: read(PERKS), classes: cls, WHY: WHY, POOLS: POOLS, FULL: FULL, FULL_MAN: FULL_MAN, ACTIONS: ACTIONS, LAYS: LAYS, BY5: BY5, ELEMENT: ELEMENT, CURSES: CURSES };
root.PLAYPOWERS3MC = API;
if (typeof module !== 'undefined') module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
