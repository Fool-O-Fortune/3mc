/* 3MC - the words of an open table. Nobody types there: a line travels as its number, an own move is one of the list, and nobody is called by a typed name.
   Games that are kept in a browser hold the words of the moves, so never change or remove a line and never change the order: add new ones at the end. */
(function (root) {
  const T = {
    // what one can say at an open table
    lines: [
      'Well met.', 'Yes.', 'No.', 'Wait for me.', 'Take your time.', 'I have a plan.', 'I have no plan. Follow me.', 'You first.', 'Let me try.', 'Look around first.', 'Talk first. Hit later.', 'Hit first. Talk later.',
      'Stay behind me.', 'Guard yourself.', 'I need help.', 'Run!', 'That was brave. Do not do it again.', 'That was foolish. I loved it.', 'Thank you. I owe you one.', 'Sorry. My hand slipped.', 'Nobody saw that.', 'One moment. Something is burning here.', 'I am back. What did I miss?', 'I must go. It was an honour.'
    ],
    // the own moves of an open table, in the words that the tale will quote
    moves: [
      'I throw sand in its eyes.', 'I climb up and call from the top.', 'I share my bread with everybody here.', 'I roll a big stone down the slope.', 'I play dead until it comes close.', 'I walk up slowly, with open hands.', 'I tie a rope across the way.', 'I make a great noise on the other side.', 'I throw my cloak over its head.',
      'I look it in the eye and do not blink.', 'I lead it around in a circle.', 'I follow the tracks backwards.', 'I sing until everybody listens.', 'I hide, wait, and count to a hundred.', 'I offer a fair trade.', 'I light a fire and let the smoke do the rest.', 'I tell the truth, all of it.', 'I lie, and I lie well.'
    ],
    // a player is called by the class: "The Duelist"; the second, third and fourth of the same class at one table get one of these instead of "The"
    also: ['Red', 'Old', 'Tall'],
    short: { 'Transmutation Savant': 'Savant', 'Fool of Fortune': 'Fool' },
    MAX: 16,                                       // the longest name of a player in the games
    name(cls, k) { const b = T.short[cls] || cls, a = (k ? T.also[(k - 1) % T.also.length] : 'The') + ' ' + b; return a.length <= T.MAX ? a : k ? b + ' ' + (k + 1) : b; }
  };
  if (typeof module !== 'undefined') module.exports = T; else root.LIVETEXT3MC = T;
})(typeof window !== 'undefined' ? window : globalThis);
