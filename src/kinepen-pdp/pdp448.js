/* 키네펜(448) 상단 갤러리·구매영역 v29 (v36: 12/6 모드문구·비교 띠배너·사용법 숫자 중앙) 디자인 (2026-12-05, 세흠 요청)
 * kinemedical-fix.js 가 448 페이지에서만 불러온다. 장바구니·구매·옵션 등 결제 기능은 건드리지 않고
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
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]{display:flex !important;flex-direction:column;gap:12px;padding:0 !important;border:0 !important;background:transparent !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li{flex-direction:row !important;align-items:center;justify-content:space-between;padding:18px 20px !important;border:1px solid #E8E4DA !important;border-radius:10px !important;background:transparent !important;box-shadow:none !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li:hover{background:#fff !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li.ec-product-selected{border-color:#263D40 !important;box-shadow:inset 0 0 0 1px #263D40 !important;background:transparent !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li::before,html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li::after,html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li .kp-badge{display:none !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li .opt-title{display:flex !important;align-items:center;justify-content:space-between;width:100% !important;font-size:15px !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li .kp-name{font-size:15px !important;font-weight:500 !important;color:#292E2E !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li .opt-amounts{margin:0 !important;padding:0 !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li .kp-orig,html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li .kp-rate,html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li .unit-price{display:none !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li .opt-total-price{font-size:15px !important;font-weight:700 !important;color:#292E2E !important}',
    /* 12/11 세흠: 옵션 카드 정렬 — 옵션명(왼쪽, 줄바꿈 허용) | 가격+무료배송(오른쪽 세로 정렬). 모바일 줄 어긋남·무료배송 뱃지 떠있던 문제 */
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li{padding:16px 18px !important}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li .opt-title{padding:0 !important;gap:14px;align-items:center !important;line-height:1.45}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li .kpo-name{flex:1 1 auto;min-width:0;word-break:keep-all;font-size:15px;font-weight:500;color:#292E2E;text-align:left}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li .kpo-right{flex:0 0 auto;display:flex;flex-direction:column;align-items:flex-end;gap:6px}',
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li .kpo-right .opt-total-price{white-space:nowrap}',
    /* 무료배송 뱃지는 카드에서 뺌 — 바로 위 태그 #무료배송과 중복 (12/11 세흠, 448과 동일) */
    'html.kpdp-on #optionG ul.ec-product-radio[option_product_no]>li .icon-free{display:none !important}',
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
    'html.kpdp-on .infoArea .pt-review-container{display:none !important}',
    'html.kpdp-on .xans-product-detail .kpb-price{display:none !important}',
    'html.kpdp-on .xans-product-detail .kpb-kakao{display:none !important}',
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
    'html.kpdp-on #kmReviewBelow review-photo-widget,html.kpdp-on #kmReviewBelow review-board-widget{display:none !important}',
    'html.kpdp-on .infoArea .detail-review-box,html.kpdp-on .headingArea .kpb-badge,html.kpdp-on .headingArea .b_wish,html.kpdp-on .headingArea .b_share,html.kpdp-on .headingArea .social_lnk{display:none !important}',
    'html.kpdp-on .infoArea .headingArea{padding-top:0 !important;margin-top:0 !important;min-height:0 !important}',
    'html.kpdp-on .headingArea h1.kpb-h1{margin-top:0 !important}',
    'html.kpdp-on #optionG .xans-product-addproduct,html.kpdp-on #optionG .wp-dm,html.kpdp-on #optionG .naver-kakao-pay{display:none !important}',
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

  function run() {
    if (!document.getElementById('kpdp448-css')) {
      var s = el('style'); s.id = 'kpdp448-css'; s.textContent = css; document.head.appendChild(s);
    }
    document.documentElement.classList.add('kpdp-on');
    var a = buildGallery(), b = buildBuy(), c = buildPrice(), d = moveKakao(), e = buildReview(), f = fixVideo(), g = layoutPC(), h = addScrollBars(), i = buildWaves(), j = fixCopy(), k = fixOpt(), l = addSticker();
    return a && b && c && d && e && f && g && h && i && j && k && l;
  }

  var tries = 0;
  (function loop() { if (!run() && ++tries < 40) setTimeout(loop, 150); })();
})();
