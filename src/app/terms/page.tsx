import type { Metadata } from "next";
import { ContactEmail, LegalPage } from "@/components/LegalPage";

const description =
  "Terms for using rogeliojrivera.com, the portfolio and contact site of Rogelio J. Rivera, Central Coast web designer.";

export const metadata: Metadata = {
  title: "Terms & Conditions · Rogelio J. Rivera",
  description,
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    url: "/terms",
    title: "Terms & Conditions · Rogelio J. Rivera",
    description,
    images: [{ url: "https://rogeliojrivera.com/og.jpg", width: 1200, height: 630, alt: "Rogelio J. Rivera" }],
  },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="December 27, 2026">
      <p>
        These Terms &amp; Conditions apply to your use of rogeliojrivera.com, the portfolio and contact site of Rogelio
        J. Rivera, a web designer based on the Central Coast of California. By using this site, you agree to these terms.
      </p>

      <h2>About this site</h2>
      <p>
        This site showcases websites, booking systems, and custom web apps, and lets you send a project inquiry. Sending
        an inquiry does not create a contract or obligation for either of us.
      </p>

      <h2>Project work</h2>
      <p>
        Any paid work, including scope, pricing, timeline, revisions, and ownership of the finished work, is agreed
        separately in writing before a project begins. Those written terms govern the project.
      </p>

      <h2>Portfolio examples and demos</h2>
      <p>
        Projects shown here are examples of past or demo work. Some link to live sites or demos run by other businesses
        or hosted elsewhere, and those sites have their own terms and privacy practices. Demos and concept work may
        include sample content.
      </p>

      <h2>Acceptable use</h2>
      <p>Please do not:</p>
      <ul>
        <li>Use the contact form to send spam, abusive, or unlawful messages</li>
        <li>Try to disrupt, overload, or gain unauthorized access to the site</li>
        <li>Copy the site&apos;s design, text, or images for commercial use without permission</li>
      </ul>

      <h2>Intellectual property</h2>
      <p>
        The design, text, and graphics on this site belong to Rogelio J. Rivera unless noted otherwise. Names and brands
        of clients and businesses shown in the portfolio belong to their respective owners.
      </p>

      <h2>Disclaimer</h2>
      <p>
        The site is provided as is. I work to keep it accurate and available, but I do not guarantee that it will always
        be error-free or uninterrupted.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, Rogelio J. Rivera is not liable for indirect or consequential losses arising from
        your use of this site.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of California, USA.</p>

      <h2>Changes to these terms</h2>
      <p>If these terms change, the updated version will be posted on this page with a new date.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <ContactEmail />.
      </p>
    </LegalPage>
  );
}
