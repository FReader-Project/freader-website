import {
	Apple,
	BookOpen,
	Download as DownloadIcon,
	Headphones,
	Images,
	Monitor,
	Smartphone,
} from "lucide-react";
import type { ReactNode } from "react";
import { DeviceDialog } from "../components/landing";

type Status = "available" | "development" | "planned";

type Item = {
	icon: ReactNode;
	title: string;
	desc: string;
	status: Status;
	href?: string;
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

const items: Item[] = [
	// Re-enable when the web app is live (and add Globe back to the lucide import):
	// {
	// 	icon: <Globe className="size-6" />,
	// 	title: "Web app",
	// 	desc: "Runs in the browser with a local library. No install, no account.",
	// 	status: "available",
	// 	href: "#",
	// },
	{
		icon: <Monitor className="size-6" />,
		title: "Windows",
		desc: "Native desktop app on Tauri, with a real window chrome and ⌘K search.",
		status: "development",
	},
	{
		icon: <Apple className="size-6" />,
		title: "macOS",
		desc: "Apple Silicon and Intel. Shares the same desktop app and reader.",
		status: "development",
	},
	{
		icon: <Smartphone className="size-6" />,
		title: "Android",
		desc: "Background audio, lock-screen controls, native PDF, and folder access.",
		status: "development",
	},
	{
		icon: <Smartphone className="size-6" />,
		title: "iOS",
		desc: "iPhone and iPad. Built from the same React Native app as Android.",
		status: "planned",
	},
];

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

export default function Downloads() {
	return (
		<>
			<title>Download FReader, ebook, comic & audiobook reader</title>
			<meta
				name="description"
				content="Follow FReader development for Windows, macOS and Android, with iOS planned. See supported formats and platform status."
			/>
			<meta property="og:title" content="Download FReader" />
			<meta
				property="og:description"
				content="One reader for ebooks, comics, manga, and audiobooks."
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
						In active development
					</span>
					<h1 className="mt-6 text-5xl font-semibold tracking-tight text-balance sm:text-6xl">
						Download FReader
					</h1>
					<p className="text-muted-foreground mx-auto mt-5 max-w-xl text-pretty sm:text-lg">
						A universal reader for ebooks, comics, manga, and audiobooks, with
						desktop builds and mobile development underway.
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
						View official releases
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
								One library across screens
							</p>
							<h2 className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
								Made for a desk. Ready for the go.
							</h2>
							<p className="text-muted-foreground mt-4 text-sm leading-relaxed">
								The desktop app gives your collection room to breathe. The
								mobile app keeps it close, with touch-friendly navigation,
								folder access, and background audio.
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
							Choose your platform
						</h2>
						<p className="text-muted-foreground mt-2 text-sm">
							Builds appear here as soon as they're ready.
						</p>
					</div>

					<div className="grid gap-4 sm:grid-cols-2">
						{items.map((it) => {
							const live = it.status === "available" && it.href;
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
										{live ? (
											<a
												href={it.href}
												className="bg-primary text-primary-foreground inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium hover:opacity-90"
											>
												<DownloadIcon className="size-4" />
												{it.title === "Web app" ? "Open" : "Download"}
											</a>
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
							Every format is read by a parser built for it, no conversions
							required.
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
							FReader is under active development, so availability and format
							support are still moving.
						</p>
					</div>
				</section>
			</div>
		</>
	);
}
