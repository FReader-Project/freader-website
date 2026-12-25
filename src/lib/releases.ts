// Latest published releases from the public downloads repository, fetched
// at build time (the site is statically generated). The freader-downloads
// repo runs a deploy-hook workflow on every `release: published`, so each
// new release rebuilds the site and refreshes these links without manual
// edits.
//
// On any fetch/parse failure everything degrades to null and the downloads
// page falls back to the pre-release "In development" state — a GitHub
// outage or rate limit can break the links, but never the build.

const RELEASES_API =
	"https://api.github.com/repos/FReader-Project/freader-downloads/releases?per_page=100";

export type ReleaseLinks = {
	/** Tag of the latest release, e.g. "desktop-v0.1.0" (null = none found). */
	version: string | null;
	/** Release page on the downloads repo. */
	url: string | null;
	windows: string | null;
	macApple: string | null;
	macIntel: string | null;
	linux: string | null;
	android: string | null;
};

type GhAsset = { name: string; browser_download_url: string };

type GhRelease = {
	tag_name: string;
	html_url: string;
	published_at: string;
	assets: GhAsset[];
};

// First matching pattern wins, so put the preferred artifacts first.
const DESKTOP_PATTERNS = {
	windows: [/x64-setup\.exe$/i, /\.msi$/i, /\.exe$/i],
	macApple: [/aarch64\.dmg$/i, /\.dmg$/i],
	macIntel: [/x64\.dmg$/i],
	linux: [/amd64\.AppImage$/i, /\.AppImage$/i, /\.deb$/i, /\.rpm$/i],
} as const;

function pickAsset(assets: GhAsset[], patterns: readonly RegExp[]): string | null {
	for (const re of patterns) {
		const hit = assets.find((a) => re.test(a.name));
		if (hit) return hit.browser_download_url;
	}
	return null;
}

// "mobile-v" deliberately excludes the mobile-dev-v* development tags.
function latestByTag(releases: GhRelease[], prefix: string): GhRelease | null {
	const sorted = releases
		.filter((r) => r.tag_name.startsWith(prefix))
		.sort((a, b) => (a.published_at < b.published_at ? 1 : -1));
	return sorted[0] ?? null;
}

async function fetchReleases(): Promise<GhRelease[] | null> {
	const res = await fetch(RELEASES_API, {
		headers: {
			"User-Agent": "freader-website",
			Accept: "application/vnd.github+json",
		},
		signal: AbortSignal.timeout(8000),
	});
	if (!res.ok) return null;
	return (await res.json()) as GhRelease[];
}

/** Published releases by tag. Empty when GitHub can't be reached. */
export async function getPublishedReleases(): Promise<
	Map<string, { url: string; publishedAt: string }>
> {
	const releases = await fetchReleases().catch(() => null);
	return new Map(
		(releases ?? []).map((r) => [
			r.tag_name,
			{ url: r.html_url, publishedAt: r.published_at },
		]),
	);
}

export async function getReleaseLinks(): Promise<{
	desktop: ReleaseLinks;
	mobile: ReleaseLinks;
}> {
	const none = (version: string | null, url: string | null): ReleaseLinks => ({
		version,
		url,
		windows: null,
		macApple: null,
		macIntel: null,
		linux: null,
		android: null,
	});

	try {
		const releases = await fetchReleases();
		if (!releases) {
			return { desktop: none(null, null), mobile: none(null, null) };
		}

		const desktop = latestByTag(releases, "desktop-v");
		const mobile = latestByTag(releases, "mobile-v");

		return {
			desktop: desktop
				? {
						version: desktop.tag_name,
						url: desktop.html_url,
						windows: pickAsset(desktop.assets, DESKTOP_PATTERNS.windows),
						macApple: pickAsset(desktop.assets, DESKTOP_PATTERNS.macApple),
						macIntel: pickAsset(desktop.assets, DESKTOP_PATTERNS.macIntel),
						linux: pickAsset(desktop.assets, DESKTOP_PATTERNS.linux),
						android: null,
					}
				: none(null, null),
			mobile: mobile
				? {
						version: mobile.tag_name,
						url: mobile.html_url,
						windows: null,
						macApple: null,
						macIntel: null,
						linux: null,
						android: pickAsset(mobile.assets, [/\.apk$/i]),
					}
				: none(null, null),
		};
	} catch {
		return { desktop: none(null, null), mobile: none(null, null) };
	}
}
