"""Build the static portfolio with versioned assets and a public GitHub catalog."""

import argparse
from hashlib import sha256
import json
import os
from pathlib import Path
import re
from shutil import copy2, copytree
from urllib.parse import parse_qsl, unquote, urlencode, urlsplit, urlunsplit
from urllib.request import Request, urlopen


SOURCE = Path(__file__).resolve().parent.parent
ASSET_REFERENCE = re.compile(r'''\b(href|src)(\s*=\s*)(["'])(.*?)\3''', re.IGNORECASE)
REPOSITORY_DATA = '<script type="application/json" id="github-projects">[]</script>'


def public_repositories(owner):
    headers = {'Accept': 'application/vnd.github+json', 'User-Agent': 'Portfolio-Pages',
               'X-GitHub-Api-Version': '2022-11-28'}
    token = os.environ.get('GITHUB_TOKEN')
    if token:
        headers['Authorization'] = f'Bearer {token}'

    excluded = {owner.casefold(), f'{owner.casefold()}.github.io'}
    catalog = {}
    page = 1
    while True:
        query = urlencode({'type': 'owner', 'sort': 'created', 'direction': 'desc', 'per_page': 100, 'page': page})
        with urlopen(Request(f'https://api.github.com/users/{owner}/repos?{query}', headers=headers), timeout=20) as response:
            repositories = json.load(response)
        for repo in repositories:
            name = repo['name']
            topics = sorted(repo.get('topics', []))
            description = ' '.join((repo.get('description') or '').split())
            if (repo['private'] or repo['fork'] or repo['archived'] or repo['disabled']
                    or name.casefold() in excluded or 'portfolio-exclude' in topics
                    or not (repo['size'] or description or topics)):
                continue
            catalog[name.casefold()] = {'name': name, 'url': repo['html_url'], 'description': description,
                                        'topics': topics, 'language': repo.get('language') or ''}
        if len(repositories) < 100:
            return list(catalog.values())
        page += 1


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


def build(output, repositories):
    assets = sorted([*SOURCE.glob('*.css'), *SOURCE.glob('*.js')])
    versions = {asset.name: sha256(asset.read_bytes()).hexdigest()[:12] for asset in assets}
    pages = {page.name: version_assets(page.read_text(encoding='utf-8'), versions) for page in SOURCE.glob('*.html')}
    if pages['index.html'].count(REPOSITORY_DATA) != 1:
        raise ValueError('The homepage must contain one GitHub repository data slot.')
    # Prevent public repository metadata from ending the HTML script element.
    catalog = json.dumps(repositories, ensure_ascii=True, separators=(',', ':')).replace('<', r'\u003c')
    pages['index.html'] = pages['index.html'].replace(REPOSITORY_DATA, REPOSITORY_DATA.replace('[]', catalog))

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
    parser.add_argument('--github-owner', help='Fetch public project repositories owned by this GitHub account')
    args = parser.parse_args()
    build(args.output, public_repositories(args.github_owner) if args.github_owner else [])
