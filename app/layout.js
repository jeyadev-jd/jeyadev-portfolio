import { Inter, Lora } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { ViewTransition } from "react";
import { ReactLenis } from "lenis/react";
import MobileDock from "@/components/site/MobileDock";
import { SITE_URL } from '@/lib/siteConfig';
import profile from "@/data/profile.json";
import { projects } from '@/lib/projects';

const inter = Inter({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const lora = Lora({ variable: "--font-serif", subsets: ["latin"], weight: ["500", "600", "700"], display: "swap" });

const fullName = profile.name.full;
const titleLine = `${fullName} | ${profile.roles.short} & Full-Stack Developer in Chennai`;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: titleLine,
    template: `%s | ${fullName}`,
  },
  description: profile.description,
  keywords: [
    fullName,
    profile.roles.short,
    'Software Engineer',
    ...profile.skills,
    'Portfolio',
    'India',
  ],
  authors: [{ name: fullName, url: SITE_URL }],
  creator: fullName,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: fullName,
    title: titleLine,
    description: profile.description,
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: `${fullName}, ${profile.roles.short} from ${profile.location.based}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: titleLine,
    description: profile.description,
    images: ['/opengraph-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: '/brand/jd-favicon.svg?v=4', type: 'image/svg+xml' },
      { url: '/favicons/favicon-16x16.png?v=4', sizes: '16x16', type: 'image/png' },
      { url: '/favicons/favicon-32x32.png?v=4', sizes: '32x32', type: 'image/png' },
      { url: '/favicons/favicon-48x48.png?v=4', sizes: '48x48', type: 'image/png' },
      { url: '/favicons/favicon.ico?v=4', sizes: 'any' },
    ],
    apple: [
      { url: '/favicons/apple-touch-icon.png?v=4' },
      { url: '/favicons/apple-touch-icon-180x180.png?v=4', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'icon', url: '/favicons/android-chrome-192x192.png?v=4', sizes: '192x192', type: 'image/png' },
      { rel: 'icon', url: '/favicons/android-chrome-512x512.png?v=4', sizes: '512x512', type: 'image/png' },
    ],
  },
  manifest: '/favicons/manifest.webmanifest',
};

const personSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: fullName,
      description: profile.description,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: titleLine,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': `${SITE_URL}/#person` },
      primaryImageOfPage: { '@id': `${SITE_URL}/#photo` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: fullName,
      alternateName: ['R Jeyadev', 'Jayadev R', 'R Jayadev'],
      url: SITE_URL,
      image: {
        '@type': 'ImageObject',
        '@id': `${SITE_URL}/#photo`,
        url: `${SITE_URL}/brand/jeyadev.webp`,
        contentUrl: `${SITE_URL}/brand/jeyadev.webp`,
        width: 1190,
        height: 1322,
        caption: `${fullName}, ${profile.roles.short}`,
      },
      email: profile.email,
      jobTitle: profile.roles.short,
      description: profile.description,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chennai',
        addressCountry: 'IN',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: profile.education.institution,
      },
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        name: profile.education.degree,
      },
      homeLocation: { '@type': 'City', name: 'Chennai' },
      knowsAbout: [...profile.skills, 'Machine Learning', 'Air Quality Forecasting', 'Computer Vision', 'Retrieval-Augmented Generation', 'Full-Stack Development'],
      sameAs: [
        'https://github.com/jeyadev-jd',
        'https://www.instagram.com/jeyadev_r',
        'https://www.linkedin.com/in/r-jeyadev',
        'https://www.youtube.com/@jeyadev_r',
      ],
      award: ['2nd place, Research Day 2025 (air quality forecasting and reporting system)', 'Rank 193, PromptWars Virtual Challenge'],
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#projects`,
      name: `Projects by ${fullName}`,
      numberOfItems: projects.length,
      itemListElement: projects.map((proj, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'CreativeWork',
          name: proj.title,
          alternativeHeadline: proj.subtitle,
          description: proj.desc,
          url: `${SITE_URL}/projects/${proj.slug}`,
          sameAs: proj.link,
          image: `${SITE_URL}${proj.image}`,
          keywords: proj.tech.join(', '),
          author: { '@id': `${SITE_URL}/#person` },
        },
      })),
    },
  ],
};

export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#ffffff', colorScheme: 'light' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`} suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      </head>
      {/* Browser extensions (Grammarly, dark-mode, password managers) add attributes to
          html/body before React loads; this only silences that one level. */}
      <body suppressHydrationWarning>
        <ReactLenis root options={{ lerp: 0.09, anchors: { offset: -80 } }} />
        <a href="#main" className="skip">Skip to content</a>
        <div className="progress" aria-hidden="true" />
        <ViewTransition>{children}</ViewTransition>
        <MobileDock />
      </body>
    </html>
  );
}
