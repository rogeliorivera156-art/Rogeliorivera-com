import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found · Rogelio J. Rivera",
  description: "This page doesn't exist. Head back to the Rogelio J. Rivera portfolio.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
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

      <main id="main" className="notfound">
        <div className="notfound-inner">
          <p className="eyebrow">Error 404</p>
          <h1>This page isn&apos;t here.</h1>
          <p className="notfound-es" lang="es">
            Esta página no existe.
          </p>
          <p className="notfound-lede">
            The link may be old or mistyped. Head back home to see recent work, services, and how to start a project.
          </p>
          <div className="hero-ctas">
            <Link className="btn btn-gold" href="/">
              Back to Home
            </Link>
            <Link className="btn btn-ghost" href="/#contact">
              Start a Project
              </Link>
          </div>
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
