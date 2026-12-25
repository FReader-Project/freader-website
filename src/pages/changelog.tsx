import { Link } from "fumapress/client";
import {
	type Change,
	type ChangelogEntry,
	changelog,
	type Platform,
} from "../lib/changelog";
import { getStaticPageOgImage } from "../lib/og-image";
import { getPublishedReleases } from "../lib/releases";

export function getConfig() {
	return { data: { ogImage: getStaticPageOgImage("changelog") } };
}

type PublishedEntry = ChangelogEntry & {
	date: string;
	links: { platform: Platform; href: string }[];
};

/** Entries that are out, each with its date and release links. */
async function getPublishedEntries(): Promise<PublishedEntry[]> {
	const releases = await getPublishedReleases();
	return changelog.flatMap((entry) => {
		const found = (Object.entries(entry.tags) as [Platform, string][]).flatMap(
			([platform, tag]) => {
				const release = releases.get(tag);
				return release ? [{ platform, ...release }] : [];
			},
		);
		const date = found.map((r) => r.publishedAt).sort()[0] ?? entry.date;
		if (!date) return [];
		return [
			{
				...entry,
				date,
				links: found.map((r) => ({ platform: r.platform, href: r.url })),
			},
		];
	});
}

const formatDate = (date: string) =>
	new Date(date).toLocaleDateString("en-GB", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});

function Changes({ title, items }: { title: string; items?: Change[] }) {
	if (!items?.length) return null;
	return (
		<div className="mt-6">
			<h3 className="font-medium text-sm">{title}</h3>
			<ul className="mt-2 list-disc space-y-1.5 pl-5 text-muted-foreground text-sm leading-6">
				{items.map((item) => (
					<li key={item.text}>
						{item.text}{" "}
						{item.only && (
							<span className="whitespace-nowrap text-xs">
								({item.only} only)
							</span>
						)}
					</li>
				))}
			</ul>
		</div>
	);
}

export default async function Changelog() {
	const entries = await getPublishedEntries();

	return (
		<>
			<title>Changelog | FReader</title>
			<meta
				name="description"
				content="What's new in each release of FReader for desktop and Android."
			/>
			<meta property="og:title" content="FReader changelog" />
			<meta
				property="og:description"
				content="What's new in each release of FReader for desktop and Android."
			/>

			<main className="px-4">
				<div className="mx-auto max-w-4xl pt-16 pb-24 sm:pt-24">
					<header className="border-border border-b pb-8 sm:pb-10">
						<h1 className="text-balance font-semibold text-4xl tracking-tight sm:text-5xl">
							Changelog
						</h1>
						<p className="mt-4 max-w-2xl text-pretty text-muted-foreground leading-7">
							What's new in each release of FReader. Get the latest version from
							the{" "}
							<Link href="/downloads" className="text-primary hover:underline">
								downloads page
							</Link>
							.
						</p>
					</header>

					{entries.map((entry) => {
						const platforms = Object.keys(entry.tags) as Platform[];
						const id = `${platforms.join("-").toLowerCase()}-${entry.version}`;
						return (
							<article
								key={id}
								id={id}
								className="grid scroll-mt-20 gap-x-8 gap-y-4 border-border border-b py-10 last:border-b-0 sm:grid-cols-[11rem_1fr]"
							>
								<div>
									<h2 className="font-semibold text-2xl tracking-tight">
										<a href={`#${id}`} className="hover:text-primary">
											{entry.version}
										</a>
									</h2>
									<p className="mt-1 text-muted-foreground text-sm">
										<time dateTime={entry.date.slice(0, 10)}>
											{formatDate(entry.date)}
										</time>
									</p>
									<p className="mt-3 flex flex-wrap gap-1.5">
										{platforms.map((platform) => (
											<span
												key={platform}
												className="rounded-md border border-border bg-secondary px-2 py-0.5 font-medium text-xs"
											>
												{platform}
											</span>
										))}
									</p>
								</div>

								<div>
									<p className="text-pretty font-medium leading-7">
										{entry.summary}
									</p>
									<Changes title="New" items={entry.added} />
									<Changes title="Fixed" items={entry.fixed} />
									{entry.links.length > 0 && (
										<p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm">
											{entry.links.map((link) => (
												<a
													key={link.href}
													href={link.href}
													target="_blank"
													rel="noreferrer"
													className="text-primary hover:underline"
												>
													{link.platform} files on GitHub
												</a>
											))}
										</p>
									)}
								</div>
							</article>
						);
					})}
				</div>
			</main>
		</>
	);
}
