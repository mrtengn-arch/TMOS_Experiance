/* Deneyim: Teknik Bakım sayfası + açılış uyarısı (cihaz kodundan taşındı: tm_bakim.inc). */
(function (G) {
  'use strict';
  var SC = G.TMScreens, P = G.TMEngine.P, T;
  var PG_L = 64, PG_R = 1496, PG_W = 1432, BK_TG_X = PG_R - 28 - 112, ROW_H = 130;
  function rowY(i) { return 130 + i * 150; }
  function def() {
    return { odo: 12480, oil: { on: 1, mo: 6, last: 11620 }, tyre: { on: 1, mo: 24, last: 4200 }, drv: { on: 1, last: 12300 },
      oil_km: 1000, tyre_km: 10000, chain_km: 500, other_km: 20000, drive: 0, oilf: 1, airf: 0, sub: 0, state: 0, q: [], qi: 0, until: 0, chk: [1, 1, 1] };
  }
  function item(B, w) { return w === 0 ? B.oil : w === 1 ? B.tyre : B.drv; }
  function kmInt(B, w) { return w === 0 ? B.oil_km : w === 1 ? B.tyre_km : (B.drive === 0 ? B.chain_km : B.other_km); }
  function fmt(v) { v = Math.max(0, Math.round(v)); return v >= 1000 ? Math.floor(v / 1000) + '.' + ('00' + (v % 1000)).slice(-3) : '' + v; }
  function remaining(B, w) { var it = item(B, w), used = Math.max(0, B.odo - it.last), rk = Math.round(kmInt(B, w) - used); return { rk: rk, due: rk <= 0 }; }
  function status(B, w) {
    var it = item(B, w); if (!it.on) return ['Kapalı', T.mute];
    var r = remaining(B, w);
    if (r.due) return [w === 2 && B.drive === 0 ? 'Yağlama zamanı' : 'Zamanı geldi', 0xFF6B61];
    if (w === 2) return [(B.drive === 0 ? 'Yağlamaya kalan ' : 'Bakıma kalan ') + fmt(r.rk) + ' km', T.accentText];
    return ['Kalan ' + fmt(r.rk) + ' km' + (w === 0 ? ' · 178 gün' : ' · 612 gün'), T.accentText];
  }
  function B(S) { return S.bk || (S.bk = def()); }
  function ctx2() { return P.getCtx(); }
  function dim(a) { var c = ctx2(); c.fillStyle = 'rgba(0,0,0,' + (a / 255) + ')'; c.fillRect(0, 0, 1560, 720); }
  function pm(x, y, plus) { P.card(x, y, 84, 72, 18, T.surface2, T.line, 2); var cx = x + 42, cy = y + 36; P.capsule(cx - 14, cy, cx + 14, cy, 3, T.fg); if (plus) P.capsule(cx, cy - 14, cx, cy + 14, 3, T.fg); }
  function stepper(x, y, val, step) { pm(x, y, false); P.textC('S44', x + 203, P.tbase('S44', y + 28), val, T.accentText, 0); P.textC('B20', x + 203, P.tbase('B20', y + 62), step, T.mute, 0); pm(x + 322, y, true); }
  function chip(x, y, w, lb, on) { P.card(x, y, w, 72, 16, on ? T.accent : T.surface2, on ? T.accent : T.line, 2); P.textC('B26', x + w / 2, P.tbase('B26', y + 36), lb, on ? T.onAccent : T.mute, 1); }
  function check(x, y, on, lb) { P.card(x, y, 48, 48, 12, on ? T.accent : T.surface, on ? T.accent : T.mute, 3); if (on) P.iconC('check_36', x + 24, y + 24, T.onAccent); P.text('B26', x + 62, P.tbase('B26', y + 24), lb, T.fg, 0); }
  function toggle(x, y, on) { P.card(x, y, 112, 60, 30, on ? T.accent : T.line, on ? T.accent : T.line, 2); P.fillRR(on ? x + 58 : x + 6, y + 6, 48, 48, 24, on ? T.onAccent : T.mute); }
  function label(cx, cy, ry, a, b) { P.text('B30', cx + 40, P.tbase('B30', cy + ry + 26), a, T.fg, 1); if (b) P.text('B20', cx + 40, P.tbase('B20', cy + ry + 62), b, T.mute, 0); }
  function row(Bk, i, ic, name, w) {
    var y = rowY(i); P.card(PG_L, y, PG_W, ROW_H, 22, T.surface, T.line, 2);
    P.well(PG_L + 18, y + 20, 90, 90, 20, T.chip); P.iconC(ic, PG_L + 63, y + 65, T.accent);
    P.text('B38', PG_L + 132, P.tbase('B38', y + 42), name, T.fg, 1);
    var s = status(Bk, w); P.text('B30', PG_L + 132, P.tbase('B30', y + 92), s[0], s[1], 0);
    P.iconC('next_48', BK_TG_X - 50, y + 65, T.mute); toggle(BK_TG_X, y + 35, item(Bk, w).on);
  }
  function popFrame(Bk, h, ic, title, w) {
    dim(170); var cx = 180, cy = (720 - h) / 2;
    P.card(cx, cy, 1200, h, 34, T.surface, T.accent, 3);
    P.iconC(ic, cx + 62, cy + 54, T.accent); P.text('B40', cx + 112, P.tbase('B40', cy + 54), title, T.accentText, 3);
    P.textR('B26', cx + 1200 - 36, P.tbase('B26', cy + 54), status(Bk, w)[0], T.mute, 0);
    P.card(cx + 30, cy + h - 116, 420, 88, 20, T.surface2, T.line, 2);
    P.textC('B26', cx + 240, P.tbase('B26', cy + h - 72), 'BUGÜN DEĞİŞTİ · SIFIRLA', T.fg, 1);
    P.pillBtn(cx + 1200 - 30 - 420, cy + h - 116, 420, 88, 'TAMAM', true);
  }
  function drawBakim(S) {
    T = P.getT(); var Bk = B(S), DN = ['TAHRİK VE AKTARMA · ZİNCİR', 'TAHRİK VE AKTARMA · SHAFT', 'TAHRİK VE AKTARMA · KAYIŞ'];
    P.bg(); P.pageHead('TEKNİK BAKIM', 4);
    row(Bk, 0, 'dongu_kayit_56', 'RUTİN BAKIM', 0); row(Bk, 1, 'tire_56', 'LASTİK DEĞİŞİMİ', 1); row(Bk, 2, 'settings_44', DN[Bk.drive], 2);
    P.textC('B20', 780, P.tbase('B20', 610), 'Anahtarı açınca veya satıra dokununca ayar penceresi açılır · kalan değer km ve gün olarak, hangisi önce dolacaksa o gösterilir', T.mute, 0);
    var cx = 180, cy;
    if (Bk.sub === 1) {
      cy = 40; popFrame(Bk, 640, 'dongu_kayit_56', 'RUTİN BAKIM', 0);
      label(cx, cy, 110, 'KM ARALIĞI', '500 km adımla'); stepper(cx + 690, cy + 110, fmt(Bk.oil_km) + ' km', '± 500 km');
      label(cx, cy, 210, 'SÜRE ARALIĞI', 'Km ile birlikte, hangisi önce dolarsa');
      chip(cx + 830, cy + 214, 160, '6 AY', Bk.oil.mo === 6); chip(cx + 998, cy + 214, 160, '1 YIL', Bk.oil.mo === 12);
      P.fillRect(cx + 30, cy + 318, 1140, 2, T.line);
      label(cx, cy, 330, 'BİRLİKTE DEĞİŞENLER', 'Uyarıda ve onay ekranında sorulur');
      check(cx + 690, cy + 340, Bk.oilf, 'YAĞ FİLTRESİ'); check(cx + 940, cy + 340, Bk.airf, 'HAVA FİLTRESİ');
    } else if (Bk.sub === 2) {
      cy = 60; popFrame(Bk, 600, 'tire_56', 'LASTİK DEĞİŞİMİ', 1);
      label(cx, cy, 120, 'KM ARALIĞI', '1.000 km adımla'); stepper(cx + 690, cy + 120, fmt(Bk.tyre_km) + ' km', '± 1.000 km');
      label(cx, cy, 240, 'SÜRE ARALIĞI', 'Km ile birlikte, hangisi önce dolarsa');
      chip(cx + 760, cy + 244, 130, '1 YIL', Bk.tyre.mo === 12); chip(cx + 898, cy + 244, 130, '2 YIL', Bk.tyre.mo === 24); chip(cx + 1036, cy + 244, 130, '3 YIL', Bk.tyre.mo === 36);
      label(cx, cy, 360, 'ÖN / ARKA', 'Tek sayaç · ikisi birlikte takip edilir');
    } else if (Bk.sub === 3) {
      cy = 50; popFrame(Bk, 620, 'settings_44', 'TAHRİK VE AKTARMA', 2);
      var tn = ['ZİNCİR', 'SHAFT', 'KAYIŞ'];
      for (var k = 0; k < 3; k++) {
        var sel = Bk.drive === k, x = cx + 30 + k * 380, y = cy + 100;
        P.card(x, y, 360, 150, 22, sel ? T.surface2 : T.surface, sel ? T.accent : T.line, sel ? 4 : 2);
        P.text('B38', x + 24, P.tbase('B38', y + 75), tn[k], sel ? T.accentText : T.fg, 2);
        if (sel) P.iconC('check_36', x + 320, y + 36, T.accent);
      }
      var v = Bk.drive === 0 ? Bk.chain_km : Bk.other_km;
      if (Bk.drive === 0) { label(cx, cy, 280, 'YAĞLAMA ARALIĞI', 'Zincir için · 100 km adımla'); stepper(cx + 690, cy + 280, fmt(v) + ' km', '± 100 km'); }
      else { label(cx, cy, 280, 'BAKIM ARALIĞI', 'Shaft ve kayış için · 1.000 km adımla'); stepper(cx + 690, cy + 280, fmt(v) + ' km', '± 1.000 km'); }
      P.text('B20', cx + 40, P.tbase('B20', cy + 405), 'Uyarıda zincir ve dişli çizimi gösterilir', T.mute, 0);
    }
  }
  function adj(o, k, d, lo, hi) { o[k] = Math.max(lo, Math.min(hi, o[k] + d)); }
  function reset(Bk, w) { item(Bk, w).last = Bk.odo; }
  function touchBakim(S, x, y, ev) {
    var Bk = B(S);
    if (Bk.sub === 0) {
      if (x >= 54 && x <= 194 && y <= 114) { ev.back(); return true; }
      for (var i = 0; i < 3; i++) if (y >= rowY(i) && y <= rowY(i) + ROW_H && x >= PG_L && x <= PG_R) {
        var it = item(Bk, i);
        if (x >= BK_TG_X - 12) { it.on = it.on ? 0 : 1; if (it.on) { reset(Bk, i); Bk.sub = i + 1; } } else Bk.sub = i + 1;
        return true;
      }
      return true;
    }
    var h = Bk.sub === 1 ? 640 : Bk.sub === 2 ? 600 : 620, cx = 180, cy = (720 - h) / 2, w = Bk.sub - 1;
    if (x < cx || x > cx + 1200 || y < cy || y > cy + h) { Bk.sub = 0; return true; }
    if (y >= cy + h - 116 && y <= cy + h - 28) {
      if (x >= cx + 750) { Bk.sub = 0; return true; }
      if (x <= cx + 450) { reset(Bk, w); Bk.sub = 0; ev.toast('Sayaç sıfırlandı'); return true; }
      return true;
    }
    var rx = x - cx, ry = y - cy;
    if (Bk.sub === 1) {
      if (ry >= 110 && ry <= 182) { if (rx >= 690 && rx <= 774) adj(Bk, 'oil_km', -500, 500, 20000); else if (rx >= 1012 && rx <= 1096) adj(Bk, 'oil_km', 500, 500, 20000); }
      else if (ry >= 214 && ry <= 286) { if (rx >= 830 && rx <= 990) Bk.oil.mo = 6; else if (rx >= 998 && rx <= 1158) Bk.oil.mo = 12; }
      else if (ry >= 330 && ry <= 400) { if (rx >= 690 && rx < 930) Bk.oilf = Bk.oilf ? 0 : 1; else if (rx >= 940) Bk.airf = Bk.airf ? 0 : 1; }
    } else if (Bk.sub === 2) {
      if (ry >= 120 && ry <= 192) { if (rx >= 690 && rx <= 774) adj(Bk, 'tyre_km', -1000, 1000, 50000); else if (rx >= 1012 && rx <= 1096) adj(Bk, 'tyre_km', 1000, 1000, 50000); }
      else if (ry >= 244 && ry <= 316) { if (rx >= 760 && rx <= 890) Bk.tyre.mo = 12; else if (rx >= 898 && rx <= 1028) Bk.tyre.mo = 24; else if (rx >= 1036 && rx <= 1166) Bk.tyre.mo = 36; }
    } else {
      if (ry >= 100 && ry <= 250) { for (var k = 0; k < 3; k++) { var x0 = 30 + k * 380; if (rx >= x0 && rx <= x0 + 360 && Bk.drive !== k) { Bk.drive = k; reset(Bk, 2); } } }
      else if (ry >= 280 && ry <= 352) {
        var key = Bk.drive === 0 ? 'chain_km' : 'other_km', st = Bk.drive === 0 ? 100 : 1000, lo = Bk.drive === 0 ? 100 : 5000, hi = Bk.drive === 0 ? 2000 : 60000;
        if (rx >= 690 && rx <= 774) adj(Bk, key, -st, lo, hi); else if (rx >= 1012 && rx <= 1096) adj(Bk, key, st, lo, hi);
      }
    }
    return true;
  }

  /* ---------- açılış uyarısı (her ekranın üstüne) ---------- */
  var BX = 280, BY = 70, BW = 1000, BH = 580;
  function gfxChain(x, y) {
    var x1 = x + 150, x2 = x + 830, cy = y + 95, r1 = 34, r2 = 58, k, i, g;
    for (k = 0; k < 2; k++) {
      var sg = k ? 1 : -1, ax = x1, ay = cy + sg * r1, bx = x2, by = cy + sg * r2;
      for (i = 0; i < 30; i++) { var t0 = i / 30, t1 = (i + 0.62) / 30; P.capsule(ax + (bx - ax) * t0, ay + (by - ay) * t0, ax + (bx - ax) * t1, ay + (by - ay) * t1, 4, T.accent); }
    }
    var rr = [r1, r2], cxs = [x1, x2], nt = [9, 14];
    for (g = 0; g < 2; g++) {
      var r = rr[g];
      P.fillRR(cxs[g] - r, cy - r, 2 * r, 2 * r, r, T.accent); P.fillRR(cxs[g] - r + 6, cy - r + 6, 2 * r - 12, 2 * r - 12, r - 6, T.surface); P.fillRR(cxs[g] - 8, cy - 8, 16, 16, 8, T.accent);
      for (i = 0; i < nt[g]; i++) { var a = 6.2831853 * i / nt[g]; P.capsule(cxs[g] + (r + 1) * Math.cos(a), cy + (r + 1) * Math.sin(a), cxs[g] + (r + 11) * Math.cos(a), cy + (r + 11) * Math.sin(a), 3.5, T.accent); }
    }
  }
  function alertText(Bk, w) {
    var it = item(Bk, w), used = Math.max(0, Math.round(Bk.odo - it.last)), r = remaining(Bk, w), o = { l: ['', '', ''] };
    if (w === 0) {
      o.title = r.due ? 'YAĞ BAKIMI ZAMANI' : 'YAĞ BAKIMI YAKLAŞIYOR'; o.done = 'YAĞ DEĞİŞTİ';
      o.l[0] = 'Toplam ' + fmt(Bk.odo) + ' km · son yağ değişimi ' + fmt(used) + ' km önce';
      o.l[1] = r.due ? fmt(Bk.oil_km) + ' km aralığı doldu' : 'Yağ bakımına ' + fmt(r.rk) + ' km kaldı';
      o.l[2] = 'Yağ ve filtreleri değiştirmeyi planlayın.';
    } else if (w === 1) { o.title = 'LASTİK KONTROLÜ'; o.done = 'LASTİK DEĞİŞTİ'; o.l[0] = 'Son lastik değişiminden bu yana ' + fmt(used) + ' km · 11 ay'; o.l[1] = 'Diş derinliği ve lastik yaşını kontrol edin.'; }
    else if (Bk.drive === 0) { o.title = 'ZİNCİR YAĞLAMA ZAMANI'; o.done = 'YAĞLANDI'; o.l[0] = 'Son yağlamadan bu yana ' + fmt(used) + ' km'; }
    else { o.title = 'TAHRİK BAKIMI ZAMANI'; o.done = 'BAKIM YAPILDI'; o.l[0] = 'Son bakımdan bu yana ' + fmt(used) + ' km'; o.l[1] = Bk.drive === 1 ? 'Shaft bakımını yaptırın.' : 'Kayış kontrolünü yaptırın.'; }
    return o;
  }
  function drawAlert(S, now) {
    var Bk = B(S); if (!Bk.state) return; T = P.getT();
    dim(170); P.card(BX, BY, BW, BH, 34, T.surface, T.accent, 3);
    if (Bk.state === 2) {
      P.text('B40', BX + 40, P.tbase('B40', BY + 62), 'NELER DEĞİŞTİ?', T.accentText, 3);
      var nm = ['YAĞ', 'YAĞ FİLTRESİ', 'HAVA FİLTRESİ'], row = 0;
      for (var i = 0; i < 3; i++) {
        if (i === 1 && !Bk.oilf) continue; if (i === 2 && !Bk.airf) continue;
        var ry = BY + 120 + row * 92; P.fillRR(BX + 30, ry, BW - 60, 80, 18, T.surface2); check(BX + 50, ry + 16, Bk.chk[i], nm[i]); row++;
      }
      P.pillBtn(BX + 30, BY + BH - 130, 458, 96, 'VAZGEÇ', false); P.pillBtn(BX + 512, BY + BH - 130, 458, 96, 'KAYDET', true); return;
    }
    var w = Bk.q[Bk.qi], o = alertText(Bk, w), ic = w === 0 ? 'dongu_kayit_56' : w === 1 ? 'tire_56' : 'settings_44';
    P.iconC(ic, BX + 70, BY + 70, T.accent); P.text('B40', BX + 130, P.tbase('B40', BY + 70), o.title, T.accentText, 3);
    var rem = Math.max(0, Math.ceil(Bk.until - now)); P.textR('B20', BX + BW - 34, P.tbase('B20', BY + 34), rem + ' sn sonra kapanır', T.mute, 0);
    for (var j = 0; j < 3; j++) if (o.l[j]) P.text('B30', BX + 40, P.tbase('B30', BY + 150 + j * 46), o.l[j], j === 0 ? T.fg : T.mute, 0);
    if (w === 2 && Bk.drive === 0) gfxChain(BX + 30, BY + 220);
    P.fillRR(BX + 30, BY + BH - 20, BW - 60, 8, 4, T.line); P.fillRR(BX + 30, BY + BH - 20, Math.max(8, (BW - 60) * Math.min(1, (Bk.until - now) / 6)), 8, 4, T.accent);
    P.pillBtn(BX + 30, BY + BH - 130, 458, 96, 'SONRA HATIRLAT', false); P.pillBtn(BX + 512, BY + BH - 130, 458, 96, o.done, true);
  }
  function closeItem(Bk, now) { if (++Bk.qi < Bk.q.length) Bk.until = now + 6; else Bk.state = 0; }
  function touchAlert(S, x, y, now) {
    var Bk = B(S); if (!Bk.state) return false;
    var inBtn = y >= BY + BH - 130 && y <= BY + BH - 34, left = inBtn && x >= BX + 30 && x <= BX + 488, right = inBtn && x >= BX + 512 && x <= BX + 970;
    if (Bk.state === 2) {
      for (var i = 0, row = 0; i < 3; i++) { if (i === 1 && !Bk.oilf) continue; if (i === 2 && !Bk.airf) continue; var ry = BY + 120 + row * 92; if (i > 0 && y >= ry && y <= ry + 80 && x >= BX + 30 && x <= BX + BW - 30) Bk.chk[i] = Bk.chk[i] ? 0 : 1; row++; }
      if (left) closeItem(Bk, now); else if (right) { reset(Bk, 0); closeItem(Bk, now); }
      return true;
    }
    if (left) closeItem(Bk, now);
    else if (right) { var w = Bk.q[Bk.qi]; if (w === 0 && (Bk.oilf || Bk.airf)) { Bk.chk = [1, 1, 1]; Bk.state = 2; } else { reset(Bk, w); closeItem(Bk, now); } }
    return true;
  }
  /* demo: uyarıyı başlat (araç duruyorsa); yolda gösterme */
  function startAlert(S, now) {
    var Bk = B(S); if (Bk.state) return; Bk.q = []; for (var w = 0; w < 3; w++) if (item(Bk, w).on && (remaining(Bk, w).due || (w === 0 && remaining(Bk, w).rk <= Math.min(500, Bk.oil_km / 2)))) Bk.q.push(w);
    if (!Bk.q.length) { Bk.q = [0]; } Bk.qi = 0; Bk.state = 1; Bk.until = now + 6;
  }
  function count(S) { var Bk = B(S), n = 0, d = 0; for (var w = 0; w < 3; w++) if (item(Bk, w).on) { n++; if (remaining(Bk, w).due) d++; } return { on: n, due: d }; }

  SC.extend('bakim', drawBakim, touchBakim);
  function tick(S, now) { var Bk = B(S); if (Bk.state === 1 && now >= Bk.until) closeItem(Bk, now); }
  SC.bakim = { tick: tick, drawAlert: drawAlert, touchAlert: touchAlert, startAlert: startAlert, count: count, state: function (S) { return B(S).state; } };
})(window);
