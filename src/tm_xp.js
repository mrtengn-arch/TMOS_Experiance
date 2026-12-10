/* Deneyim: canlı demo + sahneler (ana ekran, Ayarlar ve alt sayfalar) + parmak imleci. TMEngine, TMScreens ve TM_ASSETS gerekli. */
(function () {
  'use strict';
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
  var SC = window.TMScreens, E = window.TMEngine, P = E.P;
  var IMG_BASE = 'https://raw.githubusercontent.com/mrtengn-arch/TMOS_Experiance/main/img/';

  /* demo senaryosu: zaman t (sn) → hız, pusula, rakım, sensörler */
  function demoState(t, S) {
    S.spd = clamp(72 + 52 * Math.sin(t * 0.11) + 12 * Math.sin(t * 0.41), 0, 150);
    S.hdg = ((200 + t * 3.2 + 9 * Math.sin(t * 0.9)) % 360 + 360) % 360;
    S.alt = 1240 + 190 * Math.sin(t * 0.05);
    S.todayKm = 18.4 + t * 0.021;
    S.left = Math.max(0, 90 - Math.floor(t / 14) % 91);
    var c = t % 48, f = { bar: 2.4, temp: 32, batt: 33 }, r = { bar: 2.6, temp: 35, batt: 33 };
    if (c > 10 && c < 22) { var u = c < 14 ? ease((c - 10) / 4) : c > 19 ? 1 - ease((c - 19) / 3) : 1; f.bar = 2.4 - 0.75 * u; }
    if (c > 26 && c < 36) { var w = c < 29 ? ease((c - 26) / 3) : c > 33 ? 1 - ease((c - 33) / 3) : 1; r.batt = w > 0.66 ? 27 : w > 0.33 ? 31 : 33; }
    if (c > 38 && c < 47) { var v = c < 41 ? ease((c - 38) / 3) : c > 44 ? 1 - ease((c - 44) / 3) : 1; f.temp = Math.round(32 + 26 * v); }
    S.tp = [f, r];
    S.t = t;
    /* kör nokta: hız eşiğini aşıyorsa 30 sn'lik döngüde ara sıra kenar uyarısı */
    var thr = SC.bsdThr[S.bsdSpeed] || 0, bc = t % 30, sides = 0;
    if (S.bsdSpeed > 0 && S.spd >= thr) { if (bc > 8 && bc < 11.5) sides = 1; else if (bc > 21 && bc < 24.5) sides = 2; else if (bc > 26 && bc < 28.5) sides = 4; }
    S.warnSides = sides; S.warnA = sides ? Math.min(1, Math.min((bc % 1000), 1)) : 0;
    return S;
  }

  function init(root, opts) {
    opts = opts || {};
    var cv = root.querySelector('canvas'), ctx = cv.getContext('2d');
    SC.setImgBase(opts.imgBase || IMG_BASE);
    var S = {
      color: 0, night: true, mode: 1, t: 0, spd: 0, hdg: 312, alt: 1240, left: 90, todayKm: 18.4, clock: '--:--',
      rec: true, gps: true, wifi: true, cp: false, psi: false, mph: false, bsdState: 1, round: opts.round == null ? 36 : opts.round,
      tp: [{ bar: 2.4, temp: 32, batt: 33 }, { bar: 2.6, temp: 35, batt: 33 }],
      /* sahne durumu */
      scr: 'home', stack: [], tab: 0, page: 0, layout: 0, dash: 0, dashsel: 0, mirror: false, opt: {}, optId: null,
      bsdSpeed: 5, bsdDraw: true, bsdNotice: true, bsdSens: 1, nightStart: 1200, nightEnd: 360, nightBri: 50,
      bri: 80, vol: 60, bar: null, toast: '', toastT: 0, warnSides: 0, warnA: 0
    };
    var finger = root.querySelector('.xp-finger'), ripple = root.querySelector('.xp-ripple');
    var tDemo = 0, last = 0, lastNow = 0;

    function inNightWindow() { var d = new Date(), m = d.getHours() * 60 + d.getMinutes(); return S.nightStart > S.nightEnd ? (m >= S.nightStart || m < S.nightEnd) : (m >= S.nightStart && m < S.nightEnd); }
    function applyMode() {
      S.night = S.mode === 1 ? true : S.mode === 2 ? false : inNightWindow();
      S.psi = S.opt.f_pressure === 1; S.mph = S.opt.f_speed_unit === 1;
      S.bsdState = SC.bsdState(S);
    }

    /* ana ekranı başka tuvale çiz (Tema Seçimi önizlemesi) */
    SC.setHome(function (c2, s) {
      var oc = P.getCtx(), ot = P.getT(), s2 = Object.create(s); s2.round = 0; s2.scr = 'home';
      E.renderHome(c2, s2); P.setCtx(oc, ot);
    });

    /* ---------- gezinme ---------- */
    var ev = {
      go: function (scr, replace) { if (replace) S.stack.pop(); S.stack.push(S.scr); S.scr = scr; if (scr === 'settings') S.page = S.page || 0; },
      back: function () { S.scr = S.stack.length ? S.stack.pop() : 'home'; },
      toast: function (m) { S.toast = m; S.toastT = 3; },
      change: function () { applyMode(); }
    };

    /* ---------- ana ekran dokunma (cihazdaki hy_home_touch) ---------- */
    function homeTouch(x, y) {
      if (SC.bakim && SC.bakim.state(S)) { SC.setT(); return SC.bakim.touchAlert(S, x, y, S.t); }
      var dx = x - 520, dy = y - 143;
      if (dx * dx + dy * dy < 62 * 62) { S.mode = (S.mode + 1) % 3; applyMode(); ev.toast(['Görünüm: Otomatik', 'Görünüm: Hep gece', 'Görünüm: Hep gündüz'][S.mode]); return true; }
      if (S.dash === 0) {
        if (x >= 40 && x <= 440 && y >= 100 && y <= 544) { ev.go('tpms'); return true; }
        if (x >= 1120 && x <= 1520 && y >= 100 && y <= 544) { S.tab = 2; S.page = 0; ev.go('settings'); ev.go('opt'); S.optId = 'f_gps_info'; return true; }
        if (x >= 452 && x <= 632 && y >= 490 && y <= 568) { ev.go('settings'); S.tab = 2; ev.go('bsd'); return true; }
        if (y >= 566 && y <= 704) for (var i = 0; i < 6; i++) { var bx = 120 + i * 224; if (x >= bx - 10 && x <= bx + 210) { btn(i); return true; } }
      } else {
        if (x >= 1240 && x <= 1530 && y >= 640 && y <= 710) { btn(5); return true; }   /* diğer temalarda yalnız Ayarlar kısayolu */
      }
      return false;
    }
    function btn(i) {
      if (i === 0) ev.go('cam');
      else if (i === 1) { S.bri = S.bri >= 100 ? 10 : S.bri + 10; S.bar = { type: 'bri', t: 3 }; }
      else if (i === 2) { S.vol = S.vol >= 100 ? 10 : S.vol + 10; S.bar = { type: 'vol', t: 3 }; }
      else if (i === 3) ev.go('cp');
      else if (i === 4) ev.go('pb');
      else if (i === 5) { S.page = 0; ev.go('settings'); }
    }

    /* ---------- çizim ---------- */
    function drawStub(title, line) {
      P.bg(); P.pageHead(title, 4); var T2 = P.getT();
      P.card(64, 130, 1432, 540, 22, T2.surface, T2.line, 2);
      P.textC('S44', 780, P.tbase('S44', 360), line, T2.fg, 0);
      P.textC('B26', 780, 430, 'Bu ekran demoda yer almıyor', T2.mute, 0);
    }
    function drawOverlays() {
      var T2 = P.getT();
      if (SC.bakim && S.scr === 'home') SC.bakim.drawAlert(S, S.t);
      if (S.scr === 'home' && S.warnSides) SC.drawBsdWarn(S.warnSides, S.warnA);
      if (S.bar && S.bar.t > 0 && (S.scr === 'home' || S.scr === 'cp')) {
        var v = S.bar.type === 'bri' ? S.bri : S.vol, seg = Math.min(10, Math.max(0, Math.round(v / 10)));
        P.banner(380, S.scr === 'cp' ? 66 : 14, 800, S.scr === 'cp' ? 88 : 110, S.bar.type === 'bri' ? 'sun_56' : 'volume_56', S.scr === 'cp' ? 0.85 : 1.6, S.bar.type === 'bri' ? 'PARLAKLIK' : 'SES', null, v, seg);
      } else if (S.toastT > 0 && S.scr === 'home') P.banner(380, 14, 800, 110, 'check_36', 1.6, 'BİLGİ', S.toast, 0, -1);
    }
    function homeStatic() {
      /* Hibrit dışındaki temalar: dışa aktarılmış ana ekran görseli + Ayarlar kısayolu */
      var im = new Image(), key = 'h' + S.dash + (S.night ? 'n' : 'd');
      homeStatic.c = homeStatic.c || {};
      var c = homeStatic.c[key];
      if (!c) { c = homeStatic.c[key] = new Image(); c.crossOrigin = 'anonymous'; c.src = IMG_BASE + 'dash' + S.dash + '_' + (S.night ? 'n' : 'd') + '.webp'; }
      P.begin(ctx, S);
      var T2 = P.getT(); P.fillRect(0, 0, 1560, 720, T2.bg);
      if (c.complete && c.naturalWidth) ctx.drawImage(c, 0, 0, 1560, 720);
      else P.textC('S44', 780, 360, SC.DASH[S.dash], T2.mute, 0);
      P.card(1240, 640, 290, 70, 20, T2.surface, T2.line, 2); P.iconC('settings_44', 1290, 675, T2.accent); P.text('B26', 1320, P.tbase('B26', 675), 'AYARLAR', T2.fg, 1);
      drawOverlays(); P.end();
    }
    function frame(now) {
      requestAnimationFrame(frame);
      if (cv.offsetParent === null) return;
      if (now - last < 33) return; last = now;
      var dt = lastNow ? Math.min(0.2, (now - lastNow) / 1000) : 0; lastNow = now;
      var d = new Date();
      S.clock = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
      if (S.scr === 'home' || S.scr === 'cp') tDemo += dt;     /* menülerde demo durur */
      demoState(tDemo, S);
      if (SC.bakim && S.scr === 'home' && !S.bakimDone && tDemo > 42 && !SC.bakim.state(S)) { S.bakimDone = tDemo; SC.bakim.startAlert(S, tDemo); }
      if (SC.bakim) SC.bakim.tick(S, tDemo);
      if (S.bakimDone && tDemo - S.bakimDone > 150) S.bakimDone = 0;
      if (S.scr !== 'home') { S.warnSides = 0; }
      if (S.toastT > 0) S.toastT -= dt;
      if (S.bar && S.bar.t > 0) { S.bar.t -= dt; }
      applyMode();
      if (S.scr === 'home') {
        if (S.dash === 0) { E.renderHome(ctx, S); P.overlay(ctx, S); drawOverlays(); P.end(); }
        else homeStatic();
        return;
      }
      P.begin(ctx, S); SC.setT();
      var fn = SC.draw[S.scr];
      if (fn) fn(S); else drawStub({ cam: 'KAMERA', pb: 'KAYITLAR', tpms: 'LASTİK BASINCI' }[S.scr] || 'EKRAN', { cam: 'Kamera önizleme', pb: 'Kayıt izleme', tpms: 'Lastik basıncı ayarları' }[S.scr] || '');
      if (S.scr === 'cp') drawOverlays();
      P.end();
    }

    /* ---------- dokunma / fare ---------- */
    function pt(e) {
      var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * (cv.width / r.width), y = (e.clientY - r.top) * (cv.height / r.height);
      return { x: x, y: y, px: e.clientX - r.left, py: e.clientY - r.top };
    }
    function fingerAt(p) { finger.style.transform = 'translate(' + (p.px - 8) + 'px,' + (p.py - 4) + 'px)'; }
    function hit(x, y) {
      if (S.scr === 'home') return homeTouch(x, y);
      var t = SC.touch[S.scr];
      if (t) { SC.setT(); return t(S, x, y, ev); }
      if (x >= 54 && x <= 194 && y <= 114) { ev.back(); return true; }   /* bilinmeyen sahne: geri */
      return false;
    }
    root.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { finger.style.opacity = 1; fingerAt(pt(e)); } });
    root.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') finger.style.opacity = 0; });
    root.addEventListener('pointerdown', function (e) {
      var p = pt(e); fingerAt(p); finger.style.opacity = 1; finger.classList.add('press');
      ripple.style.left = p.px + 'px'; ripple.style.top = p.py + 'px';
      ripple.classList.remove('go'); void ripple.offsetWidth; ripple.classList.add('go');
      if (p.x >= 0 && p.x < 1560 && p.y >= 0 && p.y < 720) { SC.setT(); hit(p.x, p.y); }
      if (e.pointerType !== 'mouse') { clearTimeout(init._ft); init._ft = setTimeout(function () { finger.style.opacity = 0; }, 650); }
    });
    root.addEventListener('pointerup', function () { finger.classList.remove('press'); });

    requestAnimationFrame(frame);
    return { S: S, go: function (scr) { S.scr = scr; }, ev: ev };
  }
  window.TMXP = { init: init };
})();
