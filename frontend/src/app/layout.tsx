import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono, Newsreader } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getLocalAssetStatus } from "@/lib/assets";
import { PROFILE } from "@/lib/profile-data";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.name} | ${PROFILE.role} & CSE Undergraduate`,
    template: `%s | ${PROFILE.name}`,
  },
  description: `${PROFILE.professionalSummary}. Portfolio of ${PROFILE.name} (${PROFILE.university}, ${PROFILE.location}).`,
  authors: [{ name: PROFILE.name, url: PROFILE.linkedinUrl }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${PROFILE.name} — Engineering Journal`,
    title: `${PROFILE.name} | ${PROFILE.role} & CSE Undergraduate`,
    description: `${PROFILE.professionalSummary}. Multi-page full-stack portfolio featuring EventHive API, Student Management System, Frametech, Hero IO, and Engineering Notes.`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const assets = getLocalAssetStatus();

  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-paper text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-ink focus:bg-moss focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-paper"
        >
          Skip to main content
        </a>
        <Navbar hasVideoResume={assets.hasVideoResume} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer hasVideoResume={assets.hasVideoResume} />
      </body>
    </html>
  );
}
