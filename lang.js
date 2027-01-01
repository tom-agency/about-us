/*
  NGÔN NGỮ – trang about-us
  Mỗi dòng: ['Tiếng Anh trên trang', 'Tiếng Việt'],
  - Sửa bản dịch: chỉ sửa phần bên phải.
  - Dấu ~ ở cuối phần tiếng Anh: chỉ cần khớp đoạn đầu câu.
  - Phần tiếng Anh phải giống hệt trên trang (kể cả dấu ’ và chữ hoa).
*/
(() => {
const TEXT = [
  // ===== 1. ĐẦU TRANG =====
  ['Expert Profile', 'Hồ sơ chuyên gia'],
  ['Customers don\'t remember~', 'Khách hàng không nhớ màn hình. Họ nhớ hành trình.'],
  ['I have over 10 years~', 'Tôi có hơn 10 năm kinh nghiệm thiết kế hành trình khách hàng end-to-end. Tôi đã thiết kế lại luồng chuyển khoản Napas của LPBank từ 5 bước xuống còn 3, xây dựng design system tại FPT giúp giảm 30% công sức discovery và 50% thời gian delivery, đồng thời thúc đẩy tăng trưởng 22,9% khách hàng cho KiotViet FnB với 80% CSAT.'],

  // ===== 2. BÀI VIẾT =====
  ['By the Customer Journey Desk~', 'Chuyên mục Hành trình khách hàng • 1 phút đọc'],
  ['AI can sketch dozens~', 'AI có thể phác hàng chục màn hình trong vài giây. Điều nó không thể làm thay là giữ đúng lời hứa với khách hàng qua từng màn hình: từ phút tò mò đầu tiên, đến thành công đầu tiên, đến ngày gặp sự cố. Đó là nơi Lê Đức Hưng làm việc. Qua'],
  ['LPBank, FPT, Citigo', 'LPBank, FPT và Citigo'],
  [', he has built his craft~', ', anh luôn đặt câu hỏi:'],
  ['“Where does the customer~', '“Khách hàng sẽ đi đâu tiếp theo, và làm sao để giúp họ đi trọn hành trình?”'],
  ['Journey design is not~', 'Thiết kế hành trình không đơn thuần là UX'],
  ['User experience asks how an interaction', 'UX hỏi: một thao tác mang lại'],
  ['feels', 'cảm giác gì'],
  ['. Journey design asks where that interaction', '? Thiết kế hành trình hỏi: thao tác đó'],
  ['leads', 'dẫn khách đến đâu'],
  ['. One perfects~', '? Một bên trau chuốt từng khoảnh khắc trên màn hình. Bên kia nối các khoảnh khắc trước và sau, qua nhiều kênh, nhiều đội ngũ và theo thời gian.'],
  ['A payment screen can be~', 'Màn hình thanh toán có thể hoàn hảo mà hành trình vẫn thất bại: thẻ đến tay nhưng không được kích hoạt, hoặc giao dịch bị từ chối mà không ai chỉ bước tiếp theo. UX tốt ghi điểm trong khoảnh khắc. Thiết kế hành trình tốt khiến khách quay lại.'],
  ['"I don’t design screens~', '"Tôi không thiết kế màn hình để được trầm trồ. Tôi thiết kế con đường giúp người ta đi đến đích. AI giúp dựng nhanh hơn, nhưng con đường đi về đâu là do sự thấu cảm, chiến lược và trách nhiệm quyết định."'],
  ['— Lê Đức Hưng, Journey~', '— Lê Đức Hưng, Journey Designer'],

  // ===== 3. SỐ LIỆU =====
  ['Years shaping~', 'Năm định hình sản phẩm và hành trình'],
  ['+22.9%', '+22,9%'],
  ['Digital products led at FPT', 'Sản phẩm số phụ trách tại FPT'],
  ['Production time thanks~', 'Thời gian thiết kế nhờ Design System'],
  ['FnB customer growth~', 'Góp phần tăng khách hàng F&B tại KiotViet'],

  // ===== 4. LPBANK =====
  ['Digital Banking', 'Ngân hàng số'],
  ['LPBank: One bank~', 'LPBank: Một ngân hàng, một hành trình liền mạch'],
  ['From LPBank Plus~', 'Từ LPBank Plus đến LocPhat Pay: Thiết kế trọn đường đi của dòng tiền'],
  ['Redesigned the Napas~', 'Thiết kế lại hành trình chuyển tiền Napas từ 5 còn 3 bước, gộp chỉnh sửa vào một màn hình và kiểm tra hạn mức tức thời để tránh lỗi ở bước cuối.'],
  ['LPBank 18th Anniversary', 'Kỷ niệm 18 năm LPBank'],
  ['Designed LocPhat Pay~', 'LocPhat Pay: nền tảng thanh toán và dòng tiền cho doanh nghiệp SME, được thiết kế hoàn toàn mới.'],
  ['Customer Journey Map', 'Bản đồ hành trình khách hàng'],
  ['“Customers never see~', '“Khách hàng không thấy sơ đồ tổ chức. Họ chỉ thấy hành trình.”'],
  ['At', 'Tại'],
  [', I design card~', ', tôi thiết kế trọn vòng đời của hành trình thẻ và thanh toán: đăng ký, phát hành, kích hoạt, chuyển tiền, thanh toán hóa đơn và hỗ trợ.'],
  ['Behind the scenes~', 'Phía sau là nhiều đội ngũ, hệ thống lõi và KPI khác nhau. Với khách hàng, đó chỉ là một ngân hàng. Chỉ cần một bước trục trặc, cả ngân hàng mất điểm. Đăng ký thẻ mượt đến đâu cũng vô nghĩa nếu khách không biết cách kích hoạt.'],
  ['In banking, every tap~', 'Trong ngân hàng, thao tác nào cũng đi kèm rủi ro. Vì vậy, tôi thiết kế để khách hàng tin tưởng, hiểu rõ và vẫn tuân thủ quy định: bảo mật kỹ ở bước quan trọng, còn lại thật đơn giản.'],

  // ===== 5. FPT =====
  ['Enterprise Design System', 'Design System cho doanh nghiệp'],
  ['FPT: Building the rails~', 'FPT: Một nền tảng chung cho mọi hành trình'],
  ['One design language, a~', '20 người, 13 sản phẩm, cùng nói một ngôn ngữ thiết kế'],
  ['Reduced discovery effort~', 'Nhờ xây dựng Design System và chuẩn hóa quy trình nghiên cứu, thiết kế. Đội Product giảm được 30% công sức khảo sát và 50% thời gian bàn giao.'],
  ['FPT Innovation Award~', 'Giải thưởng Sáng tạo FPT: Quy trình thiết kế sản phẩm và Design System'],
  ['Scaled the design team~', 'Phát triển team lên 20 designer, xây dựng tiêu chuẩn thiết kế, lộ trình nghề nghiệp và chương trình mentoring.'],
  ['Recognition from~', 'Ghi nhận từ đồng nghiệp và chứng nhận của FPT'],

  // ===== 6. CITIGO =====
  ['Citigo: Where the journey~', 'Citigo: Khi hành trình vào giờ cao điểm'],
  ['Designing for the busiest~', 'Thiết kế cho lúc quán đông nhất, góp phần tăng 22,9% khách hàng F&B'],
  ['Led journey redesign~', 'Dẫn dắt thiết kế lại hành trình KiotViet FnB, lập bản đồ trải nghiệm chủ quán từ đăng ký đến vận hành hằng ngày.'],
  ['Citigo Talent Awards~', 'Citigo Talent Awards 2019: Nhân viên xuất sắc, do CEO trao'],
  ['Simplified key~', 'Đơn giản hóa các điểm chạm chính dựa trên hiểu biết khách hàng, góp phần tăng 22,9% khách hàng FnB và đạt 80% CSAT.'],
  ['Outstanding Employee (Best~', 'Chứng nhận Nhân viên xuất sắc, Citigo 2019'],

  // ===== 7. HÀNH TRÌNH & HỢP TÁC =====
  ['Where journeys usually break', 'Khách hàng rời đi từ bước nào?'],
  ['Activation never~', 'Nhận thẻ nhưng không kích hoạt. Đang đăng ký thì bỏ ngang. Phải gọi tổng đài để hỏi những điều đáng ra nhìn màn hình là hiểu.'],
  ['That is where I start: with', 'Tôi bắt đầu từ đó: với'],
  [', mapping the full~', ', vẽ toàn bộ hành trình, rồi thiết kế lại những khoảnh khắc quyết định khách ở hay đi.'],
  ['How we can work together', 'Chúng ta có thể hợp tác thế nào'],
  ['Journey Audit', 'Journey Audit'],
  ['Find the leaks~', 'Tìm điểm nghẽn ở các bước đăng ký, kích hoạt và giữ chân khách, kèm thứ tự ưu tiên khắc phục.'],
  ['Product Discovery Sprint', 'Product Discovery Sprint'],
  ['VoC, journey mapping~', 'VoC, bản đồ hành trình và lộ trình ưu tiên trong 2–3 tuần.'],
  ['Fractional Journey Lead', 'Fractional Journey Lead'],
  ['Ongoing journey~', 'Đồng hành dài hạn cùng đội sản phẩm, dẫn dắt chiến lược và thiết kế hành trình.'],
  ['Listen', 'Lắng nghe'],
  ['(VoC) →', '(VoC) →'],
  ['Map', 'Vẽ bản đồ hành trình'],
  ['(end-to-end journey) →', '(end-to-end) →'],
  ['Fix', 'Khắc phục'],
  ['(touchpoint redesign) →', '(thiết kế lại điểm chạm) →'],
  ['Measure', 'Đo lường'],
  ['(activation, retention, CSAT)', '(kích hoạt, giữ chân, CSAT)'],

  // ===== 8. KÊU GỌI HÀNH ĐỘNG =====
  ['Screens are moments~', 'Màn hình là khoảnh khắc. Hành trình là thứ khách hàng nhớ và trả tiền.'],
  ['Stop losing customers~', 'Đừng để mất khách. Sửa hành trình trong 1 tuần.'],
  ['Start a Project →', 'Bắt đầu dự án →'],
  ['Start a Project', 'Bắt đầu dự án'],
  ['Watch on YouTube ↗', 'Xem trên YouTube ↗'],
  ['Trusted since 2010~', 'Uy tín từ 2010. Hơn 10 năm biến hiểu biết thành doanh thu'],

  // ===== 9. THÔNG BÁO COOKIE =====
  ['We use Google Analytics~', 'Chúng tôi dùng cookie Google Analytics để hiểu cách khách truy cập sử dụng trang. Bạn đồng ý chứ?'],
  ['Reject', 'Từ chối'],
  ['Accept', 'Đồng ý'],
];

const ICON_NEXT_TO = 'a[aria-label="Messenger"]';

/* ---------- Phần xử lý, không cần sửa khi cập nhật nội dung ---------- */

const svg = s => 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40">' + s + '</svg>');
const FLAG_VN = svg('<path fill="#da251d" d="M0 0h60v40H0z"/><path fill="#ff0" d="M30 8l2.7 8.3h8.7l-7 5.1 2.7 8.3-7.1-5.1-7.1 5.1 2.7-8.3-7-5.1h8.7z"/>');
const FLAG_UK = svg('<path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="M0 0l60 40M60 0L0 40"/><path stroke="#c8102e" stroke-width="3" d="M0 0l60 40M60 0L0 40"/><path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60"/>');

/* Chọn ngôn ngữ: người dùng đã bấm cờ thì theo lựa chọn đó;
   chưa bấm thì ở Việt Nam = tiếng Việt, ngoài Việt Nam = tiếng Anh. */
const KEY = 'lang-choice';
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const save = l => { try { localStorage.setItem(KEY, l); } catch {} };
const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const guess = ['Asia/Ho_Chi_Minh', 'Asia/Saigon'].includes(zone) ? 'vi' : 'en';
let lang = read() || guess;

const original = new WeakMap();
const find = s => TEXT.find(([en]) => en.endsWith('~') ? s.startsWith(en.slice(0, -1)) : s === en);

const translate = () => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest('script, style, .lg')) continue;
    let o = original.get(node);
    if (o && node.data !== o[0] && node.data !== o[1]) o = null;
    const source = o ? o[0] : node.data;
    const hit = find(source.replace(/\s+/g, ' ').trim());
    if (!hit) continue;
    o = [source, source.match(/^\s*/)[0] + hit[1] + source.match(/\s*$/)[0]];
    original.set(node, o);
    const value = o[lang === 'vi' ? 1 : 0];
    if (node.data !== value) node.data = value;
  }
};

const button = document.createElement('button');
button.type = 'button';
button.className = 'lg';
button.innerHTML = '<img alt="">';

document.head.insertAdjacentHTML('beforeend', '<style>' +
  '.lg{display:inline-flex;align-items:center;align-self:center;margin-right:14px;padding:0;border:0;background:none;cursor:pointer;pointer-events:auto;vertical-align:middle;z-index:50}' +
  '.lg img{width:28px;height:19px;object-fit:cover;border-radius:3px;display:block;box-shadow:0 0 0 1px #0002}' +
  '.m-top .lg{margin-left:auto}' +
  'html[lang=vi] body *{font-family:Arial,Helvetica,sans-serif!important}' +
  '</style>');

/* Đặt cờ ngay trước icon bên phải */
const mount = () => {
  const icon = [...document.querySelectorAll(ICON_NEXT_TO)].find(e => e.offsetWidth);
  if (!icon || button.nextSibling === icon) return;
  icon.before(button);
  const position = getComputedStyle(icon).position;
  if (position === 'absolute' || position === 'fixed') {
    button.style.position = position;
    button.style.top = icon.offsetTop + 'px';
    button.style.right = (icon.offsetParent ? icon.offsetParent.clientWidth - icon.offsetLeft : innerWidth - icon.getBoundingClientRect().left) + 'px';
  }
};

/* Căn giữa cờ theo NÉT VẼ của icon (3 gạch / Messenger), không theo khung nút */
const center = () => {
  const icon = button.nextElementSibling;
  if (!icon || !icon.offsetWidth) return;
  button.style.transform = '';
  const scale = icon.getBoundingClientRect().width / icon.offsetWidth || 1;
  button.style.transformOrigin = '100% 50%';
  button.style.transform = `scale(${1 / scale})`;
  const parts = [...icon.querySelectorAll('i, path')];
  const boxes = (parts.length ? parts : [icon]).map(e => e.getBoundingClientRect());
  const left = Math.min(...boxes.map(b => b.left));
  const middle = (Math.min(...boxes.map(b => b.top)) + Math.max(...boxes.map(b => b.bottom))) / 2;
  const flag = button.firstChild.getBoundingClientRect();
  const dx = (left - 28 - flag.right) / scale;
  const dy = (middle - flag.top - flag.height / 2) / scale;
  button.style.transform = `translate(${dx}px, ${dy}px) scale(${1 / scale})`;
};

const show = l => {
  lang = l;
  document.documentElement.lang = l;
  button.firstChild.src = l === 'en' ? FLAG_VN : FLAG_UK;
  button.setAttribute('aria-label', l === 'en' ? 'Chuyển sang tiếng Việt' : 'Switch to English');
  translate();
  if (button.isConnected) center();
};

button.onclick = e => {
  e.stopPropagation();
  const next = lang === 'en' ? 'vi' : 'en';
  save(next);
  show(next);
};

addEventListener('resize', () => { mount(); center(); });
addEventListener('load', center);
addEventListener('scroll', center, { passive: true });
setInterval(center, 500);

let timer;
new MutationObserver(() => {
  clearTimeout(timer);
  timer = setTimeout(() => { mount(); translate(); center(); }, 60);
}).observe(document.body, { childList: true, subtree: true, characterData: true });

mount();
show(lang);

/* Kiểm tra quốc gia theo IP (chỉ khi người dùng chưa tự chọn) */
if (!read()) {
  fetch('https://api.country.is/', { signal: AbortSignal.timeout?.(3000) })
    .then(r => r.json())
    .then(({ country }) => { if (country && !read()) show(country === 'VN' ? 'vi' : 'en'); })
    .catch(() => {});
}
})();
