/* 3MC - the World Master's table: every word that the page itself says. {braces} are filled in by the page. What lies in the rooms of a dungeon speaks for itself, from the dungeon's own files. */
(function (root) {
'use strict';
const T = {
  tab: '3MC - The World Master\'s table', title: 'The World Master\'s table', board: 'The board', tools: 'Tools',
  // the bar under the thumb
  next: 'Next turn', someone: 'Someone', undo: 'Undo', players: 'Players', more: 'Tools', back: 'Back to the board',
  closer: 'Closer', further: 'Further away', all: 'The whole map', lookAt: 'Look at it', close: 'Let go', details: 'More',
  // an empty floor
  emptyTitle: 'An empty floor, freshly swept.', emptySay: 'Draw a dungeon from a word, lay down a map of your own, or put somebody on the stones.', emptyDeep: 'Draw a dungeon', emptyWho: 'Put somebody on it',
  // turns
  turns: 'Turns', round: 'Round {n}', calm: 'No fight. Everybody is being very polite.', nobody: 'Nobody is here yet.', now: '{name}\'s turn', startFight: 'Start the fight', endFight: 'End the fight',
  turnsSay: 'When it ends: the highest d20 + Agility goes first. Tap a name to move it up or down.', earlier: 'Earlier', later: 'Later', isHidden: 'hidden', isCovered: 'behind a cover', isDown: 'down', isWaiting: 'does not act',
  // a stone on the board
  hp: 'Health Points', hpOf: '{hp} of {max}', less: 'Take away', give: 'Give back', by: 'How many', actions: 'Actions', actionUse: 'Spend an action', actionBack: 'Give an action back', fresh: 'All three again',
  hide: 'Hide from the players', show: 'Show to the players', conds: 'Conditions', condsHint: 'Prone, Bleeding', condsAdd: 'Add one of the book\'s', note: 'A note that only you can read', numbers: 'Its numbers, for you alone', name: 'Name', kind: 'What it is', colour: 'Colour', max: 'Health Points when whole', remove: 'Take it off the board',
  kinds: { hero: 'Hero', beast: 'Beast', person: 'Person', thing: 'Thing' }, stone: '{name}, {kind}, {hp} of {max} Health Points, {pips} actions left, column {x}, row {y}', stoneBare: '{name}, {kind}, column {x}, row {y}',
  condList: ['Frightened', 'Panicked', 'Stunned', 'Dazed', 'Silenced', 'Bound', 'Held', 'Prone', 'Open', 'Weakened', 'Winded', 'Spent', 'Cursed', 'Bleeding', 'Burning', 'Poisoned', 'Freezing', 'Choking', 'Crippled', 'Dismembered', 'Paralysed', 'Unconscious'],
  // putting somebody on the board
  whoTitle: 'Put somebody on the board', yours: 'Your characters', yoursOne: '{name}, level {level}', yoursHp: '{hp} Health Points', onBoard: 'on the board already', noneYet: 'No finished character in this browser yet.', makeOne: 'Make one', friendFile: 'A friend\'s character, from a file', badChar: 'There is no character in that file.', arrived: '{name} is here.',
  anyone: 'Anybody else', namePlace: 'A name', add: 'Put it on the board', stoneName: 'Somebody {n}',
  // the dungeon
  deepTitle: 'A dungeon from a seed', seed: 'Seed', seedHint: 'any word or number', draw: 'Draw it', deepSay: 'The same seed is always the same place, room for room: the one that a lone player walks into in the solo adventure. Leave the field empty, and be surprised.',
  cutting: 'The rock is being cut...', deepFail: 'The dungeon did not load. Look at your line, then press again.', deepDone: '{name} is drawn, and every room is covered. Tap a room to read it.', noDeep: 'Nothing lies under that land.', deepOld: 'The land has changed since this dungeon was drawn, so its rooms keep silent. Draw it again from its seed.',
  others: 'Other deep places of the same land', placeAt: '{name}, level {level}, {where}', atStart: 'at the start', dirs: { n: '{n} north', s: '{n} south', e: '{n} east', w: '{n} west' }, deepLine: 'Level {level}. The name means "{meaning}".',
  story: 'What you know, and they do not', storyLeader: 'Who leads here: {name}, in the {room}.', storyGreet: 'What it likes: {text}', storyRude: 'What it does to the rude: {text}', storyWant: 'What it wants: {text} {gives}', storyTwist: 'The truth of the place: {text} {use} {more}', floorName: ['The first floor', 'The floor below', 'The lowest floor'],
  signs: 'What the signs mean', signList: { stuck: 'stuck: force it, or squeeze through', locked: 'locked: it wants a key, a lever or a word', barred: 'barred from one side', trapped: 'a trap waits in the door', hidden: 'hidden: the players see plain wall', foes: 'somebody lives here', trap: 'a trap in the room', secret: 'something well hidden', things: 'something worth having', soul: 'somebody who should not be here' },
  // a room, for the World Master
  light: ['It is dark here.', 'There is half a light.', 'It is lit.'], wayIn: 'This is the way in.', heart: 'This is the heart of the place.', openRoom: 'Open it for the players', coverRoom: 'Cover it again', isOpen: 'The players see this room.', isShut: 'The players do not see this room.',
  foesTitle: 'Who is here', nobodyHere: 'Nobody lives in this room.', setFoes: 'Put the foes in', foesSet: 'The foes are in', setOne: 'Put in', oneSet: 'Is in', friendly: 'They will not attack unless you do.', trick: 'Its trick: {trick}. {text}', weakness: 'Its weakness: {text}',
  foeNumbers: 'Level {level} {kind}. Attack {attack}, damage {damage}. Absorb {absorb}, Evade {evade}, Stealth {stealth}, Sense {sense}, Nerve {nerve}. {hp} Health Points. Moves {move}.', none: 'none',
  soulTitle: 'Somebody who should not be here', soulKnows: 'What they know: {text}',
  trapTitle: 'A trap', trapSign: 'The sign: {text}', trapHit: '{hit} It rolls {attack} and does {damage}, and leaves you {leaves}.', trapHitBare: '{hit} It rolls {attack} and does {damage}.', trapSpot: 'To see it: {score}, {difficulty}.', trapStop: 'To stop it: {score}, {difficulty}. {text}', trapTurn: 'To turn it on them: {score}, {difficulty}. {text}',
  secretTitle: 'Well hidden', secretAt: 'Look at the {at} ({score}, {difficulty}). {text} There lies {thing}.', secretBare: 'Look at the {at} ({score}, {difficulty}). {text}',
  thingsTitle: 'What lies here', keptTitle: 'Kept here for the story', useTitle: 'What they could use', useRoll: ' ({score}, {difficulty})',
  waysTitle: 'The ways out of it', wayTo: '{dir}, to the {room}', dir: { north: 'North', south: 'South', east: 'East', west: 'West', up: 'Up', down: 'Down' }, wayKind: { open: 'open', stuck: 'stuck', locked: 'locked', barred: 'barred', trapped: 'trapped', hidden: 'hidden' }, wayHow: '{score}, {difficulty}: {text}', wayBeyond: 'From there comes {text}.', wayBar: 'The bar can be lifted from the {room}.',
  keyThing: 'The key bears {mark}, and lies in the {room}.', keyLever: 'It opens with {name}, in the {room}.', keyWord: 'It opens for the words "{word}", to be read in the {room}.', wayTrap: '{sign} {hit} It rolls {attack} and does {damage}.',
  showWay: 'Show it to the players', hideWay: 'Let it be wall again', wayInTitle: 'The way in', wayOutTitle: 'A way out that nobody told them of', wayOutSay: '{inside} Outside: {look}', askFor: 'Who could tell them: {ask}.',
  // the floor
  floorTitle: 'The floor', picture: 'A map of your own, from your pictures', pictureSay: 'It stays in this browser. Nobody else gets it.', noPicture: 'Bare stone again', badPicture: 'That picture could not be read.', across: 'Squares across', down: 'Squares down', lay: 'Lay the grid', square: 'One square is 5 ft.', feet: '{n} ft',
  cover: 'Cover a part of the floor', coverHint: 'Drag over what the players must not see.', coverStop: 'Leave it open after all', coverOne: 'Cover {n}: {w} by {h} squares', lift: 'Lift it', coverAgain: 'Cover it again', takeCover: 'Take the cover away', coverShut: 'The players see only a lid of stone here.', coverOpen: 'The players see what is under it.',
  // the players
  playersTitle: 'What the players see', window: 'Open the players\' window', windowSay: 'A second window that shows only what you have opened. Put it on the big screen, or share it on a call. It follows every move you make.', windowBlocked: 'The browser kept the window shut. Allow it for this page, and press again.',
  link: 'Make a link for them', linkSay: 'The link is a picture of this moment: it does not follow you. When the table has moved, make a new one.', linkMade: 'Copied. Send it to them.', linkCopy: 'Copy this, and send it to them.', linkPicture: 'Your own map does not travel in it: they see bare stone.', linkField: 'The link for the players',
  // keeping the table
  keepTitle: 'Keep the table', keepSay: 'This browser keeps it by itself. A file keeps it better.', save: 'Save to a file', open: 'Open a file', clear: 'Clear the table', cleared: 'All swept. Undo brings everything back.', opened: 'The table stands as you left it.',
  noStore: 'This browser does not keep the table. Save it to a file before you go.', bigPicture: 'The picture is too big for this browser to keep. Save the table to a file before you go.', badFile: 'That file is not a table.', undone: 'Undone.',
  // dice
  diceTitle: 'Dice', diceWait: 'Looking for the dice...', diceFail: 'The dice did not load. Close this, and open it again.',
  // the foot of the tools
  links: [['index.html', 'Home'], ['creator.html', 'The creator'], ['adventure.html', 'Adventure'], ['coop.html', 'Play with friends'], ['play.html', 'Play solo']],
  law: 'By the Fool\u2019s law, all rights reversed: take it, twist it, keep it free.', mark: '\u00C6 Starlyt Manifestation',
  // the players' window
  playersName: 'The table', playersEmpty: 'Nothing is open yet. The World Master is still lighting the lamps.', linkNote: 'This is the table as it stood when the link was made. It does not move by itself.', linkBad: 'This link is cut or changed. Ask for a new one.'
};
root.MAPTEXT3MC = T;
if (typeof module !== 'undefined' && module.exports) module.exports = T;
})(typeof window !== 'undefined' ? window : globalThis);
