#!/usr/bin/env python3
"""Convert data/publications.csv or data/talks.csv to the original AI4S JSON schema."""
import csv, json, argparse, re
from pathlib import Path
from datetime import date
from urllib.parse import urlsplit

p = argparse.ArgumentParser(description=__doc__)
p.add_argument('kind', choices=['publications','talks'])
p.add_argument('--data-dir', type=Path, default=Path('data'))
a = p.parse_args()
d = a.data_dir
kind = a.kind
ids = {m['id'] for m in json.loads((d/'members.json').read_text(encoding='utf-8'))}
fields = ['date','title','authors','members','venue','arxiv','doi','url'] if kind == 'publications' else ['date','title','members','speakers','venue','url','slides','video']
rows = []
with (d/f'{kind}.csv').open(encoding='utf-8-sig', newline='') as f:
    reader = csv.DictReader(f)
    missing = set(fields)-set(reader.fieldnames or [])
    if missing: p.error('Missing CSV columns: '+', '.join(sorted(missing)))
    for raw in reader:
        try:
            if None in raw or any(raw[k] is None for k in fields): raise ValueError('Wrong number of columns')
            r = {k:raw[k].strip() for k in fields}
            if not any(r.values()): continue
            if not re.fullmatch(r'\d{4}-\d{2}-\d{2}',r['date']): raise ValueError('Date must be YYYY-MM-DD')
            date.fromisoformat(r['date'])
            if not r['title']: raise ValueError('Title is required')
            for k in ('members','speakers'):
                if k in r:
                    r[k] = list(dict.fromkeys(x.strip() for x in r[k].split(';') if x.strip()))
                    if not r[k]: raise ValueError(f'{k} is required')
                    unknown = set(r[k])-ids
                    if unknown: raise ValueError('Unknown member IDs: '+', '.join(sorted(unknown)))
            if kind == 'talks' and not set(r['speakers']) <= set(r['members']): raise ValueError('speakers must be included in members')
            if r.get('doi','').startswith('10.'): r['doi']='https://doi.org/'+r['doi']
            if r.get('arxiv') and not r['arxiv'].startswith(('http://','https://')): r['arxiv']='https://arxiv.org/abs/'+re.sub(r'^arxiv:\s*','',r['arxiv'],flags=re.I)
            for k in ('arxiv','doi','url','slides','video'):
                if r.get(k):
                    u=urlsplit(r[k])
                    if u.scheme not in ('http','https') or not u.netloc: raise ValueError(f'Invalid URL in {k}')
            for k in ('title','venue'):
                ja=(raw.get(k+'_ja') or '').strip(); en=(raw.get(k+'_en') or '').strip()
                if ja or en: r[k]={'ja':ja or r[k],'en':en or r[k]}
            rows.append(r)
        except ValueError as e: p.error(f'CSV line {reader.line_num}: {e}')
output=d/f'{kind}.json'
if output.exists():
    import shutil
    shutil.copy2(output,output.with_suffix('.json.bak'))
tmp=output.with_suffix('.json.tmp')
tmp.write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
tmp.replace(output)
print(f'{output}: {len(rows)} entries')
