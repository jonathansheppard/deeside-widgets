/* Deeside.com Data breach watch. Reads breaches.json and fills:
   <div id="ds-breach-list"></div>   the full list, on the page
   <div id="ds-breach-strip"></div>  the front page strip (hides itself after 14 days with nothing new)
   Add data-slim="1" to the strip div for the one-line version used on story pages. */
(function () {
  var me = document.currentScript;
  var base = (me && me.src ? me.src : 'https://jonathansheppard.github.io/deeside-widgets/breach/breach.js').replace(/[^\/]*$/, '');
  var PAGE = 'https://www.deeside.com/data-breach-watch/';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function when(iso) {
    var m = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(iso || ''); if (!m) return '';
    var months = 'January February March April May June July August September October November December'.split(' ');
    var h = +m[4], mins = m[5] === '00' ? '' : '.' + m[5];
    return { date: +m[3] + ' ' + months[+m[2] - 1], year: m[1], time: (h % 12 || 12) + mins + (h < 12 ? 'am' : 'pm') };
  }
  /* Time of the last check, only when it is later than the last change and under 24 hours old. */
  function checked(d) { return d.checked && d.checked > d.updated && Date.now() - new Date(d.checked + ':00Z').getTime() < 864e5 ? when(d.checked) : ''; }
  function row(label, t) { return t ? '<p><b>' + label + '</b> ' + esc(t) + '</p>' : ''; }
  function item(x) {
    return '<div class="dbw-item"><h3>' + esc(x.name) + '</h3><p class="dbw-date">' + esc(x.date) + '</p>' +
      (x.what || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
      row('Affected:', x.affected) + row('Not affected:', x.not_affected) +
      (x.do ? '<p class="dbw-do"><b>What to do:</b> ' + esc(x.do) + '</p>' : '') +
      (/^https:\/\//.test(x.link || '') ? '<p><a href="' + esc(x.link) + '">' + esc(x.link_text || x.link) + '</a></p>' : '') + '</div>';
  }
  function list(el, d) {
    var u = when(d.updated), c = checked(d), pw = d.items.filter(function (x) { return x.password; });
    el.innerHTML = '<p class="dbw-up">Last updated: ' + esc(u.date + ' ' + u.year + ', ' + u.time) + (c ? '<br>Last checked: ' + esc(c.date + ' ' + c.year + ', ' + c.time) : '') + '</p>' +
      (pw.length ? '<div class="dbw-now"><h3>Change your password now if you have an account with:</h3><ul>' +
        pw.map(function (x) { return '<li>' + esc(x.password) + '</li>'; }).join('') +
        '</ul><p style="margin-top:8px">If you use the same password on other websites, change it there too, starting with your email.</p></div>' : '') +
      d.sections.map(function (s) {
        var xs = d.items.filter(function (x) { return x.section === s[0]; });
        return xs.length ? '<h2>' + esc(s[1]) + '</h2>' + xs.map(item).join('') : '';
      }).join('');
  }
  function strip(el, d) {
    var age = (Date.now() - new Date(d.last_added + 'T00:00:00Z').getTime()) / 864e5;
    if (!(age <= 14) || !d.strip) { el.style.display = 'none'; return; }
    var n = d.items.length, p = d.items.filter(function (x) { return x.password; }).length;
    var nums = n + ' on the list' + (p ? ', ' + p + ' where you should change your password' : '');
    if (el.getAttribute('data-slim')) {
      el.innerHTML = '<a href="' + PAGE + '" style="display:block;background:#fff;padding:10px 14px;text-decoration:none;color:#212529;font:400 14px/1.4 \'Open Sans\',-apple-system,\'Segoe UI\',Roboto,Arial,sans-serif"><b style="font-weight:700;color:#4d7a0c">Data breach watch:</b> ' + nums + '</a>';
      return;
    }
    var u = when(d.updated), c = checked(d);
    el.innerHTML = '<a href="' + PAGE + '" style="display:block;background:#fff;border:1px solid #e9ecef;border-top:4px solid #88c425;padding:12px 14px;margin:0 0 16px;text-decoration:none;color:#212529;font-family:\'Open Sans\',-apple-system,\'Segoe UI\',Roboto,Arial,sans-serif;line-height:1.45">' +
      '<b style="display:block;font-size:17px;font-weight:800;color:#2d2d2d">Data breach watch</b>' +
      '<span style="display:block;font-size:15px;margin-top:2px">Latest: ' + esc(d.strip) + '</span>' +
      '<span style="display:block;font-size:15px">' + nums + '</span>' +
      '<span style="display:block;font-size:14px;font-weight:700;color:#4d7a0c;margin-top:6px;text-decoration:underline">See who has been hit and what to do</span>' +
      '<span style="display:block;font-size:12px;color:#6c757d;margin-top:4px">Updated ' + esc(u.date + ', ' + u.time) + (c ? '<br>Last checked ' + esc(c.date + ', ' + c.time) : '') + '</span></a>';
  }
  function go() {
    var a = document.getElementById('ds-breach-list'), b = document.getElementById('ds-breach-strip');
    if (!a && !b) return;
    fetch(base + 'breaches.json?t=' + Math.floor(Date.now() / 3e5)).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { if (a) list(a, d); if (b) strip(b, d); })
      .catch(function () { if (b && !b.innerHTML) b.style.display = 'none'; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
