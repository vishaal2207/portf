import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { getSiteUrl } from "@/lib/site-url";
import { Navbar } from "@/components/shared/navbar";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { MouseGlow } from "@/components/shared/mouse-glow";
import { BackToTop } from "@/components/shared/back-to-top";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Vishaal S | Software Engineer",
    template: "%s | Vishaal S",
  },
  description: site.description,
  keywords: [
    "Vishaal S",
    "Software Engineer",
    "Java Backend Developer",
    "Full Stack Developer",
    "AI Engineer",
    "Mechanical Engineering",
    "Next.js Portfolio",
  ],
  authors: [{ name: "Vishaal S" }],
  creator: "Vishaal S",
  openGraph: {
    type: "website",
    url: "/",
    title: site.title,
    description: site.description,
    siteName: "Vishaal S Portfolio",
    images: ["/og-image.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og-image.svg"],
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const siteUrl = getSiteUrl();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: siteUrl,
    email: site.email,
    sameAs: [site.github, site.linkedin, site.leetcode],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${mono.variable} font-sans bg-background text-foreground`}>
        <Script id="theme-bootstrap" strategy="beforeInteractive">
          {`(() => { try { const stored = localStorage.getItem('vishaal-portfolio-theme'); const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; const theme = stored || system; document.documentElement.dataset.theme = theme; } catch (error) {} })();`}
        </Script>
        <Script id="person-schema" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify(structuredData)}
        </Script>
        <ScrollProgress />
        <MouseGlow />
        <Navbar />
        <main className="relative overflow-hidden">{children}</main>
        <BackToTop />
      </body>
    </html>
  );
}
