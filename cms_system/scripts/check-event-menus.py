"""Check folder-date ordering, Studio parity and H5 targets in all CMS editions."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
SLUG = {'porters_surprise': 'porter', 'shark_attack': 'shark-rush'}


def events(edition):
    for folder in sorted((ROOT / 'event').iterdir(), reverse=True):
        if re.fullmatch(r'\d{8}_.+', folder.name) and folder.is_dir():
            name = folder.name[9:]
            # Shark Rush shipped only in the v4 shell. All other events have cross-edition menus.
            if name == 'shark_attack' and edition != 'v4':
                continue
            yield SLUG.get(name, name.replace('_', '-')) + '.html', folder.name


def check_menu(file, names):
    text = file.read_text()
    links = re.findall(r"""(?:href=|(?:url|file|href|path):\s*|\[)['"]([\w-]+\.html)['"]""", text)
    items = [link for link in links if link in names]
    start = items.index(names[0]) if names[0] in items else -1
    if start < 0 or items[start:start + len(names)] != names or items.count(names[0]) != 1:
        raise ValueError(f'{file.relative_to(ROOT)} {items}')
    return 1


def main():
    checked = 0
    for edition in sorted(ROOT.iterdir()):
        if not re.fullmatch(r'v[0-9.]+|archived-design-\d+', edition.name) or not edition.is_dir():
            continue
        catalog = dict(events(edition.name))
        names = [*catalog, 'check-in.html']
        for site in sorted(edition.glob('site*')):
            if not site.is_dir():
                continue
            for page, folder in catalog.items():
                entry = 'play.html' if page == 'shark-rush.html' else 'index.html'
                if f'../../event/{folder}/{entry}' not in (site / page).read_text():
                    raise ValueError(site / page)
            if not (site / names[-1]).is_file():
                raise ValueError(site / names[-1])
            if 'href="christmas-star.html"' in (site / 'christmas-star.html').read_text() and edition.name != 'v4':
                menus = [p for p in site.glob('*.html') if 'href="lucky-wheel.html"' in p.read_text()]
            else:
                js = site / 'assets/js'
                menus = [p for p in (js / 'data.js', js / 'site.js') if p.is_file() and 'christmas-star.html' in p.read_text()]
            if not menus:
                raise ValueError(site)
            checked += sum(check_menu(p, names) for p in menus)
            print(site.relative_to(ROOT), len(menus), 'menus')
        studio = edition / 'studio/studio.js'
        if studio.is_file():
            checked += check_menu(studio, names)
    print(checked, 'menus checked in edition order')


if __name__ == '__main__':
    main()
