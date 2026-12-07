import { createPress, recommendedPreset, type HeadTag } from "fumapress";
import { metaSchema, pageSchema } from "fumapress/schema";
import { defineDocs } from "fumadocs-mdx/macro";
import { Link } from "fumapress/client";
import { Image } from "fumapress/image";
import { Heart } from "lucide-react";
import { getDocsOgImage } from "./src/lib/og-image";

const docs = defineDocs({
	dir: "content/docs",
	docs: {
		async: true,
		schema: pageSchema,
		lastModified: true,
		postprocess: {
			includeProcessedMarkdown: true,
		},
	},
	meta: {
		schema: metaSchema,
	},
});

export default createPress(docs.toFumadocsSource({ baseDir: "docs" })).config({
	preset: recommendedPreset({
		ogImage: {
			getImage: getDocsOgImage,
		},
	}),
	site: {
		name: "FReader",
		// Canonical production origin used by sitemap, robots, and canonical URLs.
		baseUrl: "https://freader-website.vercel.app",
	},
	head: ({ page, route }) => [
		{
			tag: "link",
			attrs: {
				rel: "icon",
				href: "/media/icon.ico",
				type: "image/x-icon",
			},
		},
		{
			tag: "link",
			attrs: {
				rel: "apple-touch-icon",
				href: "/media/logo-256.png",
			},
		},
		...(!page && !route
			? [
					{
						tag: "meta" as const,
						attrs: {
							name: "google-site-verification",
							content: "56YRk10pgYVLpo-Z9unRynWcaCZArg2umNJjRTt-3Ko",
						},
					},
					{
						tag: "link" as const,
						attrs: {
							rel: "preconnect",
							href: "https://fonts.googleapis.com",
						},
					},
					{
						tag: "link" as const,
						attrs: {
							rel: "preconnect",
							href: "https://fonts.gstatic.com",
							crossorigin: "",
						},
					},
					{
						tag: "link" as const,
						attrs: {
							href: "https://fonts.googleapis.com/css2?family=Geist:ital,wght@0,100..900;1,100..900&family=JetBrains+Mono:wght@0,100..800;1,100..800&display=swap",
							rel: "stylesheet",
						},
					},
				]
			: []),
	] as HeadTag[],
	ui: {
		providerProps: {
			theme: {
				defaultTheme: "system",
				enableSystem: true,
			},
		},
		layoutProps: {
			nav: {
				title: (
					<>
						<Image
							src="/media/logo-256.png"
							width={32}
							height={32}
							className="size-8"
							alt=""
						/>
						FReader
					</>
				),
			},
		},
		renderPage(props) {
			const page = props.renderDefault({ layout: "notebook" });
			if (!props.page) return page;

			return (
				<>
					{page}
					<Link
						href="/donate"
						className="fixed right-6 bottom-6 z-50 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary px-4 py-2.5 font-medium text-primary-foreground text-sm shadow-lg transition-transform hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
					>
						<Heart className="size-4" />
						Donate
					</Link>
				</>
			);
		},
	},
});
