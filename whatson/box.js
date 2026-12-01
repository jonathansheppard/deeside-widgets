/* Things to do box for the Deeside.com front page (1 Dec 2026).
   Put <div data-ds-whatson="side"></div> (desktop sidebar, 5 items) or
   <div data-ds-whatson="mobile"></div> (mobile front page, 3 items) on the page, then load this script.
   Reads whatson/events.json when the box comes near the screen.
   Rules: Flintshire first, then Wrexham, then Chester, then wider North Wales; no sold out shows,
   no cinema, no access sessions (touch tours, audio described etc), no schools shows,
   two per venue at most. Hides itself if the listings haven't updated for 36 hours. */
(function () {
  var BASE = 'https://jonathansheppard.github.io/deeside-widgets/whatson/';
  var HUB = 'https://www.deeside.com/whats-on/';
  var AREAS = ['Flintshire', 'Wrexham', 'Chester and Cheshire', 'Wider North Wales'];
  var ACCESS = /^(touch tour|audio described|audio description|captioned|bsl|british sign language|relaxed performance|signed performance)\b/i;
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var css = '' +
    '.dswo{background:#f5f2fd;border:1px solid #ddd5f2;border-top:4px solid #5b33d6;font-family:"Open Sans",-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#212529}' +
    '.dswo-hd{padding:12px 14px 8px}' +
    '.dswo-hd small{display:block;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#4220b0}' +
    '.dswo-hd b{display:block;font-size:18px;font-weight:800;line-height:1.25;color:#2d2d2d;margin-top:2px}' +
    '.dswo ul{list-style:none;margin:0;padding:0 14px}' +
    '.dswo li{border-top:1px solid #ddd5f2}' +
    '.dswo li a{display:block;padding:9px 0;text-decoration:none !important;color:#212529 !important}' +
    '.dswo li strong{display:block;font-size:14px;font-weight:700;line-height:1.35}' +
    '.dswo li a:hover strong{text-decoration:underline}' +
    '.dswo li span{display:block;font-size:13px;line-height:1.4;color:#5c5470;margin-top:2px}' +
    '.dswo li em{font-style:normal;font-weight:700;color:#4220b0}' +
    '.dswo-ft{display:block;margin:4px 14px 0;padding:10px 0 12px;border-top:1px solid #ddd5f2;font-size:13px;font-weight:700;color:#4220b0 !important;text-decoration:none !important}' +
    '.dswo-ft:hover{text-decoration:underline !important}' +
    '.dswo.m{border-radius:6px;margin:12px 0 4px}' +
    '.dswo.m .dswo-hd b{font-size:20px}' +
    '.dswo.m li strong{font-size:16px}' +
    '.dswo.m li span{font-size:14px}' +
    '.dswo.m .dswo-ft{display:flex;align-items:center;justify-content:center;min-height:46px;margin:6px 14px 14px;padding:0;border:0;border-radius:6px;background:#5b33d6;color:#fff !important;font-size:16px}';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function d(s) { return new Date(String(s).replace(' ', 'T')); }
  function place(e) { var v = String(e.venue || '').split(' (')[0]; var t = String(e.town || ''); return !t || v.toLowerCase().indexOf(t.toLowerCase()) >= 0 ? v : v + ', ' + t; }
  function tm(x) { var h = x.getHours(), m = x.getMinutes(); if (!h && !m) return ''; return (h % 12 || 12) + (m ? '.' + (m < 10 ? '0' : '') + m : '') + (h < 12 ? 'am' : 'pm'); }
  function when(x) { var t = tm(x); return DAYS[x.getDay()] + ' ' + x.getDate() + ' ' + MONS[x.getMonth()] + (t ? ', ' + t : ''); }

  // The weekend we're showing: from now if it's already Fri to Sun, otherwise Friday 5pm. Runs to Sunday night.
  function weekend(now) {
    var day = now.getDay(), start, end = new Date(now);
    if (day === 5 || day === 6 || day === 0) { start = new Date(now); }
    else { start = new Date(now); start.setDate(now.getDate() + (5 - day)); start.setHours(17, 0, 0, 0); }
    end = new Date(start); end.setDate(start.getDate() + ((7 - start.getDay()) % 7)); end.setHours(23, 59, 59, 0);
    return [start, end];
  }

  function pick(events, from, to, max) {
    var out = [], perVenue = {}, seen = {};
    var pool = events.map(function (e) {
      var hit = (e.dates && e.dates.length ? e.dates : [e.start]).map(d).filter(function (x) { return x >= from && x <= to; }).sort(function (a, b) { return a - b; })[0];
      return hit ? { e: e, at: hit } : null;
    }).filter(function (o) {
      if (!o) return false;
      var e = o.e;
      return e.category !== 'cinema' && e.status !== 'Sold out' && !ACCESS.test(e.title) && !/\bschools?\b/i.test(e.title);
    });
    pool.sort(function (a, b) {
      var ra = AREAS.indexOf(a.e.area), rb = AREAS.indexOf(b.e.area);
      if (ra < 0) ra = 9; if (rb < 0) rb = 9;
      return ra - rb || a.at - b.at;
    });
    for (var i = 0; i < pool.length && out.length < max; i++) {
      var e = pool[i].e, v = String(e.venue || '').split(' (')[0], t = String(e.title).toLowerCase();
      if ((perVenue[v] || 0) >= 2 || seen[t]) continue;
      perVenue[v] = (perVenue[v] || 0) + 1; seen[t] = 1;
      out.push(pool[i]);
    }
    return out.sort(function (a, b) { return a.at - b.at; });
  }

  function render(box, data) {
    var mobile = box.getAttribute('data-ds-whatson') === 'mobile', max = mobile ? 3 : 5;
    var now = new Date(), events = data.events || [];
    if (!data.updated || now - new Date(data.updated) > 36 * 3600 * 1000) { box.style.display = 'none'; return; }
    var w = weekend(now), items = pick(events, w[0], w[1], max), head = 'This weekend';
    if (items.length < max) { // a thin weekend: look across the next seven days instead
      items = pick(events, now, new Date(now.getTime() + 7 * 864e5), max); head = 'Coming up this week';
    }
    if (!items.length) { box.style.display = 'none'; return; }
    box.innerHTML = '<div class="dswo' + (mobile ? ' m' : '') + '"><div class="dswo-hd"><small>Things to do</small><b>' + head + '</b></div><ul>' +
      items.map(function (o) {
        var e = o.e;
        return '<li><a href="' + esc(e.link) + '" target="_blank" rel="noopener"><strong>' + esc(String(e.title).replace(/\s*\((sold out|cancelled)\)\s*$/i, '')) + '</strong>' +
          '<span><em>' + esc(when(o.at)) + '</em> · ' + esc(place(e)) + (e.status === 'Few left' ? ' · few tickets left' : '') + '</span></a></li>';
      }).join('') +
      '</ul><a class="dswo-ft" href="' + HUB + '">' + (mobile ? 'More things to do' : 'All things to do &rarr;') + '</a></div>';
  }

  function start() {
    if (!document.getElementById('dswo-css')) { var st = document.createElement('style'); st.id = 'dswo-css'; st.textContent = css; document.head.appendChild(st); }
    var boxes = [].slice.call(document.querySelectorAll('[data-ds-whatson]')).filter(function (b) { return !b.__dswo; });
    if (!boxes.length) return;
    var data = null, waiting = [];
    function load(box) {
      if (data) { render(box, data); return; }
      waiting.push(box);
      if (waiting.length > 1) return;
      fetch(BASE + 'events.json').then(function (r) { return r.json(); }).then(function (j) {
        data = j; waiting.forEach(function (b) { render(b, j); });
      }).catch(function () { waiting.forEach(function (b) { b.style.display = 'none'; }); });
    }
    boxes.forEach(function (box) {
      box.__dswo = 1;
      if (!('IntersectionObserver' in window)) { load(box); return; }
      var obs = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { obs.disconnect(); load(box); } }, { rootMargin: '800px 0px' });
      obs.observe(box);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
