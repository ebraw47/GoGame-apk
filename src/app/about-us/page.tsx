import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import {
  BRAND_NAME,
  LOGO_PATH,
  SITE_DOMAIN,
  SITE_URL,
} from '@/lib/constants';

const PAGE_URL = `${SITE_URL}/about-us`;
const TITLE = `About ${BRAND_NAME}: Pakistan Gaming APK Guide`;
const DESCRIPTION = `Learn about ${BRAND_NAME} on ${SITE_DOMAIN}: independent guides for download, JazzCash & EasyPaisa deposits, withdrawals and safe play for adults 18+ in Pakistan.`;

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | ${BRAND_NAME}` },
  description: DESCRIPTION,
  keywords: [
    'about GoGame',
    'GoGame Pakistan',
    'GoGame APK guide',
    'GoGame support',
    'gogame-apk.net',
  ],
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
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/feature/og-image.webp`,
        width: 1200,
        height: 630,
        alt: `About ${BRAND_NAME}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/feature/og-image.webp`],
  },
};

const values = [
  {
    title: 'Clear, practical guides',
    text: 'Step-by-step help for download, registration, deposits with TID and QR, and withdrawals, written for Pakistani players.',
  },
  {
    title: 'Safety first',
    text: 'We warn about fake APKs, release-fee scams and fake support, and we remind readers never to share a PIN or OTP.',
  },
  {
    title: 'Responsible play',
    text: `${BRAND_NAME} is for adults aged 18+. Gaming is entertainment, never a guaranteed income, and losses are possible.`,
  },
];

export default function AboutPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: TITLE,
    description: DESCRIPTION,
    mainEntity: {
      '@type': 'Organization',
      name: BRAND_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}${LOGO_PATH}`,
      description: `${BRAND_NAME} guide site for Pakistan: download, JazzCash and EasyPaisa deposits and withdrawals, and responsible play for adults 18+.`,
      areaServed: { '@type': 'Country', name: 'Pakistan' },
    },
  };

  return (
    <div className="min-h-screen bg-primary py-12 px-4">
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'About Us', url: PAGE_URL },
        ]}
      />
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              About <span className="text-accent">{BRAND_NAME}</span>
            </h1>
          </div>

          <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14">
              <div className="w-full md:w-1/3 flex-shrink-0 flex justify-center md:justify-start">
                <Link href="/" className="block">
                  <div className="relative w-[240px] h-[240px] md:w-[280px] md:h-[280px] mx-auto md:mx-0 rounded-lg overflow-hidden bg-primary">
                    <Image
                      src={LOGO_PATH}
                      alt={`${BRAND_NAME} logo`}
                      width={280}
                      height={280}
                      sizes="(max-width: 768px) 240px, 280px"
                      className="object-contain p-4 w-full h-full"
                      priority
                    />
                  </div>
                </Link>
              </div>
              <div className="w-full md:w-2/3 md:pl-4">
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  Welcome to{' '}
                  <Link href="/" className="text-accent hover:underline font-semibold">
                    GoGame
                  </Link>
                  , the world of unlimited fun — covered here on{' '}
                  <Link href="/" className="text-accent hover:underline font-semibold">
                    {SITE_DOMAIN}
                  </Link>
                  . Dive into online casino games, live tables, and sports betting, then manage PKR
                  balances with JazzCash and EasyPaisa.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  We publish clear guides so Pakistani players can download {BRAND_NAME} safely,
                  register, deposit, withdraw, and understand bonuses without falling for fake APKs
                  or release-fee scams.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Ready to start? Begin with our{' '}
                  <Link href="/download-gogame" className="text-accent hover:underline font-semibold">
                    install guide
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          <div className="bg-accent rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary text-center">Our Aim</h2>
            <p className="text-lg md:text-xl text-primary leading-relaxed text-center mb-4">
              To give players accurate, up-to-date and honest information about {BRAND_NAME}, so you can
              make informed choices, avoid scams and play responsibly.
            </p>
            <p className="text-base md:text-lg text-primary/90 leading-relaxed text-center">
              We will continue to work hard, overcoming challenges, to help GoGame become a trusted
              global casino brand — with responsible fun and safety at the centre. Questions? Visit our{' '}
              <Link href="/contact-us" className="underline font-semibold">
                contact page
              </Link>
              .
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {values.map((v) => (
              <div key={v.title} className="bg-secondary rounded-xl p-6 border border-gray-800">
                <h3 className="text-xl font-bold text-accent mb-3">{v.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>

          <div className="bg-secondary rounded-2xl shadow-xl p-8 mb-12 border-l-4 border-accent">
            <h2 className="text-2xl font-bold mb-3 text-white">What we are and are not</h2>
            <p className="text-gray-300 leading-relaxed mb-3">
              This website provides general information and guides. Online gaming rules in Pakistan can be
              complex, so you are responsible for checking the laws that apply to you.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Read our <Link href="/disclaimer" className="text-accent hover:underline">disclaimer</Link> and{' '}
              <Link href="/privacy" className="text-accent hover:underline">privacy policy</Link>. If gaming
              stops being fun, take a break and talk to someone you trust.
            </p>
          </div>

          <div className="bg-secondary rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4 text-white">Have Questions?</h2>
            <p className="text-gray-300 mb-6 text-lg">
              Our team is happy to help with questions about {BRAND_NAME}.
            </p>
            <Link
              href="/contact-us"
              className="inline-block bg-accent hover:bg-accent/90 text-primary font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
    </div>
  );
}
