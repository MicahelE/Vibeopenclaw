import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Vibe OpenClaw collects and uses data, including Google Analytics, Google AdSense cookies, and contact form submissions.",
  alternates: {
    canonical: "https://vibeopenclaw.com/privacy",
  },
};

const h2 = "text-2xl font-semibold text-gray-900 dark:text-white pt-4";
const a = "text-red-600 underline dark:text-red-400";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Privacy Policy</h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: December 14, 2026</p>

      <div className="mt-8 space-y-6 text-gray-700 dark:text-gray-300 leading-relaxed">
        <p>
          This policy explains what information vibeopenclaw.com (&ldquo;Vibe
          OpenClaw&rdquo;, &ldquo;we&rdquo;) collects when you visit the site, how
          we use it, and the choices you have.
        </p>

        <h2 className={h2}>Information you give us</h2>
        <p>
          When you use our <Link href="/contact" className={a}>contact form</Link>,
          we store the name, email address, message and service type you submit.
          We use this only to reply to you and to provide any service you ask
          about. We do not sell it or share it with anyone else.
        </p>

        <h2 className={h2}>Information collected automatically</h2>
        <p>
          Like most websites, our web server records basic request data such as
          your IP address, browser type, the page requested and the time of the
          request. We use these logs to keep the site running and secure, and to
          block abusive traffic.
        </p>

        <h2 className={h2}>Analytics</h2>
        <p>
          We use Google Analytics to understand how visitors use the site, for
          example which pages are read most. Google Analytics uses cookies and
          collects information such as pages visited, approximate location and
          device type. You can opt out with the{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" className={a} target="_blank" rel="noopener noreferrer">
            Google Analytics opt-out browser add-on
          </a>.
        </p>

        <h2 className={h2}>Advertising</h2>
        <p>
          We use Google AdSense to show ads. Third-party vendors, including
          Google, use cookies to serve ads based on your prior visits to this
          website or other websites. Google&rsquo;s use of advertising cookies
          enables it and its partners to serve ads to you based on your visits
          to this site and/or other sites on the Internet.
        </p>
        <p>
          You may opt out of personalized advertising by visiting{" "}
          <a href="https://adssettings.google.com" className={a} target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>
          , or opt out of some third-party vendors&rsquo; use of cookies for
          personalized advertising at{" "}
          <a href="https://www.aboutads.info/choices" className={a} target="_blank" rel="noopener noreferrer">
            www.aboutads.info
          </a>
          . To learn more, see{" "}
          <a href="https://policies.google.com/technologies/partner-sites" className={a} target="_blank" rel="noopener noreferrer">
            how Google uses information from sites that use its services
          </a>.
        </p>

        <h2 className={h2}>Cookies</h2>
        <p>
          The cookies on this site are set by Google Analytics and Google
          AdSense, as described above. You can block or delete cookies in your
          browser settings; the site will still work without them.
        </p>

        <h2 className={h2}>Your rights</h2>
        <p>
          You can ask us what information we hold about you, or ask us to
          correct or delete it, through our{" "}
          <Link href="/contact" className={a}>contact page</Link>. Depending on
          where you live (for example the EU, UK or California), you may have
          additional rights under local law.
        </p>

        <h2 className={h2}>Children</h2>
        <p>
          This site is not directed at children under 13, and we do not
          knowingly collect information from them.
        </p>

        <h2 className={h2}>Changes</h2>
        <p>
          If we change this policy, we will update the date at the top of this
          page.
        </p>
      </div>
    </div>
  );
}
