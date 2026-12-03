/* =========================================================
   Mrs. Unwana Caleb Umah | 50th birthday invitation
   ALL the wording and settings live in CONFIG below.
   The code underneath never needs editing.
   ========================================================= */
const CONFIG = {
  // Your live web address, e.g. 'https://name.github.io/umah50/' (used in the WhatsApp share message).
  // Leave '' to use whatever address the page is opened from.
  siteUrl: 'https://gocportfolio.github.io/birthday/',

  celebrant: {
    title: 'Mrs',
    full: 'Mrs. Unwana Caleb Umah',
    display: 'Unwana',            // name shown in big letters
    initial: 'U',
    age: 50,
    line: "A woman of God's mercies, grace and a heart of gold."
  },
  theme: {
    tagline: "50 Years Of God's Mercy, Grace, Impact & His Faithfulness",
    hashtags: ['#50YearsOfMercy', '#Grace', '#Impact', '#Faithfulness', '#UnwanaUmah']
  },
  host: { sign: 'Mr. Caleb Umah' },

  // First-screen photo slider. Files live in assets/ (hs1.webp ...). pos = which part of the photo stays in view.
  hero: {
    interval: 5200,
    slides: [
      { src: 'hs1', w: 840, h: 1120, pos: '50% 6%', alt: 'Mrs. Unwana Caleb Umah smiling in a gold and white striped blouse in a green park' },
      { src: 'hs2', w: 840, h: 1120, pos: '50% 6%', alt: 'Mrs. Unwana Caleb Umah in a purple dress with beaded detail' },
      { src: 'hs3', w: 840, h: 1120, pos: '50% 8%', alt: 'Mrs. Unwana Caleb Umah in an Ankara outfit beside a garden balustrade' },
      { src: 'hs4', w: 720, h: 1080, pos: '45% 22%', alt: 'Close portrait of Mrs. Unwana Caleb Umah smiling in black' }
    ]
  },

  event: {
    startISO: '2026-12-10T15:00:00+01:00',   // Africa/Lagos (WAT, UTC+1)
    durationHours: 6,
    timeZone: 'Africa/Lagos',
    title: "Mrs. Unwana Caleb Umah's 50th Birthday Celebration",
    timeNote: 'Red carpet',
    rsvpDeadline: 'Wednesday, 9 December 2026'
  },

  venue: {
    name: 'Vinpy Hotels',
    address: 'No. 10, Udo Udoma Road',
    city: 'Uyo',
    mapQuery: 'Vinpy Hotels, No. 10 Udo Udoma Road, Uyo',
    mapsUrl: 'https://www.google.com/maps/place/Vinpy+Hotels/@5.0000446,7.946773,17z/data=!3m1!4b1!4m9!3m8!1s0x1067f92fbae52343:0xa7123f9f69805e9f!5m2!4m1!1i2!8m2!3d5.0000446!4d7.946773!16s%2Fg%2F11khs8jfqr?entry=ttu',
    lat: 5.0000446, lng: 7.946773,
    note: 'The venue opens at 3:00 PM for the red carpet.'
  },

  letter: {
    body: "With hearts full of gratitude, Mr. Caleb Umah and family warmly invite you to celebrate 50 years of God's mercy, grace, impact and faithfulness in the life of Mrs. Unwana Caleb Umah. Join us on {date} at {venue} for an afternoon of joy and celebration.",
    soft: 'An afternoon to spend with the people closest to her heart.'
  },

  // Programme. Items marked tbc are placeholders to confirm with the family.
  programme: [
    { time: '3:00 PM', title: 'Red Carpet', text: 'The doors open. Arrive, be received, and strike a pose on the red carpet.' },
    { time: '4:00 PM', title: 'Main Event', text: "The celebration of 50 years of God's mercy, grace and faithfulness begins." },
    { time: 'Evening', title: 'Dinner & Small Chops', text: 'Good food, good company and a table full of blessings.', tbc: true },
    { time: 'Late Evening', title: 'Cake & Toasts', text: 'We raise a glass and cut the cake together.', tbc: true },
    { time: '9:00 PM', title: 'Thanks & Farewell', text: 'With full hearts, we say thank you and send everyone home blessed.', tbc: true }
  ],

  // The journey. Only the family's own words are used. Add moments by copying a block.
  journey: {
    opening: "A young girl from a humble background, grew up in Port Harcourt, Rivers State, a God fearing child from youth that was devoted to the work of God in Evangelism and prayers as a life style. Always ready to help the less privileged around her.",
    moments: [
      { label: 'Where it began', title: 'Humble beginnings', text: 'A young girl from a humble background, who grew up in Port Harcourt, Rivers State.', photo: 'p04', caption: 'Mercy', tilt: -3 },
      { label: 'A life of devotion', title: 'Faith as a way of life', text: 'God fearing from her youth, devoted to the work of God in evangelism and prayer.', photo: 'p01', caption: 'Grace', tilt: 2.5 },
      { label: 'A heart for others', title: 'Always ready to help', text: 'Ever ready to help the less privileged around her.', photo: 'p02', caption: 'Impact', tilt: -2 }
    ],
    closing: "50 years of God's mercy, grace, impact and His faithfulness."
  },

  // Gallery: file ids live in assets/ (p03.webp full, p03-sm.webp thumbnail). w/h are the thumbnail size.
  gallery: [
    { id: 'p03', w: 480, h: 640, alt: 'Mrs. Unwana Caleb Umah smiling in a gold and white striped blouse', cap: 'Radiant in gold' },
    { id: 'p01', w: 480, h: 640, alt: 'Mrs. Unwana Caleb Umah in a purple dress with beaded detail', cap: 'Grace in purple' },
    { id: 'p05', w: 480, h: 720, alt: 'Close portrait of Mrs. Unwana Caleb Umah in black', cap: 'That smile' },
    { id: 'p04', w: 480, h: 640, alt: 'Mrs. Unwana Caleb Umah in an Ankara outfit beside a garden balustrade', cap: 'Garden elegance' },
    { id: 'p02', w: 480, h: 720, alt: 'Mrs. Unwana Caleb Umah standing by a green plant in a black dress', cap: 'Quietly confident' },
    { id: 'p07', w: 480, h: 640, alt: 'Mrs. Unwana Caleb Umah in a green and orange Ankara outfit', cap: 'Celebration in colour' },
    { id: 'p08', w: 480, h: 720, alt: 'Mrs. Unwana Caleb Umah seated at her desk with a laptop', cap: 'At her desk' },
    { id: 'p06', w: 480, h: 640, alt: 'Mrs. Unwana Caleb Umah in a striped blouse on a sunny afternoon', cap: 'Sunny afternoon' },
    { id: 'p09', w: 480, h: 999, alt: 'Mrs. Unwana Caleb Umah beaming in Ankara', cap: 'Joyful' },
    { id: 'p10', w: 480, h: 720, alt: 'Mrs. Unwana Caleb Umah at her desk, looking up from her laptop', cap: 'Poised' },
    { id: 'p11', w: 480, h: 1076, alt: 'Mrs. Unwana Caleb Umah smiling in a gold and white striped blouse', cap: 'Smiling always' },
    { id: 'p12', w: 480, h: 640, alt: 'Mrs. Unwana Caleb Umah in a white ruffled blouse with a gold necklace', cap: 'Heart of gold' },
    { id: 'p13', w: 480, h: 640, alt: 'Close portrait of Mrs. Unwana Caleb Umah in a white ruffled blouse and glasses', cap: 'Gentle grace' },
    { id: 'p14', w: 480, h: 640, alt: 'Mrs. Unwana Caleb Umah in a burnt orange top with a gold necklace', cap: 'Warm and bright' }
  ],

  dress: {
    caption: 'Gold, white & peach',
    note: 'Please keep to shades of gold, white and peach.',
    swatches: [
      { name: 'Gold', hex: '#C9A24B' },
      { name: 'White', hex: '#FFFDF8' },
      { name: 'Peach', hex: '#F4C6A4' }
    ]
  },

  wishes: { enabled: true, intro: 'Write a short message for Mrs. Unwana Caleb Umah. It goes straight to her.' },

  rsvp: {
    endpoint: 'https://script.google.com/macros/s/AKfycbwTqqv-Wzcf-JwdBeTjLQC-8g1KR5_CgdjifFVIKXT4cfz64vJwrHW8NA5j14urksLrqg/exec',            // paste your Google Apps Script Web App URL here (see README)
    callNumber: '08036737296',
    whatsapp: '2348036737296',   // international format, no +
    contactName: 'Mr. Caleb Umah',
    maxGuests: 10
  },

  gifts: { type: 'none', title: 'On wishes', message: '', bank: '', accountName: '', accountNumber: '', url: '' }, // type: none | cash | wishlist | donation

  group: { link: '' },       // WhatsApp group invite link; the block stays hidden when empty

  faq: [
    { q: 'When does the venue open?', a: 'The venue opens at 3:00 PM for the red carpet. The main event starts at 4:00 PM.' },
    { q: 'What should I wear?', a: 'Please dress elegantly, in shades of gold, white and peach.' },
    { q: 'Is this an open invitation?', a: 'No. This is a private celebration by invitation, and a guest list is in use. Kindly RSVP by Wednesday, 9 December 2026.' },
    { q: 'Where can I park?', a: 'For parking and arrival guidance, please call or WhatsApp Mr. Caleb Umah on 08036737296.' },
    { q: 'Who do I contact?', a: 'Mr. Caleb Umah is the contact person. Call or WhatsApp 08036737296.' }
  ],

  vendors: [
    { role: 'Event Planner', name: 'Andee Signature' },
    { role: 'MC / Host', name: 'Spinosky' },
    { role: 'Caterer', name: 'Sweet Fingers Bite Catering Service' },
    { role: 'Small Chops & Snacks', name: 'Family Chops' },
    { role: 'Cake & Dessert', name: "La'Creme Confectionery" },
    { role: 'Photography & Video', name: 'Andee Signature' },
    { role: 'Video', name: 'MultiDGital' },
    { role: 'Fashion Designer', name: 'Goldenpace Fashion Mall' },
    { role: 'Website Developer', name: 'G.O.C | BrandStrategist' }
  ],

  footer: { thanks: "We can't wait to celebrate with you.", photoCredit: 'Photography: Andee Signature' },
  share: { text: "You are invited to celebrate 50 Years of God's Mercy with Mrs. Unwana Caleb Umah. {date}, {time}, {venue}." },

  music: { src: 'assets/music.mp3', volume: 0.5, storageKey: 'umah50-muted' },

  // switch any section off with false
  sections: { hero: true, letter: true, calendar: true, venue: true, programme: true, journey: true, gallery: true,
              dress: true, wishes: true, rsvp: true, gifts: false, faq: true, group: true, vendors: true, footer: true }
};

/* =========================================================
   APP CODE (no need to edit below)
   ========================================================= */
(() => {
'use strict';
document.documentElement.classList.add('js');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const qs = new URLSearchParams(location.search);
const C = CONFIG;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- dates (all in the event time zone) ---------- */
const start = new Date(C.event.startISO);
const end = new Date(start.getTime() + C.event.durationHours * 3600e3);
const tz = C.event.timeZone;
const parts = (d, o) => Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: tz, ...o }).formatToParts(d).map(p => [p.type, p.value]));
const dp = parts(start, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const dps = parts(start, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const tp = parts(start, { hour: 'numeric', minute: '2-digit', hour12: true });
const ordinal = n => { const v = n % 100; return n + (['th', 'st', 'nd', 'rd'][(v - 20) % 10] || ['th', 'st', 'nd', 'rd'][v] || 'th'); };
const dateLong = `${dp.weekday}, ${dp.day} ${dp.month} ${dp.year}`;
const dateShort = `${dps.weekday}, ${dps.day} ${dps.month} ${dps.year}`;
const timeLabel = `${tp.hour}:${tp.minute} ${tp.dayPeriod.toUpperCase()}`;
const addrFull = `${C.venue.address}${C.venue.city ? ', ' + C.venue.city : ''}`;
const siteUrl = () => (C.siteUrl && C.siteUrl.trim()) || (location.origin + location.pathname);
const fill = s => s.replace('{date}', dateLong).replace('{time}', timeLabel).replace('{venue}', C.venue.name);

const view = {
  celebrant: C.celebrant, theme: C.theme, host: C.host, footer: C.footer, dress: C.dress, gifts: C.gifts,
  event: { ...C.event, dateLong, dateShort, dateCompact: `${dps.day} ${dps.month} ${dps.year}`, timeLabel, weekday: dp.weekday },
  venue: { ...C.venue, addressFull: addrFull },
  letter: C.letter, wishes: C.wishes
};
$$('[data-cfg]').forEach(n => {
  const v = n.dataset.cfg.split('.').reduce((o, k) => (o == null ? o : o[k]), view);
  if (v != null && v !== '') n.textContent = v; else if (v === '') n.remove();
});

/* big first letter on gold headings (kept inside the padded gold box so tall script letters are never cut) */
$$('.sec-title .gold-text,.hero-name .gold-text,.intro-title .gold-text').forEach(n => { const t = n.textContent.trim(); if (t) n.innerHTML = '<span class="cap">' + esc(t[0]) + '</span>' + esc(t.slice(1)); });

/* ---------- sections on / off ---------- */
$$('[data-section]').forEach(n => { if (C.sections[n.dataset.section] === false) n.remove(); });
if (C.sections.gifts && C.gifts.type !== 'none') { const g = $('#gifts'); if (g) g.hidden = false; }
if (C.sections.group && C.group.link) { const g = $('#group'); if (g) { g.hidden = false; $('#groupBtn').href = C.group.link; } }

/* ---------- small helpers ---------- */
const toastEl = $('#toast'); let toastT;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2600); }
const pad = n => String(n).padStart(2, '0');
const utc = d => d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + 'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + 'Z';
const calDesc = () => `${C.theme.tagline}\n${C.celebrant.full}\n${C.venue.note}\nRSVP: ${C.rsvp.callNumber}`;
const gcalUrl = () => 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(C.event.title) + '&dates=' + utc(start) + '/' + utc(end) + '&details=' + encodeURIComponent(calDesc()) + '&location=' + encodeURIComponent(C.venue.name + ', ' + addrFull);
const icsText = () => {
  const ics = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Umah50//Invitation//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
    'UID:umah50-' + utc(start) + '@invitation', 'DTSTAMP:' + utc(new Date()), 'DTSTART:' + utc(start), 'DTEND:' + utc(end),
    'SUMMARY:' + ics(C.event.title), 'DESCRIPTION:' + ics(calDesc()), 'LOCATION:' + ics(C.venue.name + ', ' + addrFull),
    'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Tomorrow: ' + ics(C.event.title), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
};
function downloadIcs() {
  const blob = new Blob([icsText()], { type: 'text/calendar;charset=utf-8' });
  const a = el('a'); a.href = URL.createObjectURL(blob); a.download = 'unwana-umah-50th-birthday.ics';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const mapsLink = () => C.venue.mapsUrl || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(C.venue.mapQuery);
const dirLink = () => 'https://www.google.com/maps/dir/?api=1&destination=' + (C.venue.lat != null ? C.venue.lat + ',' + C.venue.lng : encodeURIComponent(C.venue.mapQuery));

/* ---------- build content ---------- */
const tagHtml = C.theme.hashtags.map(h => `<li>${esc(h)}</li>`).join('');
$('#tagList') && ($('#tagList').innerHTML = tagHtml);
$('#footTags') && ($('#footTags').innerHTML = tagHtml);
$('#letterBody') && ($('#letterBody').textContent = fill(C.letter.body));
$('#rsvpIntro') && ($('#rsvpIntro').textContent = `Kindly let us know if you will be joining us by ${C.event.rsvpDeadline}. Your reply goes to ${C.rsvp.contactName}.`);
$('#photoCredit') && ($('#photoCredit').textContent = C.footer.photoCredit || '');
if ($('#gcalBtn')) $('#gcalBtn').href = gcalUrl();
$('#icsBtn') && $('#icsBtn').addEventListener('click', downloadIcs);
if ($('#mapBtn')) { $('#mapBtn').href = mapsLink(); $('#dirBtn').href = dirLink(); }
if ($('#callRsvp')) $('#callRsvp').href = 'tel:+' + ('234' + C.rsvp.callNumber.replace(/^0/, '').replace(/\D/g, ''));
if ($('#waRsvp')) $('#waRsvp').href = `https://wa.me/${C.rsvp.whatsapp}?text=` + encodeURIComponent(`Hello ${C.rsvp.contactName}, I would like to RSVP for ${C.celebrant.full}'s 50th birthday celebration on ${dateLong}. My name is: `);
if ($('#shareBtn')) $('#shareBtn').href = 'https://wa.me/?text=' + encodeURIComponent(fill(C.share.text) + ' ' + siteUrl());
$('#swatches') && ($('#swatches').innerHTML = C.dress.swatches.map(s => `<li><i style="background:${esc(s.hex)}"></i>${esc(s.name)}</li>`).join(''));

/* calendar month */
(function () {
  const g = $('#calGrid'); if (!g) return;
  const y = +dp.year, day = +dp.day;
  const m = new Intl.DateTimeFormat('en-US', { timeZone: tz, month: 'numeric' }).format(start) - 1;
  const first = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7;   // Monday first
  const dim = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  let h = `<p class="cal-head script gold-text" style="font-family:var(--script);font-style:normal;font-size:2.2rem">${dp.month} ${dp.year}</p><div class="cal-grid" role="grid">`;
  ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach(d => h += `<b aria-hidden="true">${d}</b>`);
  for (let i = 0; i < first; i++) h += '<span></span>';
  for (let d = 1; d <= dim; d++) {
    h += d === day
      ? `<span class="on" aria-label="${dateLong}, the day of the celebration"><svg class="cal-heart" viewBox="0 0 60 60" aria-hidden="true"><path class="hf" d="M30 49C14 38 10 29 12 22c2-8 13-9 18-2 5-7 16-6 18 2 2 7-2 16-18 27z"/><path class="hl" pathLength="1" d="M30 51C12 39 7 29 10 20c3-9 15-10 20-3 5-7 17-6 20 3 3 9-2 19-20 31 M33 53c4-2 5-4 5-6"/></svg>${d}</span>`
      : `<span>${d}</span>`;
  }
  g.innerHTML = h + '</div>';
})();

/* programme */
(function () {
  const ol = $('#tlList'); if (!ol) return;
  ol.innerHTML = C.programme.map(p => `<li class="tl-item reveal"><span class="tl-time">${esc(p.time)}</span><span class="tl-title">${esc(p.title)}</span><p class="tl-text">${esc(p.text)}</p></li>`).join('');
})();

/* journey */
(function () {
  const o = $('#journeyOpen'); if (!o) return;
  o.textContent = C.journey.opening;
  $('#journeyClose').textContent = C.journey.closing;
  $('#moments').innerHTML = C.journey.moments.map((m, i) => {
    const g = C.gallery.find(x => x.id === m.photo) || { w: 480, h: 640 };
    return `<article class="moment reveal"><figure class="polaroid" style="--r:${m.tilt || 0}deg"><span class="tape" aria-hidden="true"></span><img src="assets/${m.photo}-sm.webp" width="${g.w}" height="${g.h}" alt="${esc((g.alt) || m.title)}" loading="lazy"><figcaption class="script">${esc(m.caption || '')}</figcaption></figure><div><p class="label">${esc(m.label)}</p><h3>${esc(m.title)}</h3><p>${esc(m.text)}</p></div></article>`;
  }).join('');
})();

/* gallery + lightbox */
(function () {
  const mas = $('#masonry'); if (!mas) return;
  mas.innerHTML = C.gallery.map((g, i) => `<button class="g-item reveal" type="button" data-i="${i}" aria-label="Open photo ${i + 1} of ${C.gallery.length}: ${esc(g.cap)}"><img src="assets/${g.id}-sm.webp" width="${g.w}" height="${g.h}" alt="${esc(g.alt)}" loading="lazy"></button>`).join('');
  const lb = $('#lightbox'), img = $('#lbImg'), cap = $('#lbCap'), cnt = $('#lbCount'); let cur = 0, opener = null, tx = 0;
  const show = i => { cur = (i + C.gallery.length) % C.gallery.length; const g = C.gallery[cur]; img.src = `assets/${g.id}.webp`; img.alt = g.alt; cap.textContent = g.cap; cnt.textContent = `${cur + 1} / ${C.gallery.length}`; };
  const open = (i, from) => { opener = from; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('#page').inert = true; $('#lbClose').focus(); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; $('#page').inert = false; opener && opener.focus(); };
  mas.addEventListener('click', e => { const b = e.target.closest('.g-item'); if (b) open(+b.dataset.i, b); });
  $('#lbClose').onclick = close; $('#lbPrev').onclick = () => show(cur - 1); $('#lbNext').onclick = () => show(cur + 1);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  lb.addEventListener('touchstart', e => { tx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); }, { passive: true });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') show(cur - 1); else if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === 'Tab') { const f = $$('button', lb); const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  });
})();

/* FAQ */
(function () {
  const f = $('#faqList'); if (!f) return;
  f.innerHTML = C.faq.map((x, i) => `<h3 style="margin:0"><button class="faq-q" type="button" id="fq${i}" aria-expanded="false" aria-controls="fa${i}">${esc(x.q)}</button></h3><div class="faq-a" id="fa${i}" role="region" aria-labelledby="fq${i}"><p>${esc(x.a)}</p></div>`).join('');
  f.addEventListener('click', e => {
    const b = e.target.closest('.faq-q'); if (!b) return;
    const open = b.getAttribute('aria-expanded') === 'true';
    $$('.faq-q', f).forEach(o => { o.setAttribute('aria-expanded', 'false'); $('#' + o.getAttribute('aria-controls')).style.height = '0px'; });
    if (!open) { b.setAttribute('aria-expanded', 'true'); const p = $('#' + b.getAttribute('aria-controls')); p.style.height = p.scrollHeight + 'px'; }
  });
})();

/* vendors */
$('#vendorList') && ($('#vendorList').innerHTML = C.vendors.map(v => `<div><dt>${esc(v.role)}</dt><dd>${esc(v.name)}</dd></div>`).join(''));

/* gifts (off by default) */
(function () {
  const b = $('#giftBody'); if (!b || !C.sections.gifts) return; const g = C.gifts;
  if (g.type === 'cash') {
    b.innerHTML = `<div class="paper-wrap"><div class="paper"><p class="label">${esc(g.bank)}</p><p><b>${esc(g.accountName)}</b></p><p class="script gold-text big-s">${esc(g.accountNumber)}</p><button class="btn" id="copyAcc" type="button">Copy account number</button></div></div>`;
    $('#copyAcc').onclick = async () => {
      try { await navigator.clipboard.writeText(g.accountNumber); } catch (e) { const t = el('textarea'); t.value = g.accountNumber; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (_) {} t.remove(); }
      toast('Account number copied');
    };
  } else if (g.url) b.innerHTML = `<a class="btn" href="${esc(g.url)}" target="_blank" rel="noopener">${g.type === 'wishlist' ? 'View wishlist' : 'Give'}</a>`;
})();

/* ---------- countdown ---------- */
(function () {
  const box = $('#countdown'); if (!box) return;
  const nodes = { d: $('[data-u=d]'), h: $('[data-u=h]'), m: $('[data-u=m]'), s: $('[data-u=s]') };
  const set = (k, v) => { if (nodes[k].textContent !== v) { nodes[k].textContent = v; if (!reduce) { nodes[k].classList.remove('flip'); void nodes[k].offsetWidth; nodes[k].classList.add('flip'); } } };
  const tick = () => {
    let ms = start - Date.now();
    if (ms <= 0) { box.hidden = true; $('#countLabel').hidden = true; $('#happyMsg').hidden = false; return; }
    const s = Math.floor(ms / 1000);
    set('d', pad(Math.floor(s / 86400))); set('h', pad(Math.floor(s % 86400 / 3600))); set('m', pad(Math.floor(s % 3600 / 60))); set('s', pad(s % 60));
  };
  tick(); setInterval(tick, 1000);
})();

/* ---------- timeline winding line ---------- */
const tl = (() => {
  const wrap = $('#timeline'), svg = $('#tlSvg'), path = $('#tlPath'), ghost = $('#tlGhost'), items = $$('.tl-item');
  if (!wrap || !items.length) return { update() {} };
  let len = 0;
  const layout = () => {
    const W = wrap.clientWidth, H = wrap.clientHeight, wide = innerWidth >= 900, wr = wrap.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const pts = [{ x: W * .5, y: 0 }];
    items.forEach((it, i) => {
      const r = it.getBoundingClientRect(), cy = r.top - wr.top + r.height / 2, right = i % 2 === 1;
      pts.push({ x: wide ? W * (right ? .47 : .53) : W * (right ? .12 : .88), y: cy });
    });
    pts.push({ x: W * .5, y: H });
    // smooth S-curves: each segment leaves and arrives vertically, so the line glides without loops
    let d = `M${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i - 1], q = pts[i], my = (p.y + q.y) / 2;
      d += ` C${p.x} ${my} ${q.x} ${my} ${q.x} ${q.y}`;
    }
    path.setAttribute('d', d); ghost.setAttribute('d', d);
    len = path.getTotalLength(); path.style.strokeDasharray = len;
    update();
  };
  const update = () => {
    if (!len) return;
    if (reduce) { path.style.strokeDashoffset = 0; return; }
    const r = wrap.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .72 - r.top) / r.height));
    path.style.strokeDashoffset = len * (1 - p);
  };
  addEventListener('resize', () => { clearTimeout(layout.t); layout.t = setTimeout(layout, 150); });
  addEventListener('load', layout); if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
  return { update, layout };
})();

/* ---------- confetti / sparkles ---------- */
const layer = $('#confetti');
function burst(x, y, n = 16) {
  if (reduce) return;
  const cols = ['#E8CF8F', '#C9A24B', '#F4C6A4', '#FBEBB5', '#ffffff', '#E6A27C'];
  for (let i = 0; i < n; i++) {
    const p = el('i', 'conf'); p.style.background = cols[i % cols.length]; if (i % 3 === 0) p.style.borderRadius = '50%'; layer.appendChild(p);
    const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 130, dx = Math.cos(a) * v, dy = Math.sin(a) * v - 60;
    p.animate([{ transform: `translate(${x}px,${y}px) rotate(0deg)`, opacity: 1 }, { transform: `translate(${x + dx}px,${y + dy + 150}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }],
      { duration: 900 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => p.remove();
  }
}
function celebrate(gentle) {
  if (reduce) return;
  const W = innerWidth, H = innerHeight;
  [[.2, .34], [.5, .26], [.8, .34], [.35, .6], [.65, .6]].slice(0, gentle ? 2 : 5).forEach((p, i) => setTimeout(() => burst(W * p[0], H * p[1], gentle ? 20 : 38), i * 230));
  try { navigator.vibrate && navigator.vibrate(gentle ? 20 : [40, 40, 60]); } catch (e) {}
  if (gentle) return;
  const cols = ['#E8CF8F', '#C9A24B', '#F4C6A4', '#FBEBB5', '#ffffff', '#E6A27C'];
  for (let i = 0; i < 90; i++) {
    const p = el('i', 'conf'), w = 6 + Math.random() * 7; p.style.cssText = `width:${w}px;height:${w * (Math.random() > .5 ? 1 : 1.8)}px;background:${cols[i % cols.length]};${i % 4 === 0 ? 'border-radius:50%' : ''}`; layer.appendChild(p);
    const x = Math.random() * W, sway = (Math.random() - .5) * 140;
    p.animate([{ transform: `translate(${x}px,-30px) rotate(0deg)`, opacity: 1 }, { transform: `translate(${x + sway}px,${H * .5}px) rotate(${Math.random() * 360}deg)`, opacity: 1, offset: .55 }, { transform: `translate(${x + sway * 1.4}px,${H + 30}px) rotate(${360 + Math.random() * 360}deg)`, opacity: .9 }],
      { duration: 2400 + Math.random() * 1800, delay: Math.random() * 1000, easing: 'cubic-bezier(.3,.2,.6,1)', fill: 'backwards' }).onfinish = () => p.remove();
  }
}
$$('.art').forEach(a => {
  const kind = a.dataset.art;
  const act = () => {
    a.classList.remove('poke'); void a.offsetWidth; a.classList.add('poke'); setTimeout(() => a.classList.remove('poke'), 1900);
    const r = a.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height * .4, kind === 'cake' ? 34 : 16);
    if (kind === 'cake') { const b = $('#cakeBubble'); b.classList.remove('show'); void b.offsetWidth; b.classList.add('show'); }
  };
  a.addEventListener('click', act);
  a.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
});
// baubles also swing when the pointer passes over them
$$('.bauble-art').forEach(a => a.addEventListener('pointerenter', () => { a.classList.remove('poke'); void a.offsetWidth; a.classList.add('poke'); setTimeout(() => a.classList.remove('poke'), 1900); }));

/* gentle parallax on the floating pieces */
const pars = $$('.art-wrap[data-par]');
const parallax = () => pars.forEach(w => { const pr = w.parentElement.getBoundingClientRect(); const v = Math.max(-70, Math.min(70, (pr.top + pr.height / 2 - innerHeight / 2) * parseFloat(w.dataset.par))); w.style.setProperty('--py', v.toFixed(1) + 'px'); });
let ticking = false;
addEventListener('scroll', () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; if (!reduce) parallax(); tl.update(); }); }, { passive: true });

/* ---------- hero photo slider ---------- */
const hero = (() => {
  const box = $('#hsSlides'), dots = $('#hsDots'), slider = $('#heroSlider'); if (!box) return { start() {} };
  const S = C.hero.slides; let cur = 0, timer = null, paused = false, started = false;
  const tag = $('#heroTag'); if (tag) tag.textContent = C.theme.hashtags[0];
  box.innerHTML = S.map((s, i) => `<div class="hs-slide" style="--pos:${esc(s.pos)}" aria-hidden="true"><img data-src="assets/${esc(s.src)}.webp" width="${s.w}" height="${s.h}" alt="${esc(s.alt)}"></div>`).join('');
  dots.innerHTML = S.map((s, i) => `<button class="hs-dot" type="button" aria-label="Show photo ${i + 1} of ${S.length}"></button>`).join('');
  const slides = $$('.hs-slide', box), btns = $$('.hs-dot', dots);
  const show = i => { cur = (i + S.length) % S.length; slides.forEach((s, k) => { s.classList.toggle('on', k === cur); s.setAttribute('aria-hidden', k === cur ? 'false' : 'true'); }); btns.forEach((b, k) => b.setAttribute('aria-current', k === cur ? 'true' : 'false')); };
  const play = () => { clearInterval(timer); if (reduce || !started) return; timer = setInterval(() => { if (!paused && !document.hidden) show(cur + 1); }, C.hero.interval); };
  btns.forEach((b, i) => b.addEventListener('click', () => { show(i); play(); }));
  let x0 = null;
  slider.addEventListener('pointerdown', e => { x0 = e.clientX; paused = true; });
  slider.addEventListener('pointerup', e => { if (x0 != null && Math.abs(e.clientX - x0) > 40) { show(cur + (e.clientX < x0 ? 1 : -1)); play(); } x0 = null; paused = false; });
  slider.addEventListener('pointercancel', () => { x0 = null; paused = false; });
  $('#hero').addEventListener('mouseenter', () => { paused = true; }); $('#hero').addEventListener('mouseleave', () => { paused = false; });
  show(0); slides[0].classList.remove('on'); btns[0].setAttribute('aria-current', 'true');
  return { start() { started = true; slides[0].classList.add('on'); play(); } };
})();

/* ---------- RSVP + wishes ---------- */
const guest = (qs.get('guest') || '').trim().slice(0, 60);
if (guest) { const n = $('#rName'); if (n) n.value = guest; const w = $('#wName'); if (w) w.value = guest; }
async function send(payload) {
  if (!C.rsvp.endpoint) return { ok: false, noEndpoint: true };
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 15000);
  try {
    await fetch(C.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ ...payload, page: location.href.split('?')[0], sentAt: new Date().toISOString() }), signal: ctl.signal });
    return { ok: true };
  } catch (e) { return { ok: false }; } finally { clearTimeout(t); }
}
const setErr = (input, id, msg) => { const p = $('#' + id); p.textContent = msg || ''; if (input) { if (msg) { input.setAttribute('aria-invalid', 'true'); } else input.removeAttribute('aria-invalid'); } return !msg; };
const fallbackMsg = `Online replies are not switched on yet. Please tap "RSVP on WhatsApp" or call ${C.rsvp.callNumber}.`;

(function () {
  const f = $('#rsvpForm'); if (!f) return;
  const guestsField = $('#guestsField'), gi = $('#rGuests'), status = $('#rsvpStatus');
  $$('[data-step]', f).forEach(b => b.addEventListener('click', () => { gi.value = Math.min(C.rsvp.maxGuests, Math.max(1, (+gi.value || 1) + +b.dataset.step)); }));
  gi.max = C.rsvp.maxGuests;
  f.addEventListener('change', e => { if (e.target.name === 'attending') { guestsField.hidden = e.target.value !== 'Joyfully accept'; setErr(null, 'rAttErr', ''); } });
  f.addEventListener('submit', async e => {
    e.preventDefault(); status.textContent = '';
    const d = Object.fromEntries(new FormData(f));
    const phoneOk = /^[+\d][\d\s()-]{6,18}$/.test((d.phone || '').trim());
    const ok = [setErr($('#rName'), 'rNameErr', (d.name || '').trim().length < 2 ? 'Please enter your full name.' : ''),
      setErr($('#rPhone'), 'rPhoneErr', phoneOk ? '' : 'Please enter a valid phone number.'),
      setErr(null, 'rAttErr', d.attending ? '' : 'Please choose one option.')].every(Boolean);
    if (!ok) { (f.querySelector('[aria-invalid="true"]') || f.querySelector('.radio input')).focus(); return; }
    if (d.website) { done(d); return; }   // honeypot: pretend success
    const btn = $('#rsvpBtn'); btn.disabled = true; btn.textContent = 'Sending...';
    const r = await send({ kind: 'rsvp', name: d.name.trim(), phone: d.phone.trim(), attending: d.attending, guests: d.attending === 'Joyfully accept' ? +d.guests || 1 : 0, dietary: (d.dietary || '').trim(), message: (d.message || '').trim() });
    btn.disabled = false; btn.textContent = 'Send my RSVP';
    if (r.ok) done(d); else status.textContent = r.noEndpoint ? fallbackMsg : 'We could not send that. Please check your connection and try again, or use WhatsApp.';
  });
  function done(d) {
    const first = d.name.trim().split(/\s+/)[0], yes = d.attending === 'Joyfully accept';
    f.hidden = true; const box = $('#rsvpDone'); box.hidden = false;
    $('#doneTitle').textContent = yes ? `See you there, ${first}!` : `We will miss you, ${first}`;
    $('#doneText').textContent = yes ? `${dateLong}, ${timeLabel} at ${C.venue.name}.` : 'Thank you for letting us know. You will be in our hearts.';
    const b = $('#doneCal'); b.hidden = !yes; b.onclick = downloadIcs;
    celebrate(!yes);
    box.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }
})();

(function () {
  const f = $('#wishForm'); if (!f) return; const status = $('#wishStatus');
  f.addEventListener('submit', async e => {
    e.preventDefault(); status.textContent = '';
    const d = Object.fromEntries(new FormData(f));
    const ok = [setErr($('#wName'), 'wNameErr', (d.name || '').trim().length < 2 ? 'Please enter your name.' : ''),
      setErr($('#wMsg'), 'wMsgErr', (d.wishes || '').trim().length < 3 ? 'Please write a short message.' : '')].every(Boolean);
    if (!ok) { f.querySelector('[aria-invalid="true"]').focus(); return; }
    const btn = $('#wishBtn');
    let r = { ok: true };
    if (!d.website) { btn.disabled = true; btn.textContent = 'Sending...'; r = await send({ kind: 'wish', name: d.name.trim(), wishes: d.wishes.trim() }); btn.disabled = false; btn.textContent = 'Send my wish'; }
    if (!r.ok) { status.textContent = r.noEndpoint ? 'Online wishes are not switched on yet. Please send your message on WhatsApp instead.' : 'We could not send that. Please try again.'; return; }
    f.hidden = true; $('#wishThanks').hidden = false;
    $('#wishThanksTitle').textContent = `Thank you, ${d.name.trim().split(/\s+/)[0]}`;
    $('#wishThanksText').textContent = d.wishes.trim();
    celebrate(false);
  });
})();

/* ---------- reveal on scroll + count-up ---------- */
function startReveals() {
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window) || reduce) { items.forEach(i => i.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('#hero .reveal').forEach((n, i) => n.style.transitionDelay = (i * .12) + 's');
  items.forEach(i => io.observe(i));
}
function countUp() {
  const n = $('#ageNum'); if (!n) return; const to = C.celebrant.age;
  if (reduce) { n.textContent = to; return; }
  const t0 = performance.now(), dur = 1800;
  const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); n.textContent = Math.max(1, Math.round(to * e)); if (p < 1) requestAnimationFrame(step); };
  n.textContent = 1; requestAnimationFrame(step);
}

/* ---------- music ---------- */
const audio = $('#bgm'), mbtn = $('#musicBtn'); let wasPlaying = false, fadeT;
audio.src = C.music.src;
const setBtn = on => { mbtn.setAttribute('aria-pressed', on ? 'true' : 'false'); mbtn.setAttribute('aria-label', on ? 'Turn music off' : 'Turn music on'); };
function fadeTo(v, ms, then) { clearInterval(fadeT); const from = audio.volume, steps = 20, dt = ms / steps; let i = 0; fadeT = setInterval(() => { i++; audio.volume = Math.max(0, Math.min(1, from + (v - from) * i / steps)); if (i >= steps) { clearInterval(fadeT); then && then(); } }, dt); }
function playMusic() { audio.volume = 0; const p = audio.play(); const go = () => { setBtn(true); fadeTo(C.music.volume, 2200); }; if (p && p.then) p.then(go).catch(() => setBtn(false)); else go(); }
function startMusic() { if (store.get(C.music.storageKey) === '1') { setBtn(false); return; } playMusic(); }
mbtn.addEventListener('click', () => {
  if (audio.paused) { store.set(C.music.storageKey, '0'); playMusic(); }
  else { store.set(C.music.storageKey, '1'); fadeTo(0, 400, () => audio.pause()); setBtn(false); }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) { wasPlaying = !audio.paused; audio.pause(); } else if (wasPlaying) { audio.play().catch(() => {}); } });
mbtn.hidden = false;

/* ---------- wax seal shape ---------- */
(function () {
  const cx = 50, cy = 50, n = 14; let d = '';
  for (let i = 0; i <= 120; i++) {
    const a = i / 120 * Math.PI * 2, r = 44 + Math.sin(a * n) * 2.6 + Math.sin(a * 5 + 1) * 1.6;
    d += (i ? 'L' : 'M') + (cx + Math.cos(a) * r).toFixed(2) + ' ' + (cy + Math.sin(a) * r).toFixed(2);
  }
  $$('.wax-path').forEach(p => p.setAttribute('d', d + 'Z'));
  $$('.seal-letter').forEach(t => t.textContent = C.celebrant.initial);
})();

/* ---------- deferred (heavier) pictures load after the first tap ---------- */
function loadDeferred() { $$('img[data-src]').forEach(i => { i.src = i.dataset.src; i.removeAttribute('data-src'); }); }
setTimeout(loadDeferred, 9000);

/* ---------- envelope intro ---------- */
const intro = $('#intro'), page = $('#page'); let opened = false, finished = false; const timers = []; const T = (ms, fn) => timers.push(setTimeout(fn, ms));
if (qs.has('og')) document.body.classList.add('og');
if (guest) { const g = $('#introGuest'); g.hidden = false; g.textContent = `Dear ${guest},`; }

function finish() {
  if (finished) return; finished = true; timers.forEach(clearTimeout);
  intro.remove(); document.body.classList.remove('intro-on'); page.inert = false; page.removeAttribute('inert');
  window.scrollTo(0, 0);
  hero.start(); startReveals(); countUp(); if (!reduce) parallax(); tl.layout && tl.layout();
  const m = $('#main'); m && m.focus({ preventScroll: true });
}
function fadeOut(ms) { return intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: 'ease', fill: 'forwards' }).finished.catch(() => {}); }
function spark(x, y, n) {
  const L = $('#sparkLayer'), r = L.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'spark'); s.innerHTML = '<use href="#star"/>'; L.appendChild(s);
    const a = Math.PI * 2 * i / n + Math.random() * .4, v = 50 + Math.random() * 110, sc = .5 + Math.random() * 1.3;
    s.animate([{ transform: `translate(${x - r.left}px,${y - r.top}px) scale(.2)`, opacity: 1 }, { transform: `translate(${x - r.left + Math.cos(a) * v}px,${y - r.top + Math.sin(a) * v}px) scale(${sc}) rotate(90deg)`, opacity: 0 }], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => s.remove();
  }
}
function openSequence() {
  if (opened) return; opened = true; startMusic(); loadDeferred();
  const seal = $('#seal'), sr = seal.getBoundingClientRect(); seal.disabled = true; seal.classList.add('cracked');
  $('#introHint').style.visibility = 'hidden'; $('#skipBtn').hidden = true;
  if (reduce) { fadeOut(450).then(finish); return; }
  const cover = $('#cover'), env = $('#env3d'), flap = $('#envFlap'), card = $('#envCard');
  const cs = getComputedStyle(cover).transform; cover.style.animation = 'none'; cover.style.transform = cs === 'none' ? '' : cs;
  const A = (n, k, o) => n.animate(k, { fill: 'forwards', ...o });
  A(seal, [{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: 'translate(-50%,-50%) scale(.86)' }, { transform: 'translate(-50%,-50%) scale(1)' }], { duration: 240 });
  A($('.seal-half.a'), [{ transform: 'none', opacity: 1 }, { transform: 'translate(-80%,40%) rotate(-30deg)', opacity: 0 }], { duration: 700, delay: 200, easing: 'cubic-bezier(.3,.1,.6,1)' });
  A($('.seal-half.b'), [{ transform: 'none', opacity: 1 }, { transform: 'translate(80%,46%) rotate(28deg)', opacity: 0 }], { duration: 700, delay: 200, easing: 'cubic-bezier(.3,.1,.6,1)' });
  spark(sr.left + sr.width / 2, sr.top + sr.height / 2, 18);
  A($('#coverImg'), [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(7%) scale(1.04)' }], { duration: 800, delay: 350, easing: 'ease-in' });
  A(env, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, delay: 350 });
  // flap opens in 3D
  T(1000, () => { A(flap, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }], { duration: 800, easing: 'ease-in-out' }); T(400, () => { flap.style.zIndex = 1; }); });
  // photo slides out of the envelope
  T(1850, () => {
    const slide = card.offsetHeight * .74;
    A(card, [{ transform: 'translateY(0)' }, { transform: `translateY(${-slide}px)` }], { duration: 750, easing: 'cubic-bezier(.3,.8,.3,1)' });
    card.dataset.slide = slide;
  });
  // photo scales to fill the screen, envelope drops away
  T(2700, () => {
    const slide = +card.dataset.slide || 0, r = card.getBoundingClientRect();
    const s = Math.min(innerWidth * .94 / r.width, innerHeight * .8 / r.height);
    const dx = innerWidth / 2 - (r.left + r.width / 2), dy = innerHeight / 2 - (r.top + r.height / 2);
    card.style.zIndex = 20;
    A(card, [{ transform: `translateY(${-slide}px)` }, { transform: `translate(${dx}px,${dy - slide}px) scale(${s})` }], { duration: 950, easing: 'cubic-bezier(.22,.8,.2,1)' });
    $$('.env-back,.env-front,.env-flap').forEach(n => A(n, [{ translate: '0 0', opacity: 1 }, { translate: '0 38vh', opacity: 0 }], { duration: 800, easing: 'ease-in' }));
    A($('#introTitle'), [{ opacity: 1 }, { opacity: 0 }], { duration: 500 });
    $('#introGuest').style.visibility = 'hidden';
  });
  T(3750, () => fadeOut(650).then(finish));
}
function skipIntro() { if (opened) { if (!finished) { timers.forEach(clearTimeout); fadeOut(250).then(finish); } return; } opened = true; startMusic(); loadDeferred(); fadeOut(300).then(finish); }

if (qs.has('nointro')) { loadDeferred(); intro.remove(); document.body.classList.remove('intro-on'); finished = true; hero.start(); startReveals(); countUp(); setBtn(false); }
else {
  page.inert = true; setBtn(false);
  $('#seal').addEventListener('click', openSequence);
  $('#skipBtn').addEventListener('click', skipIntro);
  intro.addEventListener('keydown', e => { if (e.key === 'Escape') skipIntro(); });
  setTimeout(() => { try { intro.focus({ preventScroll: true }); } catch (e) {} }, 50);
}
})();
