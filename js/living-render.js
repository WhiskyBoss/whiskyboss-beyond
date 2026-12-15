/* Copyright © WhiskyBoss, All Rights Reserved. WhiskyBoss Beyond — The Living Site.
   Canvas renderer: the creature's form and colors derive from WB.soul.dna via
   living-logic derivePhenotype. Degrades gracefully without a 2D context. */
(function (g) {
  'use strict';
  var WB = g.WB = g.WB || {};
  var L = function () { return WB.logic && WB.logic.living; };

  function hsl(h, s, l, a) {
    return 'hsla(' + ((h % 360) + 360) % 360 + ',' + Math.max(0, Math.min(100, s)) + '%,' +
      Math.max(0, Math.min(100, l)) + '%,' + (a == null ? 1 : a) + ')';
  }
  function hash01(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function ellipse(ctx, x, y, rx, ry, rot) {
    ctx.beginPath();
    if (ctx.ellipse) ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, Math.PI * 2);
    else ctx.arc(x, y, Math.max(0.1, (rx + ry) / 2), 0, Math.PI * 2);
    ctx.fill();
  }

  /* Particles: hearts on pet/feed, sparkles on evolve/mutate, Zzz handled in draw. */
  function spawnParticles(list, kind, x, y, n) {
    list = list || [];
    for (var i = 0; i < (n || 10); i++) {
      list.push({ kind: kind, x: x + (Math.random() - 0.5) * 90, y: y + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 0.7, vy: -0.5 - Math.random() * 1.1,
        life: 1, decay: 0.008 + Math.random() * 0.014, size: 5 + Math.random() * 9,
        hue: kind === 'heart' ? 340 : kind === 'sparkle' ? 48 : 150 });
    }
    return list.slice(-160);
  }
  function stepParticles(ctx, list) {
    if (!ctx || !list) return list || [];
    var out = [];
    list.forEach(function (p) {
      p.x += p.vx; p.y += p.vy; p.vy -= 0.004; p.life -= p.decay;
      if (p.life <= 0) return;
      out.push(p);
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.fillStyle = hsl(p.hue, 85, 65);
      if (p.kind === 'heart') {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y + p.size * 0.55);
        ctx.bezierCurveTo(p.x - p.size, p.y - p.size * 0.25, p.x - p.size * 0.35, p.y - p.size, p.x, p.y - p.size * 0.35);
        ctx.bezierCurveTo(p.x + p.size * 0.35, p.y - p.size, p.x + p.size, p.y - p.size * 0.25, p.x, p.y + p.size * 0.55);
        ctx.fill();
      } else {
        ctx.beginPath();
        for (var i = 0; i < 8; i++) {
          var ang = i * Math.PI / 4, r = i % 2 ? p.size * 0.32 : p.size;
          var px = p.x + Math.cos(ang) * r, py = p.y + Math.sin(ang) * r;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    });
    return out;
  }

  function drawSky(ctx, w, h, state, biome) {
    var hour = state ? state.hour : 10;
    var dayness = Math.max(0, Math.min(1, Math.sin((hour - 6) / 12 * Math.PI)));
    var biomeHue = biome ? biome.hue : 140;
    var grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, hsl(222 - dayness * 8, 55 - dayness * 12, 12 + dayness * 52));
    grad.addColorStop(0.62, hsl(biomeHue, 42, 20 + dayness * 38));
    grad.addColorStop(1, hsl(biomeHue, 48, 16 + dayness * 26));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    /* Stars at night. */
    if (dayness < 0.45) {
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (var i = 0; i < 70; i++) {
        var sx = hash01(i * 3 + 1) * w, sy = hash01(i * 7 + 2) * h * 0.55;
        ctx.globalAlpha = (0.45 - dayness) * (0.4 + hash01(i) * 0.6);
        ctx.fillRect(sx, sy, 1.6, 1.6);
      }
      ctx.globalAlpha = 1;
    }
    /* Sun / moon arc. */
    var ang = (hour - 6) / 12 * Math.PI;
    var cx = w * (0.12 + 0.76 * ((hour % 24) / 24)), cy = h * 0.52 - Math.sin(ang) * h * 0.38;
    if (hour >= 6 && hour <= 19) {
      ctx.fillStyle = hsl(46, 95, 68);
      ellipse(ctx, cx, cy, 24, 24);
      ctx.fillStyle = hsl(46, 95, 68, 0.22);
      ellipse(ctx, cx, cy, 42, 42);
    } else {
      var mx = w * 0.8, my = h * 0.18;
      ctx.fillStyle = hsl(52, 40, 88);
      ellipse(ctx, mx, my, 19, 19);
      ctx.fillStyle = hsl(222, 45, 16);
      ellipse(ctx, mx + 8, my - 5, 16, 16);
    }
    /* Distant hills. */
    for (var layer = 0; layer < 3; layer++) {
      ctx.fillStyle = hsl(biomeHue + layer * 14, 38, 15 + dayness * 20 + layer * 6, 0.85);
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (var x = 0; x <= w; x += 18) {
        var y = h * (0.58 + layer * 0.1) + Math.sin(x * 0.008 + layer * 2.4) * h * 0.045 +
          Math.sin(x * 0.023 + layer) * h * 0.018;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    }
    return dayness;
  }

  function drawHabitat(ctx, w, h, state, t) {
    var groundY = h * 0.86;
    ctx.fillStyle = hsl(96, 34, 24);
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.lineTo(0, groundY);
    for (var x = 0; x <= w; x += 24) ctx.lineTo(x, groundY + Math.sin(x * 0.012) * 7);
    ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    /* Plants & ecosystem life: one glyph cluster per living eco species. */
    var pops = state && state.eco ? state.eco.pops : {};
    var ids = Object.keys(pops).filter(function (id) { return pops[id] > 0; }).slice(0, 42);
    ids.forEach(function (id, i) {
      var e = L() ? L().byId(id) : null;
      if (!e) return;
      var px = 18 + hash01(i * 13 + id.length) * (w - 36);
      var py = groundY + 8 + hash01(i * 29) * (h - groundY - 18);
      var scale = Math.max(0.35, Math.min(1.5, Math.sqrt(pops[id]) / 16));
      var sway = Math.sin(t * 0.0012 + i * 1.7) * 2.2;
      if (e.role === 'plant' || e.role === 'fungus' || e.role === 'seed-disperser') {
        ctx.strokeStyle = hsl(e.role === 'fungus' ? 28 : 118, 45, 34);
        ctx.lineWidth = 2.4 * scale;
        ctx.beginPath(); ctx.moveTo(px, py);
        ctx.quadraticCurveTo(px + sway, py - 14 * scale, px + sway * 1.6, py - 26 * scale); ctx.stroke();
        ctx.fillStyle = hsl(e.role === 'fungus' ? 16 : 128, 58, 46);
        ellipse(ctx, px + sway * 1.6, py - 29 * scale, 7 * scale, 5 * scale);
        ellipse(ctx, px + sway - 6 * scale, py - 18 * scale, 5 * scale, 3.4 * scale, -0.6);
        ellipse(ctx, px + sway + 6 * scale, py - 20 * scale, 5 * scale, 3.4 * scale, 0.6);
      } else if (e.role === 'pollinator') {
        var fx = px + Math.sin(t * 0.002 + i * 3) * 26, fy = py - 46 * scale + Math.cos(t * 0.003 + i) * 10;
        ctx.fillStyle = hsl(48, 85, 60);
        ellipse(ctx, fx, fy, 4.5, 3.4);
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ellipse(ctx, fx - 4, fy - 4, 5, 2.6, -0.7);
        ellipse(ctx, fx + 4, fy - 4, 5, 2.6, 0.7);
      } else if (e.role === 'aquatic') {
        ctx.strokeStyle = hsl(196, 70, 58, 0.8); ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(px, py, 8 * scale + Math.sin(t * 0.003 + i) * 2, 0, Math.PI * 2); ctx.stroke();
      } else {
        /* Small critters: herbivores, predators, helpers as simple bodies. */
        var hop = Math.abs(Math.sin(t * 0.004 + i * 2.3)) * (e.role === 'predator' ? 2 : 5);
        ctx.fillStyle = hsl(e.role === 'predator' ? 8 : e.role === 'herbivore' ? 36 : 200, 42, 46);
        ellipse(ctx, px, py - 5 * scale - hop, 8 * scale, 5.4 * scale);
        ellipse(ctx, px + 8 * scale, py - 9 * scale - hop, 4 * scale, 3.6 * scale);
        ctx.fillStyle = 'rgba(20,16,12,0.9)';
        ellipse(ctx, px + 9.5 * scale, py - 10 * scale - hop, 1.1, 1.1);
      }
    });
    /* Weather: rain streaks when the day's weather is wet. */
    var weather = L() && state ? L().weatherForDay(state.ageDays, state.biomeId) : null;
    if (weather && weather.rain > 0.55) {
      ctx.strokeStyle = 'rgba(170,205,255,0.5)'; ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (var r = 0; r < 56; r++) {
        var rx = (hash01(r * 7) * w + t * 0.06) % w;
        var ry = (hash01(r * 11) * h + t * 0.32) % h;
        ctx.moveTo(rx, ry); ctx.lineTo(rx - 3, ry + 11);
      }
      ctx.stroke();
    }
    return groundY;
  }

  function drawPattern(ctx, pheno, cx, cy, rx, ry, t) {
    ctx.save();
    ctx.beginPath();
    if (ctx.ellipse) ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); else ctx.arc(cx, cy, rx, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = hsl(pheno.accentHue, Math.min(88, pheno.sat + 14), Math.max(22, pheno.light - 13), 0.55);
    var i, px, py;
    if (pheno.pattern === 'stripes' || pheno.pattern === 'bands') {
      for (i = -3; i <= 3; i++) {
        ctx.save(); ctx.translate(cx + i * rx * 0.3, cy); ctx.rotate(0.24);
        ctx.fillRect(-rx * 0.07, -ry * 1.2, rx * 0.14, ry * 2.4); ctx.restore();
      }
    } else if (pheno.pattern === 'rings' || pheno.pattern === 'rosettes') {
      for (i = 0; i < 7; i++) {
        px = cx + (hash01(i * 17 + pheno.spotCount) - 0.5) * rx * 1.5;
        py = cy + (hash01(i * 23 + 4) - 0.5) * ry * 1.4;
        ctx.strokeStyle = hsl(pheno.accentHue, 70, 34, 0.6); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(px, py, 6 + hash01(i) * 11, 0, Math.PI * 2); ctx.stroke();
      }
    } else if (pheno.pattern === 'gradient') {
      var grad = ctx.createLinearGradient(cx, cy - ry, cx, cy + ry);
      grad.addColorStop(0, hsl(pheno.accentHue, pheno.sat, pheno.light - 8, 0.75));
      grad.addColorStop(1, hsl(pheno.hue, pheno.sat, pheno.light + 14, 0.1));
      ctx.fillStyle = grad; ctx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
    } else if (pheno.pattern !== 'plain') {
      var n = pheno.pattern === 'speckles' || pheno.pattern === 'constellation' ? pheno.spotCount + 22 : pheno.spotCount;
      for (i = 0; i < n; i++) {
        px = cx + (hash01(i * 31 + pheno.spotCount) - 0.5) * rx * 1.72;
        py = cy + (hash01(i * 41 + 9) - 0.5) * ry * 1.62;
        var r = pheno.pattern === 'speckles' ? 2.2 : 4 + hash01(i * 7) * 8;
        if (pheno.pattern === 'constellation') ctx.fillStyle = 'rgba(255,246,200,0.9)';
        ellipse(ctx, px, py, r, r * 0.82);
      }
    }
    ctx.restore();
  }

  function drawAppendage(ctx, pheno, cx, cy, rx, ry, t, mood) {
    var sway = Math.sin(t * 0.0022) * 0.06 - pheno.droop * 0.35;
    var dark = hsl(pheno.hue, pheno.sat, Math.max(18, pheno.light - 18));
    var accent = hsl(pheno.accentHue, Math.min(90, pheno.sat + 16), pheno.light + 4);
    ctx.save();
    if (pheno.appendage === 'ears') {
      [-1, 1].forEach(function (side) {
        ctx.save(); ctx.translate(cx + side * rx * 0.52, cy - ry * 0.78); ctx.rotate(side * (0.42 + sway));
        ctx.fillStyle = dark;
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(side * rx * 0.16, -ry * 0.62 * pheno.earSize, side * rx * 0.05, -ry * 0.95 * pheno.earSize);
        ctx.quadraticCurveTo(-side * rx * 0.2, -ry * 0.55 * pheno.earSize, 0, 0); ctx.fill();
        ctx.fillStyle = hsl(340, 62, 76, 0.85);
        ellipse(ctx, side * rx * 0.02, -ry * 0.42 * pheno.earSize, rx * 0.07, ry * 0.24 * pheno.earSize, side * 0.2);
        ctx.restore();
      });
    } else if (pheno.appendage === 'horns' || pheno.appendage === 'antlers') {
      [-1, 1].forEach(function (side) {
        ctx.strokeStyle = hsl(38, 34, 72 - pheno.droop * 18);
        ctx.lineWidth = Math.max(3, rx * 0.07); ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx + side * rx * 0.44, cy - ry * 0.82);
        ctx.quadraticCurveTo(cx + side * rx * 0.78, cy - ry * 1.18, cx + side * rx * 0.62, cy - ry * 1.42);
        ctx.stroke();
        if (pheno.appendage === 'antlers') {
          ctx.lineWidth = Math.max(2, rx * 0.045);
          ctx.beginPath();
          ctx.moveTo(cx + side * rx * 0.68, cy - ry * 1.12);
          ctx.lineTo(cx + side * rx * 0.98, cy - ry * 1.3);
          ctx.moveTo(cx + side * rx * 0.64, cy - ry * 1.3);
          ctx.lineTo(cx + side * rx * 0.9, cy - ry * 1.52);
          ctx.stroke();
        }
      });
    } else if (pheno.appendage === 'antennae') {
      [-1, 1].forEach(function (side) {
        var tipX = cx + side * rx * 0.58 + Math.sin(t * 0.003 + side) * 5;
        var tipY = cy - ry * 1.5 + pheno.droop * ry * 0.4;
        ctx.strokeStyle = dark; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(cx + side * rx * 0.3, cy - ry * 0.86);
        ctx.quadraticCurveTo(cx + side * rx * 0.62, cy - ry * 1.24, tipX, tipY); ctx.stroke();
        ctx.fillStyle = accent; ellipse(ctx, tipX, tipY, 6.5, 6.5);
        ctx.fillStyle = hsl(pheno.accentHue, 90, 72, 0.35); ellipse(ctx, tipX, tipY, 12, 12);
      });
    } else if (pheno.appendage === 'wings') {
      [-1, 1].forEach(function (side) {
        var flap = Math.sin(t * 0.006) * 0.24 * (mood > 55 ? 1 : 0.35) + pheno.droop * 0.5;
        ctx.save(); ctx.translate(cx + side * rx * 0.72, cy - ry * 0.28); ctx.rotate(side * (-0.5 - flap));
        ctx.fillStyle = hsl(pheno.accentHue, pheno.sat, pheno.light + 12, 0.88);
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(side * rx * 1.05, -ry * 0.72, side * rx * 1.28, -ry * 0.1);
        ctx.quadraticCurveTo(side * rx * 0.72, ry * 0.28, 0, ry * 0.3);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = hsl(pheno.accentHue, pheno.sat, pheno.light - 14, 0.7); ctx.lineWidth = 2;
        for (var f = 1; f <= 3; f++) {
          ctx.beginPath(); ctx.moveTo(0, ry * 0.08 * f);
          ctx.quadraticCurveTo(side * rx * 0.6, -ry * 0.3, side * rx * (0.72 + f * 0.16), -ry * (0.34 - f * 0.1));
          ctx.stroke();
        }
        ctx.restore();
      });
    } else if (pheno.appendage === 'fins') {
      [-1, 1].forEach(function (side) {
        ctx.save(); ctx.translate(cx + side * rx * 0.88, cy + ry * 0.12);
        ctx.rotate(side * (0.7 + Math.sin(t * 0.004) * 0.18));
        ctx.fillStyle = hsl(pheno.accentHue, pheno.sat, pheno.light + 8, 0.9);
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(side * rx * 0.55, -ry * 0.3, side * rx * 0.66, ry * 0.22);
        ctx.quadraticCurveTo(side * rx * 0.3, ry * 0.42, 0, ry * 0.26);
        ctx.closePath(); ctx.fill(); ctx.restore();
      });
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.moveTo(cx - rx * 0.2, cy - ry * 0.92);
      ctx.quadraticCurveTo(cx, cy - ry * 1.34, cx + rx * 0.24, cy - ry * 0.9);
      ctx.quadraticCurveTo(cx, cy - ry * 0.76, cx - rx * 0.2, cy - ry * 0.92); ctx.fill();
    } else if (pheno.appendage === 'crest' || pheno.appendage === 'frill' || pheno.appendage === 'spines') {
      var count = pheno.appendage === 'spines' ? 7 : 5;
      for (var i = 0; i < count; i++) {
        var frac = i / (count - 1), ang = Math.PI * (0.98 - frac * 0.96);
        var bx = cx + Math.cos(ang) * rx * 0.86, by = cy - Math.sin(ang) * ry * 0.9;
        var len = ry * (0.34 + Math.sin(frac * Math.PI) * 0.3) * (1 - pheno.droop * 0.45);
        ctx.fillStyle = i % 2 ? accent : dark;
        ctx.beginPath();
        ctx.moveTo(bx - rx * 0.09, by + 3);
        ctx.lineTo(bx + Math.cos(ang) * len * 0.45, by - len);
        ctx.lineTo(bx + rx * 0.09, by + 3);
        ctx.closePath(); ctx.fill();
      }
    } else if (pheno.appendage === 'whiskers') {
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.7;
      [-1, 1].forEach(function (side) {
        for (var wI = 0; wI < 3; wI++) {
          ctx.beginPath();
          ctx.moveTo(cx + side * rx * 0.34, cy + ry * (0.18 + wI * 0.09));
          ctx.quadraticCurveTo(cx + side * rx * 0.95, cy + ry * (0.05 + wI * 0.13) + sway * 22,
            cx + side * rx * 1.3, cy + ry * (-0.02 + wI * 0.16));
          ctx.stroke();
        }
      });
      /* Small round ears accompany whiskers. */
      [-1, 1].forEach(function (side) {
        ctx.fillStyle = dark;
        ellipse(ctx, cx + side * rx * 0.55, cy - ry * 0.8, rx * 0.2, ry * 0.24, side * 0.4);
      });
    } else if (pheno.appendage === 'tail-plume') {
      for (var p = 0; p < 5; p++) {
        var pAng = -0.9 + p * 0.42 + Math.sin(t * 0.002 + p) * 0.05;
        ctx.strokeStyle = hsl(pheno.accentHue + p * 16, 78, 56, 0.9);
        ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx - rx * 0.8, cy + ry * 0.2);
        ctx.quadraticCurveTo(cx - rx * 1.5, cy + Math.sin(pAng) * ry * 0.8,
          cx - rx * 1.95, cy + Math.sin(pAng) * ry * 1.5 + pheno.droop * 26);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  /* Main creature draw. opts: {particles, pointer:{x,y}, message} */
  function drawCreature(ctx, w, h, state, pheno, t, opts) {
    if (!ctx || !state || !pheno) return null;
    opts = opts || {}; t = t || 0;
    var biome = L() ? L().biomeOf(state) : null;
    drawSky(ctx, w, h, state, biome);
    var groundY = drawHabitat(ctx, w, h, state, t);
    var stats = state.stats || {};
    var mood = stats.mood == null ? 60 : stats.mood;
    var bounce = state.asleep || state.dormant ? 0 : Math.abs(Math.sin(t * 0.0032)) * (mood > 62 ? 9 : 3.5);
    var breath = 1 + Math.sin(t * 0.0024) * 0.022;
    var baseR = Math.min(w, h) * 0.21 * (0.55 + pheno.scale * 0.52);
    var rx = baseR * pheno.roundness * breath;
    var ry = baseR * (2 - pheno.roundness * 0.72) * (state.dormant ? 0.72 : 1) / breath;
    var cx = w / 2, cy = groundY - ry * 0.92 - bounce;
    /* Glow aura for transcendent / luminous forms. */
    if (pheno.glow > 0.04) {
      var glow = ctx.createRadialGradient(cx, cy, rx * 0.3, cx, cy, rx * 2.3);
      glow.addColorStop(0, hsl(pheno.accentHue, 90, 70, pheno.glow * 0.5));
      glow.addColorStop(1, hsl(pheno.accentHue, 90, 70, 0));
      ctx.fillStyle = glow;
      ellipse(ctx, cx, cy, rx * 2.3, ry * 2.1);
    }
    /* Shadow. */
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ellipse(ctx, cx, groundY + 10, rx * (1.02 - bounce / 90), ry * 0.17);
    /* Tail behind body. */
    ctx.strokeStyle = hsl(pheno.hue, pheno.sat, pheno.light - 10);
    ctx.lineWidth = Math.max(5, rx * 0.16); ctx.lineCap = 'round';
    var wag = Math.sin(t * (mood > 60 ? 0.009 : 0.003)) * (mood > 45 ? 16 : 4);
    ctx.beginPath();
    ctx.moveTo(cx - rx * 0.82, cy + ry * 0.42);
    ctx.quadraticCurveTo(cx - rx * (1.15 + pheno.tailLength * 0.4), cy + ry * 0.5 + wag,
      cx - rx * (1.25 + pheno.tailLength * 0.65), cy - ry * 0.08 + wag + pheno.droop * 30);
    ctx.stroke();
    ctx.fillStyle = hsl(pheno.accentHue, pheno.sat, pheno.light + 8);
    ellipse(ctx, cx - rx * (1.25 + pheno.tailLength * 0.65), cy - ry * 0.08 + wag + pheno.droop * 30, rx * 0.15, ry * 0.15);
    /* Legs / feet. */
    var legs = pheno.legs || 0;
    ctx.fillStyle = hsl(pheno.hue, pheno.sat, Math.max(18, pheno.light - 16));
    if (legs === 0) {
      ellipse(ctx, cx, cy + ry * 0.88, rx * 0.94, ry * 0.3);
    } else {
      var positions = legs === 2 ? [-0.42, 0.42] : legs === 6 ? [-0.72, -0.3, 0.12, 0.52, -0.5, 0.34] : [-0.62, -0.24, 0.24, 0.62];
      positions.forEach(function (frac, i) {
        var lift = state.asleep ? 0 : Math.max(0, Math.sin(t * 0.006 + i * 1.9)) * (mood > 62 ? 5 : 1.6);
        ellipse(ctx, cx + frac * rx, cy + ry * 0.94 - lift, rx * 0.19, ry * 0.24);
      });
    }
    /* Body. */
    var bodyGrad = ctx.createRadialGradient(cx - rx * 0.35, cy - ry * 0.45, rx * 0.2, cx, cy, rx * 1.35);
    bodyGrad.addColorStop(0, hsl(pheno.hue, pheno.sat, Math.min(82, pheno.light + 17)));
    bodyGrad.addColorStop(0.65, hsl(pheno.hue, pheno.sat, pheno.light));
    bodyGrad.addColorStop(1, hsl(pheno.hue, pheno.sat, Math.max(16, pheno.light - 17)));
    ctx.fillStyle = bodyGrad;
    ellipse(ctx, cx, cy, rx, ry);
    drawPattern(ctx, pheno, cx, cy, rx, ry, t);
    /* Belly. */
    ctx.fillStyle = hsl(pheno.bellyHue, Math.max(14, pheno.sat - 16), Math.min(88, pheno.light + 24), 0.92);
    ellipse(ctx, cx, cy + ry * 0.42, rx * 0.55, ry * 0.48);
    /* Appendages above body, then face. */
    drawAppendage(ctx, pheno, cx, cy - ry * 0.18, rx * (0.72 + pheno.headSize), ry * (0.72 + pheno.headSize), t, mood);
    var faceY = cy - ry * 0.22 + pheno.droop * ry * 0.22;
    var blink = state.asleep || state.dormant || (t % 3400) < 130;
    var lookX = 0, lookY = 0;
    if (opts.pointer) {
      lookX = Math.max(-1, Math.min(1, (opts.pointer.x - cx) / (w * 0.4))) * rx * 0.07;
      lookY = Math.max(-1, Math.min(1, (opts.pointer.y - cy) / (h * 0.4))) * ry * 0.06;
    }
    var eyeOffsets = pheno.eyes === 1 ? [0] : pheno.eyes === 3 ? [-0.42, 0, 0.42] :
      pheno.eyes === 4 ? [-0.52, -0.18, 0.18, 0.52] : [-0.34, 0.34];
    eyeOffsets.forEach(function (frac, i) {
      var ex = cx + frac * rx, ey = faceY - (pheno.eyes === 3 && i === 1 ? ry * 0.24 : 0);
      var er = rx * (pheno.eyes > 2 ? 0.105 : 0.14);
      if (blink) {
        ctx.strokeStyle = 'rgba(28,20,16,0.92)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(ex - er, ey); ctx.quadraticCurveTo(ex, ey + er * 0.55, ex + er, ey); ctx.stroke();
      } else {
        ctx.fillStyle = '#fffdf8'; ellipse(ctx, ex, ey, er, er * 1.14);
        ctx.fillStyle = hsl(pheno.accentHue, 72, 30);
        ellipse(ctx, ex + lookX, ey + lookY, er * 0.56, er * 0.66);
        ctx.fillStyle = '#17120e';
        ellipse(ctx, ex + lookX, ey + lookY, er * 0.3, er * 0.4);
        ctx.fillStyle = 'rgba(255,255,255,0.95)';
        ellipse(ctx, ex + lookX - er * 0.18, ey + lookY - er * 0.24, er * 0.16, er * 0.16);
      }
    });
    /* Cheeks, nose, mouth by mood. */
    ctx.fillStyle = hsl(342, 72, 72, mood > 42 ? 0.55 : 0.22);
    ellipse(ctx, cx - rx * 0.56, faceY + ry * 0.2, rx * 0.14, ry * 0.09);
    ellipse(ctx, cx + rx * 0.56, faceY + ry * 0.2, rx * 0.14, ry * 0.09);
    ctx.fillStyle = hsl(342, 48, 46);
    ellipse(ctx, cx, faceY + ry * 0.13, rx * 0.075, ry * 0.055);
    ctx.strokeStyle = 'rgba(40,26,20,0.92)'; ctx.lineWidth = Math.max(2.2, rx * 0.032); ctx.lineCap = 'round';
    ctx.beginPath();
    if (state.asleep || state.dormant) {
      ctx.arc(cx, faceY + ry * 0.3, rx * 0.09, 0.15 * Math.PI, 0.85 * Math.PI);
    } else if (mood >= 62) {
      ctx.arc(cx, faceY + ry * 0.16, rx * 0.24, 0.12 * Math.PI, 0.88 * Math.PI);
    } else if (mood >= 38) {
      ctx.moveTo(cx - rx * 0.13, faceY + ry * 0.31);
      ctx.quadraticCurveTo(cx, faceY + ry * 0.36, cx + rx * 0.13, faceY + ry * 0.31);
    } else {
      ctx.arc(cx, faceY + ry * 0.48, rx * 0.17, 1.15 * Math.PI, 1.85 * Math.PI);
    }
    ctx.stroke();
    /* Hunger / illness / sleep indicators. */
    ctx.font = '700 ' + Math.max(15, rx * 0.24) + 'px system-ui, sans-serif';
    ctx.textAlign = 'center';
    if (state.asleep) {
      ctx.fillStyle = 'rgba(230,238,255,0.92)';
      for (var z = 0; z < 3; z++) {
        var zPhase = (t * 0.00045 + z * 0.33) % 1;
        ctx.globalAlpha = 1 - zPhase;
        ctx.fillText('Z', cx + rx * 0.72 + zPhase * 26, faceY - ry * 0.5 - zPhase * 52);
      }
      ctx.globalAlpha = 1;
    } else if (stats.satiety != null && stats.satiety < 22) {
      ctx.fillStyle = 'rgba(255,244,214,0.96)';
      ctx.fillText('…hungry', cx + rx * 0.9, faceY - ry * 0.62 + Math.sin(t * 0.004) * 3);
    } else if (state.illness) {
      ctx.fillStyle = 'rgba(255,220,220,0.96)';
      ctx.fillText('✚', cx + rx * 0.86, faceY - ry * 0.6 + Math.sin(t * 0.004) * 3);
    }
    if (opts.particles) opts.particles = stepParticles(ctx, opts.particles);
    return { cx: cx, cy: cy, rx: rx, ry: ry, groundY: groundY, particles: opts.particles || [] };
  }

  /* Ecosystem role bars on a small canvas. */
  function drawEcosystemChart(ctx, w, h, summary) {
    if (!ctx || !summary) return;
    ctx.clearRect(0, 0, w, h);
    var roles = Object.keys(summary.byRole).sort(function (a, b) { return summary.byRole[b] - summary.byRole[a]; });
    var max = Math.max.apply(null, roles.map(function (r) { return summary.byRole[r]; }).concat([1]));
    var rowH = Math.max(13, Math.min(22, (h - 8) / Math.max(1, roles.length)));
    ctx.font = '11px system-ui, sans-serif'; ctx.textAlign = 'left';
    roles.forEach(function (role, i) {
      var y = 6 + i * rowH, val = summary.byRole[role];
      ctx.fillStyle = 'rgba(127,127,127,0.9)';
      ctx.fillText(role, 4, y + rowH - 4);
      ctx.fillStyle = hsl(90 + i * 27, 58, 48);
      var barW = (w - 148) * (val / max);
      ctx.fillRect(104, y + 2, Math.max(2, barW), rowH - 6);
      ctx.fillStyle = 'rgba(127,127,127,0.95)';
      ctx.fillText(String(Math.round(val)), 108 + barW, y + rowH - 4);
    });
  }

  WB.livingRender = { hsl: hsl, spawnParticles: spawnParticles, stepParticles: stepParticles,
    drawCreature: drawCreature, drawEcosystemChart: drawEcosystemChart };
})(typeof window !== 'undefined' ? window : globalThis);
