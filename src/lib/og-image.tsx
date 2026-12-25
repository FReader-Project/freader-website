import { readFileSync } from "node:fs";
import { resolve } from "node:path";

type DocsPage = {
	slugs: string[];
	data: {
		title: string;
		description?: string;
	};
};

const screenshotData = (filename: string) =>
	`data:image/png;base64,${readFileSync(
		resolve(process.cwd(), "public", "media", filename),
	).toString("base64")}`;

const screenshots = {
	home: screenshotData("app-home-desktop.png"),
	library: screenshotData("app-library-desktop.png"),
	reader: screenshotData("app-reader-desktop.png"),
	text: screenshotData("app-text-reader-desktop.png"),
	manga: screenshotData("app-mangadex-desktop.png"),
};

type ScreenshotName = keyof typeof screenshots;

type OgCardOptions = {
	title: string;
	description?: string;
	screenshot: ScreenshotName;
	tagline?: string;
};

const staticPageCards = {
	home: {
		title: "FReader: Your Private Reading Library",
		description:
			"Read ebooks, comics, manga, and audiobooks in one private library. No account required.",
		screenshot: "home",
		tagline: "Read your way",
	},
	downloads: {
		title: "Download FReader",
		description:
			"Check current platform availability and official downloads for FReader.",
		screenshot: "library",
		tagline: "Desktop & Android",
	},
	changelog: {
		title: "Changelog",
		description:
			"What's new in each release of FReader for desktop and Android.",
		screenshot: "library",
		tagline: "Desktop & Android",
	},
	donate: {
		title: "Support FReader",
		description:
			"Find ways to support the ongoing development of FReader, a free private reader.",
		screenshot: "home",
		tagline: "Built in the open",
	},
	privacy: {
		title: "Privacy Policy",
		description:
			"Learn what FReader stores locally and what information online features may send.",
		screenshot: "library",
		tagline: "Private by design",
	},
	terms: {
		title: "Terms and Conditions",
		description:
			"Terms for using FReader apps and website, your files, and third-party services.",
		screenshot: "reader",
		tagline: "Use FReader responsibly",
	},
} satisfies Record<string, OgCardOptions>;

function screenshotFor(slugs: string[]): ScreenshotName {
	const path = slugs.join("/");
	if (path.includes("sources/mangadex")) return "manga";
	if (path.includes("reading/comics")) return "reader";
	if (path.includes("reading/ebooks")) return "text";
	if (path.includes("getting-started/your-library")) return "library";
	return "home";
}

function createOgCard({
	title,
	description,
	screenshot,
	tagline = "Read your way",
}: OgCardOptions) {
	const titleSize =
		title.length > 30 ? 42 : title.length > 18 ? 48 : title.length > 15 ? 44 : 60;
	return {
		node: (
			<div
				style={{
					display: "flex",
					position: "relative",
					width: "100%",
					height: "100%",
					overflow: "hidden",
					backgroundColor: "#080d11",
					backgroundImage:
						"linear-gradient(rgba(120, 150, 160, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(120, 150, 160, 0.06) 1px, transparent 1px)",
					backgroundSize: "40px 40px",
					color: "#f7faf9",
					fontFamily: "Geist",
				}}
			>
				<div
					style={{
						position: "absolute",
						inset: "0 auto 0 0",
						width: "10px",
						backgroundColor: "#55e6a5",
					}}
				/>
				<div
					style={{
						display: "flex",
						position: "relative",
						zIndex: 1,
						width: "49%",
						flexDirection: "column",
						padding: "62px 0 52px 72px",
					}}
				>
					<div
						style={{
							color: "#55e6a5",
							fontFamily: "Geist Mono",
							fontSize: "18px",
							fontWeight: 700,
							letterSpacing: "4px",
							textTransform: "uppercase",
						}}
					>
						Private E-Book Reader
					</div>
					<div
						style={{
							display: "flex",
							marginTop: "28px",
							fontSize: `${titleSize}px`,
							fontWeight: 800,
							letterSpacing: "-2px",
							lineHeight: 1,
							maxWidth: "420px",
						}}
					>
						{title}
					</div>
					<div
						style={{
							display: "flex",
							marginTop: "20px",
							color: "#55e6a5",
							fontSize: "28px",
							fontWeight: 700,
							lineHeight: 1.15,
						}}
					>
						{tagline}
					</div>
					<div
						style={{
							display: "flex",
							marginTop: "18px",
							color: "#c5d0d5",
							fontSize: "21px",
							lineHeight: 1.35,
							maxWidth: "420px",
						}}
					>
						{description ??
							"A private library for ebooks, comics, manga, and audiobooks."}
					</div>
					<div
						style={{
							display: "flex",
							marginTop: "auto",
							color: "#8da2aa",
							fontFamily: "Geist Mono",
							fontSize: "17px",
							fontWeight: 600,
						}}
					>
						FReader 
					</div>
				</div>
				<div
					style={{
						display: "flex",
						position: "absolute",
						top: "48px",
						right: "-24px",
						width: "56%",
						height: "534px",
						overflow: "hidden",
						border: "1px solid rgba(255,255,255,0.16)",
						borderRadius: "18px",
						backgroundColor: "#111619",
						boxShadow: "0 24px 80px rgba(0,0,0,0.55)",
					}}
				>
					<img
						src={screenshots[screenshot]}
						alt=""
						style={{
							display: "flex",
							width: "100%",
							height: "100%",
							objectFit: "cover",
							objectPosition: "center center",
						}}
					/>
				</div>
			</div>
		),
	};
}

export function getDocsOgImage(page: DocsPage) {
	return createOgCard({
		title: page.data.title,
		description: page.data.description,
		screenshot: screenshotFor(page.slugs),
	});
}

export function getStaticPageOgImage(page: keyof typeof staticPageCards) {
	return createOgCard(staticPageCards[page]);
}
