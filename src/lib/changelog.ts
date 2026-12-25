// The release notes shown on /changelog, newest first.
//
// Add the next version here before it is released: it stays hidden until one
// of its tags is published in freader-downloads. Publishing rebuilds the site,
// so the entry then appears by itself, with its release date and links.

export type Platform = "Desktop" | "Android";

export type Change = {
	text: string;
	/** Set when the change reached only one of the entry's platforms. */
	only?: Platform;
};

export type ChangelogEntry = {
	version: string;
	summary: string;
	/** Release tag in freader-downloads for each app in this version. */
	tags: Partial<Record<Platform, string>>;
	/** Fallback for when GitHub can't be reached during the build. */
	date?: string;
	added?: Change[];
	fixed?: Change[];
};

export const changelog: ChangelogEntry[] = [
	{
		version: "0.2.5",
		summary: "FReader can update itself.",
		tags: { Desktop: "desktop-v0.2.5" },
		added: [
			{
				text: "FReader tells you when a new version is out and installs it for you. If you're on 0.2.4 or older, install this version by hand once.",
			},
			{
				text: "On Mac, the window has the normal red, yellow and green buttons.",
			},
		],
		fixed: [
			{
				text: "Removing an audiobook now stops it playing and closes the mini player.",
			},
			{
				text: "The sidebar button no longer covers Back while you're reading.",
			},
			{ text: "If a file can't be imported, FReader now tells you." },
		],
	},
	{
		version: "0.2.4",
		summary: "Better audiobooks, and smoother scrolling in ebooks.",
		tags: { Desktop: "desktop-v0.2.4", Android: "mobile-v0.2.4" },
		date: "2026-12-24",
		added: [
			{ text: "Large audiobooks show all their chapters and their author." },
			{ text: "You can import .m4b audiobooks." },
			{ text: "Ebooks in Scroll view carry on into the next chapter." },
		],
		fixed: [
			{ text: "Files picked from Downloads now import.", only: "Android" },
			{
				text: "Comics no longer get stuck on “Loading Page 1”.",
				only: "Android",
			},
			{
				text: "Browse Folder lets you pick more than one file.",
				only: "Android",
			},
			{
				text: "Removing a book closes its player and deletes FReader's own copy of the file.",
				only: "Android",
			},
			{
				text: "The mini player no longer covers Remove selected.",
				only: "Android",
			},
		],
	},
	{
		version: "0.2.3",
		summary: "Bookmarks for audiobooks and ebooks.",
		tags: { Desktop: "desktop-v0.2.3" },
		date: "2026-12-23",
		added: [
			{ text: "Audiobook bookmarks are saved with each book." },
			{ text: "Ebook bookmarks appear on the Bookmarks page." },
		],
		fixed: [{ text: "The player's chapter list button works again." }],
	},
	{
		version: "0.2.1",
		summary: "The Android app catches up with desktop.",
		tags: { Android: "mobile-v0.2.1" },
		date: "2026-12-23",
		added: [
			{ text: "Audiobooks resume where you left off." },
			{ text: "Audiobook and ebook bookmarks are saved and listed together." },
			{ text: "PDFs reopen on the page you were reading." },
			{ text: "Reading stats come from your own library." },
			{
				text: "The chapter buttons in the comic reader sit beside the progress bar.",
			},
		],
		fixed: [
			{
				text: "Large files use much less memory when they're imported and opened.",
			},
		],
	},
	{
		version: "0.2.2",
		summary: "Pick up audiobooks where you left off.",
		tags: { Desktop: "desktop-v0.2.2" },
		date: "2026-12-22",
		added: [
			{ text: "Audiobooks resume where you left off." },
			{ text: "Reading stats show real numbers from your library." },
		],
		fixed: [
			{ text: "Comics and PDFs can reach 100% read." },
			{
				text: "The playback speed stays the same when you open another audiobook.",
			},
		],
	},
	{
		version: "0.2.1",
		summary: "A smoother start.",
		tags: { Desktop: "desktop-v0.2.1" },
		date: "2026-12-22",
		added: [
			{ text: "A splash screen while FReader opens." },
			{ text: "Installers with FReader's own artwork." },
		],
		fixed: [
			{ text: "Checking for updates works again." },
			{ text: "Links to websites open in your browser." },
		],
	},
	{
		version: "0.2.0",
		summary: "A new welcome, shelves on Home, and more reader options.",
		tags: { Desktop: "desktop-v0.2.0", Android: "mobile-v0.2.0" },
		date: "2026-12-20",
		added: [
			{ text: "A welcome guide for choosing a theme and adding your books." },
			{ text: "Home has shelves for comics, ebooks, PDFs and audiobooks." },
			{ text: "Bookmarks in MangaDex chapters." },
			{ text: "A choice of background colors in the comic reader." },
			{ text: "The audiobook player shows progress through the whole book." },
		],
	},
	{
		version: "0.1.1",
		summary: "The first Android release.",
		tags: { Android: "mobile-v0.1.1" },
		date: "2026-11-29",
	},
	{
		version: "0.1.0",
		summary: "The first desktop release, for Windows, macOS and Linux.",
		tags: { Desktop: "desktop-v0.1.0" },
		date: "2026-11-28",
	},
];
