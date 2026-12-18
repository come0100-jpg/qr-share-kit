/* ==========================================================================
   QR & Share Kit — app.js
   Everything runs in the browser with the bundled qrcode-generator library
   (vendor/qrcode-generator.js, MIT). QR generation makes no network requests;
   page views are counted with Google Analytics (gtag.js in index.html).

   Tools:
   - URL / Text QR → static QR of any text
   - Wi-Fi QR → WIFI:T:...;S:...;P:...;H:...;; + printable mini card
   - vCard / Contact QR → vCard 3.0
   - UTM & Share Link Builder → URL with utm_* params + its QR code
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };

  /* -------------------------------------------------------------- i18n   */

  var I18N = {
    en: {
      brand: 'QR & Share Kit',
      brandTag: 'by Everyday Smart Living',
      heroEyebrow: 'Free · No sign-up · Nothing uploaded · Never expires',
      heroTitle: 'QR codes that <em>never expire.</em>',
      heroLede: 'Make QR codes for links, Wi-Fi, contact cards and UTM campaign links — 100% in your browser. What you type is never uploaded, and every code keeps working offline, forever.',
      chip1: '100% in your browser',
      chip2: 'No expiration · no redirect',
      chip3: 'Works offline',
      chip4: 'PNG & SVG download',
      tabUrl: 'URL / Text QR',
      tabWifi: 'Wi-Fi QR',
      tabVcard: 'vCard Contact QR',
      tabUtm: 'UTM & Share Link Builder',
      urlHeading: 'URL or text QR',
      urlSub: 'Type any link or text — the QR code updates as you type.',
      urlLabel: 'Website link or text',
      urlHint: 'Paste a full link (https://…) or any plain text, phone number or short message. The content is stored inside the QR pattern itself — there is no shortener and nothing to expire.',
      wifiHeading: 'Wi-Fi QR',
      wifiSub: 'Guests scan once and join your network — no typing a password on a tiny keyboard.',
      fSsid: 'Network name (SSID)',
      fEncryption: 'Security',
      encWpa: 'WPA / WPA2 / WPA3',
      encWep: 'WEP',
      encNone: 'None (open network)',
      fPassword: 'Password',
      fHidden: 'Hidden network (SSID is not broadcast)',
      wifiHint: 'The password is encoded only into the QR code in your browser. Special characters ( ; , : " \\ ) are escaped automatically. Scans with the iPhone or Android camera open a “Join network” prompt.',
      vcardHeading: 'vCard / Contact QR',
      vcardSub: "Add your details to someone's phone with one scan — no app, no typing.",
      fName: 'Full name',
      fPhone: 'Phone',
      fEmail: 'Email',
      fCompany: 'Company',
      fTitle: 'Job title',
      fWebsite: 'Website',
      vcardHint: 'Generates a vCard 3.0 contact. The name is required; every other field is optional and empty fields are left out.',
      utmHeading: 'UTM & Share Link Builder',
      utmSub: 'Tag a link with campaign parameters and get the finished link plus its QR code in one step.',
      fBaseUrl: 'Destination URL',
      fSource: 'utm_source',
      fMedium: 'utm_medium',
      fCampaign: 'utm_campaign',
      fContent: 'utm_content',
      utmOutLabel: 'Finished link',
      utmCopy: 'Copy link',
      utmCopied: 'Copied!',
      utmHint: 'utm_source = where the traffic comes from · utm_medium = how (social, email, qr) · utm_campaign = the campaign name · utm_content = the specific link or creative. Existing query parameters are kept.',
      errInvalidUrl: 'Enter a valid URL (for example https://example.com/page).',
      previewTitle: 'Live preview',
      previewEmpty: 'Enter a value to generate a QR code.',
      btnPng: 'Download PNG',
      btnSvg: 'Download SVG',
      btnCardPng: 'Print card PNG',
      btnCardSvg: 'Print card SVG',
      designTitle: 'Design',
      fgLabel: 'Foreground',
      bgLabel: 'Background',
      marginLabel: 'Quiet zone',
      ecLabel: 'Error correction',
      ecL: 'L — 7%',
      ecM: 'M — 15%',
      ecQ: 'Q — 25%',
      ecH: 'H — 30%',
      expireNote: 'Static QR — never expires · no redirect · no account · works offline.',
      msgPng: 'PNG saved — high resolution',
      msgSvg: 'SVG saved — scalable vector',
      msgCardPng: 'Printable card PNG saved',
      msgCardSvg: 'Printable card SVG saved',
      msgCopied: 'Copied to clipboard!',
      errTooLong: 'This text is too long for a QR code. Shorten it and try again.',
      errSameColor: 'Foreground and background colors are identical — the code would be invisible.',
      captionWifi: 'Wi-Fi: {ssid}',
      captionVcard: 'Contact: {name}',
      cardEyebrow: 'WI-FI ACCESS',
      cardInstruction: 'Open your phone camera and point it at the code — join the network in one tap.',
      cardBrand: 'QR & Share Kit · free, no expiration',
      featTitle: 'Built to keep working after the trial ends',
      featSub: 'Most free QR generators make “dynamic” codes on a redirect service that can expire, hit a scan limit or change price. These codes are different.',
      feat1Title: 'Never expires',
      feat1Text: 'Each code is a static QR: the data is printed directly into the pattern. There is no redirect service to shut down, no scan cap, no trial timer and no account attached.',
      feat2Title: 'Private & offline',
      feat2Text: 'The QR library is bundled in this page and codes are generated on your device — your Wi-Fi password and contact details never leave the page. Page visits are counted with Google Analytics; what you type is not sent.',
      feat3Title: 'Print-ready files',
      feat3Text: 'Download a crisp PNG at up to 1024 px or an infinitely scalable SVG. Wi-Fi codes also come as a printable mini card for the guest room, café table or office wall.',
      faqTitle: 'Quick answers',
      faq1Q: 'Do these QR codes expire or stop working?',
      faq1A: 'No. Every code here is a static QR: all data is stored inside the code itself. There is no redirect link, no account and no time limit, so a printed code works for as long as the paper lasts.',
      faq2Q: 'Is my Wi-Fi password or contact info sent anywhere?',
      faq2A: 'No. The QR code is drawn on your device with the library bundled in this page. Nothing you type is uploaded, logged or shared — you can even disconnect from the internet and keep generating codes. Only standard page-view counts are collected with Google Analytics.',
      faq3Q: 'Which error correction level should I choose?',
      faq3A: 'M (15%) is the default balance. Choose H (30%) for stickers, menus or labels that may get scuffed or sit under glare — it keeps the code readable with up to 30% of the pattern damaged, at the cost of a slightly denser code.',
      gearTitle: 'Recommended QR & Label Gear',
      gearSub: 'Practical bits for printing, standing and sharing your codes — label printers, acrylic stands, tap cards and desk holders, shipped worldwide from AliExpress.',
      gear1Cat: 'Label printer',
      gear1Desc: 'A pocket Bluetooth label maker for printing Wi-Fi cards, QR stickers and shelf labels straight from your phone.',
      gear2Cat: 'Display stand',
      gear2Desc: 'A tabletop acrylic QR display on its own base — a scan-to-pay, menu or review sign for counters, cafés and reception desks.',
      gear3Cat: 'Smart card',
      gear3Desc: 'A tap-and-scan card that shares your contact details — pair it with the vCard QR above for people without NFC.',
      gear4Cat: 'Desk holder',
      gear4Desc: 'A foldable aluminium stand that holds a phone or tablet at a comfortable angle while you test scans or demo QR codes at the desk.',
      gear5Cat: 'Label paper',
      gear5Desc: 'Waterproof self-adhesive label rolls for pocket thermal printers — print Wi-Fi cards and QR stickers straight from your phone.',
      gearCta: 'View on AliExpress ↗',
      disclosure: 'Disclosure: As an AliExpress Affiliate, we earn from qualifying purchases at no extra cost to you.',
      footerText1: 'QR tools from the',
      footerShop: 'Digital downloads & templates',
      footerShopNote: 'Printable planners, 4K wallpapers and video loops made by the same studio.',
      browseStore: 'Browse the whole store',
      footerAlso: 'Also from Everyday Smart Living',
      footerNote: 'QR codes are generated entirely in your browser — nothing you type is uploaded or saved. The shop links above open Gumroad and the gear links open AliExpress; nothing about your QR content is shared with them.',
      footerTagline: 'Scan. Share. Never expires.',
      themeDark: 'Dark',
      themeLight: 'Light'
    },
    ko: {
      brand: 'QR & Share Kit',
      brandTag: 'Everyday Smart Living 제공',
      heroEyebrow: '무료 · 가입 없음 · 업로드 없음 · 만료 없음',
      heroTitle: '<em>만료되지 않는</em> QR 코드',
      heroLede: '링크, 와이파이, 연락처 카드, UTM 캠페인 링크를 위한 QR 코드를 브라우저에서 100% 만들 수 있습니다. 입력한 내용은 업로드되지 않으며, 어떤 코드든 오프라인에서도 영원히 작동합니다.',
      chip1: '브라우저에서 100% 처리',
      chip2: '만료 없음 · 리다이렉트 없음',
      chip3: '오프라인에서도 작동',
      chip4: 'PNG·SVG 다운로드',
      tabUrl: 'URL / 텍스트 QR',
      tabWifi: '와이파이 QR',
      tabVcard: 'vCard 연락처 QR',
      tabUtm: 'UTM & 공유 링크 빌더',
      urlHeading: 'URL 또는 텍스트 QR',
      urlSub: '링크나 텍스트를 입력하면 QR 코드가 바로 바뀝니다.',
      urlLabel: '웹사이트 링크 또는 텍스트',
      urlHint: '전체 링크(https://…)나 일반 텍스트, 전화번호, 짧은 메시지를 넣으세요. 내용은 QR 패턴 자체에 담기므로 단축 URL 서버가 없고 만료될 일도 없습니다.',
      wifiHeading: '와이파이 QR',
      wifiSub: '손님이 한 번 스캔하면 바로 연결됩니다. 작은 자판으로 비밀번호를 입력할 필요가 없습니다.',
      fSsid: '네트워크 이름(SSID)',
      fEncryption: '보안',
      encWpa: 'WPA / WPA2 / WPA3',
      encWep: 'WEP',
      encNone: '없음 (개방형 네트워크)',
      fPassword: '비밀번호',
      fHidden: '숨김 네트워크(SSID 미방송)',
      wifiHint: '비밀번호는 브라우저 안에서 QR 코드에만 담깁니다. 특수문자( ; , : " \\ )는 자동으로 이스케이프됩니다. 아이폰·안드로이드 카메라로 스캔하면 “네트워크 참여” 창이 뜹니다.',
      vcardHeading: 'vCard / 연락처 QR',
      vcardSub: '한 번 스캔으로 내 연락처를 상대 휴대폰에 넣어 줍니다. 앱도, 입력도 필요 없습니다.',
      fName: '이름',
      fPhone: '전화번호',
      fEmail: '이메일',
      fCompany: '회사',
      fTitle: '직함',
      fWebsite: '웹사이트',
      vcardHint: 'vCard 3.0 연락처를 만듭니다. 이름은 필수이고 나머지는 선택이며 비어 있는 항목은 생략됩니다.',
      utmHeading: 'UTM & 공유 링크 빌더',
      utmSub: '링크에 캠페인 파라미터를 붙여 완성된 링크와 그 링크의 QR 코드를 한 번에 만드세요.',
      fBaseUrl: '도착 URL',
      fSource: 'utm_source',
      fMedium: 'utm_medium',
      fCampaign: 'utm_campaign',
      fContent: 'utm_content',
      utmOutLabel: '완성된 링크',
      utmCopy: '링크 복사',
      utmCopied: '복사됨!',
      utmHint: 'utm_source = 유입 경로(예: instagram) · utm_medium = 방법(social, email, qr) · utm_campaign = 캠페인 이름 · utm_content = 개별 링크·소재. 기존 쿼리 파라미터는 그대로 유지됩니다.',
      errInvalidUrl: '올바른 URL을 입력하세요 (예: https://example.com/page).',
      previewTitle: '실시간 미리보기',
      previewEmpty: '값을 입력하면 QR 코드가 만들어집니다.',
      btnPng: 'PNG 다운로드',
      btnSvg: 'SVG 다운로드',
      btnCardPng: '인쇄용 카드 PNG',
      btnCardSvg: '인쇄용 카드 SVG',
      designTitle: '디자인',
      fgLabel: '전경색',
      bgLabel: '배경색',
      marginLabel: '여백(모듈)',
      ecLabel: '오류 복원',
      ecL: 'L — 7%',
      ecM: 'M — 15%',
      ecQ: 'Q — 25%',
      ecH: 'H — 30%',
      expireNote: '정적 QR — 만료 없음 · 리다이렉트 없음 · 계정 없음 · 오프라인 작동',
      msgPng: 'PNG 저장 완료 — 고해상도',
      msgSvg: 'SVG 저장 완료 — 확장 가능한 벡터',
      msgCardPng: '인쇄용 카드 PNG 저장 완료',
      msgCardSvg: '인쇄용 카드 SVG 저장 완료',
      msgCopied: '클립보드에 복사했습니다!',
      errTooLong: '내용이 너무 길어 QR 코드로 만들 수 없습니다. 줄여서 다시 시도하세요.',
      errSameColor: '전경색과 배경색이 같아 QR 코드가 보이지 않습니다.',
      captionWifi: '와이파이: {ssid}',
      captionVcard: '연락처: {name}',
      cardEyebrow: '와이파이 접속',
      cardInstruction: '휴대폰 카메라로 QR 코드를 비추면 한 번에 와이파이에 연결됩니다.',
      cardBrand: 'QR & Share Kit · 무료, 만료 없음',
      featTitle: '체험 기간이 끝나도 계속 작동하도록',
      featSub: '대부분의 무료 QR 생성기는 리다이렉트 서버를 쓰는 ‘동적’ 코드라서 만료되거나 스캔 한도, 유료 전환의 대상이 됩니다. 이 사이트의 코드는 다릅니다.',
      feat1Title: '만료되지 않음',
      feat1Text: '모든 코드는 정적 QR입니다. 데이터가 패턴 안에 직접 들어가므로 종료될 리다이렉트 서버도, 스캔 한도도, 체험 타이머도, 연결된 계정도 없습니다.',
      feat2Title: '개인정보 보호 & 오프라인',
      feat2Text: 'QR 라이브러리가 페이지에 내장되어 기기에서 코드를 만듭니다. 와이파이 비밀번호와 연락처는 페이지를 떠나지 않습니다. 페이지 방문 수만 Google Analytics로 집계하며, 입력한 내용은 전송되지 않습니다.',
      feat3Title: '인쇄용 파일',
      feat3Text: '최대 1024px의 선명한 PNG나 무한히 확대해도 깨지지 않는 SVG를 받으세요. 와이파이 코드는 손님방, 카페 테이블, 사무실 벽에 붙일 인쇄용 미니 카드로도 제공됩니다.',
      faqTitle: '빠른 답변',
      faq1Q: '이 QR 코드는 만료되거나 작동을 멈추나요?',
      faq1A: '아니요. 여기서 만드는 모든 코드는 데이터가 코드 자체에 담기는 정적 QR입니다. 리다이렉트 링크도, 계정도, 기한도 없으므로 인쇄한 종이가 멀쩡한 한 계속 작동합니다.',
      faq2Q: '와이파이 비밀번호나 연락처가 어디로 전송되나요?',
      faq2A: '아니요. 이 페이지에 내장된 라이브러리로 기기에서 QR을 그립니다. 입력한 내용이 업로드·기록·공유되는 일은 없으며, 인터넷을 끊어도 코드를 계속 만들 수 있습니다. 표준 페이지 방문 통계만 Google Analytics로 집계합니다.',
      faq3Q: '오류 복원 수준은 무엇을 골라야 하나요?',
      faq3A: '기본값 M(15%)이 균형이 좋습니다. 스티커, 메뉴, 라벨처럼 긁히거나 빛이 반사되는 곳에는 H(30%)를 고르세요. 패턴의 최대 30%가 손상돼도 읽히며, 대신 코드가 조금 더 촘촘해집니다.',
      gearTitle: '추천 QR·라벨 장비',
      gearSub: '코드를 인쇄하고 세우고 나누는 데 쓸 만한 실용 소품 — 라벨 프린터, 아크릴 스탠드, 탭 카드, 데스크 거치대를 알리익스프레스에서 전 세계로 배송합니다.',
      gear1Cat: '라벨 프린터',
      gear1Desc: '주머니에 들어가는 블루투스 라벨 프린터로 와이파이 카드, QR 스티커, 진열 라벨을 휴대폰에서 바로 인쇄하세요.',
      gear2Cat: '전시 스탠드',
      gear2Desc: '카운터, 카페, 안내 데스크에 세워 두는 맞춤형 아크릴 QR 사인 — 결제, 메뉴, 리뷰용으로 로고와 문구를 넣을 수 있습니다.',
      gear3Cat: '스마트 카드',
      gear3Desc: '탭과 스캔으로 연락처를 건네는 카드 — NFC가 없는 분에게는 위의 vCard QR을 함께 쓰세요.',
      gear4Cat: '데스크 거치대',
      gear4Desc: '스캔 테스트나 QR 시연을 할 때 휴대폰·태블릿을 편한 각도로 세워 두는 접이식 알루미늄 거치대.',
      gear5Cat: '라벨 용지',
      gear5Desc: '포켓 감열 프린터에 맞는 방수 접착 라벨 롤 — 휴대폰에서 바로 와이파이 카드와 QR 스티커를 인쇄하세요.',
      gearCta: '알리익스프레스에서 보기 ↗',
      disclosure: '제휴 고지: 이 사이트는 알리익스프레스 어필리에이트로서 링크를 통한 구매 시 추가 비용 없이 수수료를 받습니다.',
      footerText1: '만든 곳:',
      footerShop: '디지털 다운로드 & 템플릿',
      footerShopNote: '같은 스튜디오가 만든 인쇄용 플래너, 4K 배경화면, 영상 루프.',
      browseStore: '스토어 전체 보기',
      footerAlso: 'Everyday Smart Living의 다른 사이트',
      footerNote: 'QR 코드는 전적으로 브라우저에서 생성됩니다 — 입력한 내용은 업로드되거나 저장되지 않습니다. 위 상점 링크는 Gumroad로, 장비 링크는 알리익스프레스로 연결되며 QR 내용은 어디에도 공유되지 않습니다.',
      footerTagline: '스캔하고. 나누고. 만료 없이.',
      themeDark: '다크',
      themeLight: '라이트'
    }
  };

  var state = {
    lang: 'en',
    tab: 'url',
    fg: '#111827',
    bg: '#ffffff',
    margin: 4,
    ec: 'M',
    lastQr: null,
    lastData: null
  };

  function t(key) {
    var v = I18N[state.lang][key];
    return v === undefined ? I18N.en[key] : v;
  }

  function tFor(lang, key) {
    var v = I18N[lang][key];
    return v === undefined ? I18N.en[key] : v;
  }

  /* ------------------------------------------------------------ helpers  */

  function escXml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function safeColor(c, fallback) {
    return (/^#[0-9a-fA-F]{6}$/.test(c) ? c : fallback);
  }

  /* ------------------------------------------------------------- QR core */

  function makeQr(text, ec) {
    qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
    var qr = qrcode(0, ec);
    qr.addData(text, 'Byte');
    qr.make();
    return qr;
  }

  function qrPathData(qr, margin) {
    var n = qr.getModuleCount();
    var d = '';
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (qr.isDark(r, c)) d += 'M' + (c + margin) + ',' + (r + margin) + 'h1v1h-1z';
      }
    }
    return d;
  }

  function renderCanvas(canvas, qr, fg, bg, margin, targetPx, minModule) {
    var n = qr.getModuleCount();
    var total = n + margin * 2;
    var modulePx = Math.max(minModule || 1, Math.round(targetPx / total));
    var size = total * modulePx;
    canvas.width = size;
    canvas.height = size;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = fg;
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (qr.isDark(r, c)) {
          ctx.fillRect((c + margin) * modulePx, (r + margin) * modulePx, modulePx, modulePx);
        }
      }
    }
    return size;
  }

  function buildQrSvg(qr, fg, bg, margin, px) {
    var n = qr.getModuleCount();
    var total = n + margin * 2;
    var cols = { fg: safeColor(fg, '#111827'), bg: safeColor(bg, '#ffffff') };
    return '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + total + '" width="' + px + '" height="' + px + '" shape-rendering="crispEdges" role="img" aria-label="QR code">' +
      '<rect width="' + total + '" height="' + total + '" fill="' + cols.bg + '"/>' +
      '<path d="' + qrPathData(qr, margin) + '" fill="' + cols.fg + '"/>' +
      '</svg>\n';
  }

  /* -------------------------------------------------------- payload types */

  function wifiEscape(s) {
    return String(s)
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/:/g, '\\:')
      .replace(/"/g, '\\"');
  }

  function buildWifiPayload() {
    var ssid = $('wifi-ssid').value;
    if (!ssid) return { empty: true };
    var enc = $('wifi-enc').value;
    var pass = $('wifi-pass').value;
    var hidden = $('wifi-hidden').checked;
    var out = 'WIFI:T:' + enc + ';S:' + wifiEscape(ssid) + ';';
    if (enc !== 'nopass') out += 'P:' + wifiEscape(pass) + ';';
    if (hidden) out += 'H:true;';
    out += ';';
    return { payload: out, ssid: ssid };
  }

  function vcardEscape(s) {
    return String(s)
      .replace(/\\/g, '\\\\')
      .replace(/\r\n|\r|\n/g, '\\n')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,');
  }

  function buildVcardPayload() {
    var name = $('vc-name').value.trim();
    if (!name) return { empty: true };
    var phone = $('vc-phone').value.trim();
    var email = $('vc-email').value.trim();
    var company = $('vc-company').value.trim();
    var title = $('vc-title').value.trim();
    var url = $('vc-url').value.trim();
    var lines = ['BEGIN:VCARD', 'VERSION:3.0'];
    lines.push('N:;' + vcardEscape(name) + ';;;');
    lines.push('FN:' + vcardEscape(name));
    if (company) lines.push('ORG:' + vcardEscape(company));
    if (title) lines.push('TITLE:' + vcardEscape(title));
    if (phone) lines.push('TEL;TYPE=CELL:' + vcardEscape(phone));
    if (email) lines.push('EMAIL;TYPE=INTERNET:' + vcardEscape(email));
    if (url) lines.push('URL:' + vcardEscape(url));
    lines.push('END:VCARD');
    return { payload: lines.join('\r\n'), name: name };
  }

  function buildUtmUrl() {
    var input = $('utm-base');
    var out = $('utm-output');
    var err = $('utm-error');
    var base = input.value.trim();
    if (!base) {
      out.value = '';
      err.hidden = true;
      return '';
    }
    var withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(base) ? base : 'https://' + base;
    var u;
    try {
      u = new URL(withScheme);
    } catch (e) {
      out.value = '';
      err.hidden = false;
      return '';
    }
    var hostOk = u.hostname === 'localhost' ||
      /^[0-9.]+$/.test(u.hostname) ||
      /^[a-z0-9\u00a1-\uffff-]+(\.[a-z0-9\u00a1-\uffff-]+)+$/i.test(u.hostname);
    if ((u.protocol !== 'http:' && u.protocol !== 'https:') || !hostOk) {
      out.value = '';
      err.hidden = false;
      return '';
    }
    var params = [
      ['utm_source', 'utm-source'],
      ['utm_medium', 'utm-medium'],
      ['utm_campaign', 'utm-campaign'],
      ['utm_content', 'utm-content']
    ];
    for (var i = 0; i < params.length; i++) {
      var v = $(params[i][1]).value.trim();
      if (v) u.searchParams.set(params[i][0], v);
    }
    out.value = u.toString();
    err.hidden = true;
    return out.value;
  }

  function getPayload() {
    if (state.tab === 'url') {
      var txt = $('url-text').value;
      var trimmed = txt.replace(/^\s+|\s+$/g, '');
      if (!trimmed) return { text: '', caption: '', fileBase: 'qr-share-kit-url' };
      return { text: trimmed, caption: trimmed, fileBase: 'qr-share-kit-url' };
    }
    if (state.tab === 'wifi') {
      var w = buildWifiPayload();
      if (w.empty) return { text: '', caption: '', fileBase: 'qr-share-kit-wifi' };
      return {
        text: w.payload,
        caption: t('captionWifi').replace('{ssid}', w.ssid),
        fileBase: 'qr-share-kit-wifi',
        ssid: w.ssid
      };
    }
    if (state.tab === 'vcard') {
      var v = buildVcardPayload();
      if (v.empty) return { text: '', caption: '', fileBase: 'qr-share-kit-contact' };
      return {
        text: v.payload,
        caption: t('captionVcard').replace('{name}', v.name),
        fileBase: 'qr-share-kit-contact'
      };
    }
    if (state.tab === 'utm') {
      var url = buildUtmUrl();
      if (!url) return { text: '', caption: '', fileBase: 'qr-share-kit-utm' };
      return { text: url, caption: url, fileBase: 'qr-share-kit-utm' };
    }
    return { text: '', caption: '', fileBase: 'qr-share-kit' };
  }

  /* ------------------------------------------------------------- render  */

  function setButtonsDisabled(disabled) {
    var ids = ['btn-png', 'btn-svg', 'btn-card-png', 'btn-card-svg'];
    for (var i = 0; i < ids.length; i++) $(ids[i]).disabled = disabled;
  }

  function render() {
    var status = $('status-msg');
    if (status) status.textContent = '';
    var data = getPayload();
    var canvas = $('qr-canvas');
    var empty = $('preview-empty');
    var cap = $('preview-caption');
    var meta = $('qr-meta');
    var cardActions = $('card-actions');

    function showEmpty(msgKey, isError) {
      state.lastQr = null;
      state.lastData = data;
      canvas.hidden = true;
      empty.hidden = false;
      empty.textContent = msgKey ? t(msgKey) : t('previewEmpty');
      empty.style.color = isError ? 'var(--danger)' : '';
      meta.textContent = '—';
      cap.textContent = data.caption || '';
      setButtonsDisabled(true);
      cardActions.hidden = true;
    }

    if (!data.text) {
      showEmpty(null, false);
      return;
    }
    if (state.fg.toLowerCase() === state.bg.toLowerCase()) {
      showEmpty('errSameColor', true);
      return;
    }
    var qr;
    try {
      qr = makeQr(data.text, state.ec);
    } catch (e) {
      showEmpty('errTooLong', true);
      return;
    }

    renderCanvas(canvas, qr, state.fg, state.bg, state.margin, 300, 2);
    canvas.hidden = false;
    empty.hidden = true;
    var n = qr.getModuleCount();
    meta.textContent = 'v' + (n - 17) / 4 + ' · ' + n + '×' + n;
    cap.textContent = data.caption;
    canvas.setAttribute('aria-label', t('previewTitle') + ': ' + data.caption);
    setButtonsDisabled(false);
    cardActions.hidden = !(state.tab === 'wifi' && data.ssid);
    state.lastQr = qr;
    state.lastData = data;
  }

  /* ---------------------------------------------------------- downloads  */

  function saveBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
  }

  function canvasToBlob(canvas, cb) {
    if (canvas.toBlob) {
      canvas.toBlob(function (b) { cb(b); }, 'image/png');
      return;
    }
    var dataUrl = canvas.toDataURL('image/png');
    var bin = atob(dataUrl.split(',')[1]);
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    cb(new Blob([arr], { type: 'image/png' }));
  }

  function setStatus(key) {
    $('status-msg').textContent = t(key);
  }

  function downloadQrPng() {
    if (!state.lastQr || !state.lastData) return;
    var c = document.createElement('canvas');
    renderCanvas(c, state.lastQr, state.fg, state.bg, state.margin, 1024, 1);
    var name = state.lastData.fileBase + '.png';
    canvasToBlob(c, function (blob) {
      saveBlob(blob, name);
      setStatus('msgPng');
    });
  }

  function downloadQrSvg() {
    if (!state.lastQr || !state.lastData) return;
    var svg = buildQrSvg(state.lastQr, state.fg, state.bg, state.margin, 1024);
    saveBlob(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), state.lastData.fileBase + '.svg');
    setStatus('msgSvg');
  }

  /* -------------------------------------------- Wi-Fi printable card    */

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function wrapGeneric(measure, text, maxWidth, maxLines) {
    text = String(text || '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    if (!text) return [''];
    var lines = [];
    var cur = '';
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      var test = cur + ch;
      if (measure(test) <= maxWidth || cur === '') {
        cur = test;
        continue;
      }
      if (ch === ' ') {
        lines.push(cur);
        cur = '';
        continue;
      }
      var sp = cur.lastIndexOf(' ');
      if (sp > 0) {
        lines.push(cur.slice(0, sp));
        cur = cur.slice(sp + 1) + ch;
      } else {
        lines.push(cur);
        cur = ch;
      }
    }
    if (cur) lines.push(cur);
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      var last = lines[maxLines - 1];
      while (last.length > 1 && measure(last + '…') > maxWidth) last = last.slice(0, -1);
      lines[maxLines - 1] = last.replace(/\s+$/, '') + '…';
    }
    return lines;
  }

  function svgMeasure(fontSize) {
    return function (s) {
      var w = 0;
      for (var i = 0; i < s.length; i++) {
        var code = s.charCodeAt(i);
        // CJK / fullwidth glyphs are about 1em wide; Latin about 0.56em.
        w += (code >= 0x2e80 ? 1.0 : (code >= 65 && code <= 90 ? 0.64 : 0.56)) * fontSize;
      }
      return w;
    };
  }

  var CARD_FONT = '"Segoe UI", Arial, "Malgun Gothic", "Noto Sans KR", sans-serif';

  function fitSsidLines(measureFactory, ssid, maxWidth) {
    // Try 46px down to 24px until the SSID fits in two lines without truncation.
    for (var fs = 46; fs >= 24; fs -= 4) {
      var lines = wrapGeneric(measureFactory(fs), ssid, maxWidth, 2);
      var truncated = lines.length && /…$/.test(lines[lines.length - 1]) &&
        lines.join('').replace(/…$/, '').length < ssid.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '').length;
      if (!truncated) return { fontSize: fs, lines: lines };
    }
    return { fontSize: 24, lines: wrapGeneric(measureFactory(24), ssid, maxWidth, 2) };
  }

  function drawWifiCardCanvas(canvas, qr, ssid, fg, bg, lang, margin, scale) {
    var W = 600, H = 840;
    canvas.width = W * scale;
    canvas.height = H * scale;
    var ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);

    // White card
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    // Border & accent pill
    ctx.strokeStyle = '#0f766e';
    ctx.lineWidth = 6;
    roundRectPath(ctx, 26, 26, W - 52, H - 52, 34);
    ctx.stroke();
    ctx.fillStyle = '#0f766e';
    roundRectPath(ctx, W / 2 - 44, 56, 88, 9, 4.5);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    // Eyebrow
    ctx.fillStyle = '#0f766e';
    ctx.font = '700 19px ' + CARD_FONT;
    var eyebrow = tFor(lang, 'cardEyebrow');
    if (lang !== 'ko') eyebrow = eyebrow.split('').join('\u2009');
    ctx.fillText(eyebrow, W / 2, 108);

    // SSID (wrapped, auto-fit)
    var fitted = fitSsidLines(
      function (fs) {
        return function (s) {
          ctx.font = '800 ' + fs + 'px ' + CARD_FONT;
          return ctx.measureText(s).width;
        };
      },
      ssid, 490
    );
    ctx.fillStyle = '#111827';
    ctx.font = '800 ' + fitted.fontSize + 'px ' + CARD_FONT;
    var lineHeight = Math.round(fitted.fontSize * 1.14);
    var baseline = 108 + 54;
    for (var i = 0; i < fitted.lines.length; i++) {
      ctx.fillText(fitted.lines[i], W / 2, baseline + i * lineHeight);
    }

    // QR code
    var n = qr.getModuleCount();
    var total = n + margin * 2;
    var boxSize = 430;
    var modulePx = Math.max(1, Math.floor(boxSize / total));
    var qrPix = total * modulePx;
    var ox = Math.round((W - qrPix) / 2);
    var oy = 262 + Math.round((boxSize - qrPix) / 2);
    ctx.fillStyle = bg;
    ctx.fillRect(ox, oy, qrPix, qrPix);
    ctx.fillStyle = fg;
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (qr.isDark(r, c)) {
          ctx.fillRect(ox + (c + margin) * modulePx, oy + (r + margin) * modulePx, modulePx, modulePx);
        }
      }
    }

    // Instruction
    ctx.fillStyle = '#4b5563';
    ctx.font = '600 18px ' + CARD_FONT;
    var inst = wrapGeneric(function (s) { return ctx.measureText(s).width; }, tFor(lang, 'cardInstruction'), 480, 2);
    var iy = inst.length === 2 ? 740 : 752;
    for (var k = 0; k < inst.length; k++) ctx.fillText(inst[k], W / 2, iy + k * 26);

    // Small brand line
    ctx.fillStyle = '#9ca3af';
    ctx.font = '500 13px ' + CARD_FONT;
    ctx.fillText(tFor(lang, 'cardBrand'), W / 2, 800);
  }

  function buildWifiCardSvg(qr, ssid, fg, bg, lang, margin) {
    var n = qr.getModuleCount();
    var total = n + margin * 2;
    var cols = { fg: safeColor(fg, '#111827'), bg: safeColor(bg, '#ffffff') };
    var fitted = fitSsidLines(svgMeasure, ssid, 490);
    var lineHeight = Math.round(fitted.fontSize * 1.14);
    var baseline = 108 + 54;

    var ssidTxt = '';
    for (var i = 0; i < fitted.lines.length; i++) {
      ssidTxt += '<text x="300" y="' + (baseline + i * lineHeight) + '" text-anchor="middle" font-size="' + fitted.fontSize + '" font-weight="800" fill="#111827">' + escXml(fitted.lines[i]) + '</text>';
    }

    var eyebrow = tFor(lang, 'cardEyebrow');
    var inst = wrapGeneric(svgMeasure(18), tFor(lang, 'cardInstruction'), 480, 2);
    var iy = inst.length === 2 ? 740 : 752;
    var instTxt = '';
    for (var j = 0; j < inst.length; j++) {
      instTxt += '<text x="300" y="' + (iy + j * 26) + '" text-anchor="middle" font-size="18" font-weight="600" fill="#4b5563">' + escXml(inst[j]) + '</text>';
    }

    var qrX = 85, qrY = 262, qrBox = 430;
    var qrInner = '<rect width="' + total + '" height="' + total + '" fill="' + cols.bg + '"/><path d="' + qrPathData(qr, margin) + '" fill="' + cols.fg + '"/>';

    return '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 840" width="600" height="840" font-family=\'' + CARD_FONT + '\'>' +
      '<rect width="600" height="840" fill="#ffffff"/>' +
      '<rect x="26" y="26" width="548" height="788" rx="34" fill="none" stroke="#0f766e" stroke-width="6"/>' +
      '<rect x="256" y="56" width="88" height="9" rx="4.5" fill="#0f766e"/>' +
      '<text x="300" y="108" text-anchor="middle" font-size="19" font-weight="700" fill="#0f766e">' + escXml(eyebrow) + '</text>' +
      ssidTxt +
      '<svg x="' + qrX + '" y="' + qrY + '" width="' + qrBox + '" height="' + qrBox + '" viewBox="0 0 ' + total + ' ' + total + '" preserveAspectRatio="xMidYMid meet" shape-rendering="crispEdges">' + qrInner + '</svg>' +
      instTxt +
      '<text x="300" y="800" text-anchor="middle" font-size="13" font-weight="500" fill="#9ca3af">' + escXml(tFor(lang, 'cardBrand')) + '</text>' +
      '</svg>\n';
  }

  function downloadCardPng() {
    if (!state.lastQr || !state.lastData || !state.lastData.ssid) return;
    var c = document.createElement('canvas');
    drawWifiCardCanvas(c, state.lastQr, state.lastData.ssid, state.fg, state.bg, state.lang, state.margin, 2);
    var name = 'qr-share-kit-wifi-card.png';
    canvasToBlob(c, function (blob) {
      saveBlob(blob, name);
      setStatus('msgCardPng');
    });
  }

  function downloadCardSvg() {
    if (!state.lastQr || !state.lastData || !state.lastData.ssid) return;
    var svg = buildWifiCardSvg(state.lastQr, state.lastData.ssid, state.fg, state.bg, state.lang, state.margin);
    saveBlob(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), 'qr-share-kit-wifi-card.svg');
    setStatus('msgCardSvg');
  }

  /* ------------------------------------------------------------- copy    */

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {
        fallbackCopy(text);
        done();
      });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  /* --------------------------------------------------------- lang/theme  */

  function updateThemeLabel() {
    var th = document.documentElement.getAttribute('data-theme');
    var lbl = $('theme-label');
    if (lbl) lbl.textContent = th === 'dark' ? t('themeLight') : t('themeDark');
    var tg = $('theme-toggle');
    if (tg) tg.setAttribute('aria-label', th === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }

  function applyLang() {
    document.documentElement.lang = state.lang === 'ko' ? 'ko' : 'en';
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (I18N[state.lang][key] !== undefined) nodes[i].textContent = I18N[state.lang][key];
    }
    var htmlNodes = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmlNodes.length; j++) {
      var key2 = htmlNodes[j].getAttribute('data-i18n-html');
      if (I18N[state.lang][key2] !== undefined) htmlNodes[j].innerHTML = I18N[state.lang][key2];
    }
    $('lang-label').textContent = state.lang === 'en' ? '한국어' : 'English';
    updateThemeLabel();
    render();
  }

  function initTheme() {
    var toggle = $('theme-toggle');
    var root = document.documentElement;
    var stored = null;
    try { stored = localStorage.getItem('qsk-theme'); } catch (e) { /* storage blocked */ }
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = (stored === 'light' || stored === 'dark') ? stored : (prefersDark ? 'dark' : 'light');

    function apply(th) {
      root.setAttribute('data-theme', th);
      updateThemeLabel();
    }
    apply(theme);
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem('qsk-theme', next); } catch (e) { /* ignore */ }
    });
  }

  function initLang() {
    var stored = null;
    try { stored = localStorage.getItem('qsk-lang'); } catch (e) { /* ignore */ }
    if (stored === 'ko') state.lang = 'ko';
    $('lang-toggle').addEventListener('click', function () {
      state.lang = state.lang === 'en' ? 'ko' : 'en';
      try { localStorage.setItem('qsk-lang', state.lang); } catch (e) { /* ignore */ }
      applyLang();
    });
  }

  /* ------------------------------------------------------------- tabs    */

  function setTab(name) {
    state.tab = name;
    var btns = document.querySelectorAll('.tab');
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute('data-tab') === name;
      btns[i].classList.toggle('is-active', active);
      btns[i].setAttribute('aria-selected', active ? 'true' : 'false');
      btns[i].tabIndex = active ? 0 : -1;
    }
    var panels = document.querySelectorAll('.tab-panel');
    for (var j = 0; j < panels.length; j++) {
      panels[j].hidden = panels[j].id !== 'panel-' + name;
    }
    render();
  }

  function initTabs() {
    var btns = document.querySelectorAll('.tab');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        setTab(this.getAttribute('data-tab'));
      });
      btns[i].addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
        e.preventDefault();
        var list = Array.prototype.slice.call(document.querySelectorAll('.tab'));
        var idx = list.indexOf(this);
        var next = idx;
        if (e.key === 'ArrowRight') next = (idx + 1) % list.length;
        if (e.key === 'ArrowLeft') next = (idx - 1 + list.length) % list.length;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = list.length - 1;
        list[next].focus();
        setTab(list[next].getAttribute('data-tab'));
      });
    }
  }

  function syncWifiEnc() {
    var enc = $('wifi-enc').value;
    $('wifi-pass').disabled = enc === 'nopass';
  }

  /* ------------------------------------------------------------- init    */

  function init() {
    initTheme();
    initLang();
    initTabs();
    syncWifiEnc();

    // URL / Text
    $('url-text').addEventListener('input', render);

    // Wi-Fi
    $('wifi-ssid').addEventListener('input', render);
    $('wifi-pass').addEventListener('input', render);
    $('wifi-enc').addEventListener('change', function () { syncWifiEnc(); render(); });
    $('wifi-hidden').addEventListener('change', render);

    // vCard
    var vcIds = ['vc-name', 'vc-phone', 'vc-email', 'vc-company', 'vc-title', 'vc-url'];
    for (var i = 0; i < vcIds.length; i++) $(vcIds[i]).addEventListener('input', render);

    // UTM
    var utmIds = ['utm-base', 'utm-source', 'utm-medium', 'utm-campaign', 'utm-content'];
    for (var j = 0; j < utmIds.length; j++) $(utmIds[j]).addEventListener('input', render);
    $('utm-copy').addEventListener('click', function () {
      var url = buildUtmUrl();
      if (!url) { render(); return; }
      var btn = $('utm-copy');
      copyText(url, function () {
        btn.textContent = t('utmCopied');
        $('status-msg').textContent = t('msgCopied');
        setTimeout(function () { btn.textContent = t('utmCopy'); }, 1600);
      });
    });

    // Design options
    $('fg-color').addEventListener('input', function () { state.fg = this.value; render(); });
    $('bg-color').addEventListener('input', function () { state.bg = this.value; render(); });
    $('margin-select').addEventListener('change', function () { state.margin = parseInt(this.value, 10) || 0; render(); });
    $('ec-select').addEventListener('change', function () {
      state.ec = this.value;
      if (state.tab === 'url') render();
      else render();
    });

    // Downloads
    $('btn-png').addEventListener('click', downloadQrPng);
    $('btn-svg').addEventListener('click', downloadQrSvg);
    $('btn-card-png').addEventListener('click', downloadCardPng);
    $('btn-card-svg').addEventListener('click', downloadCardSvg);

    var y = $('year');
    if (y) y.textContent = String(new Date().getFullYear());

    applyLang();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
