/* Deneyim: Lastik Basıncı sayfası (cihaz kodundan: tm_screens.inc render_tpms_page / hy_tpms_touch). */
(function (G) {
  'use strict';
  var SC = G.TMScreens, P = G.TMEngine.P, T;
  var PG_L = 64, PG_R = 1496, TP_Y = 132, TP_LW = 420, TP_RX = PG_L + TP_LW + 20, TP_RW = PG_R - TP_RX, TP_TH = 320, TP_LBLW = 250;
  var TP_CW = Math.floor((TP_RW - 56 - TP_LBLW - 24) / 2), TP_BH = 68, TP_BY = TP_Y + TP_TH + 20, TP_BOTH = 612 - TP_BY, SH = 230;
  function colX(c) { return TP_RX + 28 + TP_LBLW + c * (TP_CW + 24); }
  function rowY(r) { return TP_Y + 78 + r * 80; }
  function D(S) { return S.tpc || (S.tpc = { ideal: [2.4, 2.6], low: [2.0, 2.2], high: [2.8, 3.0], temp: 80, paired: [1, 1], pair: 0, st: 0, t0: 0 }); }
  function psi(S) { return S.opt && S.opt.f_pressure === 1; }
  function fmt(S, b) { return psi(S) ? Math.round(b * 14.5038) + ' psi' : b.toFixed(1) + ' bar'; }
  function stepper(x, y, w, val, vc) {
    P.card(x, y, TP_BH, TP_BH, 18, T.surface2, T.line, 2); P.iconC('back_36', x + TP_BH / 2, y + TP_BH / 2, T.fg);
    P.card(x + w - TP_BH, y, TP_BH, TP_BH, 18, T.surface2, T.line, 2); P.iconC('next_36', x + w - TP_BH / 2, y + TP_BH / 2, T.fg);
    P.textC('S44', x + w / 2, P.tbase('S44', y + TP_BH / 2), val, vc, 0);
  }
  function draw(S) {
    T = P.getT(); var d = D(S), i, r, c;
    P.bg(); P.pageHead('LASTİK BASINCI', 4);
    P.card(PG_L, TP_Y, TP_LW, 612 - TP_Y, 22, T.surface, T.line, 2);
    var sn = ['ÖN SENSÖR', 'ARKA SENSÖR'];
    for (i = 0; i < 2; i++) {
      var y0 = TP_Y + i * SH, pr = d.paired[i];
      P.iconC(i ? 'TIRE_REAR' : 'TIRE_FRONT', PG_L + 64, y0 + 94, pr ? T.good : T.mute);
      P.text('B20', PG_L + 130, y0 + 58, sn[i], T.mute, 2);
      if (pr) {
        P.text('S44', PG_L + 130, y0 + 106, 'Eşleşti', T.good, 0);
        var ib = 'ID ' + (i ? '7C21E4' : '7C21A9'), ex = P.text('B26', PG_L + 130, y0 + 142, ib, T.mute, 1);
        P.text('B26', ex + 24, y0 + 142, 'PİL ' + (S.tp[i].batt / 10).toFixed(1).replace('.', ',') + ' V', S.tp[i].batt < 28 ? T.red : T.good, 1);
      } else { P.text('S44', PG_L + 130, y0 + 106, 'Eşleşmedi', T.mute, 0); P.text('B20', PG_L + 130, y0 + 140, 'Sensör takılıyken eşleştirin', T.mute, 0); }
      P.pillBtn(PG_L + 130, y0 + 160, 258, 56, pr ? 'EŞLEŞMEYİ KALDIR' : 'EŞLEŞTİR', !pr);
      if (i === 0) P.fillRect(PG_L + 28, y0 + SH - 1, TP_LW - 56, 2, T.line);
    }
    P.card(TP_RX, TP_Y, TP_RW, TP_TH, 22, T.surface, T.line, 2);
    P.text('B20', TP_RX + 28, TP_Y + 46, 'ALARM EŞİKLERİ', T.mute, 2);
    var col = ['ÖN', 'ARKA'], rl = ['İDEAL BASINÇ', 'DÜŞÜK ALARM', 'YÜKSEK ALARM'], rs = ['göstergenin ortası', 'altında kırmızı uyarı', 'üstünde kırmızı uyarı'];
    for (c = 0; c < 2; c++) P.textC('B26', colX(c) + TP_CW / 2, P.tbase('B26', TP_Y + 48), col[c], T.fg, 3);
    for (r = 0; r < 3; r++) {
      var ry = rowY(r); P.fillRR(TP_RX + 29, ry + TP_BH / 2 - 7, 14, 14, 7, r === 0 ? T.good : T.red);
      P.text(P.tw('B26', rl[r], 1) > TP_LBLW - 34 ? 'B20' : 'B26', TP_RX + 54, P.tbase('B26', ry + 28), rl[r], T.fg, 1);
      P.text('B20', TP_RX + 54, P.tbase('B20', ry + 54), rs[r], T.mute, 0);
      for (c = 0; c < 2; c++) stepper(colX(c), ry, TP_CW, fmt(S, r === 0 ? d.ideal[c] : r === 1 ? d.low[c] : d.high[c]), r === 0 ? T.good : T.fg);
    }
    var hw = Math.floor((TP_RW - 20) / 2);
    P.card(TP_RX, TP_BY, hw, TP_BOTH, 22, T.surface, T.line, 2); P.text('B20', TP_RX + 28, TP_BY + 40, 'YÜKSEK SICAKLIK ALARMI', T.mute, 2);
    stepper(TP_RX + 28, TP_BY + 58, hw - 56, d.temp + ' °C', T.fg);
    var bx = TP_RX + hw + 20; P.card(bx, TP_BY, hw, TP_BOTH, 22, T.surface, T.line, 2); P.text('B20', bx + 28, TP_BY + 40, 'BİRİM', T.mute, 2);
    var un = ['bar', 'psi'];
    for (var u = 0; u < 2; u++) { var uw = Math.floor((hw - 56 - 16) / 2), ux = bx + 28 + u * (uw + 16), on = psi(S) === (u === 1); P.card(ux, TP_BY + 58, uw, TP_BH, 18, on ? T.accent : T.surface2, on ? T.accent : T.line, 2); P.textC('S44', ux + uw / 2, P.tbase('S44', TP_BY + 58 + TP_BH / 2), un[u], on ? T.onAccent : T.fg, 0); }
    P.text('B20', PG_L, 652, 'İdeal basınç ±0,2 bar yeşil, eşiklere yaklaştıkça sarı, eşik dışında kırmızı gösterilir.', T.mute, 0);
    P.text('B20', PG_L, 682, 'Değerleri lastik soğukken, üreticinin önerdiği basınca göre ayarlayın.', T.mute, 0);
    if (d.pair) pairDlg(S, d);
  }
  function pairDlg(S, d) {
    var w = d.pair - 1, MX = 330, MY = 120, MW = 900, MH = 480, cx = MX + 170, cy = MY + 240, nm = ['ÖN', 'ARKA'][w], ic = w ? 'TIRE_REAR' : 'TIRE_FRONT';
    var c = P.getCtx(); c.fillStyle = 'rgba(0,0,0,.59)'; c.fillRect(0, 0, 1560, 720);
    P.card(MX, MY, MW, MH, 26, T.surface, T.line, 3); P.textC('B33', MX + MW / 2, P.tbase('B33', MY + 62), nm + ' SENSÖR EŞLEŞTİRME', T.fg, 3);
    var el = S.t - d.t0;
    if (d.st === 0 && el > 4) { d.st = 1; d.paired[w] = 1; }
    if (d.st === 0) {
      var left = Math.max(0, 120 - Math.floor(el * 10));
      P.arc(cx, cy, 100, 7, 0, 360, T.line); P.arc(cx, cy, 100, 7, -90, 360 * left / 120, T.accent); P.iconC(ic, cx, cy, T.accent);
      P.textC('N52', cx, P.tbase('N52', cy + 160), Math.floor(left / 60) + ':' + ('0' + left % 60).slice(-2), T.fg, 0);
      P.text('S44', MX + 330, MY + 150, 'Sensör aranıyor…', T.accentText, 0);
      P.text('B26', MX + 330, MY + 210, '1. Sensörü ' + (w ? 'arka' : 'ön') + ' lastiğin sibobuna takın', T.fg, 0);
      P.text('B26', MX + 330, MY + 252, '2. Takılıysa lastiğin havasını kısaca', T.fg, 0); P.text('B26', MX + 362, MY + 288, 'indirip bırakın', T.fg, 0);
      P.text('B26', MX + 330, MY + 330, '3. Diğer sensörü cihazdan uzak tutun', T.fg, 0);
      P.pillBtn(MX + MW - 260, MY + MH - 96, 220, 64, 'İPTAL', false);
    } else {
      P.fillRR(cx - 100, cy - 100, 200, 200, 100, T.good); P.iconC(ic, cx, cy, T.onAccent);
      P.text('S44', MX + 330, MY + 180, 'Sensör eşleşti', T.good, 0); P.text('B33', MX + 330, MY + 236, 'ID ' + (w ? '7C21E4' : '7C21A9'), T.fg, 1);
      P.text('B26', MX + 330, MY + 290, 'Basınç ve sıcaklık birkaç saniye içinde görünür.', T.mute, 0);
      P.pillBtn(MX + MW - 260, MY + MH - 96, 220, 64, 'TAMAM', true);
    }
  }
  function adj(S, d, r, c, dir) {
    var st = psi(S) ? 1 / 14.5038 : 0.1, a = r === 0 ? d.ideal : r === 1 ? d.low : d.high, nv = a[c] + dir * st;
    if (r === 0 && (nv < d.low[c] + 0.2 || nv > d.high[c] - 0.2 || nv < 1 || nv > 4.5)) return;
    if (r === 1 && (nv < 0.8 || nv > d.ideal[c] - 0.2)) return;
    if (r === 2 && (nv > 5 || nv < d.ideal[c] + 0.2)) return;
    a[c] = Math.round(nv * 100) / 100;
  }
  function touch(S, x, y, ev) {
    var d = D(S), i, r, c;
    if (d.pair) {
      var by = 120 + 480 - 96, MX = 330, MW = 900;
      if (y >= by && y <= by + 64 && x >= MX + MW - 260 && x <= MX + MW - 40) d.pair = 0;
      return true;
    }
    if (x >= 54 && x <= 194 && y <= 114) { ev.back(); return true; }
    for (i = 0; i < 2; i++) { var y0 = TP_Y + i * SH; if (x >= PG_L + 130 && x <= PG_L + 388 && y >= y0 + 160 && y <= y0 + 216) { if (d.paired[i]) { d.paired[i] = 0; } else { d.pair = i + 1; d.st = 0; d.t0 = S.t; } return true; } }
    for (r = 0; r < 3; r++) for (c = 0; c < 2; c++) { var ry = rowY(r), cx = colX(c); if (y >= ry && y <= ry + TP_BH) { if (x >= cx && x <= cx + TP_BH) { adj(S, d, r, c, -1); return true; } if (x >= cx + TP_CW - TP_BH && x <= cx + TP_CW) { adj(S, d, r, c, 1); return true; } } }
    var hw = Math.floor((TP_RW - 20) / 2);
    if (y >= TP_BY + 58 && y <= TP_BY + 58 + TP_BH) {
      var tx = TP_RX + 28, tw = hw - 56;
      if (x >= tx && x <= tx + TP_BH) { d.temp = Math.max(60, d.temp - 5); return true; }
      if (x >= tx + tw - TP_BH && x <= tx + tw) { d.temp = Math.min(120, d.temp + 5); return true; }
      var bx = TP_RX + hw + 20, uw = Math.floor((hw - 56 - 16) / 2);
      for (var u = 0; u < 2; u++) { var ux = bx + 28 + u * (uw + 16); if (x >= ux && x <= ux + uw) { S.opt.f_pressure = u; ev.change(); return true; } }
    }
    return true;
  }
  SC.extend('tpms', draw, touch);
})(window);
