"""Cuts the approved mode sheets (SRC059) into the pictures the game loads. Usage: cut-modes.py; prints one line per file."""
import pathlib
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parents[2] / 'event/20261223_meow_palm'
SRC, OUT = ROOT / 'source/images/meow_palm_SRC059_modes', ROOT / 'assets/images/ui'
M1, M3, M4, M5 = 'M1-challenge-badge-concept', 'M3-mode-keys-concept', 'M4-ticket-states-concept', 'M5-M6-ladder-seat-concept'
# id, name, sheet, box on the sheet (left, top, right, bottom), size in the game
PIECES = [
    (116, 'mode-badge-challenge', M1, (5, 0, 2045, 764), (480, 180)),
    (117, 'mode-normal', M3, (30, 14, 1030, 250), (560, 132)), (118, 'mode-normal-on', M3, (1066, 14, 2066, 250), (560, 132)),
    (119, 'mode-challenge', M3, (30, 252, 1030, 488), (560, 132)), (120, 'mode-challenge-on', M3, (1066, 252, 2066, 488), (560, 132)),
    (121, 'mode-party', M3, (30, 498, 1030, 734), (560, 132)), (122, 'mode-party-on', M3, (1066, 498, 2066, 734), (560, 132)),
    (123, 'party-ticket', M4, (24, 78, 1064, 640), (520, 281)), (124, 'party-ticket-own', M4, (1107, 78, 2147, 640), (520, 281)),
    (125, 'ladder-rail', M5, (10, 30, 1764, 302), (1290, 200)),
    (126, 'ladder-next', M5, (651, 418, 1115, 882), (192, 192)), (127, 'ladder-done', M5, (1146, 418, 1610, 882), (192, 192)),
]
def main():
    for number, name, sheet, box, size in PIECES:
        im = Image.open(SRC / f'{sheet}.png').convert('RGBA').crop(box)
        # The sheets carry a haze of nearly clear pixels with strong colours; it would show as a stain on light stages.
        im.putalpha(im.getchannel('A').point(lambda a: 0 if a < 16 else a))
        clear = Image.new('RGBA', im.size); clear.paste(im, (0, 0), im.getchannel('A').point(lambda a: 255 if a else 0))
        path = OUT / f'meow_palm_IMG{number}_{name}.webp'
        clear.resize(size, Image.LANCZOS, reducing_gap=3).save(path, 'WEBP', quality=88, method=6, alpha_quality=95)
        print(path.name, *size, path.stat().st_size)
if __name__ == '__main__': main()
