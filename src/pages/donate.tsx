import { ArrowUpRight, BookOpen, Bug, Code2, Heart, Sparkles } from "lucide-react";
import { Link } from "fumapress/client";
import { getStaticPageOgImage } from "../lib/og-image";

const donationLinks = [
	{
		name: "GitHub Sponsors",
		href: "https://github.com/sponsors/Abdulkareemoj",
		label: "Sponsor on GitHub",
	},
	{
		name: "PayPal",
		href: "https://paypal.me/abdulkareemoj",
		label: "Donate via PayPal",
	},
	{
		name: "Buy Me a Coffee",
		href: "https://buymeacoffee.com/abdulkareemoj",
		label: "Buy me a coffee",
	},
	{
		name: "Patreon",
		href: "https://patreon.com/abdulkareemoj",
		label: "Become a patron",
	},
];

export function getConfig() {
	return { data: { ogImage: getStaticPageOgImage("donate") } };
}

const waysToHelp = [
	{
		icon: <Bug className="size-5" />,
		title: "Report a bug",
		description:"A clear report with steps to reproduce helps track down rough edges quickly.",
		href: "https://github.com/Abdulkareemoj/freader/issues",
		label: "Open an issue",
	},
	{
		icon: <Code2 className="size-5" />,
		title: "Contribute code",
		description:"Help build readers, improve accessibility, or make the app work better across devices.",
		href: "https://github.com/Abdulkareemoj/freader",
		label: "View the project",
	},
	{
		icon: <BookOpen className="size-5" />,
		title: "Improve the docs",
		description:"Examples, clearer setup steps, and corrections make FReader easier to use and contribute to.",	
		href: "/docs",
		label: "Read the docs",
	},
];

export default function Donate() {
	return (
		<>
			<title>Support FReader</title>
			<meta
				name="description"
				content="Help fund the ongoing development of FReader, a private reader for ebooks, comics, manga, and audiobooks."
			/>
			<meta property="og:title" content="Support FReader" />
			<meta
				property="og:description"
				content="Help keep FReader growing. Find out how to support the project."
			/>

			<main className="px-4">
				<section className="mx-auto max-w-4xl pt-20 pb-14 sm:pt-28 sm:pb-20">
					<div className="mx-auto max-w-2xl text-center">
					
						<p className="mt-6 font-medium text-primary text-sm">
							Support FReader
						</p>
						<h1 className="mt-3 text-balance font-semibold text-4xl tracking-tight sm:text-6xl">
							Help make room for more reading.
						</h1>
						<p className="mx-auto mt-5 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">
							FReader is built to bring books, comics, manga, and audiobooks into one
							private library. Support helps fund the time and tools it takes to keep
							making it better.
						</p>
					</div>

					<div className="mt-12 overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
						<div className="grid gap-8 p-6 sm:p-9 md:grid-cols-[1fr_auto] md:items-center md:p-10">
							<div>
								<div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
									<Sparkles className="size-5" />
								</div>
								<h2 className="mt-5 font-semibold text-2xl tracking-tight">
									Want to chip in financially?
								</h2>
								<p className="mt-2 max-w-xl text-muted-foreground text-sm leading-6">
									Contributions go toward ongoing development and project costs.
									FReader remains free to use — support is completely optional.
								</p>
							</div>
							<div className="flex flex-col gap-3">
								{donationLinks.map((link) => (
									<Link
										key={link.name}
										href={link.href}
										target="_blank"
										rel="noreferrer"
										className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3 text-sm hover:bg-primary/5 hover:text-primary transition-colors"
									>
										<Heart className="size-4 text-primary shrink-0" />
										<span>{link.label}</span>
										<ArrowUpRight className="size-4 text-primary shrink-0" />
									</Link>
								))}
							</div>
						</div>
					</div>
				</section>

				<section className="mx-auto max-w-4xl pb-24">
					<div className="mb-7">
						<p className="font-medium text-primary text-sm">Every bit helps</p>
						<h2 className="mt-2 font-semibold text-2xl tracking-tight sm:text-3xl">
							Help the project grow in other ways
						</h2>
						<p className="mt-2 max-w-2xl text-muted-foreground">
							You can support FReader with your time, feedback, and ideas too.
						</p>
					</div>
					<div className="grid gap-4 md:grid-cols-3">
						{waysToHelp.map((way) => (
							<article
								key={way.title}
								className="flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-6"
							>
								<div className="flex size-10 items-center justify-center rounded-xl bg-secondary text-foreground">
									{way.icon}
								</div>
								<h3 className="mt-5 font-semibold">{way.title}</h3>
								<p className="mt-2 flex-1 text-muted-foreground text-sm leading-6">
									{way.description}
								</p>
								<Link
									href={way.href}
									target={way.href.startsWith("http") ? "_blank" : undefined}
									rel={way.href.startsWith("http") ? "noreferrer" : undefined}
									className="mt-5 inline-flex w-fit items-center gap-1 font-medium text-sm hover:text-primary"
								>
									{way.label}
									<ArrowUpRight className="size-4" />
								</Link>
							</article>
						))}
					</div>
				</section>
			</main>
		</>
	);
}
