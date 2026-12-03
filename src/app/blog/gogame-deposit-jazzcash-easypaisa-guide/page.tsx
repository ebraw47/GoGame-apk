import type { Metadata } from 'next';
import Link from 'next/link';
import BlogArticle, { Callout, Figure, TableWrap } from '@/components/BlogArticle';
import BlogPostSchema from '@/components/BlogPostSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import DownloadButton from '@/components/DownloadButton';
import HowToSchema from '@/components/HowToSchema';
import { BRAND_NAME, SITE_URL } from '@/lib/constants';

const SLUG = 'gogame-deposit-jazzcash-easypaisa-guide';
const PAGE_URL = `${SITE_URL}/blog/${SLUG}`;
const TITLE = 'GoGame Deposit Guide: JazzCash, EasyPaisa & TID (2026)';
const DESCRIPTION =
  'How to deposit in GoGame with JazzCash, EasyPaisa or bank transfer in PKR. QR scan, Transaction ID (TID) steps, delayed credit fixes and deposit safety tips for Pakistan.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'GoGame deposit',
    'GoGame JazzCash deposit',
    'GoGame EasyPaisa deposit',
    'GoGame TID',
    'GoGame recharge',
    'GoGame deposit not received',
    'Go Game add money Pakistan',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    type: 'article',
    images: [{ url: `${SITE_URL}/feature/screenshots/deposit-page.webp`, alt: 'GoGame deposit screen' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const steps = [
  {
    name: 'Log in and open Deposit',
    text: 'Open GoGame, log in with your +92 number and tap Deposit (Recharge / Shop) in the wallet area.',
  },
  {
    name: 'Choose amount and method',
    text: 'Pick a PKR amount and select JazzCash, EasyPaisa or bank transfer. Check the minimum deposit shown in the app.',
  },
  {
    name: 'Pay using the QR code or account details',
    text: 'Scan the QR with JazzCash or EasyPaisa, or send to the account number shown on screen. Send the exact amount displayed.',
  },
  {
    name: 'Copy your Transaction ID (TID)',
    text: 'After the payment succeeds, copy the TID / Transaction ID from your wallet receipt or SMS.',
  },
  {
    name: 'Submit the TID in GoGame',
    text: 'Return to the app, paste the TID in the field provided and submit the deposit request.',
  },
  {
    name: 'Wait for confirmation',
    text: 'Your balance usually updates within minutes. Check the Message Center and your balance, and contact support with the TID if it is late.',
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
        image={`${SITE_URL}/feature/screenshots/deposit-page.webp`}
        omitBreadcrumb
      />
      <HowToSchema
        name="How to deposit in GoGame with JazzCash or EasyPaisa"
        description={DESCRIPTION}
        url={PAGE_URL}
        totalTime="PT5M"
        image={`${SITE_URL}/feature/screenshots/deposit-page.webp`}
        steps={steps}
      />
      <BlogArticle
        title="GoGame Deposit Guide: JazzCash, EasyPaisa & TID"
        subtitle="Add PKR to your GoGame wallet using QR codes, a Transaction ID and local wallets, plus what to do when a deposit is delayed."
        heroImage="/feature/screenshots/deposit-page.webp"
        heroAlt="GoGame deposit screen showing JazzCash and EasyPaisa options"
        readTime="10 min read"
        published="November 2026"
        related={[
          { href: '/deposit-money-in-gogame', label: 'Deposit money in GoGame (quick page)' },
          { href: '/blog/gogame-withdraw-money-guide', label: 'Withdraw money guide' },
          { href: '/blog/gogame-welcome-bonus-guide', label: 'First deposit bonus guide' },
          { href: '/withdraw-money-from-gogame', label: 'Withdraw money from GoGame' },
          { href: '/blog/is-gogame-safe-legal-pakistan', label: 'Is GoGame safe & legal?' },
          { href: '/contact-us', label: 'Contact support' },
        ]}
      >
        <p>
          Most deposit questions from Pakistani players come down to two things: how to pay with{' '}
          <strong>JazzCash or EasyPaisa</strong>, and what a <strong>TID (Transaction ID)</strong> is and where
          to enter it. This guide covers both from start to finish, with screenshots, a timing table and
          fixes for delayed deposits.
        </p>
        <p>
          If you only need a short version, the <Link href="/deposit-money-in-gogame">deposit page</Link> has a
          quick overview. Here we go deeper.
        </p>

        <div className="my-8">
          <DownloadButton label="OPEN GOGAME & DEPOSIT" />
        </div>

        <h2>Deposit methods available in Pakistan</h2>
        <TableWrap>
          <table>
            <thead>
              <tr>
                <th>Method</th>
                <th>Currency</th>
                <th>Typical flow</th>
                <th>Best for</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>JazzCash</td>
                <td>PKR</td>
                <td>Scan QR or send to number, submit TID</td>
                <td>Most users, fast confirmation</td>
              </tr>
              <tr>
                <td>EasyPaisa</td>
                <td>PKR</td>
                <td>Scan QR or send to number, submit TID</td>
                <td>Telenor/EasyPaisa wallet owners</td>
              </tr>
              <tr>
                <td>Bank transfer</td>
                <td>PKR</td>
                <td>Raast / IBFT to account shown, submit reference</td>
                <td>Larger amounts</td>
              </tr>
            </tbody>
          </table>
        </TableWrap>
        <p>
          Available channels and minimums can change, so always trust the numbers shown inside the app on the
          day you deposit.
        </p>

        <h2>Before you deposit</h2>
        <ul>
          <li>Make sure you are 18+ and logged in to the correct account.</li>
          <li>Use a wallet registered in <em>your own</em> name; third-party payments cause verification delays.</li>
          <li>Decide on a budget first and stick to it. Only deposit what you can afford to lose.</li>
          <li>Check the <Link href="/blog/gogame-welcome-bonus-guide">first deposit bonus tiers</Link> to see whether a larger first top-up is worth it for you, which is never a reason to overspend.</li>
        </ul>

        <h2>Step-by-step: deposit with JazzCash or EasyPaisa</h2>
        <h3>Step 1: open the deposit screen</h3>
        <p>
          Log in and tap <em>Deposit</em> (some versions label it Recharge or Shop). You will see the amount
          options and available payment channels.
        </p>
        <Figure
          src="/feature/screenshots/deposit-page.webp"
          alt="GoGame deposit page with amount options and payment methods"
          caption="Choose an amount and payment channel."
        />

        <h3>Step 2: choose the payment channel and amount</h3>
        <p>
          Pick JazzCash, EasyPaisa or bank transfer. Enter or select the amount in PKR. Always send the{' '}
          <strong>exact amount</strong> shown by the app; paying a different figure can delay approval.
        </p>

        <h3>Step 3: scan the QR or send manually</h3>
        <p>
          The app displays a QR code and the receiving account details. Open JazzCash or EasyPaisa, choose
          <em> Scan QR</em> (or <em>Send Money</em>) and confirm the payment with your wallet PIN. Only enter
          your PIN inside the JazzCash or EasyPaisa app, never in a chat or on a web form someone sent you.
        </p>
        <p>
          For the full annotated EasyPaisa walkthrough (Send Money → Transfer → copy TID → paste in
          GoGame), open the{' '}
          <Link href="/deposit-money-in-gogame">deposit guide gallery</Link>.
        </p>

        <h3>Step 4: copy the TID (Transaction ID)</h3>
        <p>
          The <strong>TID</strong> is the unique reference JazzCash or EasyPaisa gives you for every transfer.
          It proves your payment, and GoGame uses it to match the money to your account. You can find it:
        </p>
        <ul>
          <li>On the success screen right after you pay.</li>
          <li>In the confirmation SMS from JazzCash or EasyPaisa.</li>
          <li>In your wallet&rsquo;s transaction history.</li>
        </ul>
        <p>
          Copy the whole number; a missing digit is the most common reason a deposit is not matched.
        </p>

        <h3>Step 5: paste the TID into GoGame</h3>
        <p>
          Go back to GoGame, paste the TID in the field provided and submit. Take a screenshot of your payment
          receipt first, just in case you need support.
        </p>
        <Figure
          src="/feature/screenshots/deposit-page.webp"
          alt="GoGame deposit page with Transaction ID (TID) input"
          caption="Paste your TID and submit — see the full gallery for every EasyPaisa step."
        />

        <h3>Step 6: wait for your balance</h3>
        <p>
          Most deposits are credited within a few minutes. Open the wallet or Message Center to check the
          status. Do not make a second payment while the first is still pending, as that is how double
          deposits happen.
        </p>

        <h2>How long do deposits take?</h2>
        <TableWrap>
          <table>
            <thead>
              <tr>
                <th>Situation</th>
                <th>What to expect</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Normal JazzCash/EasyPaisa deposit with correct TID</td>
                <td>Usually within a few minutes</td>
              </tr>
              <tr>
                <td>Peak hours or wallet network delay</td>
                <td>Up to roughly 30 minutes</td>
              </tr>
              <tr>
                <td>Wrong or missing TID</td>
                <td>Not matched until corrected through support</td>
              </tr>
              <tr>
                <td>Bank transfer</td>
                <td>Can take longer, depending on the bank</td>
              </tr>
            </tbody>
          </table>
        </TableWrap>

        <h2>Deposit not received? Fix it step by step</h2>
        <ol>
          <li>Confirm that JazzCash/EasyPaisa shows the payment as <em>successful</em>, not pending.</li>
          <li>Check that you submitted the correct TID and the same amount.</li>
          <li>Wait 15&ndash;30 minutes, then refresh the app and check the Message Center.</li>
          <li>
            Contact support with your <strong>registered number, TID, amount, time and a screenshot</strong>. Use
            the in-app Message Center or our <Link href="/contact-us">Contact Us</Link> page.
          </li>
        </ol>
        <Callout title="Deposit safety: avoid these traps" tone="warning">
          <ul>
            <li>Never share your OTP or wallet PIN with anyone, including &ldquo;agents&rdquo;.</li>
            <li>Pay only the account/QR shown inside the official app, not numbers sent by strangers.</li>
            <li>There is no &ldquo;release fee&rdquo; or &ldquo;unlock charge&rdquo; for your own money. That is always a scam.</li>
            <li>Beware of fake support accounts on social media offering to &ldquo;fix&rdquo; deposits.</li>
          </ul>
        </Callout>

        <h2>First deposit bonus: should you claim it?</h2>
        <p>
          New players often see tiered first-deposit rewards in the app. Bonuses can come with turnover
          (wagering) requirements, so read the terms on the promo page before accepting. Details are in the{' '}
          <Link href="/blog/gogame-welcome-bonus-guide">welcome bonus guide</Link>.
        </p>
        <Figure
          src="/feature/screenshots/check-in-reward.webp"
          alt="GoGame first deposit bonus page"
          caption="First deposit rewards are shown on the promotions page."
        />

        <h2>Tips for smoother deposits</h2>
        <ul>
          <li>Keep enough wallet balance for the amount <em>plus</em> any wallet transaction charges.</li>
          <li>Use stable internet; payment apps can time out on weak networks.</li>
          <li>Save every receipt until the balance is confirmed.</li>
          <li>Start with a small deposit the first time to test the flow.</li>
          <li>Set weekly limits and treat deposits as entertainment spending, not income.</li>
        </ul>

        <h2>FAQ</h2>
        <h3>What is a TID in GoGame?</h3>
        <p>It is the Transaction ID your payment wallet gives for the transfer. You paste it into GoGame so the deposit can be matched to you.</p>
        <h3>Is there a minimum deposit?</h3>
        <p>Yes, and it can change. The deposit screen in the app always shows the current minimum.</p>
        <h3>Can I deposit with a friend&rsquo;s wallet?</h3>
        <p>We recommend using a wallet in your own name to avoid verification and withdrawal problems later.</p>
        <h3>What happens if I pay the wrong amount?</h3>
        <p>Contact support immediately with your TID and screenshot so the team can review it.</p>

        <p>
          Ready to cash out later? Read the <Link href="/blog/gogame-withdraw-money-guide">withdrawal guide</Link>{' '}
          so you know the rules before you play. 18+ only; play responsibly.
        </p>
      </BlogArticle>
    </>
  );
}
