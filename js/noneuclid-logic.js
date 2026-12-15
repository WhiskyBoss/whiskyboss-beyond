/* WhiskyBoss Beyond — Non-Euclidean World logic. Copyright © WhiskyBoss, All Rights Reserved.
   Pure, headless-testable: portal transforms, DDA raycasting through portals, per-room
   gravity, level-graph validation/solving, lying minimaps, editor operations, scoring.
   Fictional 示意/虛構 impossible architecture; no real physics is claimed. */
(function () {
'use strict';
var WB = (typeof window !== 'undefined' && window.WB) || globalThis.WB ||
  (globalThis.WB = { logic: {}, _worlds: [], registerWorld: function (w) { this._worlds.push(w); } });
WB.logic = WB.logic || {};
WB.noneuclid = WB.noneuclid || {};
WB.noneuclid.levels = WB.noneuclid.levels || [];

/* ---------------- scalar helpers ---------------- */
function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
function lerp(a, b, t) { return a + (b - a) * t; }
function invLerp(a, b, v) { return b === a ? 0 : (v - a) / (b - a); }
function smoothstep(a, b, v) {
  var t = clamp(invLerp(a, b, v), 0, 1);
  return t * t * (3 - 2 * t);
}
function deg2rad(d) { return d * Math.PI / 180; }
function rad2deg(r) { return r * 180 / Math.PI; }
function normAngleDeg(d) {
  d = d % 360;
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return d;
}
function normAngleRad(r) {
  while (r > Math.PI) r -= Math.PI * 2;
  while (r < -Math.PI) r += Math.PI * 2;
  return r;
}
function angleDiffDeg(a, b) { return normAngleDeg(a - b); }
function angleDiffRad(a, b) { return normAngleRad(a - b); }
function lerpAngleDeg(a, b, t) { return a + angleDiffDeg(b, a) * t; }
function lerpAngleRad(a, b, t) { return a + angleDiffRad(b, a) * t; }
function dist2(ax, ay, bx, by) { var dx = bx - ax, dy = by - ay; return dx * dx + dy * dy; }
function dist(ax, ay, bx, by) { return Math.sqrt(dist2(ax, ay, bx, by)); }
function sign(v) { return v > 0 ? 1 : (v < 0 ? -1 : 0); }
function roundTo(v, places) {
  var m = Math.pow(10, places || 0);
  return Math.round(v * m) / m;
}
function mulberry32(seed) {
  var a = (seed >>> 0) || 1;
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function rngFor(seed) {
  if (typeof WB.rng === 'function') {
    try { return WB.rng(seed); } catch (e) { /* fall through */ }
  }
  return mulberry32(seed);
}
function hashStr(s) {
  if (typeof WB.hash === 'function') {
    try { return WB.hash(String(s)); } catch (e) { /* fall through */ }
  }
  var h = 2166136261;
  s = String(s);
  for (var i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function pick(rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
function randRange(rng, lo, hi) { return lo + rng() * (hi - lo); }
function randInt(rng, lo, hi) { return lo + Math.floor(rng() * (hi - lo + 1)); }
function shuffle(rng, arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(rng() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function formatTime(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  var m = Math.floor(sec / 60), s = sec % 60;
  return m + ':' + (s < 10 ? '0' : '') + s;
}
function formatClock(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
  function p(n) { return (n < 10 ? '0' : '') + n; }
  return (h ? h + ':' : '') + p(m) + ':' + p(s);
}

/* ---------------- vectors & matrices ---------------- */
function vec(x, y) { return { x: x || 0, y: y || 0 }; }
function vAdd(a, b) { return vec(a.x + b.x, a.y + b.y); }
function vSub(a, b) { return vec(a.x - b.x, a.y - b.y); }
function vScale(a, s) { return vec(a.x * s, a.y * s); }
function vDot(a, b) { return a.x * b.x + a.y * b.y; }
function vCross(a, b) { return a.x * b.y - a.y * b.x; }
function vLen(a) { return Math.hypot(a.x, a.y); }
function vNorm(a) {
  var l = vLen(a);
  return l < 1e-12 ? vec(0, 0) : vec(a.x / l, a.y / l);
}
function vPerp(a) { return vec(-a.y, a.x); }
function vRotate(a, rad) {
  var c = Math.cos(rad), s = Math.sin(rad);
  return vec(a.x * c - a.y * s, a.x * s + a.y * c);
}
function vReflect(a, normal) {
  var n = vNorm(normal);
  var d = vDot(a, n);
  return vec(a.x - 2 * d * n.x, a.y - 2 * d * n.y);
}
function vAngle(a) { return Math.atan2(a.y, a.x); }
function vFromAngle(rad, len) {
  len = (len === undefined ? 1 : len);
  return vec(Math.cos(rad) * len, Math.sin(rad) * len);
}
function vFromDeg(deg, len) { return vFromAngle(deg2rad(deg), len); }
function vLerp(a, b, t) { return vec(lerp(a.x, b.x, t), lerp(a.y, b.y, t)); }
function vDist(a, b) { return dist(a.x, a.y, b.x, b.y); }
function matIdentity() { return { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 }; }
function matRotation(rad) {
  var c = Math.cos(rad), s = Math.sin(rad);
  return { a: c, b: s, c: -s, d: c, tx: 0, ty: 0 };
}
function matScale(sx, sy) { return { a: sx, b: 0, c: 0, d: (sy === undefined ? sx : sy), tx: 0, ty: 0 }; }
function matTranslate(x, y) { return { a: 1, b: 0, c: 0, d: 1, tx: x, ty: y }; }
function matCompose(m, n) { /* apply n first, then m */
  return {
    a: m.a * n.a + m.c * n.b,
    b: m.b * n.a + m.d * n.b,
    c: m.a * n.c + m.c * n.d,
    d: m.b * n.c + m.d * n.d,
    tx: m.a * n.tx + m.c * n.ty + m.tx,
    ty: m.b * n.tx + m.d * n.ty + m.ty
  };
}
function matApply(m, p) {
  return vec(m.a * p.x + m.c * p.y + m.tx, m.b * p.x + m.d * p.y + m.ty);
}
function matApplyDir(m, p) {
  return vec(m.a * p.x + m.c * p.y, m.b * p.x + m.d * p.y);
}
function matDeterminant(m) { return m.a * m.d - m.b * m.c; }
function matInverse(m) {
  var det = matDeterminant(m);
  if (Math.abs(det) < 1e-12) return null;
  var inv = {
    a: m.d / det, b: -m.b / det, c: -m.c / det, d: m.a / det, tx: 0, ty: 0
  };
  inv.tx = -(inv.a * m.tx + inv.c * m.ty);
  inv.ty = -(inv.b * m.tx + inv.d * m.ty);
  return inv;
}
function pointInRect(p, r) {
  return p.x >= r.x && p.y >= r.y && p.x <= r.x + r.w && p.y <= r.y + r.h;
}
function pointInPolygon(p, poly) {
  var inside = false;
  for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    var xi = poly[i].x, yi = poly[i].y, xj = poly[j].x, yj = poly[j].y;
    var hit = ((yi > p.y) !== (yj > p.y)) &&
      (p.x < (xj - xi) * (p.y - yi) / (yj - yi) + xi);
    if (hit) inside = !inside;
  }
  return inside;
}
function segmentIntersect(a, b, c, d) {
  var r = vSub(b, a), s = vSub(d, c);
  var denom = vCross(r, s);
  if (Math.abs(denom) < 1e-12) return null;
  var t = vCross(vSub(c, a), s) / denom;
  var u = vCross(vSub(c, a), r) / denom;
  if (t < 0 || t > 1 || u < 0 || u > 1) return null;
  return { point: vAdd(a, vScale(r, t)), t: t, u: u };
}
function distancePointSegment(p, a, b) {
  var ab = vSub(b, a);
  var len2 = vDot(ab, ab);
  var t = len2 === 0 ? 0 : clamp(vDot(vSub(p, a), ab) / len2, 0, 1);
  var q = vAdd(a, vScale(ab, t));
  return { distance: vDist(p, q), point: q, t: t };
}
function bearingDeg(from, to) {
  return (rad2deg(Math.atan2(to.x - from.x, -(to.y - from.y))) + 360) % 360;
}
function compassName(deg) {
  var names = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return names[Math.round(((deg % 360) + 360) % 360 / 45) % 8];
}
function relativeBearingDeg(headingDeg, targetDeg) {
  return angleDiffDeg(targetDeg, headingDeg);
}

/* ---------------- catalog access ---------------- */
function catalog() { return WB.noneuclid.catalog || {}; }
function catalogList(name) { return catalog()[name] || []; }
function catalogById(name, id) {
  var idx = WB.noneuclid.catalogIndex && WB.noneuclid.catalogIndex[name];
  if (idx && idx[id]) return idx[id];
  var list = catalogList(name);
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}
function materialById(id) { return catalogById('materials', id); }
function portalTypeById(id) { return catalogById('portalTypes', id); }
function roomArchetypeById(id) { return catalogById('roomArchetypes', id); }
function keyTypeById(id) { return catalogById('keyTypes', id); }
function themeById(id) { return catalogById('themes', id); }
function architectById(id) { return catalogById('architects', id); }
function searchCatalog(name, query) {
  var q = String(query || '').toLowerCase();
  return catalogList(name).filter(function (e) {
    if (!q) return true;
    return JSON.stringify(e).toLowerCase().indexOf(q) !== -1;
  });
}
function catalogCounts() {
  var out = {}, c = catalog();
  Object.keys(c).forEach(function (k) { out[k] = c[k].length; });
  return out;
}
function materialColors(room) {
  var m = room && materialById(room.material);
  if (m) return { base: m.base, accent: m.accent, dark: m.dark, light: m.light, hue: m.hue };
  var hue = room ? (hashStr(room.id + room.material) % 360) : 220;
  return {
    base: 'hsl(' + hue + ',35%,32%)', accent: 'hsl(' + ((hue + 50) % 360) + ',70%,62%)',
    dark: 'hsl(' + hue + ',40%,14%)', light: 'hsl(' + hue + ',30%,72%)', hue: hue
  };
}

/* ---------------- level / room access ---------------- */
function levels() { return WB.noneuclid.levels || []; }
function levelById(id) {
  var list = levels();
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}
function levelByNum(num) {
  var list = levels();
  for (var i = 0; i < list.length; i++) if (list[i].num === num) return list[i];
  return null;
}
function roomById(level, roomId) {
  if (!level || !level.rooms) return null;
  for (var i = 0; i < level.rooms.length; i++) {
    if (level.rooms[i].id === roomId) return level.rooms[i];
  }
  return null;
}
function portalById(level, portalId) {
  if (!level || !level.portals) return null;
  for (var i = 0; i < level.portals.length; i++) {
    if (level.portals[i].id === portalId) return level.portals[i];
  }
  return null;
}
function keyById(level, keyId) {
  if (!level || !level.keys) return null;
  for (var i = 0; i < level.keys.length; i++) {
    if (level.keys[i].id === keyId) return level.keys[i];
  }
  return null;
}
function cellAt(room, cx, cy) {
  if (!room || cy < 0 || cy >= room.walls.length) return '#';
  var row = room.walls[cy];
  if (cx < 0 || cx >= row.length) return '#';
  return row.charAt(cx);
}
function cellAtPoint(room, x, y) { return cellAt(room, Math.floor(x), Math.floor(y)); }
function isSolidCell(ch) { return ch === '#'; }
function isSolidAt(room, x, y) { return isSolidCell(cellAtPoint(room, x, y)); }
function roomCenter(room) { return vec(room.w / 2, room.h / 2); }
function roomArea(room) { return room.w * room.h; }
function insideOutsideRatio(room) {
  if (!room || !room.outsideArea) return 1;
  return room.insideArea / room.outsideArea;
}
function portalsInRoom(level, roomId) {
  return (level.portals || []).filter(function (p) {
    return p.aRoom === roomId || p.bRoom === roomId;
  });
}
function portalSide(portal, roomId) {
  if (portal.aRoom === roomId) return 'a';
  if (portal.bRoom === roomId) return 'b';
  return null;
}
function portalEndpoint(portal, side) {
  if (side === 'a') {
    return { room: portal.aRoom, x: portal.ax + 0.5, y: portal.ay + 0.5, cx: portal.ax, cy: portal.ay, dir: portal.aDir };
  }
  return { room: portal.bRoom, x: portal.bx + 0.5, y: portal.by + 0.5, cx: portal.bx, cy: portal.by, dir: portal.bDir };
}
function otherSide(side) { return side === 'a' ? 'b' : 'a'; }
function portalAtCell(level, roomId, cx, cy) {
  var list = level.portals || [];
  for (var i = 0; i < list.length; i++) {
    var p = list[i];
    if (p.aRoom === roomId && p.ax === cx && p.ay === cy) return { portal: p, side: 'a' };
    if (p.bRoom === roomId && p.bx === cx && p.by === cy) return { portal: p, side: 'b' };
  }
  return null;
}
function keysInRoom(level, roomId) {
  return (level.keys || []).filter(function (k) { return k.room === roomId; });
}
function switchesInRoom(level, roomId) {
  return (level.switches || []).filter(function (s) { return s.room === roomId; });
}
function nearestOf(list, x, y, roomId) {
  var best = null, bestD = Infinity;
  (list || []).forEach(function (item) {
    if (roomId && item.room && item.room !== roomId) return;
    var d = dist(x, y, item.x, item.y);
    if (d < bestD) { bestD = d; best = item; }
  });
  return best ? { item: best, distance: bestD } : null;
}
function nearestKey(level, roomId, x, y, owned) {
  var avail = (level.keys || []).filter(function (k) {
    return !owned || owned.indexOf(k.id) === -1;
  });
  return nearestOf(avail, x, y, roomId);
}
function nearestPortal(level, roomId, x, y) {
  var best = null, bestD = Infinity, bestSide = null;
  (level.portals || []).forEach(function (p) {
    ['a', 'b'].forEach(function (side) {
      var e = portalEndpoint(p, side);
      if (e.room !== roomId) return;
      var d = dist(x, y, e.x, e.y);
      if (d < bestD) { bestD = d; best = p; bestSide = side; }
    });
  });
  return best ? { portal: best, side: bestSide, distance: bestD } : null;
}

/* ---------------- portal transform math ----------------
   Convention: aDir/bDir are the heading (degrees, 0=east, 90=south) with which a
   traveller enters the portal from that side. Crossing rotates heading by
   (destDir - srcDir + 180 + twist): the +180 is stepping out of the far face,
   twist is the portal's own non-Euclidean rotation. Scale multiplies offsets
   and apparent size, so a shrink portal genuinely makes the next room loom. */
function portalRotationDeg(portal, fromSide) {
  var src = portalEndpoint(portal, fromSide);
  var dst = portalEndpoint(portal, otherSide(fromSide));
  return dst.dir - src.dir + 180 + (portal.twist || 0);
}
function portalMatrix(portal, fromSide) {
  var src = portalEndpoint(portal, fromSide);
  var dst = portalEndpoint(portal, otherSide(fromSide));
  var rot = matRotation(deg2rad(portalRotationDeg(portal, fromSide)));
  var scl = matScale(portal.scale || 1);
  var m = matCompose(matTranslate(dst.x, dst.y),
    matCompose(rot, matCompose(scl, matTranslate(-src.x, -src.y))));
  return m;
}
function transformPointThroughPortal(portal, fromSide, point) {
  return matApply(portalMatrix(portal, fromSide), point);
}
function transformDirectionThroughPortal(portal, fromSide, dirVec) {
  var rotated = vRotate(dirVec, deg2rad(portalRotationDeg(portal, fromSide)));
  return vNorm(rotated);
}
function transformAngleThroughPortal(portal, fromSide, angleRad) {
  return normAngleRad(angleRad + deg2rad(portalRotationDeg(portal, fromSide)));
}
function exitPose(portal, fromSide, pose) {
  var dst = portalEndpoint(portal, otherSide(fromSide));
  var angle = transformAngleThroughPortal(portal, fromSide, pose.angle || 0);
  /* Step out along the destination room's interior direction (opposite its
     entry heading), not along the twisted heading: entering a portal from
     the side must never deposit the traveller inside the border wall. */
  var stepped = vAdd(vec(dst.x, dst.y), vFromDeg(dst.dir + 180, 0.85));
  return {
    room: dst.room,
    x: stepped.x,
    y: stepped.y,
    angle: angle,
    scale: (pose.scale || 1) * (portal.scale || 1),
    portalId: portal.id
  };
}
function portalIsLocked(portal, ownedKeys) {
  if (!portal.lockedBy) return false;
  return !ownedKeys || ownedKeys.indexOf(portal.lockedBy) === -1;
}
function canTraverse(portal, fromSide, ownedKeys) {
  if (portalIsLocked(portal, ownedKeys)) return false;
  if (fromSide === 'b' && portal.twoWay === false) return false;
  return true;
}
function portalTwistTotal(level) {
  return (level.portals || []).reduce(function (sum, p) {
    return sum + Math.abs(p.twist || 0);
  }, 0);
}
function apparentSize(size, portal) {
  return size * (portal.scale || 1);
}
function scaleAfterPortals(startScale, portals) {
  return portals.reduce(function (s, p) { return s * (p.scale || 1); }, startScale || 1);
}
function portalLoopParadox(level) {
  /* Product of scales around the loop/shortcut portals: != 1 means you return
     a different size than you left, the classic bigger-inside tell. */
  var product = 1, count = 0;
  (level.portals || []).forEach(function (p) {
    if (p.id === 'p-loop' || p.id === 'p-shortcut') {
      product *= (p.scale || 1);
      count++;
    }
  });
  return { product: product, count: count, paradox: Math.abs(Math.log(product || 1)) };
}

/* ---------------- gravity ---------------- */
var GRAVITY_DIRS = {
  'down': vec(0, 1), 'up': vec(0, -1), 'left': vec(-1, 0), 'right': vec(1, 0),
  'down-left': vec(-0.7071, 0.7071), 'down-right': vec(0.7071, 0.7071),
  'up-left': vec(-0.7071, -0.7071), 'up-right': vec(0.7071, -0.7071),
  'center': vec(0, 0), 'outward': vec(0, 0), 'none': vec(0, 0), 'swirl': vec(0, 0)
};
function gravityDirNames() { return Object.keys(GRAVITY_DIRS); }
function gravityVector(dirName, room, pos, strength) {
  strength = (strength === undefined ? 1 : strength);
  var base = GRAVITY_DIRS[dirName] || GRAVITY_DIRS.down;
  var v;
  if (dirName === 'center' || dirName === 'outward' || dirName === 'swirl') {
    var c = room ? roomCenter(room) : vec(0, 0);
    var toCenter = vNorm(vSub(c, pos || c));
    if (dirName === 'center') v = toCenter;
    else if (dirName === 'outward') v = vScale(toCenter, -1);
    else v = vPerp(toCenter);
  } else {
    v = vec(base.x, base.y);
  }
  return vScale(v, strength);
}
function gravityRollDeg(dirName) {
  var v = GRAVITY_DIRS[dirName];
  if (!v || (v.x === 0 && v.y === 0)) return 0;
  /* Horizon roll so that gravity feels like "down" on screen. */
  return normAngleDeg(rad2deg(Math.atan2(v.x, v.y)));
}
function gravityForRoom(room, pos, strength) {
  if (!room) return vec(0, 0);
  return gravityVector(room.gravity || 'down', room, pos, strength);
}
function applyGravity(velocity, room, pos, dt, strength) {
  var g = gravityForRoom(room, pos, strength);
  var accel = 0.55;
  return vec(
    velocity.x + g.x * accel * dt,
    velocity.y + g.y * accel * dt
  );
}
function cycleGravity(dirName, steps) {
  var names = gravityDirNames();
  var i = names.indexOf(dirName);
  if (i === -1) i = 0;
  return names[((i + (steps || 1)) % names.length + names.length) % names.length];
}
function fallSpeed(dirName, strength) {
  if (dirName === 'none') return 0;
  return 2.4 * (strength || 1);
}
function isGravityInverted(dirName) {
  return dirName === 'up' || dirName === 'up-left' || dirName === 'up-right';
}

/* ---------------- raycasting (DDA, through portals) ---------------- */
function castRayRoom(room, x, y, angleRad, maxDist) {
  maxDist = maxDist || 64;
  var dirX = Math.cos(angleRad), dirY = Math.sin(angleRad);
  var mapX = Math.floor(x), mapY = Math.floor(y);
  var deltaX = dirX === 0 ? 1e30 : Math.abs(1 / dirX);
  var deltaY = dirY === 0 ? 1e30 : Math.abs(1 / dirY);
  var stepX = dirX < 0 ? -1 : 1;
  var stepY = dirY < 0 ? -1 : 1;
  var sideX = dirX < 0 ? (x - mapX) * deltaX : (mapX + 1 - x) * deltaX;
  var sideY = dirY < 0 ? (y - mapY) * deltaY : (mapY + 1 - y) * deltaY;
  var side = 0, distTravelled = 0, cell = '.', guard = 0;
  while (guard++ < 512) {
    if (sideX < sideY) {
      distTravelled = sideX;
      sideX += deltaX;
      mapX += stepX;
      side = 0;
    } else {
      distTravelled = sideY;
      sideY += deltaY;
      mapY += stepY;
      side = 1;
    }
    if (distTravelled > maxDist) {
      return {
        hit: false, distance: maxDist, cell: '.', cx: mapX, cy: mapY, side: side,
        x: x + dirX * maxDist, y: y + dirY * maxDist, wallX: 0
      };
    }
    cell = cellAt(room, mapX, mapY);
    if (cell === '#' || cell === 'P') break;
  }
  var hitX = x + dirX * distTravelled;
  var hitY = y + dirY * distTravelled;
  var wallX = side === 0 ? hitY - Math.floor(hitY) : hitX - Math.floor(hitX);
  return {
    hit: true, distance: distTravelled, cell: cell, cx: mapX, cy: mapY, side: side,
    x: hitX, y: hitY, wallX: wallX
  };
}
function castRay(level, roomId, x, y, angleRad, opts) {
  opts = opts || {};
  var maxDist = opts.maxDist || 64;
  var maxPortals = (opts.maxPortals === undefined ? 4 : opts.maxPortals);
  var segments = [];
  var curRoomId = roomId, curX = x, curY = y, curAngle = angleRad;
  var travelled = 0, scaleFactor = 1;
  for (var depth = 0; depth <= maxPortals; depth++) {
    var room = roomById(level, curRoomId);
    if (!room) break;
    var hit = castRayRoom(room, curX, curY, curAngle, maxDist - travelled);
    var segDist = hit.distance * scaleFactor;
    segments.push({
      room: curRoomId, fromX: curX, fromY: curY, angle: curAngle,
      distance: segDist, rawDistance: hit.distance, cell: hit.cell,
      cx: hit.cx, cy: hit.cy, side: hit.side, hitX: hit.x, hitY: hit.y,
      wallX: hit.wallX, depth: depth, scaleFactor: scaleFactor,
      material: room.material, light: room.light, ceil: room.ceil, gravity: room.gravity
    });
    travelled += segDist;
    if (hit.cell !== 'P' || depth === maxPortals) {
      return {
        hit: hit.hit, cell: hit.cell, distance: travelled, segments: segments,
        endRoom: curRoomId, side: hit.side, wallX: hit.wallX,
        portalCount: segments.length - 1, hitX: hit.x, hitY: hit.y
      };
    }
    var found = portalAtCell(level, curRoomId, hit.cx, hit.cy);
    if (!found) {
      return {
        hit: true, cell: 'P', distance: travelled, segments: segments,
        endRoom: curRoomId, side: hit.side, wallX: hit.wallX,
        portalCount: segments.length - 1, hitX: hit.x, hitY: hit.y
      };
    }
    var portal = found.portal;
    var entry = vec(hit.x, hit.y);
    var exitPoint = transformPointThroughPortal(portal, found.side, entry);
    var exitAngle = transformAngleThroughPortal(portal, found.side, curAngle);
    var dst = portalEndpoint(portal, otherSide(found.side));
    /* Nudge out of the destination portal cell so the ray does not instantly
       re-hit the same doorway from inside it. */
    var nudge = vAdd(vFromDeg(dst.dir + 180, 0.55), vFromAngle(exitAngle, 0.2));
    curRoomId = dst.room;
    curX = dst.x + nudge.x;
    curY = dst.y + nudge.y;
    curAngle = exitAngle;
    scaleFactor *= (portal.scale || 1);
    segments[segments.length - 1].portalId = portal.id;
    segments[segments.length - 1].portalGlow = portal.glow;
    segments[segments.length - 1].portalLocked = portalIsLocked(portal, opts.ownedKeys);
    void exitPoint;
    if (travelled >= maxDist) break;
  }
  return {
    hit: false, cell: '.', distance: travelled, segments: segments,
    endRoom: curRoomId, side: 0, wallX: 0,
    portalCount: segments.length - 1, hitX: curX, hitY: curY
  };
}
function castFan(level, roomId, x, y, angleRad, fovRad, columns, opts) {
  var rays = [];
  columns = Math.max(1, columns || 96);
  fovRad = fovRad || deg2rad(66);
  for (var i = 0; i < columns; i++) {
    var t = columns === 1 ? 0.5 : i / (columns - 1);
    var a = angleRad + (t - 0.5) * fovRad;
    var ray = castRay(level, roomId, x, y, a, opts);
    ray.column = i;
    ray.angleOffset = a - angleRad;
    ray.corrected = ray.distance * Math.cos(ray.angleOffset);
    rays.push(ray);
  }
  return rays;
}
function wallHeightFor(distance, screenH, ceil) {
  var d = Math.max(0.05, distance);
  return (screenH / d) * (ceil ? ceil / 3 : 1);
}
function shadeFor(distance, side, light, depth) {
  var fog = 1 / (1 + distance * 0.16);
  var sideShade = side === 1 ? 0.72 : 1;
  var depthShade = Math.pow(0.88, depth || 0);
  return clamp(fog * sideShade * (0.45 + 0.55 * (light || 0.8)) * depthShade, 0.05, 1);
}
function lineOfSight(level, roomId, ax, ay, bx, by) {
  var d = dist(ax, ay, bx, by);
  if (d < 1e-9) return true;
  var room = roomById(level, roomId);
  if (!room) return false;
  var hit = castRayRoom(room, ax, ay, Math.atan2(by - ay, bx - ax), d);
  return !hit.hit || hit.distance >= d - 0.05;
}
function visibilityRays(level, roomId, x, y, count) {
  count = count || 72;
  var pts = [];
  for (var i = 0; i < count; i++) {
    var a = i / count * Math.PI * 2;
    var ray = castRay(level, roomId, x, y, a, { maxDist: 40, maxPortals: 2 });
    pts.push({ angle: a, distance: ray.distance, cell: ray.cell, endRoom: ray.endRoom });
  }
  return pts;
}
function spriteProjection(player, target, fovRad) {
  var dx = target.x - player.x, dy = target.y - player.y;
  var d = Math.hypot(dx, dy);
  var angleTo = Math.atan2(dy, dx);
  var rel = angleDiffRad(angleTo, player.angle);
  var halfFov = (fovRad || deg2rad(66)) / 2;
  return {
    distance: d,
    relativeAngle: rel,
    screenX: 0.5 + (rel / halfFov) * 0.5,
    visible: Math.abs(rel) < halfFov + 0.2 && d > 0.1,
    scale: 1 / Math.max(0.2, d)
  };
}

/* ---------------- player state & simulation ---------------- */
function createPlayer(level) {
  var spawn = level.spawn || { room: 'r0', x: 2.5, y: 2.5, angle: 0 };
  return {
    levelId: level.id,
    room: spawn.room,
    x: spawn.x,
    y: spawn.y,
    angle: deg2rad(spawn.angle || 0),
    vx: 0, vy: 0,
    scale: 1,
    eyeHeight: 1.6,
    height: 0,
    escherSteps: 0,
    escherLoops: 0,
    keys: [],
    switchesPressed: [],
    roomsVisited: [spawn.room],
    portalsTraversed: 0,
    loopsCompleted: 0,
    gravityFlips: 0,
    mapTruth: false,
    lightsOn: true,
    time: 0,
    finished: false,
    finishTime: null,
    portalCooldown: 0,
    switchCooldown: 0,
    lastCellKey: '',
    message: '',
    trail: [{ room: spawn.room, x: spawn.x, y: spawn.y }],
    gravityOverride: {}
  };
}
function roomGravityOf(level, player, roomId) {
  if (player && player.gravityOverride && player.gravityOverride[roomId]) {
    return player.gravityOverride[roomId];
  }
  var room = roomById(level, roomId);
  return room ? (room.gravity || 'down') : 'down';
}
function playerRoom(level, player) { return roomById(level, player.room); }
function cellBlocked(level, player, roomId, x, y) {
  var room = roomById(level, roomId);
  if (!room) return true;
  var ch = cellAtPoint(room, x, y);
  if (ch === '#') return true;
  if (ch === 'P') {
    var found = portalAtCell(level, roomId, Math.floor(x), Math.floor(y));
    if (found && portalIsLocked(found.portal, player.keys)) return true;
    if (found && found.side === 'b' && found.portal.twoWay === false) return true;
  }
  return false;
}
function tryMove(level, player, dx, dy) {
  var radius = 0.22;
  var nx = player.x + dx;
  if (!cellBlocked(level, player, player.room, nx + sign(dx) * radius, player.y) &&
      !cellBlocked(level, player, player.room, nx + sign(dx) * radius, player.y - radius * 0.7) &&
      !cellBlocked(level, player, player.room, nx + sign(dx) * radius, player.y + radius * 0.7)) {
    player.x = nx;
  } else {
    player.vx = 0;
  }
  var ny = player.y + dy;
  if (!cellBlocked(level, player, player.room, player.x, ny + sign(dy) * radius) &&
      !cellBlocked(level, player, player.room, player.x - radius * 0.7, ny + sign(dy) * radius) &&
      !cellBlocked(level, player, player.room, player.x + radius * 0.7, ny + sign(dy) * radius)) {
    player.y = ny;
  } else {
    player.vy = 0;
  }
}
function collectKeysNear(level, player, events) {
  (level.keys || []).forEach(function (k) {
    if (k.room !== player.room) return;
    if (player.keys.indexOf(k.id) !== -1) return;
    if (dist(player.x, player.y, k.x, k.y) < 0.75) {
      player.keys.push(k.id);
      player.message = 'Picked up the ' + k.name + ' — it opens ' + k.opens + '.';
      events.push({ type: 'key', key: k });
    }
  });
}
function pressSwitchesNear(level, player, events, force) {
  (level.switches || []).forEach(function (s) {
    if (s.room !== player.room) return;
    if (dist(player.x, player.y, s.x, s.y) > 0.8) return;
    if (player.switchCooldown > 0 && !force) return;
    player.switchCooldown = 1.2;
    if (player.switchesPressed.indexOf(s.id) === -1) {
      player.switchesPressed.push(s.id);
    }
    if (s.toggles === 'gravity') {
      var cur = roomGravityOf(level, player, player.room);
      player.gravityOverride[player.room] = cycleGravity(cur, 3);
      player.gravityFlips++;
      player.message = 'Gravity now pulls ' + player.gravityOverride[player.room] + ' in this room.';
    } else if (s.toggles === 'minimap') {
      player.mapTruth = !player.mapTruth;
      player.message = player.mapTruth ? 'The minimap stops lying (for now).' : 'The minimap resumes lying.';
    } else if (s.toggles === 'lights') {
      player.lightsOn = !player.lightsOn;
      player.message = player.lightsOn ? 'Lanterns flare up.' : 'Lanterns dim; portals glow brighter.';
    } else if (s.toggles === 'portalTwist') {
      player.angle = normAngleRad(player.angle + deg2rad(90));
      player.message = 'A twist switch rotates your sense of forward by 90°.';
    }
    events.push({ type: 'switch', switch: s });
  });
}
function checkPortal(level, player, events) {
  if (player.portalCooldown > 0) return;
  var room = playerRoom(level, player);
  if (!room) return;
  var cx = Math.floor(player.x), cy = Math.floor(player.y);
  if (cellAt(room, cx, cy) !== 'P') return;
  var found = portalAtCell(level, player.room, cx, cy);
  if (!found) return;
  if (!canTraverse(found.portal, found.side, player.keys)) {
    player.message = 'Locked. This portal wants the key that glows its colour.';
    return;
  }
  var fromRoom = player.room;
  var pose = exitPose(found.portal, found.side, player);
  var destRoom = roomById(level, pose.room);
  player.room = pose.room;
  player.x = pose.x;
  player.y = pose.y;
  player.angle = pose.angle;
  player.scale = clamp(pose.scale, 0.125, 8);
  player.eyeHeight = 1.6 * clamp(player.scale, 0.4, 2.5);
  player.vx = 0; player.vy = 0;
  player.portalCooldown = 0.9;
  player.portalsTraversed++;
  if (found.portal.id === 'p-loop') player.loopsCompleted++;
  if (player.roomsVisited.indexOf(player.room) === -1) {
    player.roomsVisited.push(player.room);
  }
  var type = portalTypeById(found.portal.type);
  player.message = 'Through the ' + (type ? type.name : 'portal') + ': ' +
    fromRoom + ' → ' + player.room + ', twist ' + (found.portal.twist || 0) +
    '°, scale now ' + roundTo(player.scale, 2) + 'x' +
    (destRoom ? ', gravity ' + roomGravityOf(level, player, player.room) : '') + '.';
  events.push({
    type: 'portal', portal: found.portal, fromRoom: fromRoom, toRoom: player.room
  });
}
function checkEscher(level, player, events) {
  var room = playerRoom(level, player);
  if (!room || !level.escher) return;
  var cx = Math.floor(player.x), cy = Math.floor(player.y);
  var cellKey = player.room + ':' + cx + ',' + cy;
  if (cellAt(room, cx, cy) === 'E' && player.lastCellKey !== cellKey) {
    var stepsPerLoop = level.escher.steps || 12;
    player.escherSteps++;
    player.height = (player.escherSteps % stepsPerLoop) * (level.escher.rise || 0.25);
    if (player.escherSteps % stepsPerLoop === 0) {
      player.escherLoops++;
      player.height = 0;
      player.message = 'You climbed ' + stepsPerLoop + ' steps and arrived at your starting height. Escher nods.';
      events.push({ type: 'escher-loop', loops: player.escherLoops });
    } else {
      player.message = 'Escher step ' + (player.escherSteps % stepsPerLoop) + '/' + stepsPerLoop +
        ' — height ' + roundTo(player.height, 2) + 'm and rising (allegedly).';
      events.push({ type: 'escher-step', steps: player.escherSteps });
    }
  }
  player.lastCellKey = cellKey;
}
function checkGoal(level, player, events) {
  if (player.finished || !level.goal) return;
  if (player.room !== level.goal.room) return;
  if (dist(player.x, player.y, level.goal.x, level.goal.y) < 0.85) {
    player.finished = true;
    player.finishTime = player.time;
    player.message = 'Exit doorway reached in ' + formatTime(player.time) +
      ' (par ' + formatTime(level.par) + ').';
    events.push({ type: 'goal', time: player.time });
  }
}
function stepPlayer(level, player, input, dt) {
  input = input || {};
  dt = clamp(dt || 0.016, 0, 0.1);
  var events = [];
  if (player.finished) return events;
  player.time += dt;
  player.portalCooldown = Math.max(0, player.portalCooldown - dt);
  player.switchCooldown = Math.max(0, player.switchCooldown - dt);
  player.angle = normAngleRad(player.angle + (input.turn || 0) * 2.4 * dt);
  var room = playerRoom(level, player);
  var speed = (input.run ? 4.6 : 2.9) / clamp(player.scale, 0.5, 2);
  var forward = vFromAngle(player.angle, (input.forward || 0) * speed);
  var strafe = vFromAngle(player.angle + Math.PI / 2, (input.strafe || 0) * speed);
  var desired = vAdd(forward, strafe);
  var accel = 10;
  player.vx += (desired.x - player.vx) * clamp(accel * dt, 0, 1);
  player.vy += (desired.y - player.vy) * clamp(accel * dt, 0, 1);
  if (room) {
    var gravName = roomGravityOf(level, player, player.room);
    var fakeRoom = { w: room.w, h: room.h, gravity: gravName };
    var withGrav = applyGravity(vec(player.vx, player.vy), fakeRoom,
      vec(player.x, player.y), dt, 0.8);
    player.vx = withGrav.x;
    player.vy = withGrav.y;
  }
  if (room && cellAtPoint(room, player.x, player.y) === '#') {
    /* Recovery: never leave the traveller embedded in a wall cell. */
    var centre = roomCenter(room);
    var escape = vNorm(vSub(centre, vec(player.x, player.y)));
    player.x += escape.x * 0.12;
    player.y += escape.y * 0.12;
  }
  tryMove(level, player, player.vx * dt, player.vy * dt);
  collectKeysNear(level, player, events);
  if (input.interact) pressSwitchesNear(level, player, events, true);
  else pressSwitchesNear(level, player, events, false);
  checkEscher(level, player, events);
  checkPortal(level, player, events);
  checkGoal(level, player, events);
  var last = player.trail[player.trail.length - 1];
  if (!last || last.room !== player.room || dist(last.x, last.y, player.x, player.y) > 0.6) {
    player.trail.push({ room: player.room, x: player.x, y: player.y });
    if (player.trail.length > 400) player.trail.shift();
  }
  return events;
}
function objectiveProgress(level, player) {
  return (level.objectives || []).map(function (o) {
    var current = 0;
    if (o.kind === 'collect-keys') current = player.keys.length;
    else if (o.kind === 'reach-goal') current = player.finished ? 1 : 0;
    else if (o.kind === 'traverse-portals') current = player.portalsTraversed;
    else if (o.kind === 'climb-escher') current = player.escherSteps;
    else if (o.kind === 'flip-gravity') current = player.gravityFlips;
    else if (o.kind === 'visit-rooms') current = player.roomsVisited.length;
    else if (o.kind === 'loop-corridor') current = player.loopsCompleted;
    else if (o.kind === 'find-switch') current = player.switchesPressed.length;
    else if (o.kind === 'par-time') current = (player.finished && player.time <= level.par) ? 1 : 0;
    else if (o.kind === 'no-map') current = player.mapTruth ? 0 : (player.finished ? 1 : 0);
    else if (o.kind === 'truth-lens') current = player.mapTruth ? 1 : 0;
    else if (o.kind === 'shrink-grow') current = player.scale !== 1 ? 1 : 0;
    return {
      kind: o.kind, text: o.text, target: o.target,
      current: Math.min(current, o.target), done: current >= o.target
    };
  });
}
function scoreRun(level, player) {
  var objectives = objectiveProgress(level, player);
  var doneCount = objectives.filter(function (o) { return o.done; }).length;
  var base = player.finished ? 1000 : 0;
  var keyBonus = player.keys.length * 150;
  var roomBonus = player.roomsVisited.length * 60;
  var portalBonus = player.portalsTraversed * 25;
  var escherBonus = player.escherLoops * 200 + player.escherSteps * 5;
  var objectiveBonus = doneCount * 250;
  var timeBonus = 0;
  if (player.finished) {
    timeBonus = Math.max(0, Math.round((level.par - player.time) * 4));
  }
  var total = base + keyBonus + roomBonus + portalBonus + escherBonus +
    objectiveBonus + timeBonus;
  var stars = 0;
  if (player.finished) stars = 1;
  if (player.finished && player.time <= level.par) stars = 2;
  if (player.finished && player.time <= level.par * 0.75 &&
      doneCount >= objectives.length - 1) stars = 3;
  return {
    total: total, stars: stars, base: base, keyBonus: keyBonus,
    roomBonus: roomBonus, portalBonus: portalBonus, escherBonus: escherBonus,
    objectiveBonus: objectiveBonus, timeBonus: timeBonus,
    objectivesDone: doneCount, objectivesTotal: objectives.length,
    rank: rankForScore(total, level)
  };
}
function rankForScore(total, level) {
  var parScore = 1600 + (level ? level.difficulty * 120 : 0);
  if (total >= parScore * 1.5) return 'Grandmaster of Impossible Doors';
  if (total >= parScore) return 'Escherian';
  if (total >= parScore * 0.65) return 'Portal Walker';
  if (total >= parScore * 0.35) return 'Corridor Looper';
  if (total > 0) return 'Doorway Tourist';
  return 'Still Outside';
}
function escherHeightAt(level, steps) {
  if (!level.escher) return 0;
  return (steps % (level.escher.steps || 12)) * (level.escher.rise || 0.25);
}
function hintFor(level, player, index) {
  var hints = level.hints || [];
  if (!hints.length) return 'Trust doorways, not maps.';
  if (index !== undefined) return hints[((index % hints.length) + hints.length) % hints.length];
  if (!player.keys.length && level.keys && level.keys.length) return hints[0];
  if (!player.mapTruth && hints[1]) return hints[1];
  return hints[Math.floor(player.time / 45) % hints.length];
}

/* ---------------- room graph, solver, validation ---------------- */
function buildGraph(level) {
  var nodes = {};
  (level.rooms || []).forEach(function (r) { nodes[r.id] = []; });
  (level.portals || []).forEach(function (p) {
    if (nodes[p.aRoom]) {
      nodes[p.aRoom].push({ to: p.bRoom, portal: p.id, fromSide: 'a', lockedBy: p.lockedBy || null });
    }
    if (p.twoWay !== false && nodes[p.bRoom]) {
      nodes[p.bRoom].push({ to: p.aRoom, portal: p.id, fromSide: 'b', lockedBy: p.lockedBy || null });
    }
  });
  return nodes;
}
function solveLevel(level) {
  /* BFS over (room, ownedKeys). Keys are collected by entering their room;
     locked portals need their key first. Returns a human route or null. */
  var startRoom = level.spawn.room;
  var goalRoom = level.goal.room;
  var keysByRoom = {};
  (level.keys || []).forEach(function (k) {
    keysByRoom[k.room] = keysByRoom[k.room] || [];
    keysByRoom[k.room].push(k.id);
  });
  function stateKey(room, keys) { return room + '|' + keys.slice().sort().join(','); }
  var startKeys = (keysByRoom[startRoom] || []).slice();
  var queue = [{ room: startRoom, keys: startKeys, route: [{ room: startRoom, via: 'spawn' }] }];
  var seen = {};
  seen[stateKey(startRoom, startKeys)] = true;
  var graph = buildGraph(level);
  while (queue.length) {
    var cur = queue.shift();
    if (cur.room === goalRoom) {
      return {
        solvable: true, route: cur.route, keys: cur.keys,
        portalsUsed: cur.route.filter(function (s) { return s.via !== 'spawn'; }).length
      };
    }
    var edges = graph[cur.room] || [];
    for (var i = 0; i < edges.length; i++) {
      var e = edges[i];
      if (e.lockedBy && cur.keys.indexOf(e.lockedBy) === -1) continue;
      var nextKeys = cur.keys.slice();
      (keysByRoom[e.to] || []).forEach(function (kid) {
        if (nextKeys.indexOf(kid) === -1) nextKeys.push(kid);
      });
      var sk = stateKey(e.to, nextKeys);
      if (seen[sk]) continue;
      seen[sk] = true;
      queue.push({
        room: e.to, keys: nextKeys,
        route: cur.route.concat([{ room: e.to, via: e.portal }])
      });
    }
  }
  return { solvable: false, route: [], keys: [], portalsUsed: 0 };
}
function reachableRooms(level, ownedKeys) {
  var graph = buildGraph(level);
  var seen = {}, queue = [level.spawn.room];
  seen[level.spawn.room] = true;
  while (queue.length) {
    var room = queue.shift();
    (graph[room] || []).forEach(function (e) {
      if (e.lockedBy && (!ownedKeys || ownedKeys.indexOf(e.lockedBy) === -1)) return;
      if (!seen[e.to]) { seen[e.to] = true; queue.push(e.to); }
    });
  }
  return Object.keys(seen);
}
function floodRoom(room, startX, startY) {
  var seen = {}, queue = [[Math.floor(startX), Math.floor(startY)]];
  seen[queue[0][0] + ',' + queue[0][1]] = true;
  while (queue.length) {
    var cur = queue.shift();
    var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (var i = 0; i < dirs.length; i++) {
      var nx = cur[0] + dirs[i][0], ny = cur[1] + dirs[i][1];
      var k = nx + ',' + ny;
      if (seen[k]) continue;
      if (cellAt(room, nx, ny) === '#') continue;
      seen[k] = true;
      queue.push([nx, ny]);
    }
  }
  return seen;
}
function findPathInRoom(room, ax, ay, bx, by) {
  var start = [Math.floor(ax), Math.floor(ay)];
  var goalKey = Math.floor(bx) + ',' + Math.floor(by);
  var prev = {}, seen = {}, queue = [start];
  seen[start[0] + ',' + start[1]] = true;
  while (queue.length) {
    var cur = queue.shift();
    var curKey = cur[0] + ',' + cur[1];
    if (curKey === goalKey) {
      var path = [], k = curKey;
      while (k) {
        var parts = k.split(',');
        path.unshift({ x: +parts[0] + 0.5, y: +parts[1] + 0.5 });
        k = prev[k];
      }
      return path;
    }
    var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (var i = 0; i < dirs.length; i++) {
      var nx = cur[0] + dirs[i][0], ny = cur[1] + dirs[i][1];
      var nk = nx + ',' + ny;
      if (seen[nk] || cellAt(room, nx, ny) === '#') continue;
      seen[nk] = true;
      prev[nk] = curKey;
      queue.push([nx, ny]);
    }
  }
  return null;
}
function validateLevel(level, opts) {
  opts = opts || {};
  var errors = [], warnings = [];
  function err(msg) { errors.push(msg); }
  function warn(msg) { warnings.push(msg); }
  if (!level || typeof level !== 'object') {
    return { ok: false, errors: ['level is not an object'], warnings: [] };
  }
  if (!level.id) err('missing id');
  if (!level.name) err('missing name');
  if (!level.rooms || !level.rooms.length) err('no rooms');
  if (!level.spawn) err('missing spawn');
  if (!level.goal) err('missing goal');
  var roomIds = {};
  (level.rooms || []).forEach(function (room) {
    if (roomIds[room.id]) err('duplicate room id ' + room.id);
    roomIds[room.id] = true;
    if (!room.walls || room.walls.length !== room.h) {
      err(room.id + ': walls height ' + (room.walls || []).length + ' != h ' + room.h);
    }
    (room.walls || []).forEach(function (row, y) {
      if (row.length !== room.w) err(room.id + ' row ' + y + ' width ' + row.length + ' != ' + room.w);
      for (var x = 0; x < row.length; x++) {
        var ch = row.charAt(x);
        if ('#.PKSGE!~'.indexOf(ch) === -1) err(room.id + ' unknown cell "' + ch + '" at ' + x + ',' + y);
        var border = x === 0 || y === 0 || x === room.w - 1 || y === room.h - 1;
        if (border && ch !== '#') err(room.id + ' border not wall at ' + x + ',' + y);
      }
    });
    if (gravityDirNames().indexOf(room.gravity) === -1) {
      err(room.id + ' unknown gravity ' + room.gravity);
    }
    if (!(room.scale > 0)) err(room.id + ' scale must be positive');
    if (opts.checkCatalog && room.material && !materialById(room.material)) {
      err(room.id + ' unknown material ' + room.material);
    }
    (room.props || []).forEach(function (p) {
      if (p.x < 0 || p.y < 0 || p.x > room.w || p.y > room.h) {
        warn(room.id + ' prop ' + p.kind + ' outside room');
      }
    });
  });
  if (level.spawn && !roomIds[level.spawn.room]) err('spawn room missing');
  if (level.goal && !roomIds[level.goal.room]) err('goal room missing');
  var portalIds = {};
  (level.portals || []).forEach(function (p) {
    if (portalIds[p.id]) err('duplicate portal id ' + p.id);
    portalIds[p.id] = true;
    ['a', 'b'].forEach(function (side) {
      var e = portalEndpoint(p, side);
      var room = roomById(level, e.room);
      if (!room) { err(p.id + ' side ' + side + ' room missing'); return; }
      if (cellAt(room, e.cx, e.cy) !== 'P') {
        err(p.id + ' side ' + side + ' cell is not P at ' + e.cx + ',' + e.cy);
      }
    });
    if (!(p.scale > 0)) err(p.id + ' scale must be positive');
    if (p.lockedBy && !keyById(level, p.lockedBy)) {
      err(p.id + ' lockedBy unknown key ' + p.lockedBy);
    }
    if (opts.checkCatalog && p.type && !portalTypeById(p.type)) {
      err(p.id + ' unknown portal type ' + p.type);
    }
  });
  (level.keys || []).forEach(function (k) {
    var room = roomById(level, k.room);
    if (!room) { err(k.id + ' room missing'); return; }
    if (cellAtPoint(room, k.x, k.y) === '#') err(k.id + ' inside a wall');
    if (k.opens && !portalById(level, k.opens)) err(k.id + ' opens unknown portal ' + k.opens);
  });
  (level.switches || []).forEach(function (s) {
    var room = roomById(level, s.room);
    if (!room) { err(s.id + ' room missing'); return; }
    if (cellAtPoint(room, s.x, s.y) === '#') err(s.id + ' inside a wall');
  });
  if (level.minimap && LIE_MODES.indexOf(level.minimap.mode) === -1) {
    err('unknown minimap lie mode ' + level.minimap.mode);
  }
  if (level.escher && !roomIds[level.escher.room]) err('escher room missing');
  if (!errors.length && level.spawn && level.goal) {
    var solution = solveLevel(level);
    if (!solution.solvable) err('level is not solvable (goal room unreachable with keys)');
    /* Every room should be internally walkable from at least one entry. */
    (level.rooms || []).forEach(function (room) {
      var entries = [];
      if (level.spawn.room === room.id) entries.push([level.spawn.x, level.spawn.y]);
      portalsInRoom(level, room.id).forEach(function (p) {
        var side = portalSide(p, room.id);
        var e = portalEndpoint(p, side);
        entries.push([e.x, e.y]);
      });
      if (!entries.length) { warn(room.id + ' has no entry'); return; }
      var reachable = {};
      entries.forEach(function (en) {
        var flood = floodRoom(room, en[0], en[1]);
        Object.keys(flood).forEach(function (k) { reachable[k] = true; });
      });
      keysInRoom(level, room.id).forEach(function (k) {
        if (!reachable[Math.floor(k.x) + ',' + Math.floor(k.y)]) {
          err(k.id + ' unreachable inside ' + room.id);
        }
      });
      if (level.goal.room === room.id &&
          !reachable[Math.floor(level.goal.x) + ',' + Math.floor(level.goal.y)]) {
        err('goal unreachable inside ' + room.id);
      }
    });
  }
  return { ok: errors.length === 0, errors: errors, warnings: warnings };
}
function levelStats(level) {
  var wallCells = 0, floorCells = 0, portalCells = 0;
  (level.rooms || []).forEach(function (room) {
    room.walls.forEach(function (row) {
      for (var x = 0; x < row.length; x++) {
        var ch = row.charAt(x);
        if (ch === '#') wallCells++;
        else if (ch === 'P') portalCells++;
        else floorCells++;
      }
    });
  });
  var ratios = (level.rooms || []).map(insideOutsideRatio);
  return {
    rooms: (level.rooms || []).length,
    portals: (level.portals || []).length,
    keys: (level.keys || []).length,
    switches: (level.switches || []).length,
    wallCells: wallCells,
    floorCells: floorCells,
    portalCells: portalCells,
    totalInside: (level.rooms || []).reduce(function (s, r) { return s + r.insideArea; }, 0),
    totalOutside: (level.rooms || []).reduce(function (s, r) { return s + r.outsideArea; }, 0),
    maxRatio: ratios.length ? Math.max.apply(null, ratios) : 1,
    twistTotal: portalTwistTotal(level),
    paradox: paradoxScore(level)
  };
}
function paradoxScore(level) {
  var statsRooms = (level.rooms || []).length;
  var ratioScore = (level.rooms || []).reduce(function (s, r) {
    return s + Math.abs(Math.log(insideOutsideRatio(r) || 1));
  }, 0);
  var twistScore = portalTwistTotal(level) / 180;
  var loopScore = portalLoopParadox(level).paradox;
  var gravityVariety = {};
  (level.rooms || []).forEach(function (r) { gravityVariety[r.gravity] = true; });
  var gravityScore = Object.keys(gravityVariety).length * 0.35;
  var lieScore = level.minimap && level.minimap.mode !== 'none' ? 0.8 : 0;
  return roundTo(ratioScore + twistScore + loopScore + gravityScore + lieScore +
    statsRooms * 0.12, 3);
}
function difficultyScore(level) {
  var solution = solveLevel(level);
  return roundTo(
    (level.difficulty || 1) * 10 +
    (level.rooms || []).length * 4 +
    (level.keys || []).length * 7 +
    portalTwistTotal(level) / 45 +
    (solution.solvable ? solution.portalsUsed * 3 : 40), 2);
}

/* ---------------- lying minimap ---------------- */
var LIE_MODES = ['rotate90', 'rotate180', 'rotate270', 'mirrorX', 'mirrorY',
  'transpose', 'scaleHalf', 'scaleDouble', 'shift', 'swapRooms', 'invert', 'none'];
function lieModes() { return LIE_MODES.slice(); }
function lieTransform(point, level, roomId, truth) {
  var x = point.x, y = point.y;
  if (truth || !level.minimap) return { x: x, y: y, room: roomId, lied: false };
  var mode = level.minimap.mode;
  var room = roomById(level, roomId);
  var w = room ? room.w : 12, h = room ? room.h : 10;
  var out = { x: x, y: y, room: roomId, lied: mode !== 'none' };
  switch (mode) {
    case 'rotate90': out.x = h - y; out.y = x; break;
    case 'rotate180': out.x = w - x; out.y = h - y; break;
    case 'rotate270': out.x = y; out.y = w - x; break;
    case 'mirrorX': out.x = w - x; break;
    case 'mirrorY': out.y = h - y; break;
    case 'transpose': out.x = y; out.y = x; break;
    case 'scaleHalf': out.x = x * 0.5 + w * 0.25; out.y = y * 0.5 + h * 0.25; break;
    case 'scaleDouble': out.x = (x - w / 2) * 2 + w / 2; out.y = (y - h / 2) * 2 + h / 2; break;
    case 'shift': out.x = x + 3; out.y = y - 2; break;
    case 'swapRooms':
      if (roomId === level.minimap.swapA) out.room = level.minimap.swapB;
      else if (roomId === level.minimap.swapB) out.room = level.minimap.swapA;
      break;
    case 'invert': out.x = w - x; out.y = h - y; out.room = roomId; break;
    default: out.lied = false;
  }
  return out;
}
function lieDescription(level) {
  if (!level.minimap) return 'The minimap tells the truth.';
  var descriptions = {
    rotate90: 'The minimap is rotated 90° — north on the map is east in the corridor.',
    rotate180: 'The minimap is upside down.',
    rotate270: 'The minimap is rotated 270°.',
    mirrorX: 'The minimap is mirrored left-to-right.',
    mirrorY: 'The minimap is mirrored top-to-bottom.',
    transpose: 'The minimap swaps x and y, as if folded along a diagonal.',
    scaleHalf: 'The minimap shrinks every room to half size around its centre.',
    scaleDouble: 'The minimap doubles every room, spilling past its own border.',
    shift: 'The minimap is shifted three paces east and two north.',
    swapRooms: 'The minimap swaps two rooms\' identities.',
    invert: 'The minimap inverts both axes.',
    none: 'The minimap, suspiciously, tells the truth.'
  };
  return descriptions[level.minimap.mode] || 'The minimap lies in an undocumented way.';
}
function roomLayoutOffsets(level) {
  /* Lay rooms out in a row for the minimap; the lie transform then distorts
     points inside each room, which is exactly how it misleads. */
  var offsets = {}, cursor = 0;
  (level.rooms || []).forEach(function (room) {
    offsets[room.id] = { x: cursor, y: 0, w: room.w, h: room.h };
    cursor += room.w + 2;
  });
  return { offsets: offsets, totalW: cursor, totalH: Math.max.apply(null,
    (level.rooms || []).map(function (r) { return r.h; }).concat([1])) };
}

/* ---------------- level browsing ---------------- */
function filterLevels(opts) {
  opts = opts || {};
  var list = levels().slice();
  if (opts.chapter) list = list.filter(function (l) { return l.chapter === opts.chapter; });
  if (opts.difficulty) list = list.filter(function (l) { return l.difficulty === opts.difficulty; });
  if (opts.minDifficulty) list = list.filter(function (l) { return l.difficulty >= opts.minDifficulty; });
  if (opts.maxDifficulty) list = list.filter(function (l) { return l.difficulty <= opts.maxDifficulty; });
  if (opts.theme) list = list.filter(function (l) { return l.theme === opts.theme; });
  if (opts.query) {
    var q = String(opts.query).toLowerCase();
    list = list.filter(function (l) {
      return (l.name + ' ' + l.zh + ' ' + l.themeName + ' ' + l.architectName + ' ' + l.id)
        .toLowerCase().indexOf(q) !== -1;
    });
  }
  if (opts.sort === 'difficulty') list.sort(function (a, b) { return a.difficulty - b.difficulty || a.num - b.num; });
  else if (opts.sort === 'paradox') list.sort(function (a, b) { return paradoxScore(b) - paradoxScore(a); });
  else if (opts.sort === 'name') list.sort(function (a, b) { return a.name < b.name ? -1 : 1; });
  else list.sort(function (a, b) { return a.num - b.num; });
  if (opts.limit) list = list.slice(0, opts.limit);
  return list;
}
function chapterLevels(chapter) { return filterLevels({ chapter: chapter }); }
function randomLevel(seed) {
  var list = levels();
  if (!list.length) return null;
  var rng = rngFor(seed === undefined ? Date.now() : seed);
  return list[Math.floor(rng() * list.length) % list.length];
}
function dailyLevel(date) {
  var d = date || new Date();
  var key = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  var list = levels();
  if (!list.length) return null;
  return list[hashStr('noneuclid-daily-' + key) % list.length];
}
function nextLevel(level) {
  var list = levels();
  var idx = list.indexOf(level);
  if (idx === -1 && level) idx = list.findIndex(function (l) { return l.id === level.id; });
  return idx >= 0 && idx + 1 < list.length ? list[idx + 1] : null;
}
function prevLevel(level) {
  var list = levels();
  var idx = list.indexOf(level);
  if (idx === -1 && level) idx = list.findIndex(function (l) { return l.id === level.id; });
  return idx > 0 ? list[idx - 1] : null;
}
function completionStats(progress) {
  progress = progress || {};
  var list = levels();
  var completed = 0, stars = 0, bestScore = 0;
  list.forEach(function (l) {
    var p = progress[l.id];
    if (p && p.completed) completed++;
    if (p && p.stars) stars += p.stars;
    if (p && p.score && p.score > bestScore) bestScore = p.score;
  });
  return {
    total: list.length, completed: completed, stars: stars,
    maxStars: list.length * 3, bestScore: bestScore,
    percent: list.length ? roundTo(completed / list.length * 100, 1) : 0
  };
}
function mergeProgress(progress, levelId, result) {
  var next = {};
  Object.keys(progress || {}).forEach(function (k) { next[k] = progress[k]; });
  var prev = next[levelId] || {};
  next[levelId] = {
    completed: !!(prev.completed || result.completed),
    stars: Math.max(prev.stars || 0, result.stars || 0),
    score: Math.max(prev.score || 0, result.score || 0),
    bestTime: prev.bestTime && result.time
      ? Math.min(prev.bestTime, result.time)
      : (result.time || prev.bestTime || null),
    attempts: (prev.attempts || 0) + 1
  };
  return next;
}

/* ---------------- editor-lite operations ---------------- */
function blankRoom(id, w, h) {
  w = clamp(w || 12, 6, 24);
  h = clamp(h || 10, 6, 20);
  var walls = [];
  for (var y = 0; y < h; y++) {
    var row = '';
    for (var x = 0; x < w; x++) {
      row += (x === 0 || y === 0 || x === w - 1 || y === h - 1) ? '#' : '.';
    }
    walls.push(row);
  }
  return {
    id: id, name: 'Custom Room ' + id, zh: '自訂房間', archetype: 'room-000',
    w: w, h: h, scale: 1, gravity: 'down', material: 'mat-000',
    light: 0.8, ceil: 3.2, outsideArea: w * h, insideArea: w * h,
    walls: walls, props: []
  };
}
function blankLevel(name) {
  var roomA = blankRoom('r0', 12, 10);
  var roomB = blankRoom('r1', 12, 10);
  var level = {
    id: 'custom-' + hashStr(name || 'untitled').toString(36),
    num: 0, name: name || 'My Impossible Place', zh: '我的不可能之地',
    theme: 'theme-00', themeName: 'Custom', chapter: 1, chapterName: 'Editor',
    architect: 'arch-000', architectName: 'You', difficulty: 3,
    seed: hashStr(name || 'untitled'), par: 180,
    puzzle: 'puz-000', puzzleName: 'Custom',
    spawn: { room: 'r0', x: 2.5, y: 5.5, angle: 0 },
    goal: { room: 'r1', x: 9.5, y: 5.5, label: 'Exit doorway' },
    rooms: [roomA, roomB], portals: [], keys: [], switches: [],
    objectives: [{ kind: 'reach-goal', text: 'Reach the exit doorway', target: 1 }],
    hints: ['You built it; you presumably know where the doors are.'],
    lore: 'A custom impossible place from the editor-lite. Fictional 示意.',
    minimap: { mode: 'rotate90', amount: 90, swapA: 'r0', swapB: 'r1' },
    escher: { motif: 'esch-000', name: 'Custom Stair', room: 'r0', x: 6.5, y: 2.5, steps: 12, rise: 0.25 }
  };
  paintCell(level, 'r0', 2, 5, 'S');
  paintCell(level, 'r1', 9, 5, 'G');
  paintCell(level, 'r0', 6, 2, 'E');
  addPortalPair(level, { room: 'r0', x: 10, y: 5, dir: 0 }, { room: 'r1', x: 1, y: 5, dir: 180 }, {});
  return level;
}
function paintCell(level, roomId, cx, cy, ch) {
  var room = roomById(level, roomId);
  if (!room || cx < 0 || cy < 0 || cx >= room.w || cy >= room.h) return false;
  var border = cx === 0 || cy === 0 || cx === room.w - 1 || cy === room.h - 1;
  if (border && ch !== '#') return false;
  var row = room.walls[cy];
  room.walls[cy] = row.substring(0, cx) + ch + row.substring(cx + 1);
  if (ch === 'S') level.spawn = { room: roomId, x: cx + 0.5, y: cy + 0.5, angle: 0 };
  if (ch === 'G') level.goal = { room: roomId, x: cx + 0.5, y: cy + 0.5, label: 'Exit doorway' };
  if (ch === 'E') {
    level.escher.room = roomId;
    level.escher.x = cx + 0.5;
    level.escher.y = cy + 0.5;
  }
  return true;
}
function addRoom(level, w, h) {
  var id = 'r' + level.rooms.length;
  var room = blankRoom(id, w, h);
  level.rooms.push(room);
  return room;
}
function removeRoom(level, roomId) {
  if (level.rooms.length <= 1) return false;
  if (level.spawn.room === roomId || level.goal.room === roomId) return false;
  level.rooms = level.rooms.filter(function (r) { return r.id !== roomId; });
  level.portals = level.portals.filter(function (p) {
    return p.aRoom !== roomId && p.bRoom !== roomId;
  });
  level.keys = level.keys.filter(function (k) { return k.room !== roomId; });
  return true;
}
function addPortalPair(level, a, b, opts) {
  opts = opts || {};
  var id = opts.id || ('p' + level.portals.length);
  var portal = {
    id: id, type: opts.type || 'portal-000',
    aRoom: a.room, ax: a.x, ay: a.y, aDir: a.dir || 0,
    bRoom: b.room, bx: b.x, by: b.y, bDir: (b.dir === undefined ? 180 : b.dir),
    twist: opts.twist || 0, scale: opts.scale || 1,
    lockedBy: opts.lockedBy || null, twoWay: opts.twoWay !== false,
    glow: opts.glow || 'hsl(280,85%,65%)'
  };
  /* Portal cells must be interior so the border stays sealed. */
  [a, b].forEach(function (end) {
    var room = roomById(level, end.room);
    if (room) {
      end.x = clamp(end.x, 1, room.w - 2);
      end.y = clamp(end.y, 1, room.h - 2);
    }
  });
  portal.ax = a.x; portal.ay = a.y; portal.bx = b.x; portal.by = b.y;
  level.portals.push(portal);
  paintCell(level, a.room, a.x, a.y, 'P');
  paintCell(level, b.room, b.x, b.y, 'P');
  return portal;
}
function removePortal(level, portalId) {
  var portal = portalById(level, portalId);
  if (!portal) return false;
  paintCell(level, portal.aRoom, portal.ax, portal.ay, '.');
  paintCell(level, portal.bRoom, portal.bx, portal.by, '.');
  level.portals = level.portals.filter(function (p) { return p.id !== portalId; });
  return true;
}
function addKey(level, roomId, x, y, opens) {
  var id = 'k' + level.keys.length;
  var type = keyTypeById('key-' + String(level.keys.length % 72).padStart(3, '0'));
  var key = {
    id: id, type: type ? type.id : 'key-000',
    name: type ? type.name : 'brass key',
    color: type ? type.color : 'brass', hue: type ? type.hue : 42,
    room: roomId, x: Math.floor(x) + 0.5, y: Math.floor(y) + 0.5,
    opens: opens || null
  };
  level.keys.push(key);
  paintCell(level, roomId, Math.floor(x), Math.floor(y), 'K');
  if (opens) {
    var portal = portalById(level, opens);
    if (portal) portal.lockedBy = id;
  }
  return key;
}
function setRoomGravity(level, roomId, dirName) {
  var room = roomById(level, roomId);
  if (!room || gravityDirNames().indexOf(dirName) === -1) return false;
  room.gravity = dirName;
  return true;
}
function setRoomScale(level, roomId, scale) {
  var room = roomById(level, roomId);
  if (!room || !(scale > 0)) return false;
  room.scale = clamp(scale, 0.1, 10);
  room.insideArea = Math.round(room.w * room.h * room.scale * room.scale);
  room.outsideArea = room.w * room.h;
  return true;
}
function setMinimapLie(level, mode) {
  if (LIE_MODES.indexOf(mode) === -1) return false;
  level.minimap.mode = mode;
  return true;
}
function serializeLevel(level) {
  return JSON.stringify(level, null, 1);
}
function deserializeLevel(text) {
  var level;
  try {
    level = JSON.parse(text);
  } catch (e) {
    return { ok: false, errors: ['JSON parse failed: ' + e.message], level: null };
  }
  var validation = validateLevel(level, {});
  return { ok: validation.ok, errors: validation.errors, warnings: validation.warnings, level: level };
}
function cloneLevel(level) {
  return JSON.parse(JSON.stringify(level));
}
function gridToText(room) {
  return room.walls.join('\n');
}
function textToGrid(text) {
  return String(text || '').split(/\r?\n/).filter(function (r) { return r.length; });
}

/* ---------------- procedural endless paradox ---------------- */
function generateLevel(seed, difficulty) {
  var rng = rngFor(seed || 1);
  difficulty = clamp(difficulty || 5, 1, 10);
  var nrooms = 3 + Math.floor(rng() * 4);
  var theme = pick(rng, catalogList('themes')) || { id: 'theme-00', name: 'Endless Paradox' };
  var arch = pick(rng, catalogList('architects')) || { id: 'arch-000', name: 'The Machine' };
  var level = {
    id: 'endless-' + (seed >>> 0).toString(36),
    num: 0,
    name: 'Endless Paradox #' + (seed % 100000),
    zh: '無盡悖論',
    theme: theme.id, themeName: theme.name,
    chapter: 0, chapterName: 'Endless',
    architect: arch.id, architectName: arch.name,
    difficulty: difficulty, seed: seed, par: 120 + difficulty * 30,
    puzzle: 'puz-000', puzzleName: 'Procedural',
    spawn: null, goal: null, rooms: [], portals: [], keys: [], switches: [],
    objectives: [], hints: [], lore: '',
    minimap: { mode: pick(rng, LIE_MODES), amount: 90, swapA: 'r0', swapB: 'r' + (nrooms - 1) },
    escher: null
  };
  var gravities = gravityDirNames();
  for (var r = 0; r < nrooms; r++) {
    var ra = pick(rng, catalogList('roomArchetypes'));
    var w = randInt(rng, 10, 15), h = randInt(rng, 8, 11);
    var room = blankRoom('r' + r, w, h);
    room.name = (ra ? ra.name : 'Paradox Room') + ' ' + (r + 1);
    room.zh = ra ? ra.zh : '悖論房間';
    room.archetype = ra ? ra.id : 'room-000';
    room.scale = pick(rng, [0.5, 0.75, 1, 1.5, 2, 3]);
    room.gravity = pick(rng, gravities);
    var mat = pick(rng, catalogList('materials'));
    room.material = mat ? mat.id : 'mat-000';
    room.light = randRange(rng, 0.5, 1);
    room.ceil = randRange(rng, 2.6, 5);
    room.insideArea = Math.round(w * h * room.scale * room.scale);
    level.rooms.push(room);
    /* sparse pillars that never seal the room; keep spawn/portal rows clear */
    for (var y = 2; y < h - 2; y++) {
      for (var x = 2; x < w - 2; x++) {
        if (x % 3 === 0 && y % 3 === 0 && rng() < 0.8 && y !== Math.floor(h / 2)) {
          paintCell(level, room.id, x, y, '#');
        }
      }
    }
  }
  var first = level.rooms[0], last = level.rooms[nrooms - 1];
  level.spawn = { room: 'r0', x: 2.5, y: Math.floor(first.h / 2) + 0.5, angle: 0 };
  level.goal = {
    room: last.id, x: last.w - 2.5, y: Math.floor(last.h / 2) + 0.5,
    label: 'Exit doorway'
  };
  paintCell(level, 'r0', 2, Math.floor(first.h / 2), 'S');
  paintCell(level, last.id, last.w - 3, Math.floor(last.h / 2), 'G');
  var lockedIdx = nrooms > 3 ? 1 : 0;
  for (var p = 0; p < nrooms - 1; p++) {
    var raRoom = level.rooms[p], rbRoom = level.rooms[p + 1];
    var pt = pick(rng, catalogList('portalTypes'));
    addPortalPair(level,
      { room: raRoom.id, x: raRoom.w - 2, y: Math.floor(raRoom.h / 2), dir: 0 },
      { room: rbRoom.id, x: 1, y: Math.floor(rbRoom.h / 2), dir: 180 },
      {
        id: 'p' + p, type: pt ? pt.id : 'portal-000',
        twist: pt ? pt.twist : 0, scale: pt ? pt.scale : 1,
        glow: pt ? pt.glow : 'hsl(280,85%,65%)',
        lockedBy: p === lockedIdx ? 'k0' : null
      });
  }
  addPortalPair(level,
    { room: last.id, x: Math.floor(last.w / 2), y: 1, dir: 270 },
    { room: 'r0', x: Math.floor(first.w / 2), y: 1, dir: 270 },
    { id: 'p-loop', twist: pick(rng, [0, 90, 180, 270]), lockedBy: 'k1' });
  var keyRoom = level.rooms[lockedIdx];
  addKey(level, keyRoom.id, 2, 2, 'p' + lockedIdx);
  var keyRoom2 = level.rooms[Math.max(0, nrooms - 2)];
  var k1 = addKey(level, keyRoom2.id, 2, keyRoom2.h - 3, 'p-loop');
  void k1;
  level.switches.push({
    id: 's0', room: 'r0', x: first.w - 2.5, y: 2.5,
    toggles: 'minimap', label: 'Map-truth switch'
  });
  paintCell(level, 'r0', first.w - 3, 2, '!');
  var mid = level.rooms[Math.floor(nrooms / 2)];
  var motif = pick(rng, catalogList('escherMotifs'));
  level.escher = {
    motif: motif ? motif.id : 'esch-000', name: motif ? motif.name : 'Stair',
    room: mid.id, x: Math.floor(mid.w / 2) + 0.5, y: 2.5,
    steps: motif ? motif.steps : 12, rise: motif ? motif.rise : 0.25
  };
  paintCell(level, mid.id, Math.floor(mid.w / 2), 2, 'E');
  level.objectives = [
    { kind: 'collect-keys', text: 'Collect the key that opens the locked portal', target: 1 },
    { kind: 'reach-goal', text: 'Reach the exit doorway', target: 1 },
    { kind: 'traverse-portals', text: 'Traverse at least ' + nrooms + ' portals', target: nrooms }
  ];
  level.hints = [
    'Procedural paradox: the locked portal\'s key is in the room before it.',
    lieDescription(level),
    'Gravity changes per room; watch the horizon roll.'
  ];
  level.lore = arch.name + ' (fictional) folded this ' + theme.name +
    ' from seed ' + seed + '. Bigger inside than outside, as usual. 示意/虛構.';
  return level;
}
function tutorialSteps() {
  return [
    { title: 'Move & look', text: 'WASD / arrows move and turn. Drag or use the touch pad on mobile. Q/E strafe.' },
    { title: 'See through portals', text: 'Portals are real doorways: the raycaster renders the far room through the frame before you cross.' },
    { title: 'Twist & scale', text: 'Crossing can rotate your heading and shrink or grow you. Re-aim after every portal; check your scale in the HUD.' },
    { title: 'Keys', text: 'A locked portal glows its key\'s colour. Keys hide across impossible space, sometimes behind a loop.' },
    { title: 'Gravity', text: 'Each room pulls its own way. The horizon rolls and you drift; switches can re-aim gravity.' },
    { title: 'Lying minimap', text: 'The minimap rotates, mirrors, swaps or rescales rooms. Flip a map-truth switch, or trust landmarks.' },
    { title: 'Escher stairs', text: 'Climb the E stair: height rises, then resets at the top of the loop. Paradox points included.' },
    { title: 'Bigger inside', text: 'Room cards show outside vs inside area. The doorway is not lying; Euclidean geometry is.' }
  ];
}

/* ---------------- export ---------------- */
var api = {
  clamp: clamp, lerp: lerp, invLerp: invLerp, smoothstep: smoothstep,
  deg2rad: deg2rad, rad2deg: rad2deg,
  normAngleDeg: normAngleDeg, normAngleRad: normAngleRad,
  angleDiffDeg: angleDiffDeg, angleDiffRad: angleDiffRad,
  lerpAngleDeg: lerpAngleDeg, lerpAngleRad: lerpAngleRad,
  dist: dist, dist2: dist2, sign: sign, roundTo: roundTo,
  mulberry32: mulberry32, rngFor: rngFor, hashStr: hashStr,
  pick: pick, randRange: randRange, randInt: randInt, shuffle: shuffle,
  formatTime: formatTime, formatClock: formatClock,
  vec: vec, vAdd: vAdd, vSub: vSub, vScale: vScale, vDot: vDot, vCross: vCross,
  vLen: vLen, vNorm: vNorm, vPerp: vPerp, vRotate: vRotate, vReflect: vReflect,
  vAngle: vAngle, vFromAngle: vFromAngle, vFromDeg: vFromDeg, vLerp: vLerp, vDist: vDist,
  matIdentity: matIdentity, matRotation: matRotation, matScale: matScale,
  matTranslate: matTranslate, matCompose: matCompose, matApply: matApply,
  matApplyDir: matApplyDir, matDeterminant: matDeterminant, matInverse: matInverse,
  pointInRect: pointInRect, pointInPolygon: pointInPolygon,
  segmentIntersect: segmentIntersect, distancePointSegment: distancePointSegment,
  bearingDeg: bearingDeg, compassName: compassName,
  relativeBearingDeg: relativeBearingDeg,
  catalog: catalog, catalogList: catalogList, catalogById: catalogById,
  materialById: materialById, portalTypeById: portalTypeById,
  roomArchetypeById: roomArchetypeById, keyTypeById: keyTypeById,
  themeById: themeById, architectById: architectById,
  searchCatalog: searchCatalog, catalogCounts: catalogCounts,
  materialColors: materialColors,
  levels: levels, levelById: levelById, levelByNum: levelByNum,
  roomById: roomById, portalById: portalById, keyById: keyById,
  cellAt: cellAt, cellAtPoint: cellAtPoint, isSolidCell: isSolidCell,
  isSolidAt: isSolidAt, roomCenter: roomCenter, roomArea: roomArea,
  insideOutsideRatio: insideOutsideRatio,
  portalsInRoom: portalsInRoom, portalSide: portalSide,
  portalEndpoint: portalEndpoint, otherSide: otherSide,
  portalAtCell: portalAtCell, keysInRoom: keysInRoom,
  switchesInRoom: switchesInRoom, nearestOf: nearestOf,
  nearestKey: nearestKey, nearestPortal: nearestPortal,
  portalRotationDeg: portalRotationDeg, portalMatrix: portalMatrix,
  transformPointThroughPortal: transformPointThroughPortal,
  transformDirectionThroughPortal: transformDirectionThroughPortal,
  transformAngleThroughPortal: transformAngleThroughPortal,
  exitPose: exitPose, portalIsLocked: portalIsLocked,
  canTraverse: canTraverse, portalTwistTotal: portalTwistTotal,
  apparentSize: apparentSize, scaleAfterPortals: scaleAfterPortals,
  portalLoopParadox: portalLoopParadox,
  gravityDirNames: gravityDirNames, gravityVector: gravityVector,
  gravityRollDeg: gravityRollDeg, gravityForRoom: gravityForRoom,
  applyGravity: applyGravity, cycleGravity: cycleGravity,
  fallSpeed: fallSpeed, isGravityInverted: isGravityInverted,
  castRayRoom: castRayRoom, castRay: castRay, castFan: castFan,
  wallHeightFor: wallHeightFor, shadeFor: shadeFor,
  lineOfSight: lineOfSight, visibilityRays: visibilityRays,
  spriteProjection: spriteProjection,
  createPlayer: createPlayer, roomGravityOf: roomGravityOf,
  playerRoom: playerRoom, cellBlocked: cellBlocked, tryMove: tryMove,
  stepPlayer: stepPlayer, objectiveProgress: objectiveProgress,
  scoreRun: scoreRun, rankForScore: rankForScore,
  escherHeightAt: escherHeightAt, hintFor: hintFor,
  buildGraph: buildGraph, solveLevel: solveLevel,
  reachableRooms: reachableRooms, floodRoom: floodRoom,
  findPathInRoom: findPathInRoom, validateLevel: validateLevel,
  levelStats: levelStats, paradoxScore: paradoxScore,
  difficultyScore: difficultyScore,
  lieModes: lieModes, lieTransform: lieTransform,
  lieDescription: lieDescription, roomLayoutOffsets: roomLayoutOffsets,
  filterLevels: filterLevels, chapterLevels: chapterLevels,
  randomLevel: randomLevel, dailyLevel: dailyLevel,
  nextLevel: nextLevel, prevLevel: prevLevel,
  completionStats: completionStats, mergeProgress: mergeProgress,
  blankRoom: blankRoom, blankLevel: blankLevel, paintCell: paintCell,
  addRoom: addRoom, removeRoom: removeRoom,
  addPortalPair: addPortalPair, removePortal: removePortal,
  addKey: addKey, setRoomGravity: setRoomGravity,
  setRoomScale: setRoomScale, setMinimapLie: setMinimapLie,
  serializeLevel: serializeLevel, deserializeLevel: deserializeLevel,
  cloneLevel: cloneLevel, gridToText: gridToText, textToGrid: textToGrid,
  generateLevel: generateLevel, tutorialSteps: tutorialSteps,
  GRAVITY_DIRS: GRAVITY_DIRS, LIE_MODES: LIE_MODES
};
WB.logic.noneuclid = api;
WB.noneuclid.logic = api;
})();
