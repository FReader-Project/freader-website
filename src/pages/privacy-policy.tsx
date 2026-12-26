import { LegalPage, LegalSection } from "../components/legal-page";
import { getStaticPageOgImage } from "../lib/og-image";

export function getConfig() {
	return { data: { ogImage: getStaticPageOgImage("privacy") } };
}

export default function PrivacyPolicy() {
	return (
		<>
			<title>Privacy Policy | FReader</title>
			<meta
				name="description"
				content="How FReader handles information in its apps and on the FReader website."
			/>
			<meta property="og:title" content="Privacy Policy | FReader" />
			<meta
				property="og:description"
				content="A plain-language overview of information handled by FReader."
			/>

			<LegalPage
				title="Privacy Policy"
				effectiveDate="25 December 2026"
				introduction="FReader is designed to keep your reading library on your device. This page explains what the apps store locally, what is sent when you choose online features, and what happens when you visit this website."
			>
				<LegalSection title="The FReader apps">
					<p>
						FReader does not currently require an account and does not provide cloud
						sync. The developer does not receive your library through normal use of
						the app.
					</p>
					<p>
						The app stores library details and app data on your device. This can
						include file names and paths, book and series details, covers, collections,
						bookmarks, reading progress, and preferences. Files you import are copied
						into FReader-managed storage. Watched folders remain in the location you
						selected; FReader indexes them without copying the originals.
					</p>
				</LegalSection>

				<LegalSection title="Online sources and services">
					<p>
						If you search, browse, or download through an online source, your device
						connects to that source. Depending on the feature, the request may include
						a search term, content identifier, or download request. The source and your
						network provider may also receive technical connection information such as
						your IP address. Sources such as MangaDex, Project Gutenberg, AniList, and
						MangaUpdates operate independently and have their own privacy practices.
					</p>
					<p>
						From version 0.2.5, the desktop app contacts GitHub each time it opens to
						see whether a newer version is available, and downloads updates from
						GitHub when you choose to install them. GitHub may receive technical
						connection information such as your IP address.
					</p>
					<p>
						The Android app contacts Expo, the service that delivers updates inside
						the app, when it starts and when you check for updates. That request
						includes technical details such as the app version, your platform, and an
						identifier Expo's update software creates for that installation. Checking
						for updates also contacts GitHub to look for a newer app download.
					</p>
					<p>
						The desktop app loads its interface fonts from Google Fonts when it opens.
						Google may receive technical connection information such as your IP address.
						FReader does not send your library or reading activity with any of these
						requests.
					</p>
					<p>
						The desktop app has optional Discord Rich Presence. It is off by default.
						If you enable it, FReader sends the current book or audio title and reading
						or playback status to the Discord app so Discord can show your activity.
						Discord handles that information under its own terms and privacy policy.
						You can turn the feature off in FReader settings.
					</p>
				</LegalSection>

				<LegalSection title="The FReader website">
					<p>
						This website provides project information and documentation; it does not
						host your reading library. The website currently loads fonts from Google
						Fonts and a profile image from GitHub. Your browser contacts those
						services to retrieve those resources, and they may receive technical
						connection information.
					</p>
					<p>
						The website's hosting provider may process request information, such as
						IP address, browser details, and request time, in its server logs. How long
						those logs are kept depends on the provider and its settings. FReader does
						not currently have an analytics or crash-reporting collection service
						connected. Some app versions show analytics and crash-report controls in
						settings. Those controls are placeholders and do not enable data collection.
					</p>
				</LegalSection>

				<LegalSection title="Messages you send us">
					<p>
						If you email us, we receive the address and message you choose to send.
						We use them to respond and handle the request. Your email provider may
						also store copies according to its own policies. Contact us at{" "}
						<a className="text-foreground underline underline-offset-4" href="mailto:freader@mail.com">
							freader@mail.com
						</a>
						.
					</p>
				</LegalSection>

				<LegalSection title="Your choices and data rights">
					<p>
						You can manage or delete app data using the app and your device's storage
						controls. Removing a library entry does not delete an original file in a
						watched folder. Keep your own backups of files and reading data you want
						to preserve; FReader does not keep a cloud copy.
					</p>
					<p>
						Depending on where you live, privacy law may give you rights to request
						access to, correction of, or deletion of personal information, or to object
						to or limit certain processing. Email us to make a request. You may also
						contact your local data protection authority.
					</p>
				</LegalSection>

				<LegalSection title="Children and policy changes">
					<p>
						FReader is not designed to collect personal information from children.
						We will update this page if our data practices change. The effective date
						at the top shows when this version took effect.
					</p>
				</LegalSection>
			</LegalPage>
		</>
	);
}
