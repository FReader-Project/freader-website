import { createPress } from "fumapress";
import { metaSchema, pageSchema } from "fumapress/schema";
import { defineDocs } from "fumadocs-mdx/macro";
import { Link } from "fumapress/client";
import { Heart } from "lucide-react";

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
	site: {
		name: "FReader",
		// Canonical production origin used by sitemap, robots, and canonical URLs.
		baseUrl: "https://freader-website.vercel.app",
	},
	head: [
		{
			tag: "meta",
			attrs: {
				name: "google-site-verification",
				content: "56YRk10pgYVLpo-Z9unRynWcaCZArg2umNJjRTt-3Ko",
			},
		},
		{ tag: "link", attrs: { rel: "preconnect", href: "https://fonts.googleapis.com" } },
		{
			tag: "link",
			attrs: {
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossorigin: "",
			},
		},
		{
			tag: "link",
			attrs: {
				href: "https://fonts.googleapis.com/css2?family=Geist:ital,wght@0,100..900;1,100..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap",
				rel: "stylesheet",
			},
		},
		// Social share card (generated from public/media/app-home-desktop.png —
		// regenerate via scripts/make-og.ps1).
		{ tag: "meta", attrs: { property: "og:image", content: "https://freader-website.vercel.app/og-image.png" } },
		{ tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
		{ tag: "meta", attrs: { property: "og:image:height", content: "630" } },
		{ tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
		{ tag: "meta", attrs: { name: "twitter:image", content: "https://freader-website.vercel.app/og-image.png" } },
	],
	ui: {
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
