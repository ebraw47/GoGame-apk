import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import DownloadButton from '@/components/DownloadButton';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import {
  APP_OS,
  APP_SIZE,
  APP_VERSION,
  BRAND_NAME,
  LOGO_PATH,
  SITE_DOMAIN,
  SITE_URL,
} from '@/lib/constants';

const PAGE_URL = `${SITE_URL}/gogame-for-pc`;
const TITLE = 'GoGame for PC: Play on Windows with BlueStacks (2026 Guide)';
const DESCRIPTION =
  'How to play GoGame on PC using BlueStacks, LDPlayer or another Android emulator. System requirements, step-by-step install, safety tips and FAQs for Windows in Pakistan. 18+ only.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'GoGame for PC',
    'GoGame PC download',
    'GoGame Windows',
    'GoGame BlueStacks',
    'GoGame emulator',
    'GoGame laptop',
    'Go Game PC Pakistan',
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
        alt: 'GoGame for PC',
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

const info = [
  { label: 'App Name', value: BRAND_NAME },
  { label: 'Platform', value: 'Windows via Android emulator' },
  { label: 'App Size', value: APP_SIZE },
  { label: 'Latest Version', value: APP_VERSION },
  { label: 'Emulator Android', value: `${APP_OS} or higher` },
  { label: 'Language', value: 'English, Urdu' },
  { label: 'Price', value: 'Free to download' },
  { label: 'Age', value: '18+ only' },
];

const benefits = [
  { title: 'Large Screen', text: 'See the lobby, wallet and game tables on a bigger display.' },
  { title: 'Stable Sessions', text: 'A plugged-in PC avoids battery drain and phone overheating.' },
  { title: 'Mouse & Keyboard', text: 'Easier navigation and typing, including pasting your TID.' },
  { title: 'Multitasking', text: 'Keep your wallet app, notes and support email open side by side.' },
];

const steps = [
  {
    name: 'Install an emulator',
    text: 'Download BlueStacks, LDPlayer or Nox Player from its official website and install it on Windows.',
  },
  {
    name: 'Sign in to the emulator',
    text: 'Open the emulator and finish its first-run setup. Sign in to a Google account only if the emulator requires it.',
  },
  {
    name: 'Download the GoGame APK',
    text: `Open the emulator browser (or your PC browser) and use the official download button on ${SITE_DOMAIN}.`,
  },
  {
    name: 'Install the APK',
    text: 'Drag the APK onto the emulator window or use its Install APK option, then wait for the install to finish.',
  },
  {
    name: 'Register or log in',
    text: 'Open GoGame, register with your +92 number and OTP, or log in. Keep your phone nearby to receive the OTP.',
  },
  {
    name: 'Play and manage payments carefully',
    text: 'Use the deposit and withdraw guides for JazzCash and EasyPaisa. Never save wallet PINs in the emulator.',
  },
];

const emulators = [
  {
    title: 'BlueStacks',
    text: 'The most popular choice. Beginner-friendly and well supported on Windows 10 and 11.',
  },
  {
    title: 'LDPlayer',
    text: 'Lightweight and fast. A good pick for older or lower-spec PCs.',
  },
  {
    title: 'Nox Player',
    text: 'Easy setup and wide app compatibility. Download only from the official site.',
  },
];

const minReq = [
  ['Operating System', 'Windows 7 or higher'],
  ['Processor', 'Intel or AMD dual core'],
  ['RAM', '4 GB'],
  ['Storage', '5 GB free'],
];

const recReq = [
  ['Operating System', 'Windows 10 or 11'],
  ['Processor', 'Core i5 or better'],
  ['RAM', '8 GB'],
  ['Storage', 'SSD with free space'],
];

const pros = [
  'Bigger display and easier controls',
  'No phone battery limits',
  'Easy multitasking',
  'Comfortable for longer sessions',
];

const cons = [
  'Needs an emulator installed and configured',
  'Emulators from unofficial sites can carry malware',
  'Longer sessions make it easier to overspend, so set limits',
];

const faqs = [
  {
    q: 'Is there an official GoGame app for Windows?',
    a: 'GoGame is built as an Android app. To use it on a PC you run the Android APK inside an emulator such as BlueStacks.',
  },
  {
    q: 'Is it safe to use an emulator?',
    a: 'Emulators are generally safe when downloaded from their official websites. Avoid cracked or re-packaged emulators and never store wallet PINs in them.',
  },
  {
    q: 'Which emulator is best for GoGame?',
    a: 'BlueStacks is the most common recommendation. If your PC is older, try LDPlayer as a lighter alternative.',
  },
  {
    q: 'Why will the APK not install?',
    a: `Check that the emulator runs Android 5.0 or higher, has enough storage and is up to date, and that you downloaded the APK from ${SITE_DOMAIN}. Remove any old copy first.`,
  },
  {
    q: 'Can I deposit and withdraw on PC?',
    a: 'Yes, the same JazzCash and EasyPaisa flows apply. Use your own wallet, double-check amounts and TIDs, and keep your wallet app on your phone.',
  },
];

export default function GoGameForPCPage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: TITLE,
        description: DESCRIPTION,
        image: `${SITE_URL}${LOGO_PATH}`,
        author: { '@type': 'Organization', name: BRAND_NAME, url: SITE_URL },
        publisher: {
          '@type': 'Organization',
          name: BRAND_NAME,
          logo: { '@type': 'ImageObject', url: `${SITE_URL}${LOGO_PATH}` },
        },
        datePublished: '2026-11-26',
        dateModified: '2026-11-26',
        mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
        about: {
          '@type': 'SoftwareApplication',
          name: BRAND_NAME,
          operatingSystem: 'Windows 7 or higher (via Android emulator)',
          applicationCategory: 'GameApplication',
        },
        inLanguage: 'en-US',
      },
      {
        '@type': 'HowTo',
        name: 'How to play GoGame on PC with an Android emulator',
        description: DESCRIPTION,
        totalTime: 'PT15M',
        url: PAGE_URL,
        step: steps.map((s, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: s.name,
          text: s.text,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'GoGame for PC', url: PAGE_URL },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData).replace(/</g, '\\u003c') }}
      />

      {/* Hero */}
      <section className="py-8 md:py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="text-accent">GoGame for PC</span>
            <br />
            <span className="text-white">Play on Windows with an Emulator</span>
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto">
            <Link href="/" className="text-accent hover:underline font-semibold">
              {BRAND_NAME}
            </Link>{' '}
            is made for Android phones, but you can run it on a Windows PC or laptop with an Android
            emulator such as BlueStacks. This guide covers requirements, setup and safety. If you just want
            the phone version, use the{' '}
            <Link href="/download-gogame" className="text-accent hover:underline font-semibold">
              Android install guide
            </Link>
            . For adults aged 18+ only.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="relative" style={{ width: '280px', height: '280px', maxWidth: '100%' }}>
            <Image
              src={LOGO_PATH}
              alt="GoGame for PC"
              width={280}
              height={280}
              className="object-contain drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* Info table */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent text-center">
          GoGame PC Download Info
        </h2>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-gray-800 max-w-3xl mx-auto">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                {info.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? 'bg-secondary' : 'bg-primary'}>
                    <td className="py-4 px-6 text-left font-medium text-white">{row.label}</td>
                    <td className="py-4 px-6 text-left text-white">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-6 md:p-8">
          <h2 className="text-3xl font-bold mb-4 text-accent">Why Play GoGame on PC?</h2>
          <p className="text-gray-300 mb-8">
            An emulator gives you a few real advantages over a phone screen:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-primary p-6 rounded-lg border-l-4 border-accent">
                <h3 className="text-xl font-bold text-white mb-2">{b.title}</h3>
                <p className="text-gray-300">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-6 md:p-8">
          <h2 className="text-3xl font-bold mb-4 text-accent">How to Install GoGame on PC</h2>
          <p className="text-gray-300 mb-6">Follow these steps to run GoGame in an Android emulator:</p>
          <div className="space-y-4">
            {steps.map((step, i) => (
              <div key={step.name} className="bg-primary rounded-lg p-6 border-l-4 border-accent">
                <h3 className="text-lg font-bold text-white mb-2">
                  <span className="text-accent">Step {i + 1}:</span> {step.name}
                </h3>
                <p className="text-gray-300">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-10">
            <DownloadButton size="lg" label="DOWNLOAD GOGAME" />
          </div>
        </div>
      </section>

      {/* Emulators */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-6 md:p-8">
          <h2 className="text-3xl font-bold mb-4 text-accent">Best Emulators for GoGame on PC</h2>
          <p className="text-gray-300 mb-8">Any of these can run the GoGame APK:</p>
          <div className="grid md:grid-cols-3 gap-5">
            {emulators.map((e) => (
              <div key={e.title} className="bg-primary p-6 rounded-lg">
                <h3 className="text-xl font-bold text-white mb-3">{e.title}</h3>
                <p className="text-gray-300">{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-6 md:p-8">
          <h2 className="text-3xl font-bold mb-4 text-accent">System Requirements</h2>
          <p className="text-gray-300 mb-8">
            Figures are typical for popular emulators. Check your emulator&apos;s own page for exact needs.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Minimum', rows: minReq },
              { title: 'Recommended', rows: recReq },
            ].map((block) => (
              <div key={block.title} className="bg-primary p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-accent mb-4">{block.title}</h3>
                <ul className="space-y-3 text-gray-300">
                  {block.rows.map(([k, v]) => (
                    <li key={k} className="flex items-start">
                      <span className="text-accent mr-2">•</span>
                      <span>
                        <strong>{k}:</strong> {v}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pros / cons */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-6 md:p-8">
          <h2 className="text-3xl font-bold mb-8 text-accent">Pros and Cons of GoGame on PC</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-accent">Pros</h3>
              <div className="bg-primary p-6 rounded-lg">
                <ul className="space-y-3 text-gray-300">
                  {pros.map((p) => (
                    <li key={p} className="flex items-start">
                      <span className="text-accent mr-2">✓</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4 text-red-400">Cons</h3>
              <div className="bg-primary p-6 rounded-lg">
                <ul className="space-y-3 text-gray-300">
                  {cons.map((c) => (
                    <li key={c} className="flex items-start">
                      <span className="text-red-400 mr-2">✗</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Responsible play */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-red-900/20 border-l-4 border-red-500 rounded-r-xl p-6 md:p-8">
          <h2 className="text-2xl font-bold text-white mb-3">Play Responsibly (18+)</h2>
          <p className="text-gray-300 leading-relaxed">
            Long PC sessions can make it easy to lose track of time and money. Set a budget before you
            start, take regular breaks and stop when it is no longer fun. Real-money gaming carries a
            risk of loss. Read our <Link href="/disclaimer" className="text-accent hover:underline">disclaimer</Link>{' '}
            and the <Link href="/blog/is-gogame-safe-legal-pakistan" className="text-accent hover:underline">safety and legality guide</Link>.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-6 md:p-8">
          <h2 className="text-3xl font-bold mb-8 text-accent">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-primary/60 rounded-xl">
                <summary className="flex items-center justify-between p-4 cursor-pointer text-white font-medium">
                  {f.q}
                  <span className="transition group-open:rotate-180">
                    <svg
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                      width="24"
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </summary>
                <div className="p-4 pt-0 text-gray-300">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary border border-accent/40 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Ready to Play on PC?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Get the official GoGame APK and install it in your emulator.
          </p>
          <DownloadButton size="lg" label="DOWNLOAD GOGAME" />
        </div>
      </section>

      <section className="py-8 px-4 md:px-8 max-w-7xl mx-auto text-center">
        <Link href="/" className="text-accent hover:underline font-medium transition-colors">
          Back to Home
        </Link>
      </section>
    </>
  );
}
