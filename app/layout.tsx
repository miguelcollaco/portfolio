import type { Metadata } from "next";
import { Geist_Mono, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { NAME, SITE_URL, EMAIL, GITHUB, LINKEDIN, TAGLINE, DESCRIPTION } from "@/lib/site";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${NAME} | Software Engineer`,
  description: DESCRIPTION,
  applicationName: NAME,
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  publisher: NAME,
  keywords: [
    "Miguel Collaço",
    "Software Engineer",
    "Computer Science and Engineering",
    "NOVA School of Science and Technology",
    "In-Nova",
    "Portugal",
    "Lisbon",
    "Cybersecurity",
    "Web Development",
    "Distributed Systems",
    "Next.js",
    "React",
    "TypeScript",
    "Rust",
    "Kotlin",
    "Spring Boot",
    "LLM agents",
    "TLA+",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${NAME} | Software Engineer`,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${NAME} | Software Engineer`,
    description: DESCRIPTION,
  },
};

const personJsonLd = {
  "@type": "Person",
  name: NAME,
  url: SITE_URL,
  image: `${SITE_URL}/photo.webp`,
  jobTitle: "Software Engineer",
  description: TAGLINE,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lisbon",
    addressCountry: "PT",
  },
  email: `mailto:${EMAIL}`,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "NOVA School of Science and Technology",
    url: "https://www.fct.unl.pt",
  },
  worksFor: {
    "@type": "Organization",
    name: "In-Nova",
  },
  knowsAbout: [
    "Software Engineering",
    "Web Development",
    "Systems and Software Security",
    "Cybersecurity",
    "Distributed Systems",
    "Formal Methods",
    "TLA+",
    "LLM agents",
    "TypeScript",
    "Rust",
    "Kotlin",
    "Spring Boot",
    "React",
    "Next.js",
  ],
  sameAs: [GITHUB, LINKEDIN],
};

const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: SITE_URL,
  mainEntity: personJsonLd,
};

/**
 * Runs before first paint so light-mode visitors never see a flash of the
 * dark theme, and marks the document as JS-capable so CSS can safely hide
 * elements it intends to reveal on scroll.
 */
const bootstrapScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('theme');if(t==='light'||(!t&&matchMedia('(prefers-color-scheme: light)').matches)){d.classList.remove('dark')}}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark light" />
        <script dangerouslySetInnerHTML={{ __html: bootstrapScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
        />
      </head>
      <body
        className={`${schibsted.variable} ${geistMono.variable} antialiased transition-colors duration-300`}
      >
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
