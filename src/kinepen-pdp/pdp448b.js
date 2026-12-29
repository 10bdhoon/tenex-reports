/* [pdp448b] 448 전용 v2 (2026-12-24 태훈 확정 개선안: 숨긴 구매 장치 복원 + 본문 교체 + 단품 미리 선택). 원본 = pdp448.js(488/489 계속 사용)
 * 키네펜(448) 상단 갤러리·구매영역 v29 (v36: 12/6 모드문구·비교 띠배너·사용법 숫자 중앙) 디자인 (2026-12-05, 세흠 요청)
 * 12/24: 448은 SEO 코드(Head)가 HTML 맨 앞에서 이 파일을 먼저 불러온다(옛 화면 깜빡임 제거). 늦게 오는 kinemedical-fix.js 로더는 이미 실행됐으면 건너뜀.
 *   그래서 HTML이 다 읽히기 전에 실행될 수 있음 → 각 구간은 '그 다음 요소가 생겼는지(=그 구간을 다 읽었는지)' 확인 후 바꾼다.
 * (옛 설명) kinemedical-fix.js 가 448 페이지에서만 불러온다. 장바구니·구매·옵션 등 결제 기능은 건드리지 않고
 * 갤러리 교체 + 제목/뱃지/태그 주입 + 생김새(CSS)만 바꾼다. 문제 시 fix.js 스위치만 끄면 원상복구.
 */
(function () {
  if (window.__kpdp448) return;
  window.__kpdp448 = true;
  var BASE = 'https://tenex-reports.vercel.app/kinepen-pdp/';
  var MEDIA = [
    { v: 'g_t1.mp4', p: 'g_t1_poster.jpg' },
    { i: 'g_t2g.jpg', p: 'g_t2g_t.jpg' },   // v34: 키네펜+부스터젤 복귀(배경 세이지 그린), 부위 사진 3장 제외
    { v: 'g_t4.mp4', p: 'g_t4_poster.jpg' },
    { v: 'g_t5.mp4', p: 'g_t5_poster.jpg' },
    { v: 'g_t6.mp4', p: 'g_t6_poster.jpg' }
  ];
  // 488(베이브 공구)만 두 번째 썸네일 = 베이브 공구 썸네일 (12/11 세흠)
  if (/\/488(\/|$)/.test(location.pathname) || /[?&]product_no=488(&|$)/.test(location.search)) MEDIA[1] = { i: 'g_t2_babe.jpg', p: 'g_t2_babe_t.jpg' };
  // 489(스르르 요가)만 썸네일 영상 4개 = 포리핏 영상 (12/23 세흠)
  if (/\/489(\/|$)/.test(location.pathname) || /[?&]product_no=489(&|$)/.test(location.search)) {
    MEDIA[0] = { v: 'g_f1b.mp4', p: 'g_f1b_poster.jpg' };
    MEDIA[2] = { v: 'g_f4b.mp4', p: 'g_f4b_poster.jpg' };
    MEDIA[3] = { v: 'g_f5b.mp4', p: 'g_f5b_poster.jpg' };
    MEDIA[4] = { v: 'g_f6b.mp4', p: 'g_f6b_poster.jpg' };
  }
  var TAGS = ['무료배송', '정품등록 시 1년 무상 A/S', '특허 무전류 손잡이'];  // KC 인증·특허 KINE-PULSE = 근거번호 미확인으로 공개 전 제외(12/5)
  var SUB = '<img src="' + BASE + 'v2/hl_small.gif?v=2" alt="딱 1분">. 묵은 뻐근함이 거짓말처럼 싹 풀려요.';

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
    /* 12/11 세흠: 옵션 카드 정렬 — 옵션명(왼쪽, 줄바꿈 허용) | 가격+무료배송(오른쪽 세로 정렬). 모바일 줄 어긋남·무료배송 뱃지 떠있던 문제 */
    /* 무료배송 뱃지는 카드에서 뺌 — 바로 위 태그 #무료배송과 중복 (12/11 세흠, 448과 동일) */
    /* 12/11 세흠: 488(베이브 공구) 구매버튼 아래 사은품 스티커 */
    '.kpb-stk{display:flex;justify-content:center;margin:22px 0 6px;padding:0}',
    '.kpb-stk .s{position:relative;display:inline-flex;align-items:center;gap:10px;padding:11px 20px 11px 12px;background:#FFFDF8;border:1.5px dashed #C59B8E;border-radius:14px;transform:rotate(-2deg);box-shadow:0 6px 14px rgba(38,61,64,.12),0 1px 0 rgba(38,61,64,.06)}',
    '.kpb-stk .s:before{content:"";position:absolute;top:-9px;left:50%;width:54px;height:16px;margin-left:-27px;background:rgba(197,155,142,.35);transform:rotate(3deg);border-radius:2px}',
    '.kpb-stk .b{flex:0 0 auto;font-size:12px;font-weight:700;letter-spacing:-.01em;color:#fff;background:#C59B8E;border-radius:999px;padding:5px 10px;line-height:1}',
    '.kpb-stk .t{font-size:16px;font-weight:700;letter-spacing:-.03em;color:#263D40;white-space:nowrap}',
    '.kpb-stk .t em{font-style:normal;color:#C59B8E}',
    '@media (max-width:1024px){html.kpdp-on #optionG.active .kpb-stk{display:none !important}.kpb-stk .t{font-size:15px}}',
    'html.kpdp-on #optionG .productSet,html.kpdp-on #optionG .productSet .title,html.kpdp-on #optionG .productSet ul.product,html.kpdp-on #optionG #totalPrice,html.kpdp-on #optionG .wp-opt-box3{background:transparent !important}',
    /* 모바일은 스크롤 시 #optionG.active = 하단 고정 시트(장바구니|리뷰 + 구매) → 스킨 배치 그대로 두고 배너만 숨김 */
    'html.kpdp-on #optionG:not(.active) .productAction .ec-base-button.gColumn{display:grid !important;grid-template-columns:1fr 1fr;gap:10px;margin-top:24px}',
    'html.kpdp-on #optionG:not(.active) .productAction .ec-base-button.gColumn>#actionCart,html.kpdp-on #optionG:not(.active) .productAction .ec-base-button.gColumn>.action-buy{height:58px !important;width:100% !important;margin:0 !important;font-size:16px !important;font-weight:700 !important;display:flex !important;align-items:center;justify-content:center}',
    'html.kpdp-on .xans-product-detail .productAction .action-buy *{color:#F5F1E8 !important;font-size:16px !important;font-weight:700 !important}',
    '@media (max-width:1024px){html.kpdp-on #optionG.active .kpb-kakao{display:none !important}}',
    '.kpb-kakao{list-style:none;margin:12px 0 4px !important;padding:0 !important}',
    '.kpb-kakao img{display:block;width:100%;height:auto;border-radius:10px}',
    /* v31: 리뷰 = 초안 v29 "사용 후기" 그대로 (아이보리 띠, 점수 좌 / 후기 우, 굵은 첫 문장 + 회색 본문) */
    '.kprv{background:#F5F1E8;padding:96px 0;margin:0;font-family:Pretendard,-apple-system,sans-serif;color:#292E2E;letter-spacing:-.01em;word-break:keep-all}',
    '.kprv .w{width:calc(100% - 80px);max-width:1200px;margin:0 auto}',
    '.kprv .ey{font-size:12px;font-weight:700;letter-spacing:.18em;color:#9CB2A9;text-transform:uppercase}',
    '.kprv .h2{font-size:34px;font-weight:700;color:#292E2E;letter-spacing:-.02em;line-height:1.35;margin-top:14px}',
    '.kprv .g{display:grid;grid-template-columns:320px minmax(0,1fr);gap:56px;margin-top:48px;align-items:start}',
    '.kprv .sc{font-size:64px;font-weight:700;color:#263D40;line-height:1.2}',
    '.kprv .st{color:#C59B8E;font-size:20px;letter-spacing:2px}',
    '.kprv .nt{font-size:13px;color:#727977;margin-top:18px;line-height:1.7}',
    '.kprv .ph{margin-top:24px;aspect-ratio:1/1;border-radius:12px;overflow:hidden;background:#E9E5DC;cursor:pointer}',
    '.kprv .ph img{width:100%;height:100%;object-fit:cover;display:block}',
    '.kprv .it{padding:24px 0;border-top:1px solid #E8E4DA}',
    '.kprv .it b.t{display:block;font-size:15px;font-weight:700;color:#292E2E;line-height:1.6;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
    '.kprv .it p{font-size:15px;color:#727977;margin-top:8px;line-height:1.6;white-space:pre-line;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;cursor:pointer}',
    '.kprv .it.open p{-webkit-line-clamp:unset;display:block}',
    '.kprv .it .mt{font-size:12px;color:#9a9f9d;margin-top:10px}',
    '.kprv .it .mt .s{color:#C59B8E;letter-spacing:1px;margin-right:6px}',
    '.kprv .it .th{display:flex;gap:6px;margin-top:12px}',
    '.kprv .it .th img{width:64px;height:64px;object-fit:cover;border-radius:8px;cursor:pointer;background:#E9E5DC}',
    '.kprv .more{display:inline-block;margin-top:24px;padding:0 0 3px;border:0;border-bottom:1px solid #263D40;background:transparent;color:#263D40;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit}',
    '.kprv .more[disabled]{opacity:.4;cursor:default}',
    '.kprv-lb{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;cursor:zoom-out}',
    '.kprv-lb img{max-width:92vw;max-height:90vh;border-radius:8px}',
    /* v31: 탭 줄(리뷰/제품상세/상품구매안내) 숨김 + 여백 축소, */
    'html.kpdp-on #detailTab .ec-base-tab,html.kpdp-on #outerTab .ec-base-tab,html.kpdp-on .xans-product-additional .ec-base-tab{display:none !important}',
    'html.kpdp-on #detailTab{margin-top:0 !important;padding-top:0 !important;border:0 !important}',
    'html.kpdp-on #prdDetail{margin-top:0 !important;padding-top:0 !important;border:0 !important}',
    /* v31: PC 우측 구매영역 따라오지 않게 고정 */
    '@media (min-width:1025px){html.kpdp-on .detail-wrap .detail-right{position:relative !important;top:auto !important;height:auto !important;max-height:none !important;overflow:visible !important;align-self:flex-start}html.kpdp-on .detail-wrap{align-items:flex-start}html.kpdp-on #detailTab.kp-full{width:100% !important;margin:0 !important;padding:0 !important}html.kpdp-on #optionG.active>.inner{display:none !important}}',
    /* v31: 영상 구좌 (에디터가 video 태그를 지워 이미지로 남은 자리) */
    '.kpdp .band.n9 .pvid video.kpv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}',
    'html.kpdp-on #prdReview #alph_new_board{display:none !important}',
    /* v32 (12/5 세흠): ①구매영역→상세 첫 카드 사이 여백 축소 ②BA 위 가로 합성컷 삭제 ③가로 카드 스크롤 표시 */
    'html.kpdp-on #detailTab #prdReview{margin:0 !important}',
    'html.kpdp-on #prdDetail .kpdp{padding-top:0 !important}',
    'html.kpdp-on #prdDetail .kpdp>.band:first-child{margin-top:12px !important;padding-top:0 !important}',
    '@media (max-width:1024px){html.kpdp-on .xans-product-detail .infoArea{margin-bottom:8px !important}}',
    'html.kpdp-on .kpdp .bafull>img{display:none !important}',  // 모바일 상세는 에디터가 class="pc"를 지워서 위치로 잡음
    /* v33 (12/5 세흠 8건) */
    'html.kpdp-on .kpdp .band.n11{display:none !important}',
    'html.kpdp-on .kpdp .use4 strong em{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;margin-right:7px;border-radius:50%;background:#263D40;color:#F5F1E8;font-size:11px;font-weight:700;line-height:1;flex:0 0 20px}',
    'html.kpdp-on .kpdp .use4 strong{display:flex !important;align-items:center;line-height:20px}',
    'html.kpdp-on .kpdp .steps li strong{display:block;font-size:17px;color:#263D40;margin-bottom:6px;line-height:1.4}',
    'html.kpdp-on .kpdp .steps li span{display:block;line-height:1.6}',
    'html.kpdp-on .kpdp .spim{background:#EEEADF !important;aspect-ratio:1/1 !important}',
    'html.kpdp-on .kpdp .spim img{width:100% !important;height:100% !important;max-height:none !important;object-fit:contain !important;mix-blend-mode:normal !important;margin:0 !important;display:block}',
    '.kpdp .kpwv{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:4% 6%}',
    '.kpdp .kpwv .r{display:flex;align-items:center;gap:5%;padding:3.4% 0;border-bottom:1px solid #E3DED2}',
    '.kpdp .kpwv .r:last-child{border-bottom:0}',
    '.kpdp .kpwv b{flex:0 0 16%;font-size:clamp(12px,1.25vw,17px);font-weight:600;color:#292E2E;white-space:nowrap}',
    '.kpdp .kpwv svg{flex:1;min-width:0;height:auto;display:block}',
    '.kpdp .kpwv path{fill:none;stroke:#263D40;stroke-width:2.4;stroke-linejoin:round;stroke-linecap:round}',
    '.kpdp .kpsb{position:relative;height:3px;margin:14px 0 0;border-radius:3px;background:#E3DED2;overflow:hidden}',
    '.kpdp .kpsb i{position:absolute;top:0;left:0;height:100%;border-radius:3px;background:#263D40;transition:transform .08s linear}',
    /* v34 (12/5 세흠 ver7) */
    'html.kpdp-on .headingArea .kpb-badge,html.kpdp-on .headingArea .b_wish,html.kpdp-on .headingArea .b_share,html.kpdp-on .headingArea .social_lnk{display:none !important}',
    'html.kpdp-on .infoArea .headingArea{padding-top:0 !important;margin-top:0 !important;min-height:0 !important}',
    'html.kpdp-on .headingArea h1.kpb-h1{margin-top:0 !important}',
    'html.kpdp-on #optionG .xans-product-addproduct{display:none !important}',
    'html.kpdp-on #prdDetail>.alpha_widget{display:none !important}',
    'html.kpdp-on .kpdp .b3 span strong{margin-right:.4em}',
    /* v35 (12/5 세흠 ver7-2) */
    'html.kpdp-on #optionG .wp-opt-box2{margin-top:6px !important}',
    'html.kpdp-on #optionG #totalPrice{padding:6px 0 !important}',
    'html.kpdp-on #optionG .productOption{margin-bottom:0 !important}',
    'html.kpdp-on #optionG tr.custom-opt-row>td{padding-bottom:0 !important}',
    'html.kpdp-on #optionG:not(.active) .productAction .ec-base-button.gColumn{margin-top:10px !important;padding:0 !important;background:transparent !important;box-shadow:none !important}',
    'html.kpdp-on #optionG .productAction .ec-base-button.gColumn,html.kpdp-on #optionG .productAction{background-color:#FAF7F1 !important}',
    'html.kpdp-on #optionG:not(.active) .productAction .ec-base-button.gColumn{background:transparent !important}',
    'html.kpdp-on #prdDetail.tab-conts{margin-bottom:0 !important}',
    'html.kpdp-on .kprv{padding-top:64px !important}',
    /* v36 (12/6 세흠 ver7-3): 사용법 숫자 정중앙 / 마사지건 비교 띠배너 */
    'html.kpdp-on .kpdp .use4 strong em{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;padding:0 .7px 0 0 !important;letter-spacing:0 !important;text-indent:0 !important;line-height:1 !important;font-variant-numeric:tabular-nums;text-box:trim-both cap alphabetic}',
    '.kpdp .kpcb{position:absolute;top:6%;left:0;right:0;display:flex;z-index:2;pointer-events:none}',
    '.kpdp .kpcb>div{width:50%;box-sizing:border-box;padding:0 4%;text-align:left}',
    '.kpdp .kpcb strong{display:block;font-size:22px;font-weight:700;line-height:1.3;letter-spacing:-0.3px}',
    '.kpdp .kpcb i{display:block;width:24px;height:3px;border-radius:2px;margin:10px 0 9px}',
    '.kpdp .kpcb span{display:block;font-size:16px;font-weight:600;line-height:1.4;letter-spacing:-0.3px;white-space:nowrap}',
    '.kpdp .kpcb .a strong{color:#fff;text-shadow:0 1px 6px rgba(70,45,30,.25)}',
    '.kpdp .kpcb .a i{background:#ECE7E1}',
    '.kpdp .kpcb .a span{color:#fff;text-shadow:0 1px 6px rgba(70,45,30,.25)}',
    '.kpdp .kpcb .b strong{color:#263D40}',
    '.kpdp .kpcb .b i{background:#C59B8D}',
    '.kpdp .kpcb .b span{color:#3E4A4A}',
    '@media (max-width:1024px){.kpdp .kpcb{top:5%}.kpdp .kpcb>div{padding:0 12px}.kpdp .kpcb strong{font-size:17px;line-height:1.25}.kpdp .kpcb i{width:20px;margin:7px 0 6px}.kpdp .kpcb span{font-size:14px;line-height:1.3}}',
    '@media (max-width:768px){html.kpdp-on .kprv{padding-top:40px !important}}',
    '@media (max-width:1024px){',
    ' .kpg{grid-template-columns:minmax(0,1fr) 62px;gap:8px;padding:0 16px}',
    ' .kpg-tw{order:2}',
    ' .kpg-main{border-radius:14px}',
    ' .kpg-th{gap:8px}',
    ' .kpg-th a{border-radius:10px}',
    ' .xans-product-detail .headingArea h1.kpb-h1{font-size:26px !important}',
    ' .kpb-price .product_price_css{font-size:22px !important}',
    ' .kprv{padding:56px 0}',
    ' .kprv .w{width:calc(100% - 32px)}',
    ' .kprv .h2{font-size:24px}',
    ' .kprv .g{grid-template-columns:1fr;gap:24px;margin-top:28px}',
    ' .kprv .sc{font-size:48px}',
    ' .kprv .ph{max-width:240px}',
    '}'
,
    /* v2 (12/24) */
    "html.kpdp-on #prdDetail .kp2-old{display:none !important}",
    ".kp2b{max-width:600px;margin:0 auto;color:#16181D;word-break:keep-all;overflow-wrap:break-word;letter-spacing:-.02em;line-height:1.5;text-align:left}",
    ".kp2b *{box-sizing:border-box}",
    ".kp2b p,.kp2b h2,.kp2b h3,.kp2b h4{margin:0;padding:0}",
    ".kp2b em{font-style:normal;color:#C62F2F;font-weight:700}",
    ".kp2b .s{padding:44px 20px;background:#F1ECE3;display:flex;flex-direction:column;gap:14px}",
    ".kp2b .s03,.kp2b .s04r,.kp2b .s07,.kp2b .s09{background:#FAF7F1}",
    ".kp2b h2{font-size:26px;line-height:1.35;font-weight:700;color:#16181D;letter-spacing:-.035em}",
    ".kp2b h3{font-size:22px;line-height:1.45;font-weight:700}",
    ".kp2b .lead{font-size:16px;line-height:1.55;color:#3F4A47}",
    ".kp2b .body{font-size:17px;line-height:1.65}",
    ".kp2b .card{background:#fff;border-radius:14px;padding:16px}",
    ".kp2b .ct{font-size:18px;font-weight:700;margin-bottom:12px !important}",
    ".kp2b .media{position:relative;border-radius:14px;overflow:hidden;background:#DCD5C8}",
    ".kp2b .media.sq{aspect-ratio:1/1}",
    ".kp2b video.kv{display:block;width:100%;height:100%;object-fit:cover;background:#DCD5C8}",
    ".kp2b .media .cap{position:absolute;left:10px;bottom:10px;font-size:14px;font-weight:700;color:#fff;background:rgba(22,34,31,.78);border-radius:6px;padding:3px 9px}",
    ".kp2b .hl{display:block;width:109px;height:auto;margin:6px 0 0 -6px}",
    ".kp2b .steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}",
    ".kp2b .steps li{background:#fff;border-radius:12px;padding:13px 14px;display:flex;gap:12px;align-items:center}",
    ".kp2b .steps li b{flex:none;width:28px;height:28px;border-radius:99px;background:#23403B;color:#fff;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center}",
    ".kp2b .steps li p{font-size:17px;line-height:1.5}",
    ".kp2b .steps li strong{font-weight:700}",
    ".kp2b .g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
    ".kp2b .patent img{display:block;width:100%;aspect-ratio:1112/1570;object-fit:contain;border:1px solid #E6E6E2;border-radius:6px;background:#fff}",
    ".kp2b .patent .pn{font-size:15px;font-weight:700;color:#23403B;line-height:1.35;margin-top:8px !important}",
    ".kp2b .patent .pt{font-size:14px;line-height:1.45;color:#3F4A47;margin-top:4px !important}",
    ".kp2b .cut{display:flex;gap:14px;align-items:center;background:#fff;border-radius:14px;padding:10px}",
    ".kp2b .cut video{flex:none;width:48%;height:auto;aspect-ratio:1/1;border-radius:12px}",
    ".kp2b .cut h4{font-size:18px;line-height:1.35;font-weight:700}",
    ".kp2b .cut p{font-size:16px;line-height:1.45;color:#2E3A37;margin-top:4px !important}",
    ".kp2b .why{display:flex;flex-direction:column;gap:10px;border:2px solid #23403B}",
    ".kp2b .why .ct{margin-bottom:0 !important}",
    ".kp2b .why .w1{font-size:17px;line-height:1.6;color:#2E3A37}",
    ".kp2b .why .w1 strong{color:#16181D;font-weight:700}",
    ".kp2b .why .w2{font-size:17px;line-height:1.6;font-weight:700;color:#16181D;background:#F1ECE3;border-radius:10px;padding:12px 14px}",
    ".kp2b video.gif{display:block;width:100%;height:auto;border-radius:10px;margin:2px 0;background:#fff;object-fit:contain}",
    ".kp2b video.gif.w{aspect-ratio:342/224}",
    ".kp2b video.gif.f{aspect-ratio:330/238}",
    ".kp2b video.gif.d{aspect-ratio:342/210}",
    ".kp2b .chips{display:flex;flex-wrap:wrap;gap:8px}",
    ".kp2b .quote{background:#23403B;color:#fff;border-radius:14px;padding:18px 16px}",
    ".kp2b .quote p{font-size:20px;line-height:1.5;font-weight:700}",
    ".kp2b .quote span{display:block;font-size:15px;color:#C9D6D3;margin-top:8px}",
    ".kp2b .close{font-size:19px;line-height:1.55;font-weight:700;margin-top:4px !important}",
    ".kp2b .s04.dark{background:#16221F;color:#fff}",
    ".kp2b .s04 .ey{font-size:15px;font-weight:700;color:#FFE14D}",
    ".kp2b .s04 h2{color:#fff;font-size:28px;font-weight:800}",
    ".kp2b .s04 h2 em,.kp2b .s04 .big em{color:#FFE14D}",
    ".kp2b .s04 .sub{font-size:17px;line-height:1.6;color:#E3ECE9}",
    ".kp2b .s04 .ph{display:block;width:100%;height:auto;border-radius:12px}",
    ".kp2b .s04 .ph.wide{aspect-ratio:16/9;object-fit:cover}",
    ".kp2b .s04 .big{font-size:24px;line-height:1.4;font-weight:800;margin-top:6px !important}",
    ".kp2b .ybox{background:#FFE14D;color:#16221F;border-radius:14px;padding:18px 16px;display:flex;flex-direction:column;gap:10px}",
    ".kp2b .ybox .t1{font-size:20px;font-weight:800;line-height:1.45}",
    ".kp2b .ybox .t2{font-size:17px;font-weight:700;line-height:1.55}",
    ".kp2b .s04 .note{font-size:15px;color:#C9D6D3}",
    ".kp2b .cta{display:block;text-align:center;line-height:56px;padding:0 12px;width:100%;height:56px;border:0;border-radius:12px;font-family:inherit;font-size:17px;font-weight:700;cursor:pointer;-webkit-appearance:none;appearance:none}",
    ".kp2b .cta.dk{background:#23403B;color:#fff}",
    ".kp2b .s04 .ybox .cta.dk{background:#16221F}",
    ".kp2b .cta.ln{background:#FAF7F1;color:#23403B;border:1.5px solid #23403B;height:50px;line-height:47px;font-size:16px}",
    ".kp2b .cta.rd{background:#C62F2F;color:#fff}",
    ".kp2b .cta.np{display:flex;align-items:center;justify-content:center;gap:8px;line-height:1.2;background:#fff;color:#16181D;border:1.5px solid #03C75A;height:52px;font-size:16px}",
    ".kp2b .cta.np span{font-size:13px;font-weight:700;color:#fff;background:#03C75A;border-radius:4px;padding:1px 6px}",
    ".kp2b .score{display:flex;align-items:flex-end;gap:12px}",
    ".kp2b .score .n{font-size:44px;font-weight:700;line-height:1}",
    ".kp2b .score .st{font-size:18px;color:#B8705C;letter-spacing:2px}",
    ".kp2b .score .c{font-size:16px;color:#3F4A47}",
    ".kp2b .ph4 img{display:block;width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px;background:#E5DED2}",
    ".kp2b .rv{background:#fff;border-radius:14px;padding:14px 16px}",
    ".kp2b .rv p{font-size:16px;line-height:1.6;font-weight:500;margin-bottom:6px !important}",
    ".kp2b .rv span{font-size:15px;color:#3F4A47}",
    ".kp2b .rv i{font-style:normal;color:#B8705C}",
    ".kp2b .vcard{background:#16221F;border-radius:14px;overflow:hidden;padding-bottom:12px}",
    ".kp2b .vmain{position:relative;display:block;aspect-ratio:16/9}",
    ".kp2b .vmain .play{position:absolute;left:8px;bottom:8px;font-size:14px;font-weight:700;color:#16221F;background:rgba(255,255,255,.94);border-radius:99px;padding:4px 10px}",
    ".kp2b .vy{font-size:14px;font-weight:700;color:#FFE14D;padding:12px 14px 0 !important}",
    ".kp2b .vt{font-size:17px;font-weight:700;color:#fff;padding:4px 14px 0 !important}",
    ".kp2b .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:10px 14px 0}",
    ".kp2b .g3 a{display:block;text-decoration:none}",
    ".kp2b .g3 video{aspect-ratio:16/9;border-radius:6px;height:auto}",
    ".kp2b .g3 span{display:block;font-size:14px;color:#E3ECE9;text-align:center;margin-top:4px}",
    ".kp2b .manual{position:relative;border-radius:12px;overflow:hidden;border:1px solid #E3DDD2}",
    ".kp2b .manual img{display:block;width:100%;height:auto}",
    ".kp2b .manual .ov{position:absolute;left:12px;right:12px;bottom:18%;background:rgba(22,34,31,.92);color:#fff;border-radius:12px;padding:14px;text-align:center}",
    ".kp2b .manual .o1{font-size:19px;font-weight:800;line-height:1.35}",
    ".kp2b .manual .o1 em{color:#FFE14D}",
    ".kp2b .manual .o2{font-size:15px;color:#E3ECE9;margin-top:4px !important}",
    ".kp2b .tip p{font-size:16px;line-height:1.6}",
    ".kp2b .use>div{background:#fff;border-radius:14px;padding:8px 8px 12px;display:flex;flex-direction:column;gap:6px}",
    ".kp2b .use video{aspect-ratio:1/1;border-radius:10px;height:auto}",
    ".kp2b .use .u1{display:flex;align-items:center;gap:6px;font-size:17px;font-weight:700;padding:0 4px}",
    ".kp2b .use .u1 b{flex:none;width:24px;height:24px;border-radius:99px;background:#23403B;color:#fff;font-size:14px;display:flex;align-items:center;justify-content:center}",
    ".kp2b .use .u2{font-size:16px;line-height:1.4;color:#2E3A37;padding:0 4px}",
    ".kp2b .lv .r{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border-top:1px solid #ECE6DA;font-size:16px}",
    ".kp2b .lv .r span:first-child{font-weight:700}",
    ".kp2b .lv .r span:last-child{text-align:right;color:#2E3A37}",
    ".kp2b .lv .r.neck{border-top:0;background:#FDECEA;border-radius:10px;color:#8A1C12;font-weight:700}",
    ".kp2b .lv .r.neck span:last-child{color:#8A1C12;font-weight:700}",
    ".kp2b .gel{font-size:16px}",
    ".kp2b .vs{display:grid;grid-template-columns:.72fr 1.28fr;gap:10px;align-items:end}",
    ".kp2b .vs .gun{background:#ECE7E2;border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:8px;align-items:center;text-align:center}",
    ".kp2b .vs .gun p{font-size:15px;font-weight:700;color:#4A4340}",
    ".kp2b .vs .gun img{display:block;width:100%;border-radius:10px}",
    ".kp2b .vs .gun .d{font-weight:400;font-size:15px;line-height:1.4}",
    ".kp2b .vs .pen{position:relative;background:#23403B;border-radius:16px;padding:14px 12px;display:flex;flex-direction:column;gap:8px;align-items:center;box-shadow:0 0 0 3px #C62F2F;text-align:center}",
    ".kp2b .vs .pen p{font-size:18px;font-weight:800;color:#fff}",
    ".kp2b .vs .pen img{display:block;width:100%;border-radius:10px}",
    ".kp2b .vs .pen .d{font-size:15px;line-height:1.45;font-weight:700}",
    ".kp2b .vs .pen .bd{position:absolute;top:-11px;right:10px;font-size:13px;font-weight:700;color:#fff;background:#C62F2F;border-radius:99px;padding:3px 10px}",
    ".kp2b .depth{display:block;width:100%;height:auto}",
    ".kp2b .tb .r{display:grid;grid-template-columns:84px .9fr 1.4fr;gap:8px;align-items:center;padding:10px 0;border-top:1px solid #E6DFD2}",
    ".kp2b .tb .r.h{border-top:0}",
    ".kp2b .tb .r span:nth-child(1){font-size:15px;color:#4F5A56;font-weight:700}",
    ".kp2b .tb .r span:nth-child(2){font-size:16px;color:#5B6662}",
    ".kp2b .tb .r span:nth-child(3){font-size:17px;font-weight:700}",
    ".kp2b .tb .r.h span:nth-child(3){color:#C62F2F}",
    ".kp2b .pc{display:grid;grid-template-columns:.8fr 1.2fr;gap:8px}",
    ".kp2b .pc>div{border-radius:12px;padding:12px;text-align:center}",
    ".kp2b .pc .a{background:#ECEAE6}",
    ".kp2b .pc .a p{font-size:15px;color:#4F5A56;line-height:1.35}",
    ".kp2b .pc .a b{display:block;font-size:17px;font-weight:700;color:#4F5A56;margin-top:4px}",
    ".kp2b .pc .b{background:#23403B}",
    ".kp2b .pc .b p{font-size:15px;color:#D6E2DF}",
    ".kp2b .pc .b b{display:block;font-size:20px;font-weight:800;color:#fff;margin-top:4px}",
    ".kp2b .pl{font-size:17px;line-height:1.5;font-weight:700;text-align:center}",
    ".kp2b .md{background:#fff;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:6px}",
    ".kp2b .md .mh{display:flex;align-items:center;gap:8px}",
    ".kp2b .md .m{font-size:15px;font-weight:700;color:#23403B}",
    ".kp2b .md .m.e{color:#C62F2F}",
    ".kp2b .md .bg{font-size:14px;font-weight:700;color:#fff;background:#23403B;border-radius:6px;padding:2px 8px}",
    ".kp2b .md .bg.e{background:#C62F2F}",
    ".kp2b .md .snd{font-size:24px;line-height:1.2;font-weight:800;letter-spacing:1px}",
    ".kp2b .md img{display:block;width:100%;height:auto}",
    ".kp2b .md .ds{font-size:16px;line-height:1.5;color:#3F4A47}",
    ".kp2b .md .ds strong{color:#16181D;font-weight:700}",
    ".kp2b .s08 .nt{font-size:15px;color:#3F4A47;text-align:center}",
    ".kp2b .qa{background:#fff;border-radius:14px;padding:16px 16px 18px;display:flex;flex-direction:column;gap:8px}",
    ".kp2b .qa .q{font-size:17px;font-weight:700;line-height:1.4}",
    ".kp2b .qa .q span{color:#23403B}",
    ".kp2b .qa .a1{font-size:17px;font-weight:700;line-height:1.45;color:#C62F2F}",
    ".kp2b .qa .a{font-size:16px;line-height:1.6;color:#2E3A37}",
    ".kp2b .qa .a.k{font-weight:700;color:#16181D}",
    ".kp2b .qa .li{display:flex;gap:8px;align-items:flex-start;font-size:16px;line-height:1.5;color:#2E3A37}",
    ".kp2b .qa .li i{flex:none;font-style:normal;width:20px;height:20px;border-radius:99px;background:#FDECEA;color:#C62F2F;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;margin-top:2px}",
    ".kp2b .chips.rd span{font-size:15px;font-weight:700;color:#8A1C12;background:#FDECEA;border-radius:99px;padding:4px 12px}",
    ".kp2b .s10{padding:0;background:#FAF7F1;gap:0}",
    ".kp2b .spec{background:#1F2F2E;color:#fff;padding:24px 20px;display:flex;flex-direction:column;gap:12px}",
    ".kp2b .spec img{display:block;width:100%;height:auto;border-radius:14px}",
    ".kp2b .spec h2{color:#fff;font-size:23px}",
    ".kp2b .spec .r{display:flex;justify-content:space-between;gap:12px;padding:11px 0;border-top:1px solid #3A5853;font-size:16px}",
    ".kp2b .spec .r span{color:#C9D6D3}",
    ".kp2b .spec .r b{font-weight:700;text-align:right}",
    ".kp2b .spec .r b em{color:#F2D3C9;font-weight:700}",
    ".kp2b .offer{padding:26px 20px 34px;display:flex;flex-direction:column;gap:12px}",
    ".kp2b .safe{background:#fff;border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:8px}",
    ".kp2b .safe p{font-size:17px;font-weight:700}",
    ".kp2b .safe i{font-style:normal;color:#11703F;margin-right:4px}",
    ".kpb2p{margin:18px 0 6px}",
    ".kpb2p s{display:block;font-size:16px;color:#5B6662}",
    ".kpb2p .r{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:2px}",
    ".kpb2p .rt{font-size:28px;font-weight:700;color:#C62F2F;letter-spacing:-.02em}",
    ".kpb2p .pr{font-size:28px;font-weight:700;color:#16181D;letter-spacing:-.02em}",
    ".kpb2p .pill{font-size:13px;font-weight:700;color:#fff;background:#23403B;border-radius:99px;padding:4px 10px}",
    ".kpb2p .gift{display:flex;align-items:center;flex-wrap:wrap;column-gap:5px;margin:12px 0 0 !important;padding:11px 14px;background:#FFF1EF;border:1px solid #F4C9C4;border-radius:12px;font-size:16px;font-weight:700;line-height:1.35;color:#C62F2F;letter-spacing:-.03em}",
    ".kpb2p .gift svg{flex:none;width:20px;height:20px;margin-right:3px}",
    ".kpb2p .gift span,.kpb2p .gift b{white-space:nowrap}",
    ".kpb2p .gift b{font-weight:800}",
    ".kpb-sub.kp2-promise{font-size:19px !important;font-weight:700 !important;line-height:1.55 !important;color:#16181D !important;margin-top:10px !important}",
    ".kpb-sub.kp2-promise img{height:29px;width:auto;vertical-align:-8px;margin:0 -4px 0 -6px}",
    ".kp2b .half{background:#C62F2F;color:#fff;border-radius:18px;padding:24px 18px 22px;text-align:center;box-shadow:0 10px 24px rgba(198,47,47,.28)}",
    ".kp2b .half .h1{font-size:20px;font-weight:700;line-height:1.3}",
    ".kp2b .half .h2{display:flex;align-items:center;justify-content:center;gap:10px;font-size:56px;font-weight:800;line-height:1.1;letter-spacing:-.03em;margin-top:4px !important}",
    ".kp2b .half .h2>span{font-size:22px;font-weight:800;color:#C62F2F;background:#FFE14D;border-radius:99px;padding:4px 12px;letter-spacing:0}",
    ".kp2b .half .h3{display:flex;align-items:baseline;justify-content:center;gap:10px;margin-top:10px !important}",
    ".kp2b .half .h3 s{font-size:17px;color:#F6CFCF}",
    ".kp2b .half .h3 b{font-size:30px;font-weight:800;color:#FFE14D;letter-spacing:-.02em}",
    ".kp2b .half .h5{display:inline-block;font-size:20px;font-weight:700;color:#C62F2F;background:#fff;border-radius:99px;padding:8px 20px;margin-top:12px !important;letter-spacing:-.02em}",
    ".kp2b .half .h5 b{font-weight:800}",
    ".kp2b .half .h4{font-size:16px;font-weight:700;color:#FFF3F3;margin-top:10px !important}",
    ".kp2b .kp2-rvw review-photo-widget{display:block;min-height:120px}",
    ".kp2-bar{position:fixed;left:0;right:0;bottom:0;z-index:9990;background:#fff;border-top:1px solid #E6DFD2;box-shadow:0 -6px 18px rgba(0,0,0,.08);padding:10px 14px calc(10px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:12px;transform:translateY(110%);transition:transform .25s ease;word-break:keep-all}",
    "html.kp2-bar-on .kp2-bar{transform:none}",
    ".kp2-bar .l{flex:1;min-width:0;line-height:1.25}",
    ".kp2-bar .l p{margin:0;font-size:14px;font-weight:700;color:#C62F2F;letter-spacing:-.03em}",
    ".kp2-bar .l p span{white-space:nowrap;font-weight:800}",
    ".kp2-bar .l div{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap}",
    ".kp2-bar .l s{font-size:13px;color:#6B7471}",
    ".kp2-bar .l b{font-size:21px;font-weight:800;color:#16181D;letter-spacing:-.02em}",
    ".kp2-bar .l em{font-style:normal;font-size:15px;font-weight:800;color:#C62F2F}",
    ".kp2-bar button{flex:none;height:52px;padding:0 26px;border:0;border-radius:12px;background:#23403B;color:#fff;font-family:inherit;font-size:17px;font-weight:700;cursor:pointer}",
    "html.kp2-bar-on.kpdp-on #optionG.active{visibility:hidden !important}",
    "@media (min-width:1025px){.kp2b .s{padding:56px 28px}.kp2-bar{left:50%;right:auto;width:560px;margin-left:-280px;border:1px solid #E6DFD2;border-bottom:0;border-radius:14px 14px 0 0}}"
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
      var sub = el('p', 'kpb-sub kp2-promise', SUB);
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
  function splitTitle(t) {
    t = String(t || '').replace(/\s+/g, ' ').trim();
    var m = t.match(/^(.{6,40}?[.!?~。]|.{6,40}?(요|다|음|함)(?=\s))\s*/);
    if (m && m[0].length < t.length) return [m[1].replace(/[.~]+$/, ''), t.slice(m[0].length)];
    return [t, ''];
  }
  function rvItem(r) {
    var it = el('div', 'it');
    var tt = splitTitle(r.content);
    var med = (r.ordered_media || []).filter(function (m) { return m.thumbnail_photo_platform_url; }).slice(0, 4);
    it.innerHTML =
      '<b class="t">' + esc(tt[0]) + '</b>' +
      (tt[1] ? '<p>' + esc(tt[1]) + '</p>' : '') +
      (med.length ? '<div class="th">' + med.map(function (m) { return '<img loading="lazy" src="' + esc(m.thumbnail_photo_platform_url) + '" data-big="' + esc(m.photo_platform_url || m.thumbnail_photo_platform_url) + '" alt="">'; }).join('') + '</div>' : '') +
      '<div class="mt"><span class="s">' + stars(r.ratings) + '</span>' + esc(r.user_info) + ' · ' + esc((r.created_at || '').slice(0, 10).replace(/-/g, '.')) + '</div>';
    var p = it.querySelector('p');
    if (p) p.addEventListener('click', function () { it.classList.toggle('open'); });
    [].forEach.call(it.querySelectorAll('.th img'), function (im) { im.addEventListener('click', function () { lightbox(im.getAttribute('data-big')); }); });
    return it;
  }
  // v31: 초안처럼 상세 바로 아래(구매안내 위)에 아이보리 띠로. 쓰기·전체목록은 아래 리뷰 게시판 유지
  function buildReview() {
    var det = document.getElementById('prdDetail');
    if (!det) return false;
    if (document.querySelector('.kprv')) return true;
    var sec = el('div', 'kprv',
      '<div class="w"><div class="ey">Reviews</div><div class="h2">사용 후기</div>' +
      '<div class="g"><div><div class="sc">' + RV_SCORE + '</div><div class="st">★★★★★</div><p class="nt">리뷰 <span class="cnt">-</span>개</p><div class="ph" style="display:none"></div></div>' +
      '<div><div class="ls"></div><button type="button" class="more">후기 더 보기</button></div></div></div>');
    var below = document.getElementById('kmReviewBelow');
    if (below) below.parentNode.insertBefore(sec, below); else det.parentNode.insertBefore(sec, det.nextSibling);
    var ls = sec.querySelector('.ls'), more = sec.querySelector('.more'), ph = sec.querySelector('.ph');
    var page = 0, busy = false;
    function load() {
      if (busy) return; busy = true; more.disabled = true;
      page++;
      fetch(RV_API + '?device=w&page=' + page + '&page_size=3&product_no=448&widget_code=' + RV_CODE)
        .then(function (r) { return r.json(); })
        .then(function (list) {
          list = Array.isArray(list) ? list : [];
          list.forEach(function (r) {
            ls.appendChild(rvItem(r));
            if (ph.style.display === 'none') {
              var m = (r.ordered_media || []).filter(function (x) { return x.thumbnail_photo_platform_url; })[0];
              if (m) {
                ph.innerHTML = '<img src="' + esc(m.photo_platform_url || m.thumbnail_photo_platform_url) + '" alt="고객 포토리뷰">';
                ph.style.display = 'block';
                ph.addEventListener('click', function () { lightbox(m.photo_platform_url || m.thumbnail_photo_platform_url); });
              }
            }
          });
          busy = false;
          // 알파 API 1페이지는 1건만 내려옴(2페이지부터 정상) → 0건일 때만 끝, 첫 화면은 3건 채울 때까지 이어 받음
          if (!list.length) { more.disabled = true; more.textContent = '마지막 후기예요'; return; }
          more.disabled = false;
          if (ls.children.length < 3) load();
        })
        .catch(function () { busy = false; more.disabled = false; page--; });
    }
    more.addEventListener('click', load);
    fetch(RV_API + '/meta?device=w&page=1&page_size=3&product_no=448&widget_code=' + RV_CODE)
      .then(function (r) { return r.json(); })
      .then(function (d) { var n = d && (d.total_review_count || d.total_count); if (n) sec.querySelector('.cnt').textContent = n.toLocaleString('ko-KR'); })
      .catch(function () {});
    load();
    return true;
  }

  // v31: PC = 초안처럼 [갤러리 | 구매영역] 아래에 상세·후기를 전체폭으로. 스킨은 상세를 왼쪽 칸(780px)에 두고
  // 오른쪽 구매영역을 sticky로 따라오게 함 → 상세 탭 블록을 2단 밖으로 빼서 구매영역이 자연스럽게 위에 고정되게
  function layoutPC() {
    if (window.innerWidth < 1025) return true;
    var dt = document.getElementById('detailTab'), dw = document.querySelector('.detail-wrap');
    if (!dt || !dw) return false;
    if (dt.parentNode !== dw.parentNode) dw.parentNode.insertBefore(dt, dw.nextSibling);
    dt.classList.add('kp-full');
    // 스킨은 구매영역이 화면 밖으로 나가면 #optionG.active로 하단 고정바를 띄움 → PC 초안엔 없는 바라 숨김.
    // 숨길 때 높이가 줄어 페이지가 튀지 않도록, 보일 때 높이를 min-height로 잡아둔다
    if (!window.__kpOptLock) {
      window.__kpOptLock = true;
      var lock = function () {
        var o = document.getElementById('optionG');
        if (!o || window.innerWidth < 1025 || o.classList.contains('active')) return;
        o.style.minHeight = ''; o.style.minHeight = o.offsetHeight + 'px';
      };
      window.addEventListener('scroll', lock, { passive: true });
      lock();
    }
    return true;
  }

  // v31: 영상 구좌 — 카페24 에디터가 <video>를 지워 포스터 이미지만 남음 → 스크립트로 영상 복원
  function fixVideo() {
    var box = document.querySelector('.kpdp .band.n9 .pvid');
    if (!box) return !!document.querySelector('.kpdp') ;
    if (box.querySelector('video')) return true;
    var v = document.createElement('video');
    v.className = 'kpv';
    v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('autoplay', ''); v.setAttribute('loop', '');
    v.poster = BASE + 'banner_poster.jpg';
    v.src = BASE + 'banner.mp4';
    box.appendChild(v);
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    return true;
  }

  // v32: 가로로 넘기는 카드(관리 포인트 등) 아래 스크롤 표시 — iOS는 스크롤바 스타일을 무시해서 직접 그린다
  function addScrollBars() {
    var list = document.querySelectorAll('.kpdp .feat3');
    if (!list.length) return !!document.querySelector('.kpdp');
    [].forEach.call(list, function (sc) {
      if (sc.nextElementSibling && sc.nextElementSibling.classList.contains('kpsb')) return;
      var bar = el('div', 'kpsb', '<i></i>'), th = bar.firstChild;
      sc.parentNode.insertBefore(bar, sc.nextSibling);
      function upd() {
        var sw = sc.scrollWidth, cw = sc.clientWidth;
        if (sw <= cw + 4) { bar.style.display = 'none'; return; }
        bar.style.display = '';
        var w = Math.max(cw / sw, 0.15), max = sw - cw;
        th.style.width = (w * 100) + '%';
        th.style.transform = 'translateX(' + ((max ? sc.scrollLeft / max : 0) * (1 / w - 1) * 100) + '%)';
      }
      sc.addEventListener('scroll', upd, { passive: true });
      window.addEventListener('resize', upd);
      upd(); setTimeout(upd, 600); setTimeout(upd, 2000);
    });
    return true;
  }

  // v33: 상세 문구·이미지 손질 (모바일 상세는 에디터가 class를 지우므로 구조로 찾는다)
  var IMG2 = { mg: 'c15_v4.jpg', spec: 'spec_pen_v2.jpg' };
  function wavePath(type, W) {
    var pts = [], x, y, P = { 1: 40, 2: 110, 3: 64, 4: 9 }[type];
    for (x = 0; x <= W + P; x += (type === 2 ? 2 : 1)) {
      var t = x % P;
      if (type === 1) y = t < 14 ? 36 : t < 18 ? 36 - (t - 14) * 8 : t < 22 ? 4 + (t - 18) * 8 : 36;
      else if (type === 2) y = 20 - 14 * Math.sin(2 * Math.PI * x / P);
      else if (type === 3) y = (t >= 10 && t < 22) ? (function (u) { var k = u % 6; return k < 3 ? 36 - k * 10 : 6 + (k - 3) * 10; })(t - 10) : 36;
      else y = t < P / 2 ? 34 - t * (24 / (P / 2)) : 10 + (t - P / 2) * (24 / (P / 2));
      pts.push(x + ',' + y.toFixed(1));
    }
    return { d: 'M' + pts.join('L'), P: P };
  }
  function buildWaves() {
    var a = document.querySelector('.kpdp .asset.wv16');
    if (!a) return !!document.querySelector('.kpdp');
    if (a.querySelector('.kpwv')) return true;
    var durs = { 1: 1.1, 2: 2.4, 3: 1.6, 4: 0.5 }, html = '';
    [1, 2, 3, 4].forEach(function (n) {
      var w = wavePath(n, 300);
      html += '<div class="r"><b>모드 ' + n + '</b><svg viewBox="0 0 300 40" preserveAspectRatio="none"><g><path d="' + w.d + '"/>' +
        '<animateTransform attributeName="transform" type="translate" from="0 0" to="-' + w.P + ' 0" dur="' + durs[n] + 's" repeatCount="indefinite"/></g></svg></div>';
    });
    [].forEach.call(a.querySelectorAll('img'), function (im) { im.style.display = 'none'; });
    a.appendChild(el('div', 'kpwv', html));
    return true;
  }
  function fixCopy() {
    var kp = document.querySelector('.kpdp');
    if (!kp) return false;
    var li = kp.querySelectorAll('.band.n10 .bnf ul li');
    if (li.length === 3 && li[0].getAttribute('data-kp') !== '3') {
      // v34: 위(덜덜거림)·아래(마사지건 비교)와 겹치지 않게 = 제품력(무게·특허 손잡이·배터리)
      var T = [['1분이면 충분해요', '뭉친 곳에 대고 딱 1분, 짧은 시간에 근육이 개운하게 풀려요.'],
               ['62g 펜 하나에 4가지 모드·15단계', '손에 쥐는 크기에 강도는 1단계씩 섬세하게 골라요.'],
               ['30분 충전으로 최대 10시간', 'USB-C 급속 충전, 한 번 채우면 넉넉하게 써요.']];
      [].forEach.call(li, function (x, i) { x.setAttribute('data-kp', '3'); x.innerHTML = '<strong>' + T[i][0] + '</strong> ' + T[i][1]; });
    }
    var mg = kp.querySelector('.asset.hasimg img');
    if (mg && mg.src.indexOf(IMG2.mg) < 0) mg.src = BASE + IMG2.mg;
    // v36: 이미지 속 작은 글씨 자리 = HTML 글씨(원래 디자인, 띠 배경 X — 12/6 세흠) (모바일에서도 글씨 크기 유지)
    if (mg && !mg.parentNode.querySelector('.kpcb')) mg.parentNode.appendChild(el('div', 'kpcb', '<div class="a"><strong>마사지건</strong><i></i><span>겉에서 두드려요</span></div><div class="b"><strong>키네펜</strong><i></i><span>짚어서 근육을 움직여요</span></div>'));
    var sp = kp.querySelector('.spim img');
    if (sp && sp.src.indexOf(IMG2.spec) < 0) sp.src = BASE + IMG2.spec;
    [].forEach.call(kp.querySelectorAll('.spec2 .r'), function (r) {
      var k = r.querySelector('span'), v = r.querySelector('strong');
      if (k && v && /구성품/.test(k.textContent) && !/파우치/.test(v.textContent)) v.textContent = '본체 · 충전 케이블 · 부스터젤 · 파우치 · 설명서';
    });
    var ms = kp.querySelectorAll('.steps.nocount li');
    if (ms.length === 4 && ms[0].getAttribute('data-kp') !== '3') {
      // v34: 바이블 모드 1·2 = 운동신경(근육), 3·4 = 감각신경(근육은 안 뜀) → 쉬운 말로
      // v36 (12/6 세흠): 부위·증상 표현 없이 '어떨 때 쓰는 모드'만 (보건소 리스크)
      var M = [['모드 1 · 근육 타겟', '운동 후 리듬감 있게 근육을 풀어주고 싶을 때'],
               ['모드 2 · 근육 타겟', '뭉친 근육을 강하고 확실하게 풀고 싶을 때'],
               ['모드 3 · 신경 타겟', '부드럽고 가볍게 쓰고 싶을 때'],
               ['모드 4 · 신경 타겟', '잔잔한 자극으로 편안하게 쉬고 싶을 때']];
      [].forEach.call(ms, function (x, i) { x.setAttribute('data-kp', '3'); x.innerHTML = '<span><strong>' + M[i][0] + '</strong>' + M[i][1] + '</span>'; });
    }
    return true;
  }

  // 12/11: 옵션 카드 = 옵션명 | (가격 / 무료배송) 2단 정렬. 옵션명이 텍스트 노드라 span으로 감싼다(결제 로직은 li/label 기준이라 무영향)
  function fixOpt() {
    var lis = document.querySelectorAll('#optionG ul.ec-product-radio[option_product_no]>li');
    if (!lis.length) return false;
    [].forEach.call(lis, function (li) {
      var t = li.querySelector('.opt-title');
      if (!t || t.querySelector('.kpo-right')) return;
      // 448은 다른 스크립트가 이미 .kp-name으로 감싸둠 → 그걸 재사용, 없으면(488) 텍스트 노드를 감싼다
      var name = t.querySelector('.kp-name') || el('span');
      name.classList.add('kpo-name');
      [].slice.call(t.childNodes).forEach(function (n) { if (n.nodeType === 3 && n.nodeValue.trim()) { name.textContent += n.nodeValue.trim(); n.remove(); } });
      var right = el('div', 'kpo-right');
      var am = t.querySelector('.opt-amounts'), fr = t.querySelector('.icon-free');
      if (am) right.appendChild(am);
      if (fr) right.appendChild(fr);
      t.insertBefore(name, t.firstChild);
      t.appendChild(right);
    });
    return true;
  }

  // 12/11: 488(베이브 공구)만 — 구매버튼 아래 "[선착순 50명] 1세대 도수펜 1개 무료 증정" 스티커
  function addSticker() {
    if (!(/\/488(\/|$)/.test(location.pathname) || /[?&]product_no=488(&|$)/.test(location.search))) return true;
    var btns = document.querySelector('.xans-product-detail .productAction .ec-base-button.gColumn');
    if (!btns) return false;
    if (document.querySelector('.kpb-stk')) return true;
    var st = el('div', 'kpb-stk', '<div class="s"><span class="b">선착순 50명</span><span class="t">1세대 도수펜 1개 <em>무료 증정</em></span></div>');
    var after = btns.nextElementSibling && btns.nextElementSibling.classList.contains('kpb-kakao') ? btns.nextElementSibling : btns;
    after.parentNode.insertBefore(st, after.nextSibling);
    return true;
  }

  // ===== v2 (12/24) =====
  function parsed(sel) { return document.readyState !== 'loading' || !!document.querySelector(sel); }
  var BODY = "<div class=\"kp2b\">\n<section class=\"s s02\">\n  <p class=\"lead\">주물러도, 두드려도<br>다음 날이면 그대로였죠?</p>\n  <h2>키네펜은 대자마자<br>근육이 들썩여요</h2>\n  <div class=\"media sq\"><video class=\"kv\" muted loop playsinline preload=\"none\" poster=\"@@B@@neck_twitch.jpg\" data-src=\"@@B@@neck_twitch.mp4\"></video><span class=\"cap\">구독자 20만 회복 유튜버 ‘1분도수’ 시연</span></div>\n  <img class=\"hl\" src=\"@@B@@hl_big.gif?v=2\" alt=\"딱 1분\" width=\"109\" height=\"52\">\n  <h3>돌덩이 같던 어깨가<br>사르르 풀려요.</h3>\n  <ol class=\"steps\">\n    <li><b>1</b><p><strong>특허받은 기술</strong>로 전류를<br>뭉친 한 점에 집중시켜요</p></li>\n    <li><b>2</b><p><strong>깊은 속근육까지</strong> 수축, 이완을<br>반복하며 근육이 들썩여요</p></li>\n    <li><b>3</b><p><em>딱 1분</em>이면<br><strong>꽉 뭉친 속근육이 풀려요</strong></p></li>\n  </ol>\n  <div class=\"card why\">\n    <p class=\"ct\">들썩이면 왜 풀릴까요?</p>\n    <p class=\"w1\">주먹을 꽉 쥐었다 놓으면<br>손에 힘이 쭉 빠지죠?</p>\n    <p class=\"w1\">근육도 똑같아요.<br><strong>세게 수축했다 풀리면<br>더 깊이 이완돼요.</strong></p>\n    <video class=\"kv gif w\" muted loop playsinline preload=\"none\" poster=\"@@B@@why_anat.jpg?v=2\" data-src=\"@@B@@why_anat.mp4?v=2\" aria-label=\"속근육이 꽉 수축했다 쭉 이완되기를 반복하며 풀리는 단면 그림\"></video>\n    <p class=\"w2\">키네펜은 손이 안 닿는 속근육에서<br>이걸 1분 내내 반복해요.<br><em>그래서 주물러도 안 풀리던<br>속근육이 풀려요.</em></p>\n  </div>\n  <div class=\"card patent\">\n    <p class=\"ct\">특허 2건으로 등록된 기술이에요</p>\n    <div class=\"g2\">\n      <div><img src=\"@@B@@patent1.jpg\" alt=\"특허증 제10-2980983호\" loading=\"lazy\"><p class=\"pn\">특허<br>제10-2980983호</p><p class=\"pt\">근육을 전기적으로<br>자극하는 전자 장치</p></div>\n      <div><img src=\"@@B@@patent2.jpg\" alt=\"특허증 제10-3020217호\" loading=\"lazy\"><p class=\"pn\">특허<br>제10-3020217호</p><p class=\"pt\">근육을 자극하는<br>전자 장치</p></div>\n    </div>\n  </div>\n</section>\n\n<section class=\"s s03\">\n  <h2>그날 뭉친 건,<br>그날 <em>딱 1분</em> 만에 끝내세요</h2>\n  <div class=\"cut\"><video class=\"kv\" muted loop playsinline preload=\"none\" poster=\"@@B@@cut_trainer.jpg?v=2\" data-src=\"@@B@@cut_trainer.mp4?v=2\"></video><div><h4>PT 끝나고<br>어깨에 <em>딱 1분</em></h4><p>돌덩이 같던 승모근이<br>그 자리에서 풀려요</p></div></div>\n  <div class=\"cut\"><video class=\"kv\" muted loop playsinline preload=\"none\" poster=\"@@B@@cut_arm.jpg?v=2\" data-src=\"@@B@@cut_arm.mp4?v=2\"></video><div><h4>운동 끝나고<br>팔에 <em>딱 1분</em></h4><p>다음 날 팔이<br>가볍게 올라가요</p></div></div>\n  <div class=\"cut\"><video class=\"kv\" muted loop playsinline preload=\"none\" poster=\"@@B@@cut_desk.jpg?v=2\" data-src=\"@@B@@cut_desk.mp4?v=2\"></video><div><h4>퇴근 전<br>목 뒤에 <em>딱 1분</em></h4><p>하루 종일 굳은 목이<br>사르르 녹아요</p></div></div>\n  <div class=\"quote\"><p>\"1분만 대고 있으면,<br>진짜 확 풀리실 거예요.\"</p><span>구독자 20만 회복 유튜버 ‘1분도수’,<br>키네펜 사용법 영상 중</span></div>\n  <p class=\"close\">어제 뭉친 게 오늘도 그대로라면,<br>속근육이 아직 안 풀린 거예요.<br><em>키네펜은 그 속근육을 정확히 짚어요.</em></p>\n</section>\n\n<section class=\"s s04 dark\">\n  <p class=\"ey\">2026 코엑스 웰니스 박람회</p>\n  <h2>웰니스 박람회에서<br><em>대기 줄이 가장 길었어요</em></h2>\n  <p class=\"sub\">3일 내내 키네펜을 체험하려는<br>사람들로 부스 앞이 꽉 찼어요.</p>\n  <img class=\"ph\" src=\"@@B@@expo_queue.jpg\" alt=\"웰니스 박람회 키네펜 부스 앞 대기 줄\" width=\"1050\" height=\"668\" loading=\"lazy\">\n  <p class=\"big\">1시간 기다려서<br>딱 1분 써 보고,<br><em>바로 사 가셨어요.</em></p>\n  <img class=\"ph wide\" src=\"@@B@@expo_demo.jpg\" alt=\"부스에서 직접 대 보는 방문객\" loading=\"lazy\">\n  <p class=\"sub\">설명은 필요 없었어요.<br>대자마자 속근육이 풀리는 걸<br>몸으로 먼저 느꼈으니까요.</p>\n  <div class=\"ybox\"><p class=\"t1\">이제 1시간 줄 설 필요 없어요.</p><p class=\"t2\">박람회 현장가 @@P@@ 그대로,<br>집에서 매일 딱 1분.</p><button type=\"button\" class=\"cta dk\" data-act=\"buy\">현장가 그대로 구매하기</button></div>\n  <p class=\"note\">11/20~22 코엑스 C홀 키네펜 부스</p>\n</section>\n\n<section class=\"s s04r\">\n  <h2>써 본 사람들 후기</h2>\n  <div class=\"score\"><span class=\"n\">4.9</span><div><p class=\"st\">★★★★★</p><p class=\"c\">후기 <span class=\"kp2-cnt\">208</span>개</p></div></div>\n  <div class=\"kp2-rvw\"><div class=\"kp2-rvfb\">\n  <div class=\"g2 ph4\"><img src=\"@@B@@rv1.jpg\" alt=\"포토후기\" loading=\"lazy\"><img src=\"@@B@@rv2.jpg\" alt=\"포토후기\" loading=\"lazy\"><img src=\"@@B@@rv3.jpg\" alt=\"포토후기\" loading=\"lazy\"><img src=\"@@B@@rv4.jpg\" alt=\"포토후기\" loading=\"lazy\"></div>\n  <div class=\"rv\"><p>\"작지만 강해요.<br>근육 풀어질 때 좋아요.<br>마사지 받는 기분\"</p><span><i>★★★★★</i> 네이버페이 구매자 / 11월</span></div>\n  <div class=\"rv\"><p>\"생각보다 펜 자체가 가벼워서<br>첫인상부터 맘에 들었습니다.<br>사용법이 직관적이고 어렵지 않아요.\"</p><span><i>★★★★★</i> 포토후기 구매자 / 추석 선물</span></div>\n  </div></div>\n  <button type=\"button\" class=\"cta ln\" data-act=\"reviews\">후기 전체 보기</button>\n  <button type=\"button\" class=\"cta dk\" data-act=\"buy\">반값 @@P@@으로 구매하기</button>\n</section>\n\n<section class=\"s s05\">\n  <p class=\"lead\">목, 어깨, 팔, 종아리, 발바닥.<br>뭉친 데는 어디든 돼요.</p>\n  <h2>핵심은<br><em>덜덜 포인트</em>예요</h2>\n  <p class=\"body\">뭉친 곳에 대고 천천히 옮기다가<br>근육이 \"덜덜덜\" 들썩이는 자리.<br>거기서 <em>딱 1분</em>이면 끝나요.</p>\n  <div class=\"vcard\">\n    <a class=\"vmain\" href=\"https://www.youtube.com/watch?v=-X4K8rjORHs\" target=\"_blank\" rel=\"noopener\"><video class=\"kv\" muted loop playsinline preload=\"none\" poster=\"@@B@@vid_neck.jpg\" data-src=\"@@B@@vid_neck.mp4\"></video><span class=\"play\">▶ 전체 영상 보기</span></a>\n    <p class=\"vy\">구독자 20만 회복 유튜버 ‘1분도수’</p>\n    <p class=\"vt\">목어깨 덜덜 포인트, 이렇게 찾아요</p>\n    <div class=\"g3\">\n      <a href=\"https://www.youtube.com/watch?v=YUBtt9UpsAA\" target=\"_blank\" rel=\"noopener\"><video class=\"kv\" muted loop playsinline preload=\"none\" poster=\"@@B@@vid_shoulder.jpg\" data-src=\"@@B@@vid_shoulder.mp4\"></video><span>어깨</span></a>\n      <a href=\"https://www.youtube.com/watch?v=VR3lX6SkVDc\" target=\"_blank\" rel=\"noopener\"><video class=\"kv\" muted loop playsinline preload=\"none\" poster=\"@@B@@vid_elbow.jpg\" data-src=\"@@B@@vid_elbow.mp4\"></video><span>팔꿈치</span></a>\n      <a href=\"https://www.youtube.com/watch?v=DlwBCQCjT4U\" target=\"_blank\" rel=\"noopener\"><video class=\"kv\" muted loop playsinline preload=\"none\" poster=\"@@B@@vid_knee.jpg\" data-src=\"@@B@@vid_knee.mp4\"></video><span>무릎, 종아리</span></a>\n    </div>\n  </div>\n  <div class=\"manual\"><img src=\"@@B@@manual_teaser.jpg\" alt=\"설명서 반응 포인트 맛보기\" loading=\"lazy\"><div class=\"ov\"><p class=\"o1\">부위별 덜덜 포인트 <em>31곳</em></p><p class=\"o2\">구매하면 설명서로 받아요</p></div></div>\n  <div class=\"card tip\"><p><strong>종아리는 알통이 아니라<br>무릎 뒤 오금이 포인트예요.</strong><br>처음이라 헷갈리면<br>영상 그대로 한 번만 따라 해 보세요.</p></div>\n</section>\n\n<section class=\"s s06\">\n  <h2>이렇게 쓰면<br>1분이면 끝나요</h2>\n  <div class=\"g2 use\">\n    <div><video class=\"kv\" muted loop playsinline preload=\"none\" poster=\"@@B@@step1.jpg\" data-src=\"@@B@@step1.mp4\"></video><p class=\"u1\"><b>1</b>젤 바르기</p><p class=\"u2\">100원 크기로 짜서<br>뭉친 곳에 넓게</p></div>\n    <div><video class=\"kv\" muted loop playsinline preload=\"none\" poster=\"@@B@@step2.jpg\" data-src=\"@@B@@step2.mp4\"></video><p class=\"u1\"><b>2</b>전원 켜기</p><p class=\"u2\">전원 버튼<br>3초 꾹</p></div>\n    <div><video class=\"kv\" muted loop playsinline preload=\"none\" poster=\"@@B@@step3.jpg\" data-src=\"@@B@@step3.mp4\"></video><p class=\"u1\"><b>3</b>강도 맞추기</p><p class=\"u2\">1단계부터<br>부위마다 다르게</p></div>\n    <div><video class=\"kv\" muted loop playsinline preload=\"none\" poster=\"@@B@@step4.jpg\" data-src=\"@@B@@step4.mp4\"></video><p class=\"u1\"><b>4</b>대고 1분</p><p class=\"u2\">그 자리에<br>1분 그대로</p></div>\n  </div>\n  <div class=\"card lv\">\n    <p class=\"ct\">부위별 강도</p>\n    <div class=\"r neck\"><span>목</span><span>꼭 1단계부터 테스트</span></div>\n    <div class=\"r\"><span>어깨, 등, 허리</span><span>약하게 오면<br>한 단계씩 올리기</span></div>\n    <div class=\"r\"><span>팔, 다리</span><span>시원할 때까지<br>한 단계씩</span></div>\n  </div>\n  <p class=\"card gel\">전용 부스터젤은 무료증정으로 같이 보내 드려요.</p>\n</section>\n\n<section class=\"s s07\">\n  <h2>마사지건은 겉을 두드리고,<br><em>키네펜은 속근육을<br>쥐어짜요</em></h2>\n  <div class=\"vs\">\n    <div class=\"gun\"><p>마사지건</p><img src=\"@@B@@cmp_gun.jpg\" alt=\"마사지건\" loading=\"lazy\"><p class=\"d\">겉 근육을<br>두드려요</p></div>\n    <div class=\"pen\"><span class=\"bd\">특허 2건</span><p>키네펜</p><img src=\"@@B@@pen_clean.jpg\" alt=\"키네펜 전체 모습\" loading=\"lazy\"><p class=\"d\">속근육을 쥐어짜내어<br>깊숙하게 풀어요</p></div>\n  </div>\n  <video class=\"kv gif d\" muted loop playsinline preload=\"none\" poster=\"@@B@@depth_anat.jpg\" data-src=\"@@B@@depth_anat.mp4\" aria-label=\"마사지건은 겉에서 흩어지고, 키네펜은 펜촉 2개 사이로 전류가 속근육까지 들어가는 단면 그림\"></video>\n  <div class=\"tb\">\n    <div class=\"r h\"><span></span><span>마사지건</span><span>키네펜</span></div>\n    <div class=\"r\"><span>어디까지</span><span>겉 근육</span><span>속근육까지 쥐어짜듯</span></div>\n    <div class=\"r\"><span>어떻게</span><span>밖에서 두드림</span><span>속근육이 스스로<br>수축, 이완</span></div>\n    <div class=\"r\"><span>들고 다니기</span><span>무거운 본체</span><span>62g 펜 하나</span></div>\n  </div>\n  <div class=\"pc\"><div class=\"a\"><p>마사지샵<br>60분 1회</p><b>6~7만 원</b></div><div class=\"b\"><p>키네펜, 매일 딱 1분</p><b>반값 @@P@@</b></div></div>\n  <p class=\"pl\">마사지샵 3번 값도 안 되는 가격으로,<br><em>매일 딱 1분</em> 내 손으로 풀어요.</p>\n  <button type=\"button\" class=\"cta rd\" data-act=\"buy\">마사지건 대신 키네펜, 반값에 구매하기</button>\n</section>\n\n<section class=\"s s08\">\n  <h2>느낌이 다른<br>4가지 모드</h2>\n  <div class=\"md\"><p class=\"mh\"><span class=\"m e\">모드 1</span><span class=\"bg e\">EMS 근육 수축, 이완</span></p><p class=\"snd\">탕 탕 탕 탕</p><img src=\"@@B@@wave1.gif\" alt=\"모드 1 파형\" loading=\"lazy\"><p class=\"ds\">한 번씩 크게 쥐었다 놓아요</p></div>\n  <div class=\"md\"><p class=\"mh\"><span class=\"m e\">모드 2</span><span class=\"bg e\">EMS 근육 수축, 이완</span></p><p class=\"snd\">주르륵 주르륵</p><img src=\"@@B@@wave2.gif\" alt=\"모드 2 파형\" loading=\"lazy\"><p class=\"ds\">점점 세게 쥐었다 쭉 풀어요</p></div>\n  <div class=\"md\"><p class=\"mh\"><span class=\"m\">모드 3</span><span class=\"bg\">KINE-PULSE 독자 개발</span></p><p class=\"snd\">지잉 지잉</p><img src=\"@@B@@wave3.gif\" alt=\"모드 3 파형\" loading=\"lazy\"><p class=\"ds\">짧게 끊어서 찌릿하게,<br><strong>KINE-PULSE가 신경까지 자극해요</strong></p></div>\n  <div class=\"md\"><p class=\"mh\"><span class=\"m\">모드 4</span><span class=\"bg\">KINE-PULSE 독자 개발</span></p><p class=\"snd\">지이이이이잉<br>지이이이이잉</p><img src=\"@@B@@wave4.gif\" alt=\"모드 4 파형\" loading=\"lazy\"><p class=\"ds\">길게 울리다 잠깐 끊기며,<br><strong>KINE-PULSE가 신경까지 자극해요</strong></p></div>\n  <p class=\"nt\">모든 모드 강도 1~15단계<br>부위별 강도는 사용법 표 참고</p>\n</section>\n\n<section class=\"s s09\">\n  <h2>사기 전에<br>많이 물어봐요</h2>\n  <div class=\"qa\"><p class=\"q\"><span>Q.</span> 따끔하지 않아요?</p><p class=\"a1\">찌릿한 정도예요.</p><p class=\"a\">젤을 넉넉히 바르고<br>두 팁을 같이 붙이면 돼요.</p><p class=\"a\">따끔하면 대부분 젤이 부족하거나<br>팁 하나가 떠 있는 거예요.</p><p class=\"a k\">목은 꼭 1단계부터 테스트해 보세요.</p></div>\n  <div class=\"qa\"><p class=\"q\"><span>Q.</span> 대도 안 들썩이면 어떡해요?</p><p class=\"a1\">안 들썩여도 풀리고 있어요.</p><video class=\"kv gif f\" muted loop playsinline preload=\"none\" poster=\"@@B@@faq_anat.jpg?v=2\" data-src=\"@@B@@faq_anat.mp4?v=2\" aria-label=\"겉으로 들썩이는 정도는 달라도 전류는 똑같이 속근육까지 들어가는 단면 그림\"></video><p class=\"a\">근육과 신경은 다 이어져 있는데,<br>사람마다 근육 모양이 달라요.<br>그래서 같은 자리에 대도<br>들썩이는 정도가 달라요.</p><p class=\"a\">눈에 안 보일 만큼 작게 움직여도<br>전류는 계속 속근육에 들어가고 있어요.</p><p class=\"a k\">자리를 조금씩 옮기거나<br>강도를 한 단계씩 올려 보세요.</p></div>\n  <div class=\"qa\"><p class=\"q\"><span>Q.</span> 누가 쓰면 안 돼요?</p><p class=\"a1\">이런 분은 쓰지 마세요.</p><div class=\"li\"><i>✕</i><span>심장박동기처럼 몸속에 기기를 넣은 분</span></div><div class=\"li\"><i>✕</i><span>임산부, 영유아</span></div><div class=\"li\"><i>✕</i><span>심장이나 혈관 질환이 있는 분</span></div><p class=\"a k\" style=\"margin-top:6px\">이런 곳엔 대지 마세요.</p><div class=\"chips rd\"><span>왼쪽 가슴</span><span>목 앞쪽</span><span>눈 주변</span><span>상처 난 곳</span></div></div>\n  <div class=\"qa\"><p class=\"q\"><span>Q.</span> 젤 꼭 있어야 해요?</p><p class=\"a1\">네, 꼭 발라 주세요.</p><p class=\"a\">마른 피부는 전기가 잘 안 통해서<br>따갑기만 해요.</p><p class=\"a\">전용 부스터젤을<br>무료증정으로 같이 보내 드려요.</p><p class=\"a\">오일, 바세린은 전기를 막아서 안 돼요.</p></div>\n  <div class=\"qa\"><p class=\"q\"><span>Q.</span> 언제 받아요?</p><p class=\"a1\">오늘 16시까지 주문하면<br>오늘 출발해요.</p><p class=\"a\">보통 다음 날 받아요.<br>배송비는 무료예요.</p></div>\n</section>\n\n<section class=\"s s10\">\n  <div class=\"spec\">\n    <img src=\"@@B0@@spec_pen_v2.jpg\" alt=\"키네펜 제품 사진\" loading=\"lazy\">\n    <h2>제품 사양</h2>\n    <div class=\"r\"><span>크기</span><b>3 x 3 x 18 cm</b></div>\n    <div class=\"r\"><span>무게</span><b>62 g</b></div>\n    <div class=\"r\"><span>모드 / 강도</span><b>4가지 / 15단계</b></div>\n    <div class=\"r\"><span>팁</span><b>SUS316L 스테인리스, 2갈래</b></div>\n    <div class=\"r\"><span>충전</span><b>USB-C, 30분 급속</b></div>\n    <div class=\"r\"><span>사용 시간</span><b>완충 시 약 6~10시간</b></div>\n    <div class=\"r\"><span>구성품</span><b>본체, 충전 케이블,<br><em>파우치</em>, 설명서<br>+ <em>부스터젤 (무료증정)</em></b></div>\n  </div>\n  <div class=\"offer\">\n    <div class=\"half\">\n      <p class=\"h1\">이 광고에서만</p>\n      <p class=\"h2\">반값<span>@@R@@</span></p>\n      <p class=\"h3\"><s>@@O@@</s><b>@@P@@</b></p>\n      <p class=\"h5\">+ 부스터젤 <b>무료증정</b></p>\n      <p class=\"h4\">닫히기 전에 아래 버튼 눌러 보세요.</p>\n    </div>\n    <div class=\"safe\"><p><i>✓</i> 무료배송</p><p><i>✓</i> 오늘 16시 전 주문하면 오늘 출발</p><p><i>✓</i> 정품등록 시 1년 무상 A/S</p></div>\n    <button type=\"button\" class=\"cta dk\" data-act=\"buy\">구매하기</button>\n    <button type=\"button\" class=\"cta np\" data-act=\"npay\"><span>N</span>네이버페이로 구매</button>\n  </div>\n</section>\n</div>";
  function txt(sel) { var e = document.querySelector(sel); return e ? e.textContent.replace(/\s*\(무료배송\)/, '').replace(/\s+/g, ' ').trim() : ''; }
  // 주의(12/24): Head에서 일찍 실행되면 가격 칸이 아직 카페24 자리표시({#product_price})라 그대로 읽으면 안 됨 → 숫자일 때만 쓰고, 아니면 기본값으로 그렸다가 fillPrices가 진짜 값으로 바꿈
  function ok(v) { return !!v && /\d/.test(v) && v.indexOf('{') < 0; }
  function prices() {
    var P = txt('.xans-product-detail .prod_price .product_price_css'), O = txt('.xans-product-detail .prod_price .product_custom_css'), R = txt('.xans-product-detail .prod_price .discount_rate');
    return { P: ok(P) ? P : '159,000원', O: ok(O) ? O : '316,000원', R: ok(R) ? R : '50%', real: ok(P) && ok(O) && ok(R) };
  }
  function pspan(k, v) { return '<span class="kp2-' + k + '">' + esc(v) + '</span>'; }
  function fillPrices() {
    var x = prices();
    if (!x.real) return false;
    [['p', x.P], ['o', x.O], ['r', x.R]].forEach(function (kv) {
      [].forEach.call(document.querySelectorAll('.kp2-' + kv[0]), function (e) { if (e.textContent !== kv[1]) e.textContent = kv[1]; });
    });
    return true;
  }
  // 구매: 카페24 구매 함수를 직접 호출(모바일에서 스킨 고정바가 켜진 상태면 버튼 클릭이 '옵션 펼치기'로 바뀌어 결제로 안 넘어감 — 12/24 테스트로 확인)
  function doBuy() {
    var btn = document.querySelector('.xans-product-detail .productAction a.action-buy, .xans-product-detail .productAction button.action-buy') || document.querySelector('.action-buy');
    if (!btn) return;
    var m = /product_submit\(\s*(\d+)\s*,\s*'([^']+)'/.exec(btn.getAttribute('data-action') || '');
    if (typeof window.product_submit === 'function') {
      try { window.product_submit(m ? +m[1] : 1, m ? m[2] : '/exec/front/order/basket/', btn); return; } catch (e) {}
    }
    btn.click();
  }
  // 가격 = 정가 취소선 / 할인율 + 판매가 + "이 광고 전용" (원래 숨겨 둔 반값 표시를 다시 보여줌) + 밑에 "이 광고에서만 전용 부스터젤 무료증정" 띠(12/27 태훈)
  function buildPrice2() {
    var pp = document.querySelector('.xans-product-detail .productArea .prod_price');
    if (!pp) return false;
    if (pp.nextElementSibling && pp.nextElementSibling.classList.contains('kpb2p')) return true;
    var x = prices();
    pp.classList.add('kpdp-hide');
    var b = el('div', 'kpb2p', '<s>' + pspan('o', x.O) + '</s><div class="r"><b class="rt">' + pspan('r', x.R) + '</b><b class="pr">' + pspan('p', x.P) + '</b><span class="pill">이 광고 전용</span></div><p class="gift"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 7h-2.2A3 3 0 0 0 12 3.8 3 3 0 0 0 6.2 7H4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h1v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8h1a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1Zm-5-1.5a1.2 1.2 0 1 1 0 2.5h-2V7a1.5 1.5 0 0 1 2-1.5ZM9 5.5A1.5 1.5 0 0 1 11 7v1H9a1.2 1.2 0 1 1 0-2.5ZM5 9h6v1H5Zm2 3h4v7H7Zm6 7v-7h4v7Zm6-9h-6V9h6Z"/></svg><span>이 광고에서만</span> <b>전용 부스터젤 무료증정</b></p>');
    pp.parentNode.insertBefore(b, pp.nextSibling);
    return true;
  }
  // 원래 옵션 카드(SEO 코드 스크립트의 이미지 카드) 그대로 + 단품 정가 316,000원/50%로 위 반값 표시와 맞춤 + 단품 미리 선택
  function fixOpt2() {
    var lis = document.querySelectorAll('#optionG ul.ec-product-radio[option_product_no]>li');
    if (!lis.length) return false;
    var ok = false;
    [].forEach.call(lis, function (li) {
      if (/단품/.test(li.getAttribute('option_value') || '')) {
        var o = li.querySelector('.kp-orig'), r = li.querySelector('.kp-rate');
        if (o) { ok = true; if (/300,000/.test(o.textContent)) o.textContent = '316,000원'; }
        if (r && /47%/.test(r.textContent)) r.textContent = '50%';
      }
    });
    return ok;
  }
  // 단품 미리 선택: 카페24 옵션 기능이 준비된 뒤(DOMContentLoaded 이후)에 누르고, 선택됐는지 확인될 때까지 다시 시도.
  // 고객이 먼저 고른 게 있으면(세트 포함) 절대 건드리지 않음
  function preselect() {
    if (window.__kp2PreDone) return true;
    var lis = document.querySelectorAll('#optionG ul.ec-product-radio[option_product_no]>li');
    if (!lis.length || document.readyState === 'loading') return false;
    if (document.querySelector('#optionG ul.ec-product-radio[option_product_no]>li.ec-product-selected')) { window.__kp2PreDone = true; return true; }
    var li0 = [].filter.call(lis, function (li) { return /단품/.test(li.getAttribute('option_value') || ''); })[0] || lis[0];
    var t = li0.querySelector('label') || li0.querySelector('input') || li0;
    try { t.click(); } catch (e) {}
    return false;
  }
  (function preLoop(n) {
    if (preselect() || n > 60) return;
    setTimeout(function () { preLoop(n + 1); }, document.readyState === 'loading' ? 200 : 400);
  })(0);
  function lazyVideos(root) {
    var vs = root.querySelectorAll('video.kv[data-src]');
    var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) {
          if (!v.getAttribute('src')) v.setAttribute('src', v.getAttribute('data-src'));
          v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else { try { v.pause(); } catch (e) {} }
      });
    }, { rootMargin: '300px 0px' }) : null;
    [].forEach.call(vs, function (v) {
      v.muted = true; v.setAttribute('muted', ''); v.setAttribute('autoplay', '');
      if (io) io.observe(v); else { v.setAttribute('src', v.getAttribute('data-src')); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    });
  }
  function bindBody(root) {
    root.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-act]') : null;
      if (!b) return;
      var a = b.getAttribute('data-act');
      if (a === 'buy') {
        doBuy();
      } else if (a === 'npay') {
        var nb = document.querySelector('#NaverChk_Button a.npay_btn_pay') || document.querySelector('#NaverChk_Button a[id^="NPAY_BUY_LINK"]');
        if (nb) nb.click();
        else { var n = document.querySelector('#optionG .naver-kakao-pay'); if (n) n.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      } else if (a === 'reviews') {
        var r = document.querySelector('#kmReviewBelow review-board-widget') || document.getElementById('kmReviewBelow') || document.getElementById('prdReview');
        if (r) r.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    fetch(RV_API + '/meta?device=w&page=1&page_size=3&product_no=448&widget_code=' + RV_CODE)
      .then(function (r) { return r.json(); })
      .then(function (d) { var n = d && (d.total_review_count || d.total_count); if (n) [].forEach.call(root.querySelectorAll('.kp2-cnt'), function (c) { c.textContent = n.toLocaleString('ko-KR'); }); })
      .catch(function () {});
  }
  // 본문 = 12/24 확정 개선안(구간 02~10). 카페24 상품 설명(.cont)은 숨기고 그 앞에 넣는다(스위치 끄면 원래 본문 그대로)
  function buildBody() {
    var det = document.getElementById('prdDetail');
    if (!det) return false;
    if (det.querySelector('.kp2b')) return true;
    var cont = det.querySelector('.cont');
    if (!cont) return false;
    var x = prices();
    var html = BODY.replace(/@@P@@/g, pspan('p', x.P)).replace(/@@O@@/g, pspan('o', x.O)).replace(/@@R@@/g, pspan('r', x.R)).replace(/@@B0@@/g, BASE).replace(/@@B@@/g, BASE + 'v2/');
    var w = document.createElement('div'); w.innerHTML = html;
    var body = w.firstElementChild;
    cont.classList.add('kp2-old');
    cont.parentNode.insertBefore(body, cont);
    lazyVideos(body); bindBody(body);
    return true;
  }

  // 후기: 알파리뷰 실제 포토 위젯을 본문 '써 본 사람들 후기' 자리로 옮김(12/24 태훈). 위젯이 그려지기 전까지는 정적 사진/후기 2개가 자리를 지킴
  function moveReviews() {
    var slot = document.querySelector('.kp2b .kp2-rvw');
    if (!slot) return false;
    var w = slot.querySelector('review-photo-widget');
    if (!w) {
      w = document.querySelector('#kmReviewBelow review-photo-widget');
      if (!w) return document.readyState === 'complete' && ++moveReviews.n > 80;
      slot.appendChild(w);
      // 위젯은 화면에 들어올 때 그려질 수 있음 → 높이가 생기는 순간 정적 대체물을 숨김(그 전엔 대체물이 자리를 지킴)
      var fb = slot.querySelector('.kp2-rvfb');
      var done = function () { if (w.getBoundingClientRect().height > 80 && fb) { fb.style.display = 'none'; return true; } return false; };
      if (!done() && 'ResizeObserver' in window) { var ro = new ResizeObserver(function () { if (done()) ro.disconnect(); }); ro.observe(w); }
    }
    return true;
  }
  moveReviews.n = 0;
  // 하단 고정 구매바: 위쪽 가격이 화면 밖으로 나가면 "이 광고에서만 반값 + 부스터젤 무료증정 + 159,000원 + 구매하기"가 계속 떠 있음(12/24, 12/27 태훈). 모바일 스킨 고정바는 이게 뜰 때만 숨김
  function buildBar() {
    if (document.querySelector('.kp2-bar')) return true;
    if (!document.body || !document.querySelector('.kpb2p')) return false;
    var x = prices();
    var bar = el('div', 'kp2-bar', '<div class="l"><p><span>이 광고에서만 반값</span> <span>+ 부스터젤 무료증정</span></p><div><s>' + pspan('o', x.O) + '</s><em>' + pspan('r', x.R) + '</em><b>' + pspan('p', x.P) + '</b></div></div><button type="button">구매하기</button>');
    bar.querySelector('button').addEventListener('click', doBuy);
    document.body.appendChild(bar);
    var top = document.querySelector('.kpb2p'), busy = false;
    function upd() {
      busy = false;
      var r = top.getBoundingClientRect();
      document.documentElement.classList.toggle('kp2-bar-on', r.bottom < 0);
    }
    window.addEventListener('scroll', function () { if (!busy) { busy = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
    return true;
  }

  function run() {
    if (!document.getElementById('kpdp448-css')) {
      var s = el('style'); s.id = 'kpdp448-css'; s.textContent = css; (document.head || document.documentElement).appendChild(s);
    }
    document.documentElement.classList.add('kpdp-on');
    // 구간별로 '그 뒤 요소'가 읽혔을 때만 손댄다(Head에서 일찍 실행될 때 반쯤 읽힌 구간을 건드리지 않게)
    // HTML 순서(12/24 측정): 갤러리 → #detailTab/#prdDetail(본문) → headingArea → prod_price → #optionG → #totalProducts → 구매버튼 → #prdInfo → #prdReview
    var a = parsed('#detailTab') && buildGallery();
    var p = buildBody();  // .cont가 생기기만 하면 됨(통째로 숨기고 앞에 새 본문을 넣음)
    var b = parsed('.xans-product-detail .productArea .prod_price') && buildBuy();
    var c = parsed('#optionG') && buildPrice2();
    var o = parsed('#totalProducts') && fixOpt2();
    var d = parsed('#prdInfo') && moveKakao();
    var g = parsed('#prdReview') && layoutPC();
    var r = p && moveReviews();
    var t = c && buildBar();
    var f = fillPrices();
    if (a && b && c && p) document.documentElement.classList.remove('kpdp-pre');
    return a && b && c && d && g && o && p && r && t && f;
  }

  var tries = 0;
  (function loop() { if (!run() && ++tries < 120) setTimeout(loop, 150); else document.documentElement.classList.remove('kpdp-pre'); })();
  document.addEventListener('DOMContentLoaded', function () { try { run(); } catch (e) {} });
  window.addEventListener('load', function () { [0, 1500, 4000, 8000].forEach(function (ms) { setTimeout(function () { try { fillPrices(); } catch (e) {} }, ms); }); });
})();
