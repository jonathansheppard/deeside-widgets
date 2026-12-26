"""Run after every edit to breaches.json. Prints OK or stops with the problem."""
import json,re,sys,os
d=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'breaches.json'),encoding='utf-8'))
bad=[]
secs={s[0] for s in d['sections']}; names=set()
if not re.match(r'^\d{4}-\d\d-\d\dT\d\d:\d\d$',d['updated']): bad.append('updated must be YYYY-MM-DDTHH:MM')
if not re.match(r'^\d{4}-\d\d-\d\dT\d\d:\d\d$',d.get('checked','')): bad.append('checked must be YYYY-MM-DDTHH:MM')
if not re.match(r'^\d{4}-\d\d-\d\d$',d['last_added']): bad.append('last_added must be YYYY-MM-DD')
if not d['strip'] or len(d['strip'])>60: bad.append('strip must be 1 to 60 characters')
for x in d['items']:
    n=x.get('name','?')
    for k in ('name','section','date','what'):
        if not x.get(k): bad.append(f'{n}: {k} missing')
    if x.get('section') not in secs: bad.append(f'{n}: unknown section')
    if not isinstance(x.get('what'),list): bad.append(f'{n}: what must be a list')
    if x.get('link') and not x['link'].startswith('https://'): bad.append(f'{n}: link must be https')
    if n in names: bad.append(f'{n}: listed twice')
    names.add(n)
t=json.dumps(d,ensure_ascii=False)
if '\u2014' in t: bad.append('em dash found')
if '<' in t: bad.append('HTML found: plain text only')
print('\n'.join(bad) if bad else f"OK: {len(d['items'])} entries"); sys.exit(bool(bad))
