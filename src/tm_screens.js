/* Deneyim: Ayarlar ve alt sayfalar (cihaz kodundan taşındı: tm_hybrid.inc, tm_screens2.inc). TMEngine.P gerekli. */
(function (G) {
  'use strict';
  var P = G.TMEngine.P, T;
  var DASH = ['Hibrit', 'Enstrüman', 'Blok', 'Pusula', 'Classic', 'Sport HUD', 'Kronograf'];
  var MODE_NAMES = ['Otomatik', 'Hep gece', 'Hep gündüz'];
  var MODE_SUB = ['Gece Modu saatlerine göre', 'Koyu tema', 'Açık tema'];
  var BSD_THR = [0, 0, 20, 30, 40, 50, 60, 70, 80, 90];
  var SW = [0xFF8A00, 0x22D3EE, 0xFF3B30, 0xFF4FA3, 0xA855F7, 0x22FF7A, 0xFFD60A, 0x3D8BFF, 0x14D6B4, 0xB6F23C, 0xC9D2DE, 0xD98A55];
  var PG_L = 64, PG_R = 1496, PG_W = 1432;

  /* ---------- ayar tablosu (cihazdaki g_tabN_items sırası) ---------- */
  /* opts: genel seçenek sayfası; val: kartta görünen değer */
  var TABS = ['EKRAN', 'KAYIT', 'SÜRÜŞ', 'SİSTEM'];
  var ITEMS = [
    [['f_theme_color', 'Tema Seçimi', 'tema_renk_56'], ['f_night', 'Gece Modu', 'moon_56'], ['f_touchlock', 'Dokunma Kilidi', 'lock_56'], ['f_float_btn', 'Kısayol Tuşu', 'kisayol_56'],
      ['f_tone', 'Tuş Sesi', 'volume_56'], ['f_prev_link', 'Ekran Bölme', 'ekran_bolme_56'], ['f_cockpit', 'TM Kokpit', 'tire_56']],
    [['f_cycle', 'Döngü Kayıt', 'dongu_kayit_56'], ['f_osd', 'Zaman Damgası', 'zaman_damgasi_56'], ['f_mirror_b', 'Kamera Aynalama', 'kamera_ayna_56'], ['f_pixel', 'Çözünürlük', 'cozunurluk_56'],
      ['f_gsensor', 'Darbe Sensörü', 'bsd_warn_56'], ['f_foramt', 'SD Biçimlendir', 'sd_bicimlendir_56'], ['f_wifi_share', 'Medya Aktarım', 'wifi_56'], ['f_playback', 'Kayıt İzleme', 'camera_56']],
    [['f_speed_unit', 'Hız Birimi', 'hiz_birimi_56'], ['f_speed_trim', 'Hız Eşitleme', 'hiz_esitleme_56'], ['f_fatigue', 'Yorgunluk Uyarısı', 'coffee_56'], ['f_bsd', 'Kör Nokta (BSD)', 'bsd_warn_56'],
      ['f_gps_info', 'GPS Bilgileri', 'gps_56'], ['f_pressure', 'Lastik Basıncı', 'tire_56'], ['f_ride_stats', 'Sürüş İstatistikleri', 'hiz_birimi_56'], ['f_bakim', 'Teknik Bakım', 'dongu_kayit_56']],
    [['f_language', 'Dil', 'dil_56'], ['f_time', 'Tarih ve Saat', 'saat_56'], ['f_wifi_sw', 'Wi-Fi', 'wifi_56'], ['f_phone_audio', 'Ses Çıkışı', 'akilli_telefon_56'],
      ['f_reset_factory', 'Fabrika Ayarları', 'sifirla_56'], ['f_activation', 'Aktivasyon', 'aktivasyon_56'], ['f_about', 'Sistem Bilgisi', 'surum_56'], ['f_ota_update', 'Yazılım Güncelleme', 'ota_56']]
  ];
  /* genel seçenek sayfaları: id -> [seçenekler, varsayılan idx, açıklama başlığı, açıklama satırları] */
  var OPTS = {
    f_touchlock: [['Aktif', 'Pasif'], 0, 'Dokunma Kilidi', ['Sürüş sırasında yanlışlıkla', 'dokunmaları engeller.']],
    f_float_btn: [['Aktif', 'Pasif'], 0, 'Kısayol Tuşu', ['Ekranda yüzen kısayol', 'tuşunu gösterir.']],
    f_tone: [['Aktif', 'Pasif'], 0, 'Tuş Sesi', ['Dokunma sesini açar', 'ya da kapatır.']],
    f_prev_link: [['Tam Ekran', 'Ön Yol', 'Arka Yol', 'Çift Yönlü'], 0, 'Ekran Bölme', ['Kamera önizleme', 'düzenini seçin.']],
    f_cockpit: [['Aktif', 'Pasif'], 0, 'TM Kokpit', ['CarPlay üzerinde lastik ve', 'mola bilgisini gösterir.']],
    f_cycle: [['1 Dakika', '3 Dakika', '5 Dakika'], 2, 'Döngü Kayıt', ['Kayıt parçalarının', 'süresini seçin.']],
    f_osd: [['Aktif', 'Pasif'], 0, 'Zaman Damgası', ['Kayıtların üzerine', 'tarih ve saat yazar.']],
    f_mirror_b: [['Normal', 'Aynalı'], 0, 'Kamera Aynalama', ['Arka kamera görüntüsünü', 'ters çevirir.']],
    f_pixel: [['Dual FHD', '2K + 1080P'], 0, 'Çözünürlük', ['Kayıt çözünürlüğü.']],
    f_gsensor: [['Kapalı', 'Düşük', 'Orta', 'Yüksek'], 0, 'Darbe Sensörü', ['Darbe algılanınca', 'kaydı korur.']],
    f_foramt: [['İptal', 'Biçimlendir'], 0, 'SD Biçimlendir', ['Karttaki tüm kayıtlar silinir.']],
    f_wifi_share: [['Açık', 'Kapalı'], 1, 'Medya Aktarım', ['Kayıtları telefona', 'Wi-Fi ile aktarır.']],
    f_speed_unit: [['KM/H', 'MPH'], 0, 'Hız Birimi', ['Hız göstergesi birimi.']],
    f_speed_trim: [['%-10', '%-8', '%-5', '%-3', '%0', '%+3', '%+5'], 4, 'Hız Eşitleme', ['GPS hızını motosiklet', 'göstergesiyle eşitler.']],
    f_fatigue: [['Pasif', '45 dk', '60 dk', '75 dk', '90 dk'], 4, 'Yorgunluk Uyarısı', ['Belirli aralıklarla mola', 'hatırlatması verir.']],
    f_gps_info: [['Konum Bilgisi', 'Uydu Durumu'], 0, 'GPS Bilgileri', ['Konum ve uydu bilgileri.']],
    f_pressure: [['BAR', 'PSI'], 0, 'Lastik Basıncı', ['Basınç birimi.']],
    f_language: [['Türkçe', 'English', 'Deutsch', 'Français'], 0, 'Dil', ['Arayüz dili.']],
    f_time: [['GPS Otomatik', 'Manuel'], 0, 'Tarih ve Saat', ['Saati GPS’ten alır.']],
    f_wifi_sw: [['Aktif', 'Pasif'], 0, 'Wi-Fi', ['Cihaz Wi-Fi ağı.']],
    f_phone_audio: [['Telefon sesleri', 'Ride Play sesleri'], 0, 'Ses Çıkışı', ['Telefon ya da Ride Play', 'seslerini seçin.']],
    f_reset_factory: [['İptal', 'Sıfırla'], 0, 'Fabrika Ayarları', ['Tüm ayarlar varsayılana döner.']],
    f_activation: [['PIN'], 0, 'Aktivasyon', ['Cihaz etkinleştirme.']],
    f_about: [['Sürüm'], 0, 'Sistem Bilgisi', ['TripMate TMOS']],
    f_ota_update: [['SD / Web'], 0, 'Yazılım Güncelleme', ['SD kart ya da web ile', 'yazılımı güncelleyin.']],
    f_ride_stats: [['Detay'], 0, 'Sürüş İstatistikleri', ['Sürüş özetiniz.']]
  };

  function hh(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
  function optIdx(S, id) { var o = OPTS[id]; return S.opt && S.opt[id] != null ? S.opt[id] : (o ? o[1] : 0); }
  function colFor(txt, T2) { return txt === 'Aktif' || txt === 'Açık' ? T2.good : (txt === 'Pasif' || txt === 'Kapalı') ? T2.mute : T2.accentText; }
  function value(S, id) {
    var t = P.getT();
    if (id === 'f_theme_color') return [DASH[S.dash], t.accentText];
    if (id === 'f_night') return [hh(S.nightStart) + '–' + hh(S.nightEnd), t.accentText];
    if (id === 'f_bsd') return S.bsdSpeed <= 0 ? ['Kapalı', t.mute] : S.bsdSpeed === 1 ? ['Sürekli', t.accentText] : [BSD_THR[S.bsdSpeed] + '+ km/h', t.accentText];
    if (id === 'f_pressure') return S.opt && S.opt.f_pressure === 1 ? ['35 / 38 psi', t.accentText] : ['2.4 / 2.6 bar', t.accentText];
    if (id === 'f_playback') return ['Aç', t.accentText];
    if (id === 'f_ride_stats') return ['Detay', t.accentText];
    if (id === 'f_about') return ['V4.1.204', t.accentText];
    if (id === 'f_ota_update') return ['SD / Web', t.accentText];
    if (id === 'f_activation') return ['Etkin', t.good];
    if (id === 'f_foramt' || id === 'f_reset_factory') return ['Dikkat', t.red];
    if (id === 'f_bakim') { var d = bakimDue(S); return d ? [d + ' zamanı geldi', t.red] : [bakimOn(S) + ' aktif', t.accentText]; }
    var o = OPTS[id]; if (!o) return ['', t.mute];
    var txt = o[0][optIdx(S, id)]; return [txt, colFor(txt, t)];
  }
  /* bakım özeti (Bakım sayfası eklenince gerçek veriye bağlanır) */
  function bakimOn(S) { return G.TMScreens && G.TMScreens.bakim ? G.TMScreens.bakim.count(S).on : 0; }
  function bakimDue(S) { return G.TMScreens && G.TMScreens.bakim ? G.TMScreens.bakim.count(S).due : 0; }

  /* ---------- ortak çizim ---------- */
  function fillet(x, y, cx, cy, fillc, borc) {
    var c = P.getCtx(); c.save(); c.beginPath(); c.rect(x, y, 23, 23); c.clip();
    P.fillRect(x, y, 23, 23, fillc);
    c.beginPath(); c.arc(cx, cy, 23, 0, 6.2832); c.fillStyle = P.css(borc); c.fill();
    c.beginPath(); c.arc(cx, cy, 20, 0, 6.2832); c.fillStyle = P.css(T.bg); c.fill();
    c.restore();
  }
  function bubble(S, sel) {
    var fc = T.surface2, bc = P.mix(T.accent, T.bg, 60), fr = P.fillRR, fx = P.fillRect;
    if (!S.layout) {
      var Ya = 116 + sel * 120 - 10, Yb = Ya + 124;
      fr(380, 106, 1126, 604, 28, bc); if (sel === 0) fx(380, 106, 40, 40, bc);
      fr(48, Ya, 335, 124, 28, bc); fx(340, Ya, 43, 124, bc);
      fr(383, 109, 1120, 598, 25, fc); if (sel === 0) fx(383, 109, 40, 40, fc);
      fr(51, Ya + 3, 335, 118, 25, fc); fx(340, Ya + 3, 46, 118, fc);
      if (sel > 0) fillet(360, Ya - 20, 360, Ya - 20, fc, bc);
      fillet(360, Yb - 3, 360, Yb + 20, fc, bc);
    } else {
      var Al = 48 + sel * 362, Ar = Al + 378;
      fr(48, 211, 1464, 493, 28, bc); if (sel === 0) fx(48, 211, 40, 40, bc); if (sel === 3) fx(1472, 211, 40, 40, bc);
      fr(Al, 106, 378, 108, 28, bc); fx(Al, 190, 378, 24, bc);
      fr(51, 214, 1458, 487, 25, fc); if (sel === 0) fx(51, 214, 40, 40, fc); if (sel === 3) fx(1469, 214, 40, 40, fc);
      fr(Al + 3, 109, 372, 108, 25, fc); fx(Al + 3, 190, 372, 27, fc);
      if (sel > 0) fillet(Al - 20, 191, Al - 20, 191, fc, bc);
      if (sel < 3) fillet(Ar - 3, 191, Ar + 20, 191, fc, bc);
    }
  }
  function perPage(S) { return S.layout ? 8 : 9; }
  function tileRect(S, k) {
    if (S.layout) return [64 + (k % 4) * 362, 228 + Math.floor(k / 4) * 237, 346, 221];
    return [392 + (k % 3) * 374, 116 + Math.floor(k / 3) * 200, 354, 184];
  }
  function toast(S) { if (S.toastT > 0) P.banner(380, 14, 800, 110, 'check_36', 1.6, 'BİLGİ', S.toast, 0, -1); }

  /* ---------- Ayarlar ana menüsü ---------- */
  function drawSettings(S) {
    P.bg();
    P.card(64, 12, 120, 92, 20, T.surface, T.line, 2);
    P.iconC('back_48', 124, 58, T.fg);
    P.textC('B40', 780, P.tbase('B40', 58), 'AYARLAR', T.fg, 4);
    P.brand();
    bubble(S, S.tab);
    for (var t = 0; t < 4; t++) {
      var on = t === S.tab;
      if (!S.layout) {
        var ty = 116 + t * 120;
        P.card(64, ty, 300, 104, 20, on ? T.accent : T.surface, on ? T.accent : T.line, 2);
        if (on) P.fillRR(74, ty + 24, 8, 56, 4, T.onAccent);
        P.text('B38', on ? 100 : 94, P.tbase('B38', ty + 52), TABS[t], on ? T.onAccent : T.fg, 2);
      } else {
        var x0 = 64 + t * 362;
        P.card(x0, 116, 346, 88, 20, on ? T.accent : T.surface, on ? T.accent : T.line, 2);
        if (on) P.fillRR(x0 + 14, 136, 8, 48, 4, T.onAccent);
        P.text('B38', x0 + (on ? 40 : 34), P.tbase('B38', 160), TABS[t], on ? T.onAccent : T.fg, 2);
      }
    }
    var items = ITEMS[S.tab], n = items.length, pp = perPage(S), pages = Math.max(1, Math.ceil(n / pp));
    if (S.page >= pages) S.page = pages - 1;
    for (var k = 0; k < pp; k++) {
      var idx = S.page * pp + k; if (idx >= n) break;
      var it = items[idx], r = tileRect(S, k), tx = r[0], ty2 = r[1], tw = r[2], th = r[3];
      P.card(tx, ty2, tw, th, 22, T.surface, it[0].indexOf('f_theme') === 0 ? T.accent : T.line, 2);
      P.well(tx + 20, ty2 + 18, 76, 76, 18, T.chip);
      P.iconC(it[2], tx + 58, ty2 + 56, T.accent);
      P.iconC('next_36', tx + tw - 34, ty2 + 56, T.mute);
      var nf = 'B33'; if (P.tw(nf, it[1], 0) > tw - 36) nf = 'B30'; if (P.tw(nf, it[1], 0) > tw - 36) nf = 'B26';
      P.text(nf, tx + 20, ty2 + 150, it[1], T.fg, 0);
      var v = value(S, it[0]), vf = 'S44', avail = tw - 114 - 56;
      if (P.tw(vf, v[0], 0) > avail) vf = 'S36';
      P.text(vf, tx + 114, P.tbase(vf, ty2 + 56), v[0], v[1], 0);
    }
    var pg = (S.page + 1) + '/' + pages;
    if (!S.layout) {
      P.card(64, 596, 100, 80, 18, T.surface, T.line, 2); P.iconC('back_36', 114, 636, S.page > 0 ? T.fg : T.mute);
      P.textC('S36', 214, P.tbase('S36', 636), pg, T.mute, 0);
      P.card(264, 596, 100, 80, 18, T.surface, T.line, 2); P.iconC('next_36', 314, 636, S.page < pages - 1 ? T.fg : T.mute);
    } else {
      P.card(380, 26, 80, 64, 16, T.surface, T.line, 2); P.iconC('back_36', 420, 58, S.page > 0 ? T.fg : T.mute);
      P.textC('S36', 500, P.tbase('S36', 58), pg, T.mute, 0);
      P.card(540, 26, 80, 64, 16, T.surface, T.line, 2); P.iconC('next_36', 580, 58, S.page < pages - 1 ? T.fg : T.mute);
    }
    toast(S);
  }
  function touchSettings(S, x, y, ev) {
    if (x >= 54 && x <= 194 && y <= 114) { ev.back(); return true; }
    var items = ITEMS[S.tab], n = items.length, pp = perPage(S), pages = Math.max(1, Math.ceil(n / pp));
    if (S.layout) {
      if (y >= 116 && y <= 204 && x >= 64 && x < 1496) { var t = Math.floor((x - 64) / 362); if (t < 4 && (x - 64) % 362 < 346) { S.tab = t; S.page = 0; } return true; }
      if (y >= 20 && y <= 96 && x >= 370 && x <= 630) { if (x <= 470 && S.page > 0) S.page--; else if (x >= 530 && S.page < pages - 1) S.page++; return true; }
    } else {
      if (x >= 54 && x <= 374 && y >= 116 && y < 580) { var t2 = Math.floor((y - 116) / 120); if (t2 >= 0 && t2 < 4) { S.tab = t2; S.page = 0; } return true; }
      if (y >= 586 && y <= 696 && x <= 380) { if (x >= 54 && x <= 174 && S.page > 0) S.page--; else if (x >= 254 && x <= 374 && S.page < pages - 1) S.page++; return true; }
    }
    for (var k = 0; k < pp; k++) {
      var idx = S.page * pp + k; if (idx >= n) break;
      var r = tileRect(S, k);
      if (x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]) {
        var id = items[idx][0];
        if (id === 'f_theme_color') { S.dashsel = S.dash; ev.go('dashsel'); }
        else if (id === 'f_bsd') ev.go('bsd');
        else if (id === 'f_night') ev.go('night');
        else if (id === 'f_bakim') ev.go('bakim');
        else if (id === 'f_pressure') ev.go('tpms');
        else if (id === 'f_gps_info') ev.go('gps');
        else if (id === 'f_about') ev.go('about');
        else if (id === 'f_playback') ev.go('pb');
        else if (OPTS[id] && OPTS[id][0].length > 1) { S.optId = id; ev.go('opt'); }
        else ev.toast(items[idx][1]);
        return true;
      }
    }
    return false;
  }

  /* ---------- genel seçenek sayfası (tm_pages: sol açıklama, sağ seçenek kartları) ---------- */
  function drawOpt(S) {
    var id = S.optId, o = OPTS[id]; if (!o) { S.scr = 'settings'; return; }
    P.bg(); P.pageHead(o[2].toUpperCase(), 3);
    P.card(PG_L, 130, 440, 540, 22, T.surface, T.line, 2);
    P.well(PG_L + 24, 154, 76, 76, 18, T.chip);
    var ic = null; for (var t = 0; t < 4; t++) for (var i = 0; i < ITEMS[t].length; i++) if (ITEMS[t][i][0] === id) ic = ITEMS[t][i][2];
    if (ic) P.iconC(ic, PG_L + 62, 192, T.accent);
    P.text('B30', PG_L + 24, 290, o[2], T.fg, 0);
    for (var k = 0; k < o[3].length; k++) P.text('B20', PG_L + 24, 336 + k * 30, o[3][k], T.mute, 0);
    var n = o[0].length, cols = n > 4 ? 2 : 1, rows = Math.ceil(n / cols), x0 = PG_L + 470, w = (PG_R - x0 - (cols - 1) * 20) / cols, h = Math.min(120, (540 - (rows - 1) * 16) / rows);
    var cur = optIdx(S, id);
    for (var j = 0; j < n; j++) {
      var cx = x0 + (j % cols) * (w + 20), cy = 130 + Math.floor(j / cols) * (h + 16), sel = j === cur;
      P.card(cx, cy, w, h, 22, sel ? T.accent : T.surface, sel ? T.accent : T.line, 2);
      P.text('S44', cx + 32, P.tbase('S44', cy + h / 2), o[0][j], sel ? T.onAccent : T.fg, 0);
      if (sel) P.iconC('check_36', cx + w - 44, cy + h / 2, T.onAccent);
    }
    toast(S);
  }
  function touchOpt(S, x, y, ev) {
    if (x >= 54 && x <= 194 && y <= 114) { ev.back(); return true; }
    var id = S.optId, o = OPTS[id]; if (!o) return true;
    var n = o[0].length, cols = n > 4 ? 2 : 1, rows = Math.ceil(n / cols), x0 = PG_L + 470, w = (PG_R - x0 - (cols - 1) * 20) / cols, h = Math.min(120, (540 - (rows - 1) * 16) / rows);
    for (var j = 0; j < n; j++) {
      var cx = x0 + (j % cols) * (w + 20), cy = 130 + Math.floor(j / cols) * (h + 16);
      if (x >= cx && x <= cx + w && y >= cy && y <= cy + h) { S.opt = S.opt || {}; S.opt[id] = j; if (id === 'f_pressure') ev.change(); return true; }
    }
    return true;
  }

  /* ---------- Renk ve Görünüm ---------- */
  function colRect(k) { var w = Math.floor((PG_W - 100) / 6); return [PG_L + (k % 6) * (w + 20), 156 + Math.floor(k / 6) * 100, w, 88]; }
  function modeRect(k) { var w = Math.floor((PG_W - 40) / 3); return [PG_L + k * (w + 20), 400, w, 150]; }
  function drawTheme(S) {
    var names = G.TMEngine.ACC_NAMES;
    P.bg(); P.pageHead('RENK VE GÖRÜNÜM', 4);
    P.text('B26', PG_L, 140, 'Vurgu rengi', T.mute, 1);
    for (var k = 0; k < 12; k++) {
      var r = colRect(k), sel = S.color === k;
      P.card(r[0], r[1], r[2], r[3], 20, T.surface, sel ? T.fg : T.line, sel ? 4 : 2);
      P.disc(r[0] + r[2] / 2, r[1] + 32, 24, SW[k]);
      if (sel) P.iconC('check_36', r[0] + r[2] / 2, r[1] + 32, 0x000000);
      P.textC('B20', r[0] + r[2] / 2, P.tbase('B20', r[1] + 68), names[k], T.fg, 0);
    }
    P.text('B26', PG_L, 382, 'Görünüm', T.mute, 1);
    var ic = ['oto_56', 'moon_56', 'sun_56'];
    for (k = 0; k < 3; k++) {
      r = modeRect(k); sel = S.mode === k;
      P.card(r[0], r[1], r[2], r[3], 20, sel ? T.accent : T.surface, sel ? T.accent : T.line, 2);
      P.icon(ic[k], r[0] + 28, r[1] + r[3] / 2 - 28, sel ? T.onAccent : T.accent);
      P.text('S44', r[0] + 104, r[1] + 70, MODE_NAMES[k], sel ? T.onAccent : T.fg, 0);
      P.text('B20', r[0] + 104, r[1] + 106, MODE_SUB[k], sel ? T.onAccent : T.mute, 0);
    }
    P.text('B26', PG_L, 668, 'Menü düzeni', T.mute, 1);
    var ln = ['Yan sekme', 'Üst sekme'];
    for (k = 0; k < 2; k++) {
      var bx = 220 + k * 200; sel = S.layout === k;
      P.card(bx, 620, 190, 80, 20, sel ? T.accent : T.surface, sel ? T.accent : T.line, 2);
      P.textC('B26', bx + 95, P.tbase('B26', 660), ln[k], sel ? T.onAccent : T.fg, 0);
    }
    P.pillBtn(PG_R - 280, 620, 280, 80, 'KAYDET', true);
    toast(S);
  }
  function touchTheme(S, x, y, ev) {
    if (x >= 54 && x <= 194 && y <= 114) { ev.back(); return true; }
    for (var k = 0; k < 2; k++) { var bx = 220 + k * 200; if (x >= bx && x <= bx + 190 && y >= 620 && y <= 700) { S.layout = k; S.page = 0; return true; } }
    if (y >= 620 && y <= 700 && x >= PG_R - 280) { ev.toast('Tema kaydedildi'); ev.back(); return true; }
    for (k = 0; k < 12; k++) { var r = colRect(k); if (x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]) { S.color = k; ev.change(); return true; } }
    for (k = 0; k < 3; k++) { r = modeRect(k); if (x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]) { S.mode = k; ev.change(); return true; } }
    return true;
  }

  /* ---------- Tema Seçimi (gösterge önizleme penceresi) ---------- */
  var DS = { x: 294, y: 118, w: 972, h: 459 };
  var imgs = {}, imgBase = '', homeFn = null, prevCv = null;
  function setImgBase(b) { imgBase = b; }
  function setHome(fn) { homeFn = fn; }
  function dashImg(idx, night) {
    var k = idx + (night ? 'n' : 'd'); if (imgs[k]) return imgs[k].complete && imgs[k].naturalWidth ? imgs[k] : null;
    var im = new Image(); im.crossOrigin = 'anonymous'; im.src = imgBase + 'dash' + idx + '_' + (night ? 'n' : 'd') + '.webp'; imgs[k] = im; return null;
  }
  function chevron(cx, cy, dir, col) { P.capsule(cx + dir * 9, cy - 20, cx - dir * 9, cy, 3.5, col); P.capsule(cx - dir * 9, cy, cx + dir * 9, cy + 20, 3.5, col); }
  function drawPreview(S, idx, x, y, w, h) {   /* idx'in ana ekranı x,y,w,h içine */
    var c = P.getCtx();
    c.save(); P.rr(x, y, w, h, 14); c.clip();
    if (idx === 0 && homeFn) {
      if (!prevCv) { prevCv = document.createElement('canvas'); prevCv.width = 1560; prevCv.height = 720; }
      homeFn(prevCv.getContext('2d'), S, true);
      c.drawImage(prevCv, x, y, w, h);
    } else {
      var im = dashImg(idx, S.night);
      if (im) c.drawImage(im, x, y, w, h);
      else { P.fillRect(x, y, w, h, T.surface2); P.textC('S44', x + w / 2, P.tbase('S44', y + h / 2), DASH[idx], T.mute, 0); }
    }
    c.restore();
  }
  function drawDashSel(S) {
    P.bg(); P.pageHead('TEMA SEÇİMİ', 4);
    P.fillRR(DS.x, DS.y, DS.w, DS.h, 22, T.surface);
    drawPreview(S, S.dashsel, DS.x + 10, DS.y + 10, 952, 439);
    P.getCtx().save(); P.rr(DS.x + 1.5, DS.y + 1.5, DS.w - 3, DS.h - 3, 22); P.getCtx().lineWidth = 3; P.getCtx().strokeStyle = P.css(S.dashsel === S.dash ? T.accent : T.line); P.getCtx().stroke(); P.getCtx().restore();
    for (var s2 = 0; s2 < 2; s2++) {
      var cx = s2 === 0 ? DS.x - 74 : DS.x + DS.w + 74, cy = DS.y + DS.h / 2;
      P.disc(cx, cy, 50, T.surface); P.ringStroke(cx, cy, 50, 47, T.line); chevron(cx, cy, s2 === 0 ? 1 : -1, T.fg);
    }
    if (S.dashsel === S.dash) { var bx = DS.x + DS.w - 8, by = DS.y + 8; P.disc(bx, by, 36, T.accent); P.ringStroke(bx, by, 36, 33, T.bg); P.iconC('check_36', bx, by, T.onAccent); }
    var tot = DASH.length, x0 = 780 - ((tot - 1) * 28) / 2;
    for (var k = 0; k < tot; k++) P.disc(x0 + k * 28, DS.y + DS.h + 22, k === S.dashsel ? 8 : 6, k === S.dashsel ? T.accent : T.line);
    P.textC('S44', 780, P.tbase('S44', 650), DASH[S.dashsel], T.fg, 0);
    var mx = 1130, my = 640; P.disc(mx, my, 36, S.mirror ? T.accent : T.surface); P.ringStroke(mx, my, 36, 33, S.mirror ? T.accent : T.line);
    var ic = S.mirror ? T.onAccent : T.fg;
    P.tri(mx - 7, my - 13, mx - 7, my + 13, mx - 24, my + 13, ic); P.tri(mx + 7, my - 13, mx + 7, my + 13, mx + 24, my + 13, ic);
    for (var d = -16; d < 16; d += 8) P.fillRect(mx - 1, my + d, 3, 4, ic);
    P.pillBtn(PG_R - 280, 620, 280, 80, 'İLERİ', true);
    toast(S);
  }
  function touchDashSel(S, x, y, ev) {
    if (x >= 54 && x <= 194 && y <= 114) { ev.back(); return true; }
    var cy = DS.y + DS.h / 2;
    if (y >= cy - 70 && y <= cy + 70) {
      var d = 0; if (x >= DS.x - 140 && x <= DS.x + 20) d = -1; else if (x >= DS.x + DS.w - 20 && x <= DS.x + DS.w + 140) d = 1;
      if (d) { S.dashsel = (S.dashsel + d + DASH.length) % DASH.length; return true; }
    }
    if (x >= 1080 && x <= 1180 && y >= 590 && y <= 690) { S.mirror = !S.mirror; return true; }
    if (y >= 620 && y <= 700 && x >= PG_R - 280) { S.dash = S.dashsel; ev.change(); ev.go('theme', true); return true; }
    if (x >= DS.x && x <= DS.x + DS.w && y >= DS.y && y <= DS.y + DS.h && S.dashsel !== S.dash) { S.dash = S.dashsel; ev.change(); ev.toast('Tema: ' + DASH[S.dash]); return true; }
    return true;
  }

  /* ---------- Gece Modu ---------- */
  var NM = { y: 132, h: 300, cw: 706, lx: 64, rx: 790 };
  function nmColX(c) { return NM.lx + 28 + c * ((NM.cw - 56) / 2 + 25); }
  var NM_SEG_P = Math.floor((NM.cw - 56 + 8) / 10), NM_SEG_X = NM.rx + 28;
  function nmBtn(x, y, w, h, sym) {
    P.card(x, y, w, h, 20, T.surface2, T.line, 2);
    var cx = x + w / 2, cy = y + h / 2;
    if (sym === '<') { P.iconC('back_48', cx, cy, T.fg); return; }
    if (sym === '>') { P.iconC('next_48', cx, cy, T.fg); return; }
    P.capsule(cx - 16, cy, cx + 16, cy, 3.5, T.fg); if (sym === '+') P.capsule(cx, cy - 16, cx, cy + 16, 3.5, T.fg);
  }
  function drawNight(S) {
    P.bg(); P.pageHead('GECE MODU', 4);
    P.card(NM.lx, NM.y, NM.cw, NM.h, 22, T.surface, T.line, 2);
    P.icon('moon_28', NM.lx + 28, NM.y + 22, T.accent); P.text('B20', NM.lx + 68, NM.y + 44, 'GECE SAATLERİ', T.mute, 2);
    var lb = ['BAŞLANGIÇ', 'BİTİŞ'];
    for (var c = 0; c < 2; c++) {
      var x0 = nmColX(c), v = c ? S.nightEnd : S.nightStart;
      P.textC('B20', x0 + 150, NM.y + 96, lb[c], T.mute, 2); P.textC('N80', x0 + 150, NM.y + 186, hh(v), T.fg, 0);
      nmBtn(x0, NM.y + 206, 140, 76, '<'); nmBtn(x0 + 160, NM.y + 206, 140, 76, '>');
    }
    P.fillRect(nmColX(1) - 26, NM.y + 76, 2, 200, T.line);
    P.card(NM.rx, NM.y, NM.cw, NM.h, 22, T.surface, T.line, 2);
    P.icon('sun_28', NM.rx + 28, NM.y + 22, T.accent); P.text('B20', NM.rx + 68, NM.y + 44, 'GECE PARLAKLIĞI', T.mute, 2);
    nmBtn(NM.rx + 28, NM.y + 76, 120, 96, '-'); nmBtn(NM.rx + NM.cw - 148, NM.y + 76, 120, 96, '+');
    P.textC('N80', NM.rx + NM.cw / 2, NM.y + 152, '%' + S.nightBri, T.accentText, 0);
    for (var i = 0; i < 10; i++) { var sx = NM_SEG_X + i * NM_SEG_P, sy = NM.y + 200; if ((i + 1) * 10 <= S.nightBri) P.pill(sx, sy, NM_SEG_P - 8, 76, 12, T.accent); else P.well(sx, sy, NM_SEG_P - 8, 76, 12, T.track); }
    var ty = 462; P.card(PG_L, ty, PG_W, 150, 22, T.surface, T.line, 2);
    P.text('B26', PG_L + 28, ty + 44, 'Gece: ' + hh(S.nightStart) + ' – ' + hh(S.nightEnd) + '  ·  Parlaklık %' + S.nightBri, T.fg, 0);
    P.textR('B20', PG_R - 28, ty + 44, 'Görünüm Otomatik iken bu saatlerde gece teması açılır', T.mute, 0);
    var bx = PG_L + 28, bw = PG_W - 56, by = ty + 70, bh = 30;
    P.well(bx, by, bw, bh, 15, T.track);
    for (var m = 0; m < 1440; m += 5) {
      var n = S.nightStart > S.nightEnd ? (m >= S.nightStart || m < S.nightEnd) : (m >= S.nightStart && m < S.nightEnd);
      if (n) P.fillRect(bx + m * bw / 1440, by + 4, bw * 5 / 1440 + 1, bh - 8, T.accent);
    }
    var d = new Date(), mx = bx + (d.getHours() * 60 + d.getMinutes()) * bw / 1440; P.fillRect(mx - 2, by - 8, 4, bh + 16, T.fg);
    for (var h = 0; h <= 24; h += 6) P.textC('B20', bx + h * bw / 24, by + bh + 28, ('0' + (h % 24 === 0 && h ? 24 : h)).slice(-2), T.mute, 0);
    toast(S);
  }
  function touchNight(S, x, y, ev) {
    if (x >= 54 && x <= 194 && y <= 114) { ev.back(); return true; }
    var by = NM.y + 206;
    if (y >= by - 6 && y <= by + 82) {
      for (var c = 0; c < 2; c++) {
        var x0 = nmColX(c), key = c ? 'nightEnd' : 'nightStart';
        if (x >= x0 - 6 && x <= x0 + 146) { S[key] = (S[key] + 1440 - 10) % 1440; ev.change(); return true; }
        if (x >= x0 + 154 && x <= x0 + 306) { S[key] = (S[key] + 10) % 1440; ev.change(); return true; }
      }
    }
    if (y >= NM.y + 70 && y <= NM.y + 178) {
      if (x >= NM.rx + 20 && x <= NM.rx + 156 && S.nightBri > 10) { S.nightBri -= 10; return true; }
      if (x >= NM.rx + NM.cw - 156 && x <= NM.rx + NM.cw - 20 && S.nightBri < 100) { S.nightBri += 10; return true; }
    }
    if (y >= NM.y + 194 && y <= NM.y + 282 && x >= NM_SEG_X && x < NM_SEG_X + 10 * NM_SEG_P) { S.nightBri = Math.min(100, (Math.floor((x - NM_SEG_X) / NM_SEG_P) + 1) * 10); return true; }
    return true;
  }

  /* ---------- Kör Nokta (BSD) ---------- */
  var BSD = { spW: Math.floor((PG_W - 9 * 12) / 10), spH: 150, spY: 168, tgW: Math.floor((PG_W - 20) / 2), tgH: 120, tgY: 382, botY: 580, botH: 88, stW: 420 };
  BSD.snX0 = PG_L + BSD.stW + 24; BSD.snW = Math.floor((PG_W - BSD.stW - 24 - 28) / 3);
  function bsdState(S) { if (S.bsdSpeed <= 0) return 3; if (S.bsdSpeed === 1) return 2; return BSD_THR[S.bsdSpeed] < 50 ? 0 : 1; }
  function bsdTxt(S, style) { return S.bsdSpeed <= 0 ? 'PASİF' : S.bsdSpeed === 1 ? (style === 2 ? 'SÜREKLİ AKTİF' : 'SÜREKLİ') : (BSD_THR[S.bsdSpeed] + '+' + (style === 1 ? '' : ' km/h')); }
  function bsdSpX(i) { return PG_L + i * (BSD.spW + 12); } function bsdTgX(i) { return PG_L + i * (BSD.tgW + 20); } function bsdSnX(i) { return BSD.snX0 + i * (BSD.snW + 14); }
  function togglePill(x, y, on, dis) {
    var f = dis ? T.surface2 : (on ? T.good : T.surface2), b = dis ? T.line : (on ? T.good : T.line);
    P.card(x, y, 150, 64, 32, f, b, 2);
    P.textC('B26', x + 75, P.tbase('B26', y + 32), on ? 'AKTİF' : 'PASİF', dis ? T.mute : (on ? (T.night ? 0x04140A : 0xFFFFFF) : T.mute), 2);
  }
  function drawBsd(S) {
    P.bg(); P.pageHead('KÖR NOKTA UYARISI', 3);
    P.text('B26', PG_L, 152, 'DEVREYE GİRME HIZI', T.mute, 2);
    for (var i = 0; i < 10; i++) {
      var x = bsdSpX(i), y = BSD.spY, cx = x + BSD.spW / 2, sel = S.bsdSpeed === i;
      P.card(x, y, BSD.spW, BSD.spH, 22, sel ? T.accent : T.surface, sel ? T.accent : T.line, 2);
      P.well(cx - 44, y + 14, 88, 88, 44, sel ? T.surface : T.chip);
      if (i === 0) P.iconC('close_56', cx, y + 58, T.accentText); else P.textC('S44', cx, P.tbase('S44', y + 58), String(BSD_THR[i]), T.accentText, 0);
      P.textC('B20', cx, P.tbase('B20', y + 126), i === 0 ? 'Kapalı' : (i === 1 ? 'Sürekli' : 'km/h +'), sel ? T.onAccent : T.mute, 0);
    }
    var off = S.bsdSpeed === 0;
    P.text('B26', PG_L, 366, 'UYARI', T.mute, 2);
    if (off) P.text('B20', PG_L + P.tw('B26', 'UYARI', 2) + 16, 366, '(kör nokta kapalı)', T.mute, 1);
    var ti = ['cerceve_56', 'volume_56'], tt = ['Kamera Çizgileri', 'Sesli Alarm'], ts = ['Arka kamerada aracı kare içine alır', 'Buzzer ile sesli uyarı'];
    for (i = 0; i < 2; i++) {
      x = bsdTgX(i); y = BSD.tgY; var on = i === 0 ? S.bsdDraw : S.bsdNotice;
      P.card(x, y, BSD.tgW, BSD.tgH, 22, off ? T.surface2 : T.surface, T.line, 2);
      P.well(x + 20, y + 22, 76, 76, 18, off ? T.surface : T.chip); P.iconC(ti[i], x + 58, y + 60, off ? T.mute : T.accent);
      P.text('B33', x + 118, y + 54, tt[i], off ? T.mute : T.fg, 0); P.text('B20', x + 118, y + 88, ts[i], T.mute, 0);
      togglePill(x + BSD.tgW - 174, y + 28, on, off);
    }
    var bs = bsdState(S);
    P.text('B20', PG_L, 562, 'ANA EKRANDA', T.mute, 2);
    P.card(PG_L, BSD.botY, BSD.stW, BSD.botH, 18, T.bsdB[bs], T.bsdF[bs], 3);
    P.icon('bsd_warn_44', PG_L + 20, BSD.botY + 22, T.bsdF[bs]);
    P.text('B30', PG_L + 74, P.tbase('B30', BSD.botY + BSD.botH / 2), 'BSD', T.fg, 2);
    P.textR('B30', PG_L + BSD.stW - 22, P.tbase('B30', BSD.botY + BSD.botH / 2), bsdTxt(S, 2), T.bsdT[bs], 0);
    P.text('B20', BSD.snX0, 562, 'ALGILAMA HASSASİYETİ', T.mute, 2);
    var sT = ['DÜŞÜK', 'ORTA', 'YÜKSEK'], sS = ['Yakından hızlı', 'Dengeli (Önerilen)', 'Uzaktan erken'];
    for (i = 0; i < 3; i++) {
      x = bsdSnX(i); cx = x + BSD.snW / 2; sel = !off && S.bsdSens === i;
      P.card(x, BSD.botY, BSD.snW, BSD.botH, 20, off ? T.surface2 : (sel ? T.accent : T.surface), off ? T.line : (sel ? T.accent : T.line), 2);
      P.textC('B30', cx, P.tbase('B30', BSD.botY + 30), sT[i], off ? T.mute : (sel ? T.onAccent : T.fg), 1);
      P.textC('B20', cx, P.tbase('B20', BSD.botY + 64), sS[i], off ? T.mute : (sel ? T.onAccent : T.mute), 0);
    }
    toast(S);
  }
  function touchBsd(S, x, y, ev) {
    if (x >= 54 && x <= 194 && y <= 114) { ev.back(); return true; }
    if (y >= BSD.spY && y <= BSD.spY + BSD.spH) for (var i = 0; i < 10; i++) { var bx = bsdSpX(i); if (x >= bx - 6 && x <= bx + BSD.spW + 6) { S.bsdSpeed = i; ev.change(); return true; } }
    if (y >= BSD.tgY && y <= BSD.tgY + BSD.tgH && S.bsdSpeed !== 0) {
      if (x >= bsdTgX(0) && x <= bsdTgX(0) + BSD.tgW) { S.bsdDraw = !S.bsdDraw; return true; }
      if (x >= bsdTgX(1) && x <= bsdTgX(1) + BSD.tgW) { S.bsdNotice = !S.bsdNotice; return true; }
    }
    if (y >= BSD.botY && y <= BSD.botY + BSD.botH && S.bsdSpeed !== 0) for (i = 0; i < 3; i++) { bx = bsdSnX(i); if (x >= bx && x <= bx + BSD.snW) { S.bsdSens = i; return true; } }
    return true;
  }
  /* kör nokta uyarısı: ekran kenarlarında kırmızı şerit (hy_bsd_warn); sides: 1 sol, 2 sağ, 4 arka */
  function drawBsdWarn(sides, a) {
    var c = P.getCtx(), W = 1560, H = 720; if (a <= 0) return;
    c.save(); c.globalAlpha = Math.min(1, a);
    function edge(x0, y0, x1, y1, rx, ry, rw, rh) {
      var g = c.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, 'rgba(255,0,0,0.92)'); g.addColorStop(0.55, 'rgba(120,0,0,0.38)'); g.addColorStop(1, 'rgba(60,0,0,0)');
      c.fillStyle = g; c.fillRect(rx, ry, rw, rh);
    }
    if (sides & 1) { edge(0, 0, 108, 0, 0, 0, 108, H); P.iconC('bsd_warn_56', 62, H / 2, 0xFFD60A); }
    if (sides & 2) { edge(W, 0, W - 108, 0, W - 108, 0, 108, H); P.iconC('bsd_warn_56', W - 62, H / 2, 0xFFD60A); }
    if (sides & 4) { edge(0, H, 0, H - 90, 108, H - 90, W - 216, 90); P.iconC('bsd_warn_56', W / 2, H - 40, 0xFFD60A); }
    c.restore();
  }

  G.TMScreens = {
    DASH: DASH, ITEMS: ITEMS, OPTS: OPTS, value: value, hh: hh, bsdState: bsdState, bsdTxt: bsdTxt, bsdThr: BSD_THR,
    setImgBase: setImgBase, setHome: setHome, drawBsdWarn: drawBsdWarn,
    setT: function () { T = P.getT(); },
    draw: { settings: drawSettings, opt: drawOpt, theme: drawTheme, dashsel: drawDashSel, night: drawNight, bsd: drawBsd },
    touch: { settings: touchSettings, opt: touchOpt, theme: touchTheme, dashsel: touchDashSel, night: touchNight, bsd: touchBsd },
    extend: function (name, d, t) { this.draw[name] = d; this.touch[name] = t; },
    lib: { P: P, hh: hh, toast: toast, PG_L: PG_L, PG_R: PG_R, PG_W: PG_W, DASH: DASH }
  };
})(window);
