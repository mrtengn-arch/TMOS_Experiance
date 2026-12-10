/* TripMate Ride Play Elite — Hibrit ana ekran çizim motoru (cihaz kodundan taşındı: tm_hybrid.inc render_home_hybrid)
   Ekran 1560x720. Çizim kuralları cihaz kodundaki ile aynıdır. */
(function (G) {
  'use strict';
  var W = 1560, H = 720;

  /* ---------- renk yardımcıları (0xRRGGBB tam sayı) ---------- */
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function shade(c, d) {
    var r = clamp(((c >> 16) & 255) + d, 0, 255), g = clamp(((c >> 8) & 255) + d, 0, 255), b = clamp((c & 255) + d, 0, 255);
    return (r << 16) | (g << 8) | b;
  }
  function mix(a, b, pct) { /* a'nın yüzdesi pct */
    var r = (((a >> 16) & 255) * pct + ((b >> 16) & 255) * (100 - pct)) / 100 | 0,
        g = (((a >> 8) & 255) * pct + ((b >> 8) & 255) * (100 - pct)) / 100 | 0,
        bb = ((a & 255) * pct + (b & 255) * (100 - pct)) / 100 | 0;
    return (r << 16) | (g << 8) | bb;
  }
  function lum(c) { return (((c >> 16) & 255) * 30 + ((c >> 8) & 255) * 59 + (c & 255) * 11) / 100 | 0; }
  function css(c, a) {
    var r = (c >> 16) & 255, g = (c >> 8) & 255, b = c & 255;
    return a === undefined || a >= 1 ? 'rgb(' + r + ',' + g + ',' + b + ')' : 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }

  /* ---------- palet (theme_build) ---------- */
  var ACC_N = [ /* accent, accent_text, on_accent, chip */
    [0xFF8C00, 0xFFA238, 0x0A0A0A, 0x2A1C0A], [0x00D7FF, 0x3FE0FF, 0x00141A, 0x06272F], [0xFF4D4D, 0xFF7A7A, 0x0A0A0A, 0x2E0E0E],
    [0xFF4FA3, 0xFF7DBB, 0x0A0A0A, 0x2E0C1E], [0xB072FF, 0xC69BFF, 0x0A0A0A, 0x1E1233], [0x22FF7A, 0x5CFF9C, 0x03140A, 0x0A2B16],
    [0xFFD60A, 0xFFE04D, 0x0A0A0A, 0x2A2404], [0x3D8BFF, 0x7AB0FF, 0x04101F, 0x0C1C36], [0x14D6B4, 0x4DE6CB, 0x03140F, 0x062B24],
    [0xB6F23C, 0xCBF76E, 0x0C1402, 0x1B2606], [0xB4BCC8, 0xF1F3F6, 0x0A0D12, 0x262C36], [0xD98A55, 0xE9A678, 0x0A0A0A, 0x2B1A0F]];
  var ACC_D = [
    [0xE57A00, 0xA35400, 0x07090C, 0xFFEBD2], [0x00809D, 0x006A82, 0xFFFFFF, 0xD5F1F7], [0xD32F2F, 0xB71C1C, 0xFFFFFF, 0xFDE2E2],
    [0xD81B78, 0xAD1457, 0xFFFFFF, 0xFCE1EF], [0x7B3FE4, 0x5E2CB8, 0xFFFFFF, 0xECE2FB], [0x22B455, 0x15803D, 0xFFFFFF, 0xD8F7E2],
    [0xC79A00, 0x7A5C00, 0x07090C, 0xFFF1BF], [0x1F66D6, 0x1450A8, 0xFFFFFF, 0xD8E6FC], [0x0B9C84, 0x077563, 0xFFFFFF, 0xD3F4ED],
    [0x6FA80E, 0x4A7A06, 0x07090C, 0xE5F4C4], [0x3A414C, 0x0B0D10, 0xFFFFFF, 0xD9DEE4], [0xA8571E, 0x84400F, 0xFFFFFF, 0xF6E1D2]];
  var ACC_NAMES = ['Turuncu', 'Camgöbeği', 'Kırmızı', 'Pembe', 'Mor', 'Yeşil', 'Sarı', 'Mavi', 'Turkuaz', 'Lime', 'Gümüş', 'Bakır'];

  function themeBuild(color, night) {
    var t = { night: night };
    if (night) {
      t.bg = 0x05070A; t.surface = 0x10141A; t.surface2 = 0x181D25; t.fg = 0xFFFFFF; t.mute = 0x9AA4B2; t.line = 0x323B49;
      t.track = 0x232A35; t.dial = 0x0A0D12; t.good = 0x34C759; t.red = 0xFF453A;
      t.bsdF = [0xFFD60A, 0x34C759, 0xFF453A, 0x5A6472]; t.bsdT = [0xFFD60A, 0x34C759, 0xFF6B61, 0x8A94A3]; t.bsdB = [0x221D04, 0x0A2412, 0x2A0C0A, 0x10141A];
    } else {
      t.bg = 0xC3C9D1; t.surface = 0xEEF1F4; t.surface2 = 0xE1E5EA; t.fg = 0x07090C; t.mute = 0x3B4451; t.line = 0x8E98A6;
      t.track = 0xC2C9D2; t.dial = 0xE6EAEE; t.good = 0x178A3A; t.red = 0xD42F24;
      t.bsdF = [0xE0A800, 0x178A3A, 0xC62828, 0xA3ABB6]; t.bsdT = [0x6E5300, 0x146C2E, 0xB3261E, 0x5B6573]; t.bsdB = [0xFFF4CC, 0xDDF3E3, 0xFBE0DE, 0xEEF1F4];
    }
    var a = (night ? ACC_N : ACC_D)[color % 12];
    t.accent = a[0]; t.accentText = a[1]; t.onAccent = a[2]; t.chip = a[3];
    return t;
  }

  /* ---------- varlıklar ---------- */
  var assets = null, iconCache = {};
  function b64(s) { var bin = atob(s), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
  function setAssets(a) {
    assets = a; iconCache = {};
    var l = a.logo, d = b64(l.rgba), c = document.createElement('canvas'); c.width = l.w; c.height = l.h;
    var x = c.getContext('2d'), im = x.createImageData(l.w, l.h); im.data.set(d); x.putImageData(im, 0, 0); a._logoCv = c;
  }
  function maskCanvas(ent, col) {
    var key = ent.k + '|' + col; if (iconCache[key]) return iconCache[key];
    var c = document.createElement('canvas'); c.width = ent.w; c.height = ent.h;
    var x = c.getContext('2d'), im = x.createImageData(ent.w, ent.h), m = ent.m, r = (col >> 16) & 255, g = (col >> 8) & 255, b = col & 255;
    for (var i = 0; i < m.length; i++) { im.data[i * 4] = r; im.data[i * 4 + 1] = g; im.data[i * 4 + 2] = b; im.data[i * 4 + 3] = m[i]; }
    x.putImageData(im, 0, 0); iconCache[key] = c; return c;
  }
  function icEnt(name) {
    var e = assets.icons[name]; if (!e) return null;
    if (!e._m) { e._m = b64(e.a); }
    return { k: name, w: e.w, h: e.h, m: e._m };
  }

  /* ---------- çizim ilkelleri ---------- */
  var ctx, T;
  function rr(x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
  function fillRR(x, y, w, h, r, col, a) { rr(x, y, w, h, r); ctx.fillStyle = css(col, a); ctx.fill(); }
  function fillRect(x, y, w, h, col, a) { ctx.fillStyle = css(col, a); ctx.fillRect(x, y, w, h); }
  function disc(cx, cy, r, col) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.2831853); ctx.fillStyle = css(col); ctx.fill(); }
  function ringStroke(cx, cy, ro, ri, col) {
    ctx.beginPath(); ctx.arc(cx, cy, ro, 0, 6.2831853); ctx.arc(cx, cy, ri, 0, 6.2831853, true);
    ctx.fillStyle = css(col); ctx.fill('evenodd');
  }
  function capsule(ax, ay, bx, by, hw, col) {
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineWidth = hw * 2; ctx.lineCap = 'round';
    ctx.strokeStyle = css(col); ctx.stroke();
  }
  function arc(cx, cy, r, hw, a0, sw, col) { /* derece, saat yönü, yuvarlak uç */
    var d = Math.PI / 180;
    if (sw <= 0.01) { disc(cx + r * Math.cos(a0 * d), cy + r * Math.sin(a0 * d), hw, col); return; }
    ctx.beginPath(); ctx.arc(cx, cy, r, a0 * d, (a0 + sw) * d); ctx.lineWidth = hw * 2; ctx.lineCap = 'round';
    ctx.strokeStyle = typeof col === 'string' || typeof col === 'object' ? col : css(col); ctx.stroke();
  }
  function tri(ax, ay, bx, by, qx, qy, col) {
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(qx, qy); ctx.closePath(); ctx.fillStyle = css(col); ctx.fill();
  }
  function vGrad(y0, y1, top, bot) { var g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, css(top)); g.addColorStop(1, css(bot)); return g; }
  function gradRR(x, y, w, h, r, top, bot) { rr(x, y, w, h, r); ctx.fillStyle = vGrad(y, y + h, top, bot); ctx.fill(); }

  /* tm_card: gölge + gradyan + kenar + üst parlak / alt koyu pah */
  function card(x, y, w, h, r, fill, border, bw) {
    if (!T.night) { fillRR(x, y + 6, w, h, r, 0x1A2230, 26 / 255); fillRR(x, y + 3, w, h, r, 0x1A2230, 40 / 255); }
    else { fillRR(x, y + 7, w, h, r, 0x000000, 70 / 255); fillRR(x, y + 3, w, h, r, 0x000000, 105 / 255); }
    if (bw === 2) bw = 3;
    var bright = lum(fill) > 150;
    gradRR(x, y, w, h, r, shade(fill, T.night ? (bright ? 26 : 15) : 9), shade(fill, T.night ? (bright ? -18 : -11) : -15));
    if (bw > 0) { rr(x + bw / 2, y + bw / 2, w - bw, h - bw, Math.max(r - bw / 2, 0)); ctx.lineWidth = bw; ctx.strokeStyle = css(border); ctx.stroke(); }
    if (h >= 24) {
      var hy = y + (bw > 0 ? bw : 0) + 1, by = y + h - (bw > 0 ? bw : 0) - 2;
      fillRect(x + r, hy, w - 2 * r, 1, 0xFFFFFF, (T.night ? (bright ? 85 : 38) : 175) / 255);
      fillRect(x + r, by, w - 2 * r, 1, 0x000000, (T.night ? 70 : 45) / 255);
    }
  }
  function well(x, y, w, h, r, col) {
    gradRR(x, y, w, h, r, shade(col, T.night ? -9 : -12), shade(col, T.night ? 5 : 4));
    if (h >= 12) fillRect(x + r, y + h - 2, w - 2 * r, 1, 0xFFFFFF, (T.night ? 14 : 70) / 255);
  }
  /* hz_conic_ring */
  var PN = [0x6B7686, 0xEEF2F7, 0x7C8696, 0x3A4250, 0x9AA4B2, 0xF4F7FA, 0x5E6877, 0x6B7686];
  var PD = [0xA9B2BF, 0xFFFFFF, 0xB5BDC9, 0x7E8896, 0xC9D0DA, 0xFFFFFF, 0x9AA3B0, 0xA9B2BF];
  function conicRing(cx, cy, ro, ri, night) {
    var pal = night ? PN : PD;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, ro, 0, 6.2831853); ctx.arc(cx, cy, ri, 0, 6.2831853, true); ctx.clip('evenodd');
    var g = ctx.createConicGradient(-290 * Math.PI / 180, cx, cy);
    for (var i = 0; i < 8; i++) g.addColorStop(i / 7, css(pal[i]));
    ctx.fillStyle = g; ctx.fillRect(cx - ro - 2, cy - ro - 2, 2 * ro + 4, 2 * ro + 4);
    ctx.restore();
  }
  /* hz_disc_rad: ışık merkezi (cx, cy-0.18r), yarıçap 1.18r */
  function discRad(cx, cy, r, cin, cout) {
    var g = ctx.createRadialGradient(cx, cy - r * 0.18, 0, cx, cy - r * 0.18, r * 1.18);
    g.addColorStop(0, css(cin)); g.addColorStop(1, css(cout));
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.2831853); ctx.fillStyle = g; ctx.fill();
  }
  function glow(cx, cy, r0, r1, col, amax) {
    var g = ctx.createRadialGradient(cx, cy, r0, cx, cy, r1), N = 12;
    for (var i = 0; i <= N; i++) { var u = i / N, a = (1 - u) * (1 - u) * amax / 255; g.addColorStop(u, css(col, a)); }
    ctx.beginPath(); ctx.arc(cx, cy, r1, 0, 6.2831853); ctx.arc(cx, cy, r0, 0, 6.2831853, true);
    ctx.fillStyle = g; ctx.fill('evenodd');
  }
  function icon(name, x, y, col) {
    var e = icEnt(name); if (!e) return; ctx.drawImage(maskCanvas(e, col), x, y);
  }
  function iconC(name, cx, cy, col) { var e = icEnt(name); if (!e) return; ctx.drawImage(maskCanvas(e, col), cx - (e.w >> 1), cy - (e.h >> 1)); }
  function iconCS(name, cx, cy, col, sc) {
    var e = icEnt(name); if (!e) return; var w = Math.round(e.w * sc), h = Math.round(e.h * sc);
    ctx.imageSmoothingEnabled = true; ctx.drawImage(maskCanvas(e, col), cx - (w >> 1), cy - (h >> 1), w, h);
  }

  /* ---------- yazı ---------- */
  var FONTS = {
    SPD: '600 210px "Saira Condensed"', N100: '600 100px "Saira Condensed"', N52: '600 52px "Saira Condensed"', N80: '600 80px "Saira Condensed"',
    S44: '700 44px "Saira Condensed"', S36: '600 36px "Saira Condensed"',
    B20: '700 20px Barlow', B26: '700 26px Barlow', B30: '700 30px Barlow', B33: '700 33px Barlow', B38: '700 38px Barlow', B40: '700 40px Barlow'
  };
  var FSIZE = { SPD: 210, N100: 100, N80: 80, N52: 52, S44: 44, S36: 36, B20: 20, B26: 26, B30: 30, B33: 33, B38: 38, B40: 40 };
  function tw(f, s, ls) { ctx.font = FONTS[f]; ctx.letterSpacing = (ls || 0) + 'px'; return ctx.measureText(s).width - (ls || 0); }
  function text(f, x, base, s, col, ls) { /* x: sol; dönüş: bitiş x */
    ctx.font = FONTS[f]; ctx.letterSpacing = (ls || 0) + 'px'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = css(col); ctx.fillText(s, x, base); return x + ctx.measureText(s).width - (ls || 0);
  }
  function textC(f, cx, base, s, col, ls) { var w = tw(f, s, ls); text(f, cx - w / 2, base, s, col, ls); }
  function textR(f, rx, base, s, col, ls) { var w = tw(f, s, ls); text(f, rx - w, base, s, col, ls); }
  function tbase(f, cy) { return cy + Math.floor(FSIZE[f] * 0.35 + 0.5); }

  /* ---------- zemin (önbellekli) ---------- */
  var bgCache = {};
  function bgLayer() {
    var key = T.night + '|' + T.bg;
    if (bgCache[key]) return bgCache[key];
    var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d'), keep = ctx; ctx = x;
    var c0 = shade(T.bg, T.night ? 9 : 5), c1 = shade(T.bg, T.night ? -4 : -11);
    x.save(); x.translate(780, 300); x.scale(900, 560);
    var g = x.createRadialGradient(0, 0, 0, 0, 0, 1), N = 16;
    for (var i = 0; i <= N; i++) { var u = i / N, d2 = u * u, t = d2 * (2 - d2); g.addColorStop(u, css(mix(c1, c0, Math.round(t * 100)))); }
    x.fillStyle = g; x.fillRect(-2, -2, 4, 4); x.restore();
    /* ince fırçalanmış doku */
    x.fillStyle = 'rgba(255,255,255,0.012)'; for (var y = 0; y < H; y += 2) x.fillRect(0, y, W, 1);
    /* dağ silüeti */
    var rx = [0, 140, 230, 360, 470, 610, 780, 930, 1060, 1200, 1340, 1450, 1560], ry = [520, 400, 470, 330, 450, 380, 470, 360, 440, 330, 430, 380, 450];
    var mc = shade(T.bg, T.night ? 8 : -10);
    var path = new Path2D(); path.moveTo(0, ry[0]);
    for (var k = 1; k < 13; k++) path.lineTo(rx[k], ry[k]);
    path.lineTo(W, H); path.lineTo(0, H); path.closePath();
    x.save(); x.clip(path);
    var gg = x.createLinearGradient(0, 330, 0, 720); gg.addColorStop(0, css(mc, 70 / 255)); gg.addColorStop(1, css(mc, 0));
    x.fillStyle = gg; x.fillRect(0, 300, W, 420); x.restore();
    ctx = keep; bgCache[key] = c; return c;
  }

  /* ---------- kadran tabanı (önbellekli) ---------- */
  var HZ_ACX = 780, HZ_ACY = 332, HZ_AR = 210, HZ_AHW = 10, HZ_RB = 262;
  var dialCache = {};
  function dialBase() {
    var key = T.night + '|' + T.accent + '|' + T.dial;
    if (dialCache[key]) return dialCache[key];
    var c = document.createElement('canvas'); c.width = 2 * HZ_RB; c.height = 2 * HZ_RB; var x = c.getContext('2d'), keep = ctx; ctx = x;
    x.translate(-(HZ_ACX - HZ_RB), -(HZ_ACY - HZ_RB));
    glow(HZ_ACX, HZ_ACY, 236, HZ_RB, T.accent, T.night ? 110 : 45);
    conicRing(HZ_ACX, HZ_ACY, 237, 226, T.night);
    discRad(HZ_ACX, HZ_ACY, 226, shade(T.dial, T.night ? 14 : 4), shade(T.dial, T.night ? -14 : -16));
    ringStroke(HZ_ACX, HZ_ACY, 225, 222, mix(T.accent, shade(T.dial, -10), T.night ? 70 : 40));
    arc(HZ_ACX, HZ_ACY, HZ_AR, HZ_AHW, 150, 240, T.track);
    for (var i = 0; i <= 8; i++) {
      var a = (150 + 30 * i) * Math.PI / 180;
      capsule(HZ_ACX + (HZ_AR - 40) * Math.cos(a), HZ_ACY + (HZ_AR - 40) * Math.sin(a), HZ_ACX + (HZ_AR - 24) * Math.cos(a), HZ_ACY + (HZ_AR - 24) * Math.sin(a), 1.5, T.mute);
    }
    ctx = keep; dialCache[key] = c; return c;
  }
  function litArc(sw) {
    if (sw <= 0.5) return;
    var d = Math.PI / 180, g = ctx.createConicGradient(150 * d, HZ_ACX, HZ_ACY);
    g.addColorStop(0, css(T.accentText)); g.addColorStop(240 / 360, css(T.accent)); g.addColorStop(1, css(T.accent));
    /* dış parıltı */
    ctx.save(); ctx.shadowColor = css(T.accent, T.night ? 0.55 : 0.3); ctx.shadowBlur = 26;
    arc(HZ_ACX, HZ_ACY, HZ_AR, HZ_AHW, 150, sw, g); ctx.restore();
    arc(HZ_ACX, HZ_ACY, HZ_AR, HZ_AHW, 150, sw, g);
  }

  /* ---------- yan kartlar ---------- */
  function batt(x, y, b) {
    var c = b < 30 ? T.red : (b < 32 ? T.bsdF[0] : T.good), fw = b < 30 ? 6 : (b < 32 ? 14 : 22);
    rr(x + 1, y + 1, 30, 16, 4); ctx.lineWidth = 2; ctx.strokeStyle = css(c); ctx.stroke();
    fillRR(x + 33, y + 6, 4, 6, 2, c); fillRR(x + 4, y + 4, fw, 10, 2, c);
  }
  function tpState(S, i) {
    var p = S.tp[i], low = [1.8, 2.0][i], high = [3.0, 3.2][i], ideal = [2.4, 2.6][i];
    if (!p || p.bar == null) return -1;
    if (p.bar < low || p.bar > high || p.temp >= 50) return 2;
    return Math.abs(p.bar - ideal) > 0.2 ? 1 : 0;
  }

  /* ---------- ana ekran ---------- */
  function renderHome(c, S) {
    ctx = c; T = themeBuild(S.color, S.night);
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (S.round) { rr(0, 0, W, H, S.round); ctx.clip(); }   /* ön cam: hafif yuvarlatılmış köşeler */
    ctx.drawImage(bgLayer(), 0, 0);

    /* üst çubuk */
    var cy = 42, blink = (Math.floor(S.t) % 2) === 0, x = 84;
    disc(x + 10, cy, 10, S.rec ? (blink ? 0xFF3B30 : 0x7A1A15) : T.mute);
    x = text('B30', x + 20 + 18, tbase('B30', cy), 'REC', S.rec ? T.fg : T.mute, 1);
    x += 18; fillRect(x, cy - 14, 2, 28, T.line); x += 2 + 18;
    icon('gps_40', x, cy - 20, S.gps ? T.good : T.mute); x += 58;
    icon('wifi_40', x, cy - 20, S.wifi ? T.fg : T.mute); x += 58;
    icon('bt_40', x, cy - 20, S.cp ? T.accent : T.mute); x += 58;
    icon('sd_40', x, cy - 20, T.fg); x += 58;
    icon('touch_40', x, cy - 20, T.fg);
    textC('N52', 780, tbase('N52', cy) + 2, S.clock, T.fg, 1);

    /* marka */
    var wmE = assets.wordmark; if (!wmE._m) wmE._m = b64(wmE.a);
    var wx = 1433 - wmE.w, bcy = 61;
    ctx.drawImage(maskCanvas({ k: 'wordmark', w: wmE.w, h: wmE.h, m: wmE._m }, T.fg), wx, bcy - 21);
    ctx.drawImage(assets._logoCv, wx - 10 - 50, bcy - 26);

    /* tema rozeti (ay/güneş) */
    var BCX = 520, BCY = 143;
    if (S.mode === 0) {
      discRad(BCX, BCY, 37, shade(T.bg, T.night ? 8 : 4), shade(T.bg, T.night ? -8 : -10));
      for (var k = 0; k < 2; k++) {
        var a0 = -70 + k * 180, sw = 130, r = 37.4, e = (a0 + sw) * Math.PI / 180;
        arc(BCX, BCY, r, 2.5, a0, sw, T.accent);
        var px = BCX + r * Math.cos(e), py = BCY + r * Math.sin(e), tx = -Math.sin(e), ty = Math.cos(e), nx = Math.cos(e), ny = Math.sin(e);
        tri(px + tx * 13, py + ty * 13, px + nx * 9 - tx, py + ny * 9 - ty, px - nx * 9 - tx, py - ny * 9 - ty, T.accent);
      }
    } else {
      discRad(BCX, BCY, 36, shade(T.bg, T.night ? 8 : 4), shade(T.bg, T.night ? -8 : -10));
      conicRing(BCX, BCY, 38, 34, T.night);
    }
    iconCS(T.night ? 'moon_56' : 'sun_44', BCX, BCY, T.accent, 1.32);

    /* mola sayacı */
    var CNT = 1014, tcy = 108 + 31, mn = S.left >= 0 ? String(S.left) : '--';
    var nw = tw('N52', mn, 0), dkw = tw('B26', 'dk', 0), tw2 = nw + 10 + dkw, tx0 = CNT - tw2 / 2;
    discRad(CNT, 113, 65, shade(T.dial, T.night ? 10 : 4), shade(T.dial, T.night ? -12 : -14));
    conicRing(CNT, 113, 67, 63, T.night);
    icon('coffee_56', CNT - 28, tcy - 38 - 56 + 8 + 4, T.accent);
    var ex = text('N52', tx0, tbase('N52', tcy) + 2, mn, S.left >= 0 ? T.fg : T.mute, 0);
    text('B26', ex + 10, tbase('N52', tcy) + 2, 'dk', T.mute, 0);

    /* sol kart: lastik basıncı */
    card(40, 100, 400, 444, 22, T.surface, T.line, 2);
    text('B20', 70, 142, 'LASTİK BASINCI', T.mute, 2);
    var st = [tpState(S, 0), tpState(S, 1)];
    function tpCol(s) { return s === 2 ? T.red : s === 1 ? T.bsdF[0] : s === 0 ? T.good : T.mute; }
    icon('TIRE_FRONT', 100 - 30, 224 - 60, tpCol(st[0]));
    icon('TIRE_REAR', 100 - 37, 418 - 60, tpCol(st[1]));
    for (var i = 0; i < 2; i++) {
      var base = i === 0 ? 260 : 454, p = S.tp[i], valid = st[i] >= 0, alarm = st[i] === 2;
      var v = valid ? (S.psi ? String(Math.round(p.bar * 14.5038)) : p.bar.toFixed(1)) : '--';
      var tc = valid ? p.temp + '°C' : '--°C';
      var e2 = text('N100', 160, base, v, alarm ? T.red : T.fg, 0);
      text('B26', e2 + 8, base - 12, S.psi ? 'psi' : 'bar', T.mute, 0);
      textR('S36', 410, base - 12, tc, valid && p.temp >= 50 ? T.red : T.accentText, 0);
      if (valid && p.batt > 0) batt(410 - 38, base - 4, p.batt);
      var gx = 160, gw = 250, gy = base + 22, tgt = [2.4, 2.6][i], lo_ = [1.8, 2.0][i], hi_ = [3.0, 3.2][i];
      var span = Math.max(tgt - lo_, hi_ - tgt) + 0.5, lo = tgt - span, hi = tgt + span, mid = gx + gw / 2;
      well(gx, gy, gw, 10, 5, T.track);
      if (valid) {
        var bv = clamp(p.bar, lo, hi), mx = Math.floor(gx + (bv - lo) / (hi - lo) * gw), col = tpCol(st[i]);
        var a = Math.min(mx, mid), b = Math.max(mx, mid);
        if (b - a >= 2) fillRR(a, gy, b - a, 10, 5, col);
        fillRect(mid - 1, gy - 6, 3, 22, T.mute);
        capsule(mx, gy - 7, mx, gy + 17, 6.5, T.surface); capsule(mx, gy - 5, mx, gy + 15, 4.5, col);
      } else fillRect(mid - 1, gy - 6, 3, 22, T.mute);
      if (i === 0) fillRect(160, 338, 250, 2, T.line);
    }

    /* orta: hız kadranı */
    var spd = Math.max(0, S.spd);
    ctx.drawImage(dialBase(), HZ_ACX - HZ_RB, HZ_ACY - HZ_RB);
    var sw2 = 240 * Math.min(spd, 160) / 160;
    if (spd > 160) arc(HZ_ACX, HZ_ACY, HZ_AR, HZ_AHW, 150, sw2, S.color === 2 ? T.bsdF[0] : T.red); else litArc(sw2);
    textC('SPD', 780, 360, String(Math.round(spd)), T.fg, -2);
    textC('B26', 780, 400, S.mph ? 'MPH' : 'KM/H', T.mute, 3);
    var dk = String(Math.round(S.todayKm)), nw3 = tw('N52', dk, 0), kw3 = tw('B26', 'km', 0), x3 = 780 - (nw3 + 8 + kw3) / 2;
    textC('B20', 780, 436, 'GÜNLÜK', T.mute, 2);
    var e3 = text('N52', x3, 484, dk, T.accentText, 0); text('B26', e3 + 8, 484, 'km', T.mute, 0);

    /* BSD şeridi */
    var bs = S.bsdState;
    card(452, 490, 180, 78, 18, T.bsdB[bs], T.bsdF[bs], 3);
    icon('bsd_warn_44', 468, 490 + 17, T.bsdF[bs]);
    text('B38', 522, tbase('B38', 529), 'BSD', T.fg, 1);

    /* sağ kart: yön + rakım */
    card(1120, 100, 400, 444, 22, T.surface, T.line, 2);
    text('B20', 1148, 142, 'YÖN', T.mute, 2);
    var hdg = S.hdg, K = 1.70, DCX = 1320, DCY = 250, DR = Math.floor(78 * K);
    discRad(DCX, DCY, DR, shade(T.dial, T.night ? 14 : 4), shade(T.dial, T.night ? -14 : -16));
    conicRing(DCX, DCY, DR, DR - 9, T.night);
    for (var q = 0; q < 12; q++) {
      var bb = q * 30 * Math.PI / 180, r1 = ((q % 3 === 0) ? 62 : 66) * K, r2 = 72 * K;
      capsule(DCX + r1 * Math.sin(bb), DCY - r1 * Math.cos(bb), DCX + r2 * Math.sin(bb), DCY - r2 * Math.cos(bb), 1.8, T.mute);
    }
    var card4 = ['K', 'D', 'G', 'B'];
    for (q = 1; q < 4; q++) {
      var b2 = (q * 90 - hdg) * Math.PI / 180;
      textC('B26', Math.floor(DCX + 46 * K * Math.sin(b2)), tbase('B26', Math.floor(DCY - 46 * K * Math.cos(b2))), card4[q], T.mute, 0);
    }
    var aa = -hdg * Math.PI / 180, ca = Math.cos(aa), sa = Math.sin(aa);
    var tx2 = DCX + 50 * K * sa, ty2 = DCY - 50 * K * ca, rx2 = DCX + 15 * K * ca - 16 * K * sa, ry2 = DCY + 15 * K * sa + 16 * K * ca;
    var mx2 = DCX - 5 * K * sa, my2 = DCY + 5 * K * ca, qx = DCX - 15 * K * ca - 16 * K * sa, qy = DCY - 15 * K * sa + 16 * K * ca;
    var shc = mix(T.dial, 0x000000, 32);
    tri(tx2 + 4, ty2 + 5, rx2 + 4, ry2 + 5, mx2 + 4, my2 + 5, shc); tri(tx2 + 4, ty2 + 5, mx2 + 4, my2 + 5, qx + 4, qy + 5, shc);
    tri(tx2, ty2, rx2, ry2, mx2, my2, shade(T.accent, -38)); tri(tx2, ty2, mx2, my2, qx, qy, T.accent);
    discRad(DCX, DCY, 9, T.fg, shade(T.fg, -60)); disc(DCX, DCY, 4, T.accent);
    fillRect(1148, 392, 344, 2, T.line);
    text('B20', 1148, 432, 'RAKIM', T.mute, 2);
    icon('mountain_34', 1148, 452, T.accent);
    var alt = String(Math.round(S.alt)), ax = text('N52', 1148 + 34 + 12, 488, alt, T.fg, 0);
    ax = text('B26', ax + 10, 488, 'm', T.mute, 0);
    var rx0 = ax + 24, hb = String(Math.round(hdg) % 360), e4 = text('N52', rx0, 488, hb, T.fg, 0);
    ringStroke(e4 + 12, 459, 8, 4, T.fg);
    var dir8 = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];
    text('S36', rx0, 528, dir8[Math.floor((hdg + 22.5) / 45) % 8], T.accentText, 0);

    /* alt tuşlar */
    var lbl = ['KAMERA', 'PARLAKLIK', 'SES', 'RIDE PLAY', 'KAYITLAR', 'AYARLAR'], icn = ['camera_44', 'sun_44', 'volume_44', 'carplay_44', 'playback_44', 'settings_44'];
    for (i = 0; i < 6; i++) {
      var bxp = 120 + i * 224, byp = 576, cpc = (i === 3) && S.cp;
      card(bxp, byp, 200, 118, 20, cpc ? T.accent : T.surface, cpc ? T.accent : T.line, 2);
      iconC(icn[i], bxp + 100, byp + 40, cpc ? T.onAccent : T.accent);
      textC('B20', bxp + 100, byp + 96, lbl[i], cpc ? T.onAccent : T.fg, 1);
    }
    ctx.restore();
  }


  /* ---------- diğer ekranlar için ortak ilkeller ---------- */
  function pill(x, y, w, h, r, col) {
    gradRR(x, y, w, h, r, shade(col, T.night ? 16 : 10), shade(col, -14));
    if (h >= 12) fillRect(x + r, y + 1, w - 2 * r, 1, 0xFFFFFF, (T.night ? 40 : 90) / 255);
  }
  function brand() {
    var wmE = assets.wordmark; if (!wmE._m) wmE._m = b64(wmE.a);
    var wx = 1433 - wmE.w, bcy = 61;
    ctx.drawImage(maskCanvas({ k: 'wordmark', w: wmE.w, h: wmE.h, m: wmE._m }, T.fg), wx, bcy - 21);
    ctx.drawImage(assets._logoCv, wx - 10 - 50, bcy - 26);
  }
  function begin(c, S) {
    ctx = c; T = themeBuild(S.color, S.night);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
    if (S.round) { rr(0, 0, W, H, S.round); ctx.clip(); }
    return T;
  }
  function overlay(c, S) { ctx = c; T = themeBuild(S.color, S.night); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (S.round) { rr(0, 0, W, H, S.round); ctx.clip(); } return T; }
  function end() { ctx.restore(); }
  function bg() { ctx.drawImage(bgLayer(), 0, 0); }
  /* sayfa başlığı: geri tuşu + başlık + marka (tm_page_head) */
  function pageHead(title, ls, noBrand) {
    card(64, 12, 120, 92, 20, T.surface, T.line, 2);
    iconC('back_48', 124, 58, T.fg);
    textC('B40', 780, tbase('B40', 58), title, T.fg, ls == null ? 4 : ls);
    if (!noBrand) brand();
  }
  function setCtx(c, t) { ctx = c; T = t; }
  function pillBtn(x, y, w, h, txt, primary) {
    card(x, y, w, h, h / 2 > 22 ? 22 : h / 2, primary ? T.accent : T.surface2, primary ? T.accent : T.line, 2);
    var f = tw('B26', txt, 2) <= w - 28 ? 'B26' : 'B20';
    textC(f, x + w / 2, tbase(f, y + h / 2), txt, primary ? T.onAccent : T.fg, f === 'B26' ? 2 : 1);
  }
  function banner(bx, by, bw, bh, ic, isc, label, val, pct, seg) {
    var r = bh >= 100 ? 26 : 22;
    card(bx, by, bw, bh, r, T.surface, T.line, 2);
    iconCS(ic, bx + 56, by + bh / 2, T.accent, isc);
    var dvh = bh >= 100 ? 60 : 50; fillRect(bx + 112, by + ((bh - dvh) >> 1), 2, dvh, T.line);
    var tx = bx + 112 + 28, yl = by + (bh >= 100 ? 44 : 34), yv = by + (bh >= 100 ? 94 : 76);
    text('B26', tx, yl, label, T.mute, 2);
    if (seg >= 0) {
      var e = text('B33', tx, yv, '%', T.accentText, 0); text('N52', e + 4, yv, String(pct), T.fg, 0);
      var sx0 = bx + 112 + 230, sx1 = bx + bw - 30, gap = 8, sw = Math.floor((sx1 - sx0 - gap * 9) / 10);
      for (var i = 0; i < 10; i++) { var b2 = sx0 + i * (sw + gap), y2 = by + ((bh - 44) >> 1); if (i < seg) pill(b2, y2, sw, 44, 9, T.accent); else well(b2, y2, sw, 44, 9, T.track); }
    } else text(tw('B33', val, 0) <= bw - 168 ? 'B33' : 'B26', tx, yv, val, T.fg, 0);
  }
  function getT() { return T; }
  function getCtx() { return ctx; }
  var P = { setCtx: setCtx, W: W, H: H, begin: begin, overlay: overlay, end: end, bg: bg, pageHead: pageHead, pillBtn: pillBtn, banner: banner, brand: brand, pill: pill, well: well, card: card,
    fillRR: fillRR, fillRect: fillRect, disc: disc, ringStroke: ringStroke, capsule: capsule, arc: arc, tri: tri, gradRR: gradRR, rr: rr, icon: icon, iconC: iconC, iconCS: iconCS,
    text: text, textC: textC, textR: textR, tw: tw, tbase: tbase, css: css, shade: shade, mix: mix, lum: lum, getT: getT, getCtx: getCtx, FSIZE: FSIZE };

  G.TMEngine = { P: P, W: W, H: H, renderHome: renderHome, setAssets: setAssets, themeBuild: themeBuild, ACC_NAMES: ACC_NAMES, FONTS: FONTS };
})(window);
