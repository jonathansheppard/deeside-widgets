/* Deeside.com What's On hub (29 Nov 2026). Page deeside.com/whats-on (template new-fullwide.php), content:
   <div id="dwh"></div><script src="https://jonathansheppard.github.io/deeside-widgets/whatson/hub.js" defer></script>
   Layout follows deeside.com/business: lead story + latest stories (WordPress category "What's On", slug whats-on-news),
   sidebar (send us your event, flexible boxes from featured.json, picks, email sign-up), then the listings.
   Listings: whatson/events.json (Mac Mini whatson_fetch.py, 05:50 and 17:50). Food: tag food-and-drink.
   Picks and sidebar boxes: whatson/featured.json. */
(function () {
  var root = document.getElementById('dwh'); if (!root) return;
  var BASE = 'https://jonathansheppard.github.io/deeside-widgets/whatson/';
  var CAT_STORIES = 'whats-on-news', TAG_FOOD = 'food-and-drink';
  var FLYER = 'https://www.deeside.com/send-us-your-event/';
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
    '#dwh .ql{margin:24px 0 0;padding:12px 0;border-top:1px solid #e1e4dd;border-bottom:1px solid #e1e4dd;display:flex;flex-wrap:wrap;align-items:center;gap:8px}',
    '#dwh .ql button,#dwh .f button{min-height:40px;padding:0 15px;border:1px solid #a9b39d;border-radius:22px;background:#f2f5ee;color:#2d2d2d;font:600 14px "Open Sans",sans-serif;cursor:pointer}',
    '#dwh .ql button:hover,#dwh .f button:hover{border-color:#2d2d2d}',
    '#dwh .ql .tt{font-size:15px;font-weight:800;color:#222;padding:6px 6px 6px 0}',
    '#dwh .tb{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}#dwh .tb .f{margin:0}',
    '#dwh .sel{display:flex;gap:8px}',
    '#dwh .sel select{-webkit-appearance:none;appearance:none;min-height:40px;padding:0 34px 0 15px;border:1px solid #a9b39d;border-radius:22px;background:#f2f5ee url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%278%27%3E%3Cpath d=%27M1 1l5 5 5-5%27 fill=%27none%27 stroke=%27%232d2d2d%27 stroke-width=%272%27/%3E%3C/svg%3E") no-repeat right 14px center;color:#2d2d2d;font:600 14px "Open Sans",sans-serif;cursor:pointer}',
    '#dwh .sel select:hover{border-color:#2d2d2d}',
    '#dwh .sel select.on{background-color:#2d2d2d;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%278%27%3E%3Cpath d=%27M1 1l5 5 5-5%27 fill=%27none%27 stroke=%27%23ffffff%27 stroke-width=%272%27/%3E%3C/svg%3E");border-color:#2d2d2d;color:#fff;font-weight:700}',
    '@media (max-width:760px){#dwh .ql{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}#dwh .ql::-webkit-scrollbar{display:none}#dwh .ql button,#dwh .ql .tt{flex:0 0 auto;white-space:nowrap}}',
    '#dwh .ql button[aria-pressed="true"],#dwh .f button[aria-pressed="true"]{background:#2d2d2d;border-color:#2d2d2d;color:#fff;font-weight:700}',
    '#dwh .clr{margin-left:10px;background:none;border:0;font:600 13px "Open Sans",sans-serif;color:' + P + ';cursor:pointer;text-decoration:underline}',
    '#dwh .cols{margin-top:30px;display:grid;grid-template-columns:2fr 1fr;gap:28px;align-items:start}',
    '#dwh h2.sec{margin:0;font-size:24px;font-weight:800;color:#222;border-bottom:3px solid #222;padding-bottom:8px}',
    '#dwh .hint{margin:8px 0 12px;font-size:14px;color:#555}',
    '#dwh .f{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}',
    '#dwh button:focus-visible,#dwh a:focus-visible,#dwh input:focus-visible,#dwh select:focus-visible{outline:3px solid #b9a3ff;outline-offset:2px}',
    '#dwh .q{display:flex;gap:12px;align-items:center;margin:0 0 6px}',
    '#dwh .q input{flex:1;min-width:0;min-height:40px;padding:0 12px;border:1px solid #c4c9be;font:500 15px "Open Sans",sans-serif}',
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
    '#dwh .mkt{margin-top:22px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 24px;background:#f5f2fd;border:1px solid #ddd5f2;border-left:4px solid ' + P + ';padding:12px 16px}',
    '#dwh .mkt b.lb{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:' + P + '}#dwh .mkt .nx{font-size:17px;font-weight:800;color:#222}',
    '#dwh .mkt span{font-size:14px;color:#333}#dwh .mkt a{font-size:14px;font-weight:700;color:' + P + '}',
    '#dwh .fbx{margin-top:22px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}',
    '#dwh .fbx > div{border:1px solid #e1e4dd;border-top:4px solid ' + P + ';background:#fff;padding:14px 16px}',
    '#dwh .fbx > div.lil{background:#f5f2fd;border-color:#ddd5f2;border-top-color:' + P + '}',
    '#dwh .fbx h3{margin:0;font-size:18px;font-weight:800;color:#222}#dwh .fbx .sub{margin:4px 0 8px;font-size:13px;color:#555}',
    '#dwh .fbx .it{display:block;padding:7px 0;border-bottom:1px solid #e1e4dd;color:#222;text-decoration:none}#dwh .fbx .it:last-child{border-bottom:0}',
    '#dwh .fbx .it b{display:block;font-size:15px}#dwh .fbx .it span{display:block;font-size:13px;color:#555;margin-top:1px}',
    '#dwh .fbx a.more{display:inline-block;margin-top:8px;font-size:14px;font-weight:700;color:' + P + '}',
    '#dwh .fsrc{margin-top:10px;font-size:12.5px;color:#666}',
    '@media (max-width:860px){#dwh .fbx{grid-template-columns:1fr}}',
    '#dwh .vw{display:flex;gap:0;flex:0 0 auto}#dwh .vw button{min-height:40px;padding:0 12px;font:600 13px "Open Sans",sans-serif;background:#fff;color:#222;border:1px solid #c4c9be;cursor:pointer}',
    '#dwh .vw button+button{border-left:0}#dwh .vw button[aria-pressed="true"]{background:#222;color:#fff;border-color:#222}',
    '#dwh .dh{clear:both;margin:22px 0 10px;font-size:17px;font-weight:800;color:#222;border-bottom:2px solid #222;padding-bottom:6px}#dwh .dh:first-child{margin-top:8px}',
    '#dwh .dh small{font-size:13px;font-weight:600;color:#555;margin-left:8px}',
    '#dwh .eg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}',
    '#dwh a.ec{display:flex;flex-direction:column;background:#fff;border:1px solid #e1e4dd;color:#222;text-decoration:none}',
    '#dwh a.ec:hover h4{color:' + P + '}',
    '#dwh .ec .im{position:relative;aspect-ratio:16/10;background:#f5f2fd;overflow:hidden}#dwh .ec .im img{position:relative;z-index:1;width:100%;height:100%;object-fit:cover;display:block}',
    '#dwh a.ec.noimg .bd{border-top:4px solid ' + P + '}',
    '#dwh .ec .im .ph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:10px;text-align:center;font-weight:800;font-size:15px;color:' + P + '}',
    '#dwh .ec .st{position:absolute;z-index:2;left:0;bottom:0;background:#a23b00;color:#fff;font-size:12px;font-weight:700;padding:3px 8px}',
    '#dwh .ec .st.few{background:#222}',
    '#dwh .ec .bd{padding:10px 12px 12px;display:flex;flex-direction:column;gap:4px}',
    '#dwh .ec .lb{font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:' + P + '}',
    '#dwh .ec h4{margin:0;font-size:16px;font-weight:800;line-height:1.3}',
    '#dwh .ec .m{font-size:13.5px;color:#555}#dwh .ec .tp{font-size:13.5px;font-weight:700;color:#222}#dwh .ec .a{font-size:12.5px;color:#333}',
    '@media (max-width:980px){#dwh .eg{grid-template-columns:repeat(2,minmax(0,1fr))}}',
    '@media (max-width:520px){#dwh .eg{gap:10px}#dwh .ec h4{font-size:14.5px}#dwh .ec .bd{padding:8px 9px 10px}}',
    '#dwh .wx{margin:14px 0 0;display:flex;flex-wrap:wrap;gap:0;border:1px solid #ddd5f2;background:#f5f2fd}',
    '#dwh .wx div{flex:1 1 150px;padding:10px 14px;border-right:1px solid #ddd5f2}#dwh .wx div:last-child{border-right:0}',
    '#dwh .wx b{display:block;font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:' + P + '}#dwh .wx span{display:block;font-size:14.5px;color:#222;margin-top:3px}',
    '#dwh .walks{margin-top:16px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}',
    '#dwh .walk{border:1px solid #e1e4dd;border-top:4px solid ' + P + ';background:#fff;padding:14px 16px 16px}',
    '#dwh .walk h3{margin:0;font-size:19px;font-weight:800;color:#222}#dwh .walk .tn{font-size:13px;color:#555;margin-top:2px}',
    '#dwh .walk .k{margin:10px 0 0;font-size:14.5px;font-weight:700;color:#222}',
    '#dwh .walk p{margin:8px 0 0;font-size:14.5px;line-height:1.5;color:#333}',
    '#dwh .walk dl{margin:10px 0 0;display:grid;grid-template-columns:92px 1fr;gap:5px 10px;font-size:14px}',
    '#dwh .walk dt{color:#555}#dwh .walk dd{margin:0;color:#222}',
    '#dwh .walk .tide{margin-top:10px;padding:8px 10px;background:#f5f2fd;font-size:14px;color:#222}',
    '#dwh .walk .warn{margin-top:10px;font-size:13.5px;color:#7a2e00}',
    '#dwh .walk details{margin-top:10px}#dwh .walk summary{cursor:pointer;font-size:14px;font-weight:700;color:' + P + '}#dwh .walk .k{margin-top:6px}',
    '#dwh .walk a.go{display:inline-block;margin-top:10px;font-size:14px;font-weight:700;color:' + P + '}',
    '#dwh .wsrc{margin-top:12px;font-size:12.5px;color:#666}',
    '@media (max-width:760px){#dwh .walks{grid-template-columns:1fr}}',
    '#dwh .band{margin-top:44px;background:#f5f2fd;border:1px solid #ddd5f2;border-top:4px solid ' + P + ';padding:22px 24px;display:flex;gap:24px;align-items:center;justify-content:space-between;flex-wrap:wrap}',
    '#dwh .band h2{margin:0;font-size:22px;font-weight:800;color:#222}#dwh .band p{margin:8px 0 0;font-size:15px;line-height:1.55;color:#333;max-width:620px}',
    '#dwh .note{margin:26px 0 0;font-size:13px;color:#555}',
    '#dwh .top{display:grid;grid-template-columns:2fr 1fr;gap:28px;align-items:start}',
    '#dwh .leadst{position:relative;display:block;border-radius:10px;overflow:hidden;aspect-ratio:16/10;background:#2b2b2b}',
    '#dwh .leadst img{width:100%;height:100%;object-fit:cover;display:block}',
    '#dwh .leadst .ov{position:absolute;left:0;right:0;bottom:0;padding:60px 22px 18px;background:linear-gradient(transparent,rgba(0,0,0,.82))}',
    '#dwh .chip{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;padding:3px 7px;border-radius:3px;background:' + P + ';color:#fff}',
    '#dwh .leadst h2{margin:10px 0 6px;font-size:30px;font-weight:800;line-height:1.2;color:#fff}',
    '#dwh .leadst .d{font-size:13px;color:#e6e6e6}',
    '#dwh .leadst:hover h2{text-decoration:underline}',
    '#dwh .grid{margin-top:14px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}',
    '#dwh .card{display:flex;flex-direction:column;border:1px solid #e1e4dd;border-radius:10px;overflow:hidden;background:#fff}',
    '#dwh .card .img{aspect-ratio:16/9}#dwh .card .bd{padding:12px 14px 16px;display:flex;flex-direction:column;gap:8px}',
    '#dwh .card h3{margin:0;font-size:18px;font-weight:800;line-height:1.3;color:#222}#dwh .card .d{font-size:13px;color:#555}',
    '#dwh .card:hover h3{color:' + P + '}',
    '#dwh .wbox{border:1px solid #e1e4dd;border-radius:10px;padding:16px 18px;background:#fff}.wbox:empty,#dwh-boxes:empty{display:none}',
    '#dwh .wbox h3{margin:0 0 6px;font-size:18px;font-weight:800;color:#222;border-bottom:2px solid #222;padding-bottom:7px}',
    '#dwh .dbox{background:#221f2b;border-radius:10px;padding:18px;color:#fff}#dwh .dbox h3{margin:0;font-size:19px;font-weight:800;color:#fff}',
    '#dwh .dbox p{margin:8px 0 0;font-size:14.5px;line-height:1.5;color:#e4e0f0}',
    '#dwh .sig label{display:block;font-size:13px;font-weight:700;margin-top:10px;color:#333}',
    '#dwh .sig input{width:100%;min-height:42px;margin-top:4px;padding:0 10px;border:1px solid #c4c9be;font:15px "Open Sans",sans-serif}',
    '#dwh .sig button{margin-top:10px;min-height:42px;padding:0 18px;border:0;background:' + P + ';color:#fff;font:700 14px "Open Sans",sans-serif;cursor:pointer}',
    '#dwh .sig small{display:block;margin-top:8px;font-size:12px;color:#555}',
    '#dwh section.lst-sec{margin-top:44px}',
    '@media (max-width:760px){#dwh .top,#dwh .grid{grid-template-columns:1fr}#dwh .leadst h2{font-size:23px}}',
    '@media (max-width:760px){#dwh .feat,#dwh .cols{grid-template-columns:1fr}#dwh .stories{grid-template-columns:1fr}',
    '#dwh .row{grid-template-columns:84px minmax(0,1fr)}#dwh .row .b,#dwh .row .so{grid-column:2}#dwh .lead h2{font-size:23px}}',
    '#dwh .bnd{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:28px;align-items:start;margin-top:44px}#dwh .bnd.top{margin-top:0}#dwh .bnd[hidden]{display:none}',
    '#dwh .bnd > aside{display:flex;flex-direction:column;gap:24px}',
    '#dwh .ss + .ss{margin-top:40px}',
    '#dwh .sst{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:22px;margin-top:14px}#dwh .sst.one,#dwh .sst:empty{grid-template-columns:1fr}#dwh .sst:empty{display:none}',
    '#dwh .sst .bg{display:flex;flex-direction:column;gap:8px;color:#222}#dwh .sst .bg .img{aspect-ratio:16/10}',
    '#dwh .sst .bg h3{margin:0;font-size:21px;font-weight:800;line-height:1.25;color:#222}#dwh .sst .d{font-size:13px;color:#555}',
    '#dwh .sst .sm a{display:grid;grid-template-columns:112px minmax(0,1fr);gap:12px;padding:0 0 12px;margin-bottom:12px;border-bottom:1px solid #e1e4dd;color:#222}',
    '#dwh .sst .sm a:last-child{border-bottom:0;margin-bottom:0}#dwh .sst .sm .img{aspect-ratio:4/3}',
    '#dwh .sst .sm h3{margin:0 0 4px;font-size:15.5px;font-weight:800;line-height:1.3;color:#222}',
    '#dwh .sst a:hover h3{color:' + P + '}#dwh .sst a:hover{text-decoration:none}',
    '#dwh .bnd .tool{display:block;margin-top:16px;color:#222}#dwh .bnd .tool h3{margin:4px 0 0;font-size:16px;font-weight:800}',
    '#dwh .bnd aside .fbx{grid-template-columns:1fr;margin-top:0}#dwh .fev{grid-template-columns:1fr}#dwh .fev:empty{display:none}',
    '#dwh #dwh-lstband > aside{position:sticky;top:90px}',
    '#dwh .ql .mo{display:none}@media (max-width:760px){#dwh .ql .mo{display:inline-block}}',
    '#dwh .bnd aside .wx{margin:0;display:block;border:0;background:none}#dwh .bnd aside .wx div{border:0;border-bottom:1px solid #e1e4dd;padding:9px 0}#dwh .bnd aside .wx div:last-child{border-bottom:0}',
    '#dwh .walks{grid-template-columns:repeat(2,minmax(0,1fr))}#dwh #dwh-wst{margin-bottom:8px}',
    '#dwh h3.sub{margin:28px 0 0;font-size:19px;font-weight:800;color:#222;border-bottom:1px solid #222;padding-bottom:6px}#dwh .sst:empty + #dwh-walks-sub h3.sub{margin-top:16px}',
    '#dwh .lnkp{margin:18px 0 0}#dwh .lnk{background:none;border:0;padding:0;font:700 15px "Open Sans",sans-serif;color:' + P + ';cursor:pointer;text-decoration:underline}',
    '@media (max-width:760px){#dwh .bnd{grid-template-columns:1fr;gap:24px;margin-top:32px}#dwh .sst{grid-template-columns:1fr}#dwh .sst .sm a{grid-template-columns:96px minmax(0,1fr)}#dwh #dwh-lstband > aside .lst{display:none}#dwh #dwh-lstband > aside{position:static}#dwh .walks{grid-template-columns:1fr}}',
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
  function run(e) { if (e.open_end || e.span) return true; var u = up(e); return u.length > 1 && ymd(d(u[0])) !== ymd(lastDate(e)); }
  function whenShort(e) { var u = up(e), f = d(u[0]); if (run(e)) return (d(e.start) < today ? 'On now' : dayStr(f, true)); return dayStr(f, true); }
  function whenLong(e) {
    var u = up(e), f = d(u[0]), l = lastDate(e);
    if (e.open_end) return d(e.start) < today ? 'On now' : 'From ' + dayStr(f, true);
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

  var all = [], state = { view: 'cards', when: 'all', area: {}, flag: {}, type: '', q: '', shown: 24 };

  root.innerHTML =
    '<div class="sp">Put your venue or event in front of Deeside.com readers. <a href="https://www.deeside.com/advertise/">Sponsor this section</a></div>' +
    '<div class="intro"><p>Shows, gigs, family days and events across Flintshire, Wrexham, Chester and North Wales.</p><span class="dt">' +
    LONG_DAY[today.getDay()] + ' ' + today.getDate() + ' ' + LONG_MON[today.getMonth()] + ' ' + YR + '</span></div>' +
    // Band 1: lead and latest stories, with Send us your event and Just announced beside them
    '<div class="bnd top"><div id="dwh-main">' +
    '<div id="dwh-lead"></div>' +
    '<h2 class="sec" style="margin-top:28px">Latest stories</h2><p class="hint">Culture, shows and things to do. Supplied stories are checked and edited by Deeside.com.</p>' +
    '<div class="grid" id="dwh-feats"></div></div>' +
    '<aside aria-label="Just announced">' +
    '<div class="dbox"><h3>Send us your event</h3><p>Shows, gigs, fairs, walks, club nights, coffee mornings. Send a photo of the flyer or fill in the details. We check every listing before it goes up.</p>' +
    '<a class="btn" href="' + FLYER + '">Send us your event</a></div>' +
    '<div class="lst" id="dwh-new"></div>' +
    '<div id="dwh-boxes" style="display:flex;flex-direction:column;gap:24px"></div></aside></div>' +
    '<div class="ql" role="group" aria-label="Things to do"><span class="tt">Things to do</span>' +
    ['Shows and theatre', 'Music and nightlife', 'Comedy'].map(function (t) {
      return '<button type="button" data-ql="type:' + t + '">' + t + '</button>'; }).join('') + '<button type="button" data-go="dwh-days-sec">Days out</button>' +
    '<button type="button" data-ql="type:Talks and workshops">Talks and workshops</button><button type="button" data-go="dwh-walks-sub">Walks</button><button type="button" data-go="dwh-food-sec">Eat and drink</button><button type="button" class="mo" data-go="dwh-list">Full listings</button></div>' +
    // Band 2: story sections from the Things to do ticks, with picks and the sign-up beside them
    '<div class="bnd" id="dwh-secband"><div id="dwh-secs"></div>' +
    '<aside aria-label="Our picks" id="dwh-secside"><div class="wbox" id="dwh-picks"></div>' +
    '</aside></div>' +
    // Band 3: eat and drink, with the hygiene and food events boxes beside them
    '<div class="bnd" id="dwh-food-sec"><section aria-label="Eat and drink"><h2 class="sec">Eat and drink</h2><div class="sst" id="dwh-food"></div>' +
    '<div class="mkt" id="dwh-mkt"></div><div class="fbx fev" id="dwh-fev"></div></section>' +
    '<aside aria-label="Food data"><div class="fbx" id="dwh-fbx"></div><p class="fsrc" id="dwh-fsrc"></p></aside></div>' +
    // Band 4: full listings, with venues beside them
    '<div class="bnd lst-sec" id="dwh-lstband"><section aria-label="Coming up" id="dwh-list">' +
    '<h2 class="sec">What\'s on</h2><p class="hint">Shows and events from 17 venues, updated twice a day. Choose a date, an area or a type of event.</p>' +
    '<div class="tb"><div class="f" role="group" aria-label="When"><button type="button" data-when="all" aria-pressed="true">All dates</button>' +
    '<button type="button" data-when="weekend" aria-pressed="false">This weekend</button><button type="button" data-when="week" aria-pressed="false">Next 7 days</button></div>' +
    '<div class="sel"><select id="dwh-area" aria-label="Area"><option value="">All areas</option>' +
    ['Flintshire', 'Wrexham', 'Chester and Cheshire', 'Wider North Wales'].map(function (a) { return '<option value="' + a + '">' + a + '</option>'; }).join('') + '</select>' +
    '<select id="dwh-flag" aria-label="Type of event"><option value="">All types</option><option value="free">Free</option><option value="family">Family</option>' +
    '<option value="xmas">Christmas</option><option value="access">Accessible</option><option value="cinema">Cinema</option></select></div></div>' +
    '<div class="q"><input id="dwh-q" type="search" placeholder="Search by show, venue or town" aria-label="Search listings" autocomplete="off">' +
    '<div class="vw" role="group" aria-label="View"><button type="button" data-view="cards" aria-pressed="true">Pictures</button><button type="button" data-view="list" aria-pressed="false">List</button></div></div>' +
    '<p class="cnt" id="dwh-cnt" aria-live="polite">Loading listings</p><div id="dwh-rows"></div>' +
    '<button type="button" class="more" id="dwh-more" hidden>Show more</button></section>' +
    '<aside aria-label="Venues"><div class="lst" id="dwh-ven"></div>' +
    '<div class="wbox sig"><h3>Get Deeside in your inbox</h3><p style="margin:6px 0 0;font-size:14.5px;color:#333">The top stories, roads, trains and cheapest fuel near you, at 7am. Free.</p>' +
    '<form action="https://app.kit.com/forms/10138030/subscriptions" method="post"><label for="dwh-em">Email address</label>' +
    '<input id="dwh-em" type="email" name="email_address" placeholder="Your email address" required><button type="submit">Sign up</button></form>' +
    '<small>Unsubscribe any time. Emails are sent by Kit. <a href="https://www.deeside.com/privacy-policy-further-information/">Privacy policy</a></small></div>' +
    '</aside></div>' +
    // Band 6: days out (stories ticked Days out or Walks and outdoors, then the walks), with the weather and tides beside them
    '<div class="bnd" id="dwh-days-sec"><section aria-label="Days out"><h2 class="sec">Days out</h2>' +
    '<div class="sst" id="dwh-wst"></div>' +
    '<div id="dwh-walks-sub"><h3 class="sub">Walks</h3>' +
    '<p class="hint">Five of the best near Deeside, from a stroll to a proper climb. Tap a walk for start points, toilets, dogs and buggies.</p>' +
    '<div class="walks" id="dwh-walks"></div><p class="wsrc" id="dwh-wsrc"></p></div>' +
    '<p class="lnkp"><button type="button" class="lnk" data-ql="type:Days out">See all days out in the listings</button></p></section>' +
    '<aside aria-label="Weather"><div class="wbox"><h3>Weather for a day out</h3><div class="wx" id="dwh-wx"></div></div>' +
    '</aside></div>' +
    '<div class="band"><div><h2>Running something local?</h2><p>Send us a photo of the flyer, or fill in the date, time, place and price. We check it before it goes on the page. Community events are listed free.</p></div>' +
    '<a class="btn" href="' + FLYER + '">Send us your event</a></div>' +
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

  function miniRow(e) {
    return '<a class="it" href="' + esc(e.link) + '" target="_blank" rel="noopener"><b>' + esc(title(e)) + '</b><span>' +
      esc(place(e)) + ' · ' + esc(whenShort(e)) + (price(e) ? ' · ' + esc(price(e)) : '') + (e.status === 'Sold out' ? ' · sold out' : '') + '</span></a>';
  }
  function picksBox(cfg) {
    var boxRe = (cfg.boxes || []).map(function (b) { try { return new RegExp('\\b(' + b.match + ')\\b', 'i'); } catch (x) { return null; } }).filter(Boolean);
    var inBox = function (e) { return boxRe.some(function (r) { return r.test(e.title); }); };
    var ok = function (e) { return e.image && e.category !== 'cinema' && e.status !== 'Sold out' && !inBox(e) && !weekly(e) && !/\bschools?\b/i.test(e.title); };
    var pick = (cfg.ids || []).map(function (id) { return all.filter(function (x) { return x.id === id; })[0]; }).filter(function (e) { return e && ok(e); });
    var soon = new Date(today); soon.setDate(soon.getDate() + 30);
    var seenV = {}; pick.forEach(function (e) { seenV[e.venue.split(' (')[0]] = 1; });
    all.filter(function (e) { return ok(e) && d(up(e)[0]) <= soon && /Music|Comedy|Shows|Days out/.test((e.types || []).join(' ')); })
      .sort(function (a, b) { return (a.area === 'Flintshire' ? 0 : 1) - (b.area === 'Flintshire' ? 0 : 1) || (up(a)[0] < up(b)[0] ? -1 : 1); })
      .forEach(function (e) { var v = e.venue.split(' (')[0]; if (pick.length < 4 && !seenV[v]) { seenV[v] = 1; pick.push(e); } });
    if (!pick.length) return '';
    var L = pick[0];
    return '<h3>Our picks</h3><a href="' + esc(L.link) + '" target="_blank" rel="noopener" style="display:block;margin:8px 0 4px">' + img(L.image, '') + '</a>' +
      '<div class="lst">' + pick.map(miniRow).join('') + '</div>';
  }

  function matchBox(b) {
    var re; try { re = new RegExp('\\b(' + b.match + ')\\b', 'i'); } catch (x) { return ''; }
    var seen = {}, items = all.filter(function (e) { return e.category !== 'cinema' && re.test(e.title) && !/\bschools?\b/i.test(e.title); })
      .sort(function (a, c) { return up(a)[0] < up(c)[0] ? -1 : 1; })
      .filter(function (e) { var k = title(e).toLowerCase() + '|' + e.venue.split(' (')[0]; if (seen[k]) return false; seen[k] = 1; return true; })
      .slice(0, b.limit || 6);
    if (!items.length) return '';
    return '<div class="wbox"><h3>' + esc(b.title) + '</h3><div class="lst">' + items.map(miniRow).join('') + '</div></div>';
  }


  var WD = ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'];
  function weekly(e) {
    var u = up(e); if (u.length < 3) return '';
    var k = d(u[0]).getDay(), gap = function (s, i) { return (d(s) - d(u[i - 1])) / 864e5; };
    if (u.slice(0, 8).every(function (s, i) { return d(s).getDay() === k && (!i || (gap(s, i) >= 6 && gap(s, i) <= 8)); })) return 'Every ' + WD[k].slice(0, -1);
    if (u.slice(0, 6).every(function (s, i) { return d(s).getDay() === k && (!i || (gap(s, i) >= 27 && gap(s, i) <= 36)); })) return 'Monthly on ' + WD[k].slice(0, -1) + 's, next ' + dayStr(d(u[0]));
    return '';
  }
  function place(e) { var v = e.venue.split(' (')[0]; return v.toLowerCase().indexOf(String(e.town || '').toLowerCase()) >= 0 ? v : v + ', ' + e.town; }
  function label(e) { var t = (e.types || [])[0]; return t === 'Shows and theatre' ? 'Theatre' : (t || (e.category === 'cinema' ? 'Cinema' : '')); }
  var FB = { 'Cinema': 'cinema', 'Shows and theatre': 'theatre', 'Music and nightlife': 'music', 'Comedy': 'comedy', 'Talks and workshops': 'talks', 'Days out': 'daysout', 'Family': 'family', 'Food and drink': 'food' };
  function fallback(e) { var t = (e.types || [])[0] || (e.category === 'cinema' ? 'Cinema' : ''); return BASE + 'fallback/' + (FB[t] || 'general') + '.svg'; }
  function card(e, showDay) {
    var u = up(e), f = d(u[0]), pr = price(e), ac = access(e, 1), wk = weekly(e), t = tm(f);
    var when = wk ? wk + (t ? ', ' + t : '') : (e.open_end ? (d(e.start) < today ? 'On now' : 'From ' + dayStr(f, true)) : run(e) ? (d(e.start) < today ? 'On now' : dayStr(f, true)) + ' to ' + dayStr(lastDate(e), true) : (showDay ? dayStr(f) + (t ? ', ' : '') : '') + t);
    var st = e.status === 'Sold out' ? '<span class="st">Sold out</span>' : (e.status === 'Few left' ? '<span class="st few">Few tickets left</span>' : '');
    var fb = fallback(e);
    return '<a class="ec" href="' + esc(e.link) + '" target="_blank" rel="noopener"><span class="im">' +
      '<span class="ph">' + esc(e.venue.split(' (')[0]) + '</span><img src="' + esc(e.image || fb) + '" alt="" loading="lazy" onerror="if(this.src!==\'' + fb + '\')this.src=\'' + fb + '\';else this.remove()">' + st + '</span>' +
      '<span class="bd">' + (label(e) ? '<span class="lb">' + esc(label(e)) + '</span>' : '') + '<h4>' + esc(title(e)) + '</h4>' +
      '<span class="m">' + esc(place(e)) + '</span>' +
      ((when || pr) ? '<span class="tp">' + esc([when, pr].filter(Boolean).join(' · ')) + '</span>' : '') +
      (ac ? '<span class="a">' + esc(ac) + '</span>' : '') + '</span></a>';
  }
  function soldLast(arr) { return arr.map(function (e, i) { return [e.status === 'Sold out' ? 1 : 0, i, e]; }).sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; }).map(function (x) { return x[2]; }); }
  function soldLastByDay(arr) { return arr.map(function (e, i) { return [up(e)[0].slice(0, 10), e.status === 'Sold out' ? 1 : 0, i, e]; }).sort(function (x, y) { return (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0) || x[1] - y[1] || x[2] - y[2]; }).map(function (x) { return x[3]; }); }
  function cardsView(list) {
    var tom = new Date(today); tom.setDate(tom.getDate() + 1);
    var w = weekend(), wk = new Date(today), far = new Date(today); wk.setDate(wk.getDate() + 7); far.setDate(far.getDate() + 92);
    var B = [['onnow', 'On now', 'shows already open that you can still catch'], ['today', 'Today', dayStr(today)], ['tom', 'Tomorrow', dayStr(tom)],
             ['wend', 'This weekend', ''], ['week', 'Next seven days', ''], ['later', 'Coming up', ''],
             ['reg', 'Regulars', 'weekly and monthly quizzes, clubs and nights'], ['season', 'All season', 'tours and trails running for months']];
    var g = {}; B.forEach(function (b) { g[b[0]] = []; });
    var rest = [];
    list.forEach(function (e) {
      var started = run(e) && d(e.start) < today;
      if (started && e.open_end) return g.onnow.push(e);
      if (weekly(e)) return g.reg.push(e);
      if (started && lastDate(e) > far) return g.season.push(e);
      if (started) return g.onnow.push(e);
      rest.push(e);
    });
    g.onnow = g.onnow.slice(0, 9); g.season = g.season.slice(0, 6); g.reg = g.reg.slice(0, 9);
    rest.slice(0, state.shown).forEach(function (e) {
      var k = up(e)[0].slice(0, 10);
      if (k === ymd(today)) return g.today.push(e);
      if (k === ymd(tom)) return g.tom.push(e);
      if (k >= w[0] && k <= w[1]) return g.wend.push(e);
      if (k <= ymd(wk)) return g.week.push(e);
      g.later.push(e);
    });
    var merged = {};
    ['today', 'tom', 'wend', 'week'].forEach(function (k, i, ks) {       // fold small groups into the next one
      var nx = ks[i + 1] || 'later';
      if (g[k].length && g[k].length < 3) {
        g[nx] = g[k].concat(g[nx]); g[k] = []; merged[nx] = true;
        if (k === 'today' && nx === 'tom') { B[2][1] = 'Today and tomorrow'; B[2][2] = ''; }
      }
    });
    state.restLen = rest.length;
    return B.filter(function (b) { return g[b[0]].length; }).map(function (b) {
      var showDay = merged[b[0]] || ['wend', 'week', 'later', 'onnow', 'season'].indexOf(b[0]) >= 0;
      return '<h3 class="dh">' + b[1] + (b[2] ? ' <small>' + b[2] + '</small>' : '') + '</h3><div class="eg">' + (['today', 'tom', 'wend', 'week', 'later'].indexOf(b[0]) >= 0 ? soldLastByDay(g[b[0]]) : soldLast(g[b[0]])).map(function (e) { return card(e, showDay); }).join('') + '</div>';
    }).join('');
  }



  function listRows() {
    var list = all.filter(function (e) {
      var wantCin = !!state.flag.cinema || state.type === 'Cinema';
      if (wantCin !== (e.category === 'cinema')) return false;
      if (state.type && (e.types || []).indexOf(state.type) < 0) return false;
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
    cnt.innerHTML = (state.type ? esc(state.type) + ': ' : '') + (list.length ? list.length + (list.length === 1 ? ' event' : ' events') : 'no events match') +
      (state.type ? ' <button type="button" class="clr" data-clear="1">Show everything</button>' : '');
    if (state.view === 'list') {
      rows.innerHTML = list.length ? list.slice(0, state.shown).map(function (e) {
      var sold = e.status === 'Sold out', pr = price(e), ac = access(e, 2);
      return '<div class="row"><span class="w">' + esc(whenShort(e)) + '</span><span><span class="t">' + esc(title(e)) + '</span>' +
        '<span class="m">' + esc(place(e)) + (pr ? ' · ' + esc(pr) : '') + (e.status === 'Few left' ? ' · few tickets left' : '') + '</span>' +
        (ac ? '<span class="a">' + esc(ac) + '</span>' : '') + '</span>' +
        (sold ? '<span class="so">Sold out</span>' : '<a class="b" href="' + esc(e.link) + '" target="_blank" rel="noopener" aria-label="Book ' + esc(title(e)) + '">' + (e.free ? 'Details' : 'Book') + '</a>') + '</div>';
    }).join('') : '<p class="empty">Nothing matches those filters. Try fewer filters or a different search.</p>';
    } else { rows.innerHTML = list.length ? cardsView(list) : '<p class="empty">Nothing matches those filters. Try fewer filters or a different search.</p>'; }
    more.hidden = (state.view === 'list' ? list.length : (state.restLen || 0)) <= state.shown;
  }

  function sideLists() {
    var nc = all.filter(function (e) { return e.category !== 'cinema'; });
    var fs = nc.map(function (e) { return (e.first_seen || '').slice(0, 10); }).filter(Boolean).sort();
    var fresh = fs.length && fs[fs.length - 1] > fs[0];
    var items, head;
    if (fresh) {
      head = 'Just announced'; var perV = {};
      items = nc.filter(function (e) { return !weekly(e); }).sort(function (a, b) { return ((b.first_seen || '').slice(0, 10) > (a.first_seen || '').slice(0, 10) ? 1 : (b.first_seen || '').slice(0, 10) < (a.first_seen || '').slice(0, 10) ? -1 : 0) || (a.area === 'Flintshire' ? -1 : 0) - (b.area === 'Flintshire' ? -1 : 0); })
        .filter(function (e) { var v = e.venue.split(' (')[0]; perV[v] = (perV[v] || 0) + 1; return perV[v] <= 2; }).slice(0, 5);
    }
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
      return fetch('/wp-json/wp/v2/posts?categories_exclude=3377&tags=' + t[0].id + '&per_page=' + n + '&_embed=wp:featuredmedia&_fields=link,title,date,_links,_embedded').then(function (r) { return r.json(); });
    }).catch(function () { return []; });
  }

  root.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b || !root.contains(b)) return;
    if (b.id === 'dwh-more') { state.shown += 24; listRows(); return; }
    if (b.dataset.view) { state.view = b.dataset.view; root.querySelectorAll('[data-view]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); listRows(); return; }
    if (b.dataset.go) { var tg = document.getElementById(b.dataset.go); if (tg) tg.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (b.dataset.clear) { state.type = ''; root.querySelectorAll('[data-ql]').forEach(function (x) { x.removeAttribute('aria-pressed'); }); state.shown = 24; listRows(); return; }
    if (b.dataset.ql) {
      var ty = b.dataset.ql.indexOf('type:') === 0 ? b.dataset.ql.slice(5) : '';
      state.when = b.dataset.ql === 'weekend' ? 'weekend' : 'all'; state.flag = {}; state.area = {}; state.type = ty;
      if (!ty && b.dataset.ql !== 'weekend') state.flag[b.dataset.ql] = true;
      root.querySelectorAll('[data-ql]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      root.querySelectorAll('[data-when]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.when === state.when ? 'true' : 'false'); });
      syncSel();
      state.shown = 24; listRows(); document.getElementById('dwh-list').scrollIntoView({ behavior: 'smooth' }); return;
    }
    if (b.dataset.when) { state.when = b.dataset.when; root.querySelectorAll('[data-when]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); }
    else return;
    state.shown = 24; listRows();
  });
  var selA = document.getElementById('dwh-area'), selF = document.getElementById('dwh-flag');
  function syncSel() {
    selA.value = Object.keys(state.area).filter(function (k) { return state.area[k]; })[0] || '';
    selF.value = Object.keys(state.flag).filter(function (k) { return state.flag[k]; })[0] || '';
    selA.classList.toggle('on', !!selA.value); selF.classList.toggle('on', !!selF.value);
  }
  selA.addEventListener('change', function () { state.area = {}; if (selA.value) state.area[selA.value] = true; syncSel(); state.shown = 24; listRows(); });
  selF.addEventListener('change', function () { state.flag = {}; if (selF.value) state.flag[selF.value] = true; syncSel(); state.shown = 24; listRows(); });
  document.getElementById('dwh-q').addEventListener('input', function (e) { state.q = e.target.value.trim().toLowerCase(); state.shown = 24; listRows(); });

  Promise.all([
    fetch(BASE + 'events.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }),
    fetch(BASE + 'featured.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })
  ]).then(function (res) {
    all = (res[0].events || []).filter(function (e) { return e.status !== 'Past or cancelled'; });
    var cfg = res[1] || {};
    document.getElementById('dwh-picks').innerHTML = picksBox(cfg);
    document.getElementById('dwh-boxes').innerHTML = (cfg.boxes || []).map(matchBox).join('');
    listRows(); sideLists();
    foodData.then(foodBoxes);
  }).catch(function () { cnt.textContent = 'Listings could not be loaded just now. Please try again later.'; });


  function tideNext(t, n) {
    var now = new Date(), ev = ((t && t.events) || []).filter(function (x) { return x.type === 'High' && new Date(x.time) > now; });
    return ev.slice(0, n || 1).map(function (x) { var w = new Date(x.time); return dayStr(w) + ' ' + (tm(w) || 'midnight') + (x.height ? ' (' + x.height + 'm)' : ''); });
  }
  function wxBox(f, t) {
    var days = (f && f.days) || [], wd = today.getDay(), pick = days.filter(function (x) { var k = new Date(x.date + 'T12:00:00').getDay(); return k === 6 || k === 0; });
    var lab = 'This weekend';
    if (pick.length < 2 || wd === 0) { pick = days.filter(function (x) { return x.date >= ymd(today); }).slice(0, 3); lab = 'Next few days'; }
    var out = pick.slice(0, 3).map(function (x) {
      var dd = new Date(x.date + 'T12:00:00');
      return '<div><b>' + DAYS[dd.getDay()] + ' ' + dd.getDate() + ' ' + MON[dd.getMonth()] + '</b><span>' + esc(x.wx) + ', ' + x.min + ' to ' + x.max + '°C, ' + x.rain + '% chance of rain</span></div>';
    });
    var hi = tideNext(t, 2);
    if (hi.length) out.push('<div><b>High tide, Connah\'s Quay</b><span>' + hi.join('<br>') + '</span></div>');
    return out.length ? out.join('') : '';
  }
  function walkCard(w, t) {
    var rows = [['Start', w.start], ['Toilets', w.toilets], ['Food', w.food], ['Dogs', w.dogs], ['Buggies', w.buggies]];
    var hi = w.coastal ? tideNext(t, 1) : [];
    return '<article class="walk" id="walk-' + esc(w.id) + '"><h3>' + esc(w.name) + '</h3><div class="tn">' + esc(w.town) + '</div>' +
      '<div class="k">' + esc(w.distance) + ' · ' + esc(w.time) + ' · ' + esc(w.grade) + '</div>' +
      (w.coastal ? '<div class="tide">Coastal walk. ' + (hi.length ? 'Next high tide at Connah\'s Quay: <b>' + hi[0] + '</b>. ' : '') + 'Keep off the sands and marsh as the tide comes in.</div>' : '') +
      (w.exposed ? '<div class="warn">Exposed summit: it is colder and windier at the top, so check the forecast first.</div>' : '') +
      '<details><summary>Start, parking, toilets, dogs and buggies</summary>' +
      '<p>' + esc(w.about) + '</p><dl>' + rows.filter(function (r) { return r[1]; }).map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl>' +
      (w.seasonal ? '<div class="warn">' + esc(w.seasonal) + '.</div>' : '') +
      (w.link ? '<a class="go" href="' + esc(w.link) + '"' + (/deeside\.com/.test(w.link) ? '' : ' target="_blank" rel="noopener"') + '>' + esc(w.link_text || 'More') + '</a>' : '') + '</details></article>';
  }
  Promise.all([
    fetch(BASE + 'walks.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }),
    fetch(BASE.replace('/whatson/', '/weather/') + 'weather.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })
  ]).then(function (res) {
    var W = res[0] || {}, wx = res[1] || {};
    document.getElementById('dwh-wx').innerHTML = wxBox(wx.forecast, wx.tides);
    document.getElementById('dwh-walks').innerHTML = (W.walks || []).map(function (w) { return walkCard(w, wx.tides); }).join('');
    if (W.checked) { var c = new Date(W.checked + 'T12:00:00'); document.getElementById('dwh-wsrc').textContent = 'Walk details checked ' + c.getDate() + ' ' + LONG_MON[c.getMonth()] + ' ' + c.getFullYear() + ' against Natural Resources Wales, the Wales Coast Path, Flintshire County Council and the sites themselves. Weather: Met Office. Tides: Admiralty.'; }
  }).catch(function () { var s = document.getElementById('dwh-walks-sub'); if (s) s.hidden = true; });


  function foodBoxes(F) {
    var fd = function (s) { if (!s) return ''; var x = new Date(s + 'T12:00:00'); return x.getDate() + ' ' + MON[x.getMonth()]; };
    var ev = all.filter(function (e) { return (e.types || []).indexOf('Food and drink') >= 0 || /\b(food|street food|farmers'? market|makers market|christmas market|beer festival|gin festival|tasting)\b/i.test(e.title); })
      .sort(function (a, b) { return up(a)[0] < up(b)[0] ? -1 : 1; }).slice(0, 6);
    var nw = (F.new || []).slice(0, 5), fv = (F.fives || []).slice(0, 5);
    var h = '';
    h += '<div class="lil"><h3>New on the scene</h3><p class="sub">New, or under new owners, and waiting for a first hygiene inspection</p>' +
      (nw.length ? nw.map(function (x) { return '<span class="it"><b>' + esc(x.name) + '</b><span>' + esc(x.type) + (x.town ? ', ' + esc(x.town) : '') + '</span></span>'; }).join('') : '<p class="sub">Nothing new this week.</p>') +
      ((F.new || []).length > 8 ? '<a class="more" href="https://hygiene.deeside.com/">See all ' + F.new.length + '</a>' : '') + '</div>';
    h += '<div><h3>Top marks lately</h3><p class="sub">The latest places to eat and drink inspected and rated 5</p>' +
      fv.map(function (x) { return '<span class="it"><b>' + esc(x.name) + '</b><span>' + esc(x.town || x.type) + ', rated 5 on ' + fd(x.inspected) + '</span></span>'; }).join('') +
      '<a class="more" href="https://hygiene.deeside.com/">Check any café, pub or takeaway</a></div>';
    h += '<div><h3>Food and drink events</h3><p class="sub">Markets, festivals, tastings and supper clubs</p>' +
      (ev.length ? ev.map(function (e) { return '<a class="it" href="' + esc(e.link) + '" target="_blank" rel="noopener"><b>' + esc(title(e)) + '</b><span>' + esc(e.venue.split(' (')[0]) + ', ' + esc(whenShort(e)) + '</span></a>'; }).join('') : '<p class="sub">None listed just now.</p>') + '</div>';
    document.getElementById('dwh-fbx').innerHTML = h;
    var fev = document.getElementById('dwh-fbx').lastElementChild; if (fev) document.getElementById('dwh-fev').appendChild(fev);
    if (F.updated) { var u = new Date(F.updated); document.getElementById('dwh-fsrc').textContent = 'Hygiene ratings: Food Standards Agency, updated ' + u.getDate() + ' ' + LONG_MON[u.getMonth()] + ' ' + u.getFullYear() + '. ' + (F.counts ? F.counts.five + ' of ' + F.counts.places + ' places to eat and drink on our hygiene map are rated 5.' : ''); }
  }

  (function marketDay() {             // Mold street market: every Wednesday and Saturday, 9am to 3.30pm (Flintshire County Council)
    var n = new Date(), x = new Date(today), h = n.getHours() + n.getMinutes() / 60, wd = x.getDay();
    var todayOn = (wd === 3 || wd === 6) && h < 15.5;
    if (!todayOn) { do { x.setDate(x.getDate() + 1); } while (x.getDay() !== 3 && x.getDay() !== 6); }
    var tom = new Date(today); tom.setDate(tom.getDate() + 1);
    var when = todayOn ? 'Today, until 3.30pm' : (ymd(x) === ymd(tom) ? 'Tomorrow, ' : '') + LONG_DAY[x.getDay()] + ' ' + x.getDate() + ' ' + LONG_MON[x.getMonth()] + (todayOn ? '' : ', 9am to 3.30pm');
    document.getElementById('dwh-mkt').innerHTML = '<b class="lb">Market day</b><span class="nx">Mold street market: ' + esc(when) + '</span>' +
      '<span>70+ stalls on the High Street and Daniel Owen Square, every Wednesday and Saturday. Indoor market Monday to Saturday.</span>' +
      '<a href="https://www.deeside.com/mold-market/">Our Mold Market guide</a>';
  })();
  var foodData = fetch(BASE + 'food.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });

  // Story slots. With the Deeside Things to do plugin on, the page reads its ticks:
  // Lead = top story, Stories = latest grid, Eat and drink = food section, Walks and outdoors = walks section,
  // Shows and gigs, Family, Days out, Cinema, Top rated = their own sections (shown once they have 2 stories).
  // Without the plugin it falls back to the What's On category and Food and drink tag.
  var F = '&_embed=wp:featuredmedia&_fields=id,link,title,date,_links,_embedded';
  var SECS = [['shows', 'Shows and gigs'], ['family', 'Family'], ['cinema', 'Cinema'], ['top-rated', 'Top rated']];
  var ttd = fetch('/wp-json/wp/v2/things-to-do?per_page=50&_fields=id,slug').then(function (r) { return r.ok ? r.json() : false; })
    .then(function (a) { if (!a || !a.length) return false; var m = {}; a.forEach(function (t) { m[t.slug] = t.id; }); return m; }).catch(function () { return false; });
  function postsIn(ids, n) {
    ids = ids.filter(Boolean); if (!ids.length) return Promise.resolve([]);
    return fetch('/wp-json/wp/v2/posts?categories_exclude=3377&things-to-do=' + ids.join(',') + '&per_page=' + n + F).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; });
  }
  function catPosts(slug, n) {
    return fetch('/wp-json/wp/v2/categories?slug=' + slug + '&_fields=id').then(function (r) { return r.json(); }).then(function (c) {
      if (!c[0]) return [];
      return fetch('/wp-json/wp/v2/posts?categories_exclude=3377&categories=' + c[0].id + '&per_page=' + n + F).then(function (r) { return r.json(); });
    }).catch(function () { return []; });
  }
  function pImg(p, big) {
    var m = p._embedded && p._embedded['wp:featuredmedia'] && p._embedded['wp:featuredmedia'][0], z = m && m.media_details && m.media_details.sizes;
    return (z && ((big ? z.large || z.medium_large : z.medium || z.medium_large) || {}).source_url) || (m && m.source_url);
  }
  function pTitle(p) { var t = document.createElement('div'); t.innerHTML = p.title.rendered; return t.textContent; }
  function pDate(p) { var x = new Date(p.date); return x.getDate() + ' ' + LONG_MON[x.getMonth()] + ' ' + x.getFullYear(); }
  // One big story, up to three smaller ones beside it: the front page section pattern
  function bigSmall(ps) {
    ps = (ps || []).slice(0, 4); if (!ps.length) return '';
    var B = ps[0];
    return '<a class="bg" href="' + esc(B.link) + '">' + img(pImg(B, 1), '') + '<h3>' + esc(pTitle(B)) + '</h3><span class="d">' + pDate(B) + '</span></a>' +
      (ps.length > 1 ? '<div class="sm">' + ps.slice(1).map(function (p) {
        return '<a href="' + esc(p.link) + '">' + img(pImg(p), '') + '<span><h3>' + esc(pTitle(p)) + '</h3><span class="d">' + pDate(p) + '</span></span></a>';
      }).join('') + '</div>' : '');
  }
  function fill(id, ps) { var el = document.getElementById(id); if (!el) return; el.innerHTML = bigSmall(ps); el.classList.toggle('one', (ps || []).length === 1); }
  function showFood(food) {
    fill('dwh-food', food);
    document.getElementById('dwh-food').insertAdjacentHTML('afterend',
      '<a class="tool" href="https://hygiene.deeside.com/"><span class="lab">Tool</span><h3>Food hygiene ratings: check a café, pub or takeaway before you go</h3></a>');
  }
  function showStories(L, rest) {
    if (!L) { document.getElementById('dwh-main').hidden = true; return; }
    var src = pImg(L, 1);
    document.getElementById('dwh-lead').innerHTML = '<a class="leadst" href="' + esc(L.link) + '">' + (src ? '<img src="' + esc(src) + '" alt="">' : '') +
      '<span class="ov"><span class="chip">Latest</span><h2>' + esc(pTitle(L)) + '</h2><span class="d">' + pDate(L) + '</span></span></a>';
    document.getElementById('dwh-feats').innerHTML = rest.filter(function (p) { return p.id !== L.id; }).slice(0, 4).map(function (p) {
      var c = storyCard(p); return c.replace('<a href=', '<a class="card" href=').replace('<h3>', '<span class="bd"><h3>').replace('</span></a>', '</span></span></a>');
    }).join('');
  }
  // No story sections yet: our picks move down to the top of the listings sidebar, above the venues
  function noSections() {
    var side = document.querySelector('#dwh-lstband > aside');
    side.insertBefore(document.getElementById('dwh-picks'), side.firstChild);
    document.getElementById('dwh-secband').hidden = true;
  }
  ttd.then(function (T) {
    if (!T) {
      tagPosts(TAG_FOOD, 4).then(showFood);
      catPosts(CAT_STORIES, 5).then(function (ps) { ps = ps || []; showStories(ps[0], ps.slice(1)); });
      noSections(); return;
    }
    postsIn([T['eat-drink']], 4).then(showFood);
    postsIn([T['days-out'], T.walks], 4).then(function (ps) { fill('dwh-wst', ps.length > 1 ? ps : []); });
    Promise.all([postsIn([T.lead], 1), postsIn([T.stories], 5)].concat(SECS.map(function (s) { return postsIn([T[s[0]]], 5); }))).then(function (r) {
      var seen = {}, L = r[0][0] || r[1][0];
      var latest = r[1].length > 1 ? r[1] : r[1].concat.apply(r[1], r.slice(2));
      if (L) seen[L.id] = 1;
      latest = latest.filter(function (p) { if (seen[p.id]) return false; seen[p.id] = 1; return true; }).slice(0, 4);
      showStories(L, latest);
      var html = SECS.map(function (s, i) {
        var ps = r[i + 2].filter(function (p) { return !seen[p.id]; });
        if (ps.length < 2) return '';
        ps.forEach(function (p) { seen[p.id] = 1; });
        return '<section class="ss" id="dwh-s-' + s[0] + '"><h2 class="sec">' + s[1] + '</h2><div class="sst">' + bigSmall(ps) + '</div></section>';
      }).join('');
      if (html) document.getElementById('dwh-secs').innerHTML = html; else noSections();
    });
  });
})();
