/* أقسام إضافية من استوديو رانيا — تُقرأ من window.SITE.sections
   كل قسم: type, pos (مكان ظهوره), on (العناصر الظاهرة), title/sub, items */
(function () {
'use strict';
var S = window.STUDIO_SECTIONS || window.SITE || {}, LIST = (S.sections || []).filter(function (b) { return !b.off }), HIDE = S.hideNative || [];
var MOUNTS = S.sectionMounts || {
  top: '.search', hero: '#hero', quick: '#quick', cats: '#dots', gold: '.gold', promo: '#promo', wed: '#wed'
};
var NATIVE = S.nativeParts || {
  hero: ['#hero'], quick: ['#quick'], cats: ['#catsT', '#cats', '#res', '#rail', '#dots'], gold: ['.gold'], promo: ['#promo'], wed: ['#wed', '#wed@prev']
};

var CSS = '.sb-sec{margin:22px 20px 0;color:var(--ink,#222)}.sb-hidden{display:none!important}'
+ '.sb-i{width:1em;height:1em;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none;vertical-align:middle}'
+ '.sb-head{text-align:center;margin-bottom:12px}.sb-t{display:flex;justify-content:center;align-items:center;gap:8px;margin:0;color:var(--sb-acc,var(--gold,#a47a1e));font-size:18px;font-weight:800}.sb-t .sb-i{font-size:22px}.sb-s{margin:4px 0 0;color:var(--mut,#777);font-size:13px}'
+ '.sb-card{transition:transform .25s,box-shadow .25s,border-color .25s}.sb-card.sb-act{transform:translateY(-2px);box-shadow:0 8px 20px #0002;border-color:var(--sb-acc,var(--gold,#a47a1e))}'
+ '.sb-rail{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 8px;scrollbar-width:none;touch-action:pan-x pan-y}.sb-rail::-webkit-scrollbar{display:none}.sb-rail>*{scroll-snap-align:start;flex:0 0 auto}'
+ '.sb-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;overflow:visible}'
+ '.sb-reel{width:42%;max-width:170px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line,#ddd);overflow:hidden}.sb-grid .sb-reel{width:auto;max-width:none}'
+ '.sb-rlink{position:relative;display:block;aspect-ratio:9/16;background:var(--bg2,#eee);color:#fff;overflow:hidden}.sb-cv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
+ '.sb-shade{position:absolute;inset:0;background:linear-gradient(to top,#0009,transparent 40%);pointer-events:none}.sb-plat{position:absolute;top:8px;inset-inline-end:8px;font-size:18px;filter:drop-shadow(0 1px 2px #0008)}'
+ '.sb-pin{position:absolute;top:8px;inset-inline-start:8px;font-size:16px}.sb-views{position:absolute;bottom:8px;inset-inline-start:8px;display:flex;gap:4px;align-items:center;font:700 12px Cairo,sans-serif}'
+ '.sb-playbtn{position:absolute;inset:0;margin:auto;width:44px;height:44px;font-size:44px;opacity:.85;filter:drop-shadow(0 2px 4px #0006)}'
+ '.sb-rfoot{display:flex;gap:6px;align-items:flex-start;padding:8px}.sb-cap{flex:1;margin:0;font-size:12px;line-height:1.5;color:var(--ink,#222);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}'
+ '.sb-mini{flex:none;width:32px;height:32px;border-radius:50%;border:1px solid var(--line,#ddd);background:var(--bg2,#f5f5f5);color:var(--sb-acc,var(--gold2,#a47a1e));display:inline-flex;align-items:center;justify-content:center;font-size:16px;cursor:pointer;padding:0}'
+ '.sb-cards,.sb-links,.sb-faq{display:flex;flex-direction:column;gap:10px}'
+ '.sb-cardrow,.sb-btn{display:flex;align-items:center;gap:12px;padding:14px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line,#ddd);color:inherit;text-decoration:none}'
+ '.sb-icw{width:46px;height:46px;border-radius:14px;flex:none;display:flex;align-items:center;justify-content:center;background:var(--bg2,#f3f3f3);color:var(--sb-acc,var(--gold,#a47a1e));font-size:24px}'
+ '.sb-ico{width:1.4em;height:1.4em;object-fit:contain;font-size:inherit}.sb-btn>.sb-ico,.sb-btn>.sb-i{font-size:22px;color:var(--sb-acc,var(--gold,#a47a1e))}'
+ '.sb-tx{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}.sb-tx b{font-size:15px}.sb-tx small{color:var(--mut,#777);font-size:12px;line-height:1.5}.sb-go{color:var(--mut,#777)}[dir=ltr] .sb-go{transform:scaleX(-1)}'
+ '.sb-btn{justify-content:center;text-align:center;background:linear-gradient(100deg,var(--card,#fff),var(--bg2,#f5f5f5))}.sb-btn .sb-tx{flex:0 1 auto}'
+ '.sb-soc{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}.sb-sc{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:76px;padding:12px 8px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line,#ddd);color:inherit;text-decoration:none;font-size:12px;font-weight:700}.sb-sc .sb-i{font-size:24px;color:var(--sb-acc,var(--gold,#a47a1e))}.sb-sc small{color:var(--mut,#777);font-weight:400;font-size:11px}'
+ '.sb-gal.sb-grid .sb-gi{aspect-ratio:3/4}.sb-gal.sb-rail .sb-gi{width:40%;aspect-ratio:3/4}.sb-gi{position:relative;padding:0;border:1px solid var(--line,#ddd);border-radius:14px;overflow:hidden;background:var(--bg2,#eee);cursor:pointer}.sb-gi img,.sb-gi .sb-ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
+ '.sb-gcap{position:absolute;inset-inline:0;bottom:0;padding:18px 8px 6px;background:linear-gradient(transparent,#000a);color:#fff;font:700 11px Cairo,sans-serif;text-align:start}'
+ '.sb-ph{display:flex;align-items:center;justify-content:center;color:var(--mut,#999);font-size:28px;background:var(--bg2,#eee)}'
+ '.sb-prod{width:46%;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line,#ddd);overflow:hidden;display:flex;flex-direction:column}.sb-grid.sb-prods{grid-template-columns:repeat(2,minmax(0,1fr))}.sb-grid .sb-prod{width:auto}'
+ '.sb-pimg{display:block;width:100%;aspect-ratio:1;object-fit:cover}.sb-pinfo{padding:10px;display:flex;flex-direction:column;gap:2px}.sb-pinfo b{font-size:14px}.sb-pinfo small{color:var(--mut,#777);font-size:12px}.sb-price{color:var(--sb-acc,var(--gold,#a47a1e));font-weight:800}.sb-price:after{content:" \\20AA"}'
+ '.sb-pact{display:flex;gap:6px;padding:0 10px 10px;margin-top:auto}'
+ '.sb-wa{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:0 12px;border-radius:17px;background:linear-gradient(100deg,#b8893d,#d8b878 55%,#b8893d);color:#2a1c0c;font:800 12px Cairo,sans-serif;text-decoration:none}'
+ '.sb-bans{display:flex;flex-direction:column;gap:12px}.sb-ban{position:relative;min-height:150px;border-radius:20px;overflow:hidden;background:var(--card,#fff);border:1px solid var(--line,#ddd)}.sb-bimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
+ '.sb-btx{position:relative;padding:18px;max-width:62%;display:flex;flex-direction:column;align-items:flex-start;gap:4px}.sb-bimg~.sb-btx{color:#fff;text-shadow:0 1px 6px #0008}.sb-btx h3{margin:0;font-size:19px}.sb-btx p{margin:0;font-size:13px}'
+ '.sb-cta{display:inline-flex;align-items:center;gap:6px;margin-top:6px;height:34px;padding:0 14px;border-radius:17px;background:linear-gradient(100deg,#b8893d,#d8b878 55%,#b8893d);color:#2a1c0c;text-shadow:none;font:800 13px Cairo,sans-serif;text-decoration:none}[dir=ltr] .sb-cta .sb-i{transform:scaleX(-1)}'
+ '.sb-text{padding:4px 2px;margin-bottom:10px}.sb-text h3{margin:0 0 6px;font-size:16px}.sb-text p{margin:0;color:var(--mut,#666);font-size:14px;line-height:1.8}'
+ '.sb-faq details{border-radius:14px;background:var(--card,#fff);border:1px solid var(--line,#ddd);padding:0 14px}.sb-faq summary{list-style:none;display:flex;align-items:center;gap:8px;justify-content:space-between;padding:12px 0;font-weight:700;font-size:14px;cursor:pointer}.sb-faq summary::-webkit-details-marker{display:none}.sb-dd{transform:rotate(-90deg);transition:transform .2s;color:var(--mut,#777)}details[open] .sb-dd{transform:rotate(90deg)}.sb-faq p{margin:0 0 12px;color:var(--mut,#666);font-size:13px;line-height:1.8}'
+ '.sb-video{border-radius:16px;overflow:hidden;background:var(--card,#fff);border:1px solid var(--line,#ddd);margin-bottom:10px}.sb-video iframe,.sb-video video{display:block;width:100%;aspect-ratio:16/9;border:0;background:#000}.sb-video .sb-rlink{aspect-ratio:16/9}.sb-video .sb-cap{padding:8px 10px}'
+ '.sb-embed{border-radius:16px;overflow:hidden;border:1px solid var(--line,#ddd);background:#fff;margin-bottom:10px}.sb-embed iframe{display:block;width:100%;border:0}'
  + '.sb-mapv{position:relative;display:block;border-radius:16px;overflow:hidden;background:#000;margin-bottom:10px;border:1px solid var(--line,#ddd)}.sb-mapv video{display:block;width:100%;height:auto;max-height:78vh;object-fit:cover}.sb-mapv .sb-mapb{position:absolute;inset-inline:12px;bottom:12px;display:flex;align-items:center;justify-content:center;gap:8px;padding:11px 14px;border-radius:999px;background:var(--sb-ac,var(--gold,#c4a061));color:#2b2219;font:800 14px/1.2 Cairo,sans-serif;text-decoration:none;box-shadow:0 6px 18px #0005}.sb-mapv .sb-mapb svg{width:18px;height:18px}'
+ '.sb-lb{position:fixed;inset:0;z-index:400;background:#000c;display:flex;align-items:center;justify-content:center;padding:16px}.sb-lbin{position:relative;max-width:440px;width:100%;background:var(--card,#fff);border-radius:20px;overflow:hidden;color:var(--ink,#222)}.sb-lbin>img{display:block;width:100%;max-height:70vh;object-fit:contain;background:#000}.sb-lbin p{margin:10px 14px 0;font-size:14px}'
+ '.sb-lbact{display:flex;gap:8px;padding:12px 14px 14px}.sb-x{position:absolute;top:10px;inset-inline-end:10px;width:34px;height:34px;border-radius:50%;border:0;background:#0008;color:#fff;font-size:18px;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:1}'
+ '.sb-toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,20px);opacity:0;background:#222;color:#fff;padding:8px 16px;border-radius:20px;font:700 13px Cairo,sans-serif;z-index:500;transition:.25s;pointer-events:none}.sb-toast.on{opacity:1;transform:translate(-50%,0)}'
+ '@media (hover:none){.sb-card.sb-act{transform:scale(.985)}}';
(function () { var st = document.createElement('style'); st.id = 'sb-css'; st.textContent = CSS; document.head.appendChild(st) })();
var IC = {
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
  send: '<path d="M21 3 3 10.5l7 2.5 2.5 7z"/><path d="M10 13 21 3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.3-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.5 3.5 5.2"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.9l7.6-4.3M8.2 13.1l7.6 4.3"/>',
  wa: '<path d="M3.5 20.5l1.3-4.6A8.5 8.5 0 1 1 8 19.2z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2.2-1.1-.9.9c-1-.4-2-1.4-2.4-2.4l.9-.9L10.8 7.7z" fill="currentColor" stroke="none"/>',
  phone: '<path d="M5 3.5h3.5l1.5 4.5-2.2 1.4a11 11 0 0 0 4.8 4.8l1.4-2.2 4.5 1.5V17a3 3 0 0 1-3 3A15 15 0 0 1 2 6.5a3 3 0 0 1 3-3z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3 1.8"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>',
  gift: '<rect x="3" y="8" width="18" height="4.5" rx="1"/><path d="M12 8v13M4.5 12.5V21h15v-8.5M12 8C9.5 8 7.5 6.8 7.5 5.3S9.8 3.5 12 8zm0 0c2.5 0 4.5-1.2 4.5-2.7S14.2 3.5 12 8z"/>',
  gem: '<path d="M6 3.5h12L21.5 9 12 21 2.5 9z M2.5 9h19M9 3.5 7.5 9 12 21l4.5-12L15 3.5"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z" fill="currentColor"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  home: '<path d="M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
  dollar: '<path d="M12 3v18M16.5 7.5C16 6 14.3 5 12 5S7.5 6.2 7.5 8.3c0 4.7 9 2.6 9 7.4 0 2-2 3.3-4.5 3.3S7.6 17.8 7.2 16"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.2v.3"/>',
  reel: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 9h18M9 3l3 6M15 3l3 6"/><path d="m10.5 12.5 4 2.5-4 2.5z"/>',
  ig: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor"/>',
  tt: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.4 5 4.6"/>',
  fb: '<path d="M14 8h2.5V4.5H14c-2.2 0-3.5 1.5-3.5 3.6V10H8v3.4h2.5V20H14v-6.6h2.4L17 10h-3V8.4c0-.3.2-.4.5-.4z"/>',
  yt: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
  li: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5V16M8 7.6v.2M11.5 16v-5.5M11.5 13c0-1.6 1-2.5 2.3-2.5S16 11.4 16 13v3"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  chev: '<path d="M15 5l-7 7 7 7"/>',
  eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  pinned: '<path d="M9 3h6l-1 6 3 3H7l3-3zM12 12v9"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  shop: '<path d="M4 8h16l-1.2 12H5.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'
};
var ic = function (k, c) { return '<svg class="sb-i ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[k] || IC.link) + '</svg>' };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) };
var L = function () { return document.documentElement.lang === 'en' ? 'en' : 'ar' };
var tx = function (o) { if (o == null) return ''; if (typeof o === 'string') return o; return o[L()] || o.ar || o.en || '' };
var UI = {
  ar: { share: 'مشاركة', order: 'اطلب عبر واتساب', copied: 'تم نسخ الرابط', open: 'فتح', close: 'إغلاق', ask: 'مرحباً، أرغب بالاستفسار عن:' },
  en: { share: 'Share', order: 'Order on WhatsApp', copied: 'Link copied', open: 'Open', close: 'Close', ask: 'Hello, I would like to ask about:' }
};
var u = function (k) { return UI[L()][k] };
var PLAT = [['instagram.com', 'ig', 'Instagram'], ['tiktok.com', 'tt', 'TikTok'], ['youtu', 'yt', 'YouTube'], ['facebook.com', 'fb', 'Facebook'], ['fb.watch', 'fb', 'Facebook'], ['linkedin.com', 'li', 'LinkedIn'], ['wa.me', 'wa', 'WhatsApp'], ['whatsapp', 'wa', 'WhatsApp'], ['x.com', 'x', 'X'], ['twitter.com', 'x', 'X'], ['mailto:', 'mail', 'Email'], ['tel:', 'phone', 'Phone'], ['maps', 'pin', 'Map']];
var plat = function (url) { url = (url || '').toLowerCase(); for (var i = 0; i < PLAT.length; i++) if (url.indexOf(PLAT[i][0]) > -1) return PLAT[i]; return ['', 'link', ''] };
var waNum = function (b) { return (b.wa || (S.whatsapp && S.whatsapp[0]) || '').replace(/\D/g, '') };
var waHref = function (b, txt) { var n = waNum(b); return n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(txt) : '' };
var toast = function (m) { var t = document.getElementById('sbToast'); if (!t) { t = document.createElement('div'); t.id = 'sbToast'; t.className = 'sb-toast'; document.body.appendChild(t) } t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('on') }, 2200) };
var shareLink = function (title, url) {
  url = url || (location.protocol.indexOf('http') === 0 ? location.href : '');
  if (navigator.share && location.protocol === 'https:') { navigator.share({ title: title, url: url }).catch(function () {}); return }
  if (!url) { toast(title); return }
  var done = function () { toast(u('copied')) };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, done); else done();
};
var abs = function (p) { try { return location.protocol.indexOf('http') === 0 ? new URL(p, location.href).href : '' } catch (e) { return '' } };
var on = function (b, k) { return !b.on || b.on[k] !== false };
var head = function (b) {
  var t = on(b, '_title') ? tx(b.title) : '', s = on(b, '_sub') ? tx(b.sub) : '';
  if (!t && !s) return '';
  return '<div class="sb-head">' + (t ? '<h2 class="sb-t">' + (b.icon ? ic(b.icon) : '') + '<span>' + esc(t) + '</span></h2>' : '') + (s ? '<p class="sb-s">' + esc(s) + '</p>' : '') + '</div>';
};
var img = function (src, cls) { return src ? '<img class="' + (cls || '') + '" src="' + esc(src) + '" alt="" loading="lazy" decoding="async" draggable="false">' : '<span class="sb-ph ' + (cls || '') + '">' + ic('gem') + '</span>' };
var icon = function (it) { return it.img ? '<img class="sb-ico" src="' + esc(it.img) + '" alt="">' : ic(it.icon || 'link', 'sb-ico') };
var lnk = function (url, inner, cls, extra) { return url ? '<a class="' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener" ' + (extra || '') + '>' + inner + '</a>' : '<div class="' + cls + '" ' + (extra || '') + '>' + inner + '</div>' };

var R = {
  reels: function (b) {
    return head(b) + '<div class="sb-rail sb-' + (b.layout || 'rail') + '">' + (b.items || []).map(function (it, i) {
      var p = plat(it.url), cap = on(b, 'caption') ? tx(it.caption) : '';
      return '<div class="sb-reel sb-card" data-i="' + i + '">' + lnk(it.url, (on(b, 'cover') ? img(it.cover, 'sb-cv') : '<span class="sb-ph sb-cv">' + ic('play') + '</span>') +
        '<span class="sb-shade"></span>' + (on(b, 'badge') && p[1] !== 'link' ? '<span class="sb-plat">' + ic(p[1]) + '</span>' : '') +
        (on(b, 'pin') && it.pin ? '<span class="sb-pin">' + ic('pinned') + '</span>' : '') +
        (on(b, 'views') && it.views ? '<span class="sb-views">' + ic('eye') + esc(it.views) + '</span>' : '') + '<span class="sb-playbtn">' + ic('play') + '</span>', 'sb-rlink', 'aria-label="' + esc(cap || p[2] || 'video') + '"') +
        (cap || on(b, 'share') ? '<div class="sb-rfoot">' + (cap ? '<p class="sb-cap">' + esc(cap) + '</p>' : '') + (on(b, 'share') ? '<button type="button" class="sb-mini" data-share="' + i + '" aria-label="' + u('share') + '">' + ic('share') + '</button>' : '') + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  },
  cards: function (b) {
    return head(b) + '<div class="sb-cards">' + (b.items || []).map(function (it) {
      return lnk(on(b, 'url') ? it.url : '', (on(b, 'icon') ? '<span class="sb-icw">' + icon(it) + '</span>' : '') + '<span class="sb-tx"><b>' + esc(tx(it.title)) + '</b>' + (on(b, 'desc') && tx(it.desc) ? '<small>' + esc(tx(it.desc)) + '</small>' : '') + '</span>' + (on(b, 'url') && it.url ? ic('chev', 'sb-go') : ''), 'sb-cardrow sb-card');
    }).join('') + '</div>';
  },
  links: function (b) {
    return head(b) + '<div class="sb-links">' + (b.items || []).map(function (it) {
      return lnk(it.url, (on(b, 'icon') ? icon(it) : '') + '<span class="sb-tx"><b>' + esc(tx(it.title)) + '</b>' + (on(b, 'desc') && tx(it.desc) ? '<small>' + esc(tx(it.desc)) + '</small>' : '') + '</span>', 'sb-btn sb-card');
    }).join('') + '</div>';
  },
  socials: function (b) {
    return head(b) + '<div class="sb-soc">' + (b.items || []).map(function (it) {
      var p = plat(it.url);
      return lnk(it.url, ic(p[1]) + (on(b, 'label') ? '<span>' + esc(tx(it.label) || p[2]) + '</span>' : '') + (on(b, 'handle') && it.handle ? '<small>' + esc(it.handle) + '</small>' : ''), 'sb-sc sb-card', 'aria-label="' + esc(tx(it.label) || p[2]) + '"');
    }).join('') + '</div>';
  },
  gallery: function (b) {
    return head(b) + '<div class="sb-gal sb-' + (b.layout || 'grid') + '">' + (b.items || []).map(function (it, i) {
      return '<button type="button" class="sb-gi sb-card" data-lb="' + i + '">' + img(it.img) + (on(b, 'caption') && tx(it.caption) ? '<span class="sb-gcap">' + esc(tx(it.caption)) + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  },
  products: function (b) {
    return head(b) + '<div class="sb-prods sb-' + (b.layout || 'rail') + '">' + (b.items || []).map(function (it, i) {
      var name = tx(it.name), meta = [];
      if (on(b, 'karat') && it.karat) meta.push(esc(it.karat));
      if (on(b, 'weight') && it.weight) meta.push(esc(it.weight));
      return '<div class="sb-prod sb-card">' + (on(b, 'img') ? img(it.img, 'sb-pimg') : '') + '<div class="sb-pinfo"><b>' + esc(name) + '</b>' + (meta.length ? '<small>' + meta.join(' · ') + '</small>' : '') +
        (on(b, 'price') && it.price ? '<span class="sb-price">' + esc(it.price) + '</span>' : '') + '</div>' +
        (on(b, 'wa') || on(b, 'share') ? '<div class="sb-pact">' + (on(b, 'wa') && waNum(b) ? '<a class="sb-wa" target="_blank" rel="noopener" href="' + esc(waHref(b, u('ask') + ' ' + name + (it.img ? '\n' + abs(it.img) : ''))) + '">' + ic('wa') + '<span>' + u('order') + '</span></a>' : '') + (on(b, 'share') ? '<button type="button" class="sb-mini" data-pshare="' + i + '" aria-label="' + u('share') + '">' + ic('share') + '</button>' : '') + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  },
  banner: function (b) {
    return head(b) + '<div class="sb-bans">' + (b.items || []).map(function (it) {
      return '<div class="sb-ban sb-card">' + (on(b, 'img') ? img(it.img, 'sb-bimg') : '') + '<div class="sb-btx">' + (on(b, 'title') && tx(it.title) ? '<h3>' + esc(tx(it.title)) + '</h3>' : '') + (on(b, 'desc') && tx(it.desc) ? '<p>' + esc(tx(it.desc)) + '</p>' : '') +
        (on(b, 'btn') && tx(it.btn) ? lnk(it.url, '<span>' + esc(tx(it.btn)) + '</span>' + ic('chev'), 'sb-cta') : '') + '</div></div>';
    }).join('') + '</div>';
  },
  text: function (b) {
    return head(b) + (b.items || []).map(function (it) {
      return '<div class="sb-text">' + (on(b, 'title') && tx(it.title) ? '<h3>' + esc(tx(it.title)) + '</h3>' : '') + (tx(it.body) ? '<p>' + esc(tx(it.body)).replace(/\n/g, '<br>') + '</p>' : '') + '</div>';
    }).join('');
  },
  faq: function (b) {
    return head(b) + '<div class="sb-faq">' + (b.items || []).map(function (it) {
      return '<details class="sb-card"><summary>' + esc(tx(it.q)) + ic('chev', 'sb-dd') + '</summary>' + (on(b, 'a') && tx(it.a) ? '<p>' + esc(tx(it.a)).replace(/\n/g, '<br>') + '</p>' : '') + '</details>';
    }).join('') + '</div>';
  },
  video: function (b) {
    return head(b) + (b.items || []).map(function (it) {
      var url = it.url || '', yt = url.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{6,})/), mp4 = /\.(mp4|webm|mov)(\?|$)/i.test(url);
      var media = yt ? '<iframe src="https://www.youtube.com/embed/' + yt[1] + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>'
        : mp4 ? '<video src="' + esc(url) + '" ' + (it.cover ? 'poster="' + esc(it.cover) + '"' : '') + ' controls playsinline preload="none"></video>'
        : lnk(url, img(it.cover, 'sb-cv') + '<span class="sb-playbtn">' + ic('play') + '</span>', 'sb-rlink');
      return '<div class="sb-video sb-card">' + media + (on(b, 'caption') && tx(it.caption) ? '<p class="sb-cap">' + esc(tx(it.caption)) + '</p>' : '') + '</div>';
    }).join('');
  },
  embed: function (b) {
    return head(b) + (b.items || []).map(function (it) {
      /* الخريطة كفيديو: فيديو يعمل وحده بلا صوت، وزر يفتح الموقع على الخرائط */
      if (on(b, 'video') && it.video) {
        var go = it.link || it.url || '';
        return '<div class="sb-mapv sb-card"><video src="' + esc(it.video) + '" ' + (it.cover ? 'poster="' + esc(it.cover) + '" ' : '') + 'autoplay muted loop playsinline preload="metadata"></video>'
          + (go ? '<a class="sb-mapb" href="' + esc(go) + '" target="_blank" rel="noopener">' + ic('pin') + esc(tx(it.btn) || (L() === 'en' ? 'Open on the map' : 'افتحي الموقع على الخريطة')) + '</a>' : '') + '</div>';
      }
      return it.url ? '<div class="sb-embed sb-card"><iframe src="' + esc(it.url) + '" style="height:' + (parseInt(it.height, 10) || 480) + 'px" loading="lazy"></iframe></div>' : '';
    }).join('');
  }
};

/* نافذة الصور */
function lightbox(b, i) {
  var it = b.items[i]; if (!it) return;
  var o = document.createElement('div'); o.className = 'sb-lb';
  var cap = tx(it.caption), wa = on(b, 'wa') && waNum(b) ? waHref(b, u('ask') + ' ' + (cap || (tx(b.title) + ' ' + (i + 1))) + (it.img ? '\n' + abs(it.img) : '')) : '';
  o.innerHTML = '<div class="sb-lbin"><button type="button" class="sb-x" aria-label="' + u('close') + '">' + ic('x') + '</button>' + img(it.img) + (cap ? '<p>' + esc(cap) + '</p>' : '') +
    '<div class="sb-lbact">' + (wa ? '<a class="sb-wa" target="_blank" rel="noopener" href="' + esc(wa) + '">' + ic('wa') + '<span>' + u('order') + '</span></a>' : '') + (on(b, 'share') ? '<button type="button" class="sb-mini" data-s>' + ic('share') + '</button>' : '') + '</div></div>';
  o.onclick = function (e) { if (e.target === o || e.target.closest('.sb-x')) o.remove(); else if (e.target.closest('[data-s]')) shareLink(cap || tx(b.title), abs(it.img)) };
  document.body.appendChild(o);
}

/* حالة اللمس: السكون أولاً، وتنشط البطاقة عند اقتراب الإصبع وتعود عند الابتعاد */
function touchCalm(root) {
  var act = null, set = function (el) { if (act && act !== el) act.classList.remove('sb-act'); act = el; if (el) el.classList.add('sb-act') };
  root.addEventListener('pointerdown', function (e) { set(e.target.closest('.sb-card')) }, { passive: true });
  root.addEventListener('pointerover', function (e) { if (e.pointerType === 'mouse') set(e.target.closest('.sb-card')) });
  root.addEventListener('pointerleave', function () { set(null) });
  ['pointerup', 'pointercancel'].forEach(function (t) { root.addEventListener(t, function (e) { if (e.pointerType !== 'mouse') setTimeout(function () { set(null) }, 350) }, { passive: true }) });
  document.addEventListener('pointerdown', function (e) { if (!root.contains(e.target)) set(null) }, { passive: true });
}

function q(sel) {
  if (sel.slice(-5) === '@prev') { var e = document.querySelector(sel.slice(0, -5)); return e && e.previousElementSibling }
  return document.querySelector(sel);
}
var nodes = [];
function render() {
  nodes.forEach(function (n) { n.remove() }); nodes = [];
  Object.keys(NATIVE).forEach(function (k) { NATIVE[k].forEach(function (s) { var e = q(s); if (e) e.classList.toggle('sb-hidden', HIDE.indexOf(k) > -1) }) });
  var groups = {};
  LIST.forEach(function (b) { (groups[b.pos || 'end'] = groups[b.pos || 'end'] || []).push(b) });
  Object.keys(groups).forEach(function (pos) {
    var anchor = MOUNTS[pos] ? q(MOUNTS[pos]) : null, after = anchor;
    if (!anchor) { anchor = document.querySelector('footer') || null }
    groups[pos].forEach(function (b) {
      var R1 = R[b.type]; if (!R1) return;
      var sec = document.createElement('section'); sec.className = 'sb-sec sb-' + b.type; sec.id = 'sb-' + b.id;
      if (b.accent) sec.style.setProperty('--sb-acc', b.accent);
      sec.innerHTML = R1(b);
      sec.addEventListener('click', function (e) {
        var s = e.target.closest('[data-share]'), ps = e.target.closest('[data-pshare]'), g = e.target.closest('[data-lb]');
        if (s) { var it = b.items[+s.dataset.share]; shareLink(tx(it.caption) || tx(b.title), it.url) }
        else if (ps) { var p = b.items[+ps.dataset.pshare]; shareLink(tx(p.name), abs(p.img)) }
        else if (g) lightbox(b, +g.dataset.lb);
      });
      touchCalm(sec);
      if (after) { after.insertAdjacentElement('afterend', sec); after = sec }
      else if (anchor) anchor.insertAdjacentElement('beforebegin', sec);
      else document.body.appendChild(sec);
      nodes.push(sec);
    });
  });
}
var go = function () { render(); new MutationObserver(function () { render() }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }) };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
