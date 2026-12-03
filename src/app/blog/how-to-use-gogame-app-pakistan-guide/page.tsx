import type { Metadata } from 'next';
import Link from 'next/link';
import BlogArticle, { Callout, Figure } from '@/components/BlogArticle';
import BlogPostSchema from '@/components/BlogPostSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import DownloadButton from '@/components/DownloadButton';
import HowToSchema from '@/components/HowToSchema';
import { APP_OS, APP_SIZE, BRAND_NAME, SITE_URL } from '@/lib/constants';

const SLUG = 'how-to-use-gogame-app-pakistan-guide';
const PAGE_URL = `${SITE_URL}/blog/${SLUG}`;
const TITLE = 'How to Use GoGame App in Pakistan: Complete Beginner Guide';
const DESCRIPTION =
  'Complete GoGame beginner guide for Pakistan: download, register with +92 OTP, deposit with JazzCash/EasyPaisa, claim bonuses, use Message Center, withdraw and play responsibly 18+.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'how to use GoGame',
    'GoGame beginner guide',
    'GoGame app Pakistan',
    'Go Game how to play',
    'GoGame tutorial',
    'GoGame Message Center',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    type: 'article',
    images: [{ url: `${SITE_URL}/feature/screenshots/homepage-mobile.webp`, alt: 'GoGame lobby' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const steps = [
  {
    name: 'Download and install the app',
    text: `Download the official Android APK (about ${APP_SIZE}, ${APP_OS}) from the official page and install it after allowing unknown sources once.`,
  },
  {
    name: 'Register with your +92 number',
    text: 'Enter your Pakistani number, request an OTP, set a password and optionally add an invite code.',
  },
  {
    name: 'Explore the lobby and claim free rewards',
    text: 'Check the lobby, Message Center and bonus page. Claim the welcome reward and start the 7-day check-in.',
  },
  {
    name: 'Deposit a small amount if you choose to play',
    text: 'Use JazzCash, EasyPaisa or bank transfer in PKR, scan the QR or send the exact amount, then submit the TID.',
  },
  {
    name: 'Play with a budget and time limit',
    text: 'Set a spending limit and session timer before you start. Stop when the limit is reached.',
  },
  {
    name: 'Withdraw to your own wallet',
    text: 'Open Withdraw, choose JazzCash/EasyPaisa/bank in your own name, enter the amount and submit once.',
  },
];

export default function Page() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Blog', url: `${SITE_URL}/blog` },
          { name: TITLE, url: PAGE_URL },
        ]}
      />
      <BlogPostSchema
        title={TITLE}
        description={DESCRIPTION}
        slug={SLUG}
        datePublished="2026-11-26"
        image={`${SITE_URL}/feature/screenshots/homepage-mobile.webp`}
        omitBreadcrumb
      />
      <HowToSchema
        name="How to use the GoGame app in Pakistan"
        description={DESCRIPTION}
        url={PAGE_URL}
        totalTime="PT15M"
        image={`${SITE_URL}/feature/screenshots/homepage-mobile.webp`}
        steps={steps}
      />
      <BlogArticle
        title="How to Use GoGame App in Pakistan: Beginner Guide"
        subtitle="From download to withdrawal: register, deposit, claim rewards, get support and stay in control, all in one walkthrough."
        heroImage="/feature/screenshots/homepage-mobile.webp"
        heroAlt="GoGame lobby screenshot for the beginner guide"
        readTime="13 min read"
        published="November 2026"
        related={[
          { href: '/download-gogame', label: 'Download GoGame' },
          { href: '/blog/how-to-download-install-gogame-apk-pakistan', label: 'APK install guide' },
          { href: '/blog/create-gogame-account-and-login', label: 'Create account & login' },
          { href: '/blog/gogame-deposit-jazzcash-easypaisa-guide', label: 'Deposit guide' },
          { href: '/blog/gogame-withdraw-money-guide', label: 'Withdraw guide' },
          { href: '/blog/gogame-welcome-bonus-guide', label: 'Welcome bonus guide' },
          { href: '/blog/gogame-app-review-2026', label: 'App review 2026' },
          { href: '/gogame-for-pc', label: 'GoGame for PC' },
        ]}
      >
        <p>
          New to {BRAND_NAME}? This guide puts the whole journey in one place so you always know the next
          step. You will see how to install the app, register with a Pakistani number, find your way around the
          lobby, add PKR with JazzCash or EasyPaisa, claim rewards, ask for help and cash out. Each section
          links to a deeper guide when you need more detail.
        </p>

        <div className="my-8">
          <DownloadButton label="DOWNLOAD GOGAME" />
        </div>

        <h2>The big picture in six steps</h2>
        <ol>
          <li>Download and install the Android app ({APP_SIZE}, {APP_OS}).</li>
          <li>Register with your +92 number and OTP.</li>
          <li>Explore the lobby and claim free rewards.</li>
          <li>Deposit only if you want to play with real PKR.</li>
          <li>Play within a budget and time limit.</li>
          <li>Withdraw to your own JazzCash, EasyPaisa or bank account.</li>
        </ol>

        <h2>Step 1: download and install</h2>
        <p>
          Use the <Link href="/download-gogame">official download page</Link> and follow our{' '}
          <Link href="/blog/how-to-download-install-gogame-apk-pakistan">install walkthrough</Link>. Allow
          installs from your browser once, install, then turn the permission off. If your phone is too old or
          you prefer a big screen, see <Link href="/gogame-for-pc">GoGame for PC</Link>.
        </p>

        <h2>Step 2: register and log in</h2>
        <p>
          Tap Register, choose +92, type your number without the leading zero, request the OTP, enter it and
          set a strong password. Add an invite code if a friend referred you. The{' '}
          <Link href="/blog/create-gogame-account-and-login">account guide</Link> handles OTP delays and
          password recovery.
        </p>
        <Figure
          src="/feature/screenshots/register.webp"
          alt="GoGame register screen"
          caption="Registration with phone and OTP."
        />
        <Figure
          src="/feature/screenshots/login.webp"
          alt="GoGame login screen"
          caption="Log in with your number and password."
        />
        <Callout title="Never share your OTP or PIN" tone="warning">
          <p>
            Not with agents, not with &ldquo;support&rdquo; on WhatsApp, not with friends. Your OTP, password
            and wallet PIN are for you alone.
          </p>
        </Callout>

        <h2>Step 3: learn the lobby</h2>
        <p>
          After login you will land in the lobby. Typical areas you will find:
        </p>
        <ul>
          <li><strong>Banners and activities:</strong> promotions, check-in and bonus events.</li>
          <li><strong>Game categories:</strong> browse and pick what you enjoy.</li>
          <li><strong>Wallet:</strong> deposit, withdraw and see your balance.</li>
          <li><strong>Profile and VIP:</strong> account details, level and benefits.</li>
          <li><strong>Message Center:</strong> official notices and support replies.</li>
        </ul>
        <Figure
          src="/feature/screenshots/homepage-mobile.webp"
          alt="GoGame lobby overview"
          caption="Lobby overview."
        />

        <h2>Step 4: claim free rewards first</h2>
        <p>
          Before depositing, check the bonus page. You may find a welcome reward and the{' '}
          <strong>7-day check-in</strong> where you claim a reward each day. Claiming costs nothing, and it is
          a good way to explore the app without spending. Learn the rules in the{' '}
          <Link href="/blog/gogame-welcome-bonus-guide">welcome bonus guide</Link>.
        </p>
        <Figure
          src="/feature/screenshots/check-in-reward.webp"
          alt="GoGame bonus page"
          caption="Rewards and activities."
        />

        <h2>Step 5: deposit (optional) with JazzCash or EasyPaisa</h2>
        <p>
          If you decide to play with real money, start small. Open Deposit, choose JazzCash, EasyPaisa or bank
          transfer, scan the QR or send the exact PKR amount, then copy the <strong>TID</strong> from your
          wallet receipt and submit it in the app. Full screenshots and troubleshooting are in the{' '}
          <Link href="/blog/gogame-deposit-jazzcash-easypaisa-guide">deposit guide</Link>, and the{' '}
          <Link href="/deposit-money-in-gogame">deposit page</Link> has a short version.
        </p>
        <Figure
          src="/feature/screenshots/deposit-page.webp"
          alt="GoGame deposit screen"
          caption="Deposit in PKR — open the deposit guide for JazzCash / EasyPaisa screens."
        />

        <h2>Step 6: play smart and stay in control</h2>
        <ul>
          <li><strong>Set a budget</strong> before you open any game, and stick to it.</li>
          <li><strong>Set a timer</strong> for each session and take breaks.</li>
          <li><strong>Learn the rules</strong> of a game on low stakes before raising them.</li>
          <li><strong>Never chase losses</strong> or deposit again to &ldquo;win it back&rdquo;.</li>
          <li><strong>Do not borrow</strong> to play.</li>
          <li><strong>Remember:</strong> results are uncertain. This is entertainment, not a job.</li>
        </ul>

        <h2>Step 7: get VIP perks and invite friends (optional)</h2>
        <p>
          The VIP page shows levels and benefits, and the invite page gives you a code to share with friends
          who are 18+. Both are optional, and neither is a reason to spend more. See the{' '}
          <Link href="/blog/gogame-app-review-2026">review</Link> for our take.
        </p>
        <Figure
          src="/feature/screenshots/vip-benefits.webp"
          alt="GoGame VIP page"
          caption="VIP levels."
        />

        <h2>Step 8: use Message Center and support</h2>
        <p>
          If something goes wrong (a delayed deposit, a pending withdrawal, an unclear bonus), open the{' '}
          <strong>Message Center</strong> first. You can also email{' '}
          <Link href="/contact-us">Contact Us</Link> or use our{' '}
          <Link href="/contact-us">contact page</Link>. Always include your registered number, the TID or
          reference, the amount, the time and a screenshot, but never your password or OTP.
        </p>
        <Figure
          src="/feature/screenshots/message-center.webp"
          alt="GoGame Message Center"
          caption="Message Center for notices and support."
        />

        <h2>Step 9: withdraw</h2>
        <p>
          When you want to cash out, open Withdraw, select JazzCash, EasyPaisa or bank (in your own name),
          enter the amount and submit once. Finish any bonus turnover first. The{' '}
          <Link href="/blog/gogame-withdraw-money-guide">withdraw guide</Link> covers timing, failures and
          support, and the <Link href="/withdraw-money-from-gogame">withdrawal page</Link> has the quick
          steps.
        </p>
        <Figure
          src="/feature/screenshots/withdrawal-request.webp"
          alt="GoGame withdraw screen"
          caption="Withdraw to your own wallet."
        />

        <Callout title="No release fee, ever" tone="warning">
          <p>
            No one needs a &ldquo;release fee&rdquo;, &ldquo;tax&rdquo; or &ldquo;unlock deposit&rdquo; to
            give you your own withdrawal. If someone asks, it is a scam.
          </p>
        </Callout>

        <h2>Is GoGame safe and legal?</h2>
        <p>
          Apps like this sit in a complicated legal area in Pakistan, and we cannot call anything
          &ldquo;100% legal&rdquo;. Read our honest{' '}
          <Link href="/blog/is-gogame-safe-legal-pakistan">safety and legality guide</Link> before you decide
          whether to play, and only play if you are 18 or older.
        </p>

        <h2>Beginner mistakes to avoid</h2>
        <ul>
          <li>Installing from unofficial links or &ldquo;mod&rdquo; APKs.</li>
          <li>Sharing OTPs or PINs with &ldquo;helpers&rdquo;.</li>
          <li>Paying the wrong QR or account instead of the one in the app.</li>
          <li>Submitting the wrong or incomplete TID.</li>
          <li>Ignoring bonus turnover conditions.</li>
          <li>Depositing more than planned to reach a higher bonus tier.</li>
          <li>Withdrawing to someone else&rsquo;s wallet.</li>
        </ul>

        <h2>FAQ</h2>
        <h3>Is GoGame free to download?</h3>
        <p>Yes, installing is free. Real-money play is optional and 18+.</p>
        <h3>Do I need a Pakistani SIM?</h3>
        <p>Registration uses a +92 number with OTP verification.</p>
        <h3>Which payment methods work?</h3>
        <p>JazzCash, EasyPaisa and bank transfer in PKR; availability is shown in the app.</p>
        <h3>How do I contact support?</h3>
        <p>
          Message Center in the app, or <Link href="/contact-us">Contact Us</Link>.
        </p>
      </BlogArticle>
    </>
  );
}
