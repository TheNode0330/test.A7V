/* =========================================================
   SONY α7 V · 线上展厅 交互脚本
   1. 滚动入场   2. 视差   3. 光标光晕
   4. 展签面板   5. 数字滚动   6. 进度条/索引
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('has-js');

  /* 首屏入场动画的开关：无论加载事件是否触发，都保证文字最终可见 */
  var readied = false;
  function markReady() {
    if (readied) return;
    readied = true;
    document.body.classList.add('is-ready');
  }
  requestAnimationFrame(markReady);
  setTimeout(markReady, 350);

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- 1. 滚动入场 ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 2. 展签面板 ---------- */
  var scrim = $('#scrim');
  var panel = $('#panel');
  var pNum = $('#panelNum');
  var pTitle = $('#panelTitle');
  var pEn = $('#panelEn');
  var pDesc = $('#panelDesc');
  var pSpec = $('#panelSpec');
  var lastFocus = null;

  function openPanel(el) {
    var d = el.dataset;
    pNum.textContent = d.num || '';
    pTitle.textContent = d.title || '';
    pEn.textContent = d.en || '';
    pDesc.textContent = d.desc || '';
    pSpec.innerHTML = '';
    if (d.spec) {
      var parts = d.spec.split('|');
      parts.forEach(function (p) {
        var kv = p.split('::');
        var div = document.createElement('div');
        var dt = document.createElement('dt');
        var dd = document.createElement('dd');
        dt.textContent = (kv[0] || '').trim();
        dd.textContent = (kv[1] || '').trim();
        div.appendChild(dt); div.appendChild(dd);
        pSpec.appendChild(div);
      });
    }
    panel.classList.add('is-open');
    scrim.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    $$('.hotspot').forEach(function (h) {
      h.classList.toggle('is-on', h.dataset.id === d.id);
    });
    $$('.parts button').forEach(function (b) {
      b.classList.toggle('is-on', b.dataset.id === d.id);
    });
    lastFocus = el;
    $('.panel__close').focus({ preventScroll: true });
  }

  function closePanel() {
    panel.classList.remove('is-open');
    scrim.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    $$('.hotspot, .parts button').forEach(function (h) { h.classList.remove('is-on'); });
    if (lastFocus) { lastFocus.focus({ preventScroll: true }); lastFocus = null; }
  }

  $$('[data-hot]').forEach(function (el) {
    el.addEventListener('click', function () { openPanel(el); });
  });
  scrim.addEventListener('click', closePanel);
  $('.panel__close').addEventListener('click', closePanel);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panel.classList.contains('is-open')) closePanel();
  });

  /* ---------- 3. 数字滚动 ---------- */
  function countUp(el) {
    var target = parseFloat(el.dataset.count);
    var dec = parseInt(el.dataset.dec || '0', 10);
    var suffix = el.dataset.suffix || '';
    var dur = 1400, start = performance.now();
    function step(now) {
      var t = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(dec) + suffix;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(dec) + suffix;
    }
    requestAnimationFrame(step);
  }
  var counters = $$('[data-count]');
  if ('IntersectionObserver' in window && !reduce) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { countUp(e.target); io2.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { io2.observe(el); });
  } else {
    counters.forEach(function (el) {
      el.textContent = parseFloat(el.dataset.count).toFixed(parseInt(el.dataset.dec || '0', 10)) + (el.dataset.suffix || '');
    });
  }

  /* ---------- 4. 滚动相关：进度条 + 视差 + 索引 ---------- */
  var bar = $('#bar');
  var parallaxEls = $$('[data-parallax]');
  var sections = $$('main section[id]');
  var indexLinks = $$('.index a');
  var ticking = false;

  function onFrame() {
    ticking = false;
    var y = window.pageYOffset;
    var vh = window.innerHeight;

    // 进度条
    var max = document.documentElement.scrollHeight - vh;
    if (bar) bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';

    // 视差
    if (!reduce) {
      parallaxEls.forEach(function (el) {
        var speed = parseFloat(el.dataset.parallax) || 0.1;
        var r = el.getBoundingClientRect();
        if (r.bottom > -200 && r.top < vh + 200) {
          var offset = (r.top + r.height / 2 - vh / 2) * speed;
          el.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
        }
      });
    }

    // 右侧索引高亮
    var current = null;
    sections.forEach(function (s) {
      if (s.getBoundingClientRect().top <= vh * 0.45) current = s.id;
    });
    indexLinks.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('href') === '#' + current);
    });
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(onFrame); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onFrame();

  /* ---------- 5. 光标光晕 ---------- */
  var glow = $('#glow');
  if (glow && !reduce && window.matchMedia('(hover:hover)').matches) {
    var gx = window.innerWidth / 2, gy = window.innerHeight / 2;
    var tx = gx, ty = gy;
    document.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
    }, { passive: true });
    (function loop() {
      gx += (tx - gx) * 0.08;
      gy += (ty - gy) * 0.08;
      glow.style.transform = 'translate3d(' + gx.toFixed(1) + 'px,' + gy.toFixed(1) + 'px,0)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- 6. 回到顶部 ---------- */
  var toTop = $('.to-top');
  if (toTop) {
    toTop.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }
})();
