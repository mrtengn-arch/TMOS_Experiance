/* Deneyim: GPS Bilgileri sayfası (tm_pages.inc gps_info_draw) ve Hakkında. */
(function (G) {
  'use strict';
  var SC = G.TMScreens, P = G.TMEngine.P, T;
  var PG_L = 64, PG_R = 1496, IP_Y = 132, IP_H = 480, IP_LW = 440, IP_RX = PG_L + IP_LW + 20, IP_RW = PG_R - IP_RX;
  var DIR8 = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];
  var SAT = [[17, 36], [19, 35], [22, 34], [5, 33], [26, 31], [11, 30], [32, 29], [23, 27], [9, 19]];
  function left(title, ic, desc) {
    P.bg(); P.pageHead(title.toUpperCase(), 3);
    P.card(PG_L, IP_Y, IP_LW, IP_H, 22, T.surface, T.line, 2);
    P.well(PG_L + 28, IP_Y + 28, 88, 88, 20, T.chip); P.iconC(ic, PG_L + 72, IP_Y + 72, T.accent);
    P.text('B33', PG_L + 28, P.tbase('B33', IP_Y + 168), title, T.fg, 0);
    for (var i = 0; i < desc.length; i++) P.text('B26', PG_L + 28, P.tbase('B26', IP_Y + 216 + i * 38), desc[i], T.mute, 0);
  }
  function drawGps(S) {
    T = P.getT(); left('GPS Bilgileri', 'gps_56', ['Uydu, konum ve hız bilgisi.']);
    var x = IP_RX, y = IP_Y, w = IP_RW, h = IP_H, amber = T.night ? 0xFFB020 : 0xB87400, t;
    P.card(x, y, w, h, 22, T.surface, T.line, 2);
    var spd = Math.round(S.mph ? S.spd * 0.621 : S.spd), ex = P.text('N100', x + 30, P.tbase('N100', y + 88), '' + spd, T.fg, 0);
    P.text('B26', ex + 10, P.tbase('B26', y + 88), S.mph ? 'MPH' : 'KM/H', T.accentText, 1);
    P.fillRect(x + 318, y + 28, 2, 112, T.line);
    var cw = Math.floor((w - 340 - 20) / 3), lb = ['DURUM', 'RAKIM', 'YÖN', 'ENLEM', 'BOYLAM', 'UYDU'];
    var br = S.hdg, vv = ['GPS Geçerli', Math.round(S.alt) + ' m', Math.round(br) % 360 + '° ' + DIR8[Math.floor((br + 22.5) / 45) % 8], '40.92628', '29.16685', '9'];
    for (var i = 0; i < 6; i++) {
      var cx = x + 340 + (i % 3) * cw, cy = y + 22 + Math.floor(i / 3) * 72, f = i === 0 ? 'B26' : 'S36';
      P.text('B20', cx, P.tbase('B20', cy + 10), lb[i], T.mute, 2); P.text(f, cx, P.tbase(f, cy + 40), vv[i], T.fg, 0);
    }
    var cx0 = x + 30, cy0 = y + 170, cw0 = w - 60, ch0 = h - 170 - 24;
    P.card(cx0, cy0, cw0, ch0, 18, T.bg, T.line, 2);
    P.text('B20', cx0 + 26, P.tbase('B20', cy0 + 28), 'SİNYAL KALİTESİ (dB-Hz)', T.mute, 2);
    var n = SAT.length; P.textR('B26', cx0 + cw0 - 26, P.tbase('B26', cy0 + 28), n + ' uydu', n >= 4 ? T.good : amber, 0);
    var py0 = cy0 + 56, py1 = cy0 + ch0 - 40, ph = py1 - py0, g;
    for (g = 10; g <= 40; g += 10) {
      var gy = py1 - g * ph / 50; for (var gx = cx0 + 60; gx < cx0 + cw0 - 20; gx += 14) P.fillRect(gx, gy, 8, 2, T.line);
      P.text('B20', cx0 + 22, P.tbase('B20', gy), '' + g, T.mute, 0);
    }
    P.fillRect(cx0 + 56, py1, cw0 - 56 - 20, 2, T.fg);
    var slot = Math.floor((cw0 - 56 - 20) / 9);
    for (i = 0; i < 9; i++) {
      var bx = cx0 + 56 + i * slot + (slot - 40) / 2, sn = SAT[i][1] + Math.sin(S.t * 0.8 + i * 1.7) * 1.2, bh = Math.max(4, sn / 50 * ph), col = sn >= 30 ? T.good : sn >= 20 ? amber : T.red;
      P.fillRR(bx, py1 - bh, 40, bh, 6, col);
      P.textC('B20', bx + 20, P.tbase('B20', py1 - bh - 14), '' + Math.round(sn), T.fg, 0); P.textC('B20', bx + 20, P.tbase('B20', py1 + 22), '' + SAT[i][0], T.mute, 0);
    }
  }
  function drawAbout(S) {
    T = P.getT(); left('Hakkında', 'surum_56', ['Cihaz ve yazılım bilgisi.']);
    var x = IP_RX, y = IP_Y, w = IP_RW; P.card(x, y, w, IP_H, 22, T.surface, T.line, 2);
    var rows = [['MODEL', 'Ride Play Elite'], ['YAZILIM', 'TMOS 4.1.204'], ['AKTİVASYON', 'Etkin'], ['KAMERA', 'Ön + arka'], ['LASTİK SENSÖRÜ', 'Ön ve arka eşleşti'], ['KAYIT', 'SD kart · döngü kayıt']];
    for (var i = 0; i < rows.length; i++) {
      var cy = y + 34 + i * 70; P.text('B20', x + 36, P.tbase('B20', cy + 14), rows[i][0], T.mute, 2); P.text('S36', x + 36, P.tbase('S36', cy + 44), rows[i][1], i === 2 ? T.good : T.fg, 0);
      if (i < rows.length - 1) P.fillRect(x + 28, cy + 66, w - 56, 2, T.line);
    }
  }
  function back(S, x, y, ev) { if (x >= 54 && x <= 194 && y <= 114) ev.back(); return true; }
  SC.extend('gps', drawGps, back); SC.extend('about', drawAbout, back);
})(window);
