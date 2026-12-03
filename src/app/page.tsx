import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import FaqList from '@/components/FaqList';
import ScreenshotGallery from '@/components/ScreenshotGallery';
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

export const metadata: Metadata = {
  title: {
    absolute: 'GoGame APK Download Pakistan | Official GoGame APK Guide 2026',
  },
  description:
    'Download GoGame APK on gogame-apk.net. Virtual casino slots, live games, online betting & sports. JazzCash & EasyPaisa deposit/withdraw. Safe 18+ guide for Pakistan.',
  keywords: [
    'GoGame',
    'GoGame APK',
    'GoGame download',
    'Go Game Pakistan',
    'GoGame JazzCash',
    'GoGame EasyPaisa',
    'GoGame login',
    'GoGame deposit',
    'GoGame withdraw',
    'gogame-apk.net',
    'GoGame 2026',
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: 'GoGame APK Download Pakistan | Official GoGame APK Guide 2026',
    description:
      'Download GoGame APK on gogame-apk.net. Virtual casino slots, live games, online betting & sports. JazzCash & EasyPaisa deposit/withdraw. Safe 18+ guide for Pakistan.',
    url: SITE_URL,
    siteName: BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/feature/og-image.webp`,
        width: 512,
        height: 512,
        alt: 'GoGame APK - Official Guide Pakistan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GoGame APK Download Pakistan | Official GoGame APK Guide 2026',
    description:
      'Download GoGame APK on gogame-apk.net. Virtual casino, live games, sports betting, JazzCash & EasyPaisa. Play responsibly 18+.',
    images: [`${SITE_URL}/feature/og-image.webp`],
  },
};

const appInfo = [
  { label: 'App Name', value: 'GoGame' },
  { label: 'Category', value: 'Casino, Live Games, Sports Betting' },
  { label: 'Size', value: APP_SIZE },
  { label: 'Latest Version', value: APP_VERSION },
  { label: 'Required OS', value: APP_OS },
  { label: 'Update', value: '2026' },
  { label: 'Language', value: 'English, Urdu' },
  { label: 'Payments', value: 'JazzCash, EasyPaisa, Bank' },
  { label: 'Welcome Bonus', value: '50 PKR + 20% first deposit (when active)' },
  { label: 'Price', value: 'Free' },
];

const screenshots: { src: string; alt: string; title: string }[] = [
  {
    src: '/feature/screenshots/download-app-popup.webp',
    alt: 'GoGame download app popup with Quick APP and Speed APP options',
    title: 'Download App',
  },
  {
    src: '/feature/screenshots/register.webp',
    alt: 'GoGame register screen with Pakistan +92 phone number registration',
    title: 'Register',
  },
  {
    src: '/feature/screenshots/login.webp',
    alt: 'GoGame login screen with phone number and password fields',
    title: 'Login',
  },
  {
    src: '/feature/screenshots/registration-bonus.webp',
    alt: 'GoGame registration success notification with 50 PKR welcome credit',
    title: 'Welcome Bonus',
  },
  {
    src: '/feature/screenshots/first-deposit-reward.webp',
    alt: 'GoGame first deposit extra reward tiers starting from 100 PKR',
    title: 'First Deposit',
  },
  {
    src: '/feature/screenshots/deposit-page.webp',
    alt: 'GoGame deposit page with JazzCash QR and EasyPaisa QR payment methods',
    title: 'Deposit PKR',
  },
  {
    src: '/feature/screenshots/wallet-linking.webp',
    alt: 'GoGame wallet linking QR screen for third-party wallet connection',
    title: 'Wallet Link',
  },
  {
    src: '/feature/screenshots/transfer-in.webp',
    alt: 'GoGame transfer in deposit modal with Rs amount field',
    title: 'Transfer In',
  },
  {
    src: '/feature/screenshots/withdrawal-request.webp',
    alt: 'GoGame request withdrawal screen with balance and receiving account setup',
    title: 'Withdraw',
  },
  {
    src: '/feature/screenshots/receiving-account.webp',
    alt: 'GoGame receiving account options for bank transfer, EasyPaisa and JazzCash',
    title: 'Cash Out Accounts',
  },
  {
    src: '/feature/screenshots/check-in-reward.webp',
    alt: 'GoGame 7-day check-in reward popup with daily bonus calendar',
    title: '7-Day Check-in',
  },
  {
    src: '/feature/screenshots/free-bonus.webp',
    alt: 'GoGame free bonus invite progress popup with treasure chest reward',
    title: 'Invite Bonus',
  },
  {
    src: '/feature/screenshots/lucky-draw.webp',
    alt: 'GoGame lucky draw wheel bonus with invite friend to win rewards',
    title: 'Lucky Draw',
  },
  {
    src: '/feature/screenshots/vip-benefits.webp',
    alt: 'GoGame VIP exclusive benefits promotional popup',
    title: 'VIP Benefits',
  },
  {
    src: '/feature/screenshots/aviator-ranking.webp',
    alt: 'GoGame Aviator weekly rankings promotion with cash prizes',
    title: 'Aviator Rankings',
  },
  {
    src: '/feature/screenshots/sport-cashback.webp',
    alt: 'GoGame sports cashback promotion popup',
    title: 'Sports Cashback',
  },
  {
    src: '/feature/screenshots/message-center.webp',
    alt: 'GoGame Message Center support and help center screen',
    title: 'Message Center',
  },
];

const features = [
  {
    title: 'Virtual Casino & Slots',
    text: 'Explore iconic slot machines and classic table games in one mobile lobby — play anytime, anywhere with a few taps on Android.',
  },
  {
    title: 'Live Games Experience',
    text: 'High-definition live tables bring a real-casino feel to your phone so you can enjoy themed live games without leaving home.',
  },
  {
    title: 'Online Betting & Sports',
    text: 'Back your favourite teams and players with sports betting markets alongside casino play — real excitement with PKR wallets.',
  },
  {
    title: 'JazzCash, EasyPaisa & Bank',
    text: 'Fund and cash out with wallets Pakistani players already use. Confirm on-screen details, save your TID, and never share your PIN.',
  },
  {
    title: 'Welcome, Check-in & VIP',
    text: 'Claim registration credits, 7-day check-in streaks, first-deposit boosts, and VIP group perks when offers are active — always read wagering rules.',
  },
  {
    title: 'Responsible Fun & Safety',
    text: `Download only from ${SITE_DOMAIN}, protect OTP/PIN, bind wallets in your own name, and play as an adult 18+ for entertainment — never as guaranteed income.`,
  },
];

const faqs = [
  {
    q: 'Is GoGame free to download?',
    a: `Yes. The APK is free from ${SITE_DOMAIN}. Always use the official download button so you avoid modified or fake copies.`,
  },
  {
    q: 'What games can I play on GoGame APK?',
    a: 'Slots, classic casino tables, crash-style titles, live dealer games, and sports betting markets — the lobby updates with new themes over time.',
  },
  {
    q: 'How do I deposit money on GoGame?',
    a: 'Open Deposit, choose JazzCash, EasyPaisa, or bank, select the amount, complete payment, then submit the correct TID when asked. See our deposit guide for step-by-step help.',
  },
  {
    q: 'Recharge successful but money not credited?',
    a: '1) Check transaction records in-app. 2) Wait at least 15 minutes and refresh. 3) Contact support with TID, time, amount, and payment proof (SMS or screenshot).',
  },
  {
    q: 'How to withdraw cash from GoGame?',
    a: 'Open Withdraw, add a receiving account in your own name (JazzCash, EasyPaisa, or bank), enter the amount, confirm with your withdrawal password, and submit. Never pay a private “release fee.”',
  },
  {
    q: 'What bonus do new players get?',
    a: 'Registration often credits a small welcome amount (for example 50 PKR) plus a first-deposit percentage boost when promotions are live. Terms, wagering, and expiry can change — check Promo / notifications.',
  },
  {
    q: 'Where can I share my referral code?',
    a: 'Open Invite in the app. Your exclusive QR code and referral link are shown so friends can register. Rewards usually need qualifying activity.',
  },
  {
    q: 'Is GoGame available on iPhone or PC?',
    a: 'Primary install is Android APK. Some players open the mobile web lobby in a browser; on PC use an Android emulator — see our PC guide.',
  },
  {
    q: 'Is GoGame safe and legal in Pakistan?',
    a: 'Download only from trusted sources, never share OTP/PIN, and play 18+. Online gaming rules in Pakistan can be complex — treat play as entertainment and check current local guidance.',
  },
];

export default function HomePage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: BRAND_NAME,
        alternateName: ['GoGame', 'Go Game', 'GoGame APK'],
        url: SITE_URL,
        logo: `${SITE_URL}${LOGO_PATH}`,
        description:
          'GoGame official Pakistan APK guide — virtual casino, live games, sports betting, JazzCash & EasyPaisa.',
        areaServed: { '@type': 'Country', name: 'Pakistan', alternateName: 'PK' },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          url: `${SITE_URL}/contact-us`,
          areaServed: 'PK',
          availableLanguage: ['English', 'Urdu'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND_NAME,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: ['en', 'ur'],
      },
      {
        '@type': 'SoftwareApplication',
        name: BRAND_NAME,
        alternateName: 'GoGame APK',
        operatingSystem: APP_OS,
        applicationCategory: 'GameApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'PKR' },
        downloadUrl: DOWNLOAD_APP_URL,
        softwareVersion: APP_VERSION,
        fileSize: APP_SIZE,
        image: `${SITE_URL}${LOGO_PATH}`,
        screenshot: screenshots.slice(0, 8).map((s) => `${SITE_URL}${s.src}`),
        author: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  const experience = [
    {
      title: 'Virtual Casino & Exciting Games',
      text: 'Explore iconic slot machines and traditional casino table games. Our online casino lets you play anytime, anywhere for unparalleled entertainment.',
    },
    {
      title: 'Amazing Live Games',
      text: 'High-definition live streams bring a real-casino feel home. Live tables cover many themes so every taste has something to try.',
    },
    {
      title: 'Online Betting Excitement',
      text: 'Fans of online betting can support favourite teams and players while chasing real-money wins across sports markets.',
    },
    {
      title: 'Casino Games + Sports Betting',
      text: 'Authentic table gaming on your screen plus sports betting options for events around the world — one account, one wallet.',
    },
  ];

  const startSteps = [
    `Open ${SITE_DOMAIN} and tap Download for the official APK / register link.`,
    'Allow install from that source if Android asks, open the APK, and finish setup.',
    'Launch GoGame and register with your +92 mobile number (OTP) or log in with password.',
    'Check notifications / Promo for welcome credits, check-in, or first-deposit offers.',
    'Optional: deposit via JazzCash or EasyPaisa (enter TID when the QR flow asks), then pick slots, live, or sports.',
    'Play responsibly (18+) and withdraw only when turnover and wallet rules are met.',
  ];

  const bonusItems = [
    {
      title: 'Welcome & First Deposit',
      text: 'New members may see a registration credit (e.g. 50 PKR) and ~20% first-deposit boost when live.',
    },
    {
      title: '7-Day Check-in Streak',
      text: 'Login streaks and check-in pots appear on lobby banners when Round / streak events are active.',
    },
    {
      title: 'Lucky Draw & Invites',
      text: 'Free draws and invite-friend campaigns can unlock extra bonus chances for active accounts.',
    },
    {
      title: 'VIP Group Benefits',
      text: 'VIP campaigns and invite rewards may appear in Promo when active — always read the in-app terms first.',
    },
    {
      title: 'Sports Cashback',
      text: 'Sports promotions may offer commission / cashback on qualifying bets — read event rules first.',
    },
    {
      title: 'Wallet Safety',
      text: 'Bind EasyPaisa, JazzCash, or bank in your own name before requesting cashouts.',
    },
  ];

  const whyPakistan = [
    'Local payments: JazzCash, EasyPaisa, and bank channels for deposits and withdrawals in PKR.',
    'Game mix: slots, cards, crash, live casino, and sports betting in one lobby.',
    'Reward stack: welcome credit, first-deposit %, 7-day check-in, VIP groups, and invite campaigns.',
    'Mobile-first APK sized for mid-range Android phones on 3G/4G or Wi‑Fi.',
    'Account tools: wallet, Promo tab, Message Center, Help Center, and receiving-account binding.',
  ];

  const safetyTips = [
    `Download only via ${SITE_DOMAIN} — ignore random Telegram/WhatsApp APK links.`,
    'Never share password, OTP, or JazzCash / EasyPaisa PIN with anyone.',
    'Withdraw only to a wallet registered in your own name.',
    'Treat gaming as entertainment; set a budget and stop when it is gone.',
    'Adults 18+ only. If play stops being fun, take a break and seek help.',
  ];

  const specHighlight = appInfo.filter((row) =>
    ['Size', 'Required OS', 'Payments', 'Welcome Bonus', 'Price'].includes(row.label),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* Hero — brand + CTA + 512 logo + download info */}
      <section className="home-hero overflow-visible">
        <div className="home-hero__glow" aria-hidden="true" />
        <div className="home-hero__grid" aria-hidden="true" />
        <div className="home-hero__stage container mx-auto px-4 pt-12 md:pt-16 lg:pt-20 pb-10 md:pb-12">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">
            <div className="text-center lg:text-left home-fade-up">
              <p className="home-kicker mb-5 justify-center lg:justify-start">
                Official APK guide · Pakistan
              </p>
              <h1 className="sr-only">GoGame APK Download Pakistan</h1>
              <p className="home-display text-3xl sm:text-4xl md:text-5xl text-white mb-5 max-w-xl mx-auto lg:mx-0">
                Unlimited fun on Android.
              </p>
              <p className="text-base md:text-lg text-gray-300 leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0 home-fade-up home-fade-up-delay">
                Casino, live tables, and sports betting with JazzCash &amp; EasyPaisa — download
                only from {SITE_DOMAIN}.
              </p>
              <div className="flex justify-center lg:justify-start home-fade-up home-fade-up-delay-2">
                <DownloadButton size="lg" label="DOWNLOAD GOGAME" />
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="relative w-[220px] h-[220px] sm:w-[260px] sm:h-[260px] md:w-[300px] md:h-[300px] rounded-2xl overflow-hidden border border-accent/20 bg-secondary/80 shadow-[0_20px_60px_rgba(168,230,58,0.12)] flex items-center justify-center p-6">
                <Image
                  src={`${LOGO_PATH}?v=white`}
                  alt={`GoGame logo — official APK guide on ${SITE_DOMAIN}`}
                  width={512}
                  height={512}
                  className="object-contain w-full h-full brightness-0 invert"
                  priority
                  fetchPriority="high"
                  unoptimized
                />
              </div>
            </div>
          </div>

          {/* Download info — hero bottom */}
          <div className="mt-12 md:mt-16 pt-8 border-t border-accent/15">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
              <h2 className="home-display text-2xl md:text-3xl text-white">GoGame download info</h2>
              <DownloadButton label="DOWNLOAD GOGAME APK" size="sm" />
            </div>
            <div className="home-spec-rail">
              {specHighlight.map((row) => (
                <div key={row.label}>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-accent mb-1">
                    {row.label}
                  </div>
                  <div className="text-white font-semibold text-sm md:text-base leading-snug">
                    {row.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full specifications */}
      <section className="home-band px-4 py-8 md:py-10">
        <div className="container mx-auto max-w-6xl relative z-[1]">
          <h3 className="text-sm uppercase tracking-[0.18em] text-accent font-semibold mb-4">
            Full app specifications
          </h3>
          <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
            {appInfo.map((row) => (
              <div key={row.label} className="flex gap-3 border-b border-white/5 pb-2">
                <dt className="text-accent font-medium min-w-[7.5rem]">{row.label}</dt>
                <dd className="text-gray-300">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What is GoGame */}
      <section className="px-4 py-14 md:py-20">
        <div className="container mx-auto max-w-6xl home-shot-section">
          <div>
            <p className="home-kicker mb-4">Overview</p>
            <h2 className="home-display text-4xl md:text-5xl text-white mb-4">What is GoGame?</h2>
            <div className="h-1 w-16 bg-accent mb-6" />
            <div className="space-y-5 text-base md:text-lg text-gray-300 leading-relaxed">
              <p>
                Welcome to{' '}
                <Link href="/" className="text-accent hover:underline font-semibold">
                  GoGame
                </Link>
                , the world of unlimited fun. Dive into online gambling entertainment — from classic
                slot machines to traditional casino games — anytime, anywhere, with a few taps on
                Android.
              </p>
              <p>
                <strong className="text-white">GoGame</strong> (also searched as Go Game / GoGame APK)
                is built for Pakistani players who want slots, live casino, crash titles, and sports
                betting in one lobby, with PKR balances and local JazzCash, EasyPaisa, and bank flows.
              </p>
              <p>
                {SITE_DOMAIN} is the official informational hub for safe download, registration,
                deposits, withdrawals, bonuses, and responsible play (18+ only).
              </p>
            </div>
          </div>
          <figure className="home-shot-single">
            <div className="home-shot-single__frame">
              <Image
                src="/feature/screenshots/download-app-popup.webp"
                alt="GoGame download app popup on Android"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 200px, 240px"
              />
            </div>
            <figcaption>Download app</figcaption>
          </figure>
        </div>
      </section>

      {/* Experience rows */}
      <section className="home-band px-4 py-14 md:py-20">
        <div className="container mx-auto max-w-6xl relative z-[1]">
          <p className="home-kicker mb-4">Experience</p>
          <h2 className="home-display text-3xl md:text-5xl text-white mb-3 max-w-3xl">
            Virtual casino, live games &amp; betting
          </h2>
          <p className="text-gray-400 max-w-2xl mb-10">
            Everything GoGame APK is known for — clear answers for searchers, not thin earn-cash blurbs.
          </p>
          <div className="home-shot-section home-shot-section--flip mb-2 items-start">
            <div className="home-shot-pair home-shot-pair--start lg:sticky lg:top-24 order-2 lg:order-1">
              <figure>
                <div className="home-shot-pair__frame">
                  <Image
                    src="/feature/screenshots/aviator-ranking.webp"
                    alt="GoGame Aviator weekly rankings promotion"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 42vw, 190px"
                  />
                </div>
                <figcaption>Aviator</figcaption>
              </figure>
              <figure>
                <div className="home-shot-pair__frame">
                  <Image
                    src="/feature/screenshots/sport-cashback.webp"
                    alt="GoGame sports cashback promotion"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 42vw, 190px"
                  />
                </div>
                <figcaption>Sports</figcaption>
              </figure>
            </div>
            <div className="order-1 lg:order-2">
              {experience.map((item, i) => (
                <article key={item.title} className="home-feature-row">
                  <div className="home-display text-3xl text-accent/80">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 className="home-display text-xl md:text-2xl text-white">{item.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Pakistan */}
      <section className="px-4 py-14 md:py-20">
        <div className="container mx-auto max-w-6xl home-shot-section">
          <div>
            <p className="home-kicker mb-4">Pakistan focus</p>
            <h2 className="home-display text-3xl md:text-5xl text-white mb-8 max-w-3xl">
              Why players search GoGame here
            </h2>
            <ul className="space-y-0 max-w-4xl">
              {whyPakistan.map((item) => (
                <li
                  key={item}
                  className="flex gap-4 py-4 border-b border-white/8 text-gray-300 text-base md:text-lg"
                >
                  <span className="text-accent font-display text-xl leading-none mt-1">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="home-shot-pair">
            <figure>
              <div className="home-shot-pair__frame">
                <Image
                  src="/feature/screenshots/wallet-linking.webp"
                  alt="GoGame wallet linking for local PKR payments"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 42vw, 190px"
                />
              </div>
              <figcaption>Wallet link</figcaption>
            </figure>
            <figure>
              <div className="home-shot-pair__frame">
                <Image
                  src="/feature/screenshots/transfer-in.webp"
                  alt="GoGame transfer in deposit modal in PKR"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 42vw, 190px"
                />
              </div>
              <figcaption>Transfer in</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* How to start */}
      <section className="home-band px-4 py-14 md:py-20">
        <div className="container mx-auto max-w-6xl relative z-[1]">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 items-start">
            <div>
              <p className="home-kicker mb-4">Quick start</p>
              <h2 className="home-display text-3xl md:text-5xl text-white mb-5">
                How to start with GoGame
              </h2>
              <figure className="home-shot-single home-shot-single--start mb-6">
                <div className="home-shot-single__frame">
                  <Image
                    src="/feature/screenshots/registration-bonus.webp"
                    alt="GoGame registration welcome bonus notification"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 200px, 240px"
                  />
                </div>
                <figcaption>Welcome credit</figcaption>
              </figure>
              <DownloadButton size="lg" label="DOWNLOAD GOGAME NOW" />
            </div>
            <ol className="home-steps">
              {startSteps.map((step) => (
                <li key={step} className="home-step">
                  <span className="home-step__num" aria-hidden="true" />
                  <span className="text-gray-300 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Login & Register screenshots */}
      <section className="px-4 py-14 md:py-20">
        <div className="container mx-auto max-w-6xl home-shot-section">
          <div>
            <p className="home-kicker mb-4">Account</p>
            <h2 className="home-display text-3xl md:text-5xl text-white mb-5">
              Login &amp; register
            </h2>
            <div className="space-y-4 text-base md:text-lg text-gray-300 leading-relaxed mb-6">
              <p>
                Create a GoGame account with your Pakistan <strong className="text-white">+92</strong>{' '}
                mobile number, set a password, then log in anytime. OTP and phone login keep the
                flow simple on Android.
              </p>
              <p>
                Never share your OTP, password, or wallet PIN. Full steps are in the{' '}
                <Link
                  href="/blog/create-gogame-account-and-login"
                  className="text-accent hover:underline font-semibold"
                >
                  account &amp; login guide
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="home-shot-pair">
            <figure>
              <div className="home-shot-pair__frame">
                <Image
                  src="/feature/screenshots/register.webp"
                  alt="GoGame register screen with Pakistan +92 phone number"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 42vw, 190px"
                />
              </div>
              <figcaption>Register</figcaption>
            </figure>
            <figure>
              <div className="home-shot-pair__frame">
                <Image
                  src="/feature/screenshots/login.webp"
                  alt="GoGame login screen with phone number and password"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 42vw, 190px"
                />
              </div>
              <figcaption>Login</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Deposit screenshots */}
      <section className="home-band px-4 py-14 md:py-20">
        <div className="container mx-auto max-w-6xl relative z-[1] home-shot-section home-shot-section--flip">
          <div className="home-shot-pair home-shot-pair--start order-2 lg:order-1">
            <figure>
              <div className="home-shot-pair__frame">
                <Image
                  src="/feature/screenshots/deposit-page.webp"
                  alt="GoGame deposit page with JazzCash QR and EasyPaisa QR"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 42vw, 190px"
                />
              </div>
              <figcaption>Deposit</figcaption>
            </figure>
            <figure>
              <div className="home-shot-pair__frame">
                <Image
                  src="/feature/screenshots/first-deposit-reward.webp"
                  alt="GoGame first deposit extra reward tiers"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 42vw, 190px"
                />
              </div>
              <figcaption>First deposit</figcaption>
            </figure>
          </div>
          <div className="order-1 lg:order-2">
            <p className="home-kicker mb-4">Deposit</p>
            <h2 className="home-display text-3xl md:text-5xl text-white mb-5">
              Deposit with JazzCash &amp; EasyPaisa
            </h2>
            <div className="space-y-4 text-base md:text-lg text-gray-300 leading-relaxed mb-6">
              <p>
                Open Deposit in GoGame, choose <strong className="text-white">JazzCash</strong> or{' '}
                <strong className="text-white">EasyPaisa</strong> QR, pay the exact amount, then
                submit your TID when the app asks.
              </p>
              <p>
                Confirm on-screen details before sending money. Never share your wallet PIN, and
                ignore anyone asking for a “release fee.”
              </p>
            </div>
            <Link
              href="/deposit-money-in-gogame"
              className="text-accent hover:underline font-semibold"
            >
              Full deposit guide →
            </Link>
          </div>
        </div>
      </section>

      {/* Withdrawal screenshots */}
      <section className="px-4 py-14 md:py-20">
        <div className="container mx-auto max-w-6xl home-shot-section">
          <div>
            <p className="home-kicker mb-4">Withdrawal</p>
            <h2 className="home-display text-3xl md:text-5xl text-white mb-5">
              Withdraw to your wallet
            </h2>
            <div className="space-y-4 text-base md:text-lg text-gray-300 leading-relaxed mb-6">
              <p>
                Request a withdrawal in GoGame, then add a receiving account in{' '}
                <strong className="text-white">your own name</strong> — JazzCash, EasyPaisa, or
                bank transfer.
              </p>
              <p>
                Finish bonus turnover first, submit once, and never pay a private “tax” to unlock
                your own funds.
              </p>
            </div>
            <Link
              href="/withdraw-money-from-gogame"
              className="text-accent hover:underline font-semibold"
            >
              Full withdraw guide →
            </Link>
          </div>
          <div className="home-shot-pair">
            <figure>
              <div className="home-shot-pair__frame">
                <Image
                  src="/feature/screenshots/withdrawal-request.webp"
                  alt="GoGame request withdrawal screen"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 42vw, 190px"
                />
              </div>
              <figcaption>Withdraw</figcaption>
            </figure>
            <figure>
              <div className="home-shot-pair__frame">
                <Image
                  src="/feature/screenshots/receiving-account.webp"
                  alt="GoGame receiving account for JazzCash EasyPaisa and bank"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 42vw, 190px"
                />
              </div>
              <figcaption>Receiving account</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Bonuses — editorial list + related screenshots */}
      <section className="home-band px-4 py-14 md:py-20">
        <div className="container mx-auto max-w-6xl relative z-[1]">
          <p className="home-kicker mb-4">Rewards</p>
          <h2 className="home-display text-3xl md:text-5xl text-white mb-3">
            Bonuses, check-in &amp; VIP
          </h2>
          <p className="text-gray-400 max-w-2xl mb-10">
            Bonuses are not free cash — wagering and expiry rules apply. Always read in-app terms.
          </p>
          <div className="home-shot-row mb-12">
            {[
              {
                src: '/feature/screenshots/check-in-reward.webp',
                alt: 'GoGame 7-day check-in reward popup',
                label: 'Check-in',
              },
              {
                src: '/feature/screenshots/free-bonus.webp',
                alt: 'GoGame free bonus invite progress',
                label: 'Invite bonus',
              },
              {
                src: '/feature/screenshots/lucky-draw.webp',
                alt: 'GoGame lucky draw wheel bonus',
                label: 'Lucky draw',
              },
              {
                src: '/feature/screenshots/vip-benefits.webp',
                alt: 'GoGame VIP exclusive benefits popup',
                label: 'VIP',
              },
            ].map((shot) => (
              <figure key={shot.src}>
                <div className="home-shot-row__frame">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 45vw, 200px"
                  />
                </div>
                <figcaption>{shot.label}</figcaption>
              </figure>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-x-12">
            {bonusItems.map((item) => (
              <article key={item.title} className="py-5 border-b border-accent/15">
                <h3 className="home-display text-lg md:text-xl text-accent mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed">{item.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-8">
            <Link
              href="/blog/gogame-welcome-bonus-guide"
              className="text-accent hover:underline font-semibold"
            >
              Full GoGame bonus &amp; VIP guide →
            </Link>
          </p>
        </div>
      </section>

      {screenshots.length > 0 && (
        <section className="py-14 md:py-20 overflow-hidden">
          <div className="container mx-auto px-4 mb-10">
            <p className="home-kicker mb-4 justify-center">Inside the app</p>
            <h2 className="home-display text-3xl md:text-5xl text-white text-center mb-3">
              GoGame screenshots
            </h2>
            <p className="text-gray-400 text-center max-w-2xl mx-auto">
              Lobby, deposit, withdraw, login, rewards, and support from the latest APK.
            </p>
          </div>
          <ScreenshotGallery shots={screenshots} />
        </section>
      )}

      {/* Features */}
      <section className="home-band px-4 py-14 md:py-20">
        <div className="container mx-auto max-w-6xl relative z-[1]">
          <p className="home-kicker mb-4">Features</p>
          <h2 className="home-display text-3xl md:text-5xl text-white mb-10">
            Top features of GoGame
          </h2>
          <div>
            {features.map((f, i) => (
              <article key={f.title} className="home-feature-row">
                <div className="home-display text-3xl text-accent/80">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="home-display text-xl md:text-2xl text-white">{f.title}</h3>
                <p className="text-gray-300 leading-relaxed">{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="px-4 py-14 md:py-20">
        <div className="container mx-auto max-w-6xl">
          <p className="home-kicker mb-4">Guides</p>
          <h2 className="home-display text-3xl md:text-5xl text-white mb-8">GoGame guides</h2>
          {[
            {
              href: '/download-gogame',
              title: 'Download APK',
              text: 'Install the latest GoGame build safely on Android.',
              img: '/feature/screenshots/download-app-popup.webp',
              alt: 'GoGame download app popup',
            },
            {
              href: '/deposit-money-in-gogame',
              title: 'Deposit Guide',
              text: 'Add funds with JazzCash or EasyPaisa step by step.',
              img: '/feature/screenshots/deposit-page.webp',
              alt: 'GoGame deposit page',
            },
            {
              href: '/withdraw-money-from-gogame',
              title: 'Withdraw Guide',
              text: 'Cash out winnings to your local wallet.',
              img: '/feature/screenshots/withdrawal-request.webp',
              alt: 'GoGame withdrawal request screen',
            },
          ].map((g) => (
            <Link key={g.href} href={g.href} className="home-link-panel">
              <div className="flex gap-4 items-center">
                <div className="home-guide-thumb relative">
                  <Image
                    src={g.img}
                    alt={g.alt}
                    fill
                    className="object-cover object-top"
                    sizes="56px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                    <h3 className="home-display text-xl md:text-2xl text-white">{g.title}</h3>
                    <span className="text-accent text-sm tracking-widest uppercase">Open →</span>
                  </div>
                  <p className="text-gray-400 text-sm mt-1">{g.text}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Pros / cons */}
      <section className="home-band px-4 py-14 md:py-20">
        <div className="container mx-auto max-w-6xl relative z-[1]">
          <p className="home-kicker mb-4">Balance</p>
          <h2 className="home-display text-3xl md:text-5xl text-white mb-10">
            GoGame pros &amp; cons
          </h2>
          <div className="grid md:grid-cols-2 gap-10 md:gap-16">
            <div>
              <h3 className="home-display text-2xl text-accent mb-5">Pros</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="border-b border-white/8 pb-3">
                  Virtual casino, live games, and sports betting in one app
                </li>
                <li className="border-b border-white/8 pb-3">
                  JazzCash, EasyPaisa, and bank wallet flows for Pakistan
                </li>
                <li className="border-b border-white/8 pb-3">
                  Welcome credit, check-in, VIP, and invite campaigns
                </li>
                <li className="border-b border-white/8 pb-3">
                  Lightweight APK and OTP phone registration
                </li>
                <li className="border-b border-white/8 pb-3">
                  In-app Help Center &amp; Message Center for payment questions
                </li>
              </ul>
            </div>
            <div>
              <h3 className="home-display text-2xl text-white/70 mb-5">Cons</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="border-b border-white/8 pb-3">
                  Real-money play always risks financial loss
                </li>
                <li className="border-b border-white/8 pb-3">
                  Bonuses usually carry wagering and expiry rules
                </li>
                <li className="border-b border-white/8 pb-3">
                  Features and payment options can change by version
                </li>
                <li className="border-b border-white/8 pb-3">
                  Withdrawal speed depends on verification and rules
                </li>
                <li className="border-b border-white/8 pb-3">
                  APKs from random sites may be fake or unsafe
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Responsible */}
      <section className="px-4 py-14 md:py-20">
        <div className="container mx-auto max-w-6xl home-shot-section">
          <div>
            <p className="home-kicker mb-4">18+</p>
            <h2 className="home-display text-3xl md:text-5xl text-white mb-4">
              Responsible fun &amp; safety
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Protect your personal and financial information so you can focus on entertainment —
              not stress. Use in-app Message Center for payment questions — never share OTP or PIN.
            </p>
            <ul className="space-y-4 text-gray-300 mb-6">
              {safetyTips.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent mt-1">●</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/blog/is-gogame-safe-legal-pakistan"
              className="text-accent hover:underline font-semibold"
            >
              Is GoGame safe &amp; legal in Pakistan? →
            </Link>
          </div>
          <figure className="home-shot-single">
            <div className="home-shot-single__frame">
              <Image
                src="/feature/screenshots/message-center.webp"
                alt="GoGame Message Center support and help screen"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 200px, 240px"
              />
            </div>
            <figcaption>Message Center</figcaption>
          </figure>
        </div>
      </section>

      {/* FAQ */}
      <section className="home-band px-4 py-14 md:py-20 overflow-visible">
        <div className="container mx-auto max-w-3xl overflow-visible relative z-[1]">
          <p className="home-kicker mb-4 justify-center">FAQ</p>
          <h2 className="home-display text-3xl md:text-5xl text-white text-center mb-10">
            Frequently asked questions
          </h2>
          <FaqList faqs={faqs} />
          <p className="text-center text-gray-500 text-sm mt-8">
            Need help? Visit{' '}
            <Link href="/contact-us" className="text-accent hover:underline">
              Contact Us
            </Link>{' '}
            or use the in-app Message Center / Help Center.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative px-4 py-16 md:py-24 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(168,230,58,0.18), transparent 55%)',
          }}
        />
        <div className="container mx-auto max-w-3xl text-center relative">
          <h2 className="home-display text-4xl md:text-6xl text-white mb-5">
            Start your GoGame journey
          </h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Casino games, live tables, and sports betting via {SITE_DOMAIN} — play responsibly,
            18+ only.
          </p>
          <DownloadButton size="lg" label="DOWNLOAD GOGAME APK" />
        </div>
      </section>
    </>
  );
}
