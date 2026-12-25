"use client";
import { Link } from "fumapress/client";
import { MenuIcon, XIcon, ArrowRight, ChevronUp, Globe, Moon, Sun } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useTheme } from "fumadocs-ui/provider/base";
import { Portal, PortalBackdrop } from "../components/ui/portal";
import { Button, buttonVariants } from "../components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Image } from "fumapress/image";
import { cn } from "../lib/utils";
import {
	FacebookIcon,
	GitHubIcon,
	InstagramIcon,
	TikTokIcon,
	XSocialIcon,
	YouTubeIcon,
} from "./icons";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

  export const navLinks = [
  	{ label: "Features", href: "/#features" },
  	{ label: "Download", href: "/downloads" },
  	{ label: "Docs", href: "/docs" },
  	{ label: "Changelog", href: "/changelog" },
	{ label: "Donate", href: "/donate" }
  ];
export function SiteHeader() {
	const scrolled = useScroll(10);
	const [open, setOpen] = React.useState(false);

	// Turning a phone sideways can cross into the desktop header, which has no
	// button to close the menu.
	useEffect(() => {
		const desktop = window.matchMedia("(min-width: 48rem)");
		const close = () => setOpen(false);
		desktop.addEventListener("change", close);
		return () => desktop.removeEventListener("change", close);
	}, []);

	return (
		<header
			className={cn(
				"sticky top-0 z-50 mx-auto w-full max-w-6xl border-b border-transparent py-1 md:rounded-md md:border md:transition-all md:ease-out",
				{
					"border-border bg-background/95 supports-backdrop-filter:bg-background/50 backdrop-blur-sm md:top-2 md:max-w-5xl md:shadow":
						scrolled,
				},
			)}
		>
			<nav
				className={cn(
					"flex h-10 w-full items-center justify-between px-4 md:h-12 md:transition-all md:ease-out",
					{
						"md:px-2": scrolled,
					},
				)}
			>
				<Link
					className="hover:bg-muted dark:hover:bg-muted/50 rounded-md p-2"
					href="/"
				>
					<Image
						src="/media/logo-256.png"
						width={32}
						height={32}
						alt="FReader"
						className="size-6"
					/>
				</Link>

				<div className="hidden items-center gap-2 md:flex">
				<div>
	{navLinks.map((link) => (
		<Link
			key={link.label}
			href={link.href}
			className={buttonVariants({ size: "lg", variant: "ghost" })}
		>
			{link.label}
		</Link>
	))}
</div>
				</div>
			
				<Button size="lg" render={<Link href="/downloads" />}>
					Get FReader
				</Button>
				<div className="md:hidden">
					<Button
						aria-controls="mobile-menu"
						aria-expanded={open}
						aria-label="Toggle menu"
						className="md:hidden"
						onClick={() => setOpen(!open)}
						size="icon"
						variant="outline"
					>
						{open ? (
							<XIcon className="size-4.5" />
						) : (
							<MenuIcon className="size-4.5" />
						)}
					</Button>
					{open && (
						<Portal className="top-14" id="mobile-menu">
							<PortalBackdrop className="supports-backdrop-filter:bg-background/85" />
							<div
								className={cn(
									"data-[slot=open]:zoom-in-97 ease-out data-[slot=open]:animate-in",
									"size-full overflow-y-auto p-4",
								)}
								data-slot={open ? "open" : "closed"}
								onClick={(e) => {
									if ((e.target as Element).closest("a")) setOpen(false);
								}}
							>
								<div className="grid gap-y-2">
									{navLinks.map((link) => (
		<Link
			key={link.label}
			href={link.href}
			className={cn(
				buttonVariants({ variant: "ghost" }),
				"justify-start",
			)}
		>
			{link.label}
		</Link>
	))}
								</div>
								<div className="mt-12 flex flex-col gap-2">
									<Button className="w-full" variant="outline" render={<Link href="/docs" />}>
										Read the docs
									</Button>
									<Button className="w-full" render={<Link href="/downloads" />}>
										Get FReader
									</Button>
								</div>
							</div>
						</Portal>
					)}
				</div>
			</nav>
		</header>
	);
}



const socialLinks = [
	{
		href: "#",
		label: "X",
		icon: <XSocialIcon />,
	},
	{
		href: "https://www.youtube.com/channel/UCF53MdN6UGioXxWwzfLfDLQ",
		label: "YouTube",
		icon: <YouTubeIcon />,
	},
	{
		href: "#",
		label: "TikTok",
		icon: <TikTokIcon />,
	},
	{
		href: "#",
		label: "Instagram",
		icon: <InstagramIcon />,
	},
	{
		href: "#",
		label: "Facebook",
		icon: <FacebookIcon />,
	},
	{
		href: "https://github.com/FReader-Project/",
		label: "GitHub",
		icon: <GitHubIcon />,
	},
];

const maker = {
	name: "WiZtEk",
	handle: "@abdulkareemoj",
	avatar: "https://abdulkareemoj.vercel.app/_astro/social-card.Btj-FRAP_ZUUqRu.webp", // swap for your real photo
	bio: "Software engineer building products for the web and mobile. ",
	site: "https://abdulkareemoj.vercel.app",
	links: [
		{ label: "GitHub", href: "#", icon: <GitHubIcon /> },
		{ label: "X", href: "#", icon: <XSocialIcon /> },
		{ label: "Website", href: "https://abdulkareemoj.vercel.app", icon: <Globe /> },
	],
	// placeholder entries, replace with your real projects
	projects: [
		// { name: "FReader", desc: "Ebooks, comics and audiobooks in one app", href: "/" },
		{ name: "ReadrSync", desc: "Cross-platform bookmark and RSS reader", href: "https://readr-sync-website.vercel.app/" },
		{ name: "Foreum", desc: "Open-source forum software for building and running online communities.", href: "https://github.com/Foreum/foreum" },
		{ name: "DonationsApp", desc: "Ko-fi template for creators.", href: "https://donations-app-one.vercel.app/" },
		{ name: "OnAShirt", desc: "Put something on a shirt.", href: "https://shirt-app-rho.vercel.app/" },
		{ name: "Strmr", desc: "Streaming platform template.", href: "https://strmr-topaz.vercel.app/" },
	],
};

function BuiltBy() {
	return (
		<Popover>
			<PopoverTrigger
				openOnHover
				delay={120}
				closeDelay={150}
				render={
					<button
						type="button"
						className="text-foreground/80 hover:text-foreground hover:bg-muted/50 inline-flex items-center gap-2 rounded-full border py-1 pr-2.5 pl-1 text-sm transition-colors"
					/>
				}
			>
				<Avatar className="size-6">
					<AvatarImage src={maker.avatar} alt={maker.name} className="grayscale" />
					<AvatarFallback>W</AvatarFallback>
				</Avatar>
				<span>
					Built by <span className="font-medium">{maker.name}</span>
				</span>
				<ChevronUp className="text-muted-foreground size-3.5" />
			</PopoverTrigger>

			<PopoverContent side="top" align="end" sideOffset={10} className="w-80 gap-0 p-0">
				{/* profile */}
				<div className="p-4">
					<div className="flex items-center gap-3">
						<Avatar className="size-11">
							<AvatarImage src={maker.avatar} alt={maker.name} />
							<AvatarFallback>W</AvatarFallback>
						</Avatar>
						<div className="min-w-0">
							<p className="truncate font-semibold">{maker.name}</p>
							<p className="text-muted-foreground truncate text-sm">{maker.handle}</p>
						</div>
					</div>
					<p className="text-muted-foreground mt-3 text-sm leading-relaxed">{maker.bio}</p>
					<div className="mt-3 flex gap-1.5">
						{maker.links.map(({ href, label, icon }) => (
							<a
								key={label}
								href={href}
								aria-label={label}
								target="_blank"
								rel="noreferrer"
								className={buttonVariants({ size: "icon", variant: "outline" })}
							>
								{icon}
							</a>
						))}
					</div>
				</div>

				{/* also shipped */}
				<div className="border-t px-4 py-3">
					<div className="text-muted-foreground mb-1 flex items-center justify-between text-[11px] font-medium tracking-wider uppercase">
						<span>Also shipped</span>
						{/* <span>{maker.projects.length}</span> */}
					</div>
					<ul>
						{maker.projects.map((p) => (
							<li key={p.name}>
								<a
									href={p.href}
									className="hover:bg-muted group -mx-2 flex items-center gap-3 rounded-md px-2 py-2"
								>
									<div className="min-w-0 flex-1">
										<p className="truncate text-sm font-medium">{p.name}</p>
										<p className="text-muted-foreground truncate text-xs">{p.desc}</p>
									</div>
									<ArrowRight className="text-muted-foreground size-4 transition-transform group-hover:translate-x-0.5" />
								</a>
							</li>
						))}
					</ul>
				</div>

				{/* footer link */}
				<a
					href={maker.site}
					target="_blank"
					rel="noreferrer"
					className="text-muted-foreground hover:text-foreground flex items-center justify-between border-t px-4 py-3 text-sm font-medium"
				>
					See everything
					<ArrowRight className="size-4" />
				</a>
			</PopoverContent>
		</Popover>
	);
}

export function SiteFooter() {
	useEffect(() => setThemeReady(true), []);


		const [themeReady, setThemeReady] = React.useState(false);
	const { resolvedTheme, setTheme } = useTheme();

	return (
		<footer className="px-6 py-4 sm:px-12">
			<div className="flex flex-col gap-6 py-6">
				<div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
					<div className="flex items-center gap-2">
						<Image
							src="/media/logo-256.png"
							width={32}
							height={32}
							alt="FReader"
							className="size-6"
						/>
						<nav>
					<ul className="flex flex-wrap gap-4 font-medium text-muted-foreground text-sm md:gap-6">
						{navLinks.map((link) => (
							<li key={link.label}>
								<a className="hover:text-foreground" href={link.href}>
									{link.label}
								</a>
							</li>
						))}
					</ul>
				</nav>
					</div>
					<div className="flex items-center">
	{socialLinks.map(({ href, label, icon }) => (
		<a
			key={label}
			href={href}
			aria-label={label}
			className={buttonVariants({ size: "icon", variant: "ghost" })}
		>
			{icon}
		</a>
	))}
</div>
				</div>

				
			</div>

			<div className="text-muted-foreground flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t py-4 text-sm">
				<p>&copy; {new Date().getFullYear()} FReader</p>
				<nav aria-label="Legal">
					<ul className="flex gap-4">
						<li>
							<Link className="hover:text-foreground" href="/privacy-policy">
								Privacy
							</Link>
						</li>
						<li>
							<Link className="hover:text-foreground" href="/terms-and-conditions">
								Terms
							</Link>
						</li>
					</ul>
				</nav>
<div className="flex items-center gap-2">	<Button
					aria-label="Toggle color theme"
					title="Toggle color theme"
					onClick={() =>
						setTheme(resolvedTheme === "dark" ? "light" : "dark")
					}
					size="icon"
					variant="outline"
				>
					{themeReady && resolvedTheme === "dark" ? (
						<Sun aria-hidden="true" />
					) : (
						<Moon aria-hidden="true" />
					)}
				</Button>
				 <BuiltBy />
			</div></div>
		</footer>
	);
}

export function useScroll(downThreshold: number, upThreshold?: number) {
	const [scrolled, setScrolled] = useState(false);
	const scrollUpThreshold = upThreshold ?? downThreshold / 2;

	useEffect(() => {
		const handleScroll = () => {
			const y = window.scrollY;
			// Hysteresis: different thresholds for up/down to prevent flickering
			setScrolled((prev) => {
				if (prev) {
					// Currently scrolled - only unscroll when below lower threshold
					return y > scrollUpThreshold;
				}
				// Currently not scrolled - only scroll when above higher threshold
				return y > downThreshold;
			});
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		handleScroll();
		return () => window.removeEventListener("scroll", handleScroll);
	}, [downThreshold, scrollUpThreshold]);

	return scrolled;
}
