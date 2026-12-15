/* WhiskyBoss Beyond — 4D Explorer logic. Copyright © WhiskyBoss, All Rights Reserved. */
(function () {
'use strict';
var root = typeof window !== 'undefined' ? window : globalThis;
var WB = root.WB || (root.WB = {});
WB.logic = WB.logic || {};
WB.fourdData = WB.fourdData || {};

var TAU = Math.PI * 2;
var PHI = (1 + Math.sqrt(5)) / 2;
var PLANES = ['xy', 'xz', 'xw', 'yz', 'yw', 'zw'];
var PLANE_AXES = { xy: [0, 1], xz: [0, 2], xw: [0, 3], yz: [1, 2], yw: [1, 3], zw: [2, 3] };
var AXIS_NAMES = ['x', 'y', 'z', 'w'];

function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
function lerp(a, b, t) { return a + (b - a) * t; }
function deg2rad(d) { return d * Math.PI / 180; }
function rad2deg(r) { return r * 180 / Math.PI; }
function wrapAngle(a) {
  a = a % TAU;
  if (a > Math.PI) a -= TAU;
  if (a < -Math.PI) a += TAU;
  return a;
}
function gcd(a, b) {
  a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b));
  while (b) { var t = a % b; a = b; b = t; }
  return a;
}
function lcm(a, b) { return a === 0 || b === 0 ? 0 : Math.abs(a * b) / gcd(a, b); }
function factorial(n) {
  var r = 1;
  for (var i = 2; i <= n; i++) r *= i;
  return r;
}
function choose(n, k) {
  if (k < 0 || k > n) return 0;
  k = Math.min(k, n - k);
  var r = 1;
  for (var i = 0; i < k; i++) r = r * (n - i) / (i + 1);
  return Math.round(r);
}
function mulberry32(seed) {
  var a = seed >>> 0;
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hashString(s) {
  var h = 2166136261;
  s = String(s);
  for (var i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function seededShuffle(arr, seed) {
  var out = arr.slice();
  var rnd = mulberry32(seed);
  for (var i = out.length - 1; i > 0; i--) {
    var j = Math.floor(rnd() * (i + 1));
    var t = out[i]; out[i] = out[j]; out[j] = t;
  }
  return out;
}
function roundTo(v, places) {
  var f = Math.pow(10, places || 0);
  return Math.round(v * f) / f;
}
function fmtNum(v, places) {
  if (!isFinite(v)) return String(v);
  return Number(v).toFixed(places == null ? 3 : places);
}

/* ---------- 4D vectors ---------- */
function vec(x, y, z, w) { return [x || 0, y || 0, z || 0, w || 0]; }
function vAdd(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2], a[3] + b[3]]; }
function vSub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2], a[3] - b[3]]; }
function vScale(a, s) { return [a[0] * s, a[1] * s, a[2] * s, a[3] * s]; }
function vNeg(a) { return [-a[0], -a[1], -a[2], -a[3]]; }
function vDot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]; }
function vNorm2(a) { return vDot(a, a); }
function vNorm(a) { return Math.sqrt(vNorm2(a)); }
function vDist(a, b) { return vNorm(vSub(a, b)); }
function vNormalize(a) {
  var n = vNorm(a);
  return n === 0 ? [0, 0, 0, 0] : vScale(a, 1 / n);
}
function vLerp(a, b, t) {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), lerp(a[3], b[3], t)];
}
function vMid(a, b) { return vLerp(a, b, 0.5); }
function vCentroid(points) {
  var c = [0, 0, 0, 0];
  if (!points.length) return c;
  for (var i = 0; i < points.length; i++) c = vAdd(c, points[i]);
  return vScale(c, 1 / points.length);
}
function vAngleBetween(a, b) {
  var d = vNorm(a) * vNorm(b);
  if (d === 0) return 0;
  return Math.acos(clamp(vDot(a, b) / d, -1, 1));
}
function vProjectOnto(a, b) {
  var d = vDot(b, b);
  return d === 0 ? [0, 0, 0, 0] : vScale(b, vDot(a, b) / d);
}
function vReject(a, b) { return vSub(a, vProjectOnto(a, b)); }
function vReflect(a, normal) {
  var n = vNormalize(normal);
  return vSub(a, vScale(n, 2 * vDot(a, n)));
}
function vIsOrthogonal(a, b, eps) { return Math.abs(vDot(a, b)) <= (eps || 1e-9); }
function vEqual(a, b, eps) { return vDist(a, b) <= (eps || 1e-9); }
function vToString(a, places) {
  return '(' + a.map(function (v) { return fmtNum(v, places == null ? 3 : places); }).join(', ') + ')';
}
/* Ternary cross product in 4D: orthogonal to a, b and c (Hodge dual of wedge). */
function vCross3(a, b, c) {
  function det3(m) {
    return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
      - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
      + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  }
  function minor(drop) {
    var rows = [a, b, c].map(function (r) {
      return r.filter(function (_, i) { return i !== drop; });
    });
    return det3(rows);
  }
  return [minor(0), -minor(1), minor(2), -minor(3)];
}
function cross3d(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0]
  ];
}
function signedVolume4(a, b, c, d, e) {
  var u = vSub(b, a), v = vSub(c, a), w = vSub(d, a), x = vSub(e, a);
  var m = [u, v, w, x];
  return det4(m) / 24;
}
function tetraVolume3(a, b, c, d) {
  var u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  var v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  var w = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
  var cr = cross3d(v, w);
  return Math.abs(u[0] * cr[0] + u[1] * cr[1] + u[2] * cr[2]) / 6;
}

/* ---------- 4x4 matrices (row-major) ---------- */
function matIdentity() {
  return [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
}
function matZero() {
  return [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
}
function matClone(m) { return m.map(function (r) { return r.slice(); }); }
function matTranspose(m) {
  var out = matZero();
  for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) out[i][j] = m[j][i];
  return out;
}
function matMultiply(a, b) {
  var out = matZero();
  for (var i = 0; i < 4; i++) {
    for (var k = 0; k < 4; k++) {
      var aik = a[i][k];
      if (aik === 0) continue;
      for (var j = 0; j < 4; j++) out[i][j] += aik * b[k][j];
    }
  }
  return out;
}
function matApply(m, p) {
  return [
    m[0][0] * p[0] + m[0][1] * p[1] + m[0][2] * p[2] + m[0][3] * p[3],
    m[1][0] * p[0] + m[1][1] * p[1] + m[1][2] * p[2] + m[1][3] * p[3],
    m[2][0] * p[0] + m[2][1] * p[1] + m[2][2] * p[2] + m[2][3] * p[3],
    m[3][0] * p[0] + m[3][1] * p[1] + m[3][2] * p[2] + m[3][3] * p[3]
  ];
}
function matAdd(a, b) {
  return a.map(function (r, i) { return r.map(function (v, j) { return v + b[i][j]; }); });
}
function matScale(m, s) {
  return m.map(function (r) { return r.map(function (v) { return v * s; }); });
}
function matTrace(m) { return m[0][0] + m[1][1] + m[2][2] + m[3][3]; }
function det3of(m, r0, c0) {
  var rows = [], i, j;
  for (i = 0; i < 4; i++) {
    if (i === r0) continue;
    var row = [];
    for (j = 0; j < 4; j++) if (j !== c0) row.push(m[i][j]);
    rows.push(row);
  }
  return rows[0][0] * (rows[1][1] * rows[2][2] - rows[1][2] * rows[2][1])
    - rows[0][1] * (rows[1][0] * rows[2][2] - rows[1][2] * rows[2][0])
    + rows[0][2] * (rows[1][0] * rows[2][1] - rows[1][1] * rows[2][0]);
}
function det4(m) {
  var d = 0;
  for (var j = 0; j < 4; j++) {
    d += ((j % 2 === 0) ? 1 : -1) * m[0][j] * det3of(m, 0, j);
  }
  return d;
}
function matInverse(m) {
  var d = det4(m);
  if (Math.abs(d) < 1e-14) return null;
  var cof = matZero();
  for (var i = 0; i < 4; i++) {
    for (var j = 0; j < 4; j++) {
      cof[i][j] = (((i + j) % 2 === 0) ? 1 : -1) * det3of(m, i, j);
    }
  }
  return matScale(matTranspose(cof), 1 / d);
}
function matIsOrthogonal(m, eps) {
  var p = matMultiply(matTranspose(m), m);
  var I = matIdentity();
  for (var i = 0; i < 4; i++) {
    for (var j = 0; j < 4; j++) {
      if (Math.abs(p[i][j] - I[i][j]) > (eps || 1e-9)) return false;
    }
  }
  return true;
}
function matFrobenius(m) {
  var s = 0;
  m.forEach(function (r) { r.forEach(function (v) { s += v * v; }); });
  return Math.sqrt(s);
}
function matScale4(sx, sy, sz, sw) {
  return [[sx, 0, 0, 0], [0, sy, 0, 0], [0, 0, sz, 0], [0, 0, 0, sw]];
}
function matReflection(normal) {
  var n = vNormalize(normal);
  var m = matIdentity();
  for (var i = 0; i < 4; i++) {
    for (var j = 0; j < 4; j++) m[i][j] -= 2 * n[i] * n[j];
  }
  return m;
}
function matPermutation(perm) {
  var m = matZero();
  for (var i = 0; i < 4; i++) m[i][perm[i]] = 1;
  return m;
}

/* ---------- Rotations in the six coordinate planes ---------- */
function rotationPlane(plane, angle) {
  var axes = PLANE_AXES[plane];
  if (!axes) throw new Error('unknown plane ' + plane);
  var m = matIdentity();
  var c = Math.cos(angle), s = Math.sin(angle);
  var i = axes[0], j = axes[1];
  m[i][i] = c; m[i][j] = -s;
  m[j][i] = s; m[j][j] = c;
  return m;
}
function rotateInPlane(p, plane, angle) {
  var axes = PLANE_AXES[plane];
  var c = Math.cos(angle), s = Math.sin(angle);
  var out = p.slice();
  var a = p[axes[0]], b = p[axes[1]];
  out[axes[0]] = a * c - b * s;
  out[axes[1]] = a * s + b * c;
  return out;
}
function rotationFromAngles(angles) {
  var m = matIdentity();
  for (var i = 0; i < PLANES.length; i++) {
    var a = angles[PLANES[i]] || 0;
    if (a) m = matMultiply(rotationPlane(PLANES[i], a), m);
  }
  return m;
}
function applyAngles(p, angles) {
  var out = p.slice();
  for (var i = 0; i < PLANES.length; i++) {
    var a = angles[PLANES[i]] || 0;
    if (a) out = rotateInPlane(out, PLANES[i], a);
  }
  return out;
}
function transformPoints(points, angles, scale) {
  var s = scale == null ? 1 : scale;
  return points.map(function (p) { return vScale(applyAngles(p, angles), s); });
}
/* Double rotation: simultaneous rotation in two completely orthogonal planes. */
function orthogonalPlanePair(plane) {
  var pairs = { xy: 'zw', zw: 'xy', xz: 'yw', yw: 'xz', xw: 'yz', yz: 'xw' };
  return pairs[plane] || null;
}
function doubleRotation(p, plane, a, b) {
  var q = rotateInPlane(p, plane, a);
  return rotateInPlane(q, orthogonalPlanePair(plane), b);
}
function isIsoclinic(a, b) { return Math.abs(Math.abs(a) - Math.abs(b)) < 1e-12; }
function rotationPlanesCommute(p1, p2) {
  if (p1 === p2) return true;
  var a = PLANE_AXES[p1], b = PLANE_AXES[p2];
  var shared = a.filter(function (x) { return b.indexOf(x) >= 0; });
  return shared.length === 0;
}
/* Quaternion helpers: unit quaternions give isoclinic rotations of R4. */
function quatNormalize(q) {
  var n = Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3]);
  return n === 0 ? [1, 0, 0, 0] : q.map(function (v) { return v / n; });
}
function quatMultiply(a, b) {
  return [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]
  ];
}
function quatConjugate(q) { return [q[0], -q[1], -q[2], -q[3]]; }
function quatFromAxisAngle(axis3, angle) {
  var n = Math.sqrt(axis3[0] * axis3[0] + axis3[1] * axis3[1] + axis3[2] * axis3[2]) || 1;
  var s = Math.sin(angle / 2) / n;
  return [Math.cos(angle / 2), axis3[0] * s, axis3[1] * s, axis3[2] * s];
}
function quatLeftMatrix(q) {
  q = quatNormalize(q);
  var a = q[0], b = q[1], c = q[2], d = q[3];
  return [
    [a, -b, -c, -d],
    [b, a, -d, c],
    [c, d, a, -b],
    [d, -c, b, a]
  ];
}
function quatRightMatrix(q) {
  q = quatNormalize(q);
  var a = q[0], b = q[1], c = q[2], d = q[3];
  return [
    [a, -b, -c, -d],
    [b, a, d, -c],
    [c, -d, a, b],
    [d, c, -b, a]
  ];
}
function quatRotatePoint(q, p) {
  /* p read as quaternion (w,x,y,z) -> stored here as [x,y,z,w] so reorder. */
  var pq = [p[3], p[0], p[1], p[2]];
  var r = quatMultiply(quatMultiply(q, pq), quatConjugate(quatNormalize(q)));
  return [r[1], r[2], r[3], r[0]];
}

/* ---------- Projection 4D -> 3D -> 2D ---------- */
function perspectiveScale(w, dist) {
  var denom = dist - w;
  if (Math.abs(denom) < 1e-9) denom = denom < 0 ? -1e-9 : 1e-9;
  return dist / denom;
}
function project4to3(p, dist, mode) {
  if (mode === 'ortho') return [p[0], p[1], p[2]];
  if (mode === 'stereo') {
    var d = 1 - p[3];
    if (Math.abs(d) < 1e-9) d = 1e-9;
    return [p[0] / d, p[1] / d, p[2] / d];
  }
  var s = perspectiveScale(p[3], dist || 3);
  return [p[0] * s, p[1] * s, p[2] * s];
}
function project3to2(p, dist, mode) {
  if (mode === 'ortho') return [p[0], p[1]];
  var s = perspectiveScale(p[2], dist || 4);
  return [p[0] * s, p[1] * s];
}
function project4to2(p, opts) {
  opts = opts || {};
  var p3 = project4to3(p, opts.dist4 || 3, opts.mode);
  var xy = project3to2(p3, opts.dist3 || 4.5, opts.mode3);
  return { x: xy[0], y: xy[1], z: p3[2], w: p[3], scale: perspectiveScale(p[3], opts.dist4 || 3) };
}
function projectPoints(points, angles, opts) {
  opts = opts || {};
  var rotated = transformPoints(points, angles, opts.scale || 1);
  return rotated.map(function (p) { return project4to2(p, opts); });
}
function stereographicS3(p) {
  var n = vNormalize(p);
  var d = 1 - n[3];
  if (Math.abs(d) < 1e-9) d = 1e-9;
  return [n[0] / d, n[1] / d, n[2] / d];
}
function inverseStereographic(q) {
  var r2 = q[0] * q[0] + q[1] * q[1] + q[2] * q[2];
  var d = r2 + 1;
  return [2 * q[0] / d, 2 * q[1] / d, 2 * q[2] / d, (r2 - 1) / d];
}
function hopfMap(p) {
  var n = vNormalize(p);
  var x = n[0], y = n[1], z = n[2], w = n[3];
  return [
    2 * (x * z + y * w),
    2 * (y * z - x * w),
    x * x + y * y - z * z - w * w
  ];
}
function hopfFiber(basePoint, steps) {
  /* Circle in S3 above a point of S2: rotate in the two orthogonal planes. */
  var pts = [];
  var n = steps || 48;
  for (var i = 0; i < n; i++) {
    var t = TAU * i / n;
    pts.push(doubleRotation(basePoint, 'xy', t, t));
  }
  return pts;
}
function cliffordTorusPoint(u, v, r) {
  var s = (r || 1) / Math.SQRT2;
  return [s * Math.cos(u), s * Math.sin(u), s * Math.cos(v), s * Math.sin(v)];
}
function hyperspherePoint(theta, phi, psi, r) {
  r = r || 1;
  return [
    r * Math.cos(theta),
    r * Math.sin(theta) * Math.cos(phi),
    r * Math.sin(theta) * Math.sin(phi) * Math.cos(psi),
    r * Math.sin(theta) * Math.sin(phi) * Math.sin(psi)
  ];
}

/* ---------- Polytope generation ---------- */
function signCombos(n) {
  var out = [[]];
  for (var i = 0; i < n; i++) {
    var next = [];
    out.forEach(function (c) { next.push(c.concat([1])); next.push(c.concat([-1])); });
    out = next;
  }
  return out;
}
function permutations(arr) {
  if (arr.length <= 1) return [arr.slice()];
  var out = [];
  for (var i = 0; i < arr.length; i++) {
    var rest = arr.slice(0, i).concat(arr.slice(i + 1));
    permutations(rest).forEach(function (p) { out.push([arr[i]].concat(p)); });
  }
  return out;
}
function evenPermutations(arr) {
  return permutations(arr).filter(function (p) {
    var inv = 0;
    for (var i = 0; i < p.length; i++) {
      for (var j = i + 1; j < p.length; j++) if (p[i] > p[j]) inv++;
    }
    return inv % 2 === 0;
  });
}
function dedupePoints(points, eps) {
  var seen = {}, out = [];
  var q = eps || 1e-6;
  points.forEach(function (p) {
    var key = p.map(function (v) { return Math.round(v / q); }).join(',');
    if (!seen[key]) { seen[key] = 1; out.push(p); }
  });
  return out;
}
function edgesByDistance(points, target, eps) {
  var edges = [];
  var tol = eps || 1e-4;
  for (var i = 0; i < points.length; i++) {
    for (var j = i + 1; j < points.length; j++) {
      if (Math.abs(vDist(points[i], points[j]) - target) <= tol) edges.push([i, j]);
    }
  }
  return edges;
}
function minDistance(points) {
  var best = Infinity;
  for (var i = 0; i < points.length; i++) {
    for (var j = i + 1; j < points.length; j++) {
      var d = vDist(points[i], points[j]);
      if (d > 1e-9 && d < best) best = d;
    }
  }
  return best;
}
function nearestEdges(points) {
  return edgesByDistance(points, minDistance(points), 1e-4);
}
function normalizePoints(points, radius) {
  var r = radius || 1;
  return points.map(function (p) { return vScale(vNormalize(p), r); });
}
function gen5Cell() {
  var s = 1 / Math.sqrt(5);
  var pts = [
    [1, 1, 1, -s], [1, -1, -1, -s], [-1, 1, -1, -s], [-1, -1, 1, -s],
    [0, 0, 0, 4 * s]
  ];
  return normalizePoints(pts, 1);
}
function genTesseract() {
  return signCombos(4).map(function (c) { return c.map(function (v) { return v * 0.5; }); });
}
function gen16Cell() {
  var pts = [];
  for (var i = 0; i < 4; i++) {
    var a = [0, 0, 0, 0], b = [0, 0, 0, 0];
    a[i] = 1; b[i] = -1;
    pts.push(a); pts.push(b);
  }
  return pts;
}
function gen24Cell() {
  var pts = [];
  permutations([1, 1, 0, 0]).forEach(function (perm) {
    signCombos(4).forEach(function (signs) {
      pts.push(perm.map(function (v, i) { return v * signs[i] / Math.SQRT2; }));
    });
  });
  return dedupePoints(pts);
}
function gen600Cell() {
  var pts = gen16Cell();
  signCombos(4).forEach(function (c) { pts.push(c.map(function (v) { return v * 0.5; })); });
  var vals = [PHI / 2, 0.5, 1 / (2 * PHI), 0];
  evenPermutations([0, 1, 2, 3]).forEach(function (perm) {
    signCombos(4).forEach(function (signs) {
      var p = [0, 0, 0, 0];
      for (var i = 0; i < 4; i++) p[perm[i]] = vals[i] * signs[i];
      pts.push(p);
    });
  });
  return dedupePoints(pts);
}
function findTetraCells(points, edges) {
  var adj = adjacency(points.length, edges);
  var adjSet = adj.map(function (list) {
    var set = {};
    list.forEach(function (v) { set[v] = 1; });
    return set;
  });
  var cells = [];
  for (var a = 0; a < points.length; a++) {
    for (var bi = 0; bi < adj[a].length; bi++) {
      var b = adj[a][bi];
      if (b <= a) continue;
      var common = adj[a].filter(function (v) { return v > b && adjSet[b][v]; });
      for (var i = 0; i < common.length; i++) {
        for (var j = i + 1; j < common.length; j++) {
          var c = common[i], d = common[j];
          if (adjSet[c][d]) cells.push([a, b, c, d]);
        }
      }
    }
  }
  return cells;
}
function gen120Cell() {
  /* Vertices of the 120-cell are the normalised centres of the 600
     tetrahedral cells of its dual, the 600-cell. */
  var data = WB.fourdData.geometry && WB.fourdData.geometry['120-cell'];
  if (data && data.vertices && data.vertices.length === 600) {
    return data.vertices.map(function (p) { return p.slice(); });
  }
  var pts600 = gen600Cell();
  var cells = findTetraCells(pts600, nearestEdges(pts600));
  return cells.map(function (cell) {
    return vNormalize(vCentroid(cell.map(function (i) { return pts600[i]; })));
  });
}
function dualVertices(points, expected) {
  var data = WB.fourdData.geometry && WB.fourdData.geometry['120-cell'];
  if (data && data.vertices && data.vertices.length === expected) {
    return data.vertices.map(function (p) { return p.slice(); });
  }
  return gen120Cell();
}
function genDuoprism(p, q) {
  var pts = [];
  for (var i = 0; i < p; i++) {
    for (var j = 0; j < q; j++) {
      var a = TAU * i / p, b = TAU * j / q;
      pts.push([Math.cos(a) / Math.SQRT2, Math.sin(a) / Math.SQRT2,
        Math.cos(b) / Math.SQRT2, Math.sin(b) / Math.SQRT2]);
    }
  }
  return pts;
}
function duoprismEdges(p, q) {
  var edges = [];
  function id(i, j) { return ((i % p + p) % p) * q + ((j % q + q) % q); }
  for (var i = 0; i < p; i++) {
    for (var j = 0; j < q; j++) {
      edges.push([id(i, j), id(i + 1, j)]);
      edges.push([id(i, j), id(i, j + 1)]);
    }
  }
  return edges;
}
function genDuopyramid(p, q) {
  var pts = [];
  var i, a;
  for (i = 0; i < p; i++) {
    a = TAU * i / p;
    pts.push([Math.cos(a), Math.sin(a), 0, 0]);
  }
  for (i = 0; i < q; i++) {
    a = TAU * i / q;
    pts.push([0, 0, Math.cos(a), Math.sin(a)]);
  }
  return pts;
}
function genPrism(basePoints3, halfHeight) {
  var h = halfHeight == null ? 0.5 : halfHeight;
  var pts = [];
  basePoints3.forEach(function (p) { pts.push([p[0], p[1], p[2], -h]); });
  basePoints3.forEach(function (p) { pts.push([p[0], p[1], p[2], h]); });
  return pts;
}
function prismEdges(baseEdges, n) {
  var edges = [];
  baseEdges.forEach(function (e) {
    edges.push([e[0], e[1]]);
    edges.push([e[0] + n, e[1] + n]);
  });
  for (var i = 0; i < n; i++) edges.push([i, i + n]);
  return edges;
}
function cubePoints3() { return signCombos(3).map(function (c) { return c.map(function (v) { return v * 0.5; }); }); }
function octaPoints3() {
  return [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
}
function tetraPoints3() { return [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(function (p) { return p.map(function (v) { return v / Math.sqrt(3); }); }); }
function icosaPoints3() {
  var pts = [];
  [[0, 1, PHI], [0, 1, -PHI], [0, -1, PHI], [0, -1, -PHI],
   [1, PHI, 0], [1, -PHI, 0], [-1, PHI, 0], [-1, -PHI, 0],
   [PHI, 0, 1], [PHI, 0, -1], [-PHI, 0, 1], [-PHI, 0, -1]].forEach(function (p) {
    var n = Math.sqrt(p[0] * p[0] + p[1] * p[1] + p[2] * p[2]);
    pts.push(p.map(function (v) { return v / n; }));
  });
  return pts;
}
function dodecaPoints3() {
  var pts = signCombos(3).map(function (c) { return c.slice(); });
  [[0, 1 / PHI, PHI], [0, 1 / PHI, -PHI], [0, -1 / PHI, PHI], [0, -1 / PHI, -PHI],
   [1 / PHI, PHI, 0], [1 / PHI, -PHI, 0], [-1 / PHI, PHI, 0], [-1 / PHI, -PHI, 0],
   [PHI, 0, 1 / PHI], [PHI, 0, -1 / PHI], [-PHI, 0, 1 / PHI], [-PHI, 0, -1 / PHI]
  ].forEach(function (p) { pts.push(p); });
  return pts.map(function (p) {
    var n = Math.sqrt(p[0] * p[0] + p[1] * p[1] + p[2] * p[2]);
    return p.map(function (v) { return v / n; });
  });
}
function genHypersphereSamples(nTheta, nPhi, nPsi) {
  var pts = [];
  for (var i = 0; i <= nTheta; i++) {
    for (var j = 0; j < nPhi; j++) {
      for (var k = 0; k < nPsi; k++) {
        pts.push(hyperspherePoint(Math.PI * i / nTheta, TAU * j / nPhi, TAU * k / nPsi, 1));
      }
    }
  }
  return dedupePoints(pts, 1e-4);
}
function genCliffordGrid(n, m) {
  var pts = [], edges = [];
  for (var i = 0; i < n; i++) {
    for (var j = 0; j < m; j++) {
      pts.push(cliffordTorusPoint(TAU * i / n, TAU * j / m, 1));
    }
  }
  function id(i, j) { return ((i % n + n) % n) * m + ((j % m + m) % m); }
  for (var a = 0; a < n; a++) {
    for (var b = 0; b < m; b++) {
      edges.push([id(a, b), id(a + 1, b)]);
      edges.push([id(a, b), id(a, b + 1)]);
    }
  }
  return { vertices: pts, edges: edges };
}
function genLatticeD4(radius) {
  var pts = [];
  var R = Math.ceil(radius);
  for (var x = -R; x <= R; x++) for (var y = -R; y <= R; y++)
    for (var z = -R; z <= R; z++) for (var w = -R; w <= R; w++) {
      if ((x + y + z + w) % 2 !== 0) continue;
      var p = [x, y, z, w];
      if (vNorm(p) <= radius + 1e-9) pts.push(p);
    }
  return pts;
}
function genLatticeZ4(radius) {
  var pts = [];
  var R = Math.ceil(radius);
  for (var x = -R; x <= R; x++) for (var y = -R; y <= R; y++)
    for (var z = -R; z <= R; z++) for (var w = -R; w <= R; w++) {
      var p = [x, y, z, w];
      if (vNorm(p) <= radius + 1e-9) pts.push(p);
    }
  return pts;
}
function rectify(points, edges) {
  return edges.map(function (e) { return vMid(points[e[0]], points[e[1]]); });
}
function truncatePoints(points, edges, t) {
  var tt = t == null ? 1 / 3 : t;
  var pts = [];
  edges.forEach(function (e) {
    pts.push(vLerp(points[e[0]], points[e[1]], tt));
    pts.push(vLerp(points[e[1]], points[e[0]], tt));
  });
  return pts;
}
function expandPoints(points, factor) {
  return points.map(function (p) { return vScale(p, factor); });
}
function dualFromCells(points, cells) {
  return cells.map(function (cell) {
    return vNormalize(vCentroid(cell.map(function (i) { return points[i]; })));
  });
}
function degreeSequence(n, edges) {
  var deg = new Array(n).fill(0);
  edges.forEach(function (e) { deg[e[0]]++; deg[e[1]]++; });
  return deg;
}
function adjacency(n, edges) {
  var adj = [];
  for (var i = 0; i < n; i++) adj.push([]);
  edges.forEach(function (e) { adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); });
  return adj;
}
function graphDiameter(n, edges) {
  var adj = adjacency(n, edges);
  var best = 0;
  for (var s = 0; s < n; s++) {
    var dist = new Array(n).fill(-1);
    dist[s] = 0;
    var queue = [s];
    while (queue.length) {
      var u = queue.shift();
      adj[u].forEach(function (v) {
        if (dist[v] < 0) { dist[v] = dist[u] + 1; queue.push(v); }
      });
    }
    best = Math.max(best, Math.max.apply(null, dist));
  }
  return best;
}
function graphComponents(n, edges) {
  var adj = adjacency(n, edges);
  var seen = new Array(n).fill(false);
  var comps = 0;
  for (var s = 0; s < n; s++) {
    if (seen[s]) continue;
    comps++;
    var queue = [s]; seen[s] = true;
    while (queue.length) {
      var u = queue.shift();
      adj[u].forEach(function (v) { if (!seen[v]) { seen[v] = true; queue.push(v); } });
    }
  }
  return comps;
}
function shortestPath(n, edges, start, goal) {
  var adj = adjacency(n, edges);
  var prev = new Array(n).fill(-1);
  var dist = new Array(n).fill(-1);
  dist[start] = 0;
  var queue = [start];
  while (queue.length) {
    var u = queue.shift();
    if (u === goal) break;
    adj[u].forEach(function (v) {
      if (dist[v] < 0) { dist[v] = dist[u] + 1; prev[v] = u; queue.push(v); }
    });
  }
  if (dist[goal] < 0) return null;
  var path = [];
  var cur = goal;
  while (cur !== -1) { path.unshift(cur); cur = prev[cur]; }
  return path;
}

/* ---------- f-vectors, Schlaefli symbols, symmetry ---------- */
var REGULAR = {
  '5-cell': { schlafli: '{3,3,3}', v: 5, e: 10, f: 10, c: 5, symmetry: 120, dual: '5-cell', cell: 'tetrahedron', vertexFigure: 'tetrahedron' },
  '8-cell': { schlafli: '{4,3,3}', v: 16, e: 32, f: 24, c: 8, symmetry: 384, dual: '16-cell', cell: 'cube', vertexFigure: 'tetrahedron' },
  'tesseract': { schlafli: '{4,3,3}', v: 16, e: 32, f: 24, c: 8, symmetry: 384, dual: '16-cell', cell: 'cube', vertexFigure: 'tetrahedron' },
  '16-cell': { schlafli: '{3,3,4}', v: 8, e: 24, f: 32, c: 16, symmetry: 384, dual: 'tesseract', cell: 'tetrahedron', vertexFigure: 'octahedron' },
  '24-cell': { schlafli: '{3,4,3}', v: 24, e: 96, f: 96, c: 24, symmetry: 1152, dual: '24-cell', cell: 'octahedron', vertexFigure: 'cube' },
  '120-cell': { schlafli: '{5,3,3}', v: 600, e: 1200, f: 720, c: 120, symmetry: 14400, dual: '600-cell', cell: 'dodecahedron', vertexFigure: 'tetrahedron' },
  '600-cell': { schlafli: '{3,3,5}', v: 120, e: 720, f: 1200, c: 600, symmetry: 14400, dual: '120-cell', cell: 'tetrahedron', vertexFigure: 'icosahedron' }
};
function eulerCharacteristic(fv) { return fv.v - fv.e + fv.f - fv.c; }
function checkEuler(fv) { return eulerCharacteristic(fv) === 0; }
function duoprismFVector(p, q) {
  return { v: p * q, e: 2 * p * q, f: p * q + p + q, c: p + q };
}
function duopyramidFVector(p, q) {
  return { v: p + q, e: p * q + p + q, f: 2 * p * q, c: p * q };
}
function prismFVector(base) {
  /* base: {v,e,f} of a polyhedron; prism cells = base faces + 2 bases */
  return { v: 2 * base.v, e: 2 * base.e + base.v, f: 2 * base.f + base.e, c: base.f + 2 };
}
function pyramidFVector(base) {
  return { v: base.v + 1, e: base.e + base.v, f: base.f + base.e, c: base.f + 1 };
}
function antiprismFVector(n) {
  /* 3D n-gonal antiprism, used for prism-over-antiprism catalog entries */
  return { v: 2 * n, e: 4 * n, f: 2 * n + 2 };
}
function polygonFVector(n) { return { v: n, e: n, f: 1 }; }
function parseSchlafli(s) {
  var m = String(s).trim().match(/^\{\s*([0-9/]+)\s*,\s*([0-9/]+)\s*(?:,\s*([0-9/]+)\s*)?\}$/);
  if (!m) return null;
  function val(x) {
    if (x.indexOf('/') >= 0) {
      var parts = x.split('/');
      return Number(parts[0]) / Number(parts[1]);
    }
    return Number(x);
  }
  var out = [val(m[1]), val(m[2])];
  if (m[3]) out.push(val(m[3]));
  return out;
}
function schlafliDual(s) {
  var p = parseSchlafli(s);
  if (!p) return null;
  return '{' + p.slice().reverse().join(',') + '}';
}
function isRegularSchlafli(s) {
  var known = ['{3,3,3}', '{4,3,3}', '{3,3,4}', '{3,4,3}', '{5,3,3}', '{3,3,5}'];
  return known.indexOf(String(s).replace(/\s/g, '')) >= 0;
}
function dihedralAngleRegular(name) {
  var table = {
    '5-cell': Math.acos(1 / 4),
    'tesseract': Math.PI / 2,
    '8-cell': Math.PI / 2,
    '16-cell': Math.acos(-1 / 2),
    '24-cell': Math.acos(-1 / 2),
    '120-cell': Math.acos(-Math.sqrt(5) / 3),
    '600-cell': Math.acos(-PHI / 2)
  };
  return table[name] == null ? null : table[name];
}
function hypercubeFVector(n) {
  return {
    v: Math.pow(2, n),
    e: n * Math.pow(2, n - 1),
    f: choose(n, 2) * Math.pow(2, n - 2),
    c: n === 4 ? 8 : null
  };
}
function crossPolytopeFVector(n) {
  return { v: 2 * n, e: 2 * n * (n - 1), f: n === 4 ? 32 : null, c: n === 4 ? 16 : null };
}
function simplexFVector(n) {
  return { v: n + 1, e: choose(n + 1, 2), f: choose(n + 1, 3), c: n === 4 ? 5 : null };
}
function hypersphereVolume(r) { return Math.PI * Math.PI * Math.pow(r, 4) / 2; }
function hypersphereSurface(r) { return 2 * Math.PI * Math.PI * Math.pow(r, 3); }
function tesseractVolume(side) { return Math.pow(side, 4); }
function tesseractSurfaceVolume(side) { return 8 * Math.pow(side, 3); }
function hypercubeDiagonal(side) { return 2 * side; }
function ballVolumeND(n, r) {
  /* pi^(n/2) r^n / Gamma(n/2+1), integer/half via recurrence */
  function gammaHalf(k) {
    /* Gamma(k/2) for integer k>=1 */
    if (k === 1) return Math.sqrt(Math.PI);
    if (k === 2) return 1;
    return (k / 2 - 1) * gammaHalf(k - 2);
  }
  return Math.pow(Math.PI, n / 2) * Math.pow(r, n) / gammaHalf(n + 2);
}
function kissingNumber4D() { return 24; }

/* ---------- Slicing: hyperplane w = const cross-sections ---------- */
function sliceEdges(points, edges, w) {
  var pts = [];
  var seen = {};
  function push(p) {
    var key = p.map(function (v) { return Math.round(v * 1e6); }).join(',');
    if (!seen[key]) { seen[key] = 1; pts.push(p); }
  }
  edges.forEach(function (e) {
    var a = points[e[0]], b = points[e[1]];
    var da = a[3] - w, db = b[3] - w;
    if (Math.abs(da) < 1e-12 && Math.abs(db) < 1e-12) { push(a); push(b); return; }
    if (Math.abs(da) < 1e-12) { push(a); return; }
    if (Math.abs(db) < 1e-12) { push(b); return; }
    if (da * db < 0) {
      var t = da / (da - db);
      push(vLerp(a, b, t));
    }
  });
  return pts;
}
function sliceStats(points, edges, w) {
  var pts = sliceEdges(points, edges, w);
  if (!pts.length) {
    return { w: w, count: 0, centroid: [0, 0, 0, w], radius: 0, bbox: null, points: pts };
  }
  var c = vCentroid(pts);
  var radius = 0;
  var min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  pts.forEach(function (p) {
    radius = Math.max(radius, vDist(p, c));
    for (var i = 0; i < 3; i++) {
      min[i] = Math.min(min[i], p[i]);
      max[i] = Math.max(max[i], p[i]);
    }
  });
  return { w: w, count: pts.length, centroid: c, radius: radius, bbox: { min: min, max: max }, points: pts };
}
function sliceSeries(points, edges, wMin, wMax, steps) {
  var out = [];
  for (var i = 0; i <= steps; i++) {
    var w = lerp(wMin, wMax, i / steps);
    var s = sliceStats(points, edges, w);
    out.push({ w: w, count: s.count, radius: s.radius });
  }
  return out;
}
function hypersphereSliceRadius(R, w) {
  var d = R * R - w * w;
  return d <= 0 ? 0 : Math.sqrt(d);
}
function hypersphereSliceVolume(R, w) {
  var r = hypersphereSliceRadius(R, w);
  return 4 / 3 * Math.PI * r * r * r;
}
function hypercubeSliceVolume(w) {
  /* Volume of 3D section of unit tesseract [-.5,.5]^4 by x+y+z+w = s,
     s in [-2,2], via the Irwin-Hall CDF derivative (B-spline). */
  var s = w + 2; /* shift to sum of 4 U[0,1] */
  if (s <= 0 || s >= 4) return 0;
  var total = 0;
  for (var k = 0; k <= Math.floor(s); k++) {
    total += Math.pow(-1, k) * choose(4, k) * Math.pow(s - k, 3) / 6;
  }
  return total * Math.sqrt(4); /* section volume scaling for diagonal cut */
}
function convexHull2D(points) {
  var pts = points.map(function (p) { return [p[0], p[1]]; })
    .sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
  if (pts.length <= 1) return pts;
  function cross(o, a, b) {
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  }
  var lower = [], upper = [], i;
  for (i = 0; i < pts.length; i++) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], pts[i]) <= 0) lower.pop();
    lower.push(pts[i]);
  }
  for (i = pts.length - 1; i >= 0; i--) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], pts[i]) <= 0) upper.pop();
    upper.push(pts[i]);
  }
  lower.pop(); upper.pop();
  return lower.concat(upper);
}
function polygonArea2D(poly) {
  var a = 0;
  for (var i = 0; i < poly.length; i++) {
    var p = poly[i], q = poly[(i + 1) % poly.length];
    a += p[0] * q[1] - q[0] * p[1];
  }
  return Math.abs(a) / 2;
}
function sectionHullArea(points, edges, w) {
  var pts = sliceEdges(points, edges, w);
  if (pts.length < 3) return 0;
  return polygonArea2D(convexHull2D(pts));
}
function wRange(points) {
  var mn = Infinity, mx = -Infinity;
  points.forEach(function (p) { mn = Math.min(mn, p[3]); mx = Math.max(mx, p[3]); });
  return { min: mn, max: mx };
}
function boundingBox4(points) {
  var min = [Infinity, Infinity, Infinity, Infinity];
  var max = [-Infinity, -Infinity, -Infinity, -Infinity];
  points.forEach(function (p) {
    for (var i = 0; i < 4; i++) {
      min[i] = Math.min(min[i], p[i]);
      max[i] = Math.max(max[i], p[i]);
    }
  });
  return { min: min, max: max, size: vSub(max, min), center: vMid(min, max) };
}
function pointInHypersphere(p, center, r) { return vDist(p, center) <= r; }
function distanceToHyperplane(p, normal, offset) {
  var n = vNormalize(normal);
  return vDot(p, n) - offset;
}
function reflectAcrossHyperplane(p, normal, offset) {
  var n = vNormalize(normal);
  var d = vDot(p, n) - offset;
  return vSub(p, vScale(n, 2 * d));
}

/* ---------- 4D maze ---------- */
var MAZE_DIRS = [
  [1, 0, 0, 0], [-1, 0, 0, 0], [0, 1, 0, 0], [0, -1, 0, 0],
  [0, 0, 1, 0], [0, 0, -1, 0], [0, 0, 0, 1], [0, 0, 0, -1]
];
var MAZE_DIR_NAMES = ['+x', '-x', '+y', '-y', '+z', '-z', '+w (ana)', '-w (kata)'];
function mazeIndex(dims, pos) {
  return ((pos[3] * dims[2] + pos[2]) * dims[1] + pos[1]) * dims[0] + pos[0];
}
function mazePos(dims, idx) {
  var x = idx % dims[0]; idx = Math.floor(idx / dims[0]);
  var y = idx % dims[1]; idx = Math.floor(idx / dims[1]);
  var z = idx % dims[2]; idx = Math.floor(idx / dims[2]);
  return [x, y, z, idx];
}
function mazeCellCount(dims) { return dims[0] * dims[1] * dims[2] * dims[3]; }
function mazeNeighbors(dims, pos) {
  var out = [];
  MAZE_DIRS.forEach(function (d, di) {
    var np = [pos[0] + d[0], pos[1] + d[1], pos[2] + d[2], pos[3] + d[3]];
    var ok = np.every(function (v, i) { return v >= 0 && v < dims[i]; });
    if (ok) out.push({ dir: di, pos: np, index: mazeIndex(dims, np) });
  });
  return out;
}
function generateMaze(dims, seed) {
  var n = mazeCellCount(dims);
  var rnd = mulberry32(seed || 1);
  var visited = new Array(n).fill(false);
  var open = [];
  for (var i = 0; i < n; i++) open.push([]);
  var stack = [0];
  visited[0] = true;
  while (stack.length) {
    var cur = stack[stack.length - 1];
    var pos = mazePos(dims, cur);
    var options = mazeNeighbors(dims, pos).filter(function (nb) { return !visited[nb.index]; });
    if (!options.length) { stack.pop(); continue; }
    var pick = options[Math.floor(rnd() * options.length)];
    open[cur].push(pick.index);
    open[pick.index].push(cur);
    visited[pick.index] = true;
    stack.push(pick.index);
  }
  return {
    dims: dims.slice(), open: open,
    start: 0, goal: n - 1, seed: seed || 1
  };
}
function mazeCanMove(maze, fromIdx, dir) {
  var pos = mazePos(maze.dims, fromIdx);
  var d = MAZE_DIRS[dir];
  var np = [pos[0] + d[0], pos[1] + d[1], pos[2] + d[2], pos[3] + d[3]];
  var ok = np.every(function (v, i) { return v >= 0 && v < maze.dims[i]; });
  if (!ok) return -1;
  var ni = mazeIndex(maze.dims, np);
  return maze.open[fromIdx].indexOf(ni) >= 0 ? ni : -1;
}
function mazeSolve(maze) {
  var n = mazeCellCount(maze.dims);
  var prev = new Array(n).fill(-1);
  var dist = new Array(n).fill(-1);
  dist[maze.start] = 0;
  var queue = [maze.start];
  while (queue.length) {
    var u = queue.shift();
    if (u === maze.goal) break;
    maze.open[u].forEach(function (v) {
      if (dist[v] < 0) { dist[v] = dist[u] + 1; prev[v] = u; queue.push(v); }
    });
  }
  if (dist[maze.goal] < 0) return null;
  var path = [];
  var cur = maze.goal;
  while (cur !== -1) { path.unshift(cur); cur = prev[cur]; }
  return { path: path, length: dist[maze.goal] };
}
function mazeStats(maze) {
  var n = mazeCellCount(maze.dims);
  var passages = 0, deadEnds = 0, junctions = 0;
  maze.open.forEach(function (o) {
    passages += o.length;
    if (o.length === 1) deadEnds++;
    if (o.length >= 3) junctions++;
  });
  var sol = mazeSolve(maze);
  return {
    cells: n, passages: passages / 2, deadEnds: deadEnds, junctions: junctions,
    solutionLength: sol ? sol.length : -1,
    manhattan: maze.dims.reduce(function (s, d) { return s + d - 1; }, 0)
  };
}
function mazeFromLevel(level) {
  /* Level data stores dims + seed + precomputed stats; the maze itself
     is regenerated deterministically so levels stay compact. */
  var maze = generateMaze(level.dims, level.seed);
  maze.name = level.name;
  maze.levelId = level.id;
  return maze;
}
function manhattan4(a, b) {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) +
    Math.abs(a[2] - b[2]) + Math.abs(a[3] - b[3]);
}

/* ---------- Tesseract nets ---------- */
function netValidate(net) {
  /* net: array of 8 cube positions [x,y,z] in a 3D grid (unfolding). */
  if (!net || net.length !== 8) return { ok: false, reason: 'a tesseract net has 8 cubes' };
  var seen = {};
  for (var i = 0; i < net.length; i++) {
    var key = net[i].join(',');
    if (seen[key]) return { ok: false, reason: 'duplicate cube at ' + key };
    seen[key] = 1;
  }
  var adj = netAdjacency(net);
  var comps = graphComponents(8, adj);
  if (comps !== 1) return { ok: false, reason: 'net is disconnected' };
  return { ok: true, reason: 'connected 8-cube unfolding', adjacencies: adj.length };
}
function netAdjacency(net) {
  var edges = [];
  for (var i = 0; i < net.length; i++) {
    for (var j = i + 1; j < net.length; j++) {
      var d = Math.abs(net[i][0] - net[j][0]) + Math.abs(net[i][1] - net[j][1]) +
        Math.abs(net[i][2] - net[j][2]);
      if (d === 1) edges.push([i, j]);
    }
  }
  return edges;
}
function netBoundingBox(net) {
  var min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  net.forEach(function (p) {
    for (var i = 0; i < 3; i++) {
      min[i] = Math.min(min[i], p[i]);
      max[i] = Math.max(max[i], p[i]);
    }
  });
  return { min: min, max: max, size: [max[0] - min[0] + 1, max[1] - min[1] + 1, max[2] - min[2] + 1] };
}
function netCanonicalKey(net) {
  /* Translation-normalised, sorted key (rotation variants stay distinct
     unless the caller canonicalises further). */
  var bb = netBoundingBox(net);
  return net.map(function (p) {
    return [p[0] - bb.min[0], p[1] - bb.min[1], p[2] - bb.min[2]].join(',');
  }).sort().join(';');
}
var CUBE_DIRS3 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
function randomNet(seed) {
  var rnd = mulberry32(seed);
  var net = [[0, 0, 0]];
  var occupied = { '0,0,0': 1 };
  var guard = 0;
  while (net.length < 8 && guard++ < 500) {
    var base = net[Math.floor(rnd() * net.length)];
    var d = CUBE_DIRS3[Math.floor(rnd() * 6)];
    var np = [base[0] + d[0], base[1] + d[1], base[2] + d[2]];
    var key = np.join(',');
    if (!occupied[key]) { occupied[key] = 1; net.push(np); }
  }
  return net;
}

/* ---------- Catalog / exercise / lesson engines (data-driven) ---------- */
function data() { return WB.fourdData || {}; }
function searchCatalog(query, limit) {
  var q = String(query || '').trim().toLowerCase();
  var pools = [];
  var d = data();
  (d.polytopes || []).forEach(function (p) { pools.push({ kind: 'polytope', item: p }); });
  (d.duoprisms || []).forEach(function (p) { pools.push({ kind: 'duoprism', item: p }); });
  (d.duopyramids || []).forEach(function (p) { pools.push({ kind: 'duopyramid', item: p }); });
  (d.families || []).forEach(function (p) { pools.push({ kind: 'family', item: p }); });
  (d.geometryList || []).forEach(function (p) { pools.push({ kind: 'geometry', item: p }); });
  var out = pools.filter(function (row) {
    if (!q) return true;
    var it = row.item;
    var hay = [it.id, it.name, it.zh, it.schlafli, it.family, it.cell, it.notes]
      .filter(Boolean).join(' ').toLowerCase();
    return q.split(/\s+/).every(function (tok) { return hay.indexOf(tok) >= 0; });
  });
  return out.slice(0, limit || 60);
}
function filterExercises(opts) {
  opts = opts || {};
  var list = (data().exercises || []).filter(function (ex) {
    if (opts.topic && ex.topic !== opts.topic) return false;
    if (opts.difficulty && ex.difficulty !== opts.difficulty) return false;
    if (opts.minDifficulty && ex.difficulty < opts.minDifficulty) return false;
    if (opts.maxDifficulty && ex.difficulty > opts.maxDifficulty) return false;
    return true;
  });
  if (opts.shuffleSeed != null) list = seededShuffle(list, opts.shuffleSeed);
  if (opts.limit) list = list.slice(0, opts.limit);
  return list;
}
function exerciseTopics() {
  var seen = {};
  (data().exercises || []).forEach(function (ex) { seen[ex.topic] = (seen[ex.topic] || 0) + 1; });
  return Object.keys(seen).sort().map(function (t) { return { topic: t, count: seen[t] }; });
}
function checkExercise(ex, choiceIndex) {
  var correct = choiceIndex === ex.answer;
  return {
    correct: correct,
    correctChoice: ex.choices[ex.answer],
    explanation: ex.explanation,
    points: correct ? ex.difficulty * 10 : 0
  };
}
function quizSession(opts) {
  opts = opts || {};
  var questions = filterExercises({
    topic: opts.topic, difficulty: opts.difficulty,
    shuffleSeed: opts.seed == null ? 42 : opts.seed,
    limit: opts.count || 10
  });
  return {
    questions: questions, index: 0, score: 0, streak: 0, bestStreak: 0,
    answered: 0, correctCount: 0,
    current: function () { return this.questions[this.index] || null; },
    answer: function (choiceIndex) {
      var ex = this.current();
      if (!ex) return null;
      var res = checkExercise(ex, choiceIndex);
      this.answered++;
      if (res.correct) {
        this.correctCount++;
        this.streak++;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        this.score += res.points + Math.min(50, this.streak * 5);
      } else {
        this.streak = 0;
      }
      this.index++;
      res.done = this.index >= this.questions.length;
      res.score = this.score;
      return res;
    },
    summary: function () {
      return {
        answered: this.answered, correct: this.correctCount,
        score: this.score, bestStreak: this.bestStreak,
        accuracy: this.answered ? this.correctCount / this.answered : 0
      };
    }
  };
}
function searchGlossary(query, limit) {
  var q = String(query || '').trim().toLowerCase();
  return (data().glossary || []).filter(function (g) {
    if (!q) return true;
    return (g.term + ' ' + g.zh + ' ' + g.definition).toLowerCase().indexOf(q) >= 0;
  }).slice(0, limit || 40);
}
function lessonsByChapter() {
  var chapters = {};
  (data().lessons || []).forEach(function (lesson) {
    if (!chapters[lesson.chapter]) chapters[lesson.chapter] = [];
    chapters[lesson.chapter].push(lesson);
  });
  return Object.keys(chapters).sort().map(function (name) {
    return { chapter: name, lessons: chapters[name] };
  });
}
function lessonProgress(doneIds) {
  var total = (data().lessons || []).length;
  var done = (doneIds || []).length;
  return { done: done, total: total, fraction: total ? done / total : 0 };
}
function sliceAtlasFor(objectId) {
  return (data().sliceAtlas || []).filter(function (row) { return row.object === objectId; });
}
function rotationPresetById(id) {
  var list = data().rotationPresets || [];
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}
function geometryById(id) {
  var g = data().geometry || {};
  return g[id] || null;
}
function objectStats(geom) {
  if (!geom) return null;
  var pts = geom.vertices || [];
  var edges = geom.edges || [];
  var bb = pts.length ? boundingBox4(pts) : null;
  var degs = degreeSequence(pts.length, edges);
  return {
    vertices: pts.length,
    edges: edges.length,
    faces: (geom.faces || []).length,
    cells: (geom.cells || []).length,
    centroid: pts.length ? vCentroid(pts) : [0, 0, 0, 0],
    bbox: bb,
    minEdge: edges.length ? Math.min.apply(null, edges.map(function (e) {
      return vDist(pts[e[0]], pts[e[1]]);
    })) : 0,
    maxEdge: edges.length ? Math.max.apply(null, edges.map(function (e) {
      return vDist(pts[e[0]], pts[e[1]]);
    })) : 0,
    degreeMin: degs.length ? Math.min.apply(null, degs) : 0,
    degreeMax: degs.length ? Math.max.apply(null, degs) : 0,
    components: pts.length ? graphComponents(pts.length, edges) : 0
  };
}
function catalogCounts() {
  var d = data();
  return {
    polytopes: (d.polytopes || []).length,
    duoprisms: (d.duoprisms || []).length,
    duopyramids: (d.duopyramids || []).length,
    families: (d.families || []).length,
    geometryObjects: (d.geometryList || []).length,
    exercises: (d.exercises || []).length,
    flashcards: (d.flashcards || []).length,
    lessons: (d.lessons || []).length,
    glossary: (d.glossary || []).length,
    sliceSamples: (d.sliceAtlas || []).length,
    rotationPresets: (d.rotationPresets || []).length,
    mazeLevels: (d.mazeLevels || []).length,
    nets: (d.nets || []).length,
    history: (d.history || []).length
  };
}
function anglePresetAngles(preset) {
  var angles = {};
  PLANES.forEach(function (p) { angles[p] = deg2rad(preset.angles[p] || 0); });
  return angles;
}
function describeAngles(anglesDeg) {
  return PLANES.filter(function (p) { return anglesDeg[p]; })
    .map(function (p) { return p.toUpperCase() + ' ' + anglesDeg[p] + '°'; })
    .join(' · ') || 'identity';
}
function anaKataLabel(w) {
  if (w > 0.05) return 'ana (+w)';
  if (w < -0.05) return 'kata (-w)';
  return 'in our hyperplane (w≈0)';
}
function shadowInfo(points, angles, dist) {
  var rotated = transformPoints(points, angles || {});
  var ws = rotated.map(function (p) { return p[3]; });
  return {
    wMin: Math.min.apply(null, ws),
    wMax: Math.max.apply(null, ws),
    nearestScale: perspectiveScale(Math.max.apply(null, ws), dist || 3),
    farthestScale: perspectiveScale(Math.min.apply(null, ws), dist || 3)
  };
}
function interpolateAngles(a, b, t) {
  var out = {};
  PLANES.forEach(function (p) { out[p] = lerp(a[p] || 0, b[p] || 0, t); });
  return out;
}
function easeInOut(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
function morphPoints(a, b, t) {
  var n = Math.min(a.length, b.length);
  var out = [];
  for (var i = 0; i < n; i++) out.push(vLerp(a[i], b[i], t));
  return out;
}
function sampleHypersphereDirections(count, seed) {
  var rnd = mulberry32(seed || 7);
  var pts = [];
  while (pts.length < count) {
    var p = [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1];
    var n = vNorm(p);
    if (n > 1 || n < 1e-6) continue;
    pts.push(vScale(p, 1 / n));
  }
  return pts;
}
function nearestVertex(points, target) {
  var best = -1, bestD = Infinity;
  points.forEach(function (p, i) {
    var d = vDist(p, target);
    if (d < bestD) { bestD = d; best = i; }
  });
  return { index: best, distance: bestD };
}
function edgeLengths(points, edges) {
  return edges.map(function (e) { return vDist(points[e[0]], points[e[1]]); });
}
function isUniformEdgeLength(points, edges, eps) {
  var lens = edgeLengths(points, edges);
  if (!lens.length) return true;
  var mn = Math.min.apply(null, lens), mx = Math.max.apply(null, lens);
  return mx - mn <= (eps || 1e-6);
}
function vertexFigureDegree(geom, vertexIndex) {
  var deg = 0;
  (geom.edges || []).forEach(function (e) {
    if (e[0] === vertexIndex || e[1] === vertexIndex) deg++;
  });
  return deg;
}
function cellsAtVertex(geom, vertexIndex) {
  return (geom.cells || []).filter(function (cell) {
    return cell.indexOf(vertexIndex) >= 0;
  }).length;
}
function facesAtVertex(geom, vertexIndex) {
  return (geom.faces || []).filter(function (face) {
    return face.indexOf(vertexIndex) >= 0;
  }).length;
}
function exportObjectJSON(geom) {
  return JSON.stringify({
    id: geom.id, name: geom.name,
    vertices: geom.vertices, edges: geom.edges,
    faces: geom.faces || [], cells: geom.cells || []
  }, null, 2);
}
function importObjectJSON(text) {
  var obj = JSON.parse(text);
  if (!obj.vertices || !obj.edges) throw new Error('need vertices and edges');
  obj.vertices.forEach(function (p) {
    if (!Array.isArray(p) || p.length !== 4) throw new Error('vertex must have 4 coordinates');
  });
  return obj;
}

WB.logic.fourd = {
  TAU: TAU, PHI: PHI, PLANES: PLANES, PLANE_AXES: PLANE_AXES, AXIS_NAMES: AXIS_NAMES,
  clamp: clamp, lerp: lerp, deg2rad: deg2rad, rad2deg: rad2deg, wrapAngle: wrapAngle,
  gcd: gcd, lcm: lcm, factorial: factorial, choose: choose,
  mulberry32: mulberry32, hashString: hashString, seededShuffle: seededShuffle,
  roundTo: roundTo, fmtNum: fmtNum,
  vec: vec, vAdd: vAdd, vSub: vSub, vScale: vScale, vNeg: vNeg, vDot: vDot,
  vNorm2: vNorm2, vNorm: vNorm, vDist: vDist, vNormalize: vNormalize, vLerp: vLerp,
  vMid: vMid, vCentroid: vCentroid, vAngleBetween: vAngleBetween,
  vProjectOnto: vProjectOnto, vReject: vReject, vReflect: vReflect,
  vIsOrthogonal: vIsOrthogonal, vEqual: vEqual, vToString: vToString,
  vCross3: vCross3, cross3d: cross3d, signedVolume4: signedVolume4, tetraVolume3: tetraVolume3,
  matIdentity: matIdentity, matZero: matZero, matClone: matClone, matTranspose: matTranspose,
  matMultiply: matMultiply, matApply: matApply, matAdd: matAdd, matScale: matScale,
  matTrace: matTrace, det4: det4, matInverse: matInverse, matIsOrthogonal: matIsOrthogonal,
  matFrobenius: matFrobenius, matScale4: matScale4, matReflection: matReflection,
  matPermutation: matPermutation,
  rotationPlane: rotationPlane, rotateInPlane: rotateInPlane,
  rotationFromAngles: rotationFromAngles, applyAngles: applyAngles,
  transformPoints: transformPoints, orthogonalPlanePair: orthogonalPlanePair,
  doubleRotation: doubleRotation, isIsoclinic: isIsoclinic,
  rotationPlanesCommute: rotationPlanesCommute,
  quatNormalize: quatNormalize, quatMultiply: quatMultiply, quatConjugate: quatConjugate,
  quatFromAxisAngle: quatFromAxisAngle, quatLeftMatrix: quatLeftMatrix,
  quatRightMatrix: quatRightMatrix, quatRotatePoint: quatRotatePoint,
  perspectiveScale: perspectiveScale, project4to3: project4to3, project3to2: project3to2,
  project4to2: project4to2, projectPoints: projectPoints,
  stereographicS3: stereographicS3, inverseStereographic: inverseStereographic,
  hopfMap: hopfMap, hopfFiber: hopfFiber, cliffordTorusPoint: cliffordTorusPoint,
  hyperspherePoint: hyperspherePoint,
  signCombos: signCombos, permutations: permutations, evenPermutations: evenPermutations,
  dedupePoints: dedupePoints, edgesByDistance: edgesByDistance, minDistance: minDistance,
  nearestEdges: nearestEdges, normalizePoints: normalizePoints,
  gen5Cell: gen5Cell, genTesseract: genTesseract, gen16Cell: gen16Cell,
  gen24Cell: gen24Cell, gen600Cell: gen600Cell, gen120Cell: gen120Cell,
  findTetraCells: findTetraCells, dualVertices: dualVertices,
  genDuoprism: genDuoprism, duoprismEdges: duoprismEdges, genDuopyramid: genDuopyramid,
  genPrism: genPrism, prismEdges: prismEdges,
  cubePoints3: cubePoints3, octaPoints3: octaPoints3, tetraPoints3: tetraPoints3,
  icosaPoints3: icosaPoints3, dodecaPoints3: dodecaPoints3,
  genHypersphereSamples: genHypersphereSamples, genCliffordGrid: genCliffordGrid,
  genLatticeD4: genLatticeD4, genLatticeZ4: genLatticeZ4,
  rectify: rectify, truncatePoints: truncatePoints, expandPoints: expandPoints,
  dualFromCells: dualFromCells, degreeSequence: degreeSequence, adjacency: adjacency,
  graphDiameter: graphDiameter, graphComponents: graphComponents, shortestPath: shortestPath,
  REGULAR: REGULAR, eulerCharacteristic: eulerCharacteristic, checkEuler: checkEuler,
  duoprismFVector: duoprismFVector, duopyramidFVector: duopyramidFVector,
  prismFVector: prismFVector, pyramidFVector: pyramidFVector,
  antiprismFVector: antiprismFVector, polygonFVector: polygonFVector,
  parseSchlafli: parseSchlafli, schlafliDual: schlafliDual,
  isRegularSchlafli: isRegularSchlafli, dihedralAngleRegular: dihedralAngleRegular,
  hypercubeFVector: hypercubeFVector, crossPolytopeFVector: crossPolytopeFVector,
  simplexFVector: simplexFVector, hypersphereVolume: hypersphereVolume,
  hypersphereSurface: hypersphereSurface, tesseractVolume: tesseractVolume,
  tesseractSurfaceVolume: tesseractSurfaceVolume, hypercubeDiagonal: hypercubeDiagonal,
  ballVolumeND: ballVolumeND, kissingNumber4D: kissingNumber4D,
  sliceEdges: sliceEdges, sliceStats: sliceStats, sliceSeries: sliceSeries,
  hypersphereSliceRadius: hypersphereSliceRadius, hypersphereSliceVolume: hypersphereSliceVolume,
  hypercubeSliceVolume: hypercubeSliceVolume, convexHull2D: convexHull2D,
  polygonArea2D: polygonArea2D, sectionHullArea: sectionHullArea, wRange: wRange,
  boundingBox4: boundingBox4, pointInHypersphere: pointInHypersphere,
  distanceToHyperplane: distanceToHyperplane, reflectAcrossHyperplane: reflectAcrossHyperplane,
  MAZE_DIRS: MAZE_DIRS, MAZE_DIR_NAMES: MAZE_DIR_NAMES,
  mazeIndex: mazeIndex, mazePos: mazePos, mazeCellCount: mazeCellCount,
  mazeNeighbors: mazeNeighbors, generateMaze: generateMaze, mazeCanMove: mazeCanMove,
  mazeSolve: mazeSolve, mazeStats: mazeStats, mazeFromLevel: mazeFromLevel,
  manhattan4: manhattan4,
  netValidate: netValidate, netAdjacency: netAdjacency, netBoundingBox: netBoundingBox,
  netCanonicalKey: netCanonicalKey, randomNet: randomNet,
  searchCatalog: searchCatalog, filterExercises: filterExercises,
  exerciseTopics: exerciseTopics, checkExercise: checkExercise, quizSession: quizSession,
  searchGlossary: searchGlossary, lessonsByChapter: lessonsByChapter,
  lessonProgress: lessonProgress, sliceAtlasFor: sliceAtlasFor,
  rotationPresetById: rotationPresetById, geometryById: geometryById,
  objectStats: objectStats, catalogCounts: catalogCounts,
  anglePresetAngles: anglePresetAngles, describeAngles: describeAngles,
  anaKataLabel: anaKataLabel, shadowInfo: shadowInfo,
  interpolateAngles: interpolateAngles, easeInOut: easeInOut, morphPoints: morphPoints,
  sampleHypersphereDirections: sampleHypersphereDirections,
  nearestVertex: nearestVertex, edgeLengths: edgeLengths,
  isUniformEdgeLength: isUniformEdgeLength, vertexFigureDegree: vertexFigureDegree,
  cellsAtVertex: cellsAtVertex, facesAtVertex: facesAtVertex,
  exportObjectJSON: exportObjectJSON, importObjectJSON: importObjectJSON
};
})();
