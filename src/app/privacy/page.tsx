import type { Metadata } from "next";
import { ContactEmail, LegalPage } from "@/components/LegalPage";

const description =
  "How rogeliojrivera.com handles the information you share through the contact form, and how cookieless Cloudflare Web Analytics is used.";

export const metadata: Metadata = {
  title: "Privacy Policy · Rogelio J. Rivera",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    url: "/privacy",
    title: "Privacy Policy · Rogelio J. Rivera",
    description,
    images: [{ url: "https://rogeliojrivera.com/og.jpg", width: 1200, height: 630, alt: "Rogelio J. Rivera" }],
  },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 27, 2026">
      <p>
        This Privacy Policy explains what information rogeliojrivera.com collects, why it is collected, and how it is
        handled. The site is operated by Rogelio J. Rivera, a web designer based on the Central Coast of California.
      </p>

      <h2>Information you share through the contact form</h2>
      <p>When you send a project inquiry, the form collects:</p>
      <ul>
        <li>Your name</li>
        <li>Your business or brand name</li>
        <li>The type of project you need</li>
        <li>Your phone number or email address</li>
        <li>Your short note, if you add one</li>
      </ul>
      <p>
        This information is emailed to me and used only to read and respond to your inquiry and to discuss your project.
        It is not sold, rented, or shared for advertising.
      </p>

      <h2>Service providers</h2>
      <p>
        The site is hosted on Cloudflare. Form submissions are processed by Cloudflare, stored securely in Cloudflare&apos;s
        storage so no inquiry is lost, and delivered to my email inbox through Cloudflare Email Service. Cloudflare may process
        technical data such as IP addresses to operate, secure, and protect the site from spam and abuse.
      </p>

      <h2>Analytics</h2>
      <p>
        This site uses Cloudflare Web Analytics to understand overall traffic, such as page visits and performance. It is
        cookieless, does not track you across other websites, and does not build advertising profiles. This site does not
        use advertising trackers or advertising cookies, so no cookie consent banner is needed.
      </p>

      <h2>Information stored in your browser</h2>
      <p>
        Your browser may store your language choice (English or Español) in local storage so the site remembers it on
        your next visit. This stays on your device and is not sent to me. You can clear it at any time in your browser
        settings.
      </p>

      <h2>How long information is kept</h2>
      <p>
        Inquiry emails are kept only as long as needed to respond to you and manage any project we work on together, or
        until you ask me to delete them.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask to see, correct, or delete the information you sent me. Email <ContactEmail /> and I will take care
        of it.
      </p>

      <h2>Children</h2>
      <p>This site is intended for businesses and adults and is not directed to children under 13.</p>

      <h2>Changes to this policy</h2>
      <p>If this policy changes, the updated version will be posted on this page with a new date.</p>

      <h2>Contact</h2>
      <p>
        Questions about privacy? Email <ContactEmail />.
      </p>
    </LegalPage>
  );
}
