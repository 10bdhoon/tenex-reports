// ── 키네펜 448 상단 v29 디자인 로더 (2026-12-05) ─────────────────────
//   ?kpdp=1 로 들어온 세션만 적용(미리보기). 전체 공개는 KPDP_PUBLIC = true. 끄기 = ?kpdp=0
(function () {
  try {
    var KPDP_PUBLIC = true;
    var u = location.pathname + location.search;
    if (!/\/(448|488|489)(\/|$)/.test(location.pathname) && !/[?&]product_no=(448|488|489)(&|$)/.test(location.search)) return;  // 488 = 베이브 콜라보(12/11 세흠: 448과 동일 디자인), 489 = 스르르 요가 어필리에이트(12/23 세흠: 488과 동일, 썸네일 영상은 포리핏)
    var q = new URLSearchParams(location.search).get('kpdp');
    if (q === '1') sessionStorage.setItem('kpdp', '1');
    if (q === '0') sessionStorage.removeItem('kpdp');
    if (!KPDP_PUBLIC && sessionStorage.getItem('kpdp') !== '1') return;
    if (q === '0') return;
    if (window.__kpdp448) return;  // 12/24: 448은 SEO 코드(Head)가 먼저 불러옴 → 이미 실행됐으면 다시 안 부름
    // 12/24 태훈 확정 개선안 = 448만 pdp448b.js(본문 교체 + 숨긴 구매 장치 복원 + 단품 미리 선택). 488/489는 기존 pdp448.js 그대로
    var is448 = /\/448(\/|$)/.test(location.pathname) || /[?&]product_no=448(&|$)/.test(location.search);
    var s = document.createElement('script');
    s.src = is448 ? 'https://tenex-reports.vercel.app/kinepen-pdp/pdp448b.js?v=20261224a' : 'https://tenex-reports.vercel.app/kinepen-pdp/pdp448.js?v=20261223b';
    s.async = true;
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {}
})();
(function(){
  // ── 상세 상단 리뷰 요약 (2026-09-23) ─────────────────────────────
  //   · 평점: 숫자 4.9 하드코딩 (별은 테마 기본 5개 풀). 실측 표본평균 4.93
  //   · 건수: 알파리뷰 "리뷰목록" 위젯 총계와 동기화 (상단 1,051 ≠ 목록 1,053 불일치 제거)
  var KM_SCORE = '4.9';
  var KM_BOARD_WIDGET = '02a605b0';         // 알파리뷰 리뷰목록 위젯 코드 (건수 SSOT)
  var KM_COUNT_SEL = '.detail-review-box .alpha_review_count'
                   + ', a[href="#prdReview"] .alpha_review_count'
                   + ', .actionCartAndReview .alpha_review_count';
  var kmTotal = null;
  var kmFetched = false;

  // 0. 상세페이지 우측 상단 별점 스타일
  if (!document.getElementById('km-star-fix')) {
    var starCss = document.createElement('style');
    starCss.id = 'km-star-fix';
    starCss.textContent =
      '.detail-review-box .review-avg .jq-star svg path{fill:#1e44dd !important;stroke:none !important;}' +
      '.detail-review-box .grp_review point{display:inline-block !important;margin:0 2px 0 6px;font-weight:700;color:#111;vertical-align:middle;}' +
      '.xans-product-detail .infoArea .icon img[src*="/upload/benefit/"]{display:none !important;}' +
      // 스킨이 #optionG .productOption 을 숨김(라디오형 옵션만 전제) → 셀렉트형 옵션 상품(385 부스터젤 등)은 옵션이 안 보임. 셀렉트형일 때만 노출 (2026-12-22 세흠)
      '#optionG .productOption:has(select[option_style="select"]){display:block !important;}' +
      // 네이버페이 영역: 컨테이너 폭 꽉 채우고 초록 구매버튼만 가변, 바깥 여백 축소 (메아리셋 레퍼런스)
      '.naver-kakao-pay{margin:8px 0 !important;}' +
      '.naver-kakao-pay #NaverChk_Button{flex:1 1 auto;width:100%;min-width:0;margin-top:4px !important;}' +
      '.naver-kakao-pay .npay_storebtn_bx{display:block !important;width:100% !important;}' +
      '.naver-kakao-pay .npay_btn_list{width:100% !important;table-layout:fixed;}' +
      '.naver-kakao-pay .npay_btn_item.btn_width{width:40px;}' +
      // 리뷰 탭 영역 상단 여백 축소 (72px → 24px)
      '#prdReview{margin-top:24px !important;}' +
      // 상단 리뷰영역은 포토리뷰만 (같은 위젯 세트라 게시판이 함께 렌더됨 → 상단에서만 숨김)
      '#prdReview review-board-widget{display:none !important;}' +
      // 상품 간략설명(🎁 …) 2px 확대: PC 16→18, 모바일 14→16 (테마 변수 --pc/m-detail-simple-size 덮어씀)
      '.xans-product-detail .headingArea .simple_desc_css{font-size:18px !important;}' +
      '@media (max-width:1024px){.xans-product-detail .headingArea .simple_desc_css{font-size:16px !important;}}' +
      // kp2 실험군(448 2층 구조, SEO 블록이 html에 kp2-exp를 붙임) 전용 — 일반 접속엔 클래스가 없어 무영향
      //  · 상단 여백 축소: #detailTab 기본 margin 39px 제거 + 상세 맨 앞 빈 줄(<div data-empty><br>) 숨김 (첫 이미지 127→73px)
      'html.kp2-exp #detailTab{margin-top:0 !important;}' +
      'html.kp2-exp #prdDetail .cont > div[data-empty]{display:none !important;}' +
      //  · 스크롤 업 시 헤더 복귀: 스킨이 스크롤 중 #header>.inner를 숨기고 상세 탭바를 상단 고정하는데,
      //    kp2가 탭바를 숨겨 아무것도 안 남음 → 위로 스크롤하는 동안 + 맨 위 근처에서 헤더를 다시 보여준다
      //    (.fixed 없이도 매칭: 실기기 사파리는 최상단에서 스킨이 헤더를 복원하지 않는 경우가 있다)
      'html.kp2-exp.kp2-hdr #header > .inner{display:block !important;}' +
      //  · 새 상세(pdp448.js, html.kpdp-on: 448/488/489)도 탭바를 숨기므로 같은 증상 → 같은 규칙으로 헤더 복귀 (12/23 태훈 지적)
      'html.kpdp-on.kp2-hdr #header > .inner{display:block !important;}';
    (document.head || document.documentElement).appendChild(starCss);
  }

  // 0-1. 별은 테마 기본(5개 풀 블루), 숫자만 4.9 고정
  function kmApplyScore() {
    var grp = document.querySelector('.detail-review-box .grp_review');
    if (!grp) return;
    var avg = grp.querySelector('.review-avg');
    // 스킨 JS가 비동기로 <point>를 따로 끼워 넣어서, 우리가 먼저 만들면 2개가 됨("4.9 4.9") → 1개만 남김
    var pts = grp.querySelectorAll('point');
    for (var i = 1; i < pts.length; i++) pts[i].parentNode.removeChild(pts[i]);
    var pt = pts[0];
    if (!pt && avg && avg.parentNode) {
      pt = document.createElement('point');
      avg.parentNode.insertBefore(pt, avg.nextSibling);
    }
    if (pt && pt.textContent !== KM_SCORE) pt.textContent = KM_SCORE;
  }

  // 0-2. 리뷰 건수 = 리뷰목록 위젯 총계
  function kmApplyCount() {
    if (!kmTotal) return;
    var txt = kmTotal.toLocaleString('ko-KR');
    document.querySelectorAll(KM_COUNT_SEL).forEach(function(el) {
      if (el.textContent !== txt) el.textContent = txt;
    });
  }

  function kmFetchCount() {
    if (kmFetched) return;
    var no = window.iProductNo;
    if (!no || !document.querySelector('.detail-review-box')) return;
    kmFetched = true;
    var board = document.querySelector('review-board-widget');
    var code = (board && board.getAttribute('data-widget-code')) || KM_BOARD_WIDGET;
    fetch('https://review-widget.alphwidget.com/v2/api-widget/meta?device=w&page=1&page_size=3'
          + '&product_no=' + no + '&widget_code=' + code)
      .then(function(r) { return r.json(); })
      .then(function(d) {
        var n = d && (d.total_review_count || d.total_count);
        if (n > 0) {
          kmTotal = n;
          [0, 500, 1500, 3000, 6000].forEach(function(ms) { setTimeout(kmApplyCount, ms); });
        }
      })
      .catch(function() {});
  }

  // 0-2-1. 리뷰목록 위젯 헤더 "리뷰 1,053" 옆에 평점 (4.9) 표기 (shadow DOM)
  function kmReviewHeader() {
    var w = document.querySelector('#kmReviewBelow review-board-widget') || document.querySelector('review-board-widget');
    if (!w || !w.shadowRoot) return;
    var sr = w.shadowRoot;
    if (!sr.__kmObserved) {
      sr.__kmObserved = true;
      new MutationObserver(function() { kmReviewHeader(); }).observe(sr, { childList: true, subtree: true });
    }
    var ps = sr.querySelectorAll('p');
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      if (!/^리뷰\s*[\d,]+/.test(p.textContent.trim())) continue;
      if (p.querySelector('.km-avg')) return;
      var s = document.createElement('span');
      s.className = 'km-avg';
      s.textContent = '(' + KM_SCORE + ')';
      s.style.cssText = 'margin-left:6px;color:#1e44dd;font-weight:700;';
      p.appendChild(s);
      return;
    }
  }

  // 0-2-2. 리뷰 배치: 포토리뷰+게시판 블록(#kmReviewBelow)을 제품상세(#prdDetail) 바로 뒤로
  //        (스킨에서는 다른 컨테이너에 렌더돼 '상품구매안내' 뒤로 밀리기 때문)
  function kmMoveReviewBelow() {
    var b = document.getElementById('kmReviewBelow');
    var d = document.getElementById('prdDetail');
    if (!b || !d) return;
    if (d.nextElementSibling === b) return;
    d.parentNode.insertBefore(b, d.nextElementSibling);
  }

  // 0-2-3. 포토리뷰: 모바일에서 한 페이지에 2x2(4개)만 노출
  //        알파리뷰가 일부 페이지를 PC 기준(2x5=10개)으로 렌더하는 현상 보정 (shadow DOM에 직접 주입)
  function kmPhotoGridFix() {
    var css = '@media (max-width:768px){.photo-swiper-slide > *:nth-child(n+5){display:none !important;}}';
    var list = document.querySelectorAll('review-photo-widget');
    for (var i = 0; i < list.length; i++) {
      var sr = list[i].shadowRoot;
      if (!sr) continue;
      try {
        // adoptedStyleSheets에 얹어야 Lit 재렌더에도 살아남는다 (style 태그는 지워짐)
        var sheets = sr.adoptedStyleSheets || [];
        var has = false;
        for (var j = 0; j < sheets.length; j++) { if (sheets[j].__kmGrid) { has = true; break; } }
        if (has) continue;
        var sheet = new CSSStyleSheet();
        sheet.replaceSync(css);
        sheet.__kmGrid = true;
        sr.adoptedStyleSheets = sheets.concat(sheet);
      } catch (e) {
        var exists = false, st2 = sr.querySelectorAll('style');
        for (var k = 0; k < st2.length; k++) { if ((st2[k].textContent || '').indexOf('nth-child(n+5)') >= 0) { exists = true; break; } }
        if (exists) continue;
        var st = document.createElement('style');
        st.textContent = css;
        sr.appendChild(st);
      }
    }
  }

  // 0-3. 알파리뷰 스크립트가 나중에 값을 덮어써도 되돌리기
  function kmWatch() {
    var box = document.querySelector('.detail-review-box');
    if (!box || box.__kmWatched) return;
    box.__kmWatched = true;
    new MutationObserver(function() {
      kmApplyScore();
      kmApplyCount();
    }).observe(box, { childList: true, subtree: true, characterData: true });
  }

  // 0-5. 모바일 사이드바 기업소개 드롭다운 (PC 헤더 .wp-dropdown-menu와 동일한 3개)
  var KM_BRAND_SUB = [
    ['기업소개', '/brand/index.html', ''],
    ['블로그', 'https://blog.kinemedical.co.kr', '_blank'],
    ['기업소식', '/front/php/b/board_list.php?board_no=2&is_pcver=T', '']
  ];
  function kmAsideBrandMenu() {
    var list = document.querySelector('#aside .categoryList');
    if (!list) return;
    var li = null, kids = list.children;
    for (var i = 0; i < kids.length; i++) {
      var a = kids[i].querySelector('a');
      if (a && (a.getAttribute('href') || '').indexOf('/brand/index') === 0) { li = kids[i]; break; }
    }
    if (!li || li.querySelector('.km-aside-sub')) return;

    // 하위 목록: 스킨 기본 클래스(sub02) 재사용 → 제품정보 하위메뉴와 동일한 서체/색/들여쓰기
    var ul = document.createElement('ul');
    ul.className = 'sub02 sub02_brand km-aside-sub';
    ul.style.display = 'none';
    KM_BRAND_SUB.forEach(function(it) {
      var l = document.createElement('li'), a2 = document.createElement('a');
      a2.href = it[1];
      a2.textContent = it[0];
      if (it[2]) { a2.target = it[2]; a2.rel = 'noopener'; }
      l.appendChild(a2);
      ul.appendChild(l);
    });

    // 펼침 화살표: 스킨 기본 클래스(cate view toggle-cate) 재사용 → 화살표 모양/회전 CSS 그대로 적용
    var tg = document.createElement('a');
    tg.href = '#none';
    tg.className = 'cate view toggle-cate km-aside-toggle';
    tg.setAttribute('data-expand-target', 'sub02_brand');
    tg.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      var open = ul.classList.contains('active');
      ul.classList.toggle('active', !open);
      tg.classList.toggle('expand', !open);
      li.classList.toggle('selected', !open);
      if (window.jQuery) window.jQuery(ul).stop(true, true).slideToggle(200);
      else ul.style.display = open ? 'none' : 'block';
    });

    li.appendChild(tg);
    li.appendChild(ul);
  }

  // 0-5. 스킨 절대주소 링크 상대경로화 (2026-10-05, kinepen 멀티도메인)
  //      스킨에 kinemedical.co.kr 풀주소로 박힌 배너·게시판 링크가 kinepen 착지 고객을
  //      구 도메인으로 끌고 가 새 픽셀 측정이 끊김 → 어느 도메인에서든 자기 도메인 유지.
  //      주의: pathname이 //shop5/... 처럼 이중 슬래시면 protocol-relative로 오인되므로 단일화.
  function kmRelativizeLinks() {
    var as = document.querySelectorAll('a[href*="kinemedical.co.kr"]');
    for (var i = 0; i < as.length; i++) {
      try {
        var u = new URL(as[i].getAttribute('href'), location.href);
        if (/(^|\.)kinemedical\.co\.kr$/.test(u.hostname)) {
          var p = u.pathname.replace(/^\/+/, '/');
          as[i].setAttribute('href', p + u.search + u.hash);
        }
      } catch (e) {}
    }
  }

  function applyFixes() {
    // 0-4. 상단 리뷰 요약 (평점 4.9 고정 + 건수 동기화)
    kmApplyScore();
    kmFetchCount();
    kmApplyCount();
    kmWatch();
    kmReviewHeader();
    kmMoveReviewBelow();
    kmPhotoGridFix();
    kmRelativizeLinks();

    // 1. 제품정보(솔루션) 드롭다운: cate-override → wp-dropdown 스타일
    var catOverride = document.getElementById('category');
    if (catOverride && catOverride.classList.contains('cate-override')) {
      var subCate = catOverride.querySelector('.sub-cate');
      if (subCate) subCate.remove();
      var li = catOverride.querySelector('li');
      if (li && !li.querySelector('.wp-dropdown-menu')) {
        var dropMenu = document.createElement('div');
        dropMenu.className = 'wp-dropdown-menu';
        dropMenu.innerHTML = '<a href="/product/list.html?cate_no=74">회복 기기</a>' +
                             '<a href="/product/list.html?cate_no=74">교정 기기</a>' +
                             '<a href="/product/list.html?cate_no=74">고정 기기</a>';
        li.appendChild(dropMenu);
        catOverride.classList.add('wp-dropdown');
      }
    }

      // 1-1. 모바일 사이드바(#aside) "기업소개" 하위메뉴 — PC 헤더 드롭다운과 동일 구성
    //      스킨 JS의 .toggle-cate 핸들러는 로드시점 바인딩이라 동적 추가분은 잡지 못함 → 클릭 핸들러 직접 부착
    kmAsideBrandMenu();

    // 2. +20,000P (join_point) 완전 제거
    document.querySelectorAll('.pointbox').forEach(function(el) {
      el.style.display = 'none';
    });

    // 3. SEO JSON-LD: 평점 4.9 고정 + 리뷰수는 알파리뷰 라이브 값으로 동기화
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function(s) {
      try {
        var data = JSON.parse(s.textContent);
        if (data && data['@type'] === 'Product' && data.aggregateRating) {
          var cnt = document.querySelector('.alpha_review_count');
          var n = kmTotal || (cnt ? parseInt(cnt.textContent.replace(/[^0-9]/g, ''), 10) : NaN);
          if (data.aggregateRating.ratingValue !== 4.9 || (n > 0 && data.aggregateRating.reviewCount !== n)) {
            data.aggregateRating.ratingValue = 4.9;
            if (n > 0) data.aggregateRating.reviewCount = n;
            s.textContent = JSON.stringify(data);
          }
        }
      } catch (e) {}
    });

    // 4. 기업소식 + 블로그 썸네일 교정
    document.querySelectorAll('.km-info-card').forEach(function(card) {
      var title = card.querySelector('.km-info-card__title');
      if (!title) return;
      var items = card.querySelectorAll('.km-info-card__item');
      var t = title.textContent.trim();

      if (t === '기업소식') {
        var img0 = items[0] && items[0].querySelector('.km-info-card__thumb img');
        if (img0) img0.src = 'https://cdn.ksilbo.co.kr/news/thumbnail/202602/1049823_630919_4136_v150.jpg';
        var img1 = items[1] && items[1].querySelector('.km-info-card__thumb img');
        if (img1) img1.src = 'https://www.nbntv.kr/news/thumbnail/202511/338143_362280_4230_v150.jpg';
      }

      if (t === '공식 블로그') {
        var img1b = items[1] && items[1].querySelector('.km-info-card__thumb img');
        if (img1b) img1b.src = 'https://source.inblog.dev/featured_image/2026-02-25T04:52:20.161Z-ff86ab91-cee7-4d03-93dc-d10260ac5ee0';
      }
    });
  }

  // 0-6. kp2 실험군 + 새 상세(kpdp-on): 맨 위 근처(≤80px)는 무조건 헤더 표시, 그 아래는 위로 올릴 때만 (헤더 복귀는 위 CSS가 담당)
  //      kp2-exp 클래스는 SEO 코드직접입력의 kp2 스크립트가 붙인다 — 없으면 즉시 반환
  //      스크롤 이벤트가 실기기에서 씹히는 경우 대비 400ms 폴링 병행 (최상단 판정은 이벤트 없이도 맞아야 함)
  var kmHdrLastY = window.scrollY || 0;
  function kmHdrUpdate() {
    var html = document.documentElement;
    if (!html.classList.contains('kp2-exp') && !html.classList.contains('kpdp-on')) return;  // kpdp-on = 새 상세(pdp448.js), 12/23 추가
    var y = window.scrollY;
    if (y <= 80) html.classList.add('kp2-hdr');
    else if (y < kmHdrLastY - 5) html.classList.add('kp2-hdr');
    else if (y > kmHdrLastY + 5) html.classList.remove('kp2-hdr');
    kmHdrLastY = y;
  }
  window.addEventListener('scroll', kmHdrUpdate, { passive: true });
  setInterval(kmHdrUpdate, 400);
  kmHdrUpdate();

  // 즉시 실행 + DOMContentLoaded 양쪽 대비
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyFixes);
  } else {
    applyFixes();
  }
  // 안전장치: 100ms 후에도 한번 더
  setTimeout(applyFixes, 200);
  setTimeout(applyFixes, 1000);
  // 알파리뷰 카운트가 늦게 뜨는 경우 대비 (JSON-LD 리뷰수 동기화용)
  setTimeout(applyFixes, 3000);
  // 리뷰목록 위젯은 스크롤 진입 시점에 렌더되므로 20초간 폴링 (이후는 MutationObserver가 담당)
  var kmTries = 0;
  var kmTimer = setInterval(function() {
    kmReviewHeader();
    kmMoveReviewBelow();
    kmPhotoGridFix();
    kmRelativizeLinks();
    if (++kmTries > 40) clearInterval(kmTimer);
  }, 500);
})();

/* ── 네이버페이 S2S 비컨 (2026-10-13) ──────────────────────────────────────
 *  주문형 네이버페이는 결제가 네이버 도메인에서 끝나고 주문만 카페24로 돌아온다.
 *  돌아온 주문에는 광고 클릭 식별자가 없고, 구매자는 100% 비회원이라
 *  카페24 향상된 전환(로그인 회원 전용)도 작동하지 않는다 → 구글 매칭이 구조적으로 0.
 *  그래서 "버튼을 누르는 순간" = 이탈 직전에 gclid 를 남겨 둔다.
 *  서버에서 이 기록을 들어온 주문과 맞춰 Data Manager API 로 올린다.
 *  화면에는 아무 변화도 주지 않고, 실패해도 구매 흐름을 막지 않는다.
 */
(function () {
  var ENDPOINT = 'https://tenex-dashboard.vercel.app/api/npay/beacon';

  function ck(n) {
    var r = document.cookie.match('(?:^|; )' + n + '=([^;]+)');
    return r ? decodeURIComponent(r[1]) : '';
  }
  function clickId() {
    var m = location.search.match(/[?&](gclid|gbraid|wbraid)=([^&]+)/);
    if (m) return { t: m[1], id: decodeURIComponent(m[2]) };
    var aw = ck('_gcl_aw'), p = aw ? aw.split('.') : [];   // GCL.<ts>.<gclid>
    if (p.length >= 3) return { t: 'gclid', id: p.slice(2).join('.') };
    var gb = ck('_gcl_gb'), q = gb ? gb.split('.') : [];
    if (q.length >= 3) return { t: 'gbraid', id: q.slice(2).join('.') };
    var cl = ck('_cl_gclid');
    if (cl) {
      var ty = ck('_cl_gclid_type');
      return { t: (ty === 'gbraid' || ty === 'wbraid') ? ty : 'gclid', id: cl };
    }
    return null;
  }
  function productNo() {
    var m = location.search.match(/[?&]product_no=(\d+)/);
    return m ? m[1] : '';
  }
  function amount() {
    // 옵션·수량이 반영된 "총 상품금액"을 우선 읽는다. 상세페이지 표시가는 옵션을 반영하지 못해
    // 주문 금액과 어긋나고, 그러면 매칭 변별력이 사라져 엉뚱한 주문에 붙을 수 있다.
    try {
      var el = document.querySelector('#totalPrice');
      if (el) {
        var m = (el.innerText || '').replace(/\s/g, '').match(/([0-9][0-9,]{2,})/);
        if (m) { var n = Number(m[1].replace(/,/g, '')); if (n > 0) return n; }
      }
    } catch (e) {}
    try {
      var dl = window.dataLayer || [];
      for (var i = dl.length - 1; i >= 0; i--) {
        var ev = dl[i];
        if (ev && ev.event === 'detail' && ev.productInfo && ev.productInfo[0]) {
          return Number(String(ev.productInfo[0].price).replace(/[^0-9]/g, '')) || 0;
        }
      }
    } catch (err) {}
    return 0;
  }

  var sending = false;
  function fire() {
    if (sending) return;
    var c = clickId();
    if (!c || !c.id) return;                 // 광고 클릭이 아니면 아무것도 보내지 않는다
    sending = true;
    setTimeout(function () { sending = false; }, 3000);
    var payload = JSON.stringify({ t: c.t, id: c.id, p: productNo(), v: amount() });
    // Content-Type 은 text/plain 이어야 한다. application/json 은 CORS 사전요청(preflight)을
    // 유발하는데 sendBeacon 은 사전요청을 못 해서 브라우저가 조용히 버린다(true 를 반환함).
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, new Blob([payload], { type: 'text/plain;charset=UTF-8' }))) return;
    } catch (e) {}
    try {
      fetch(ENDPOINT, { method: 'POST', body: payload, headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, keepalive: true, mode: 'cors' });
    } catch (e2) {}
  }

  // 캡처 단계로 듣는다 — 네이버 핸들러가 페이지를 넘기기 전에 먼저 실행되도록.
  document.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('#NaverChk_Button') || t.closest('.npay_storebtn_bx') || t.closest('#NPAY_BUTTON_BOX_ID')) fire();
  }, true);
})();

// 회원가입 카카오 버튼(2026-12-21 세흠)은 스킨 userCSS.css(.wp_login .login__sns)로 이관 — 스크립트 적용 시 반쪽 버튼 깜빡임 때문

// ── 옵션 영역 안전장치 (2026-12-23 세흠) ─────────────────────────────
//   스킨은 #optionG .productOption 을 숨겨두고 custom_opt.js가 커스텀 옵션박스(.wp-opt-wrap)를 그린 뒤에야 보여준다.
//   콜라보/전용링크 상품(379·453·470 등 13개)은 그 스크립트가 박스를 못 그려 옵션이 통째로 안 보임 → 옵션 선택 불가 → 결제 불가.
//   몇 초 뒤에도 박스가 없고 영역이 숨겨져 있으면 기본 옵션(라디오/셀렉트)을 그대로 노출한다.
(function () {
  try {
    // 경로 조건 없음: 단축링크(/surl/P/470)는 주소에 /product/가 없다 → #optionG 있는 페이지면 동작
    var st = document.createElement('style');
    st.textContent = '#optionG .productOption.km-opt-show{display:block !important;}';
    (document.head || document.documentElement).appendChild(st);
    function check() {
      document.querySelectorAll('#optionG .productOption').forEach(function (po) {
        if (po.classList.contains('km-opt-show')) return;
        if (!po.querySelector('[option_product_no]')) return;
        if (po.querySelector('.wp-opt-wrap')) return;
        if (getComputedStyle(po).display !== 'none') return;
        po.classList.add('km-opt-show');
      });
    }
    // 2026-12-29: 이 파일은 페이지가 다 뜬 뒤(5~7초)에 불린다 → custom_opt.js는 이미 끝났으니 바로 확인하고, 늦는 경우만 뒤에서 다시 본다
    [0, 500, 1500, 3000, 6000].forEach(function (ms) { setTimeout(check, ms); });
  } catch (e) {}
})();
(function () {
  // ── 결제 흐름 줄이기 (2026-12-24 태훈 확정 개선안 4번, 카리나) ─────────────────
  //  ① 로그인 화면(주문 중 들어온 경우만): "비회원으로 바로 구매"를 카카오 버튼 바로 아래로. 원래 맨 아래(854px, 첫 화면 밖) 버튼은 그대로 둠
  //  ② 주문서: 기본 결제수단 무통장입금 → 신용카드, 무통장입금은 맨 뒤로(고객이 이미 바꾼 경우는 안 건드림)
  try {
    var path = location.pathname;
    if (/\/member\/login\.html$/.test(path) && /(noMember=1|noMemberOrder)/.test(location.search) && /orderform/.test(decodeURIComponent(location.search))) {
      var tryLogin = function (n) {
        // 스킨에 숨은 견본(a.btnKakao.wp-sample)이 먼저 있음 → 화면에 보이는 진짜 카카오 버튼을 고른다
        var kakao = [].filter.call(document.querySelectorAll('a.btnKakao'), function (e) { return !e.classList.contains('wp-sample') && e.getClientRects().length; })[0];
        var guest = document.querySelector('a.btnNonmember');
        if (!kakao || !guest) { if (n < 40) setTimeout(function () { tryLogin(n + 1); }, 150); return; }
        if (document.querySelector('.kp2-guest')) return;
        var st = document.createElement('style');
        st.textContent = '.kp2-guest{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:100%;min-height:56px;margin:10px 0 0;border:1.5px solid #1E2A5C;border-radius:6px;background:#fff;color:#1E2A5C;text-decoration:none;box-sizing:border-box}' +
          '.kp2-guest b{font-size:17px;font-weight:800;line-height:1.3}.kp2-guest span{font-size:13px;color:#4F5A56;line-height:1.3}';
        document.head.appendChild(st);
        var a = document.createElement('a');
        a.className = 'kp2-guest'; a.href = guest.getAttribute('href') || '#none';
        a.innerHTML = '<b>비회원으로 바로 구매하기</b><span>회원가입 없이 주문할 수 있어요</span>';
        a.addEventListener('click', function (e) { e.preventDefault(); guest.click(); });
        kakao.parentNode.insertBefore(a, kakao.nextSibling);
      };
      tryLogin(0);
    }
    if (/\/order\/orderform\.html$/.test(path)) {
      var tryPay = function (n) {
        var cash = document.getElementById('addr_paymethod0');
        var card = document.querySelector('input[name="addr_paymethod"][value="card"]');
        if (!cash || !card) { if (n < 40) setTimeout(function () { tryPay(n + 1); }, 200); return; }
        if (window.__kp2Pay) return; window.__kp2Pay = true;
        var box = cash.closest('.inner');
        var span = function (v) { var i = box.querySelector('input[name="addr_paymethod"][value="' + v + '"]'); return i ? i.closest('.ec-base-label') : null; };
        // 순서 = 신용카드, 네이버페이, 계좌이체, 에스크로(가상계좌), 무통장입금
        ['card', 'naverpay', 'tcash', 'icash', 'cash'].forEach(function (v) { var s = span(v); if (s) box.appendChild(s); });
        var checked = box.querySelector('input[name="addr_paymethod"]:checked');
        if (!checked || checked.value === 'cash') {
          var lb = document.querySelector('label[for="' + card.id + '"]');
          (lb || card).click();
        }
      };
      tryPay(0);
    }
  } catch (e) {}
})();
