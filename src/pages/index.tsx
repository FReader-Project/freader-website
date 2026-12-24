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
import { getStaticPageOgImage } from "../lib/og-image";

const HERO_MEDIA = "/media/app-home-desktop.png";
export function getConfig() {
	return { data: { ogImage: getStaticPageOgImage("home") } };
}

const DEVICES = {
	desktop: {
		label: "Desktop · Windows, macOS, Linux",
		title: "Everything in one library",
		description:
			"Open comics, ebooks and PDFs from the same shelf, and set the pages up the way you like to read.",
	},
	mobile: {
		label: "Android available · iOS planned",
		title: "Your library on Android",
		description:
			"Keep your collection close with touch-friendly browsing, continue reading, and background audio.",
	},
};
const features: Feature[] = [
	{
		title: "Ebooks & PDFs",
		short: "EPUB, MOBI and PDF, with reading settings you can tune.",
		long: "Read EPUB and MOBI with adjustable fonts, sizes, spacing and themes. Search inside a book and return to where you left off. PDFs have a dedicated viewer with zoom and reading progress.",
		media: "/media/app-text-reader-desktop.png",
	},
	{
		title: "Comics & Manga",
		short: "CBZ comics with paged, scrolling and right-to-left layouts.",
		long: "Read CBZ comics as single pages, double-page spreads or a continuous scroll, with right-to-left support and chapter markers from your files. Browse and read manga online through MangaDex.",
		media: "/media/app-comic-desktop.png",
	},
	{
		title: "Audiobooks",
		short: "Chapters, playback speed and a sleep timer.",
		long: "FReader detects chapters in supported audio files. Adjust playback speed, set a sleep timer, save bookmarks, and keep listening in the background with lock-screen controls.",
			media: "/media/app-audiobook-desktop.png",
	},
	{
		title: "Smart library",
		short: "Import files or watch a folder. Find books by series or collection.",
		long: "Copy files into FReader's managed library or watch an external folder in place. FReader extracts available covers, groups files into series, and helps you find them with collections and quick search.",
		media: "/media/app-home-desktop.png",
	},
	{
		title: "Cross-platform",
		short: "Desktop and Android, with a local library on each device.",
		long: "FReader is available for Windows, macOS, Linux and Android. Your library stays on its device; cross-device sync isn't available yet. iOS is planned.",
		media: "/media/app-home-desktop.png",
	},
	{
		title: "Customizable",
		short: "Make the page feel right for you.",
		long: "Adjust fonts, text size, spacing, margins and reader themes to suit how you like to read.",
		media: "/media/app-customization-desktop.png",
	},
	{
		title: "Offline access",
		short: "Read and listen to files stored on your device.",
		long: "Your on-device books, comics and audio work offline. MangaDex is an online source, so browsing and reading its chapters requires an internet connection.",
		media: "/media/app-offline-desktop.png",
	}
];

const homeDescription =
	"Read EPUB, MOBI, PDF, CBZ comics, and audiobooks with FReader. Keep your library on-device, browse manga on MangaDex, and read without an account.";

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
			<title>FReader: Ebook, Comic, Manga &amp; Audiobook Reader</title>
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
						<span className="text-primary">FReader</span>: one private reader
						for ebooks, comics, manga, and audiobooks.
					</h1>
					<p className="text-muted-foreground mx-auto mt-7 max-w-xl text-base text-pretty sm:text-lg">
						Keep your own files in a library on your device. Read offline or
						browse manga on MangaDex online, no account needed.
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
							Read the guide
						</Link>
					</div>

		<Media
	src={HERO_MEDIA}
	alt="FReader's desktop library with book covers and collection navigation"
	className="mt-20 rounded-2xl shadow-2xl"
/>
				</section>

				{/* Platform previews */}
				<section className="mx-auto max-w-6xl py-12 sm:py-20">
					<div className="mx-auto max-w-2xl text-center">
						<p className="text-primary text-sm font-medium">
							A local library on each device
						</p>
						<h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
							A comfortable reader for desktop and Android.
						</h2>
						<p className="text-muted-foreground mt-4">
							Browse your local collection on desktop or Android. Each device
							keeps its own library; cross-device sync isn't available yet.
						</p>
					</div>

					<div className="relative isolate mx-auto mt-14 max-w-5xl pb-8 sm:mt-16 sm:pb-12">
	<div
		aria-hidden
		className="bg-primary/15 pointer-events-none absolute inset-x-0 top-1/4 -z-10 mx-auto h-2/3 w-3/4 rounded-full blur-3xl"
	/>

	<DeviceDialog
		device="laptop"
		src="/media/app-demo-desktop.mp4"
		poster="/media/app-demo-desktop-poster.jpg"
		mediaClassName="aspect-[1920/1032]"
		alt="FReader on desktop: opening a comic, an ebook and a PDF from the library"
		title={DEVICES.desktop.title}
		description={DEVICES.desktop.description}
		className="w-full"
	/>

	<DeviceDialog
		device="phone"
		src="/media/app-demo-mobile.mp4"
		poster="/media/app-demo-mobile-poster.jpg"
		mediaClassName="aspect-[720/1426]"
		alt="FReader on Android: reading a comic, an ebook and a PDF"
		title={DEVICES.mobile.title}
		description={DEVICES.mobile.description}
		className="absolute right-0 -bottom-2 w-[28%] sm:-right-4 sm:bottom-0 sm:w-[22%] lg:w-[20%] xl:-right-10"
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
						change during development. Comic shown:{" "}
						<a
							href="https://www.peppercarrot.com"
							className="underline underline-offset-2"
						>
							Pepper&amp;Carrot
						</a>{" "}
						by David Revoy,{" "}
						<a
							href="https://creativecommons.org/licenses/by/4.0/"
							className="underline underline-offset-2"
						>
							CC BY 4.0
						</a>
						.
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
						One app for the things you read.
						</h2>
						<p className="text-muted-foreground mx-auto mt-3 max-w-md">
							From files stored on your device to manga read online.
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
			Your reading,
			<br />
			<span className="from-primary bg-gradient-to-r to-white/80 bg-clip-text text-transparent">
				ready when you are.
			</span>
		</h2>

		<p className="text-muted-foreground mx-auto mt-5 max-w-md text-pretty sm:text-lg">
			Choose a platform, add your files, and make FReader your own.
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
				className="rounded-lg border border-border bg-muted/50 px-6 py-3 text-sm font-medium backdrop-blur hover:bg-muted"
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
