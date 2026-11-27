import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "../components/navigation";

export default function Layout({ children }: { children: ReactNode }) {
	return (
		<>
			<SiteHeader />
			{children}
			<SiteFooter />
		</>
	);
}