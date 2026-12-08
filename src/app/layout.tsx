import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import CursorGlow from "@/components/CursorGlow";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* Display face for headlines only: a tight, heavy editorial grotesk that
   gives the page its own voice instead of default-sans-everywhere. */
const display = Schibsted_Grotesk({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const siteTitle = "Ryan Le | Applied Machine Learning";
const siteDescription =
  "Ryan Le builds machine learning systems that make decisions: a FinBERT scoring engine made 21x faster at Realty Income, and a multimodal fridge-photo-to-recipe pipeline. SDSU, graduating May 2027.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  title: siteTitle,
  description: siteDescription,
  // favicon + apple-touch icon come from src/app/icon.png and src/app/apple-icon.png
  // OG + Twitter image come from src/app/opengraph-image.tsx
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Applied Machine Learning",
  alumniOf: { "@type": "CollegeOrUniversity", name: site.school },
  sameAs: [site.linkedin, site.github],
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${display.variable} antialiased`}
      >
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-foreground px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          // Person schema so search results can show who this page is about.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
        <CursorGlow />
      </body>
    </html>
  );
}
