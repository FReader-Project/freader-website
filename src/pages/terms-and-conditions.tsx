import { LegalPage, LegalSection } from "../components/legal-page";
import { getStaticPageOgImage } from "../lib/og-image";

export function getConfig() {
	return { data: { ogImage: getStaticPageOgImage("terms") } };
}

export default function TermsAndConditions() {
	return (
		<>
			<title>Terms and Conditions | FReader</title>
			<meta
				name="description"
				content="Terms for using FReader apps and the FReader website."
			/>
			<meta property="og:title" content="Terms and Conditions | FReader" />
			<meta
				property="og:description"
				content="The terms for using FReader and its website."
			/>

			<LegalPage
				title="Terms and Conditions"
				introduction="These terms cover your use of FReader apps and the FReader website. By using them, you agree to these terms. If you do not agree, do not use the apps or website."
			>
				<LegalSection title="About FReader">
					<p>
						FReader is a reading app project in active development, alongside a
						website for project information and documentation. Features and platform
						availability may change, and some parts may be incomplete or unavailable.
						FReader does not currently provide user accounts or cloud sync.
					</p>
				</LegalSection>

				<LegalSection title="Your files and responsibility">
					<p>
						You keep your rights to books and other files you add to FReader. You are
						responsible for ensuring that you have the right to access, store, and read
						them, and for complying with copyright law and any terms that apply to your
						files.
					</p>
					<p>
						FReader stores library data on your device. Imported files are copied to
						FReader-managed storage; watched folders are read in place. You are
						responsible for keeping backups of files and data you want to preserve.
					</p>
				</LegalSection>

				<LegalSection title="Online sources and third-party services">
					<p>
						FReader may connect to third-party catalogs, reading sources, or services
						when you choose to use them. Those services control their own content,
						availability, and terms. FReader does not grant rights to third-party
						content or guarantee that a source will remain available. Your use of a
						third-party service is also subject to that service's terms and policies.
					</p>
					<p>
						Do not use FReader to infringe copyright, bypass access controls, or
						violate applicable law or a source's rules. You are responsible for the
						content you access and how you use it.
					</p>
				</LegalSection>

				<LegalSection title="Acceptable use">
					<p>
						Do not use FReader to disrupt or damage the apps, website, or services they
						connect to. Do not attempt to gain unauthorized access to systems or use
						FReader in a way that violates applicable law. You may stop using FReader
						at any time.
					</p>
				</LegalSection>

				<LegalSection title="Software, changes, and availability">
					<p>
						FReader is provided as it is available, without a promise that every
						feature will work on every device or that service will be uninterrupted.
						We may change, suspend, or discontinue features as development continues.
					</p>
					<p>
						To the extent permitted by law, FReader and its contributors disclaim
						implied warranties and are not liable for indirect or consequential loss
						arising from use of the apps or website, including loss of files or reading
						progress. Nothing in these terms excludes liability that cannot legally be
						excluded.
					</p>
				</LegalSection>

				<LegalSection title="Privacy and updates to these terms">
					<p>
						The <a className="text-foreground underline underline-offset-4" href="/privacy-policy">Privacy Policy</a>{" "}
						explains how information is handled. We may update these terms as FReader
						changes. The effective date at the top shows when this version took
						effect. Continued use after an update means you accept the updated terms,
						to the extent permitted by law.
					</p>
					<p>
						Questions about these terms? Email{" "}
						<a className="text-foreground underline underline-offset-4" href="mailto:freader@mail.com">
							freader@mail.com
						</a>
						.
					</p>
				</LegalSection>
			</LegalPage>
		</>
	);
}
