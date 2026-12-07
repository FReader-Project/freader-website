import {
	Apple,
	BookOpen,
	Download as DownloadIcon,
	Headphones,
	Images,
	Monitor,
	Smartphone,
	Terminal,
} from "lucide-react";
import type { ReactNode } from "react";
import { DeviceDialog } from "../components/landing";
import { getStaticPageOgImage } from "../lib/og-image";
import { getReleaseLinks, type ReleaseLinks } from "../lib/releases";

export function getConfig() {
	return { data: { ogImage: getStaticPageOgImage("downloads") } };
}

type Status = "available" | "development" | "planned";

type DownloadLink = { label: string; href: string };

type Item = {
	icon: ReactNode;
	title: string;
	desc: string;
	status: Status;
	links?: DownloadLink[];
	version?: string | null;
};

const STATUS: Record<
	Status,
	{ label: string; step: number; dot: string; badge: string }
> = {
	available: {
		label: "Available",
		step: 3,
		dot: "bg-emerald-400",
		badge: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
	},
	development: {
		label: "In development",
		step: 2,
		dot: "bg-amber-400",
		badge: "border-amber-400/30 bg-amber-400/10 text-amber-300",
	},
	planned: {
		label: "Planned",
		step: 1,
		dot: "bg-neutral-500",
		badge: "border-white/10 bg-white/5 text-muted-foreground",
	},
};

// Platform cards are derived from the latest published releases on the
// public downloads repo (fetched at build time). Whenever an artifact for a
// platform exists, its card flips to "Available" with a real download
// link; platforms without an artifact keep their progress state. See
// src/lib/releases.ts — new releases rebuild the site automatically.
function buildItems(desktop: ReleaseLinks, mobile: ReleaseLinks): Item[] {
	return [
		// Re-enable when the web app is live (and add Globe back to the lucide import):
		// {
		// 	icon: <Globe className="size-6" />,
		// 	title: "Web app",
		// 	desc: "Runs in the browser with a local library. No install, no account.",
		// 	status: "available",
		// 	links: [{ label: "Open", href: "#" }],
		// },
		{
			icon: <Monitor className="size-6" />,
			title: "Windows",
			desc: "Browse and read your collection in a full desktop app.",
			status: desktop.windows ? "available" : "development",
			links: desktop.windows
				? [{ label: "Download", href: desktop.windows }]
				: undefined,
			version: desktop.version,
		},
		{
			icon: <Apple className="size-6" />,
			title: "macOS",
			desc: "A full desktop reading experience for macOS. Choose a build listed below.",
			status: desktop.macApple || desktop.macIntel ? "available" : "development",
			links: (
				[
					desktop.macApple
						? { label: "Apple Silicon", href: desktop.macApple }
						: null,
					desktop.macIntel ? { label: "Intel", href: desktop.macIntel } : null,
				] satisfies (DownloadLink | null)[]
			).filter((l): l is DownloadLink => l !== null),
			version: desktop.version,
		},
		{
			icon: <Terminal className="size-6" />,
			title: "Linux",
			desc: "Desktop reading on Linux, with downloads listed as packages are published.",
			status: desktop.linux ? "available" : "development",
			links: desktop.linux
				? [{ label: "Download", href: desktop.linux }]
				: undefined,
			version: desktop.version,
		},
		{
			icon: <Smartphone className="size-6" />,
			title: "Android",
			desc: "Read on Android with touch-friendly navigation, background audio, and native PDF viewing.",
			status: mobile.android ? "available" : "development",
			links: mobile.android
				? [{ label: "Download APK", href: mobile.android }]
				: undefined,
			version: mobile.version,
		},
		{
			icon: <Smartphone className="size-6" />,
			title: "iOS",
			desc: "An iPhone and iPad version is planned. There is no iOS download yet.",
			status: "planned",
		},
	];
}

const formatGroups = [
	{
		icon: <BookOpen className="size-5" />,
		title: "Ebooks & documents",
		formats: ["EPUB", "MOBI", "PDF"],
	},
	{
		icon: <Images className="size-5" />,
		title: "Comics & manga",
		formats: ["CBZ"],
		// note: "CBR isn't supported yet.",
	},
	{
		icon: <Headphones className="size-5" />,
		title: "Audiobooks",
		formats: ["MP3", "M4A / M4B", "WAV", "OGG / Opus", "FLAC"],
	},
];

const chips = ["Free", "No account needed", "Your library stays on your device"];

function StatusBadge({ status }: { status: Status }) {
	const s = STATUS[status];
	return (
		<span
			className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap ${s.badge}`}
		>
			<span className={`size-1.5 rounded-full ${s.dot}`} />
			{s.label}
		</span>
	);
}

function Progress({ status }: { status: Status }) {
	const { step } = STATUS[status];
	return (
		<div
			role="img"
			aria-label={`Stage ${step} of 3: ${STATUS[status].label}`}
			className="flex gap-1.5"
		>
			{[1, 2, 3].map((i) => (
				<span
					key={i}
					className={`h-1 flex-1 rounded-full ${
						i <= step ? "bg-primary" : "bg-white/10"
					}`}
				/>
			))}
		</div>
	);
}

export default async function Downloads() {
	const { desktop, mobile } = await getReleaseLinks();
	const items = buildItems(desktop, mobile);

	return (
		<>
			<title>Download FReader | Ebooks, Comics & Audiobooks</title>
			<meta
				name="description"
				content="Check platform availability and official FReader downloads for ebooks, CBZ comics, manga, and audiobooks. iOS is planned."
			/>
			<meta property="og:title" content="Download FReader" />
			<meta
				property="og:description"
				content="Check current platform availability and official downloads for FReader, a reader for ebooks, comics, manga, and audiobooks."
			/>

			<div className="px-4">
				{/* Hero */}
				<section className="relative isolate mx-auto max-w-3xl pt-20 pb-14 text-center sm:pt-28">
					<div
						aria-hidden
						className="bg-primary/15 pointer-events-none absolute top-10 left-1/2 -z-10 h-56 w-2/3 -translate-x-1/2 rounded-full blur-3xl"
					/>
					<span className="border-primary/30 bg-primary/10 text-primary inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
						<span className="bg-primary size-1.5 animate-pulse rounded-full" />
						Actively developed
					</span>
					<h1 className="mt-6 text-5xl font-semibold tracking-tight text-balance sm:text-6xl">
						Download FReader
					</h1>
					<p className="text-muted-foreground mx-auto mt-5 max-w-xl text-pretty sm:text-lg">
						Keep your ebooks, comics, and audiobooks together in a local
						library, and browse MangaDex alongside it. Check your platform
						below for the latest published build.
					</p>
					<div className="mt-8 flex flex-wrap items-center justify-center gap-2">
						{chips.map((c) => (
							<span
								key={c}
								className="text-muted-foreground rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs"
							>
								{c}
							</span>
						))}
					</div>
					<a
						href="https://github.com/FReader-Project/freader-downloads/releases"
						target="_blank"
						rel="noreferrer"
						className="bg-primary text-primary-foreground mt-6 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium hover:opacity-90"
					>
						<DownloadIcon className="size-4" />
						All releases on GitHub
					</a>
				</section>

				{/* Device showcase */}
				<section className="mx-auto max-w-5xl pb-16">
					<div className="border-border/70 bg-card/50 relative isolate grid items-center gap-10 overflow-hidden rounded-3xl border p-6 sm:p-10 md:grid-cols-[1fr_1.3fr]">
						<div
							aria-hidden
							className="bg-primary/10 pointer-events-none absolute -right-20 -bottom-20 -z-10 size-80 rounded-full blur-3xl"
						/>
						<div>
							<p className="text-primary text-sm font-medium">
								Built for desktop and Android
							</p>
							<h2 className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
								Comfortable at home or on the go.
							</h2>
							<p className="text-muted-foreground mt-4 text-sm leading-relaxed">
								Use the desktop app for a roomy library view, or take FReader
								with you on Android for touch-friendly browsing and background
								audio. Each installation keeps its own library; cross-device
								sync isn't available yet.
							</p>
							<p className="text-muted-foreground mt-4 text-xs">
								Illustrative previews · Tap a device to enlarge.
							</p>
						</div>

						<div className="relative pr-6 pb-6 sm:pr-8">
							<DeviceDialog
								device="laptop"
								src="/media/app-home-desktop.png"
								alt="FReader's desktop library with covers, filters and a sidebar"
								title="Your library, on the big screen"
								description="Covers, collections and a ⌘K palette in the desktop app."
								className="w-full"
							/>
							<DeviceDialog
								device="phone"
								src="/media/app-home-mobile.png"
								alt="FReader's mobile home with a featured book, continue-reading shelf and collections"
								title="And in your pocket"
								description="Continue reading, collections and background listening."
								className="absolute right-0 bottom-0 w-[28%]"
							/>
						</div>
					</div>
				</section>

				{/* Platforms */}
				<section className="mx-auto max-w-5xl pb-20">
					<div className="mb-8 text-center sm:text-left">
						<h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
							Download for your platform
						</h2>
						<p className="text-muted-foreground mt-2 text-sm">
							Availability is shown for each platform. Download buttons link to
							official GitHub releases.
						</p>
					</div>

					<div className="grid gap-4 sm:grid-cols-2">
						{items.map((it) => {
							return (
								<div
									key={it.title}
									className="border-border bg-card/60 hover:bg-card flex flex-col rounded-2xl border p-6 transition-colors"
								>
									<div className="flex items-start justify-between gap-3">
										<div className="bg-secondary text-muted-foreground flex size-12 items-center justify-center rounded-xl">
											{it.icon}
										</div>
										<StatusBadge status={it.status} />
									</div>

									<h3 className="mt-5 text-lg font-semibold">{it.title}</h3>
									<p className="text-muted-foreground mt-1.5 flex-1 text-sm leading-relaxed">
										{it.desc}
									</p>

									<div className="border-border/60 mt-6 border-t pt-5">
										{it.status === "available" && it.links?.length ? (
											<div className="space-y-2">
												{it.version && (
													<p className="text-muted-foreground text-xs">
														Latest: {it.version}
													</p>
												)}
												<div className="flex gap-2">
													{it.links.map((link) => (
														<a
															key={link.href}
															href={link.href}
															target="_blank"
															rel="noreferrer"
															className={`bg-primary text-primary-foreground inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium hover:opacity-90 ${
																it.links && it.links.length > 1
																	? "flex-1"
																	: "w-full"
															}`}
														>
															<DownloadIcon className="size-4" />
															{link.label}
														</a>
													))}
												</div>
											</div>
										) : (
											<Progress status={it.status} />
										)}
									</div>
								</div>
							);
						})}
					</div>
				</section>

				{/* Formats */}
				<section className="mx-auto max-w-5xl pb-24">
					<div className="border-border bg-card/60 rounded-3xl border p-6 sm:p-8">
						<h2 className="text-xl font-semibold sm:text-2xl">
							Formats supported today
						</h2>
						<p className="text-muted-foreground mt-2 text-sm">
							Open supported files directly—no conversion needed. CBZ is
							supported for comic archives; CBR isn't supported yet.
						</p>

						<div className="mt-8 grid gap-8 sm:grid-cols-3">
							{formatGroups.map((g) => (
								<div key={g.title}>
									<div className="flex items-center gap-2.5">
										<span className="bg-primary/15 text-primary flex size-9 items-center justify-center rounded-lg">
											{g.icon}
										</span>
										<h3 className="text-sm font-semibold">{g.title}</h3>
									</div>
									<div className="mt-4 flex flex-wrap gap-2">
										{g.formats.map((f) => (
											<span
												key={f}
												className="border-border bg-secondary rounded-md border px-3 py-1 text-xs font-medium"
											>
												{f}
											</span>
										))}
									</div>
									{/* {g.note && (
										<p className="text-muted-foreground mt-3 text-xs">
											{g.note}
										</p>
									)} */}
								</div>
							))}
						</div>

						<p className="text-muted-foreground border-border/60 mt-8 border-t pt-5 text-xs">
							FReader is actively developed. Check the platform cards above for
							current download availability.
						</p>
					</div>
				</section>
			</div>
		</>
	);
}
