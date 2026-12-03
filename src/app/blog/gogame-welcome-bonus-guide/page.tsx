import type { Metadata } from 'next';
import Link from 'next/link';
import BlogArticle, { Callout, Figure, TableWrap } from '@/components/BlogArticle';
import BlogPostSchema from '@/components/BlogPostSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import DownloadButton from '@/components/DownloadButton';
import HowToSchema from '@/components/HowToSchema';
import { BRAND_NAME, SITE_URL } from '@/lib/constants';

const SLUG = 'gogame-welcome-bonus-guide';
const PAGE_URL = `${SITE_URL}/blog/${SLUG}`;
const TITLE = 'GoGame Welcome Bonus Guide: 7-Day Check-In, First Deposit, VIP & Referral';
const DESCRIPTION =
  'Understand the GoGame welcome bonus: 7-day check-in login streak, first deposit bonus tiers, VIP, invite/referral rewards and wagering rules, explained for Pakistan.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'GoGame bonus',
    'GoGame welcome bonus',
    'GoGame 7 day check-in',
    'GoGame first deposit bonus',
    'GoGame VIP',
    'GoGame referral code',
    'Go Game invite',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    type: 'article',
    images: [{ url: `${SITE_URL}/feature/screenshots/first-deposit-reward.webp`, alt: 'GoGame bonus page' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const steps = [
  {
    name: 'Register and log in',
    text: 'Create your account with a +92 phone number and OTP, then log in. Enter an invite code during sign-up if you have one.',
  },
  {
    name: 'Open the Bonus / Promotions page',
    text: 'From the lobby, open the bonus or activity center to see which rewards are available to you.',
  },
  {
    name: 'Claim the daily check-in',
    text: 'Tap Check-in each day for 7 days. Missing a day can reset the streak, so set a reminder.',
  },
  {
    name: 'Read first deposit terms before depositing',
    text: 'Check the first deposit tiers, minimums and turnover requirements, then deposit only an amount you can afford.',
  },
  {
    name: 'Track turnover before withdrawing',
    text: 'Monitor wagering progress in the app so bonus conditions are complete before you request a withdrawal.',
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
        image={`${SITE_URL}/feature/screenshots/first-deposit-reward.webp`}
        omitBreadcrumb
      />
      <HowToSchema
        name="How to claim GoGame welcome bonus and daily check-in rewards"
        description={DESCRIPTION}
        url={PAGE_URL}
        totalTime="PT10M"
        image={`${SITE_URL}/feature/screenshots/first-deposit-reward.webp`}
        steps={steps}
      />
      <BlogArticle
        title="GoGame Welcome Bonus Guide"
        subtitle="How the 7-day check-in, first deposit tiers, VIP and referral rewards work, and the wagering rules that decide whether a bonus is worth it."
        heroImage="/feature/screenshots/first-deposit-reward.webp"
        heroAlt="GoGame bonus and rewards page"
        readTime="11 min read"
        published="November 2026"
        related={[
          { href: '/blog/gogame-deposit-jazzcash-easypaisa-guide', label: 'Deposit guide (TID steps)' },
          { href: '/blog/gogame-withdraw-money-guide', label: 'Withdraw guide' },
          { href: '/deposit-money-in-gogame', label: 'Deposit money in GoGame' },
          { href: '/blog/create-gogame-account-and-login', label: 'Create account & login' },
          { href: '/download-gogame', label: 'Download GoGame' },
          { href: '/contact-us', label: 'Contact support' },
        ]}
      >
        <p>
          Bonuses are the first thing new users look for, and the most common source of confusion later. This
          guide explains the main reward types you will see in {BRAND_NAME}, how to claim them in the right
          order, and how to read the fine print so you do not end up with locked balances.
        </p>
        <Callout title="Terms can change" tone="warning">
          <p>
            Bonus amounts, tiers, dates and turnover rules are set by the app and can change at any time. Use
            this guide to understand <em>how</em> bonuses work, and always confirm the exact numbers on the
            in-app promotion pages before you deposit.
          </p>
        </Callout>

        <div className="my-8">
          <DownloadButton label="OPEN GOGAME & CLAIM" />
        </div>

        <h2>Reward types at a glance</h2>
        <TableWrap>
          <table>
            <thead>
              <tr>
                <th>Reward</th>
                <th>How you get it</th>
                <th>Watch out for</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Welcome reward</td>
                <td>Register and verify your phone</td>
                <td>Eligibility and expiry dates</td>
              </tr>
              <tr>
                <td>7-day check-in</td>
                <td>Log in and claim daily for a week</td>
                <td>Missing a day may reset the streak</td>
              </tr>
              <tr>
                <td>First deposit bonus</td>
                <td>Make your first deposit at a qualifying tier</td>
                <td>Minimum amount and turnover requirement</td>
              </tr>
              <tr>
                <td>VIP rewards</td>
                <td>Progress through VIP levels</td>
                <td>Do not overspend chasing levels</td>
              </tr>
              <tr>
                <td>Invite / referral</td>
                <td>Friends join with your code</td>
                <td>Valid, genuine referrals only</td>
              </tr>
            </tbody>
          </table>
        </TableWrap>

        <h2>1. Welcome reward after registration</h2>
        <p>
          Once your account is created with a +92 number and OTP, check the Message Center and bonus page for
          a welcome reward. Recent GoGame APK registrations have credited around <strong>50 PKR</strong> on
          signup and advertised a <strong>20% first-deposit bonus</strong> when the campaign is live. The
          sign-up process is explained in our{' '}
          <Link href="/blog/create-gogame-account-and-login">account creation guide</Link>. Claim promptly,
          since some rewards expire.
        </p>
        <Figure
          src="/feature/screenshots/registration-bonus.webp"
          alt="GoGame successful registration welcome bonus notification"
          caption="Registration notification showing welcome credit and first-deposit percentage."
        />
        <Figure
          src="/feature/screenshots/first-deposit-reward.webp"
          alt="GoGame promo center"
          caption="The promo / bonus center lists active rewards."
        />

        <h2>2. The 7-day check-in (login streak)</h2>
        <p>
          The 7-day check-in rewards you for logging in on consecutive days. Lobby banners often promote
          “Round” check-in pots when the streak event is rebooted. Open the app once a day, tap{' '}
          <em>Check-in</em>, and the daily reward rises as the streak continues.
        </p>
        <Figure
          src="/feature/screenshots/check-in-reward.webp"
          alt="GoGame 7-day check-in streak promotion"
          caption="Check-in streak promotions appear as lobby pop-ups when active."
        />
        <ul>
          <li>Claim at roughly the same time each day and set a phone reminder.</li>
          <li>Check whether the reset happens at midnight Pakistan time or at another server time.</li>
          <li>Read whether rewards are cash balance or bonus balance with turnover.</li>
          <li>Do not deposit just to keep a streak going; the check-in works without spending.</li>
        </ul>

        <h2>3. First deposit bonus tiers</h2>
        <p>
          The first deposit bonus is typically tiered: the larger your first qualifying deposit, the higher
          the reward percentage or fixed amount. This is where players can get into trouble by depositing
          more than planned to reach a higher tier.
        </p>
        <Figure
          src="/feature/screenshots/first-deposit-reward.webp"
          alt="GoGame first deposit bonus tiers"
          caption="First deposit tiers shown in the promotions page."
        />
        <h3>How to evaluate a tier</h3>
        <ol>
          <li><strong>Minimum deposit:</strong> is it an amount you are comfortable with?</li>
          <li><strong>Bonus value:</strong> is it a percentage or a fixed PKR amount, and is there a cap?</li>
          <li><strong>Turnover:</strong> how many times must the deposit and/or bonus be wagered?</li>
          <li><strong>Game weighting:</strong> do all games count equally toward turnover?</li>
          <li><strong>Time limit:</strong> how many days until the bonus or turnover expires?</li>
          <li><strong>Withdrawal rules:</strong> is there a maximum withdrawable amount from bonus winnings?</li>
        </ol>
        <p>
          If you are unsure, pick the lowest tier or skip the bonus. A smaller deposit with clear conditions
          is better than a bigger one with terms you do not understand. How deposits work, including the{' '}
          <strong>TID</strong>, is covered in the{' '}
          <Link href="/blog/gogame-deposit-jazzcash-easypaisa-guide">deposit guide</Link>.
        </p>

        <h2>Wagering (turnover) rules explained</h2>
        <p>
          Wagering means you must play a certain total amount before bonus-related balance becomes
          withdrawable. For example, a 5x turnover on a PKR 1,000 amount means PKR 5,000 of total bets. This is
          only an illustration and not a promise of any actual rule in the app.
        </p>
        <ul>
          <li>Wagering progress is usually visible in the app. Check it before you request a payout.</li>
          <li>Withdrawing early can cancel the bonus or trigger rejections.</li>
          <li>Turnover is not a profit target; losing is part of the game.</li>
        </ul>
        <p>
          More on payouts in the <Link href="/blog/gogame-withdraw-money-guide">withdraw guide</Link>.
        </p>

        <h2>4. VIP levels</h2>
        <p>
          The VIP system rewards activity with levels that may unlock benefits such as bonuses, higher limits
          or special offers. Check the VIP page for current requirements, and remember that levels are a
          marketing mechanism, not a reason to increase spending.
        </p>
        <Figure
          src="/feature/screenshots/vip-benefits.webp"
          alt="GoGame VIP levels and benefits"
          caption="VIP levels and benefits."
        />

        <h2>5. Invite and referral rewards</h2>
        <p>
          Many players ask how to use a <strong>referral or invite code</strong>. The usual flow is:
        </p>
        <ol>
          <li>Find your own invite code or link in the app&rsquo;s invite / share page.</li>
          <li>Share it only with friends who are 18+ and genuinely interested.</li>
          <li>The friend enters your code at registration.</li>
          <li>Rewards appear after the friend meets the stated conditions (such as a first deposit).</li>
        </ol>
        <p>
          Do not create fake accounts to farm referrals; multiple accounts can lead to rewards being cancelled
          and accounts being restricted. Never pressure people to play.
        </p>

        <h2>Where to track your rewards</h2>
        <p>
          The in-app Message Center lists official notices, reward status and support replies. Make a habit of
          checking it after claiming anything.
        </p>
        <Figure
          src="/feature/screenshots/message-center.webp"
          alt="GoGame Message Center showing reward notices"
          caption="Check Message Center for reward notices."
        />

        <h2>Bonus mistakes to avoid</h2>
        <ul>
          <li>Depositing more than you can afford to reach a higher tier.</li>
          <li>Ignoring turnover terms and then being surprised at withdrawal.</li>
          <li>Letting the 7-day streak lapse and giving up rewards.</li>
          <li>Trusting &ldquo;bonus agents&rdquo; who ask for OTPs, PINs or &ldquo;activation fees&rdquo;.</li>
          <li>Believing any promise of guaranteed profit.</li>
        </ul>

        <Callout title="Scam warning" tone="warning">
          <p>
            Real bonuses are credited inside the app. No one needs your OTP, PIN or password to give you a
            bonus, and you never pay a &ldquo;release fee&rdquo; or &ldquo;activation fee&rdquo; to unlock one.
          </p>
        </Callout>

        <h2>Responsible play</h2>
        <p>
          18+ only. Bonuses are marketing, not free money. Set a budget before you claim anything, take
          breaks, and stop if play stops being fun. Never chase losses.
        </p>

        <h2>FAQ</h2>
        <h3>Do I need to deposit to get the welcome reward?</h3>
        <p>That depends on the offer; the in-app promotion page states the requirement.</p>
        <h3>What happens if I miss a check-in day?</h3>
        <p>The streak may reset to day 1. Check the rules shown on the check-in page.</p>
        <h3>Can I claim more than one first deposit bonus?</h3>
        <p>Typically it applies to the first qualifying deposit only; confirm in the app.</p>
        <h3>Where can I share the referral code?</h3>
        <p>
          Tap Referral in the lobby. Your exclusive QR code and referral link are at the bottom — save the
          image and share it with friends who are 18+.
        </p>
        <h3>How to become an agent?</h3>
        <p>
          Scan the QR code or open the referral link in a browser. Download the game and register, then use
          your exclusive QR code or referral link to invite others.
        </p>
        <h3>How is Performance calculated?</h3>
        <p>
          Performance refers to a player&rsquo;s valid bets in the game. For example, if you referred 1 player
          and they have 1000 valid bets, that contributes 1000 Performance to you.
        </p>
        <h3>Where can I check my Performance level?</h3>
        <p>
          Go to Referral and open Performance to check your Performance level. You can also open My Commission
          to see collectable commissions and settlement history.
        </p>
        <h3>Is a bonus worth it?</h3>
        <p>
          Only if you understand the turnover terms and the deposit is an amount you are comfortable losing.
          If not, skip it.
        </p>
      </BlogArticle>
    </>
  );
}
