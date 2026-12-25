import type { ReactNode } from "react";

export function LegalPage({
	title,
	introduction,
	effectiveDate = "12 November 2026",
	children,
}: {
	title: string;
	introduction: string;
	effectiveDate?: string;
	children: ReactNode;
}) {
	return (
		<main className="px-4">
			<div className="mx-auto max-w-3xl pt-16 pb-24 sm:pt-24">
				<header className="border-border border-b pb-8 sm:pb-10">
					<p className="font-medium text-primary text-sm">FReader · Legal</p>
					<h1 className="mt-4 text-balance font-semibold text-4xl tracking-tight sm:text-5xl">
						{title}
					</h1>
					<p className="mt-4 max-w-2xl text-pretty text-muted-foreground leading-7">
						{introduction}
					</p>
					<p className="mt-5 text-muted-foreground text-xs">
						Effective {effectiveDate}
					</p>
				</header>
				<article className="space-y-9 pt-8 sm:pt-10">{children}</article>
			</div>
		</main>
	);
}

export function LegalSection({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	return (
		<section className="space-y-3">
			<h2 className="font-semibold text-xl tracking-tight">{title}</h2>
			<div className="space-y-3 text-muted-foreground text-sm leading-7">
				{children}
			</div>
		</section>
	);
}
