import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import DownloadButton from '@/components/DownloadButton';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import ScreenshotGallery from '@/components/ScreenshotGallery';
import {
  BRAND_NAME,
  LOGO_PATH,
  SITE_URL,
} from '@/lib/constants';

const withdrawGuideShots = [
  {
    src: '/feature/screenshots/withdrawal-request.webp',
    alt: 'GoGame request withdrawal screen with balance and confirm button',
    title: '1. Request withdrawal',
  },
  {
    src: '/feature/screenshots/receiving-account.webp',
    alt: 'GoGame receiving account options for bank, EasyPaisa and JazzCash',
    title: '2. Receiving account',
  },
  {
    src: '/feature/screenshots/transfer-in.webp',
    alt: 'GoGame transfer in related wallet screen for balance movement',
    title: '3. Wallet transfer',
  },
  {
    src: '/feature/screenshots/message-center.webp',
    alt: 'GoGame Message Center for withdrawal support questions',
    title: '4. Support',
  },
];

const PAGE_URL = `${SITE_URL}/withdraw-money-from-gogame`;
const TITLE = 'How to Withdraw Money from GoGame: JazzCash & EasyPaisa Guide (2026)';
const DESCRIPTION =
  'Step-by-step guide to withdraw money from GoGame to JazzCash, EasyPaisa or bank in PKR. Requirements, processing times, failed withdrawal fixes and scam warnings. 18+ only.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'withdraw money from GoGame',
    'GoGame withdrawal',
    'GoGame JazzCash withdrawal',
    'GoGame EasyPaisa withdrawal',
    'GoGame withdrawal failed',
    'GoGame cash out',
    'GoGame release fee scam',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    type: 'article',
    images: [
      {
        url: `${SITE_URL}/feature/screenshots/withdrawal-request.webp`,
        alt: 'GoGame withdraw screen',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/feature/screenshots/withdrawal-request.webp`],
  },
};

const steps = [
  {
    name: 'Open GoGame and log in',
    text: 'Open the GoGame app and log in with your registered mobile number and password on a stable internet connection.',
  },
  {
    name: 'Open the Withdraw screen',
    text: 'Tap Withdraw (Cash out) from the wallet or profile area. You will see your withdrawable balance and available methods.',
  },
  {
    name: 'Add or confirm your payout account',
    text: 'Enter your own JazzCash, EasyPaisa or bank details. The account title should match your name. Double-check every digit.',
  },
  {
    name: 'Enter the withdrawal amount',
    text: 'Type an amount in PKR that is within the minimum and maximum shown in the app and within your withdrawable balance.',
  },
  {
    name: 'Confirm and submit',
    text: 'Review all details, complete any verification the app asks for, and submit once. Do not submit the same request twice.',
  },
  {
    name: 'Track status and check your wallet',
    text: 'Follow the status in the app or Message Center. When approved, the money arrives in your wallet or bank account. Keep the receipt.',
  },
];

const requirements = [
  'A registered account with a verified +92 mobile number.',
  'A payout wallet or bank account in your own name.',
  'Enough withdrawable balance. Bonus funds may be locked until wagering is completed.',
  'Any turnover or verification requirement shown in the app has been met.',
  'You are 18 or older.',
];

const scams = [
  {
    title: 'Pay a "release fee" or "tax" first',
    text: 'GoGame withdrawals do not require you to send extra money to a private number. Anyone asking for a fee to unlock your payout is a scammer.',
  },
  {
    title: 'Fake support on WhatsApp / Telegram',
    text: `Only trust support inside the official app or our Contact Us page. Never share your OTP, PIN or password with anyone.`,
  },
  {
    title: 'Withdraw to another person\u2019s account',
    text: 'Sending winnings to a third-party account is a common fraud pattern and may get the request rejected. Always use your own account.',
  },
  {
    title: 'Cloned apps and fake websites',
    text: `Download only from the official button on ${SITE_URL.replace('https://', '')}. Modified APKs can steal logins and payout details.`,
  },
];

const faqs = [
  {
    q: 'How to withdraw cash?',
    a: "Click Cashout / Withdraw and enter the correct bank card or wallet information (JazzCash, EasyPaisa, or bank in your own name), then submit.",
  },
  {
    q: 'What is the requirement to reload and cash out?',
    a: 'After you reload (deposit), you need to generate valid bets in the games. The cashout can only be completed after the review for that order is passed.',
  },
  {
    q: 'How long does a GoGame withdrawal take?',
    a: 'Processing time depends on verification, the method and network conditions. JazzCash and EasyPaisa are usually faster than bank transfers. If it is late, contact support with the request time and amount.',
  },
  {
    q: 'What is the minimum withdrawal in GoGame?',
    a: 'Minimum and maximum limits and any fees are shown on the Withdraw screen and can change by app version, so check there for current figures.',
  },
  {
    q: 'Why was my GoGame withdrawal rejected or delayed?',
    a: 'Common reasons are wrong account details, a name mismatch, unmet turnover or bonus wagering rules, a pending verification, or a network or wallet issue. Fix the detail and resubmit, or contact support.',
  },
  {
    q: 'Is there a fee to release my withdrawal?',
    a: 'No legitimate release fee should be paid to a private number. Treat any such request as a scam and report it to support.',
  },
];

export default function WithdrawMoneyPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        inLanguage: 'en-US',
        about: { '@type': 'Thing', name: BRAND_NAME, url: SITE_URL },
        mainEntity: { '@id': `${PAGE_URL}#howto` },
        primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}${LOGO_PATH}` },
      },
      {
        '@type': 'HowTo',
        '@id': `${PAGE_URL}#howto`,
        name: 'How to withdraw money from GoGame in Pakistan',
        description: DESCRIPTION,
        totalTime: 'PT5M',
        url: PAGE_URL,
        image: { '@type': 'ImageObject', url: `${SITE_URL}/feature/screenshots/withdrawal-request.webp` },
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
    <div className="min-h-screen bg-primary">
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Withdraw Money from GoGame', url: PAGE_URL },
        ]}
      />

      {/* Hero */}
      <section className="relative py-12 md:py-20 bg-secondary border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="relative w-40 h-72 md:w-48 md:h-80 mx-auto mb-6 rounded-xl overflow-hidden border border-gray-700">
              <Image
                src="/feature/screenshots/withdrawal-request.webp"
                alt="GoGame withdraw screen for JazzCash and EasyPaisa"
                fill
                className="object-cover object-top"
                priority
                sizes="(max-width: 768px) 160px, 192px"
              />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
              How to Withdraw Money from <span className="text-accent">GoGame</span>?
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Cash out to JazzCash, EasyPaisa or bank, and avoid payout scams. Adults 18+ only.
            </p>
            <DownloadButton label="OPEN GOGAME" />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                <Link href="/" className="text-accent hover:underline font-semibold">
                  {BRAND_NAME}
                </Link>{' '}
                lets eligible players send their withdrawable balance to a JazzCash, EasyPaisa or bank account
                in PKR. If you have not installed the app yet, follow the{' '}
                <Link href="/download-gogame" className="text-accent hover:underline font-semibold">
                  download guide
                </Link>{' '}
                and then{' '}
                <Link href="/deposit-money-in-gogame" className="text-accent hover:underline font-semibold">
                  deposit money in GoGame
                </Link>{' '}
                to get started.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                The process is simple when your details are correct, but players get caught out by rejected
                requests and by scammers who target people waiting on a payout. This page covers both. For a
                longer walkthrough, see the{' '}
                <Link href="/blog/gogame-withdraw-money-guide" className="text-accent hover:underline font-semibold">
                  full GoGame withdraw guide
                </Link>
                .
              </p>
              <div className="bg-primary border-l-4 border-accent rounded-r-lg p-4">
                <p className="text-gray-300 text-sm leading-relaxed">
                  <strong className="text-white">Responsible play:</strong> Winnings are never guaranteed.
                  {' '}{BRAND_NAME} is for adults aged 18+. Only play with money you can afford to lose.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Withdraw screens */}
      <section className="py-12 md:py-16 overflow-hidden">
        <div className="container mx-auto px-4 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-white">
            GoGame Withdraw Screens
          </h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-2">
            Real app views for requesting a withdrawal, adding JazzCash / EasyPaisa / bank receiving
            accounts, and opening in-app support.
          </p>
        </div>
        <ScreenshotGallery shots={withdrawGuideShots} />
      </section>

      {/* Steps */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              Step-by-Step Guide to Withdraw from GoGame
            </h2>
            <div className="space-y-6">
              {steps.map((step, i) => (
                <div
                  key={step.name}
                  className="bg-primary rounded-xl shadow-lg p-6 md:p-8 border border-gray-800 hover:border-accent transition-colors"
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-accent text-primary rounded-full flex items-center justify-center text-xl font-bold mr-5">
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{step.name}</h3>
                      <p className="text-gray-300 leading-relaxed">{step.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              Withdrawal Requirements
            </h2>
            <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12 border border-gray-800">
              <ul className="space-y-4">
                {requirements.map((item) => (
                  <li key={item} className="flex items-start">
                    <svg
                      className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-lg text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-400 text-sm mt-6">
                Bonus terms can affect what you can withdraw. Read the{' '}
                <Link href="/blog/gogame-welcome-bonus-guide" className="text-accent hover:underline">
                  bonus and wagering guide
                </Link>{' '}
                before you claim an offer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scam warnings */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-white">
              Withdrawal Scam Warnings
            </h2>
            <p className="text-gray-300 text-center max-w-2xl mx-auto mb-10">
              Scammers target people waiting on a payout. Know these common tricks before you withdraw.
            </p>
            <div className="grid md:grid-cols-2 gap-5">
              {scams.map((item) => (
                <div
                  key={item.title}
                  className="bg-red-900/20 border-l-4 border-red-500 rounded-r-xl p-6"
                >
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-gray-400 text-sm mt-8">
              Already paid someone? Stop all further payments, keep screenshots and email{' '}
              <Link href="/contact-us" className="text-accent hover:underline">Contact Us</Link>
              . You may also report fraud to the FIA National Cyber Crime Reporting Centre.
            </p>
          </div>
        </div>
      </section>

      {/* If it fails */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12 border border-gray-800">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                Withdrawal Delayed or Failed?
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-300 mb-4">
                <li>Check the Message Center for a rejection reason.</li>
                <li>Verify the account number, title and bank name you entered.</li>
                <li>Confirm turnover or bonus wagering requirements have been met.</li>
                <li>Update the app to the latest official version.</li>
                <li>
                  Contact support via the in-app Message Center with your registered number, amount, request time and a screenshot.
                </li>
              </ul>
              <p className="text-gray-400 text-sm">
                Need more help? Visit our <Link href="/contact-us" className="text-accent hover:underline">contact page</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="bg-primary rounded-xl shadow-lg p-6 border border-gray-800"
                >
                  <h3 className="text-xl font-bold text-accent mb-3">{faq.q}</h3>
                  <p className="text-gray-300 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Cash Out Safely?</h2>
            <p className="text-lg text-gray-300 mb-8">
              Use only the official GoGame app and your own wallet. 18+ only. Play responsibly.
            </p>
            <DownloadButton label="DOWNLOAD GOGAME" />
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
    </div>
  );
}
