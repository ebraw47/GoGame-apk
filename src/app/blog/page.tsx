import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { BRAND_NAME, SITE_URL } from '@/lib/constants';

const TITLE = 'GoGame Blog: Guides, Reviews & Payment Help for Pakistan (2026)';
const DESCRIPTION =
  'GoGame blog for Pakistan: APK download, account & login, JazzCash/EasyPaisa deposit with TID, withdrawals, welcome bonus, app review, safety and responsible 18+ play.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'GoGame blog',
    'GoGame guide',
    'GoGame review',
    'GoGame deposit guide',
    'GoGame withdraw guide',
    'GoGame bonus',
    'Go Game Pakistan 2026',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/blog`,
    siteName: BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [{ url: `${SITE_URL}/feature/screenshots/homepage-mobile.webp`, width: 1200, height: 630, alt: 'GoGame Blog' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const posts = [
  {
    slug: 'gogame-app-review-2026',
    title: 'GoGame App Review 2026',
    description:
      'Honest review of features, PKR payments, bonuses, VIP, support, pros and cons for Pakistani Android users.',
    readTime: '12 min read',
    img: '/feature/screenshots/homepage-mobile.webp',
    featured: true,
  },
  {
    slug: 'how-to-download-install-gogame-apk-pakistan',
    title: 'How to Download & Install GoGame APK in Pakistan',
    description: 'Official link, unknown sources, step-by-step install and fixes for common errors.',
    readTime: '9 min read',
    img: '/feature/screenshots/download-app-popup.webp',
    featured: false,
  },
  {
    slug: 'create-gogame-account-and-login',
    title: 'How to Create a GoGame Account and Login',
    description: 'Register with your +92 number and OTP, set a password and solve login problems.',
    readTime: '6 min read',
    img: '/feature/screenshots/register.webp',
    featured: false,
  },
  {
    slug: 'gogame-deposit-jazzcash-easypaisa-guide',
    title: 'GoGame Deposit Guide: JazzCash, EasyPaisa & TID',
    description: 'QR scan, Transaction ID (TID) steps, deposit timing and delayed-credit fixes.',
    readTime: '10 min read',
    img: '/feature/screenshots/deposit-page.webp',
    featured: false,
  },
  {
    slug: 'gogame-withdraw-money-guide',
    title: 'GoGame Withdraw Money Guide',
    description: 'Cash out to JazzCash, EasyPaisa or bank, plus why withdrawals fail and how to avoid scams.',
    readTime: '10 min read',
    img: '/feature/screenshots/withdrawal-request.webp',
    featured: false,
  },
  {
    slug: 'gogame-welcome-bonus-guide',
    title: 'GoGame Welcome Bonus, 7-Day Check-In, VIP & Referral Guide',
    description: 'First deposit tiers, login streak, VIP, invite rewards and wagering rules explained.',
    readTime: '11 min read',
    img: '/feature/screenshots/first-deposit-reward.webp',
    featured: false,
  },
  {
    slug: 'is-gogame-safe-legal-pakistan',
    title: 'Is GoGame Safe and Legal in Pakistan?',
    description: 'Fake app and scam warnings, honest legal context and responsible 18+ play.',
    readTime: '11 min read',
    img: '/feature/screenshots/message-center.webp',
    featured: false,
  },
  {
    slug: 'how-to-use-gogame-app-pakistan-guide',
    title: 'How to Use GoGame App in Pakistan: Beginner Guide',
    description: 'End-to-end walkthrough: download, register, deposit, rewards, support and withdraw.',
    readTime: '13 min read',
    img: '/feature/screenshots/homepage-mobile.webp',
    featured: false,
  },
] as const;

const quickGuides = [
  {
    href: '/download-gogame',
    title: 'Download APK',
    text: 'Install the latest GoGame build on Android.',
    img: '/feature/screenshots/download-app-popup.webp',
  },
  {
    href: '/deposit-money-in-gogame',
    title: 'Deposit Guide',
    text: 'Add PKR with JazzCash or EasyPaisa.',
    img: '/feature/screenshots/deposit-page.webp',
  },
  {
    href: '/withdraw-money-from-gogame',
    title: 'Withdraw Guide',
    text: 'Cash out to your own wallet or bank.',
    img: '/feature/screenshots/withdrawal-request.webp',
  },
] as const;

export default function Blog() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Blog', url: `${SITE_URL}/blog` },
        ]}
      />
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-accent">{BRAND_NAME} Blog</h1>
        <p className="text-gray-300 mb-4 text-lg max-w-3xl">
          Guides, payment help and responsible gaming tips for {BRAND_NAME} players in Pakistan: JazzCash,
          EasyPaisa, bank transfer, PKR and +92 OTP sign-up.
        </p>
        <p className="text-sm text-gray-500 mb-10">
          18+ only. Entertainment purposes. Never share your OTP or PIN, and never pay a &ldquo;release
          fee&rdquo;. See also our{' '}
          <Link href="/blog/is-gogame-safe-legal-pakistan" className="text-accent hover:underline">
            safety and legality guide
          </Link>
          .
        </p>

        <section className="mb-14">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Quick Guides</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {quickGuides.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="bg-primary rounded-xl overflow-hidden border border-gray-800 hover:border-accent group block"
              >
                <Image
                  src={g.img}
                  alt={`${g.title} - ${BRAND_NAME}`}
                  width={720}
                  height={1280}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-48 object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <div className="p-5">
                  <h3 className="text-xl font-bold text-accent mb-2 group-hover:underline">{g.title}</h3>
                  <p className="text-gray-300 text-sm">{g.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className={`bg-secondary rounded-lg overflow-hidden hover:shadow-lg transition-all border-2 flex flex-col ${
                post.featured ? 'border-[#FFA500]' : 'border-gray-700 hover:border-accent'
              }`}
            >
              <Link href={`/blog/${post.slug}`} aria-label={post.title}>
                <Image
                  src={post.img}
                  alt={post.title}
                  width={720}
                  height={1280}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-44 object-cover object-top"
                />
              </Link>
              <div className="px-6 py-6 flex flex-col flex-1">
                {post.featured && (
                  <div className="inline-block self-start bg-[#FFA500] text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                    FEATURED
                  </div>
                )}
                <h3 className="text-xl font-bold mb-3 text-white">{post.title}</h3>
                <p className="text-gray-300 mb-4 flex-1">{post.description}</p>
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                  <span>November 2026</span>
                  <span>&bull;</span>
                  <span>{post.readTime}</span>
                </div>
                <Link href={`/blog/${post.slug}`} className="text-accent hover:underline font-semibold">
                  Read More &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-12 text-gray-400">
          Need help? Visit the <Link href="/contact-us" className="text-accent hover:underline">contact page</Link>{' '}
          or see <Link href="/gogame-for-pc" className="text-accent hover:underline">GoGame for PC</Link>.
        </p>
      </div>
    </>
  );
}
