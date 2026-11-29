/* Deeside.com What's On. Built from embed.html (29 Nov 2026). WordPress page content is just:
   <div id="dwo-mount"></div><script src="https://jonathansheppard.github.io/deeside-widgets/whatson/whatson.js" defer></script> */
(function(){
  var m = document.getElementById('dwo-mount'); if (!m) return;
  var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"; document.head.appendChild(l);
  var s = document.createElement('style'); s.textContent = "#dwo{--bg:#15171a;--card:#1f2226;--line:#2c3036;--pill:#3a3f45;--ink:#f4f6f8;--txt:#c9ced3;--mut:#a7adb4;--acc:#7c4dff;--acc2:#b9a3ff;background:var(--bg);color:#e9ecef;font-family:Inter,system-ui,sans-serif;padding:28px 22px 32px;border-radius:12px;box-sizing:border-box}\n#dwo *{box-sizing:border-box}\n#dwo .bar{height:4px;width:64px;background:var(--acc);border-radius:2px;margin-bottom:14px}\n#dwo h2.t{margin:0 0 4px;font:700 36px/1.1 'Space Grotesk',Inter,sans-serif;color:var(--ink)}\n#dwo .sub{margin:0 0 18px;font-size:15px;color:var(--mut)}\n#dwo .f{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}\n#dwo .f button{min-height:44px;padding:0 15px;border-radius:999px;font:600 14px Inter,sans-serif;background:var(--card);color:#e9ecef;border:1px solid var(--pill);cursor:pointer}\n#dwo .f button[aria-pressed=\"true\"]{background:var(--acc);border-color:var(--acc);color:#fff}\n#dwo .f button:focus-visible,#dwo a:focus-visible,#dwo input:focus-visible{outline:3px solid var(--acc2);outline-offset:2px}\n#dwo .srch{display:flex;gap:10px;align-items:center;margin:6px 0 18px}\n#dwo .srch label{font-size:14px;color:var(--mut)}\n#dwo .srch input{flex:1;min-width:0;max-width:420px;min-height:44px;padding:0 14px;border-radius:8px;border:1px solid var(--pill);background:var(--card);color:var(--ink);font:500 15px Inter,sans-serif}\n#dwo .count{font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mut);margin:0 0 12px}\n#dwo .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px}\n#dwo article{background:var(--card);border:1px solid var(--line);border-radius:12px;overflow:hidden;display:flex;flex-direction:column}\n#dwo .pic{position:relative;aspect-ratio:16/9;background:#2b3036;display:flex;align-items:center;justify-content:center;color:#8d949b;font-size:13px;padding:10px;text-align:center}\n#dwo .pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n#dwo .badge{position:absolute;top:10px;left:10px;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;padding:5px 10px;border-radius:6px}\n#dwo .b-sold{background:#f0a040;color:#1a1206}#dwo .b-few{background:#ffd166;color:#1a1206}\n#dwo .bd{padding:16px 18px 18px;display:flex;flex-direction:column;gap:7px;flex-grow:1}\n#dwo .when{margin:0;font-size:13px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--acc2)}\n#dwo h3{margin:0;font:600 20px/1.2 'Space Grotesk',Inter,sans-serif;color:var(--ink)}\n#dwo .where{margin:0;font-size:14px;color:var(--mut)}\n#dwo .acc{margin:2px 0 0;font-size:13.5px;line-height:1.45;color:var(--txt)}\n#dwo .tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}\n#dwo .tags span{font-size:12px;font-weight:600;color:var(--txt);border:1px solid var(--pill);border-radius:999px;padding:4px 10px}\n#dwo .ft{margin-top:auto;padding-top:12px;display:flex;align-items:center;justify-content:space-between;gap:10px}\n#dwo .price{font-size:15px;font-weight:700;color:var(--ink)}\n#dwo .price.na{font-weight:500;font-size:13.5px;color:var(--mut)}\n#dwo a.book{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:8px;font-size:14px;font-weight:700;text-decoration:none;background:var(--acc);color:#fff}\n#dwo a.book.off{background:#2b3036;color:var(--mut)}\n#dwo .more{display:flex;justify-content:center;margin-top:22px}\n#dwo .more button{min-height:44px;padding:0 22px;border-radius:8px;border:1px solid #4a5057;background:transparent;color:#e9ecef;font:600 14px Inter,sans-serif;cursor:pointer}\n#dwo .empty{padding:30px;text-align:center;color:var(--mut);border:1px dashed var(--pill);border-radius:12px}\n#dwo .note{margin:22px 0 0;font-size:13px;color:#8d949b}\n@media (max-width:520px){#dwo{padding:20px 14px 24px;border-radius:0}#dwo h2.t{font-size:30px}#dwo .f{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px}#dwo .f button{flex-shrink:0;white-space:nowrap}}"; document.head.appendChild(s);
  m.innerHTML = "<div id=\"dwo\">\n<div class=\"bar\"></div>\n<h2 class=\"t\">What's On</h2>\n<p class=\"sub\">Shows, gigs, family days and events across Flintshire, Wrexham, Chester and North Wales</p>\n<div class=\"f\" role=\"group\" aria-label=\"When\">\n<button type=\"button\" data-when=\"all\" aria-pressed=\"true\">All dates</button>\n<button type=\"button\" data-when=\"weekend\" aria-pressed=\"false\">This weekend</button>\n<button type=\"button\" data-when=\"week\" aria-pressed=\"false\">Next 7 days</button>\n</div>\n<div class=\"f\" role=\"group\" aria-label=\"Where and what\">\n<button type=\"button\" data-area=\"Flintshire\" aria-pressed=\"false\">Flintshire</button>\n<button type=\"button\" data-area=\"Wrexham\" aria-pressed=\"false\">Wrexham</button>\n<button type=\"button\" data-area=\"Chester and Cheshire\" aria-pressed=\"false\">Chester and Cheshire</button>\n<button type=\"button\" data-area=\"Wider North Wales\" aria-pressed=\"false\">Wider North Wales</button>\n<button type=\"button\" data-flag=\"free\" aria-pressed=\"false\">Free</button>\n<button type=\"button\" data-flag=\"family\" aria-pressed=\"false\">Family</button>\n<button type=\"button\" data-flag=\"access\" aria-pressed=\"false\">Accessible performances</button>\n<button type=\"button\" data-flag=\"cinema\" aria-pressed=\"false\">Cinema</button>\n</div>\n<div class=\"srch\"><label for=\"dwo-q\">Search</label><input id=\"dwo-q\" type=\"search\" placeholder=\"Show, venue or town\" autocomplete=\"off\"></div>\n<p class=\"count\" id=\"dwo-count\" aria-live=\"polite\">Loading listings</p>\n<div class=\"g\" id=\"dwo-g\"></div>\n<div class=\"more\"><button type=\"button\" id=\"dwo-more\" hidden>Show more</button></div>\n<p class=\"note\">Listings come from the venues and are updated twice a day. Times, prices and availability can change, so check with the venue before you go.</p>\n</div>";
})();
(function(){
  var SRC = 'https://jonathansheppard.github.io/deeside-widgets/whatson/events.json';
  var SHOW_PICTURES = true;   // venue publicity pictures: switch off if we decide not to use them
  var PAGE = 36;
  var root = document.getElementById('dwo'), grid = document.getElementById('dwo-g'),
      count = document.getElementById('dwo-count'), more = document.getElementById('dwo-more'), q = document.getElementById('dwo-q');
  var all = [], state = {when: 'all', areas: {}, flags: {}, q: '', shown: PAGE};
  var DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var FAMILY = /\b(panto|pantomime|family|kids|children|cbeebies|baby|toddler|santa|grotto|half term|fun day)\b/i;

  function d(s){ return new Date(s.slice(0,19)); }
  function ymd(x){ return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2); }
  function time(x){ var h=x.getHours(), m=x.getMinutes(); if(!h&&!m) return ''; var ap=h>=12?'pm':'am'; h=h%12||12; return h+(m?'.'+('0'+m).slice(-2):'')+ap; }
  function day(x, yr){ return DAYS[x.getDay()]+' '+x.getDate()+' '+MONTHS[x.getMonth()]+(yr?' '+x.getFullYear():''); }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }

  var today = new Date(); today.setHours(0,0,0,0);
  var thisYear = today.getFullYear();
  function upcoming(e){ var ds=(e.dates&&e.dates.length?e.dates:[e.start]).filter(function(s){return s && d(s)>=today;}); return ds.length?ds:[e.start]; }
  function weekendRange(){ var t=new Date(today), wd=t.getDay(); var fri=new Date(t); fri.setDate(t.getDate()+((5-wd+7)%7)); if(wd===6||wd===0){ fri.setDate(t.getDate()-(wd===6?1:2)); } var sun=new Date(fri); sun.setDate(fri.getDate()+2); return [ymd(fri)<ymd(today)?ymd(today):ymd(fri), ymd(sun)]; }
  function inRange(e, a, b){ return upcoming(e).some(function(s){ var k=s.slice(0,10); return k>=a && k<=b; }); }

  function whenText(e){
    var ds = upcoming(e), first = d(ds[0]), last = d((e.dates&&e.dates.length? e.dates[e.dates.length-1] : e.end) || e.start);
    var yr = first.getFullYear()!==thisYear;
    if (ds.length>1 && ymd(first)!==ymd(last)) {
      var started = d(e.start) < today;
      return (started ? 'On now, to ' : first.getDate()+' '+MONTHS[first.getMonth()]+' to ') + last.getDate()+' '+MONTHS[last.getMonth()]+(last.getFullYear()!==thisYear?' '+last.getFullYear():'');
    }
    var t = time(first);
    if (e.source==='chesterraces' && t) return day(first, yr)+', gates '+t;
    return day(first, yr)+(t?', '+t:'');
  }
  function accessText(e){
    var a = e.access||{}, out=[];
    Object.keys(a).sort().forEach(function(k){ var nx=a[k].filter(function(s){return d(s)>=today;})[0]; if(nx){ var x=d(nx); out.push(k+': '+day(x)+(time(x)?' '+time(x):'')); } });
    return out.slice(0,3).join(' · ');
  }
  function isFamily(e){ return FAMILY.test(e.title) || (e.tags||[]).indexOf('Family')>=0; }
  function hasAccess(e){ return (e.tags||[]).some(function(t){return /BSL|Captioned|Relaxed|Audio|Dementia/.test(t);}) || Object.keys(e.access||{}).some(function(k){return k!=='Welsh language';}); }

  function card(e){
    var price = e.free ? '<span class="price">Free</span>' : (e.price_from!=null ? '<span class="price">From £'+(e.price_from%1? e.price_from.toFixed(2) : e.price_from)+'</span>' : '<span class="price na">See venue for prices</span>');
    var sold = e.status==='Sold out', badge = sold ? '<span class="badge b-sold">Sold out</span>' : (e.status==='Few left' ? '<span class="badge b-few">Few left</span>' : '');
    var pic = (SHOW_PICTURES && e.image) ? '<img src="'+esc(e.image)+'" alt="" loading="lazy" onerror="this.remove()">' : '';
    var tags = (e.tags||[]).slice(); if (e.free && tags.indexOf('Free')<0) tags.unshift('Free'); if (isFamily(e)) tags.unshift('Family'); if (e.category==='cinema') tags.push('Cinema');
    var acc = accessText(e);
    var title = e.title.replace(/\s*\((sold out|cancelled)\)\s*$/i,'');
    return '<article><div class="pic">'+esc(e.venue)+pic+badge+'</div><div class="bd">'+
      '<p class="when">'+esc(whenText(e))+'</p><h3>'+esc(title)+'</h3><p class="where">'+esc(e.venue)+', '+esc(e.town)+'</p>'+
      (acc?'<p class="acc">'+esc(acc)+'</p>':'')+
      (tags.length?'<div class="tags">'+tags.slice(0,4).map(function(t){return '<span>'+esc(t)+'</span>';}).join('')+'</div>':'')+
      '<div class="ft">'+price+(sold?'<a class="book off" href="'+esc(e.link)+'" target="_blank" rel="noopener">Details</a>':'<a class="book" href="'+esc(e.link)+'" target="_blank" rel="noopener" aria-label="Book '+esc(title)+'">Book</a>')+'</div></div></article>';
  }

  function render(){
    var list = all.filter(function(e){
      var cin = !!state.flags.cinema;
      if (cin !== (e.category==='cinema')) return false;
      var areas = Object.keys(state.areas).filter(function(k){return state.areas[k];});
      if (areas.length && areas.indexOf(e.area)<0) return false;
      if (state.flags.free && !e.free) return false;
      if (state.flags.family && !isFamily(e)) return false;
      if (state.flags.access && !hasAccess(e)) return false;
      if (state.when==='weekend'){ var w=weekendRange(); if(!inRange(e,w[0],w[1])) return false; }
      if (state.when==='week'){ var b=new Date(today); b.setDate(b.getDate()+7); if(!inRange(e,ymd(today),ymd(b))) return false; }
      if (state.q){ var h=(e.title+' '+e.venue+' '+e.town).toLowerCase(); if(h.indexOf(state.q)<0) return false; }
      return true;
    }).sort(function(a,b){ return upcoming(a)[0] < upcoming(b)[0] ? -1 : 1; });
    count.textContent = list.length ? list.length+(list.length===1?' event':' events') : 'No events match';
    grid.innerHTML = list.length ? list.slice(0, state.shown).map(card).join('') : '<div class="empty">Nothing matches those filters. Try fewer filters or a different search.</div>';
    more.hidden = list.length <= state.shown;
  }

  root.addEventListener('click', function(ev){
    var b = ev.target.closest('button'); if(!b || !root.contains(b)) return;
    if (b.id==='dwo-more'){ state.shown += PAGE; render(); return; }
    if (b.dataset.when){ state.when=b.dataset.when; root.querySelectorAll('[data-when]').forEach(function(x){x.setAttribute('aria-pressed', x===b?'true':'false');}); }
    else if (b.dataset.area){ state.areas[b.dataset.area]=!state.areas[b.dataset.area]; b.setAttribute('aria-pressed', state.areas[b.dataset.area]?'true':'false'); }
    else if (b.dataset.flag){ state.flags[b.dataset.flag]=!state.flags[b.dataset.flag]; b.setAttribute('aria-pressed', state.flags[b.dataset.flag]?'true':'false'); }
    else return;
    state.shown = PAGE; render();
  });
  q.addEventListener('input', function(){ state.q = q.value.trim().toLowerCase(); state.shown = PAGE; render(); });

  fetch(SRC, {cache: 'no-cache'}).then(function(r){ return r.json(); }).then(function(j){
    all = (j.events||[]).filter(function(e){ return e.status!=='Past or cancelled'; }); render();
  }).catch(function(){ count.textContent = 'Listings could not be loaded just now. Please try again later.'; });
})();
