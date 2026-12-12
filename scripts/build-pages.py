"""Copy the static portfolio with content-versioned CSS and JavaScript URLs."""

import argparse
from hashlib import sha256
from pathlib import Path
import re
from shutil import copy2, copytree
from urllib.parse import parse_qsl, unquote, urlencode, urlsplit, urlunsplit


SOURCE = Path(__file__).resolve().parent.parent
ASSET_REFERENCE = re.compile(r'''\b(href|src)(\s*=\s*)(["'])(.*?)\3''', re.IGNORECASE)


def version_assets(html, versions):
    def replace(match):
        attribute, assignment, quote, url = match.groups()
        parts = urlsplit(url)
        path = Path(unquote(parts.path).lstrip('/')).as_posix()
        if parts.scheme or parts.netloc or Path(path).suffix not in {'.css', '.js'}:
            return match[0]
        if path not in versions:
            raise ValueError(f'Missing stylesheet or script: {url}')

        query = [(key, value) for key, value in parse_qsl(parts.query, keep_blank_values=True) if key != 'v']
        query.append(('v', versions[path]))
        versioned = urlunsplit(parts._replace(query=urlencode(query)))
        return f'{attribute}{assignment}{quote}{versioned}{quote}'

    return ASSET_REFERENCE.sub(replace, html)


def build(output):
    assets = sorted([*SOURCE.glob('*.css'), *SOURCE.glob('*.js')])
    versions = {asset.name: sha256(asset.read_bytes()).hexdigest()[:12] for asset in assets}
    pages = {page.name: version_assets(page.read_text(encoding='utf-8'), versions) for page in SOURCE.glob('*.html')}

    output.mkdir(parents=True)
    for name, html in pages.items():
        (output / name).write_text(html, encoding='utf-8', newline='\n')
    for asset in assets:
        copy2(asset, output / asset.name)
    copytree(SOURCE / 'media', output / 'media')
    for name in ('CNAME', 'robots.txt', 'sitemap.xml'):
        if (SOURCE / name).is_file():
            copy2(SOURCE / name, output / name)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path, help='An output directory that does not exist yet')
    build(parser.parse_args().output)
