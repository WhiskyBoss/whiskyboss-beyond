/* WhiskyBoss Beyond — Digital Archaeology world registration.
   Copyright © WhiskyBoss, All Rights Reserved. Fictional 虛構. */
(function (g) {
'use strict';
g.WB = g.WB || {};
var WB = g.WB;
WB.logic = WB.logic || {};

var world = {
  id: 'archaeology',
  name: 'Digital Archaeology',
  icon: '⛏',
  zh: '數位考古',
  desc: 'Excavate a procedurally buried fictional civilization: strata, artifacts, ' +
    'a dead language to decipher, museum, timeline and theory publication. 虛構',
  color: '#b07d3c',
  open: function (el, ctx) {
    if (WB._archUI && WB._archUI.open) return WB._archUI.open(el, ctx);
    if (el) {
      el.textContent = 'Digital Archaeology is loading its catalogs… 虛構';
    }
    return function () { if (el) el.innerHTML = ''; };
  }
};

if (typeof WB.registerWorld === 'function') {
  WB.registerWorld(world);
} else {
  WB._pendingWorlds = WB._pendingWorlds || [];
  WB._pendingWorlds.push(world);
}
WB._archWorld = world;
})(typeof window !== 'undefined' ? window : globalThis);
