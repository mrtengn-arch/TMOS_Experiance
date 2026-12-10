/* Deneyim: canlı demo + parmak imleci + dokunma. TMEngine ve TM_ASSETS gerekli. */
(function () {
  'use strict';
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  function demoState(t, S) {
    /* hız: yavaş dalgalanma */
    S.spd = clamp(72 + 52 * Math.sin(t * 0.11) + 12 * Math.sin(t * 0.41), 0, 150);
    /* pusula: yavaş dönüş + titreşim */
    S.hdg = ((200 + t * 3.2 + 9 * Math.sin(t * 0.9)) % 360 + 360) % 360;
    /* rakım */
    S.alt = 1240 + 190 * Math.sin(t * 0.05);
    S.todayKm = 18.4 + t * 0.021;
    S.left = Math.max(0, 90 - Math.floor(t / 14) % 91);
    /* TPMS: 48 sn'lik döngü */
    var c = t % 48, f = { bar: 2.4, temp: 32, batt: 33 }, r = { bar: 2.6, temp: 35, batt: 33 };
    function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
    if (c > 10 && c < 22) { var u = c < 14 ? ease((c - 10) / 4) : c > 19 ? 1 - ease((c - 19) / 3) : 1; f.bar = 2.4 - 0.75 * u; }
    if (c > 26 && c < 36) { var w = c < 29 ? ease((c - 26) / 3) : c > 33 ? 1 - ease((c - 33) / 3) : 1; r.batt = w > 0.66 ? 27 : w > 0.33 ? 31 : 33; }
    if (c > 38 && c < 47) { var v = c < 41 ? ease((c - 38) / 3) : c > 44 ? 1 - ease((c - 44) / 3) : 1; f.temp = Math.round(32 + 26 * v); }
    S.tp = [f, r];
    S.t = t;
    return S;
  }

  function init(root, opts) {
    opts = opts || {};
    var cv = root.querySelector('canvas'), ctx = cv.getContext('2d');
    var S = {
      color: 0, night: true, mode: 1, t: 0, spd: 0, hdg: 312, alt: 1240, left: 90, todayKm: 18.4, clock: '--:--',
      rec: true, gps: true, wifi: true, cp: false, psi: false, mph: false, bsdState: 3, round: opts.round == null ? 36 : opts.round,
      tp: [{ bar: 2.4, temp: 32, batt: 33 }, { bar: 2.6, temp: 35, batt: 33 }]
    };
    var finger = root.querySelector('.xp-finger'), ripple = root.querySelector('.xp-ripple');
    var t0 = performance.now(), last = 0, paused = false;

    function isNightAuto() { var h = new Date().getHours(); return h >= 20 || h < 6; }
    function applyMode() { S.night = S.mode === 1 ? true : S.mode === 2 ? false : isNightAuto(); }

    function frame(now) {
      requestAnimationFrame(frame);
      if (cv.offsetParent === null) return;         // gizliyken çizme
      if (now - last < 33) return; last = now;       // ~30 fps
      var d = new Date();
      S.clock = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
      if (!paused) demoState((now - t0) / 1000, S);
      applyMode();
      TMEngine.renderHome(ctx, S);
    }

    /* koordinat dönüşümü */
    function pt(e) {
      var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * (cv.width / r.width), y = (e.clientY - r.top) * (cv.height / r.height);
      return { x: x, y: y, px: e.clientX - r.left, py: e.clientY - r.top };
    }
    function fingerAt(p) { finger.style.transform = 'translate(' + (p.px - 8) + 'px,' + (p.py - 4) + 'px)'; }

    function hit(x, y) {
      /* tema rozeti: Otomatik → Hep gece → Hep gündüz (cihazdaki davranış) */
      var dx = x - 520, dy = y - 143;
      if (dx * dx + dy * dy < 62 * 62) { S.mode = (S.mode + 1) % 3; return 'mode'; }
      return null;
    }

    var down = false;
    root.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { finger.style.opacity = 1; fingerAt(pt(e)); } });
    root.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') finger.style.opacity = 0; });
    root.addEventListener('pointerdown', function (e) {
      var p = pt(e); fingerAt(p); finger.style.opacity = 1; finger.classList.add('press');
      ripple.style.left = p.px + 'px'; ripple.style.top = p.py + 'px';
      ripple.classList.remove('go'); void ripple.offsetWidth; ripple.classList.add('go');
      hit(p.x, p.y);
      if (e.pointerType !== 'mouse') { clearTimeout(init._ft); init._ft = setTimeout(function () { finger.style.opacity = 0; }, 650); }
    });
    root.addEventListener('pointerup', function () { finger.classList.remove('press'); });

    requestAnimationFrame(frame);
    return { S: S, pause: function (v) { paused = v; } };
  }
  window.TMXP = { init: init };
})();
