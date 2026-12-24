"use client";

import { AnimatePresence, motion, useMotionTemplate, useMotionValue } from 'motion/react';
import {
	MorphingDialog,
	MorphingDialogClose,
	MorphingDialogContainer,
	MorphingDialogContent,
	MorphingDialogDescription,
	MorphingDialogSubtitle,
	MorphingDialogTitle,
	MorphingDialogTrigger,
	useMorphingDialog,
} from "./ui/morphing-dialog";
import { cn } from "../lib/utils";
import { Cursor } from './ui/cursor';
import { useRef, useState } from 'react';

import { PlusIcon } from 'lucide-react';
export type Feature = {
	title: string;
	short: string;
	long: string;
	media?: string; // .mp4/.webm for video, any image path for a picture
poster?: string; // still frame for videos
	fit?: "contain" | "cover"; // card/dialog thumbnail behavior (default: contain)
};


type Fit = "natural" | "contain" | "cover";

const FIT_CLASS: Record<Fit, string> = {
	natural: "h-auto", // image sets its own height, never crops
	contain: "object-contain bg-black/30", // fits inside the box, letterboxed
	cover: "object-cover", // fills the box, crops
};

/** Video if the extension says so, image otherwise, gradient if no src. */
export function Media({
	src,
	alt,
	className,
	layoutId,
	fit = "natural",
	poster,
}: {
	src?: string;
	alt: string;
	className?: string;
	layoutId?: string;
		fit?: Fit;
	poster?: string;
}) {
		const base = cn("w-full", FIT_CLASS[fit ?? "contain"]);

if (!src) {
		return (
			<motion.div
				layoutId={layoutId}
				className={cn(
					"w-full",
					"bg-[radial-gradient(circle_at_30%_20%,oklch(0.28_0.03_165/0.6),transparent_60%),radial-gradient(circle_at_70%_80%,oklch(0.28_0.03_260/0.5),transparent_60%)] bg-card",
					className,
				)}
			/>
		);
	}

	if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src)) {
		return (
			<motion.video
				layoutId={layoutId}
				src={src}
				poster={poster}
				autoPlay
				muted
				loop
				playsInline
				preload="metadata"
				aria-label={alt}
				className={cn(base, className)}
			/>
		);
	}

	return (
		<motion.img
			layoutId={layoutId}
			src={src}
			alt={alt}
			loading="lazy"
			className={cn(base, className)}
		/>
	);
}

// Shares the dialog's layoutId so the media morphs from card to dialog.
function DialogMedia({
	src,
	alt,
	className,
	fit,
	poster,
}: {
	src?: string;
	alt: string;
	className?: string;
	fit?: Fit;
	poster?: string;
}) {
	const { uniqueId } = useMorphingDialog();
	return (
		<Media
			src={src}
			alt={alt}
			className={className}
			fit={fit}
			poster={poster}
			layoutId={`dialog-img-${uniqueId}`}
		/>
	);
}
export function FeatureDialog({ feature }: { feature: Feature }) {
	return (
		<div className="relative">
			<Cursor
				attachToParent
				variants={{
					initial: { scale: 0.3, opacity: 0 },
					animate: { scale: 1, opacity: 1 },
					exit: { scale: 0.3, opacity: 0 },
				}}
				springConfig={{ bounce: 0.001 }}
				transition={{ ease: "easeInOut", duration: 0.15 }}
			>
				<div className="inline-flex h-8 items-center gap-1 rounded-full bg-gray-500/40 px-4 text-sm text-white backdrop-blur-md">
					More <PlusIcon className="size-4" />
				</div>
			</Cursor>

			<MorphingDialog
				transition={{ type: "spring", bounce: 0.05, duration: 0.3 }}
			>
				<MorphingDialogTrigger
					style={{ borderRadius: "5px" }}
					className="flex h-full w-full flex-col overflow-hidden bg-card text-left transition-colors hover:bg-card/80"
				>
				<DialogMedia
	src={feature.media}
	poster={feature.poster}
	alt={feature.title}
	fit={feature.fit ?? "contain"}
				className="aspect-[17.5/9.5]"
/>
					<div className="p-6">
						<MorphingDialogTitle className="font-semibold text-lg">
							{feature.title}
						</MorphingDialogTitle>
						<MorphingDialogSubtitle className="mt-1 text-muted-foreground text-sm">
							{feature.short}
						</MorphingDialogSubtitle>
					</div>
				</MorphingDialogTrigger>

				<MorphingDialogContainer>
					<MorphingDialogContent
						style={{ borderRadius: "6px" }}
						className="pointer-events-auto relative flex h-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl flex-col overflow-y-auto bg-card"
					>
						<DialogMedia
							src={feature.media}
							poster={feature.poster}
							alt={feature.title}
							fit={feature.fit ?? "contain"}
							className="aspect-[17/9] shrink-0"
						/>
						<div className="p-6 sm:p-8">
							<MorphingDialogTitle className="font-semibold text-2xl">
								{feature.title}
							</MorphingDialogTitle>
							<MorphingDialogSubtitle className="mt-1 text-muted-foreground">
								{feature.short}
							</MorphingDialogSubtitle>
							<MorphingDialogDescription
								disableLayoutAnimation
								variants={{
									initial: { opacity: 0, scale: 0.95, y: 20 },
									animate: { opacity: 1, scale: 1, y: 0 },
									exit: { opacity: 0, scale: 0.95, y: 20 },
								}}
							>
								<p className="mt-4 text-muted-foreground text-sm leading-relaxed">
									{feature.long}
								</p>
							</MorphingDialogDescription>
						</div>
						<MorphingDialogClose className="text-white" />
					</MorphingDialogContent>
				</MorphingDialogContainer>
			</MorphingDialog>
		</div>
	);

	
}	
export function LaptopFrame({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<div className={cn("w-full", className)}>
			{/* lid */}
			<div className="mx-auto w-[90%] rounded-t-xl border border-b-0 border-white/15 bg-neutral-900 p-1.5 pb-0 shadow-2xl shadow-black/60 sm:rounded-t-2xl sm:p-2.5 sm:pb-0">
				<div className="overflow-hidden rounded-t-md bg-black">{children}</div>
			</div>
			{/* hinged base with thumb notch */}
			<div className="relative h-2 w-full rounded-b-xl border-x border-b border-white/15 bg-gradient-to-b from-neutral-600 to-neutral-800 shadow-xl shadow-black/60 sm:h-3.5 sm:rounded-b-2xl">
				<div className="absolute top-0 left-1/2 h-0.5 w-1/6 -translate-x-1/2 rounded-b-md bg-neutral-900 sm:h-1.5" />
			</div>
		</div>
	);
}

export function PhoneFrame({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		// cqw = 1% of the phone's own width, so it keeps its shape at any size
		<div className={cn("@container", className)}>
			<div className="relative rounded-[17cqw] border border-white/15 bg-black p-[4cqw] shadow-2xl shadow-black/70">
				{/* camera pill */}
				<div className="absolute top-[7.5cqw] left-1/2 z-10 h-[6cqw] w-1/4 -translate-x-1/2 rounded-full bg-black" />
				<div className="overflow-hidden rounded-[13cqw]">{children}</div>
			</div>
		</div>
	);
}

type Device = "laptop" | "phone";

export function DeviceDialog({
	device,
	src,
	poster,
	alt,
	title,
	description,
	className,
	mediaClassName,
}: {
	device: Device;
	src: string;
	poster?: string;
	alt: string;
	title: string;
	description: string;
	className?: string;
	/** For videos, pass their aspect ratio so the frame holds its shape while they load. */
	mediaClassName?: string;
}) {
	const Frame = device === "phone" ? PhoneFrame : LaptopFrame;
	const radius = device === "phone" ? "2rem" : "1rem";

	return (
		<MorphingDialog
			transition={{ type: "spring", bounce: 0.05, duration: 0.3 }}
		>
			{/* size and position come from className, so pass w-full for the laptop */}
			<MorphingDialogTrigger
				style={{ borderRadius: radius }}
				className={cn("block cursor-zoom-in text-left", className)}
			>
				<Frame className="w-full">
					<DialogMedia src={src} poster={poster} alt={alt} className={mediaClassName} />
				</Frame>
			</MorphingDialogTrigger>

			<MorphingDialogContainer>
				<MorphingDialogContent
					style={{ borderRadius: radius }}
					className={cn(
						"pointer-events-auto relative flex flex-col items-center",
						device === "phone"
							? "w-[min(18rem,32vh)]"
							: "w-[min(64rem,94vw,calc((100vh-10rem)*1.6))]",
					)}
				>
					<Frame className="w-full">
						<DialogMedia src={src} poster={poster} alt={alt} className={mediaClassName} />
					</Frame>
					<div className="mt-6 px-4 text-center">
						<MorphingDialogTitle className="text-lg font-semibold text-white sm:text-xl">
							{title}
						</MorphingDialogTitle>
						<MorphingDialogSubtitle className="mt-1 text-sm text-white/70">
							{description}
						</MorphingDialogSubtitle>
					</div>
					<MorphingDialogClose className="-top-10 right-0 text-white" />
				</MorphingDialogContent>
			</MorphingDialogContainer>
		</MorphingDialog>
	);
}


export function CtaCard({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	const x = useMotionValue(-1000);
	const y = useMotionValue(-1000);
	const spotlight = useMotionTemplate`radial-gradient(450px circle at ${x}px ${y}px, color-mix(in oklab, var(--color-primary) 22%, transparent), transparent 70%)`;

	return (
		// gradient hairline border
		<div
			className={cn(
				"rounded-3xl bg-gradient-to-b from-white/25 via-white/5 to-transparent p-px",
				className,
			)}
		>
			<div
				onMouseMove={(e) => {
					const r = e.currentTarget.getBoundingClientRect();
					x.set(e.clientX - r.left);
					y.set(e.clientY - r.top);
				}}
				onMouseLeave={() => {
					x.set(-1000);
					y.set(-1000);
				}}
				className="group relative isolate overflow-hidden rounded-[calc(1.5rem-1px)] bg-background px-6 py-16 text-center sm:px-12 sm:py-24"
			>
				{/* grid, faded toward the edges */}
				<div
					aria-hidden
					className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
				/>
				{/* static glow at the top */}
				<div
					aria-hidden
					className="bg-primary/25 absolute -top-32 left-1/2 -z-10 h-64 w-2/3 -translate-x-1/2 rounded-full blur-3xl"
				/>
				{/* cursor spotlight */}
				<motion.div
					aria-hidden
					style={{ background: spotlight }}
					className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
				/>
				{children}
			</div>
		</div>
	);
}
