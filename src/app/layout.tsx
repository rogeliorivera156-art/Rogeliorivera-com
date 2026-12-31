import type { Metadata } from "next";
import { Instrument_Serif, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
});

const description =
  "Websites, booking systems, and custom web apps for Central Coast businesses and modern brands. Bilingual EN/ES builds, domain setup, and launches handled.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rogeliojrivera.com"),
  title: "Rogelio J. Rivera · Central Coast Web Design",
  description,
  alternates: { canonical: "/" },
  icons: {
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: "Rogelio J. Rivera",
    url: "/",
    title: "Rogelio J. Rivera · Central Coast Web Design",
    description,
    images: [
      {
        url: "https://rogeliojrivera.com/og.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Rogelio J. Rivera · Central Coast Web Design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rogelio J. Rivera · Central Coast Web Design",
    description,
    images: ["https://rogeliojrivera.com/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${instrument.variable}`}>{children}</body>
    </html>
  );
}
