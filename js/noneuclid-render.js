/* WhiskyBoss Beyond — Non-Euclidean renderer. Copyright © WhiskyBoss, All Rights Reserved.
   Canvas 2.5D raycaster: DDA columns continue through portals so the far room is
   visible inside the frame. Guarded everywhere for jsdom (no 2d context). */
(function () {
'use strict';
var WB = (typeof window !== 'undefined' && window.WB) || globalThis.WB ||
  (globalThis.WB = { logic: {}, _worlds: [], registerWorld: function (w) { this._worlds.push(w); } });
WB.logic = WB.logic || {};
WB.noneuclid = WB.noneuclid || {};
function L() { return WB.logic.noneuclid; }

/* ---------------- colour helpers ---------------- */
function parseHsl(str) {
  var m = /hsl\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*\)/.exec(String(str || ''));
  if (!m) return { h: 220, s: 35, l: 35 };
  return { h: +m[1], s: +m[2], l: +m[3] };
}
function hslString(h, s, l, alpha) {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(100, s));
  l = Math.max(0, Math.min(100, l));
  if (alpha === undefined) return 'hsl(' + h + ',' + s + '%,' + l + '%)';
  return 'hsla(' + h + ',' + s + '%,' + l + '%,' + alpha + ')';
}
function shadeHsl(str, factor, alpha) {
  var c = parseHsl(str);
  return hslString(c.h, c.s, c.l * factor, alpha);
}
function shiftHue(str, delta, alpha) {
  var c = parseHsl(str);
  return hslString(c.h + delta, c.s, c.l, alpha);
}
function mixHsl(a, b, t, alpha) {
  var ca = parseHsl(a), cb = parseHsl(b);
  var dh = ((cb.h - ca.h + 540) % 360) - 180;
  return hslString(ca.h + dh * t, ca.s + (cb.s - ca.s) * t,
    ca.l + (cb.l - ca.l) * t, alpha);
}
function glowColor(portal, alpha) {
  return shadeHsl(portal && portal.glow ? portal.glow : 'hsl(280,85%,65%)', 1, alpha);
}

/* ---------------- scene ---------------- */
function horizonFor(H, level, player, time) {
  var logic = L();
  var grav = logic.roomGravityOf(level, player, player.room);
  var roll = logic.gravityRollDeg(grav);
  var bob = Math.sin((time || 0) * 2.1) * 2;
  var heightShift = -(player.height || 0) * 6;
  return {
    y: H / 2 + bob + heightShift,
    rollDeg: roll,
    rollRad: logic.deg2rad(roll) * 0.35
  };
}
function drawCeilingFloor(ctx, W, H, level, player, horizon, opts) {
  var logic = L();
  var room = logic.roomById(level, player.room);
  var colors = logic.materialColors(room);
  var theme = logic.themeById(level.theme);
  var skyTop = theme && theme.palette ? theme.palette[2] : colors.dark;
  var grad = ctx.createLinearGradient(0, 0, 0, horizon.y);
  grad.addColorStop(0, shadeHsl(skyTop, player.lightsOn ? 0.55 : 0.3));
  grad.addColorStop(1, shadeHsl(colors.base, player.lightsOn ? 0.8 : 0.45));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, Math.max(0, horizon.y));
  var floorGrad = ctx.createLinearGradient(0, horizon.y, 0, H);
  floorGrad.addColorStop(0, shadeHsl(colors.dark, player.lightsOn ? 1.1 : 0.6));
  floorGrad.addColorStop(1, shadeHsl(colors.base, player.lightsOn ? 0.5 : 0.28));
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, horizon.y, W, H - horizon.y);
  /* floor perspective lines that bend with gravity roll */
  ctx.save();
  ctx.translate(W / 2, horizon.y);
  ctx.rotate(horizon.rollRad * 0.4);
  ctx.strokeStyle = shadeHsl(colors.accent, 0.8, 0.16);
  ctx.lineWidth = 1;
  var i, t;
  for (i = 1; i <= 9; i++) {
    t = Math.pow(i / 9, 1.7);
    var y = t * (H - horizon.y);
    ctx.beginPath();
    ctx.moveTo(-W * 0.75, y);
    ctx.lineTo(W * 0.75, y);
    ctx.stroke();
  }
  for (i = -8; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(i * W * 0.045, 0);
    ctx.lineTo(i * W * 0.22, H - horizon.y);
    ctx.stroke();
  }
  ctx.restore();
  if (opts && opts.stars) drawCeilingStars(ctx, W, horizon.y, level, player);
}
function drawCeilingStars(ctx, W, horizonY, level, player) {
  var logic = L();
  var rng = logic.rngFor(logic.hashStr(level.id + player.room));
  ctx.save();
  for (var i = 0; i < 70; i++) {
    var x = rng() * W;
    var y = rng() * Math.max(10, horizonY);
    var r = 0.6 + rng() * 1.6;
    ctx.fillStyle = 'hsla(48,90%,85%,' + (0.25 + rng() * 0.6) + ')';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
function patternShade(material, wallX, side, baseShade) {
  if (!material) return baseShade;
  var band = Math.floor(wallX * 6) % 2;
  switch (material.pattern) {
    case 'grid': return baseShade * (band ? 0.86 : 1.05);
    case 'diamond': return baseShade * ((Math.floor(wallX * 8) % 2) ? 0.9 : 1.08);
    case 'stripe': return baseShade * (wallX < 0.12 || wallX > 0.88 ? 0.7 : 1);
    case 'wave': return baseShade * (0.92 + 0.14 * Math.sin(wallX * Math.PI * 6));
    case 'speckle': return baseShade * (0.9 + ((Math.floor(wallX * 23) * 37) % 20) / 100);
    case 'herringbone': return baseShade * (band ? 0.94 : 1.02);
    case 'concentric': return baseShade * (0.88 + 0.2 * Math.abs(wallX - 0.5));
    case 'vein': return baseShade * (Math.abs(wallX - 0.5) < 0.05 ? 1.25 : 0.97);
    default: return baseShade * (side === 1 ? 0.96 : 1);
  }
}
function drawWallColumn(ctx, x, colW, top, bottom, segment, level, player, correctedDist) {
  var logic = L();
  var room = logic.roomById(level, segment.room);
  var colors = logic.materialColors(room);
  var material = room ? logic.materialById(room.material) : null;
  var light = (segment.light || 0.8) * (player.lightsOn ? 1 : 0.55);
  var shade = logic.shadeFor(correctedDist, segment.side, light, segment.depth);
  shade = patternShade(material, segment.wallX || 0, segment.side, shade);
  var height = Math.max(1, bottom - top);
  var grad = ctx.createLinearGradient(0, top, 0, bottom);
  grad.addColorStop(0, shadeHsl(colors.light, shade * 1.15));
  grad.addColorStop(0.5, shadeHsl(colors.base, shade * 1.5));
  grad.addColorStop(1, shadeHsl(colors.dark, shade * 1.2));
  ctx.fillStyle = grad;
  ctx.fillRect(x, top, colW + 1, height);
  /* mortar / trim lines */
  if (height > 26) {
    ctx.fillStyle = shadeHsl(colors.accent, shade, 0.35);
    ctx.fillRect(x, top + height * 0.08, colW + 1, Math.max(1, height * 0.012));
    ctx.fillRect(x, bottom - height * 0.1, colW + 1, Math.max(1, height * 0.012));
  }
  if (segment.depth > 0) {
    /* seen through a portal: slight chromatic veil */
    ctx.fillStyle = 'hsla(280,80%,70%,' + Math.min(0.16, segment.depth * 0.06) + ')';
    ctx.fillRect(x, top, colW + 1, height);
  }
}
function drawPortalFrame(ctx, x, colW, top, bottom, segment, level, time) {
  var portal = L().portalById(level, segment.portalId);
  var height = Math.max(1, bottom - top);
  var pulse = 0.65 + 0.35 * Math.sin((time || 0) * 3 + x * 0.02);
  var frameW = Math.max(1, colW * 0.9);
  ctx.fillStyle = glowColor(portal, 0.9 * pulse);
  ctx.fillRect(x, top, frameW, Math.max(2, height * 0.035));
  ctx.fillRect(x, bottom - Math.max(2, height * 0.035), frameW, Math.max(2, height * 0.035));
  /* side shimmer: only near the frame's vertical edges in wallX space */
  var wallX = segment.wallX || 0;
  if (wallX < 0.08 || wallX > 0.92) {
    ctx.fillStyle = glowColor(portal, 0.95 * pulse);
    ctx.fillRect(x, top, frameW, height);
  } else {
    ctx.fillStyle = glowColor(portal, 0.10 * pulse);
    ctx.fillRect(x, top, frameW, height);
  }
  if (segment.portalLocked) {
    ctx.fillStyle = 'hsla(0,85%,60%,0.28)';
    ctx.fillRect(x, top, frameW, height);
    if (Math.floor(x) % 26 < 3) {
      ctx.strokeStyle = 'hsla(45,95%,65%,0.8)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, top + height * 0.35);
      ctx.lineTo(x + frameW, top + height * 0.65);
      ctx.stroke();
    }
  }
}
function drawScene(ctx, W, H, level, player, opts) {
  if (!ctx || !level || !player) return false;
  opts = opts || {};
  var logic = L();
  var time = opts.time !== undefined ? opts.time : player.time;
  var horizon = horizonFor(H, level, player, time);
  ctx.save();
  if (horizon.rollRad) {
    ctx.translate(W / 2, H / 2);
    ctx.rotate(horizon.rollRad);
    ctx.translate(-W / 2, -H / 2);
  }
  drawCeilingFloor(ctx, W, H, level, player, horizon, { stars: true });
  var columns = opts.columns || Math.max(80, Math.min(220, Math.floor(W / 4)));
  var fov = logic.deg2rad(opts.fovDeg || 68);
  var rays = logic.castFan(level, player.room, player.x, player.y, player.angle,
    fov, columns, { maxDist: 70, maxPortals: 4, ownedKeys: player.keys });
  var colW = W / columns;
  var zBuffer = [];
  rays.forEach(function (ray, i) {
    var x = i * colW;
    var corrected = Math.max(0.05, ray.corrected);
    zBuffer[i] = corrected;
    /* far segments first, then nearer portal frames around them */
    var cumulative = 0;
    var slices = ray.segments.map(function (seg) {
      cumulative += seg.distance;
      var d = Math.max(0.05, cumulative * Math.cos(ray.angleOffset));
      var wallH = logic.wallHeightFor(d, H, seg.ceil);
      return {
        segment: seg,
        distance: d,
        top: horizon.y - wallH / 2,
        bottom: horizon.y + wallH / 2
      };
    });
    for (var s = slices.length - 1; s >= 0; s--) {
      var slice = slices[s];
      var isLast = s === slices.length - 1;
      if (isLast) {
        if (ray.cell === 'P') {
          /* portal depth exhausted: glowing void */
          var portal = logic.portalById(level, slice.segment.portalId);
          ctx.fillStyle = glowColor(portal, 0.85);
          ctx.fillRect(x, slice.top, colW + 1, Math.max(1, slice.bottom - slice.top));
        } else {
          drawWallColumn(ctx, x, colW, slice.top, slice.bottom,
            slice.segment, level, player, slice.distance);
        }
      } else {
        drawPortalFrame(ctx, x, colW, slice.top, slice.bottom,
          slice.segment, level, time);
      }
    }
  });
  drawSprites(ctx, W, H, level, player, horizon, zBuffer, fov, time);
  ctx.restore();
  drawVignette(ctx, W, H, player);
  drawCrosshair(ctx, W, H);
  return true;
}
function drawVignette(ctx, W, H, player) {
  var grad = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35,
    W / 2, H / 2, Math.max(W, H) * 0.75);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, player.lightsOn ? 'rgba(0,0,0,0.38)' : 'rgba(0,0,0,0.62)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
}
function drawCrosshair(ctx, W, H) {
  ctx.save();
  ctx.strokeStyle = 'hsla(48,95%,75%,0.85)';
  ctx.lineWidth = 1.5;
  var cx = W / 2, cy = H / 2, r = 7;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy); ctx.lineTo(cx - 2, cy);
  ctx.moveTo(cx + 2, cy); ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy - 2);
  ctx.moveTo(cx, cy + 2); ctx.lineTo(cx, cy + r);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- sprites ---------------- */
function collectSprites(level, player) {
  var sprites = [];
  (level.keys || []).forEach(function (k) {
    if (k.room === player.room && player.keys.indexOf(k.id) === -1) {
      sprites.push({ kind: 'key', x: k.x, y: k.y, hue: k.hue, label: k.name, id: k.id });
    }
  });
  if (level.goal && level.goal.room === player.room) {
    sprites.push({
      kind: 'goal', x: level.goal.x, y: level.goal.y, hue: 48,
      label: level.goal.label || 'Exit', id: 'goal'
    });
  }
  (level.switches || []).forEach(function (s) {
    if (s.room === player.room) {
      sprites.push({ kind: 'switch', x: s.x, y: s.y, hue: 190, label: s.label, id: s.id });
    }
  });
  if (level.escher && level.escher.room === player.room) {
    sprites.push({
      kind: 'escher', x: level.escher.x, y: level.escher.y, hue: 275,
      label: level.escher.name, id: 'escher'
    });
  }
  var room = L().roomById(level, player.room);
  if (room) {
    (room.props || []).forEach(function (p, i) {
      sprites.push({
        kind: 'prop', x: p.x, y: p.y, hue: (i * 53 + 30) % 360,
        label: p.kind, id: 'prop-' + i, propKind: p.kind, s: p.s || 1
      });
    });
  }
  return sprites;
}
function drawSprites(ctx, W, H, level, player, horizon, zBuffer, fov, time) {
  var logic = L();
  var sprites = collectSprites(level, player).map(function (sp) {
    sp.proj = logic.spriteProjection(player, sp, fov);
    return sp;
  }).filter(function (sp) {
    return sp.proj.visible &&
      logic.lineOfSight(level, player.room, player.x, player.y, sp.x, sp.y);
  }).sort(function (a, b) { return b.proj.distance - a.proj.distance; });
  sprites.forEach(function (sp) {
    var col = Math.floor(sp.proj.screenX * zBuffer.length);
    col = Math.max(0, Math.min(zBuffer.length - 1, col));
    if (zBuffer[col] < sp.proj.distance - 0.4) return;
    var cx = sp.proj.screenX * W;
    var size = (H / Math.max(0.35, sp.proj.distance)) * 0.42 * (sp.s || 1);
    var baseY = horizon.y + (H / Math.max(0.35, sp.proj.distance)) * 0.5;
    var bob = Math.sin((time || 0) * 2.4 + sp.x) * size * 0.04;
    ctx.save();
    if (sp.kind === 'key') drawKeySprite(ctx, cx, baseY - size * 0.55 + bob, size, sp.hue, time);
    else if (sp.kind === 'goal') drawGoalSprite(ctx, cx, baseY, size * 1.5, time);
    else if (sp.kind === 'switch') drawSwitchSprite(ctx, cx, baseY, size, sp.hue);
    else if (sp.kind === 'escher') drawEscherSprite(ctx, cx, baseY, size * 1.25, time);
    else drawPropSprite(ctx, cx, baseY, size, sp);
    if (sp.proj.distance < 5.5 && sp.kind !== 'prop') {
      ctx.font = '600 ' + Math.max(10, Math.min(15, size * 0.16)) + 'px system-ui,sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'hsla(45,90%,88%,0.92)';
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 4;
      ctx.fillText(sp.label, cx, baseY - size * 1.12 + bob);
    }
    ctx.restore();
  });
}
function drawKeySprite(ctx, cx, cy, size, hue, time) {
  var r = size * 0.22;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin((time || 0) * 2) * 0.25);
  ctx.strokeStyle = hslString(hue, 85, 65);
  ctx.fillStyle = hslString(hue, 85, 65, 0.25);
  ctx.lineWidth = Math.max(2, size * 0.05);
  ctx.shadowColor = hslString(hue, 90, 65);
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.arc(-size * 0.18, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-size * 0.18 + r, 0);
  ctx.lineTo(size * 0.34, 0);
  ctx.moveTo(size * 0.2, 0);
  ctx.lineTo(size * 0.2, size * 0.16);
  ctx.moveTo(size * 0.34, 0);
  ctx.lineTo(size * 0.34, size * 0.22);
  ctx.stroke();
  ctx.restore();
}
function drawGoalSprite(ctx, cx, baseY, size, time) {
  var w = size * 0.62, h = size;
  var pulse = 0.7 + 0.3 * Math.sin((time || 0) * 3);
  ctx.save();
  ctx.shadowColor = 'hsl(48,95%,65%)';
  ctx.shadowBlur = 22 * pulse;
  var grad = ctx.createLinearGradient(cx, baseY - h, cx, baseY);
  grad.addColorStop(0, 'hsla(48,95%,78%,0.95)');
  grad.addColorStop(1, 'hsla(32,90%,48%,0.9)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(cx - w / 2, baseY);
  ctx.lineTo(cx - w / 2, baseY - h * 0.78);
  ctx.quadraticCurveTo(cx, baseY - h * 1.12, cx + w / 2, baseY - h * 0.78);
  ctx.lineTo(cx + w / 2, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'hsla(45,95%,88%,0.95)';
  ctx.lineWidth = Math.max(2, size * 0.025);
  ctx.stroke();
  ctx.fillStyle = 'hsla(30,80%,22%,0.9)';
  ctx.font = '700 ' + Math.max(11, size * 0.16) + 'px system-ui,sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('EXIT', cx, baseY - h * 0.52);
  ctx.restore();
}
function drawSwitchSprite(ctx, cx, baseY, size, hue) {
  ctx.save();
  ctx.fillStyle = hslString(hue, 45, 30);
  ctx.fillRect(cx - size * 0.16, baseY - size * 0.72, size * 0.32, size * 0.72);
  ctx.strokeStyle = hslString(hue, 80, 68);
  ctx.lineWidth = Math.max(2, size * 0.04);
  ctx.beginPath();
  ctx.moveTo(cx, baseY - size * 0.5);
  ctx.lineTo(cx + size * 0.2, baseY - size * 0.86);
  ctx.stroke();
  ctx.fillStyle = hslString(hue, 90, 70);
  ctx.beginPath();
  ctx.arc(cx + size * 0.2, baseY - size * 0.86, size * 0.09, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
function drawEscherSprite(ctx, cx, baseY, size, time) {
  ctx.save();
  var steps = 6;
  for (var i = 0; i < steps; i++) {
    var t = i / steps;
    var w = size * (0.85 - t * 0.35);
    var y = baseY - t * size * 0.8;
    ctx.fillStyle = hslString(275 - i * 9, 55, 34 + i * 6, 0.92);
    ctx.fillRect(cx - w / 2 + Math.sin((time || 0) + i) * 2, y - size * 0.09, w, size * 0.09);
    ctx.strokeStyle = 'hsla(280,80%,78%,0.7)';
    ctx.strokeRect(cx - w / 2, y - size * 0.09, w, size * 0.09);
  }
  ctx.fillStyle = 'hsla(280,90%,85%,0.95)';
  ctx.font = '700 ' + Math.max(11, size * 0.15) + 'px system-ui,sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('∞ STAIR', cx, baseY - size * 0.98);
  ctx.restore();
}
function drawPropSprite(ctx, cx, baseY, size, sp) {
  var glyphs = {
    pillar: '▥', lantern: '✦', bench: '▭', shelf: '▦', globe: '◎', desk: '▭',
    telescope: '⌖', chart: '✧', stool: '▽', pew: '▭', candle: '♨', arch: '∩',
    fountain: '♒', planter: '❀', frame: '▣', plinth: '▥', spotlight: '☀',
    safe: '▣', crate: '▦', lamp: '✦', rail: '═', step: '▬', tree: '♣',
    pool: '≈', tile: '▦', steam: '∿', pendulum: '◐', gear: '⚙', dial: '◔',
    table: '▭', compass: '✜', scroll: '☰', fern: '❀', glass: '◇',
    'watering-can': '♒', cabinet: '▦', ladder: '☰', box: '▣', bell: '♩',
    rope: '∿', window: '▦', pipe: '═', valve: '⚙', gauge: '◔',
    statue: '♟', obelisk: '▲', sundial: '☀', hourglass: '⧗',
    kettle: '♨', barrel: '◍'
  };
  ctx.save();
  ctx.fillStyle = hslString(sp.hue, 40, 26, 0.88);
  var w = size * 0.52, h = size * 0.72;
  ctx.fillRect(cx - w / 2, baseY - h, w, h);
  ctx.strokeStyle = hslString(sp.hue, 65, 62, 0.8);
  ctx.strokeRect(cx - w / 2, baseY - h, w, h);
  ctx.fillStyle = hslString(sp.hue, 80, 78);
  ctx.font = Math.max(12, size * 0.34) + 'px system-ui,sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(glyphs[sp.propKind] || '◆', cx, baseY - h * 0.38);
  ctx.restore();
}

/* ---------------- minimap (that lies) ---------------- */
function minimapGeometry(level, W, H) {
  var layout = L().roomLayoutOffsets(level);
  var scale = Math.min((W - 16) / layout.totalW, (H - 28) / layout.totalH);
  return { layout: layout, scale: scale, ox: 8, oy: 20 };
}
function mapPoint(level, geo, roomId, x, y, truth) {
  var lied = L().lieTransform({ x: x, y: y }, level, roomId, truth);
  var offset = geo.layout.offsets[lied.room] || geo.layout.offsets[roomId] || { x: 0, y: 0 };
  return {
    x: geo.ox + (offset.x + lied.x) * geo.scale,
    y: geo.oy + (offset.y + lied.y) * geo.scale,
    lied: lied.lied,
    room: lied.room
  };
}
function drawMinimap(ctx, W, H, level, player, opts) {
  if (!ctx || !level || !player) return false;
  opts = opts || {};
  var logic = L();
  var truth = opts.truth !== undefined ? opts.truth : player.mapTruth;
  var geo = minimapGeometry(level, W, H);
  ctx.save();
  ctx.fillStyle = 'hsla(250,35%,10%,0.94)';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'hsla(280,60%,65%,0.6)';
  ctx.strokeRect(0.5, 0.5, W - 1, H - 1);
  ctx.font = '700 11px system-ui,sans-serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = truth ? 'hsl(140,70%,72%)' : 'hsl(0,80%,72%)';
  ctx.fillText(truth ? 'MINIMAP — TRUTH LENS ON' : 'MINIMAP — IT LIES (' +
    (level.minimap ? level.minimap.mode : 'none') + ')', 8, 14);
  level.rooms.forEach(function (room) {
    var offset = geo.layout.offsets[room.id];
    var colors = logic.materialColors(room);
    for (var y = 0; y < room.h; y++) {
      for (var x = 0; x < room.w; x++) {
        var ch = logic.cellAt(room, x, y);
        var p = mapPoint(level, geo, room.id, x, y, truth);
        var cell = Math.max(1.5, geo.scale * 0.92);
        if (ch === '#') ctx.fillStyle = shadeHsl(colors.base, 0.75, 0.9);
        else if (ch === 'P') ctx.fillStyle = 'hsl(280,85%,68%)';
        else if (ch === 'K') ctx.fillStyle = 'hsl(48,95%,62%)';
        else if (ch === 'G') ctx.fillStyle = 'hsl(140,80%,58%)';
        else if (ch === 'E') ctx.fillStyle = 'hsl(275,75%,70%)';
        else if (ch === '!') ctx.fillStyle = 'hsl(190,85%,62%)';
        else ctx.fillStyle = 'hsla(240,25%,24%,0.85)';
        ctx.fillRect(p.x, p.y, cell, cell);
      }
    }
    ctx.font = '600 9px system-ui,sans-serif';
    ctx.fillStyle = room.id === player.room ? 'hsl(48,95%,78%)' : 'hsla(0,0%,88%,0.75)';
    ctx.fillText(room.id + ' ' + room.gravity, geo.ox + offset.x * geo.scale,
      geo.oy + (offset.y + room.h) * geo.scale + 10);
  });
  /* portal links */
  ctx.strokeStyle = 'hsla(280,85%,72%,0.55)';
  ctx.lineWidth = 1.2;
  (level.portals || []).forEach(function (portal) {
    var a = mapPoint(level, geo, portal.aRoom, portal.ax + 0.5, portal.ay + 0.5, truth);
    var b = mapPoint(level, geo, portal.bRoom, portal.bx + 0.5, portal.by + 0.5, truth);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo((a.x + b.x) / 2, Math.min(a.y, b.y) - 14, b.x, b.y);
    ctx.stroke();
  });
  /* player arrow through the same lie */
  var pp = mapPoint(level, geo, player.room, player.x, player.y, truth);
  ctx.save();
  ctx.translate(pp.x, pp.y);
  ctx.rotate(player.angle);
  ctx.fillStyle = 'hsl(48,98%,66%)';
  ctx.strokeStyle = 'rgba(0,0,0,0.7)';
  ctx.beginPath();
  ctx.moveTo(7, 0);
  ctx.lineTo(-5, -4.5);
  ctx.lineTo(-2.5, 0);
  ctx.lineTo(-5, 4.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.restore();
  return true;
}
function drawGravityArrow(ctx, cx, cy, radius, level, player) {
  if (!ctx) return;
  var logic = L();
  var grav = logic.roomGravityOf(level, player, player.room);
  var room = logic.roomById(level, player.room);
  var v = logic.gravityVector(grav, room, { x: player.x, y: player.y }, 1);
  ctx.save();
  ctx.strokeStyle = 'hsla(190,85%,70%,0.9)';
  ctx.fillStyle = 'hsla(190,85%,70%,0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();
  if (v.x || v.y) {
    var tipX = cx + v.x * radius * 0.78;
    var tipY = cy + v.y * radius * 0.78;
    ctx.beginPath();
    ctx.moveTo(cx - v.x * radius * 0.5, cy - v.y * radius * 0.5);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();
    var ang = Math.atan2(v.y, v.x);
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(tipX - Math.cos(ang - 0.45) * 7, tipY - Math.sin(ang - 0.45) * 7);
    ctx.lineTo(tipX - Math.cos(ang + 0.45) * 7, tipY - Math.sin(ang + 0.45) * 7);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.font = '700 11px system-ui,sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('0g', cx, cy + 4);
  }
  ctx.restore();
}
function drawCompass(ctx, W, player, level) {
  if (!ctx) return;
  var logic = L();
  var heading = ((logic.rad2deg(player.angle) % 360) + 360) % 360;
  ctx.save();
  ctx.fillStyle = 'hsla(250,35%,10%,0.72)';
  ctx.fillRect(W / 2 - 130, 8, 260, 24);
  ctx.strokeStyle = 'hsla(280,60%,65%,0.55)';
  ctx.strokeRect(W / 2 - 130.5, 8.5, 260, 24);
  ctx.font = '700 11px system-ui,sans-serif';
  ctx.textAlign = 'center';
  ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'].forEach(function (name, i) {
    var bearing = i * 45;
    var rel = logic.angleDiffDeg(bearing, heading);
    if (Math.abs(rel) > 70) return;
    var x = W / 2 + rel * 1.7;
    ctx.fillStyle = name === 'N' ? 'hsl(0,85%,72%)' : 'hsla(0,0%,92%,0.9)';
    ctx.fillText(name, x, 24);
  });
  ctx.fillStyle = 'hsl(48,98%,66%)';
  ctx.fillText('▼', W / 2, 24);
  if (level && level.goal && level.goal.room === player.room) {
    var target = logic.bearingDeg(player, level.goal);
    var relGoal = logic.angleDiffDeg(target, heading);
    if (Math.abs(relGoal) <= 70) {
      ctx.fillStyle = 'hsl(140,85%,68%)';
      ctx.fillText('◆', W / 2 + relGoal * 1.7, 24);
    }
  }
  ctx.restore();
}

WB.noneuclid.render = {
  parseHsl: parseHsl, hslString: hslString, shadeHsl: shadeHsl,
  shiftHue: shiftHue, mixHsl: mixHsl, glowColor: glowColor,
  horizonFor: horizonFor, drawCeilingFloor: drawCeilingFloor,
  drawCeilingStars: drawCeilingStars, patternShade: patternShade,
  drawWallColumn: drawWallColumn, drawPortalFrame: drawPortalFrame,
  drawScene: drawScene, drawVignette: drawVignette,
  drawCrosshair: drawCrosshair, collectSprites: collectSprites,
  drawSprites: drawSprites, drawKeySprite: drawKeySprite,
  drawGoalSprite: drawGoalSprite, drawSwitchSprite: drawSwitchSprite,
  drawEscherSprite: drawEscherSprite, drawPropSprite: drawPropSprite,
  minimapGeometry: minimapGeometry, mapPoint: mapPoint,
  drawMinimap: drawMinimap, drawGravityArrow: drawGravityArrow,
  drawCompass: drawCompass
};
})();
