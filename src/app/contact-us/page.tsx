import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { BRAND_NAME, FACEBOOK_URL, LINKEDIN_URL, SITE_URL, SUPPORT_EMAIL } from '@/lib/constants';

const PAGE_URL = `${SITE_URL}/contact-us`;
const TITLE = `Contact ${BRAND_NAME} Support | Help & Questions`;
const DESCRIPTION = `Contact ${BRAND_NAME} at ${SUPPORT_EMAIL} for help with deposits, TID issues, withdrawals, login or privacy questions. Adults 18+ only.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'contact GoGame',
    'GoGame support',
    'GoGame help',
    'GoGame deposit support',
    'GoGame withdrawal support',
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    type: 'website',
    images: [{ url: `${SITE_URL}/feature/screenshots/message-center.webp`, alt: `${BRAND_NAME} support` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/feature/screenshots/message-center.webp`],
  },
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
};

const helpLinks = [
  {
    title: 'Deposit Help',
    text: 'QR scan, TID and delayed credit tips.',
    href: '/deposit-money-in-gogame',
    cta: 'Deposit Guide',
  },
  {
    title: 'Withdraw Help',
    text: 'Requirements, delays and scam warnings.',
    href: '/withdraw-money-from-gogame',
    cta: 'Withdraw Guide',
  },
  {
    title: 'Privacy Policy',
    text: 'How we handle your information.',
    href: '/privacy',
    cta: 'Read Policy',
  },
];

const includeList = [
  'Your registered +92 mobile number (never your password, PIN or OTP)',
  'A short description of the problem',
  'For payments: amount, date and time, method and the Transaction ID (TID)',
  'A screenshot of the receipt or error message',
];

export default function Contact() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: PAGE_URL,
    name: TITLE,
    mainEntity: {
      '@type': 'Organization',
      name: BRAND_NAME,
      url: SITE_URL,
      sameAs: [FACEBOOK_URL, LINKEDIN_URL],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Customer Support',
        email: SUPPORT_EMAIL,
        url: PAGE_URL,
        areaServed: 'PK',
        availableLanguage: ['English', 'Urdu'],
      },
    },
  };

  return (
    <div className="min-h-screen bg-primary py-12 px-4">
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Contact Us', url: PAGE_URL },
        ]}
      />
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Contact Us</h1>
            <p className="text-lg text-gray-400">We&apos;re here to help.</p>
          </div>

          <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12 mb-8">
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Have a question about{' '}
              <Link href="/" className="text-accent hover:underline font-semibold">
                {BRAND_NAME}
              </Link>
              , our guides, the{' '}
              <Link href="/privacy" className="text-accent hover:underline font-semibold">
                privacy policy
              </Link>{' '}
              or{' '}
              <Link href="/about-us" className="text-accent hover:underline font-semibold">
                this site
              </Link>
              ? Email us about this website and our guides. Use the guides below for step-by-step help.
            </p>

            <div className="grid md:grid-cols-3 gap-6 items-center">
              <div className="relative w-40 h-72 mx-auto rounded-xl overflow-hidden border border-gray-700">
                <Image
                  src="/feature/screenshots/homepage-mobile.webp"
                  alt={`${BRAND_NAME} support screen`}
                  fill
                  sizes="160px"
                  className="object-cover object-top"
                />
              </div>
              <div className="md:col-span-2 bg-primary rounded-xl p-8 border-2 border-accent/50">
                <div className="flex items-center justify-center mb-4">
                  <svg
                    className="w-14 h-14 text-accent"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-white">Email Us</h2>
                <p className="text-center mb-5 text-gray-400">
                  Send your question or issue to our support team.
                </p>
                <div className="text-center">
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="inline-flex items-center justify-center bg-accent hover:bg-accent/90 text-primary font-bold py-3 px-6 rounded-full text-base md:text-lg transition-all duration-300 shadow-lg hover:shadow-xl break-all"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-accent hover:underline font-semibold"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z" />
                    </svg>
                    Facebook
                  </a>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-accent hover:underline font-semibold"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
                    </svg>
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-secondary rounded-2xl shadow-xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">What to include in your email</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              {includeList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="bg-red-900/20 border-l-4 border-red-500 rounded-r-lg p-4 mt-6">
              <p className="text-gray-300 text-sm leading-relaxed">
                <strong className="text-white">Beware of impostors:</strong> we will never ask for your PIN,
                OTP or password, and we will never ask you to pay a &quot;release fee&quot; to a private
                number. Our only official support email is {SUPPORT_EMAIL}.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {helpLinks.map((item) => (
              <div
                key={item.title}
                className="bg-secondary rounded-xl shadow-lg p-6 text-center border border-gray-800 hover:border-accent transition-colors"
              >
                <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-gray-400 mb-4">{item.text}</p>
                <Link href={item.href} className="text-accent hover:underline font-semibold">
                  {item.cta} →
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-500 text-sm">
            {BRAND_NAME} is for adults aged 18+. If gaming is affecting your life, please take a break and
            seek support.
          </p>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
    </div>
  );
}
