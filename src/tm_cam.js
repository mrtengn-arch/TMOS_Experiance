/* Deneyim: Kamera önizleme ve Kayıtlar (örnek, canlı görüntü yerine çizim). */
(function (G) {
  'use strict';
  var SC = G.TMScreens, P = G.TMEngine.P, T;
  function road(c, x, y, w, h, t, cam) {
    var g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, cam ? '#2a3a52' : '#34445c'); g.addColorStop(0.45, '#0e141d'); g.addColorStop(1, '#05070b');
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = g; c.fillRect(x, y, w, h);
    var hz = y + h * 0.45, cx = x + w / 2 + Math.sin(t * 0.4) * w * 0.04;
    c.fillStyle = '#1b2230'; c.beginPath(); c.moveTo(cx - w * 0.02, hz); c.lineTo(cx + w * 0.02, hz); c.lineTo(x + w * 0.95, y + h); c.lineTo(x + w * 0.05, y + h); c.closePath(); c.fill();
    c.strokeStyle = '#d9dee6'; c.lineWidth = Math.max(2, w * 0.004); c.beginPath(); c.moveTo(cx - w * 0.02, hz); c.lineTo(x + w * 0.05, y + h); c.moveTo(cx + w * 0.02, hz); c.lineTo(x + w * 0.95, y + h); c.stroke();
    c.strokeStyle = '#f2c14e'; c.setLineDash([h * 0.05, h * 0.06]); c.lineDashOffset = -(t * h * 0.5) % (h * 0.11); c.beginPath(); c.moveTo(cx, hz); c.lineTo(x + w / 2, y + h); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#10151f'; for (var i = 0; i < 6; i++) { var bx = x + (i * 0.19 + 0.02) * w, bh = h * (0.12 + ((i * 37) % 5) * 0.03); c.fillRect(bx, hz - bh, w * 0.12, bh); }
    c.restore();
  }
  function rec(x, y, t) { var on = Math.floor(t) % 2 === 0; P.fillRR(x, y, 14, 14, 7, on ? 0xFF3B30 : 0x7A1A15); P.text('B26', x + 24, P.tbase('B26', y + 7), 'REC', 0xFFFFFF, 1); }
  function drawCam(S) {
    T = P.getT(); var c = P.getCtx();
    P.fillRect(0, 0, 1560, 720, 0x000000); road(c, 0, 0, 1560, 720, S.t, 1);
    c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, 0, 1560, 110);
    P.card(64, 12, 120, 92, 20, T.surface, T.line, 2); P.iconC('back_48', 124, 58, T.fg);
    rec(230, 48, S.t); P.textC('B26', 780, P.tbase('B26', 58), 'ÖN KAMERA', 0xFFFFFF, 2);
    var tm = new Date(); P.textR('B26', 1496, P.tbase('B26', 58), S.clock + ' · ' + Math.round(S.spd) + ' km/h', 0xFFFFFF, 1);
  }
  var CLIPS = [['Bugün 18:42', '03:00', 0], ['Bugün 18:39', '03:00', 1], ['Bugün 18:36', '03:00', 2], ['Dün 21:15', '03:00', 3], ['Dün 21:12', '03:00', 4], ['Dün 21:09', '03:00', 5]];
  function drawPb(S) {
    T = P.getT(); var c = P.getCtx(); P.bg(); P.pageHead('KAYITLAR', 4);
    for (var i = 0; i < 6; i++) {
      var x = 64 + (i % 3) * 484, y = 132 + Math.floor(i / 3) * 250, w = 464, h = 230;
      P.card(x, y, w, h, 22, T.surface, i === (S.pbSel | 0) ? T.accent : T.line, i === (S.pbSel | 0) ? 4 : 2);
      c.save(); c.beginPath(); c.roundRect(x + 14, y + 14, w - 28, 140, 14); c.clip(); road(c, x + 14, y + 14, w - 28, 140, i * 3.1, 1); c.restore();
      P.iconC('camera_44', x + w / 2, y + 84, 0xFFFFFF);
      P.text('B26', x + 24, P.tbase('B26', y + 188), CLIPS[i][0], T.fg, 0); P.textR('B26', x + w - 24, P.tbase('B26', y + 188), CLIPS[i][1], T.mute, 0);
    }
    P.text('B20', 64, 658, 'Örnek kayıtlar · gerçek cihazda SD karttaki video parçaları listelenir', T.mute, 0);
  }
  function back(S, x, y, ev) { if (x >= 54 && x <= 194 && y <= 114) { ev.back(); return true; } return true; }
  function touchPb(S, x, y, ev) {
    if (x >= 54 && x <= 194 && y <= 114) { ev.back(); return true; }
    for (var i = 0; i < 6; i++) { var bx = 64 + (i % 3) * 484, by = 132 + Math.floor(i / 3) * 250; if (x >= bx && x <= bx + 464 && y >= by && y <= by + 230) { S.pbSel = i; ev.toast('Oynatma demoda yok'); return true; } }
    return true;
  }
  SC.extend('cam', drawCam, back); SC.extend('pb', drawPb, touchPb);
})(window);
