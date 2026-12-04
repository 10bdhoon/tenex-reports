/* 키네펜(448) 상단 갤러리·구매영역 v29 디자인 (2026-12-05, 세흠 요청)
 * kinemedical-fix.js 가 448 페이지에서만 불러온다. 장바구니·구매·옵션 등 결제 기능은 건드리지 않고
 * 갤러리 교체 + 제목/뱃지/태그 주입 + 생김새(CSS)만 바꾼다. 문제 시 fix.js 스위치만 끄면 원상복구.
 */
(function () {
  if (window.__kpdp448) return;
  window.__kpdp448 = true;
  var BASE = 'https://tenex-reports.vercel.app/kinepen-pdp/';
  var MEDIA = [
    { v: 'g_t1.mp4', p: 'g_t1_poster.jpg' },
    { i: 'g_t2.jpg' },
    { v: 'g_t4.mp4', p: 'g_t4_poster.jpg' },
    { v: 'g_t5.mp4', p: 'g_t5_poster.jpg' },
    { v: 'g_t6.mp4', p: 'g_t6_poster.jpg' }
  ];
  var TAGS = ['무료배송', '정품등록 시 1년 무상 A/S', 'KC 인증', '특허 KINE-PULSE', '특허 무전류 손잡이'];
  var SUB = '뭉친 곳을 콕 집어 저주파 전기를 흘리는 펜 타입 EMS 마사지기. 2갈래 전극 팁과 15단계 미세 강도 조절로 목·어깨부터 손목·발목·발바닥까지, 뭉치고 뻐근한 부위를 간편하게 관리해요.';

  var css = [
    '.kpg{display:grid;grid-template-columns:88px minmax(0,1fr);gap:14px;align-items:start}',
    '.kpg-main{position:relative;aspect-ratio:1/1;border-radius:20px;overflow:hidden;background:#F2EEE6}',
    '.kpg-main video,.kpg-main img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}',
    '.kpg-tw{display:flex;flex-direction:column;gap:8px;order:-1}',
    '.kpg-th{display:flex;flex-direction:column;gap:10px;overflow:hidden;scroll-behavior:smooth}',
    '.kpg-th a{flex:0 0 auto;display:block;aspect-ratio:1/1;border-radius:12px;overflow:hidden;border:2px solid transparent;cursor:pointer;background:#F2EEE6}',
    '.kpg-th a.on{border-color:#263D40}',
    '.kpg-th img{width:100%;height:100%;object-fit:cover;display:block}',
    '.kpg-tb{height:30px;border:0;border-radius:10px;background:#EFEAE0;color:#263D40;font-size:13px;cursor:pointer;line-height:30px;padding:0}',
    '.kpg-tb.hide{display:none}',
    '.kpdp-hide{display:none !important}',
    /* 구매영역 */
    '.kpb-badge{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.1em;padding:5px 10px;border-radius:999px;background:#C59B8E;color:#fff;margin-bottom:6px}',
    '.xans-product-detail .headingArea h1.kpb-h1{font-size:34px !important;font-weight:700 !important;color:#263D40 !important;letter-spacing:-.02em;line-height:1.25 !important}',
    '.kpb-h1 .mdl{font-size:.55em;font-weight:600;color:#727977;margin-left:6px;letter-spacing:0}',
    '.kpb-sub{font-size:15px;line-height:1.7;color:#727977;margin:10px 0 0;word-break:keep-all}',
    '.kpb-tags{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 4px}',
    '.kpb-tags span{font-size:12px;font-weight:600;color:#263D40;background:#F5F1E8;border:1px solid #E8E4DA;border-radius:6px;padding:5px 9px}',
    '.kpb-tags span:before{content:"#";color:#C59B8E;margin-right:2px}',
    'html.kpdp-on .xans-product-detail #actionCart{border:1px solid #263D40 !important;color:#263D40 !important;background:#fff !important;border-radius:999px !important}',
    'html.kpdp-on .xans-product-detail .action-buy{background:#263D40 !important;border-color:#263D40 !important;color:#F5F1E8 !important;border-radius:999px !important}',
    '@media (max-width:1024px){',
    ' .kpg{grid-template-columns:minmax(0,1fr) 62px;gap:8px;padding:0 16px}',
    ' .kpg-tw{order:2}',
    ' .kpg-main{border-radius:14px}',
    ' .kpg-th{gap:8px}',
    ' .kpg-th a{border-radius:10px}',
    ' .xans-product-detail .headingArea h1.kpb-h1{font-size:26px !important}',
    '}'
  ].join('\n');

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function buildGallery() {
    var box = document.querySelector('.xans-product-image .detail-img-box');
    if (!box || box.querySelector('.kpg')) return !!box;
    var g = el('div', 'kpg');
    var main = el('div', 'kpg-main');
    var tw = el('div', 'kpg-tw');
    var up = el('button', 'kpg-tb hide', '&#8963;');
    var dn = el('button', 'kpg-tb', '&#8964;');
    up.type = dn.type = 'button';
    var th = el('div', 'kpg-th');
    function show(i) {
      var m = MEDIA[i];
      main.innerHTML = m.v
        ? '<video autoplay muted loop playsinline preload="auto" poster="' + BASE + m.p + '" src="' + BASE + m.v + '"></video>'
        : '<img src="' + BASE + m.i + '" alt="키네펜">';
      var v = main.querySelector('video');
      if (v) { v.muted = true; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
      [].forEach.call(th.children, function (a, k) { a.classList.toggle('on', k === i); });
    }
    MEDIA.forEach(function (m, i) {
      var a = el('a', '', '<img loading="lazy" src="' + BASE + (m.p || m.i) + '" alt="">');
      a.addEventListener('click', function () { show(i); });
      th.appendChild(a);
    });
    function sync() {
      // 썸네일 칸 높이 = 메인 높이에서 화살표 2개 뺀 값 → 넘치는 만큼만 ▲▼ 스크롤
      var h = main.offsetHeight;
      if (h) th.style.maxHeight = (h - (dn.classList.contains('hide') && up.classList.contains('hide') ? 0 : 38) - (up.classList.contains('hide') ? 0 : 38)) + 'px';
      up.classList.toggle('hide', th.scrollTop <= 2);
      dn.classList.toggle('hide', th.scrollTop + th.clientHeight >= th.scrollHeight - 2);
    }
    function step() { var a = th.firstChild; return a ? a.offsetHeight + 10 : 90; }
    up.addEventListener('click', function () { th.scrollTop -= step(); setTimeout(sync, 350); });
    dn.addEventListener('click', function () { th.scrollTop += step(); setTimeout(sync, 350); });
    th.addEventListener('scroll', sync);
    window.addEventListener('resize', sync);
    tw.appendChild(up); tw.appendChild(th); tw.appendChild(dn);
    g.appendChild(main); g.appendChild(tw);
    [].forEach.call(box.children, function (c) { c.classList.add('kpdp-hide'); });
    box.appendChild(g);
    show(0);
    setTimeout(sync, 50); setTimeout(sync, 800);
    return true;
  }

  function buildBuy() {
    var ha = document.querySelector('.xans-product-detail .headingArea');
    if (!ha || ha.querySelector('.kpb-badge')) return !!ha;
    var h1 = ha.querySelector('h1');
    if (h1) {
      h1.classList.add('kpb-h1');
      h1.innerHTML = '키네펜<span class="mdl">(ES-808 Pro)</span>';
      ha.insertBefore(el('span', 'kpb-badge', 'NEW'), h1);
    }
    var anchor = ha.querySelector('.simple_desc_css') || h1;
    if (anchor) {
      var sub = el('p', 'kpb-sub', SUB);
      var tags = el('div', 'kpb-tags', TAGS.map(function (t) { return '<span>' + t + '</span>'; }).join(''));
      anchor.parentNode.insertBefore(sub, anchor.nextSibling);
      sub.parentNode.insertBefore(tags, sub.nextSibling);
      var sd = ha.querySelector('.simple_desc_css');
      if (sd) sd.classList.add('kpdp-hide');
    }
    return true;
  }

  function run() {
    if (!document.getElementById('kpdp448-css')) {
      var s = el('style'); s.id = 'kpdp448-css'; s.textContent = css; document.head.appendChild(s);
    }
    document.documentElement.classList.add('kpdp-on');
    var a = buildGallery(), b = buildBuy();
    return a && b;
  }

  var tries = 0;
  (function loop() { if (!run() && ++tries < 40) setTimeout(loop, 150); })();
})();
