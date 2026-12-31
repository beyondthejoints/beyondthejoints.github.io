/* Beyond the Joints: header, footer, language switch and every interactive part. */
(function () {
  'use strict';
  var D = window.BTJ, AR = window.BTJ_AR || {};
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var lang = store.get('btj-lang') === 'ar' ? 'ar' : 'en';
  var page = document.body.dataset.page;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tr = function (en, ar) { return lang === 'ar' ? ar : en; };
  var L = function (o) { return o[lang] || o.en; };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var ARROW = '<svg class="arrow" viewBox="0 0 52 16" aria-hidden="true"><path d="M0 8h50M43 1.5 50 8l-7 6.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var TICK = '<svg class="tick" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8.5 6.2 13 14 3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var WAVE = function (fill) { return '<svg class="wave" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path fill="' + fill + '" d="M0 58C210 96 420 84 640 40 830 2 1010 34 1200 70V120H0Z"/></svg>'; };
  var NAV = [
    ['understanding', 'Understanding RA', 'فهم الروماتويد'],
    ['symptoms', 'Signs & Symptoms', 'العلامات والأعراض'],
    ['myths', 'Myths vs Facts', 'خرافات وحقائق'],
    ['beyond', 'Beyond the Joints', 'أبعد من المفاصل'],
    ['living', 'Living with RA', 'الحياة مع الروماتويد'],
    ['about', 'About', 'عن المشروع']
  ];
  var CROSS = '<svg class="tick" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var root = document.documentElement;
  function still() { return root.classList.contains('calm') || matchMedia('(prefers-reduced-motion:reduce)').matches; }
  function comfort() { var z = store.get('btj-size'); if (z && z !== '0') root.dataset.size = z; else delete root.dataset.size; root.classList.toggle('calm', store.get('btj-calm') === '1'); root.classList.toggle('night', store.get('btj-theme') === 'night'); var tc = $('meta[name=theme-color]'); if (tc) tc.content = store.get('btj-theme') === 'night' ? '#14152f' : '#f9e5f3'; }
  comfort();
  var member = null;
  try { member = JSON.parse(store.get('btj-club') || 'null'); } catch (e) {}

  function logo() { return '<a class="logo display" href="index.html">' + tr('<span>Beyond</span><span>the Joints</span>', '<span>أبعد من</span><span>المفاصل</span>') + '</a>'; }
  function clubLabel() { return member ? TICK + tr('Beyond Club member', 'عضو في نادي أبعد') : tr('Join the Beyond Club', 'انضم إلى نادي أبعد'); }

  function chrome() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    var links = NAV.map(function (n) { return '<a href="' + n[0] + '.html"' + (page === n[0] ? ' aria-current="page"' : '') + '>' + tr(n[1], n[2]) + '</a>'; }).join('');
    $('#chrome-top').innerHTML =
      '<div class="strip"><div class="wrap"><button type="button" data-act="connect">' + tr('Connect with us', 'تواصل معنا') + '</button>' +
      '<button type="button" data-act="comfort" class="aa"><b aria-hidden="true">Aa</b> ' + tr('Display', 'العرض') + '</button>' +
      '<div class="lang" role="group" aria-label="' + tr('Language', 'اللغة') + '"><button type="button" data-lang="en" aria-pressed="' + (lang === 'en') + '">ENG</button><button type="button" data-lang="ar" aria-pressed="' + (lang === 'ar') + '">عربي</button></div></div></div>' +
      '<header class="head"><div class="wrap">' + logo() +
      '<nav class="nav" id="nav" aria-label="' + tr('Main', 'الرئيسية') + '">' + links + '<button type="button" class="btn club-btn" data-act="club">' + clubLabel() + '</button></nav>' +
      '<button type="button" class="btn club-btn" data-act="club">' + clubLabel() + '</button>' +
      '<button type="button" class="burger" aria-expanded="false" aria-controls="nav" aria-label="' + tr('Menu', 'القائمة') + '"><span></span><span></span><span></span></button>' +
      '</div></header>';
    $('#chrome-bottom').innerHTML =
      '<footer class="foot">' + WAVE('#6b276b') + '<div class="wrap"><div class="cols"><div>' + logo() +
      '<p>' + tr('Understanding the chronic autoimmune disease that affects more than just joints.', 'لنفهم المرض المناعي الذاتي المزمن الذي يؤثر في أكثر من المفاصل.') + '</p></div>' +
      '<div><h4>' + tr('Explore', 'استكشف') + '</h4><ul>' + NAV.map(function (n) { return '<li><a href="' + n[0] + '.html">' + tr(n[1], n[2]) + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h4>' + tr('Important', 'تنبيه مهم') + '</h4><p>' + tr('This website is for awareness and education. It does not give medical advice and cannot diagnose. If you have symptoms, please see a doctor.', 'هذا الموقع للتوعية والتثقيف، ولا يقدّم نصيحة طبية ولا يغني عن التشخيص. إذا كانت لديك أعراض فراجع الطبيب.') + '</p>' +
      '<p style="margin-top:10px"><a href="about.html#references">' + tr('Sources', 'المصادر') + '</a></p></div></div>' +
      '<p class="fine">' + tr('A senior capstone project by Salwa Bawazir, Department of Visual Communication, Dar Al-Hekma University, 2026.', 'مشروع تخرّج من إعداد سلوى باوزير، قسم الاتصال البصري، جامعة دار الحكمة، 2026.') + ' ' + tr('Content last updated December 2026.', 'آخر تحديث للمحتوى: ديسمبر 2026.') + '</p></div></footer>';
  }

  function fitNav() {
    root.classList.remove('compact', 'tight');
    var w = $('.head .wrap'), over = function () { return w && w.scrollWidth > w.clientWidth + 1; };
    if (over()) root.classList.add('tight');
    if (over()) root.classList.add('compact');
  }
  var fitT; addEventListener('resize', function () { cancelAnimationFrame(fitT); fitT = requestAnimationFrame(fitNav); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitNav(); });

  function statics() {
    $$('[data-i18n]').forEach(function (el) {
      if (el._en === undefined) el._en = el.innerHTML;
      var a = AR[el.dataset.i18n];
      el.innerHTML = lang === 'ar' && a ? a : el._en;
    });
    $$('[data-arrow]').forEach(function (el) { if (!$('.arrow', el)) el.insertAdjacentHTML('beforeend', ARROW); });
  }

  /* ---------- Jo the joint + confetti ---------- */
  function joSvg(mood) {
    var mouth = mood === 'wow' ? '<ellipse cx="60" cy="87" rx="5.5" ry="6.5" fill="#1f2048"/>' : mood === 'sad' ? '<path d="M52 89q8-8 16 0" fill="none" stroke="#1f2048" stroke-width="3.2" stroke-linecap="round"/>' : '<path d="M50 83q10 11 20 0" fill="none" stroke="#1f2048" stroke-width="3.2" stroke-linecap="round"/>';
    var shape = '<circle cx="41" cy="30" r="22"/><circle cx="79" cy="30" r="22"/><circle cx="41" cy="122" r="22"/><circle cx="79" cy="122" r="22"/><rect x="36" y="30" width="48" height="92" rx="10"/>';
    return '<svg viewBox="0 0 120 152" aria-hidden="true"><path class="jo-arm" d="M86 84l18-16" fill="none" stroke="#8e3a8c" stroke-width="7" stroke-linecap="round"/><path d="M34 84 18 96" fill="none" stroke="#8e3a8c" stroke-width="7" stroke-linecap="round"/>' +
      '<g fill="#8e3a8c" stroke="#8e3a8c" stroke-width="8">' + shape + '</g><g fill="#fdeee9">' + shape + '</g>' +
      '<ellipse cx="40" cy="82" rx="7" ry="4.5" fill="#f59ab0" opacity=".75"/><ellipse cx="80" cy="82" rx="7" ry="4.5" fill="#f59ab0" opacity=".75"/>' +
      '<g class="jo-eyes" fill="#1f2048"><circle cx="48" cy="70" r="5"/><circle cx="72" cy="70" r="5"/></g><circle cx="49.6" cy="68.4" r="1.6" fill="#fff"/><circle cx="73.6" cy="68.4" r="1.6" fill="#fff"/>' + mouth + '</svg>';
  }
  var jo = (function () {
    var el = document.createElement('div'); el.className = 'jo';
    el.innerHTML = '<div class="jo-bubble" role="status" hidden></div><button type="button" class="jo-btn"></button><button type="button" class="jo-x">&times;</button>';
    if (store.get('btj-jo-off') !== '1') document.body.appendChild(el);
    var bub = $('.jo-bubble', el), btn = $('.jo-btn', el), t, n = -1;
    function say(text, mood, ms) {
      btn.innerHTML = joSvg(mood); bub.textContent = text; bub.hidden = false;
      el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop');
      clearTimeout(t); t = setTimeout(function () { bub.hidden = true; btn.innerHTML = joSvg(); }, ms || 6500);
    }
    btn.innerHTML = joSvg();
    btn.onclick = function () { var tips = D.jo[page] || D.jo.home; n = (n + 1) % tips.length; say(L(tips[n]), n % 2 ? 'wow' : ''); };
    $('.jo-x', el).onclick = function () { el.remove(); store.set('btj-jo-off', '1'); toast(tr('Jo is hidden. Bring Jo back from Display.', 'تم إخفاء جو. يمكنك إعادته من العرض.')); };
    bub.onclick = function () { bub.hidden = true; };
    return { el: el, say: say, label: function () { btn.setAttribute('aria-label', tr('Jo the joint: tap for a tip', 'جو المفصل: اضغط للحصول على معلومة')); $('.jo-x', el).setAttribute('aria-label', tr('Hide Jo', 'إخفاء جو')); bub.hidden = true; },
      hello: function () { setTimeout(function () { if (store.get('btj-jo-met')) { if (innerWidth > 860) btn.onclick(); } else { store.set('btj-jo-met', '1'); say(L(D.jo.hello), 'wow', 8000); } }, 1400); } };
  })();
  function confetti() {
    if (still()) return;
    var box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
    var cols = ['#8e3a8c', '#eb1348', '#d4b3d5', '#3e5ab1', '#f9c5d1', '#982691'];
    for (var i = 0; i < 70; i++) box.insertAdjacentHTML('beforeend', '<i style="left:' + Math.random() * 100 + '%;background:' + cols[i % cols.length] + ';--r:' + (Math.random() * 720 - 360) + 'deg;--x:' + (Math.random() * 160 - 80) + 'px;animation-delay:' + Math.random() * .5 + 's;animation-duration:' + (1.8 + Math.random() * 1.4) + 's;border-radius:' + (i % 3 ? '3px' : '50%') + '"></i>');
    document.body.appendChild(box);
    try { box.popover = 'manual'; box.showPopover(); } catch (e) {}
    setTimeout(function () { box.remove(); }, 3800);
  }

  /* ---------- parts ---------- */
  var parts = [];
  function part(sel, fn) { parts.push(function () { var el = $(sel); if (el) fn(el); }); }

  var handTimer;
  part('#hand', function (el) {
    var pos = [[55, 16], [39.4, 37.3], [28, 51], [53.9, 69.1]], cap = $('#hand-cap'), cur = -1;
    clearInterval(handTimer);
    $$('.spot', el).forEach(function (b) { b.remove(); });
    cap.innerHTML = '<b>' + tr('Tap a joint', 'اضغط على مفصل') + '</b>' + tr('Each red point has something to tell you.', 'لكل نقطة حمراء معلومة.');
    var playing = false;
    function stop() { clearInterval(handTimer); playing = false; cap.setAttribute('aria-live', 'polite'); }
    function play() { stop(); playing = true; cap.setAttribute('aria-live', 'off'); handTimer = setInterval(function () { if (!document.hidden) show((cur + 1) % 4); }, 5000); }
    function show(i) {
      cur = i;
      $$('.spot', el).forEach(function (s, k) { s.classList.toggle('on', k === i); });
      cap.classList.remove('pop'); void cap.offsetWidth; cap.classList.add('pop');
      cap.innerHTML = '<b>' + tr('Did you know?', 'هل تعلم؟') + ' ' + (i + 1) + '/4</b>' + L(D.handFacts[i]) +
        '<span class="ctl"><button type="button" data-h="next">' + tr('Next fact', 'المعلومة التالية') + '</button><button type="button" data-h="play" aria-pressed="' + playing + '">' + (playing ? tr('Pause', 'إيقاف مؤقت') : tr('Play', 'تشغيل')) + '</button></span>';
    }
    cap.onclick = function (e) {
      var b = e.target.closest('[data-h]'); if (!b) return;
      if (b.dataset.h === 'next') { stop(); show((cur + 1) % 4); } else { playing ? stop() : play(); show(Math.max(cur, 0)); }
      var again = $('[data-h="' + b.dataset.h + '"]', cap); if (again) again.focus({ preventScroll: true });
    };
    pos.forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'spot'; b.style.setProperty('--x', p[0] + '%'); b.style.setProperty('--y', p[1] + '%');
      b.setAttribute('aria-label', tr('Fact ', 'معلومة ') + (i + 1)); b.innerHTML = '<i></i>';
      b.onclick = function () { stop(); show(i); };
      el.appendChild(b);
    });
    if (!still()) { play(); show(0); }
  });

  part('#joint-box', function (box) {
    var choice = store.get('btj-knee') || 'a';
    box.innerHTML =
      '<div class="review"><b>' + tr('Design review', 'مراجعة التصميم') + '</b><span>' + tr('Two versions of this picture. Pick the one to keep:', 'نسختان من هذه الصورة. اختر التي ستبقى:') + '</span>' +
      '<div class="seg"><button type="button" data-k="a">' + tr('A. Interactive drawing', 'أ. رسم تفاعلي') + '</button><button type="button" data-k="b">' + tr('B. Mockup picture', 'ب. صورة النموذج') + '</button></div></div><div id="joint-view"></div>';
    function show() {
      $$('.seg button', box).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.k === choice); });
      var v = $('#joint-view');
      if (choice === 'b') { v.innerHTML = '<img class="orig" src="assets/knee-original.jpg" width="1050" height="600" alt="' + tr('Diagram comparing a healthy joint with a joint affected by rheumatoid arthritis', 'رسم يقارن بين مفصل سليم ومفصل مصاب بالتهاب المفاصل الروماتويدي') + '">'; return; }
      v.innerHTML = '<div class="joint"><div class="joint-fig">' +
        '<svg viewBox="0 0 400 420" role="img" aria-label="' + tr('A joint changing from healthy to rheumatoid arthritis', 'مفصل يتغير من سليم إلى مصاب بالروماتويد') + '">' +
        '<ellipse class="j-capsule" cx="200" cy="235" rx="112" ry="100"/>' +
        '<path class="j-bone" d="M158-4V112c0 34-50 42-50 88 0 34 40 44 92 44s92-10 92-44c0-46-50-54-50-88V-4Z"/>' +
        '<path class="j-cart" d="M117 216c10 24 44 28 83 28s73-4 83-28"/><path class="j-cart rough" d="M117 216c10 24 44 28 83 28s73-4 83-28"/>' +
        '<g class="j-lower"><path class="j-bone" d="M164 424V338c0-32-58-30-58-62 0-14 42-18 94-18s94 4 94 18c0 32-58 30-58 62v86Z"/>' +
        '<path class="j-cart" d="M116 268c20-10 148-10 168 0"/><circle class="j-erosion" cx="112" cy="285" r="8"/></g>' +
        '<circle class="j-erosion" cx="111" cy="204" r="11"/><circle class="j-erosion" cx="289" cy="206" r="10"/>' +
        '<circle class="j-pain" cx="86" cy="236" r="14"/><circle class="j-pain" cx="314" cy="236" r="14"/></svg>' +
        D.jointParts.map(function (p, i) { return '<button type="button" class="jspot" style="--x:' + p.x + '%;--y:' + p.y + '%" aria-pressed="false" aria-label="' + L(p.name) + '">' + (i + 1) + '</button>'; }).join('') +
        '</div><div class="joint-side"><p class="eyebrow">' + tr('Tap a stage, or drag the slider', 'اضغط على مرحلة أو اسحب المؤشر') + '</p><p class="state" aria-live="polite"></p>' +
        '<div class="seg stages" role="group" aria-label="' + tr('Stage', 'المرحلة') + '">' + D.jointStates.map(function (s, i) { return '<button type="button" data-s="' + i * 50 + '" aria-pressed="false">' + (i + 1) + '. ' + L(s) + '</button>'; }).join('') + '</div>' +
        '<input class="range" type="range" min="0" max="100" value="0" aria-label="' + tr('From healthy joint to rheumatoid arthritis', 'من مفصل سليم إلى الروماتويد') + '">' +
        '<div class="range-labels"><span>' + tr('Healthy', 'سليم') + '</span><span>' + tr('Rheumatoid arthritis', 'روماتويد') + '</span></div>' +
        '<div class="info" aria-live="polite"></div></div></div>';
      var j = $('.joint', v), r = $('.range', v), st = $('.state', v), info = $('.info', v), sel = -1;
      function upd() {
        var p = r.value / 100; j.style.setProperty('--p', p);
        var stage = p < .2 ? 0 : p < .7 ? 1 : 2;
        st.textContent = L(D.jointStates[stage]);
        $$('.stages button', v).forEach(function (b, k) { b.setAttribute('aria-pressed', k === stage); });
        if (sel < 0) info.innerHTML = '<b>' + tr('Tap a number', 'اضغط على رقم') + '</b>' + tr('1 joint lining, 2 cartilage, 3 bone.', '1 بطانة المفصل، 2 الغضروف، 3 العظم.');
        else { var d = D.jointParts[sel]; info.innerHTML = '<b>' + (sel + 1) + '. ' + L(d.name) + '</b>' + L(p < .5 ? d.healthy : d.ra); }
      }
      r.oninput = upd;
      $$('.stages button', v).forEach(function (b) {
        b.onclick = function () {
          var from = +r.value, to = +b.dataset.s, t0 = null;
          if (still()) { r.value = to; upd(); return; }
          (function step(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 500); r.value = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))); upd(); if (k < 1) requestAnimationFrame(step); })(performance.now());
        };
      });
      $$('.jspot', v).forEach(function (b, i) { b.onclick = function () { sel = i; $$('.jspot', v).forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); upd(); }; });
      upd();
      if (!store.get('btj-knee-seen') && !still()) {
        var io = new IntersectionObserver(function (e) { if (!e[0].isIntersecting) return; io.disconnect(); store.set('btj-knee-seen', '1');
          var t0 = null; (function step(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 1800); r.value = Math.round(100 * (.5 - .5 * Math.cos(k * Math.PI))); upd(); if (k < 1 && document.activeElement !== r) requestAnimationFrame(step); })(performance.now()); }, { threshold: .6 });
        io.observe(j);
      }
    }
    $$('.seg button', box).forEach(function (b) { b.onclick = function () { choice = b.dataset.k; store.set('btj-knee', choice); show(); }; });
    show();
  });

  function symCard(s, i, open) {
    return '<div class="card sym reveal"><button type="button" aria-expanded="' + !!open + '"><span class="n">' + pad(i + 1) + '.</span><span>' + L(s.t) + '</span><span class="pm"></span></button>' +
      '<div class="more"><div><p><span class="simple">' + L(s.s) + '</span><br>' + L(s.d) + '</p></div></div></div>';
  }
  function wireSym(el) { $$('.sym>button', el).forEach(function (b) { b.onclick = function () { b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); }; }); }
  part('#sym-mini', function (el) { el.innerHTML = D.symptoms.slice(0, 4).map(function (s, i) { return symCard(s, i); }).join(''); wireSym(el); });
  part('#sym-grid', function (el) { el.innerHTML = D.symptoms.map(function (s, i) { return symCard(s, i); }).join(''); wireSym(el); });

  part('#checker', function (el) {
    el.innerHTML = '<div class="chips">' + D.checker.map(function (c) { return '<button type="button" class="chip" aria-pressed="false">' + L(c) + '</button>'; }).join('') + '</div>' +
      '<p style="margin-top:18px"><label style="display:inline-flex;gap:10px;align-items:center;cursor:pointer"><input type="checkbox" id="ck-long" style="width:22px;height:22px;accent-color:#8e3a8c"> ' + tr('This has lasted for several weeks', 'هذا مستمر منذ عدة أسابيع') + '</label></p>' +
      '<div class="result" aria-live="polite"></div>';
    var res = $('.result', el), lg = $('#ck-long', el);
    function upd() {
      var n = $$('.chip[aria-pressed=true]', el).length, m;
      if (!n) m = tr('Select anything you have noticed.', 'اختر كل ما لاحظته.');
      else if (!lg.checked) m = tr('You selected ' + n + '. Many things can cause symptoms like these. Keep an eye on them, and see a doctor if they continue for a few weeks.', 'اخترت ' + n + '. أسباب كثيرة قد تؤدي إلى أعراض كهذه. راقبها، وراجع الطبيب إذا استمرت لبضعة أسابيع.');
      else m = tr('You selected ' + n + ', lasting for weeks. That is worth a visit to a doctor, who may refer you to a rheumatologist. Early diagnosis makes a real difference.', 'اخترت ' + n + ' وهي مستمرة منذ أسابيع. هذا يستحق زيارة الطبيب، وقد يحوّلك إلى طبيب الروماتيزم. التشخيص المبكر يصنع فرقًا حقيقيًا.');
      res.innerHTML = m + '<small>' + tr('This is not a diagnosis. Only a doctor can diagnose rheumatoid arthritis.', 'هذا ليس تشخيصًا. الطبيب وحده يستطيع تشخيص التهاب المفاصل الروماتويدي.') + '</small>';
    }
    $$('.chip', el).forEach(function (b) { b.onclick = function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); upd(); }; });
    lg.onchange = upd; upd();
  });

  part('#myths', function (el) {
    el.innerHTML = D.myths.map(function (m) {
      return '<article class="card myth reveal"><span class="badge m">' + tr('MYTH', 'خرافة') + '</span><p class="m-text">' + L(m.m) + '</p>' +
        '<button type="button" class="rev" aria-expanded="false">' + tr('Flip the card', 'اقلب البطاقة') + ARROW + '</button>' +
        '<div class="f-wrap"><div><span class="badge f">' + tr('FACT', 'حقيقة') + '</span><p class="f-text">' + L(m.f) + '</p><p class="f-more">' + L(m.x) + '</p></div></div></article>';
    }).join('');
    var cnt = $('#myths-count');
    function tally() { var n = $$('.myth.open', el).length; if (cnt) cnt.textContent = tr(n + ' of ' + D.myths.length + ' facts revealed', 'كُشفت ' + n + ' من ' + D.myths.length + ' حقائق'); }
    $$('.myth', el).forEach(function (c) { c.onclick = function () { if (c.classList.contains('open')) return; c.classList.add('open'); $('.rev', c).setAttribute('aria-expanded', 'true'); tally(); }; });
    tally();
    var all = $('#myths-all');
    if (all) all.onclick = function () { $$('.myth', el).forEach(function (c) { c.classList.add('open'); }); tally(); jo.say(tr('Eight myths, gone!', 'ثماني خرافات انتهت!'), 'wow'); };
  });

  part('#quiz', function (el) {
    var i = 0, res = [];
    function prog() { return '<div class="prog" role="img" aria-label="' + tr('Statement ' + Math.min(i + 1, D.quiz.length) + ' of ' + D.quiz.length, 'العبارة ' + Math.min(i + 1, D.quiz.length) + ' من ' + D.quiz.length) + '">' + D.quiz.map(function (q, k) { return '<i class="' + (k < res.length ? (res[k] ? 'ok' : 'no') : k === i ? 'cur' : '') + '"></i>'; }).join('') + '</div>'; }
    function ask() {
      var q = D.quiz[i];
      el.innerHTML = prog() + '<p class="eyebrow">' + tr('Statement ' + (i + 1) + ' of ' + D.quiz.length, 'العبارة ' + (i + 1) + ' من ' + D.quiz.length) + '</p><p class="q">' + L(q.q) + '</p>' +
        '<div class="tf"><button type="button" data-v="1">' + tr('True', 'صح') + '</button><button type="button" data-v="0">' + tr('False', 'خطأ') + '</button></div><div class="fb" aria-live="polite"></div>';
      $$('.tf button', el).forEach(function (b) {
        b.onclick = function () {
          var said = b.dataset.v === '1', ok = said === q.a; res.push(ok);
          jo.say(ok ? tr('Yes! You got it.', 'صح! أحسنت.') : tr('Not this time. Now you know!', 'ليس هذه المرة. الآن عرفت!'), ok ? 'wow' : 'sad', 3500);
          $$('.tf button', el).forEach(function (o) { o.disabled = true; if ((o.dataset.v === '1') === q.a) { o.classList.add('ok'); o.insertAdjacentHTML('afterbegin', TICK); } else if (o === b) { o.classList.add('no'); o.insertAdjacentHTML('afterbegin', CROSS); } });
          $('.prog', el).outerHTML = prog();
          $('.fb', el).innerHTML = '<h3 class="' + (ok ? 'ok' : 'no') + '">' + (ok ? tr('Correct', 'إجابة صحيحة') : tr('Not quite', 'ليست صحيحة')) + '</h3><p>' + L(q.e) + '</p>' +
            '<div class="bar-row" style="margin-top:14px"><span>' + tr('Young adults in the project survey who got this right', 'نسبة الشباب الذين أجابوا صحيحًا في استبيان المشروع') + '</span><b>' + q.pct + '%</b><div class="bar"><i style="--w:' + q.pct + '%"></i></div></div>' +
            '<p style="margin-top:18px"><button type="button" class="btn" id="q-next">' + (i + 1 < D.quiz.length ? tr('Next', 'التالي') : tr('See my result', 'اعرض نتيجتي')) + ARROW + '</button></p>';
          setTimeout(function () { var br = $('.bar', el); if (br) br.classList.add('in'); }, 60);
          $('#q-next').onclick = function () { i++; i < D.quiz.length ? ask() : done(); };
          $('#q-next').focus({ preventScroll: true });
        };
      });
    }
    function done() {
      var s = res.filter(Boolean).length, n = D.quiz.length;
      if (s >= 5) confetti();
      jo.say(s === n ? tr('A perfect score! I am so proud.', 'علامة كاملة! أنا فخور بك.') : s >= 5 ? tr('Great job!', 'عمل رائع!') : tr('Good try. Explore a little and come back.', 'محاولة جيدة. استكشف قليلًا ثم عد.'), s >= 5 ? 'wow' : '');
      var msg = s === n ? tr('Perfect. You know RA better than most.', 'ممتاز. أنت تعرف الروماتويد أفضل من الأغلبية.') : s >= 5 ? tr('Well done. A few facts to brush up on.', 'أحسنت. بقيت بضع حقائق تستحق المراجعة.') : tr('That is exactly why this website exists. Explore and try again.', 'ولهذا السبب بالذات وُجد هذا الموقع. استكشف ثم حاول مرة أخرى.');
      el.innerHTML = '<div class="center"><div class="ring" style="--v:' + (s / n * 100) + '"><span>' + s + '/' + n + '</span></div><p class="q">' + msg + '</p>' +
        '<p class="muted">' + tr('In the project survey of 91 young adults, only 33% knew that smoking raises the risk of RA.', 'في استبيان المشروع الذي شمل 91 شابًا وشابة، لم يعرف سوى 33% أن التدخين يرفع خطر الإصابة بالروماتويد.') + '</p>' +
        '<div class="row" style="justify-content:center"><button type="button" class="btn" id="q-again">' + tr('Try again', 'حاول مرة أخرى') + '</button><button type="button" class="btn ghost" id="q-share">' + tr('Challenge a friend', 'تحدَّ صديقًا') + '</button></div></div>';
      $('#q-again').onclick = function () { i = 0; res = []; ask(); };
      $('#q-share').onclick = function () { share(tr('I scored ' + s + '/' + n + ' on the rheumatoid arthritis quiz. Can you beat it?', 'حصلت على ' + s + '/' + n + ' في اختبار التهاب المفاصل الروماتويدي. هل تستطيع التغلب عليّ؟'), 'myths.html#quiz'); };
    }
    ask();
  });

  part('#bodymap', function (el) {
    var fig = $('.inner', el), panel = $('#bpanel'), chips = $('#bchips');
    $$('.bspot', fig).forEach(function (b) { b.remove(); });
    chips.innerHTML = '';
    function pick(i) {
      $$('.bspot', fig).forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); });
      $$('.chip', chips).forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); });
      var d = D.body[i];
      panel.innerHTML = '<p class="eyebrow">' + pad(i + 1) + ' / ' + pad(D.body.length) + '</p><h3>' + L(d.t) + '</h3><p style="margin-top:8px">' + L(d.d) + '</p>';
    }
    D.body.forEach(function (d, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'bspot'; b.style.setProperty('--x', d.x + '%'); b.style.setProperty('--y', d.y + '%');
      b.setAttribute('aria-label', L(d.t)); b.setAttribute('aria-pressed', 'false'); b.onclick = function () { pick(i); }; fig.appendChild(b);
      var c = document.createElement('button'); c.type = 'button'; c.className = 'chip'; c.textContent = L(d.t); c.setAttribute('aria-pressed', 'false'); c.onclick = function () { pick(i); }; chips.appendChild(c);
    });
    panel.innerHTML = '<p class="eyebrow">' + tr('Start here', 'ابدأ من هنا') + '</p><h3>' + tr('Tap a point on the body', 'اضغط على نقطة في الجسم') + '</h3><p style="margin-top:8px">' + tr('RA is a whole-body condition. Each point shows one way it can reach beyond the joints.', 'الروماتويد حالة تشمل الجسم كله. كل نقطة تبيّن جانبًا من تأثيره خارج المفاصل.') + '</p>';
  });

  part('#day', function (el) {
    el.innerHTML = '<div role="tablist" aria-label="' + tr('Moments of the day', 'لحظات اليوم') + '">' + D.day.map(function (d, i) { return '<button type="button" role="tab" id="dt' + i + '" aria-controls="dpanel" aria-selected="' + (i === 0) + '" tabindex="' + (i ? -1 : 0) + '"><b>' + d.time + '</b>' + L(d.t) + '</button>'; }).join('') + '</div>' +
      '<div class="card panel" role="tabpanel" id="dpanel" tabindex="0"></div>';
    var tabs = $$('[role=tab]', el), panel = $('#dpanel');
    function pick(i, focus) {
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
      var d = D.day[i]; panel.setAttribute('aria-labelledby', 'dt' + i);
      panel.innerHTML = '<p class="eyebrow">' + d.time + '</p><h3>' + L(d.t) + '</h3><p style="margin-top:8px">' + L(d.d) + '</p><p class="helps"><b>' + tr('What helps: ', 'ما الذي يساعد: ') + '</b>' + L(d.h) + '</p>';
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.onclick = function () { pick(i); };
      t.onkeydown = function (e) { var k = e.key, n = tabs.length; if (k === 'ArrowDown' || k === 'ArrowRight' || k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); var fwd = k === 'ArrowDown' || (k === 'ArrowRight') === (lang !== 'ar') && k !== 'ArrowUp'; pick((i + (fwd ? 1 : n - 1)) % n, true); } };
    });
    pick(0);
  });

  part('#stories', function (el) {
    el.innerHTML = D.stories.map(function (s) {
      return '<article class="card story reveal"><span class="tag">' + tr('Illustrative story, not a real person', 'قصة توضيحية وليست لشخص حقيقي') + '</span><div class="who"><span class="avatar display">' + L(s.i) + '</span><span><b>' + L(s.n) + '</b><small>' + L(s.r) + '</small></span></div><q>' + L(s.q) + '</q></article>';
    }).join('') +
      '<article class="card story empty reveal"><h3 class="h-sub">' + tr('Real stories are coming', 'قصص حقيقية قريبًا') + '</h3><p>' + tr('We are collecting stories from people living with RA in Saudi Arabia, shared with their permission.', 'نجمع قصصًا من أشخاص يعيشون مع الروماتويد في السعودية، وننشرها بإذنهم.') + '</p>' +
      (D.contact.email ? '<a class="btn" href="mailto:' + D.contact.email + '?subject=My%20RA%20story">' + tr('Share your story', 'شارك قصتك') + '</a>' : '') + '</article>';
  });
  part('#tips', function (el) { el.innerHTML = D.tips.map(function (t) { return '<div class="card tip reveal"><h3>' + L(t.t) + '</h3><p>' + L(t.d) + '</p></div>'; }).join(''); });

  var SECTIONS = ['understanding', 'symptoms', 'myths', 'beyond', 'living'], seen = [];
  try { seen = JSON.parse(store.get('btj-seen') || '[]'); } catch (e) {}
  if (SECTIONS.indexOf(page) > -1 && seen.indexOf(page) < 0) { seen.push(page); store.set('btj-seen', JSON.stringify(seen)); }
  part('#seen-line', function (el) {
    $$('.tile .seen').forEach(function (x) { x.remove(); });
    $$('a.tile[href]').forEach(function (a) { if (seen.indexOf(a.getAttribute('href').split('.')[0]) > -1) a.insertAdjacentHTML('afterbegin', '<span class="seen">' + TICK + tr('Explored', 'تم الاستكشاف') + '</span>'); });
    var n = seen.length, all = n >= SECTIONS.length;
    el.innerHTML = '<span class="dots">' + SECTIONS.map(function (p) { return '<i class="' + (seen.indexOf(p) > -1 ? 'on' : '') + '"></i>'; }).join('') + '</span><span>' +
      (all ? tr('You have explored every section.', 'استكشفت كل الأقسام.') : n ? tr('You have explored ' + n + ' of 5 sections.', 'استكشفت ' + n + ' من 5 أقسام.') : tr('Five sections to explore. Start anywhere.', 'خمسة أقسام للاستكشاف. ابدأ من أي قسم.')) + '</span>' +
      (all && !member ? '<button type="button" class="btn" data-act="club">' + tr('Join the Beyond Club', 'انضم إلى نادي أبعد') + '</button>' : '');
  });

  part('#glossary', function (el) {
    el.innerHTML = '<input type="search" class="search" placeholder="' + tr('Search a word, for example: flare', 'ابحث عن كلمة، مثل: نوبة') + '" aria-label="' + tr('Search the glossary', 'ابحث في المصطلحات') + '">' +
      '<div class="grid g3 gl-grid">' + D.glossary.map(function (g) { return '<div class="card gl"><h3>' + L(g.w) + '</h3><p>' + L(g.d) + '</p></div>'; }).join('') + '</div><p class="muted gl-none" hidden>' + tr('No word matches. Try another one.', 'لا توجد كلمة مطابقة. جرّب كلمة أخرى.') + '</p>';
    var inp = $('.search', el), cards = $$('.gl', el);
    inp.oninput = function () {
      var q = inp.value.trim().toLowerCase(), n = 0;
      cards.forEach(function (c, i) { var g = D.glossary[i], hit = !q || (g.w.en + ' ' + g.w.ar + ' ' + g.d.en + ' ' + g.d.ar).toLowerCase().indexOf(q) > -1; c.hidden = !hit; if (hit) n++; });
      $('.gl-none', el).hidden = n > 0;
    };
  });

  part('#energy', function (el) {
    var flare = false, picked = [], MAX = 12;
    function cost(i) { return D.energy[i].c[flare ? 1 : 0]; }
    function draw(note) {
      var used = picked.reduce(function (t, i) { return t + cost(i); }, 0), left = MAX - used, undone = D.energy.length - picked.length;
      var stuck = undone > 0 && D.energy.every(function (a, i) { return picked.indexOf(i) > -1 || cost(i) > left; }), msg;
      if (!picked.length) msg = tr('Choose what you want to do today. Every activity costs energy.', 'اختر ما تريد فعله اليوم. كل نشاط يستهلك طاقة.');
      else if (!undone) msg = tr('On a good day, everything fits. Now switch to a flare day and plan it again.', 'في اليوم الجيد يتّسع اليوم لكل شيء. انتقل الآن إلى يوم النوبة وخطّط من جديد.');
      else if (stuck) msg = tr('Your energy is gone and ' + undone + ' things are still waiting. During a flare, people with RA make these choices every day. It is not laziness.', 'نفدت طاقتك وما زالت ' + undone + ' أنشطة تنتظر. في أيام النوبة يواجه المصابون بالروماتويد هذه الاختيارات كل يوم. هذا ليس كسلًا.');
      else msg = tr('Keep going. What else matters today?', 'واصل. ما الذي يهمّك أيضًا اليوم؟');
      if (stuck && flare) jo.say(tr('That is what fatigue feels like.', 'هكذا يكون الشعور بالتعب.'), 'sad', 4500);
      el.innerHTML = '<div class="seg" role="group" aria-label="' + tr('Kind of day', 'نوع اليوم') + '"><button type="button" data-f="0" aria-pressed="' + !flare + '">' + tr('A good day', 'يوم جيد') + '</button><button type="button" data-f="1" aria-pressed="' + flare + '">' + tr('A flare day', 'يوم نوبة') + '</button></div>' +
        '<div class="meter" role="img" aria-label="' + tr(left + ' of 12 energy points left', 'بقي ' + left + ' من 12 نقطة طاقة') + '">' + Array.apply(null, Array(MAX)).map(function (_, k) { return '<i class="' + (k < left ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
        '<p class="e-left"><b>' + left + '</b> ' + tr('of 12 energy points left', 'من 12 نقطة طاقة متبقية') + '</p>' +
        '<div class="chips">' + D.energy.map(function (a, i) { var on = picked.indexOf(i) > -1; return '<button type="button" class="chip e-chip' + (!on && cost(i) > left ? ' no' : '') + '" aria-pressed="' + on + '" data-i="' + i + '">' + L(a.t) + '<b>' + cost(i) + '</b></button>'; }).join('') + '</div>' +
        '<div class="result" aria-live="polite">' + (note ? note + ' ' : '') + msg + '<small>' + tr('Energy points are only a way to picture fatigue. Real days differ from person to person.', 'نقاط الطاقة مجرد طريقة لتصوّر التعب. الأيام الحقيقية تختلف من شخص إلى آخر.') + '</small></div>';
      $$('.seg button', el).forEach(function (b) {
        b.onclick = function () {
          var f = b.dataset.f === '1'; if (f === flare) return; flare = f; var dropped = 0;
          while (picked.reduce(function (t, i) { return t + cost(i); }, 0) > MAX) { picked.pop(); dropped++; }
          draw(dropped ? tr('The same plan no longer fits: ' + dropped + ' activities had to go.', 'الخطة نفسها لم تعد ممكنة: أُلغيت ' + dropped + ' أنشطة.') : '');
        };
      });
      $$('.e-chip', el).forEach(function (b) {
        b.onclick = function () {
          var i = +b.dataset.i, at = picked.indexOf(i);
          if (at > -1) picked.splice(at, 1); else if (cost(i) > left) { toast(tr('Not enough energy left for that', 'لا تكفي الطاقة المتبقية لذلك')); return; } else picked.push(i);
          draw(); var again = $('.e-chip[data-i="' + i + '"]', el); if (again) again.focus({ preventScroll: true });
        };
      });
    }
    draw();
  });

  /* ---------- dialogs ---------- */
  function toast(m) { var t = $('.toast') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'toast' })); t.setAttribute('role', 'status'); t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('on'); }, 2200); }
  function share(text, path) {
    var url = new URL(path || 'index.html', location.href).href;
    if (navigator.share) { navigator.share({ title: 'Beyond the Joints', text: text, url: url }).catch(function () {}); return; }
    var done = function () { toast(tr('Link copied', 'تم نسخ الرابط')); };
    if (navigator.clipboard) navigator.clipboard.writeText(text + ' ' + url).then(done, function () { prompt(tr('Copy this link', 'انسخ الرابط'), url); }); else prompt(tr('Copy this link', 'انسخ الرابط'), url);
  }
  function dialog(html) {
    var d = $('#dlg'); if (!d) { d = document.createElement('dialog'); d.id = 'dlg'; document.body.appendChild(d); d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); }
    d.innerHTML = '<div class="dlg"><button type="button" class="x" aria-label="' + tr('Close', 'إغلاق') + '">&times;</button>' + html + '</div>';
    $('.x', d).onclick = function () { d.close(); };
    if (!d.open) d.showModal(); return d;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clubCard() {
    var dt = new Date(member.since).toLocaleDateString(lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
    var d = dialog('<h2 class="display">' + tr('Welcome to the Beyond Club', 'أهلًا بك في نادي أبعد') + '</h2>' +
      '<div class="mcard"><p class="display">' + tr('Beyond<br>the Joints', 'أبعد من<br>المفاصل') + '</p><p class="name">' + esc(member.name || tr('Awareness member', 'عضو توعية')) + '</p><small>' + tr('Beyond Club member since ', 'عضو في نادي أبعد منذ ') + dt + '</small></div>' +
      '<p>' + tr('Your pledges: ', 'تعهداتك: ') + member.pledges.length + '/' + D.pledges.length + '. ' + tr('Awareness grows one conversation at a time.', 'الوعي ينتشر حديثًا بعد حديث.') + '</p>' +
      '<div class="row"><button type="button" class="btn" id="c-share">' + tr('Invite a friend', 'ادعُ صديقًا') + '</button><button type="button" class="btn ghost" id="c-edit">' + tr('Change my pledges', 'تعديل تعهداتي') + '</button></div>');
    $('#c-share', d).onclick = function () { share(tr('I joined the Beyond Club to help more people understand rheumatoid arthritis.', 'انضممت إلى نادي أبعد لأساعد على نشر الوعي بالتهاب المفاصل الروماتويدي.')); };
    $('#c-edit', d).onclick = clubForm;
  }
  function clubForm() {
    var had = member ? member.pledges : [0, 1];
    var d = dialog('<h2 class="display">' + tr('Join the Beyond Club', 'انضم إلى نادي أبعد') + '</h2><p>' + tr('A club with one goal: more people who understand RA. Choose your pledges.', 'نادٍ بهدف واحد: أن يفهم الروماتويد عدد أكبر من الناس. اختر تعهداتك.') + '</p>' +
      '<form id="c-form">' + D.pledges.map(function (p, i) { return '<label class="pl"><input type="checkbox" value="' + i + '"' + (had.indexOf(i) > -1 ? ' checked' : '') + '><span>' + L(p) + '</span></label>'; }).join('') +
      '<p style="margin-top:16px"><label>' + tr('First name for your card (optional)', 'الاسم الأول لبطاقتك (اختياري)') + '<input type="text" maxlength="24" id="c-name" autocomplete="given-name" value="' + esc(member && member.name || '') + '"></label></p>' +
      '<p class="muted" style="margin-top:8px">' + tr('Nothing is sent anywhere. Your card is saved only on this device.', 'لا يُرسل أي شيء إلى أي مكان. تُحفظ بطاقتك على هذا الجهاز فقط.') + '</p>' +
      '<div class="row"><button class="btn wide">' + tr('Get my member card', 'احصل على بطاقة العضوية') + '</button></div></form>');
    $('#c-form', d).onsubmit = function (e) {
      e.preventDefault();
      var pl = $$('input[type=checkbox]:checked', d).map(function (c) { return +c.value; });
      if (!pl.length) { toast(tr('Choose at least one pledge', 'اختر تعهدًا واحدًا على الأقل')); return; }
      member = { name: $('#c-name', d).value.trim(), pledges: pl, since: member ? member.since : new Date().toISOString() };
      store.set('btj-club', JSON.stringify(member));
      confetti();
      $$('.club-btn').forEach(function (b) { b.innerHTML = clubLabel(); });
      clubCard();
    };
  }
  function connect() {
    var c = D.contact, extra = '';
    if (c.instagram) extra += '<a class="btn ghost" href="https://instagram.com/' + encodeURIComponent(c.instagram) + '" target="_blank" rel="noopener">Instagram</a>';
    if (c.email) extra += '<a class="btn ghost" href="mailto:' + c.email + '">' + tr('Email us', 'راسلنا') + '</a>';
    var d = dialog('<h2 class="display">' + tr('Connect with us', 'تواصل معنا') + '</h2><p>' + tr('Help someone understand rheumatoid arthritis today. Share this website with a friend, a classmate or your family.', 'ساعد شخصًا على فهم التهاب المفاصل الروماتويدي اليوم. شارك هذا الموقع مع صديق أو زميل أو مع أسرتك.') + '</p>' +
      '<div class="row"><button type="button" class="btn" id="s-share">' + tr('Share the website', 'شارك الموقع') + '</button><a class="btn ghost" href="about.html">' + tr('About the project', 'عن المشروع') + '</a>' + extra + '</div>');
    $('#s-share', d).onclick = function () { share(tr('Beyond the Joints: understanding rheumatoid arthritis.', 'أبعد من المفاصل: لنفهم التهاب المفاصل الروماتويدي.')); };
  }

  function comfortDlg() {
    var z = store.get('btj-size') || '0', calm = store.get('btj-calm') === '1', joOff = store.get('btj-jo-off') === '1';
    var seg = function (name, cur, opts) { return '<div class="seg" role="group" aria-label="' + name + '">' + opts.map(function (o) { return '<button type="button" data-set="' + o[0] + '" aria-pressed="' + (o[0].split(':')[1] === cur) + '">' + o[1] + '</button>'; }).join('') + '</div>'; };
    var d = dialog('<h2 class="display">' + tr('Comfort settings', 'إعدادات الراحة') + '</h2><p>' + tr('Make the website easier to read and calmer to use. Your choice is saved on this device.', 'اجعل الموقع أسهل في القراءة وأهدأ في الاستخدام. يُحفظ اختيارك على هذا الجهاز.') + '</p>' +
      '<h3 class="h-sub" style="margin-top:18px">' + tr('Text size', 'حجم النص') + '</h3>' + seg(tr('Text size', 'حجم النص'), z, [['size:0', tr('Normal', 'عادي')], ['size:1', tr('Large', 'كبير')], ['size:2', tr('Larger', 'أكبر')]]) +
      '<h3 class="h-sub" style="margin-top:18px">' + tr('Colours', 'الألوان') + '</h3>' + seg(tr('Colours', 'الألوان'), store.get('btj-theme') === 'night' ? 'night' : 'light', [['theme:light', tr('Day', 'نهاري')], ['theme:night', tr('Night', 'ليلي')]]) +
      '<h3 class="h-sub" style="margin-top:18px">' + tr('Movement', 'الحركة') + '</h3>' + seg(tr('Movement', 'الحركة'), calm ? '1' : '0', [['calm:0', tr('Animations on', 'الحركة مفعّلة')], ['calm:1', tr('Calm, no animations', 'هادئ بلا حركة')]]) +
      '<h3 class="h-sub" style="margin-top:18px">' + tr('Jo the joint', 'جو المفصل') + '</h3>' + seg(tr('Jo the joint', 'جو المفصل'), joOff ? '1' : '0', [['jo-off:0', tr('Show Jo', 'إظهار جو')], ['jo-off:1', tr('Hide Jo', 'إخفاء جو')]]));
    $$('[data-set]', d).forEach(function (b) {
      b.onclick = function () {
        var kv = b.dataset.set.split(':'); store.set('btj-' + kv[0], kv[1]); comfort(); fitNav();
        if (kv[0] === 'jo-off') { if (kv[1] === '1') jo.el.remove(); else document.body.appendChild(jo.el); }
        if (kv[0] === 'calm') parts[0]();
        comfortDlg();
      };
    });
  }

  /* ---------- motion ---------- */
  var io;
  function observe() {
    if (io) io.disconnect();
    if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(function (e) { e.classList.add('in'); }); return; }
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('in');
        $$('[data-count]', e.target).concat(e.target.matches('[data-count]') ? [e.target] : []).forEach(count);
      });
    }, { threshold: .15, rootMargin: '0px 0px -30px' });
    $$('.reveal').forEach(function (e) { if (!e.classList.contains('in')) io.observe(e); });
  }
  function count(el) {
    if (el._done) return; el._done = 1;
    var to = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length, t0 = null;
    if (still()) return;
    (function step(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 1300), v = to * (1 - Math.pow(1 - k, 3)); el.textContent = v.toFixed(dec); if (k < 1) requestAnimationFrame(step); })(performance.now());
  }

  function renderAll() { chrome(); statics(); parts.forEach(function (f) { f(); }); observe(); jo.label(); fitNav(); }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-lang],[data-act],.burger,.nav a'); if (!t) return;
    if (t.dataset.lang) { if (t.dataset.lang !== lang) { lang = t.dataset.lang; store.set('btj-lang', lang); renderAll(); } }
    else if (t.dataset.act === 'club') member ? clubCard() : clubForm();
    else if (t.dataset.act === 'connect') connect();
    else if (t.dataset.act === 'comfort') comfortDlg();
    else if (t.classList.contains('burger')) { var o = t.getAttribute('aria-expanded') !== 'true'; t.setAttribute('aria-expanded', o); $('#nav').classList.toggle('open', o); }
  });
  function closeNav() { var b = $('.burger'); if (b && b.getAttribute('aria-expanded') === 'true') { b.setAttribute('aria-expanded', 'false'); $('#nav').classList.remove('open'); return b; } }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var b = closeNav(); if (b) b.focus(); } });
  document.addEventListener('click', function (e) { if (!e.target.closest('.head')) closeNav(); });
  var bar = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'scrollbar' }));
  var top = document.body.appendChild(Object.assign(document.createElement('button'), { className: 'totop', type: 'button', innerHTML: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' }));
  top.onclick = function () { scrollTo({ top: 0, behavior: 'smooth' }); };
  var lastY = 0;
  function onScroll() {
    document.body.classList.toggle('going-down', scrollY > lastY + 4 && scrollY > 300 ? true : scrollY < lastY - 4 ? false : document.body.classList.contains('going-down')); lastY = scrollY;
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
    top.classList.toggle('on', scrollY > 700);
    document.body.classList.toggle('scrolled', scrollY > 40);
  }
  addEventListener('scroll', onScroll, { passive: true });
  renderAll();
  jo.hello();
  top.setAttribute('aria-label', tr('Back to top', 'العودة إلى الأعلى'));
  onScroll();
})();
