"""Build the NYC-only thermal surface from the two frozen input JSON files."""
import json
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1] / 'data'
import argparse
parser=argparse.ArgumentParser()
parser.add_argument('--source',type=Path,required=True)
source=parser.parse_args().source
areas=json.loads((source/'neighborhoods.geojson').read_text())['features']
original=json.loads((source/'buildings.json').read_text())['buildings']
rows=[[' '.join(b['a'].split()),b['b'],b.get('n'),[round(v,6) for v in b['p']] if b.get('p') else None,sum(b['m']),b.get('z')] for b in original]
W,H=1200,1190
def point(pair):
    return ((pair[0]+74.27)*2050, (40.925-pair[1])*2700)
mask=Image.new('L',(W,H)); draw=ImageDraw.Draw(mask)
paths=[]
for area in areas:
    g=area['geometry']
    polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
    parts=[]; vertices=[]
    for poly in polys:
        for i,ring in enumerate(poly):
            pts=[tuple(round(a,1) for a in point(pair)) for pair in ring]
            draw.polygon(pts,fill=255 if i==0 else 0)
            parts.append('M'+'L'.join(f'{x:g},{y:g}' for x,y in pts)+'Z')
            vertices+=pts
    p=area['properties']; bounds=[min(x for x,y in vertices),min(y for x,y in vertices),max(x for x,y in vertices),max(y for x,y in vertices)]
    paths.append([p['id'],p['name'],p['boro'],''.join(parts),bounds])
(root/'areas.js').write_text('window.areas='+json.dumps(paths,separators=(',',':'))+';')
freq=np.zeros((H,W)); score=np.zeros_like(freq)
sorted_counts=np.sort([r[4] for r in rows])
for row in rows:
    if not row[3]: continue
    x,y=map(round,point(row[3]))
    if not (0<=x<W and 0<=y<H):continue
    # NYC midrank percentile, with common values sharing one rank.
    n=row[4]; rank=(sorted_counts.searchsorted(n)+sorted_counts.searchsorted(n,'right'))/(2*len(rows))
    score[y,x]+=rank;freq[y,x]+=1
weight=gaussian_filter(freq,10);s=gaussian_filter(score,10)/np.maximum(weight,1e-10)
land=np.asarray(mask)>0
# Show bands on one consistent citywide scale. Sparse areas remain neutral.
stops=[0,.22,.34,.42,.48,.52,.58,.65,.73,.84,1]
colors=['852736','d14950','f48165','f1b88e','e3d9ad','bcd5c0','78bcc3','4996bf','4364ad','38428e','262c72']
out=np.zeros((H,W,4),dtype='uint8')
for j in range(3):
    out[:,:,j]=np.interp(np.floor(s*90)/90,stops,[int(c[j*2:j*2+2],16) for c in colors]).astype('uint8')
out[weight<0.0012,:3]=[98,103,111]
out[:,:,3]=land*255
Image.fromarray(out).save(root/'winter.webp',lossless=True)
(root/'addresses.js').write_text('window.addresses='+json.dumps(rows,separators=(',',':'),ensure_ascii=False)+';')
