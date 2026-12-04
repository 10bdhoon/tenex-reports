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
    /* v30: 배경·가격·옵션·버튼·카카오 배너 (초안 S20 기준) */
    'html.kpdp-on body,html.kpdp-on #wrap,html.kpdp-on #header,html.kpdp-on #header>.inner,html.kpdp-on .xans-product-detail .infoArea,html.kpdp-on .ec-base-tab .menu-inner{background:#FAF7F1 !important}',
    'html.kpdp-on .xans-product-detail .headingArea{border-bottom:0 !important}',
    'html.kpdp-on #detailTab .ec-base-tab,html.kpdp-on #detailTab .ec-base-tab .menu,html.kpdp-on #detailTab .ec-base-tab li,html.kpdp-on #detailTab .ec-base-tab li a,html.kpdp-on #detailTab .ec-base-tab.fixed{background:#FAF7F1 !important}',
    '.kpb-price{display:flex !important;align-items:baseline;flex-wrap:wrap;gap:0 10px;margin:22px 0 6px !important;padding:0 !important;border:0 !important}',
    'html.kpdp-on .xans-product-detail .productArea{border:0 !important;padding-bottom:0 !important;margin-bottom:0 !important}',
    '.kpb-price .discount_rate{display:none !important}',
    '.kpb-price .product_price_css{order:1;font-size:28px !important;font-weight:700 !important;color:#292E2E !important;letter-spacing:-.02em}',
    '.kpb-price .product_price_css *{font-size:inherit !important;font-weight:inherit !important;color:inherit !important}',
    '.kpb-price .product_custom_css{order:2;font-size:16px !important;color:#727977 !important;font-weight:400 !important;text-decoration:line-through}',
    'html.kpdp-on #optionG .wp-opt-wrap>.title{display:none !important}',
    'html.kpdp-on #optionG .wp-opt-wrap .opt-drop{display:block !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no="448"]{display:flex !important;flex-direction:column;gap:12px;padding:0 !important;border:0 !important;background:transparent !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no="448"]>li{flex-direction:row !important;align-items:center;justify-content:space-between;padding:18px 20px !important;border:1px solid #E8E4DA !important;border-radius:10px !important;background:transparent !important;box-shadow:none !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no="448"]>li:hover{background:#fff !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no="448"]>li.ec-product-selected{border-color:#263D40 !important;box-shadow:inset 0 0 0 1px #263D40 !important;background:transparent !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no="448"]>li::before,html.kpdp-on #optionG ul.ec-product-radio[option_product_no="448"]>li::after,html.kpdp-on #optionG ul.ec-product-radio[option_product_no="448"]>li .kp-badge{display:none !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no="448"]>li .opt-title{display:flex !important;align-items:center;justify-content:space-between;width:100% !important;font-size:15px !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no="448"]>li .kp-name{font-size:15px !important;font-weight:500 !important;color:#292E2E !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no="448"]>li .opt-amounts{margin:0 !important;padding:0 !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no="448"]>li .kp-orig,html.kpdp-on #optionG ul.ec-product-radio[option_product_no="448"]>li .kp-rate,html.kpdp-on #optionG ul.ec-product-radio[option_product_no="448"]>li .unit-price{display:none !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no="448"]>li .opt-total-price{font-size:15px !important;font-weight:700 !important;color:#292E2E !important}',
    'html.kpdp-on #optionG .productSet,html.kpdp-on #optionG .productSet .title,html.kpdp-on #optionG .productSet ul.product,html.kpdp-on #optionG #totalPrice,html.kpdp-on #optionG .wp-opt-box3{background:transparent !important}',
    /* 모바일은 스크롤 시 #optionG.active = 하단 고정 시트(장바구니|리뷰 + 구매) → 스킨 배치 그대로 두고 배너만 숨김 */
    'html.kpdp-on #optionG:not(.active) .productAction .ec-base-button.gColumn{display:grid !important;grid-template-columns:1fr 1fr;gap:10px;margin-top:24px}',
    'html.kpdp-on #optionG:not(.active) .productAction .ec-base-button.gColumn>#actionCart,html.kpdp-on #optionG:not(.active) .productAction .ec-base-button.gColumn>.action-buy{height:58px !important;width:100% !important;margin:0 !important;font-size:16px !important;font-weight:700 !important;display:flex !important;align-items:center;justify-content:center}',
    'html.kpdp-on .xans-product-detail .productAction .action-buy *{color:#F5F1E8 !important;font-size:16px !important;font-weight:700 !important}',
    '@media (max-width:1024px){html.kpdp-on #optionG.active .kpb-kakao{display:none !important}}',
    '.kpb-kakao{list-style:none;margin:12px 0 4px !important;padding:0 !important}',
    '.kpb-kakao img{display:block;width:100%;height:auto;border-radius:10px}',
    /* v30: 리뷰 (초안 사용 후기) */
    '.kprv{padding:56px 0 24px;font-family:inherit}',
    '.kprv .ey{font-size:12px;font-weight:800;letter-spacing:.18em;color:#9CB2A9;text-transform:uppercase}',
    '.kprv .h2{font-size:32px;font-weight:700;color:#263D40;letter-spacing:-.02em;margin-top:10px}',
    '.kprv .g{display:grid;grid-template-columns:280px minmax(0,1fr);gap:48px;margin-top:36px;align-items:start}',
    '.kprv .sc{font-size:64px;font-weight:700;color:#263D40;line-height:1}',
    '.kprv .st{color:#C59B8E;font-size:20px;letter-spacing:2px;margin-top:10px}',
    '.kprv .nt{font-size:14px;color:#727977;margin-top:8px}',
    '.kprv .ph{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:24px}',
    '.kprv .ph a{display:block;aspect-ratio:1/1;border-radius:12px;overflow:hidden;background:#F2EEE6;cursor:pointer}',
    '.kprv .ph img{width:100%;height:100%;object-fit:cover;display:block}',
    '.kprv .it{padding:24px 0;border-top:1px solid #E8E4DA}',
    '.kprv .it:last-of-type{border-bottom:1px solid #E8E4DA}',
    '.kprv .it .mt{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;font-size:13px;color:#727977}',
    '.kprv .it .mt .s{color:#C59B8E;letter-spacing:1px;font-size:14px}',
    '.kprv .it .mt b{color:#292E2E;font-weight:600}',
    '.kprv .it .op{font-size:12px;color:#9a9f9d;margin-top:6px}',
    '.kprv .it p{font-size:15px;color:#292E2E;margin-top:10px;line-height:1.7;word-break:keep-all;white-space:pre-line;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}',
    '.kprv .it.open p{-webkit-line-clamp:unset;display:block}',
    '.kprv .it .th{display:flex;gap:6px;margin-top:12px}',
    '.kprv .it .th img{width:72px;height:72px;object-fit:cover;border-radius:8px;cursor:pointer;background:#F2EEE6}',
    '.kprv .more{display:block;margin:24px auto 0;height:50px;padding:0 36px;border-radius:999px;border:1.5px solid #263D40;background:transparent;color:#263D40;font-size:15px;font-weight:700;cursor:pointer}',
    '.kprv .more[disabled]{opacity:.4;cursor:default}',
    '.kprv-lb{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;cursor:zoom-out}',
    '.kprv-lb img{max-width:92vw;max-height:90vh;border-radius:8px}',
    'html.kpdp-on #prdReview #alph_new_board{display:none !important}',
    '@media (max-width:1024px){',
    ' .kpg{grid-template-columns:minmax(0,1fr) 62px;gap:8px;padding:0 16px}',
    ' .kpg-tw{order:2}',
    ' .kpg-main{border-radius:14px}',
    ' .kpg-th{gap:8px}',
    ' .kpg-th a{border-radius:10px}',
    ' .xans-product-detail .headingArea h1.kpb-h1{font-size:26px !important}',
    ' .kpb-price .product_price_css{font-size:22px !important}',
    ' .kprv{padding:40px 16px 16px}',
    ' .kprv .h2{font-size:24px}',
    ' .kprv .g{grid-template-columns:1fr;gap:20px;margin-top:24px}',
    ' .kprv .sc{font-size:48px}',
    ' .kprv .ph{grid-template-columns:repeat(4,1fr)}',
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


  // v30: 가격 = 판매가 크게 + 정가 취소선 (초안). 할인율·"(무료배송)" 문구는 숨김(태그에 무료배송 있음)
  function buildPrice() {
    var pp = document.querySelector('.xans-product-detail .productArea .prod_price');
    if (!pp) return false;
    if (!pp.classList.contains('kpb-price')) {
      pp.classList.add('kpb-price');
      var w = document.createTreeWalker(pp.querySelector('.product_price_css') || pp, NodeFilter.SHOW_TEXT);
      var n; while ((n = w.nextNode())) { if (/\(무료배송\)/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/\s*\(무료배송\)/, ''); }
    }
    return true;
  }

  // v30: 카카오 회원가입 배너 → 장바구니·구매하기 버튼 바로 아래
  function moveKakao() {
    var promo = document.querySelector('.xans-product-detail ul.promotionArea');
    var btns = document.querySelector('.xans-product-detail .productAction .ec-base-button.gColumn');
    if (!promo || !btns) return false;
    if (btns.nextElementSibling !== promo) { promo.classList.add('kpb-kakao'); btns.parentNode.insertBefore(promo, btns.nextSibling); }
    return true;
  }

  // v30: 리뷰 = 초안 "사용 후기" 레이아웃. 데이터는 알파리뷰 위젯 API(리뷰 내용 그대로), 쓰기·전체목록은 아래 알파 게시판 유지
  var RV_API = 'https://review-widget.alphwidget.com/v2/api-widget';
  var RV_CODE = '02a605b0';
  var RV_SCORE = '4.9';
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function stars(n) { n = Math.round(n || 5); return '★★★★★'.slice(0, n) + '<span style="opacity:.3">' + '★★★★★'.slice(n) + '</span>'; }
  function lightbox(src) {
    var lb = el('div', 'kprv-lb', '<img src="' + esc(src) + '" alt="">');
    lb.addEventListener('click', function () { lb.remove(); });
    document.body.appendChild(lb);
  }
  function rvItem(r) {
    var it = el('div', 'it');
    var opt = r.product_option ? String(r.product_option).replace(/^[^=]*=/, '') : '';
    var med = (r.ordered_media || []).filter(function (m) { return m.thumbnail_photo_platform_url; }).slice(0, 4);
    it.innerHTML =
      '<div class="mt"><span class="s">' + stars(r.ratings) + '</span><b>' + esc(r.user_info) + '</b><span>' + esc((r.created_at || '').slice(0, 10).replace(/-/g, '.')) + '</span></div>' +
      (opt ? '<div class="op">옵션: ' + esc(opt) + '</div>' : '') +
      '<p>' + esc(r.content) + '</p>' +
      (med.length ? '<div class="th">' + med.map(function (m) { return '<img loading="lazy" src="' + esc(m.thumbnail_photo_platform_url) + '" data-big="' + esc(m.photo_platform_url || m.thumbnail_photo_platform_url) + '" alt="">'; }).join('') + '</div>' : '');
    var p = it.querySelector('p');
    p.style.cursor = 'pointer';
    p.addEventListener('click', function () { it.classList.toggle('open'); });
    [].forEach.call(it.querySelectorAll('.th img'), function (im) { im.addEventListener('click', function () { lightbox(im.getAttribute('data-big')); }); });
    return it;
  }
  function buildReview() {
    var host = document.getElementById('prdReview');
    if (!host) return false;
    if (host.querySelector('.kprv')) return true;
    var sec = el('div', 'kprv',
      '<div class="ey">Reviews</div><div class="h2">사용 후기</div>' +
      '<div class="g"><div><div class="sc">' + RV_SCORE + '</div><div class="st">★★★★★</div><p class="nt">리뷰 <span class="cnt">-</span>개</p><div class="ph"></div></div>' +
      '<div><div class="ls"></div><button type="button" class="more">후기 더 보기</button></div></div>');
    host.insertBefore(sec, host.firstChild);
    var ls = sec.querySelector('.ls'), more = sec.querySelector('.more'), ph = sec.querySelector('.ph');
    var page = 0, busy = false, photos = 0;
    function load() {
      if (busy) return; busy = true; more.disabled = true;
      page++;
      fetch(RV_API + '?device=w&page=' + page + '&page_size=4&product_no=448&widget_code=' + RV_CODE)
        .then(function (r) { return r.json(); })
        .then(function (list) {
          list = Array.isArray(list) ? list : [];
          list.forEach(function (r) {
            ls.appendChild(rvItem(r));
            (r.ordered_media || []).forEach(function (m) {
              if (photos >= 4 || !m.thumbnail_photo_platform_url) return;
              photos++;
              var a = el('a', '', '<img loading="lazy" src="' + esc(m.thumbnail_photo_platform_url) + '" alt="">');
              a.addEventListener('click', function () { lightbox(m.photo_platform_url || m.thumbnail_photo_platform_url); });
              ph.appendChild(a);
            });
          });
          busy = false;
          more.disabled = list.length < 4;
          if (list.length < 4) more.textContent = '마지막 후기예요';
        })
        .catch(function () { busy = false; more.disabled = false; page--; });
    }
    more.addEventListener('click', load);
    fetch(RV_API + '/meta?device=w&page=1&page_size=4&product_no=448&widget_code=' + RV_CODE)
      .then(function (r) { return r.json(); })
      .then(function (d) { var n = d && (d.total_review_count || d.total_count); if (n) sec.querySelector('.cnt').textContent = n.toLocaleString('ko-KR'); })
      .catch(function () {});
    load();
    return true;
  }

  function run() {
    if (!document.getElementById('kpdp448-css')) {
      var s = el('style'); s.id = 'kpdp448-css'; s.textContent = css; document.head.appendChild(s);
    }
    document.documentElement.classList.add('kpdp-on');
    var a = buildGallery(), b = buildBuy(), c = buildPrice(), d = moveKakao(), e = buildReview();
    return a && b && c && d && e;
  }

  var tries = 0;
  (function loop() { if (!run() && ++tries < 40) setTimeout(loop, 150); })();
})();
