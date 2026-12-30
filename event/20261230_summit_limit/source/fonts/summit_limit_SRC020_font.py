"""Rebuild FNT001 with fontTools and brotli.

Pass GenSenRounded2TW-M.otf from the v2.100 release, as listed in
assets/fonts/LICENSES.txt, e.g. python3 source/fonts/*font.py /path/to/GenSenRounded2TW-M.otf
"""
from pathlib import Path
import re
import sys
from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[2]
words = (root / 'assets/js/words.js').read_text(encoding='utf-8')
characters = set(re.findall(r'[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]', words))
characters.update(chr(i) for i in range(32, 127))
characters.update('×−！、％，。·～…')
output = root / 'assets/fonts/summit_limit_FNT001_round.woff2'
subset.main([sys.argv[1], '--flavor=woff2', '--text=' + ''.join(sorted(characters)),
             '--output-file=' + str(output), '--layout-features=*',
             '--name-IDs=*', '--name-languages=*'])
missing = characters.difference(map(chr, TTFont(output).getBestCmap()))
if missing:
    print('System fallback for', ''.join(sorted(missing)))
print(output.name, output.stat().st_size, 'bytes')
