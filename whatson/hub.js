/* Deeside.com What's On hub (29 Nov 2026). Page deeside.com/whats-on (template new-fullwide.php), content:
   <div id="dwh"></div><script src="https://jonathansheppard.github.io/deeside-widgets/whatson/hub.js" defer></script>
   Listings: whatson/events.json (Mac Mini whatson_fetch.py, 05:50 and 17:50). Stories: WordPress tags
   "What's On" (whats-on-stories) and "Food and drink" (food-and-drink). Featured picks: whatson/featured.json (optional). */
(function () {
  var root = document.getElementById('dwh'); if (!root) return;
  var BASE = 'https://jonathansheppard.github.io/deeside-widgets/whatson/';
  var TAG_STORIES = 'whats-on-stories', TAG_FOOD = 'food-and-drink';
  var FLYER = 'mailto:newsdesk@deeside.com?subject=' + encodeURIComponent("What's On: event flyer") +
    '&body=' + encodeURIComponent('Attach a photo of your flyer or poster. Tell us your name and whether you are the organiser.');
  var P = '#5b33d6';

  var css = [
    '#dwh{font-family:"Open Sans",system-ui,sans-serif;color:#222;font-size:16px}',
    '#dwh *{box-sizing:border-box}',
    '#dwh a{color:' + P + ';text-decoration:none}#dwh a:hover{color:#4220b0;text-decoration:underline}',
    '#dwh .sp{background:#f5f2fd;border:1px solid #ddd5f2;padding:10px;text-align:center;font-size:14px;color:#333;margin-bottom:18px}',
    '#dwh .sp a{font-weight:700}',
    '#dwh .intro{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:baseline;border-bottom:3px solid #222;padding-bottom:10px;margin-bottom:20px}',
    '#dwh .intro p{margin:0;font-size:15px;color:#444}#dwh .intro .dt{font-size:14px;color:#555}',
    '#dwh .lab{font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:' + P + '}',
    '#dwh .feat{display:grid;grid-template-columns:2fr 1fr;gap:24px}',
    '#dwh .lead,#dwh .side a{display:flex;flex-direction:column;gap:8px}',
    '#dwh .img{background:#dfe2db;overflow:hidden;position:relative}#dwh .img img{width:100%;height:100%;object-fit:cover;display:block}',
    '#dwh .lead .img{aspect-ratio:16/9}#dwh .side .img{aspect-ratio:16/8}',
    '#dwh .lead h2{margin:0;font-size:28px;font-weight:800;line-height:1.2;color:#222}',
    '#dwh .lead p{margin:0;font-size:15px;color:#444}',
    '#dwh .side{display:flex;flex-direction:column;gap:18px}',
    '#dwh .side a{border-bottom:1px solid #e1e4dd;padding-bottom:16px}#dwh .side a:last-child{border-bottom:0}',
    '#dwh .side h3{margin:0;font-size:18px;font-weight:800;line-height:1.3;color:#222}',
    '#dwh a:hover h2,#dwh a:hover h3{color:' + P + '}',
    '#dwh .ql{margin:24px 0 0;padding:12px 0;border-top:1px solid #e1e4dd;border-bottom:1px solid #e1e4dd;display:flex;flex-wrap:wrap;gap:6px 24px}',
    '#dwh .ql button{background:none;border:0;padding:6px 0;font:700 15px "Open Sans",sans-serif;color:' + P + ';cursor:pointer}',
    '#dwh .ql button:hover{text-decoration:underline}',
    '#dwh .cols{margin-top:30px;display:grid;grid-template-columns:2fr 1fr;gap:28px;align-items:start}',
    '#dwh h2.sec{margin:0;font-size:24px;font-weight:800;color:#222;border-bottom:3px solid #222;padding-bottom:8px}',
    '#dwh .hint{margin:8px 0 12px;font-size:14px;color:#555}',
    '#dwh .f{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}',
    '#dwh .f button{min-height:36px;padding:0 12px;font:600 13.5px "Open Sans",sans-serif;background:#fff;color:#222;border:1px solid #c4c9be;cursor:pointer}',
    '#dwh .f button[aria-pressed="true"]{background:' + P + ';color:#fff;border-color:' + P + '}',
    '#dwh button:focus-visible,#dwh a:focus-visible,#dwh input:focus-visible{outline:3px solid #b9a3ff;outline-offset:2px}',
    '#dwh .q{display:flex;gap:10px;align-items:center;margin:10px 0 6px}#dwh .q label{font-size:14px;color:#555}',
    '#dwh .q input{flex:1;max-width:360px;min-height:40px;padding:0 12px;border:1px solid #c4c9be;font:500 15px "Open Sans",sans-serif}',
    '#dwh .cnt{font-size:13px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#555;margin:10px 0 0}',
    '#dwh .row{display:grid;grid-template-columns:112px minmax(0,1fr) auto;gap:14px;align-items:center;padding:12px 0;border-bottom:1px solid #e1e4dd}',
    '#dwh .row .w{font-size:14px;font-weight:700;color:' + P + '}',
    '#dwh .row .t{font-size:16px;font-weight:700;color:#222;display:block}',
    '#dwh .row .m{font-size:13.5px;color:#555;display:block;margin-top:2px}',
    '#dwh .row .a{font-size:13px;color:#333;display:block;margin-top:3px}',
    '#dwh .row .b{font-size:14px;font-weight:700;white-space:nowrap}',
    '#dwh .row .so{font-size:13px;font-weight:700;color:#a23b00;white-space:nowrap}',
    '#dwh .more{margin-top:16px;background:none;border:1px solid #c4c9be;min-height:40px;padding:0 18px;font:700 14px "Open Sans",sans-serif;color:#222;cursor:pointer}',
    '#dwh .empty{padding:20px 0;color:#555}',
    '#dwh aside{display:flex;flex-direction:column;gap:24px}',
    '#dwh .box{background:#f5f2fd;border:1px solid #ddd5f2;border-top:4px solid ' + P + ';padding:16px 18px 18px}',
    '#dwh .box h3{margin:0;font-size:19px;font-weight:800;color:#222}#dwh .box p{margin:8px 0 0;font-size:15px;line-height:1.5;color:#333}',
    '#dwh .btn{display:inline-flex;align-items:center;margin-top:12px;min-height:44px;padding:0 18px;background:' + P + ';color:#fff !important;font-size:14px;font-weight:700}',
    '#dwh .btn:hover{background:#4220b0;text-decoration:none !important}',
    '#dwh .lst h3{margin:0;font-size:18px;font-weight:800;color:#222;border-bottom:2px solid #222;padding-bottom:7px}',
    '#dwh .lst .it{display:block;padding:9px 0;border-bottom:1px solid #e1e4dd}',
    '#dwh .lst .it b{display:block;font-size:15px;color:#222}#dwh .lst .it span{display:block;font-size:13px;color:#555;margin-top:2px}',
    '#dwh .ven{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #e1e4dd;font-size:14px}',
    '#dwh .ven span:last-child{color:#555}',
    '#dwh .stories{margin-top:16px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}',
    '#dwh .stories a{display:flex;flex-direction:column;gap:8px}#dwh .stories .img{aspect-ratio:16/10}',
    '#dwh .stories h3{margin:0;font-size:17px;font-weight:800;line-height:1.3;color:#222}#dwh .stories span.d{font-size:13px;color:#555}',
    '#dwh .tool{border-top:1px solid #e1e4dd;padding-top:12px}',
    '#dwh section.blk{margin-top:44px}',
    '#dwh .band{margin-top:44px;background:#f5f2fd;border:1px solid #ddd5f2;border-top:4px solid ' + P + ';padding:22px 24px;display:flex;gap:24px;align-items:center;justify-content:space-between;flex-wrap:wrap}',
    '#dwh .band h2{margin:0;font-size:22px;font-weight:800;color:#222}#dwh .band p{margin:8px 0 0;font-size:15px;line-height:1.55;color:#333;max-width:620px}',
    '#dwh .note{margin:26px 0 0;font-size:13px;color:#555}',
    '@media (max-width:760px){#dwh .feat,#dwh .cols{grid-template-columns:1fr}#dwh .stories{grid-template-columns:1fr}',
    '#dwh .row{grid-template-columns:84px minmax(0,1fr)}#dwh .row .b,#dwh .row .so{grid-column:2}#dwh .lead h2{font-size:23px}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var LONG_MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var LONG_DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var FAMILY = /\b(panto|pantomime|family|kids|children|cbeebies|baby|toddler|santa|grotto|fun day)\b/i;
  var XMAS = /\b(christmas|xmas|santa|carol|carols|panto|pantomime|nutcracker|festive|grotto)\b/i;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function d(s) { return new Date(String(s).slice(0, 19)); }
  function ymd(x) { return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); }
  function tm(x) { var h = x.getHours(), m = x.getMinutes(); if (!h && !m) return ''; var ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return h + (m ? '.' + ('0' + m).slice(-2) : '') + ap; }
  var today = new Date(); today.setHours(0, 0, 0, 0); var YR = today.getFullYear();
  function dayStr(x, yr) { return DAYS[x.getDay()] + ' ' + x.getDate() + ' ' + MON[x.getMonth()] + (yr && x.getFullYear() !== YR ? ' ' + x.getFullYear() : ''); }
  function up(e) { var ds = (e.dates && e.dates.length ? e.dates : [e.start]).filter(function (s) { return s && d(s) >= today; }); return ds.length ? ds : [e.start]; }
  function lastDate(e) { return d((e.dates && e.dates.length ? e.dates[e.dates.length - 1] : e.end) || e.start); }
  function run(e) { var u = up(e); return u.length > 1 && ymd(d(u[0])) !== ymd(lastDate(e)); }
  function whenShort(e) { var u = up(e), f = d(u[0]); if (run(e)) return (d(e.start) < today ? 'On now' : dayStr(f, true)); return dayStr(f, true); }
  function whenLong(e) {
    var u = up(e), f = d(u[0]), l = lastDate(e);
    if (run(e)) return (d(e.start) < today ? 'On now, until ' : 'From ' + dayStr(f, true) + ', until ') + l.getDate() + ' ' + LONG_MON[l.getMonth()] + (l.getFullYear() !== YR ? ' ' + l.getFullYear() : '');
    var t = tm(f); return dayStr(f, true) + (t ? ', ' + (e.source === 'chesterraces' ? 'gates ' : '') + t : '');
  }
  function price(e) { return e.free ? 'free' : (e.price_from != null ? 'from £' + (e.price_from % 1 ? e.price_from.toFixed(2) : e.price_from) : ''); }
  function access(e, n) {
    var a = e.access || {}, out = [];
    Object.keys(a).sort().forEach(function (k) { var nx = a[k].filter(function (s) { return d(s) >= today; })[0]; if (nx) { var x = d(nx); out.push(k + ' ' + dayStr(x) + (tm(x) ? ', ' + tm(x) : '')); } });
    (e.tags || []).forEach(function (t) { if (t !== 'Free') out.unshift(t + ' (every performance)'); });
    return out.slice(0, n || 2).join('. ');
  }
  function title(e) { return String(e.title).replace(/\s*\((sold out|cancelled)\)\s*$/i, ''); }
  function img(src, alt) { return '<span class="img">' + (src ? '<img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy" onerror="this.remove()">' : '') + '</span>'; }
  function isFam(e) { return FAMILY.test(e.title); }
  function hasAcc(e) { return Object.keys(e.access || {}).some(function (k) { return k !== 'Welsh language'; }) || (e.tags || []).some(function (t) { return /BSL|Captioned|Relaxed|Audio|Dementia/.test(t); }); }
  function weekend() { var wd = today.getDay(), f = new Date(today); if (wd === 6) f.setDate(f.getDate() - 1); else if (wd === 0) f.setDate(f.getDate() - 2); else f.setDate(f.getDate() + (5 - wd)); var s = new Date(f); s.setDate(f.getDate() + 2); var a = ymd(f) < ymd(today) ? ymd(today) : ymd(f); return [a, ymd(s)]; }
  function within(e, a, b) { return up(e).some(function (s) { var k = s.slice(0, 10); return k >= a && k <= b; }); }

  var all = [], state = { when: 'all', area: {}, flag: {}, q: '', shown: 25 };

  root.innerHTML =
    '<div class="sp">Put your venue or event in front of Deeside.com readers. <a href="https://www.deeside.com/advertise/">Sponsor this section</a></div>' +
    '<div class="intro"><p>Shows, gigs, family days and events across Flintshire, Wrexham, Chester and North Wales.</p><span class="dt">' +
    LONG_DAY[today.getDay()] + ' ' + today.getDate() + ' ' + LONG_MON[today.getMonth()] + ' ' + YR + '</span></div>' +
    '<div class="feat" id="dwh-feat"></div>' +
    '<div class="ql" role="group" aria-label="Quick links">' +
    '<button type="button" data-ql="weekend">This weekend</button><button type="button" data-ql="free">Free</button>' +
    '<button type="button" data-ql="xmas">Christmas</button><button type="button" data-ql="family">Family</button>' +
    '<button type="button" data-ql="access">Accessible performances</button><button type="button" data-ql="cinema">Cinema</button></div>' +
    '<div class="cols"><section aria-label="Coming up" id="dwh-list">' +
    '<h2 class="sec">Coming up</h2><p class="hint">Choose a date, an area or a type of event.</p>' +
    '<div class="f" role="group" aria-label="When"><button type="button" data-when="all" aria-pressed="true">All dates</button>' +
    '<button type="button" data-when="weekend" aria-pressed="false">This weekend</button><button type="button" data-when="week" aria-pressed="false">Next 7 days</button></div>' +
    '<div class="f" role="group" aria-label="Where and what">' +
    ['Flintshire', 'Wrexham', 'Chester and Cheshire', 'Wider North Wales'].map(function (a) { return '<button type="button" data-area="' + a + '" aria-pressed="false">' + a + '</button>'; }).join('') +
    '<button type="button" data-flag="free" aria-pressed="false">Free</button><button type="button" data-flag="family" aria-pressed="false">Family</button>' +
    '<button type="button" data-flag="xmas" aria-pressed="false">Christmas</button><button type="button" data-flag="access" aria-pressed="false">Accessible</button>' +
    '<button type="button" data-flag="cinema" aria-pressed="false">Cinema</button></div>' +
    '<div class="q"><label for="dwh-q">Search</label><input id="dwh-q" type="search" placeholder="Show, venue or town" autocomplete="off"></div>' +
    '<p class="cnt" id="dwh-cnt" aria-live="polite">Loading listings</p><div id="dwh-rows"></div>' +
    '<button type="button" class="more" id="dwh-more" hidden>Show more</button></section>' +
    '<aside aria-label="More">' +
    '<div class="box"><h3>List your event</h3><p>Church fairs, club nights, coffee mornings and school fetes. Take a photo of the flyer and send it in. We check every listing before it goes up.</p>' +
    '<a class="btn" href="' + FLYER + '">Send us a flyer</a></div>' +
    '<div class="lst" id="dwh-new"></div><div class="lst" id="dwh-ven"></div></aside></div>' +
    '<section class="blk" aria-label="Eat and drink"><h2 class="sec">Eat and drink</h2><div class="stories" id="dwh-food"></div></section>' +
    '<section class="blk" aria-label="Latest stories" id="dwh-st-wrap"><h2 class="sec">Latest stories</h2><div class="stories" id="dwh-stories"></div></section>' +
    '<div class="band"><div><h2>Running something local?</h2><p>Send us a photo of the flyer or a screenshot of the post with the date, time, place, price and a contact. We check it before it goes on the page. Community events are listed free.</p></div>' +
    '<a class="btn" href="' + FLYER + '">Send us a flyer</a></div>' +
    '<p class="note">Listings come from the venues and are updated twice a day. Times, prices and availability can change, so check with the venue before you go.</p>';

  var rows = document.getElementById('dwh-rows'), cnt = document.getElementById('dwh-cnt'), more = document.getElementById('dwh-more');

  function featured(feat) {
    var pool = all.filter(function (e) { return e.category !== 'cinema' && e.image && e.status !== 'Sold out'; });
    var auto = pool.filter(function (e) { return e.category === 'performance' && !e.free && e.price_from; });
    var pick = [];
    (feat.ids || []).forEach(function (id) { var e = pool.filter(function (x) { return x.id === id; })[0]; if (e) pick.push(e); });
    var soon = new Date(today); soon.setDate(soon.getDate() + 45);
    auto.filter(function (e) { return d(up(e)[0]) <= soon; })
      .sort(function (a, b) { return (b.dates || []).length - (a.dates || []).length; })
      .forEach(function (e) { if (pick.length < 3 && pick.indexOf(e) < 0 && !pick.some(function (p) { return p.venue.split(' (')[0] === e.venue.split(' (')[0]; })) pick.push(e); });
    if (!pick.length) return '';
    var L = pick[0], ac = access(L, 2);
    var h = '<a class="lead" href="' + esc(L.link) + '" target="_blank" rel="noopener">' + img(L.image, '') +
      '<span class="lab">' + esc(run(L) && d(L.start) < today ? 'On now' : whenShort(L)) + ' · ' + esc(L.venue.split(' (')[0]) + ', ' + esc(L.town) + '</span>' +
      '<h2>' + esc(title(L)) + '</h2><p>' + esc(whenLong(L)) + (price(L) ? '. ' + esc(price(L).replace(/^f/, 'F')) : '') + (ac ? '. ' + esc(ac) : '') + '.</p></a>';
    h += '<div class="side">' + pick.slice(1).map(function (e) {
      return '<a href="' + esc(e.link) + '" target="_blank" rel="noopener">' + img(e.image, '') +
        '<span class="lab">' + esc(whenShort(e)) + ' · ' + esc(e.venue.split(' (')[0]) + '</span><h3>' + esc(title(e)) + (price(e) ? ', ' + esc(price(e)) : '') + '</h3></a>';
    }).join('') + '</div>';
    return h;
  }

  function listRows() {
    var list = all.filter(function (e) {
      if (!!state.flag.cinema !== (e.category === 'cinema')) return false;
      var areas = Object.keys(state.area).filter(function (k) { return state.area[k]; });
      if (areas.length && areas.indexOf(e.area) < 0) return false;
      if (state.flag.free && !e.free) return false;
      if (state.flag.family && !isFam(e)) return false;
      if (state.flag.xmas && !XMAS.test(e.title)) return false;
      if (state.flag.access && !hasAcc(e)) return false;
      if (state.when === 'weekend') { var w = weekend(); if (!within(e, w[0], w[1])) return false; }
      if (state.when === 'week') { var b = new Date(today); b.setDate(b.getDate() + 7); if (!within(e, ymd(today), ymd(b))) return false; }
      if (state.q && (e.title + ' ' + e.venue + ' ' + e.town).toLowerCase().indexOf(state.q) < 0) return false;
      return true;
    }).sort(function (a, b) { return up(a)[0] < up(b)[0] ? -1 : 1; });
    cnt.textContent = list.length ? list.length + (list.length === 1 ? ' event' : ' events') : 'No events match';
    rows.innerHTML = list.length ? list.slice(0, state.shown).map(function (e) {
      var sold = e.status === 'Sold out', pr = price(e), ac = access(e, 2);
      return '<div class="row"><span class="w">' + esc(whenShort(e)) + '</span><span><span class="t">' + esc(title(e)) + '</span>' +
        '<span class="m">' + esc(e.venue.split(' (')[0]) + ', ' + esc(e.town) + (pr ? ' · ' + esc(pr) : '') + (e.status === 'Few left' ? ' · few tickets left' : '') + '</span>' +
        (ac ? '<span class="a">' + esc(ac) + '</span>' : '') + '</span>' +
        (sold ? '<span class="so">Sold out</span>' : '<a class="b" href="' + esc(e.link) + '" target="_blank" rel="noopener" aria-label="Book ' + esc(title(e)) + '">' + (e.free ? 'Details' : 'Book') + '</a>') + '</div>';
    }).join('') : '<p class="empty">Nothing matches those filters. Try fewer filters or a different search.</p>';
    more.hidden = list.length <= state.shown;
  }

  function sideLists() {
    var nc = all.filter(function (e) { return e.category !== 'cinema'; });
    var fs = nc.map(function (e) { return (e.first_seen || '').slice(0, 10); }).filter(Boolean).sort();
    var fresh = fs.length && fs[fs.length - 1] > fs[0];
    var items, head;
    if (fresh) { head = 'Just announced'; items = nc.slice().sort(function (a, b) { return (b.first_seen || '') > (a.first_seen || '') ? 1 : -1; }).slice(0, 5); }
    else { head = 'Booking now for ' + (YR + 1); items = nc.filter(function (e) { return d(e.start).getFullYear() > YR && e.image; }).sort(function (a, b) { return a.start < b.start ? -1 : 1; }); items = items.filter(function (e, i) { return items.findIndex(function (x) { return x.venue.split(' (')[0] === e.venue.split(' (')[0]; }) === i || i < 2; }).slice(0, 5); }
    document.getElementById('dwh-new').innerHTML = '<h3>' + head + '</h3>' + items.map(function (e) {
      return '<a class="it" href="' + esc(e.link) + '" target="_blank" rel="noopener"><b>' + esc(title(e)) + '</b><span>' + esc(e.venue.split(' (')[0]) + ', ' + esc(whenShort(e)) + '</span></a>';
    }).join('');
    var c = {}; nc.forEach(function (e) { var v = e.venue.split(' (')[0] + (e.venue.indexOf(e.town) < 0 ? ', ' + e.town : ''); c[v] = (c[v] || 0) + 1; });
    document.getElementById('dwh-ven').innerHTML = '<h3>Venues</h3>' + Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }).slice(0, 10).map(function (v) {
      return '<div class="ven"><span>' + esc(v) + '</span><span>' + c[v] + ' events</span></div>';
    }).join('');
  }

  function storyCard(p) {
    var m = p._embedded && p._embedded['wp:featuredmedia'] && p._embedded['wp:featuredmedia'][0];
    var src = m && m.media_details && m.media_details.sizes && (m.media_details.sizes.medium_large || m.media_details.sizes.medium || {}).source_url || (m && m.source_url);
    var dt = new Date(p.date);
    var tmp = document.createElement('div'); tmp.innerHTML = p.title.rendered;
    return '<a href="' + esc(p.link) + '">' + img(src, '') + '<h3>' + esc(tmp.textContent) + '</h3><span class="d">' + dt.getDate() + ' ' + LONG_MON[dt.getMonth()] + ' ' + dt.getFullYear() + '</span></a>';
  }
  function tagPosts(slug, n) {
    return fetch('/wp-json/wp/v2/tags?slug=' + slug + '&_fields=id').then(function (r) { return r.json(); }).then(function (t) {
      if (!t[0]) return [];
      return fetch('/wp-json/wp/v2/posts?tags=' + t[0].id + '&per_page=' + n + '&_embed=wp:featuredmedia&_fields=link,title,date,_links,_embedded').then(function (r) { return r.json(); });
    }).catch(function () { return []; });
  }

  root.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b || !root.contains(b)) return;
    if (b.id === 'dwh-more') { state.shown += 25; listRows(); return; }
    if (b.dataset.ql) {
      state.when = b.dataset.ql === 'weekend' ? 'weekend' : 'all'; state.flag = {}; state.area = {};
      if (b.dataset.ql !== 'weekend') state.flag[b.dataset.ql] = true;
      root.querySelectorAll('[data-when]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.when === state.when ? 'true' : 'false'); });
      root.querySelectorAll('[data-flag],[data-area]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.flag && state.flag[x.dataset.flag] ? 'true' : 'false'); });
      state.shown = 25; listRows(); document.getElementById('dwh-list').scrollIntoView({ behavior: 'smooth' }); return;
    }
    if (b.dataset.when) { state.when = b.dataset.when; root.querySelectorAll('[data-when]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); }
    else if (b.dataset.area) { state.area[b.dataset.area] = !state.area[b.dataset.area]; b.setAttribute('aria-pressed', state.area[b.dataset.area] ? 'true' : 'false'); }
    else if (b.dataset.flag) { state.flag[b.dataset.flag] = !state.flag[b.dataset.flag]; b.setAttribute('aria-pressed', state.flag[b.dataset.flag] ? 'true' : 'false'); }
    else return;
    state.shown = 25; listRows();
  });
  document.getElementById('dwh-q').addEventListener('input', function (e) { state.q = e.target.value.trim().toLowerCase(); state.shown = 25; listRows(); });

  Promise.all([
    fetch(BASE + 'events.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }),
    fetch(BASE + 'featured.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })
  ]).then(function (res) {
    all = (res[0].events || []).filter(function (e) { return e.status !== 'Past or cancelled'; });
    document.getElementById('dwh-feat').innerHTML = featured(res[1] || {});
    listRows(); sideLists();
  }).catch(function () { cnt.textContent = 'Listings could not be loaded just now. Please try again later.'; });

  tagPosts(TAG_FOOD, 1).then(function (food) {
    document.getElementById('dwh-food').innerHTML = (food || []).map(storyCard).join('') +
      '<a class="tool" href="https://hygiene.deeside.com/"><span class="lab">Tool</span><h3>Food hygiene ratings: check a café, pub or takeaway before you go</h3></a>';
  });
  tagPosts(TAG_STORIES, 3).then(function (ps) {
    if (!ps || !ps.length) { document.getElementById('dwh-st-wrap').hidden = true; return; }
    document.getElementById('dwh-stories').innerHTML = ps.map(storyCard).join('');
  });
})();
