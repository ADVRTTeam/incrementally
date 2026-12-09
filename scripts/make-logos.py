from PIL import Image
import math, os, json

D = '/tmp/claude-0/-home-user-incrementally/ec522bc9-24dc-5444-bd92-45c86c42ae95/images'
OUT = 'public/img/logos'

LOGOS = [
    (11, 'aga',                        'AGA'),
    (12, 'als-consulting',             'ALS Consulting'),
    (30, 'a-rics-surveyor',            'A RICS Surveyor'),
    (13, 'avamont-surveying',          'Avamont Surveying'),
    (14, 'brian-gale-surveyors',       'Brian Gale Surveyors'),
    (15, 'brooklyn-surveyors',         'Brooklyn Surveyors'),
    (16, 'conrad-john',                'ConradJohn'),
    (17, 'efficient-surveyors',        'Efficient Surveyors'),
    (18, 'farrow-and-gould',           'Farrow & Gould Chartered Surveyors'),
    (19, 'ja-surveyors',               'J.A Surveyors'),
    (20, 'kingsley-surveyors',         'Kingsley Surveyors'),
    (21, 'kjb-surveying',              'KJB Surveying'),
    (22, 'lupa',                       'LUPA'),
    (23, 'mercian-surveying',          'Mercian Surveying'),
    (24, 'nightingale-surveyors',      'Nightingale Surveyors'),
    (25, 'pw-surveyors',               'PW Surveyors'),
    (26, 'rfc-surveying',              'RFC Surveying'),
    (27, 'surveywolf',                 'Surveywolf'),
    (28, 'sutherland-surveyors',       'Sutherland Surveyors'),
    (29, 'weyside-chartered-surveyors','Weyside Chartered Surveyors'),
]

# Optical sizing: equal visual area, not equal height. Rendered height is
# sqrt(AREA / aspect), so a square mark and a long wordmark carry the same weight.
# AREA is set so a 4:1 lockup lands at 28px, then clamped at both ends.
AREA, HMIN, HMAX = 28 * 28 * 4, 18, 40

def src_path(i):
    for ext in ('png', 'webp', 'jpg'):
        p = os.path.join(D, f'{i}.{ext}')
        if os.path.exists(p):
            return p
    raise SystemExit(f'missing {i}')

rows = []
for i, slug, alt in LOGOS:
    im = Image.open(src_path(i)).convert('RGBA')
    bb = im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    if bb and bb != (0, 0, im.width, im.height):
        im = im.crop(bb)
    w, h = im.size
    aspect = w / h
    dh = round(min(HMAX, max(HMIN, math.sqrt(AREA / aspect))))
    dw = round(dh * aspect)
    ex_h = int(min(dh * 3, h))
    ex_w = max(1, round(ex_h * aspect))
    im.resize((ex_w, ex_h), Image.LANCZOS).save(
        os.path.join(OUT, slug + '.webp'), 'WEBP', quality=90, method=6)
    rows.append({'slug': slug, 'alt': alt, 'srcw': w, 'srch': h,
                 'aspect': round(aspect, 2), 'w': dw, 'h': dh, 'ex': f'{ex_w}x{ex_h}'})

print(f'{"slug":<30}{"source":>12}{"aspect":>8}{"display":>11}{"export":>11}')
for r in rows:
    print(f'{r["slug"]:<30}{f"{r['srcw']}x{r['srch']}":>12}{r["aspect"]:>8}'
          f'{f"{r['w']}x{r['h']}":>11}{r["ex"]:>11}')
print('\ncount', len(rows), '| widest', max(r['w'] for r in rows),
      '| tallest', max(r['h'] for r in rows), '| shortest', min(r['h'] for r in rows))
json.dump(rows, open('/tmp/claude-0/s/560204303609/scratchpad/logos.json', 'w'), indent=1)
