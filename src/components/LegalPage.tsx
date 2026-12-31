import Link from "next/link";
import type { ReactNode } from "react";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <header className="nav-wrap">
        <nav className="nav" aria-label="Rogelio J. Rivera">
          <Link className="brand" href="/">
            <span className="brand-mark">RJ</span>
            <span>
              <strong>Rogelio J. Rivera</strong>
              <small>rogeliojrivera.com</small>
            </span>
          </Link>
          <div className="nav-tools">
            <Link className="btn btn-gold legal-back" href="/">
              ← Back to Home
            </Link>
          </div>
        </nav>
      </header>

      <main id="main" className="legal">
        <div className="legal-hero">
          <div className="legal-hero-inner">
            <h1>{title}</h1>
            <p className="legal-updated">Last updated: {updated}</p>
          </div>
        </div>
        <article className="legal-body">{children}</article>
        <div className="legal-back-row">
          <Link className="btn btn-ink" href="/">
            ← Back to Home
          </Link>
        </div>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p>Rogelio J. Rivera · Central Coast, CA · rogeliojrivera.com</p>
          <nav className="footer-links" aria-label="Legal">
            <Link href="/">Home</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
          </nav>
        </div>
      </footer>
    </>
  );
}

export function ContactEmail() {
  return (
    <span
      dangerouslySetInnerHTML={{
        __html:
          '<!--email_off--><a href="mailto:rogeliorivera156@gmail.com">rogeliorivera156@gmail.com</a><!--/email_off-->',
      }}
    />
  );
}
