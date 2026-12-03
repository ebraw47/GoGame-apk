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

const depositGuideShots = [
  {
    src: '/feature/screenshots/deposit-page.webp',
    alt: 'GoGame deposit page with JazzCash QR and EasyPaisa QR options',
    title: '1. Deposit page',
  },
  {
    src: '/feature/screenshots/first-deposit-reward.webp',
    alt: 'GoGame first deposit extra reward tiers from 100 PKR upward',
    title: '2. First deposit reward',
  },
  {
    src: '/feature/screenshots/wallet-linking.webp',
    alt: 'GoGame wallet linking QR for third-party wallet connection',
    title: '3. Wallet linking',
  },
  {
    src: '/feature/screenshots/transfer-in.webp',
    alt: 'GoGame transfer in modal with minimum deposit amount',
    title: '4. Transfer in',
  },
  {
    src: '/feature/screenshots/registration-bonus.webp',
    alt: 'GoGame registration notification with welcome credit and first deposit bonus',
    title: '5. Welcome credit',
  },
  {
    src: '/feature/screenshots/homepage-mobile.webp',
    alt: 'GoGame home lobby showing deposit shortcut after funding',
    title: '6. Lobby after deposit',
  },
];

const PAGE_URL = `${SITE_URL}/deposit-money-in-gogame`;
const TITLE = 'How to Deposit Money in GoGame: JazzCash, EasyPaisa, QR & TID (2026)';
const DESCRIPTION =
  'Step-by-step guide to deposit money in GoGame with JazzCash or EasyPaisa. Learn the QR scan method, how to find and submit your Transaction ID (TID), and what to do if your deposit is delayed. 18+ only.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'deposit money in GoGame',
    'GoGame deposit',
    'GoGame JazzCash deposit',
    'GoGame EasyPaisa deposit',
    'GoGame TID',
    'GoGame QR deposit',
    'GoGame recharge',
    'GoGame deposit not received',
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
        url: `${SITE_URL}/feature/screenshots/deposit-page.webp`,
        alt: 'GoGame deposit screen',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/feature/screenshots/deposit-page.webp`],
  },
};

const steps = [
  {
    name: 'Open GoGame and log in',
    text: 'Open the GoGame app on your Android phone and log in with your registered +92 mobile number and password. Make sure your internet connection is stable.',
  },
  {
    name: 'Tap Deposit',
    text: 'From the lobby or wallet area, tap Deposit (also shown as Recharge or Shop in some versions) to open the payment screen.',
  },
  {
    name: 'Choose JazzCash or EasyPaisa',
    text: 'Select the payment channel you want to use. Pick the wallet that is registered in your own name.',
  },
  {
    name: 'Select the amount',
    text: 'Choose a PKR amount you are comfortable spending. Check the minimum deposit shown in the app and start small if you are new.',
  },
  {
    name: 'Scan the QR or use the account details',
    text: 'Scan the QR code with your JazzCash or EasyPaisa app, or send to the account number shown on screen. Send the exact amount displayed.',
  },
  {
    name: 'Copy your Transaction ID (TID)',
    text: 'After the payment succeeds, copy the TID (Transaction ID) from the wallet receipt or confirmation SMS.',
  },
  {
    name: 'Submit the TID in GoGame',
    text: 'Return to GoGame, paste the TID into the field provided and submit. Your balance usually updates within minutes.',
  },
];

const tips = [
  'Use only a wallet registered in your own name, never someone else\u2019s account.',
  'Double-check the account number and amount on the payment screen before you confirm.',
  'Never share your JazzCash / EasyPaisa PIN, OTP or GoGame password with anyone, including people who claim to be support.',
  'Take a screenshot of the receipt and save the TID until the balance appears.',
  'Start with a small deposit while you learn the flow.',
  'Only deposit inside the official app downloaded from the button on this site, never to a number sent by a stranger on WhatsApp or Telegram.',
  'Set a budget you can afford to lose. Gaming is entertainment, not income. 18+ only.',
];

const tidFixes = [
  {
    title: 'Where to find the TID',
    text: 'In JazzCash and EasyPaisa the Transaction ID appears on the success screen, in the transaction history and in the confirmation SMS. It is a long numeric code. Copy it exactly with no spaces.',
  },
  {
    title: 'TID rejected or not found',
    text: 'Check that you copied the full code, that you paid the exact amount shown, and that you did not submit the same TID twice. A TID from an older payment will not work for a new request.',
  },
  {
    title: 'Money left my wallet but no credit',
    text: `Wait a few minutes, check the Message Center, then contact support via the in-app Message Center with your registered number, the amount, the time of payment, the TID and a screenshot of the receipt.`,
  },
];

const faqs = [
  {
    q: 'How do I deposit money in GoGame?',
    a: 'Open GoGame, log in, tap Deposit, choose JazzCash or EasyPaisa, select the amount, scan the QR or send to the account shown, then copy and submit your Transaction ID (TID).',
  },
  {
    q: 'What is a TID and why does GoGame ask for it?',
    a: 'The TID (Transaction ID) is the unique reference your wallet gives every payment. GoGame uses it to match your payment to your account so the balance can be credited.',
  },
  {
    q: 'Recharge successful but money not credited?',
    a: '1) Check your transaction records to confirm the recharge shows as successful. 2) Wait at least 15 minutes, then refresh your balance. 3) If it is still missing, contact customer service with the transaction ID, time, amount, and proof such as an SMS, email confirmation, or bank statement screenshot.',
  },
  {
    q: 'How long does a GoGame deposit take?',
    a: 'Most deposits are credited within minutes once the TID is submitted. Network delays can make it slower. If it is late after 15 minutes, contact support with your TID and receipt.',
  },
  {
    q: 'Which payment methods does GoGame support in Pakistan?',
    a: 'GoGame is built around JazzCash and EasyPaisa in PKR. Available channels and limits can change by app version, so check the Deposit screen for the current options.',
  },
  {
    q: 'Is it safe to deposit in GoGame?',
    a: 'Only deposit inside the official app and never share your PIN or OTP. Real-money gaming always carries financial risk, so deposit only what you can afford to lose. You must be 18 or older.',
  },
];

export default function DepositMoneyPage() {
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
        name: 'How to deposit money in GoGame with JazzCash or EasyPaisa',
        description: DESCRIPTION,
        totalTime: 'PT5M',
        url: PAGE_URL,
        image: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/feature/screenshots/deposit-page.webp`,
        },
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
          { name: 'Deposit Money in GoGame', url: PAGE_URL },
        ]}
      />

      {/* Hero */}
      <section className="relative py-12 md:py-20 bg-secondary border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="relative w-40 h-72 md:w-48 md:h-80 mx-auto mb-6 rounded-xl overflow-hidden border border-gray-700">
              <Image
                src="/feature/screenshots/deposit-page.webp"
                alt="GoGame deposit screen with JazzCash and EasyPaisa options"
                fill
                className="object-cover object-top"
                priority
                sizes="(max-width: 768px) 160px, 192px"
              />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
              How to Deposit Money in <span className="text-accent">GoGame</span>?
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              JazzCash &amp; EasyPaisa deposits with QR scan and TID tips. Adults 18+ only.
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
                To play real-money games in{' '}
                <Link href="/" className="text-accent hover:underline font-semibold">
                  {BRAND_NAME}
                </Link>
                , you add PKR to your wallet using JazzCash or EasyPaisa. If you have not installed the app
                yet, read the{' '}
                <Link href="/download-gogame" className="text-accent hover:underline font-semibold">
                  download and install guide
                </Link>{' '}
                first.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                This page covers the full deposit flow, including the two things most beginners get stuck on:
                scanning the payment QR correctly and submitting the right Transaction ID (TID). When you are ready to cash out, follow our{' '}
                <Link href="/withdraw-money-from-gogame" className="text-accent hover:underline font-semibold">
                  withdraw guide
                </Link>
                .
              </p>
              <div className="bg-primary border-l-4 border-accent rounded-r-lg p-4">
                <p className="text-gray-300 text-sm leading-relaxed">
                  <strong className="text-white">Responsible play:</strong> {BRAND_NAME} is for adults aged 18+.
                  Real-money gaming involves risk of loss. Deposit only what you can afford to lose and never
                  borrow money to play.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              Steps to Deposit Money in GoGame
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

      {/* Deposit guide gallery */}
      <section className="py-12 md:py-16 overflow-hidden">
        <div className="container mx-auto px-4 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-white">
            GoGame Deposit Screens
          </h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-2">
            Real app screens for JazzCash / EasyPaisa QR deposits, first-deposit rewards, wallet linking
            and transfer-in. Use the arrows to browse each view.
          </p>
        </div>
        <ScreenshotGallery shots={depositGuideShots} />
        <div className="container mx-auto px-4 mt-10">
          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-5">
            {tidFixes.map((item) => (
              <div key={item.title} className="bg-secondary rounded-xl border border-gray-800 p-6">
                <h3 className="text-lg font-bold text-accent mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety tips */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              Tips for Safe Deposits
            </h2>
            <div className="bg-primary rounded-2xl shadow-xl p-8 md:p-12 border border-gray-800">
              <ul className="space-y-4">
                {tips.map((tip) => (
                  <li key={tip} className="flex items-start">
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
                    <span className="text-lg text-gray-300">{tip}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-400 text-sm mt-6">
                Want the long version? Read the{' '}
                <Link
                  href="/blog/gogame-deposit-jazzcash-easypaisa-guide"
                  className="text-accent hover:underline"
                >
                  full GoGame deposit guide
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="bg-secondary rounded-xl shadow-lg p-6 border border-gray-800"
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
      <section className="py-12 md:py-16 bg-secondary border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Fund Your Wallet?</h2>
            <p className="text-lg text-gray-300 mb-8">
              Open the official GoGame app and deposit responsibly. Need help? Use the in-app Message Center or our Contact Us page.
            </p>
            <DownloadButton label="DOWNLOAD GOGAME" />
            <p className="text-sm text-gray-500 mt-6">18+ only. Play responsibly.</p>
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
