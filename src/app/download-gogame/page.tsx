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
  DOWNLOAD_APP_URL,
  LOGO_PATH,
  SITE_DOMAIN,
  SITE_URL,
} from '@/lib/constants';

const PAGE_URL = `${SITE_URL}/download-gogame`;
const TITLE = 'Download GoGame APK for Android: Official Install Guide (2026)';
const DESCRIPTION = `Download GoGame for Android in Pakistan. Official install guide, ${APP_SIZE} APK, ${APP_OS}, JazzCash & EasyPaisa support, and safety tips to avoid fake APKs. 18+ only.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'download GoGame',
    'GoGame APK download',
    'GoGame Android',
    'GoGame APK Pakistan',
    'GoGame latest version',
    'GoGame install guide',
    'Go Game download',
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
        alt: 'Download GoGame APK for Android',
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
  { label: 'Version', value: APP_VERSION },
  { label: 'Size', value: APP_SIZE },
  { label: 'Required OS', value: APP_OS },
  { label: 'Payments', value: 'JazzCash, EasyPaisa (PKR)' },
  { label: 'Language', value: 'English, Urdu' },
  { label: 'Price', value: 'Free to download' },
  { label: 'Age', value: '18+ only' },
];

const steps = [
  {
    name: 'Open the official download link',
    text: `Tap the download button on ${SITE_DOMAIN}. Always use this official link instead of random Telegram, WhatsApp or file-sharing links.`,
  },
  {
    name: 'Allow install from this source',
    text: 'If Android blocks the file, open Settings, find Install unknown apps (or Privacy / Security) and allow your browser to install apps. You can switch it off again afterwards.',
  },
  {
    name: 'Install the APK',
    text: 'Open the downloaded file from your notification bar or Downloads folder, tap Install and wait for the process to finish.',
  },
  {
    name: 'Register or log in',
    text: 'Open GoGame, register with your +92 mobile number and OTP, or log in if you already have an account.',
  },
  {
    name: 'Set up safely',
    text: 'Check the Message Center and bonus terms, set a budget, and only then consider a first deposit with JazzCash or EasyPaisa.',
  },
];

const features = [
  {
    title: 'Casino-Style Game Lobby',
    text: 'Browse cards, slots, crash-style and other game categories from one mobile lobby. Availability can change with each update.',
  },
  {
    title: 'JazzCash & EasyPaisa',
    text: 'Pay in PKR with wallets Pakistani players already use. See the deposit and withdraw guides for step-by-step help.',
  },
  {
    title: 'Bonuses & Rewards',
    text: 'Welcome and activity offers may appear in the app. Bonuses are not free cash, so always read wagering and expiry rules.',
  },
  {
    title: 'Lightweight Install',
    text: `A compact ${APP_SIZE} file built for ${APP_OS} phones, including mid-range devices on mobile data or Wi-Fi.`,
  },
  {
    title: 'In-App Support',
    text: `Use the Message Center and support options in the app, or visit Contact Us for help.`,
  },
  {
    title: 'Responsible Play Tools',
    text: 'Set a budget, take breaks and stop when it stops being fun. GoGame is for adults aged 18+ only.',
  },
];

const troubleshooting = [
  {
    q: 'App not installed',
    a: 'Free up storage, remove any older or modified copy, then try again. Make sure your phone runs Android 5.0 or higher.',
  },
  {
    q: 'Blocked by Play Protect',
    a: 'Android may warn about apps from outside the Play Store. If you downloaded from the official link on this site, you can choose to install anyway. If you are unsure of the source, do not install.',
  },
  {
    q: 'Download keeps failing',
    a: 'Switch between Wi-Fi and mobile data, clear your browser cache, and try again. Avoid download-manager apps that rewrite the file.',
  },
  {
    q: 'OTP not arriving',
    a: `Check your signal and number format (+92), wait a minute and request again. If the problem continues, visit Contact Us or use the in-app Message Center.`,
  },
];

const faqs = [
  {
    q: 'Is GoGame free to download?',
    a: 'Yes. Downloading is free. Real-money play involves risk, so only deposit what you can afford to lose.',
  },
  {
    q: 'Is GoGame available on iPhone?',
    a: 'The main install is an Android APK. iPhone users may be able to use the mobile web version, and PC users can follow the emulator guide.',
  },
  {
    q: 'How do I avoid a fake GoGame APK?',
    a: `Download only from ${SITE_DOMAIN}. Ignore APKs sent by strangers and never enter your PIN or OTP anywhere except the official app.`,
  },
  {
    q: 'Do I need to be 18 to use GoGame?',
    a: 'Yes. GoGame is for adults aged 18 and over only.',
  },
];

export default function DownloadPage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: BRAND_NAME,
        operatingSystem: APP_OS,
        applicationCategory: 'GameApplication',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'PKR',
          availability: 'https://schema.org/InStock',
        },
        downloadUrl: DOWNLOAD_APP_URL,
        softwareVersion: APP_VERSION,
        fileSize: APP_SIZE,
        description: DESCRIPTION,
        screenshot: [
          `${SITE_URL}/feature/screenshots/homepage-mobile.webp`,
          `${SITE_URL}/feature/screenshots/download-app-popup.webp`,
          `${SITE_URL}/feature/screenshots/register.webp`,
          `${SITE_URL}/feature/screenshots/deposit-page.webp`,
        ],
        image: `${SITE_URL}${LOGO_PATH}`,
        author: { '@type': 'Organization', name: BRAND_NAME, url: SITE_URL },
        inLanguage: ['en', 'ur'],
        countriesSupported: 'PK',
      },
      {
        '@type': 'HowTo',
        name: 'How to download and install GoGame on Android',
        description: DESCRIPTION,
        totalTime: 'PT5M',
        url: PAGE_URL,
        image: `${SITE_URL}/feature/screenshots/download-app-popup.webp`,
        step: steps.map((s, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: s.name,
          text: s.text,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: [...troubleshooting, ...faqs].map((f) => ({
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
          { name: 'Download GoGame', url: PAGE_URL },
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
            <span className="text-white">Download </span>
            <span className="text-accent">GoGame</span>
            <span className="text-white"> APK for Android</span>
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto">
            <Link href="/" className="text-accent hover:underline font-semibold">
              {BRAND_NAME}
            </Link>{' '}
            is a Pakistan-focused real-money gaming app with JazzCash and EasyPaisa wallets. Use this page
            to download from the official link, install safely and avoid fake copies. For adults aged 18+
            only.
          </p>
        </div>

        <div className="flex justify-center my-10">
          <DownloadButton size="lg" label="DOWNLOAD GOGAME" />
        </div>

        <div className="flex justify-center mb-8">
          <span className="bg-secondary text-accent border border-accent/40 px-6 py-2 rounded-full text-sm font-semibold">
            Official link only. {APP_SIZE} / {APP_OS}
          </span>
        </div>

        <div className="flex justify-center mb-4">
          <div className="relative" style={{ width: '320px', height: '320px', maxWidth: '100%' }}>
            <Image
              src={LOGO_PATH}
              alt="GoGame official logo"
              width={320}
              height={320}
              className="object-contain drop-shadow-2xl"
              priority
              fetchPriority="high"
              quality={90}
            />
          </div>
        </div>
      </section>

      {/* Info table */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download-info">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent text-center">
          GoGame Download Information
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
        <div className="flex justify-center mt-8">
          <DownloadButton />
        </div>
      </section>

      {/* Install steps */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download-steps">
        <div className="bg-secondary rounded-xl p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent text-center">
            How to Download &amp; Install GoGame
          </h2>
          <div className="space-y-5 max-w-4xl mx-auto">
            {steps.map((step, i) => (
              <div key={step.name} className="bg-primary rounded-lg p-6 border-l-4 border-accent">
                <h3 className="text-xl font-bold text-white mb-2">
                  <span className="text-accent">Step {String(i + 1).padStart(2, '0')}:</span> {step.name}
                </h3>
                <p className="text-gray-300 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm mb-4">
              After install, create your account — see the{' '}
              <Link href="/blog/create-gogame-account-and-login" className="text-accent hover:underline">
                register &amp; login guide
              </Link>
              .
            </p>
            <div className="relative mx-auto w-40 aspect-[9/16] rounded-lg overflow-hidden border border-gray-700">
              <Image
                src="/feature/screenshots/homepage-mobile.webp"
                alt="GoGame game lobby"
                fill
                className="object-cover object-top"
                sizes="160px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent text-center">
          Why Download GoGame?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-secondary px-6 py-6 rounded-lg border border-gray-800">
              <h3 className="text-xl font-semibold mb-3 text-accent">{f.title}</h3>
              <p className="text-gray-300">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Safety */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-red-900/20 border-l-4 border-red-500 rounded-r-xl p-6 md:p-8 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-4">Stay Safe: Avoid Fake APKs</h2>
          <ul className="space-y-2 text-gray-300 list-disc pl-5">
            <li>Download only from the official button on {SITE_DOMAIN}.</li>
            <li>Never install a GoGame APK sent by a stranger on WhatsApp, Telegram or Facebook.</li>
            <li>Never share your password, OTP or JazzCash / EasyPaisa PIN with anyone.</li>
            <li>Nobody from GoGame will ask you for a &quot;fee&quot; to release winnings.</li>
            <li>GoGame is for adults 18+. Real-money play carries a risk of loss. Play within your budget.</li>
          </ul>
          <p className="text-gray-400 text-sm mt-4">
            Read{' '}
            <Link href="/blog/is-gogame-safe-legal-pakistan" className="text-accent hover:underline">
              is GoGame safe &amp; legal in Pakistan?
            </Link>{' '}
            and our <Link href="/disclaimer" className="text-accent hover:underline">disclaimer</Link>.
          </p>
        </div>
      </section>

      {/* Troubleshooting + FAQ */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent text-center">
          Install Problems &amp; FAQs
        </h2>
        <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {[...troubleshooting, ...faqs].map((f) => (
            <div key={f.q} className="bg-secondary rounded-xl p-6 border border-gray-800">
              <h3 className="text-lg font-bold text-white mb-2">{f.q}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Next steps */}
      <section className="py-8 px-4 md:px-8 max-w-7xl mx-auto text-center">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <Link href="/deposit-money-in-gogame" className="text-accent hover:underline font-medium">
            Deposit guide
          </Link>
          <Link href="/withdraw-money-from-gogame" className="text-accent hover:underline font-medium">
            Withdraw guide
          </Link>
          <Link href="/gogame-for-pc" className="text-accent hover:underline font-medium">
            GoGame for PC
          </Link>
          <Link href="/" className="text-accent hover:underline font-medium">
            Back to Home
          </Link>
        </div>
      </section>
    </>
  );
}
