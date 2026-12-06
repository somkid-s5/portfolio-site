import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/lib/siteConfig';
import { education, profile } from '@/lib/profileData';
import Navbar from '@/components/Navbar';
import MobileNav from '@/components/MobileNav';
import SpotlightBackground from '@/components/SpotlightBackground';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.shortName}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author.name, url: siteConfig.url }],
  icons: {
    icon: '/Slogo.png',
  },
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.shortName}`,
    description: siteConfig.description,
    images: [
      {
        url: '/og-card.png',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — System Administrator | Infrastructure & Cloud`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — ${siteConfig.shortName}`,
    description: siteConfig.description,
    images: ['/og-card.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#06080A',
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  alternateName: profile.handle,
  jobTitle: `${profile.role} (${profile.subtitle})`,
  description: profile.summary,
  url: profile.website,
  email: `mailto:${profile.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bangkok',
    addressCountry: 'TH',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: education.institution,
  },
  sameAs: [profile.github, profile.credly, profile.docs, profile.linkedin].filter(Boolean),
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${ibmPlexMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#06080A] text-[#F3F5F7] antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SpotlightBackground />
        <Navbar />
        <MobileNav />
        {children}
      </body>
    </html>
  );
}
