/* Deneyim: Ride Play (CarPlay) örnek ekranı + üstte hareketli TM Kokpit şeridi. */
(function (G) {
  'use strict';
  var SC = G.TMScreens, P = G.TMEngine.P, T;
  var APPS = [['Harita', 0x1E88A8, 'map'], ['Müzik', 0xFF375F, 'music'], ['Telefon', 0x34C759, 'phone'], ['Mesajlar', 0x30D158, 'msg'], ['Podcast', 0x9B5CF6, 'pod'], ['Ayarlar', 0x6B7280, 'gear']];
  function glyph(kind, cx, cy, col) {
    var c = P.getCtx(); c.save(); c.fillStyle = c.strokeStyle = '#ffffff'; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 7;
    if (kind === 'music') { c.beginPath(); c.moveTo(cx - 6, cy + 20); c.lineTo(cx - 6, cy - 22); c.lineTo(cx + 22, cy - 28); c.lineTo(cx + 22, cy + 14); c.stroke(); c.beginPath(); c.arc(cx - 14, cy + 22, 9, 0, 6.3); c.arc(cx + 14, cy + 16, 9, 0, 6.3); c.fill(); }
    else if (kind === 'phone') { c.beginPath(); c.moveTo(cx - 20, cy - 14); c.quadraticCurveTo(cx - 24, cy + 18, cx + 14, cy + 22); c.lineTo(cx + 22, cy + 12); c.lineTo(cx + 10, cy + 2); c.lineTo(cx + 2, cy + 8); c.quadraticCurveTo(cx - 8, cy + 4, cx - 12, cy - 6); c.lineTo(cx - 6, cy - 12); c.lineTo(cx - 14, cy - 22); c.closePath(); c.fill(); }
    else if (kind === 'msg') { c.beginPath(); c.ellipse(cx, cy - 2, 28, 22, 0, 0, 6.3); c.fill(); c.beginPath(); c.moveTo(cx - 14, cy + 14); c.lineTo(cx - 24, cy + 30); c.lineTo(cx + 2, cy + 18); c.fill(); }
    else if (kind === 'pod') { c.beginPath(); c.arc(cx, cy - 6, 8, 0, 6.3); c.fill(); c.lineWidth = 6; c.beginPath(); c.arc(cx, cy - 6, 20, 3.6, 5.8); c.stroke(); c.beginPath(); c.moveTo(cx, cy + 4); c.lineTo(cx, cy + 28); c.stroke(); }
    else if (kind === 'gear') { c.beginPath(); c.arc(cx, cy, 18, 0, 6.3); c.stroke(); for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; c.beginPath(); c.moveTo(cx + 24 * Math.cos(a), cy + 24 * Math.sin(a)); c.lineTo(cx + 31 * Math.cos(a), cy + 31 * Math.sin(a)); c.stroke(); } }
    c.restore();
  }
  function appIcon(x, y, s, a) {
    P.fillRR(x, y + 4, s, s, 34, 0x000000, 0.35);
    P.fillRR(x, y, s, s, 34, a[1]);
    var cx = x + s / 2, cy = y + s / 2;
    if (a[2] === 'map') { var ctx = P.getCtx(), lg = G.TM_ASSETS && G.TM_ASSETS._logoCv; if (lg) ctx.drawImage(lg, cx - 36, cy - 37, 72, 75); }
    else glyph(a[2], cx, cy, 0xFFFFFF);
  }
  function tireCol(b) { return b < 1.8 ? T.red : b < 2.2 ? T.bsdF[0] : T.good; }
  function kokpit(S) {
    var c = P.getCtx();
    P.fillRR(545, -40, 470, 104, 34, 0x05070A);
    var f = S.tp[0], r = S.tp[1];
    P.iconC('TIRE_FS', 590, 34, tireCol(f.bar)); P.text('S36', 613, P.tbase('S36', 35), f.bar.toFixed(1), tireCol(f.bar), 0);
    P.textR('S36', 947, P.tbase('S36', 35), r.bar.toFixed(1), tireCol(r.bar), 0); P.iconC('TIRE_RS', 965, 34, tireCol(r.bar));
    var mn = 60 - (Math.floor(S.t / 15) % 59);
    P.iconC('coffee_44', 748, 32, 0xFFFFFF);
    var w = P.tw('S36', '' + mn, 0), tot = w + 8 + P.tw('B20', 'dk', 0), x0 = 790 - tot / 2 + 22;
    var ex = P.text('S36', x0, P.tbase('S36', 36), '' + mn, 0xFFFFFF, 0); P.text('B20', ex + 8, P.tbase('S36', 36) , 'dk', 0x9AA3AF, 0);
    P.fillRR(758, 56, 44, 3, 1.5, 0x4B5563);
  }
  function drawCp(S) {
    T = P.getT(); var c = P.getCtx();
    var g = c.createLinearGradient(0, 0, 1560, 720); g.addColorStop(0, '#05070d'); g.addColorStop(1, '#0c1626'); c.fillStyle = g; c.fillRect(0, 0, 1560, 720);
    var rg = c.createRadialGradient(1100, 520, 10, 1100, 520, 520); rg.addColorStop(0, 'rgba(34,224,184,.14)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = rg; c.fillRect(0, 0, 1560, 720);
    var s = 150, gx = 28, x0 = 780 - (3 * s + 2 * gx) / 2;
    for (var i = 0; i < 6; i++) { var x = x0 + (i % 3) * (s + gx), y = 200 + Math.floor(i / 3) * 215; appIcon(x, y, s, APPS[i]); P.textC('B20', x + s / 2, P.tbase('B20', y + s + 26), APPS[i][0], 0xDDE3EA, 0); }
    c.beginPath(); c.arc(1495, 160, 26, 0, 6.3); c.fillStyle = '#d6d9de'; c.fill(); c.lineWidth = 6; c.strokeStyle = '#7b8088'; c.stroke();
    kokpit(S);
  }
  function touchCp(S, x, y, ev) {
    var dx = x - 1495, dy = y - 160;
    if (dx * dx + dy * dy < 50 * 50) { ev.back(); return true; }
    if (x >= 545 && x <= 1015 && y <= 70) { S.cpTap = !S.cpTap; if (S.cpTap) { S.bri = S.bri >= 100 ? 10 : S.bri + 10; S.bar = { type: 'bri', t: 3 }; } else { S.vol = S.vol >= 100 ? 10 : S.vol + 10; S.bar = { type: 'vol', t: 3 }; } return true; }
    return true;
  }
  SC.extend('cp', drawCp, touchCp);
})(window);
