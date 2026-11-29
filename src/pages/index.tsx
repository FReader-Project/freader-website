import { Link } from "fumapress/client";
import {
	ArrowRight,
	Library,
	Lock,
	Monitor,
	Palette,
	Smartphone,
} from "lucide-react";
import {
	CtaCard,
	DeviceDialog,
	type Feature,
	FeatureDialog,
	Media,
} from "../components/landing";

const HERO_MEDIA = "/media/app-home-desktop.png";
const DEVICES = {
	desktop: {
		label: "Desktop",
		title: "Manga, streamed in",
		description:
			"Browse MangaDex alongside your local library. Read online, keep nothing.",
	},
	mobile: {
		label: "Mobile · Android available, iOS planned",
		title: "Pick up wherever you are",
		description:
			"A touch-friendly home with continue-reading, collections and background listening.",
	},
};
const features: Feature[] = [
	{
		title: "Ebooks & PDFs",
		short: "EPUB, MOBI and PDF, beautifully paginated.",
		long: "A real paginating engine for EPUB and MOBI with custom fonts, sizes, spacing and themes. Search inside the book and resume at the exact spot you left off. PDFs get a dedicated viewer with zoom and progress tracking.",
		media: "/media/app-text-reader-desktop.png",
	},
	{
		title: "Comics & Manga",
		short: "Paged or scrolling, left-to-right or right-to-left.",
		long: "Double-page spreads, continuous scroll, right-to-left reading and chapter boundaries read straight from your files. Browse and read manga from MangaDex too, with a continue-reading shelf.",
		media: "/media/app-reader-desktop.png",
	},
	{
		title: "Audiobooks",
		short: "Chapters, speed control and a sleep timer.",
		long: "Chapters are detected from the files themselves. Play at 0.75x to 2x, set a sleep timer, drop bookmarks, and keep listening in the background with lock-screen controls.",
			// media: "/media/audiobooks.mp4",
	},
	{
		title: "Smart library",
		short: "Import once and everything organizes itself.",
		long: "Import files or watch a folder in place. Covers come from inside the files, series are grouped automatically, and collections plus a ⌘K palette keep everything findable.",
		media: "/media/app-home-desktop.png",
	},
	{
		title: "Cross-platform",
		short: "A desktop workspace and a mobile library.",
		long: "Desktop builds target Windows, macOS, and Linux. An Android build is available, and iOS is planned.",
		media: "/media/app-home-desktop.png",
	},
	{
		title: "Customizable",
		short: "Tune the reading experience to your liking.",
		long: "Adjust font sizes, line spacing, margins, and themes to make long reading sessions feel right.",
		media: "/media/app-home-desktop.png",
	},
	{
		title: "Offline access",
		short: "Read without an internet connection.",
		long: "Once you've downloaded your books, comics, and audiobooks, you can read them anywhere, anytime. No need for an internet connection.",
		media: "/media/app-home-desktop.png",
	}
];

const homeDescription =
	"Keep EPUB, MOBI, PDF, CBZ comics, manga, and audiobooks together in one private library with FReader. Available for desktop and Android; no account required.";

const structuredData = {
	"@context": "https://schema.org",
	"@type": "SoftwareApplication",
	name: "FReader",
	applicationCategory: "BooksApplication",
	operatingSystem: "Windows, macOS, Linux, Android",
	url: "https://freader-website.vercel.app/",
	downloadUrl: "https://github.com/FReader-Project/freader-downloads/releases",
	description: homeDescription,
	offers: {
		"@type": "Offer",
		price: "0",
		priceCurrency: "USD",
	},
	sameAs: [
		"https://github.com/FReader-Project/freader-website",
		"https://github.com/FReader-Project/freader-downloads",
	],
};

const points = [
	{
		icon: <Library className="size-6" />,
		title: "Your reading, together",
		desc: "Ebooks, comics and audiobooks in one library.",
	},
	{
		icon: <Lock className="size-6" />,
		title: "Private by default",
		desc: "Your library stays on your device. No account needed.",
	},
	{
		icon: <Palette className="size-6" />,
		title: "Made for long sessions",
		desc: "Dark mode, true black, and fonts and colors you can tune.",
	},
];

export default function Home() {
	return (
		<>
			<title>FReader: Private Ebook, Comic &amp; Audiobook Reader</title>
			<meta name="description" content={homeDescription} />
			<meta
				property="og:title"
				content="FReader: Your Private Reading Library"
			/>
			<meta
				property="og:description"
				content={homeDescription}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
			/>

			<div className="px-4">
				{/* Hero */}
				<section className="mx-auto max-w-5xl pt-20 pb-24 text-center sm:pt-28">
					<h1 className="text-5xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl md:text-7xl">
						<span className="text-primary">FReader</span>: your private
						library for ebooks, comics, manga, and audiobooks.
					</h1>
					<p className="text-muted-foreground mx-auto mt-7 max-w-xl text-base text-pretty sm:text-lg">
						Keep your collection on your device. Read offline, browse MangaDex,
						and pick up across desktop and Android without an account.
					</p>
					<div className="mt-10 flex flex-wrap items-center justify-center gap-3">
						<Link
							href="/downloads"
							className="bg-primary text-primary-foreground rounded-lg px-5 py-2.5 text-sm font-medium hover:opacity-90"
						>
							Download FReader
						</Link>
						<Link
							href="/docs"
							className="hover:bg-card rounded-lg px-5 py-2.5 text-sm font-medium"
						>
							Docs
						</Link>
					</div>

		<Media
	src={HERO_MEDIA}
	alt="FReader library"
	className="mt-20 rounded-2xl shadow-2xl"
/>
				</section>

				{/* Platform previews */}
				<section className="mx-auto max-w-6xl py-12 sm:py-20">
					<div className="mx-auto max-w-2xl text-center">
						<p className="text-primary text-sm font-medium">
							One library, your devices
						</p>
						<h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
							A comfortable place for every kind of reading.
						</h2>
						<p className="text-muted-foreground mt-4">
							Settle in at your desk or pick up your library on the go. FReader
							brings books, comics, manga, and audiobooks together.
						</p>
					</div>

					<div className="relative isolate mx-auto mt-14 max-w-5xl pb-8 sm:mt-16 sm:pb-12">
	<div
		aria-hidden
		className="bg-primary/15 pointer-events-none absolute inset-x-0 top-1/4 -z-10 mx-auto h-2/3 w-3/4 rounded-full blur-3xl"
	/>

	<DeviceDialog
		device="laptop"
		src="/media/app-mangadex-desktop.png"
		alt="FReader's desktop MangaDex browse page with a grid of manga covers"
		title={DEVICES.desktop.title}
		description={DEVICES.desktop.description}
		className="w-full"
	/>

	<DeviceDialog
		device="phone"
		src="/media/app-home-mobile.png"
		alt="FReader's mobile home screen with a featured book, continue-reading shelf and collections"
		title={DEVICES.mobile.title}
		description={DEVICES.mobile.description}
		className="absolute right-0 -bottom-2 w-[28%] sm:-right-4 sm:bottom-0 sm:w-[22%] lg:-right-10 lg:w-[20%]"
	/>
</div>

<div className="mx-auto mt-8 grid max-w-5xl gap-8 text-center sm:mt-12 sm:grid-cols-2 sm:text-left">
	{Object.values(DEVICES).map((d) => (
		<div key={d.title}>
			<p className="text-primary text-xs font-medium tracking-wide uppercase">
				{d.label}
			</p>
			<h3 className="mt-2 text-lg font-semibold">{d.title}</h3>
			<p className="text-muted-foreground mt-1 text-sm">{d.description}</p>
		</div>
	))}
</div>

	
					
					<p className="text-muted-foreground mt-4 text-center text-xs">
						Interface previews show sample data; screens and availability may
						change during development.
					</p>
				</section>

				{/* How it works */}
				<section className="mx-auto max-w-5xl py-16">
					<div className="grid gap-10 md:grid-cols-3">
						{points.map((p) => (
							<div key={p.title} className="text-center md:text-left">
								<div className="bg-primary/15 text-primary mx-auto flex size-11 items-center justify-center rounded-lg md:mx-0">
									{p.icon}
								</div>
								<h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
								<p className="text-muted-foreground mt-2 text-sm">{p.desc}</p>
							</div>
						))}
					</div>
				</section>

				{/* Features */}
				<section id="features" className="mx-auto max-w-5xl scroll-mt-28 py-24">
					<div className="text-center">
						<h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
						Everything you read, in one place.
						</h2>
						<p className="text-muted-foreground mx-auto mt-3 max-w-md">
							Explore what FReader can do.
						</p>
					</div>

					<div className="mt-14 grid gap-6 md:grid-cols-2">
						{features.map((f) => (
							<FeatureDialog key={f.title} feature={f} />
						))}
					</div>
				</section>

			{/* CTA */}
<section className="mx-auto max-w-5xl py-16 sm:py-28">
	<CtaCard>
		<span className="border-primary/30 bg-primary/10 text-primary inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
			<span className="bg-primary size-1.5 rounded-full" />
			Free · No account · Private by default
		</span>

		<h2 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
			Your whole library,
			<br />
			<span className="from-primary bg-gradient-to-r to-white/80 bg-clip-text text-transparent">
				ready when you are.
			</span>
		</h2>

		<p className="text-muted-foreground mx-auto mt-5 max-w-md text-pretty sm:text-lg">
			Import your books, comics and audiobooks and start reading.
		</p>

		<div className="mt-10 flex flex-wrap items-center justify-center gap-3">
			<Link
				href="/downloads"
				className="bg-primary text-primary-foreground group/btn inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-medium shadow-lg shadow-black/30 hover:opacity-90"
			>
				Get FReader
				<ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
			</Link>
			<Link
				href="/docs"
				className="rounded-lg border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium backdrop-blur hover:bg-white/10"
			>
				Read the docs
			</Link>
		</div>

		<div className="text-muted-foreground mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs">
			{/* <span className="inline-flex items-center gap-1.5">
				<Globe className="size-4" /> Web
			</span> */}
			<span className="inline-flex items-center gap-1.5">
				<Monitor className="size-4" /> Windows · macOS · Linux
			</span>
			<span className="inline-flex items-center gap-1.5">
				<Smartphone className="size-4" /> Android · iOS planned
			</span>
		</div>
	</CtaCard>
</section>
			</div>
		</>
	);
}
