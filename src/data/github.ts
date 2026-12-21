interface Repository {
    name: string;
    private: boolean;
    fork: boolean;
    archived: boolean;
    disabled: boolean;
    size: number;
    topics: string[];
    html_url: string;
    language: string | null;
    description: string | null;
}

// Only the Pages build needs network access. Local previews use the curated cards.
export async function publicRepositories() {
    const owner = process.env.GITHUB_REPOSITORY_OWNER?.toLowerCase();
    const catalog = [];
    if (!owner) return [];
    const headers = new Headers({ Accept: 'application/vnd.github+json' });
    if (process.env.GITHUB_TOKEN) headers.set('Authorization', 'Bearer ' + process.env.GITHUB_TOKEN);
    for (let page = 1; ; page++) {
        const url = new URL('https://api.github.com/users/' + encodeURIComponent(owner) + '/repos');
        url.search = 'type=owner&sort=created&direction=desc&per_page=100&page=' + page;
        const response = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
        if (!response.ok) throw new Error('GitHub repository request failed: ' + response.status);
        const repos: Repository[] = await response.json();
        for (const repo of repos) {
            const name = repo.name.toLowerCase();
            const description = (repo.description ?? '').trim().replace(/\s+/g, ' ');
            const topics = (repo.topics ?? []).sort();
            if (repo.private || repo.fork || repo.archived || repo.disabled ||
                name === owner || name === owner + '.github.io' || topics.includes('portfolio-exclude') ||
                !(repo.size || description || topics.length)) continue;
            catalog.push({ name: repo.name, url: repo.html_url, description, topics, language: repo.language ?? '' });
        }
        if (repos.length < 100) return catalog;
    }
}
