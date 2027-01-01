/* Flintshire school closures box, 1 Jan 2027.
   Data: /live/school-closures.json, copied from the council's closures page by the Mac Mini.
   <div class="ds-closures" data-mode="strip"> front page: hidden unless a school is closed today.
   <div class="ds-closures" data-mode="page">  standing page: always shows, full list. */
(function () {
  var SRC = 'https://65-109-143-26.sslip.io/live/school-closures.json';
  var COUNCIL = 'https://www.flintshire.gov.uk/en/Resident/Schools/SchoolClosures.aspx';
  var PAGE = 'https://www.deeside.com/school-closures/';
  var SHOW = 5;
  var TZ = 'Europe/London';

  var css = '.ds-cl{border:1px solid #d9e2cf;background:#f7faf3;padding:14px 16px 12px;color:#212529;font-family:"Open Sans",Arial,sans-serif;line-height:1.45}'
    + '.ds-cl .l{font-size:12px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;color:#3a5c09;margin:0}'
    + '.ds-cl .n{font-size:38px;font-weight:800;line-height:1.1;margin:4px 0 2px}'
    + '.ds-cl .s{font-size:16px;margin:0 0 8px}'
    + '.ds-cl .h{font-size:15px;font-weight:700;margin:14px 0 2px}'
    + '.ds-cl ul{list-style:none;margin:0;padding:0}'
    + '.ds-cl li{border-top:1px solid #d9e2cf;padding:7px 0;margin:0;font-size:15px}'
    + '.ds-cl li b{display:block}'
    + '.ds-cl .f{border-top:1px solid #d9e2cf;padding-top:9px;margin:4px 0 0;font-size:12.5px;color:#56606a}'
    + '.ds-cl a{color:#3a5c09;font-weight:700;text-decoration:underline}';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; });
  }
  function ukDay(d) { return new Intl.DateTimeFormat('en-GB', { timeZone: TZ, day: '2-digit', month: '2-digit', year: 'numeric' }).format(d); }
  function ukTime(d) { return new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false }).format(d); }
  function row(r, withDate) {
    var t = String(r.type || ''), bits = esc(r.reason);
    if (t && t.toLowerCase() !== 'full') bits += (bits ? ', ' : '') + esc(t.toLowerCase()) + ' closure';
    if (withDate) bits += (bits ? ', ' : '') + esc(r.date);
    return '<li><b>' + esc(r.school) + '</b>' + bits + '</li>';
  }

  function draw(el, d) {
    var strip = el.getAttribute('data-mode') !== 'page';
    var now = new Date(), today = ukDay(now), checked = d && d.updated ? new Date(d.updated) : null;
    var fresh = checked && ukDay(checked) === today;
    var all = (d && d.schools) || [];
    // Undated rows count as today, but only while the list itself was read today.
    var isToday = function (r) { return r.date === today || (fresh && !/^\d\d\/\d\d\/\d{4}$/.test(r.date || '')); };
    var byName = function (a, b) { return String(a.school).localeCompare(String(b.school)); };
    var shut = fresh ? all.filter(isToday).sort(byName) : [];
    var later = fresh ? all.filter(function (r) { return !isToday(r); }).sort(byName) : [];
    var late = fresh && now - checked > 30 * 60000 && +ukTime(now).slice(0, 2) < 22;
    var link = '<a href="' + COUNCIL + '">council\'s closures page</a>';

    if (strip && !shut.length) { el.innerHTML = ''; el.style.display = 'none'; return; }

    var h = '<p class="l">Flintshire school closures today</p>';
    if (!fresh) {
      h += '<p class="s">We have not been able to read today\'s list yet. We check from 5am. Until then, use the ' + link + '.</p>';
    } else if (!shut.length) {
      h += '<div class="n">0</div><p class="s">No Flintshire schools are listed as closed today.</p>';
    } else {
      h += '<div class="n">' + shut.length + '</div><p class="s">' + (shut.length === 1 ? 'school is' : 'schools are') + ' on the council\'s closures list today.</p>';
      h += '<ul>' + (strip ? shut.slice(0, SHOW) : shut).map(function (r) { return row(r); }).join('') + '</ul>';
      if (strip) h += '<p class="s" style="margin-top:6px"><a href="' + PAGE + '">' + (shut.length > SHOW ? 'See all ' + shut.length + ' schools' : 'School closures page') + '</a></p>';
    }
    if (!strip && later.length) {
      h += '<p class="h">Listed for later dates</p><ul>' + later.map(function (r) { return row(r, true); }).join('') + '</ul>';
    }
    if (fresh) {
      h += '<p class="f">Source: Flintshire County Council. List last checked at ' + ukTime(checked) + '.'
        + (late ? ' It may be out of date: see the ' + link + '.' : '') + '</p>';
    }
    el.innerHTML = '<div class="ds-cl">' + h + '</div>';
    el.style.display = '';
  }

  var last = null;
  function load() {
    var els = document.querySelectorAll('.ds-closures');
    if (!els.length) return;
    fetch(SRC + '?t=' + Math.floor(Date.now() / 60000))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { last = d; })
      .catch(function () {})
      .then(function () { els.forEach(function (el) { draw(el, last); }); });
  }

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
  load();
  setInterval(load, 120000);
})();
