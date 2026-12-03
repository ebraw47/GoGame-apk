import type { Metadata } from 'next';
import Link from 'next/link';
import BlogArticle, { Callout, Figure, TableWrap } from '@/components/BlogArticle';
import BlogPostSchema from '@/components/BlogPostSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import DownloadButton from '@/components/DownloadButton';
import HowToSchema from '@/components/HowToSchema';
import { BRAND_NAME, SITE_URL } from '@/lib/constants';

const SLUG = 'gogame-withdraw-money-guide';
const PAGE_URL = `${SITE_URL}/blog/${SLUG}`;
const TITLE = 'GoGame Withdraw Money Guide: JazzCash & EasyPaisa Cash Out';
const DESCRIPTION =
  'How to withdraw from GoGame to JazzCash, EasyPaisa or bank in PKR. Requirements, processing times, why withdrawals fail, and how to avoid "release fee" scams.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'GoGame withdraw',
    'GoGame withdrawal JazzCash',
    'GoGame withdrawal EasyPaisa',
    'GoGame withdrawal failed',
    'Go Game cash out Pakistan',
    'GoGame payout time',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    type: 'article',
    images: [{ url: `${SITE_URL}/feature/screenshots/withdrawal-request.webp`, alt: 'GoGame withdraw screen' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const steps = [
  {
    name: 'Log in and open Withdraw',
    text: 'Open GoGame, log in and tap Withdraw (Cash out) from the wallet or profile area.',
  },
  {
    name: 'Add or confirm your payout account',
    text: 'Enter your own JazzCash, EasyPaisa or bank details. The account name should match you. Double-check every digit.',
  },
  {
    name: 'Enter the withdrawal amount',
    text: 'Type an amount in PKR that is within the minimum and maximum shown in the app and within your withdrawable balance.',
  },
  {
    name: 'Confirm and submit',
    text: 'Review the details, complete any verification asked, and submit. Do not submit the same request twice.',
  },
  {
    name: 'Track status and receive funds',
    text: 'Check the status in the app or Message Center. Once approved, funds arrive in your wallet or bank; keep the receipt.',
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
        image={`${SITE_URL}/feature/screenshots/withdrawal-request.webp`}
        omitBreadcrumb
      />
      <HowToSchema
        name="How to withdraw money from GoGame in Pakistan"
        description={DESCRIPTION}
        url={PAGE_URL}
        totalTime="PT5M"
        image={`${SITE_URL}/feature/screenshots/withdrawal-request.webp`}
        steps={steps}
      />
      <BlogArticle
        title="GoGame Withdraw Money Guide"
        subtitle="Cash out to JazzCash, EasyPaisa or your bank in PKR, understand the checks involved and fix failed withdrawals without falling for scams."
        heroImage="/feature/screenshots/withdrawal-request.webp"
        heroAlt="GoGame withdraw screen for JazzCash and EasyPaisa"
        readTime="10 min read"
        published="November 2026"
        related={[
          { href: '/withdraw-money-from-gogame', label: 'Withdraw money from GoGame (quick page)' },
          { href: '/blog/gogame-deposit-jazzcash-easypaisa-guide', label: 'Deposit guide with TID steps' },
          { href: '/deposit-money-in-gogame', label: 'Deposit money in GoGame' },
          { href: '/blog/is-gogame-safe-legal-pakistan', label: 'Is GoGame safe & legal?' },
          { href: '/blog/gogame-welcome-bonus-guide', label: 'Bonus & wagering rules' },
          { href: '/contact-us', label: 'Contact support' },
        ]}
      >
        <p>
          Withdrawing is the part of any gaming app that people worry about most, and rightly so. This guide
          explains how a {BRAND_NAME} withdrawal works in Pakistan, which details to prepare, why requests
          get delayed or rejected, and how to spot the scams that target people waiting on a payout.
        </p>
        <p>
          For the short version of the process, see the{' '}
          <Link href="/withdraw-money-from-gogame">withdraw money from GoGame</Link> page. If you have not
          funded your wallet yet, start with the{' '}
          <Link href="/blog/gogame-deposit-jazzcash-easypaisa-guide">deposit guide</Link>.
        </p>

        <div className="my-8">
          <DownloadButton label="OPEN GOGAME" />
        </div>

        <h2>Withdrawal methods in Pakistan</h2>
        <TableWrap>
          <table>
            <thead>
              <tr>
                <th>Method</th>
                <th>Details you need</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>JazzCash</td>
                <td>Mobile number and account title</td>
                <td>Popular, usually quick</td>
              </tr>
              <tr>
                <td>EasyPaisa</td>
                <td>Mobile number and account title</td>
                <td>Popular, usually quick</td>
              </tr>
              <tr>
                <td>Bank account</td>
                <td>IBAN / account number, bank name, title</td>
                <td>May take longer</td>
              </tr>
            </tbody>
          </table>
        </TableWrap>
        <p>
          Limits, fees (if any) and supported banks are shown in the app and can change, so check them just
          before you request a payout.
        </p>

        <h2>Requirements before you withdraw</h2>
        <ul>
          <li>You are 18+ and the account belongs to you.</li>
          <li>The payout wallet or bank account is in <strong>your own name</strong>.</li>
          <li>Your balance is above the minimum withdrawal amount.</li>
          <li>Any active bonus conditions (turnover/wagering) are completed. See the <Link href="/blog/gogame-welcome-bonus-guide">bonus guide</Link>.</li>
          <li>Your phone number is verified and you can receive SMS.</li>
          <li>Your account passes any security or identity checks requested.</li>
        </ul>

        <h2>Step-by-step: withdraw to JazzCash or EasyPaisa</h2>
        <ol>
          <li><strong>Log in</strong> and open the wallet. Tap <em>Withdraw</em>.</li>
          <li>
            <strong>Select your payout channel</strong> (JazzCash, EasyPaisa or bank) and enter the account
            number and title exactly.
          </li>
          <li><strong>Enter the amount</strong> in PKR within the allowed range.</li>
          <li><strong>Verify</strong> if asked (password or OTP sent to your own number, entered only in the app).</li>
          <li><strong>Submit once</strong> and wait. Duplicate requests can slow things down.</li>
          <li><strong>Check the status</strong> in the app and the Message Center, then confirm the money arrived.</li>
        </ol>
        <Figure
          src="/feature/screenshots/withdrawal-request.webp"
          alt="GoGame withdraw page with payout method and amount"
          caption="Choose the payout method and enter the amount."
        />

        <h2>How long does a withdrawal take?</h2>
        <p>
          Many requests are processed in minutes to a few hours, but timing depends on the amount, the channel,
          wallet-side delays and whether extra checks are needed. Bank transfers are usually slower than
          mobile wallets. Weekends, public holidays and heavy traffic can add time. If it has been more than 24
          hours, contact support with the details below.
        </p>

        <h2>Why withdrawals fail or get delayed</h2>
        <TableWrap>
          <table>
            <thead>
              <tr>
                <th>Reason</th>
                <th>What to do</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Wrong account number or title mismatch</td>
                <td>Fix the details and request again; contact support if funds were sent elsewhere</td>
              </tr>
              <tr>
                <td>Below minimum amount</td>
                <td>Wait until you reach the minimum shown</td>
              </tr>
              <tr>
                <td>Bonus turnover not completed</td>
                <td>Finish the requirement or read the promo terms</td>
              </tr>
              <tr>
                <td>Multiple accounts or shared device/wallet</td>
                <td>Use one account and your own wallet</td>
              </tr>
              <tr>
                <td>Pending security review</td>
                <td>Respond to official requests via the app or support email only</td>
              </tr>
              <tr>
                <td>Wallet or network outage</td>
                <td>Retry later and keep your receipt or reference</td>
              </tr>
            </tbody>
          </table>
        </TableWrap>

        <Callout title="No &ldquo;release fee&rdquo; is ever required" tone="warning">
          <p>
            If someone tells you to pay a <strong>release fee, tax, unlock charge, VIP upgrade fee or
            &ldquo;verification deposit&rdquo;</strong> to get your own withdrawal, it is a scam. Do not pay
            it, do not share your OTP or PIN, and stop talking to that person. Report it to{' '}
            <Link href="/contact-us">Contact Us</Link>.
          </p>
        </Callout>

        <h2>What to send support if a withdrawal is stuck</h2>
        <ul>
          <li>Your registered phone number (not your password).</li>
          <li>The withdrawal amount and the time you submitted it.</li>
          <li>The payout account (last 4 digits) and method.</li>
          <li>A screenshot of the withdrawal status page.</li>
        </ul>
        <p>
          Use the Message Center in the app, or visit <Link href="/contact-us">Contact Us</Link>.
          More options are listed on the <Link href="/contact-us">contact page</Link>.
        </p>
        <Figure
          src="/feature/screenshots/message-center.webp"
          alt="GoGame customer support screen"
          caption="Support is available from inside the app."
        />

        <h2>Practical tips for a smooth cash-out</h2>
        <ul>
          <li>Use the same wallet you used for deposits when possible.</li>
          <li>Withdraw in sensible amounts; do not wait for a huge balance.</li>
          <li>Never share your account or let another person withdraw for you.</li>
          <li>Keep screenshots of withdrawal requests and wallet receipts.</li>
          <li>Avoid &ldquo;fast withdrawal&rdquo; middlemen on social media.</li>
          <li>Treat any winnings as luck, not income. Results are never guaranteed.</li>
        </ul>

        <h2>Responsible play</h2>
        <p>
          GoGame is for adult entertainment only. Set a budget, take breaks, and stop if play stops being fun.
          Do not chase losses or borrow money to play. If gambling is causing stress, talk to someone you trust
          or seek local support services.
        </p>

        <h2>FAQ</h2>
        <h3>What is the minimum withdrawal?</h3>
        <p>It is shown in the withdrawal screen and may change, so check there.</p>
        <h3>Can I withdraw to someone else&rsquo;s JazzCash?</h3>
        <p>Not recommended. Use a wallet or account in your own name.</p>
        <h3>Does GoGame charge a withdrawal fee?</h3>
        <p>Any applicable fee is displayed in the app before you confirm. No one should ask for a fee outside the app.</p>
        <h3>My withdrawal is pending. Should I request again?</h3>
        <p>No. Wait, check the status, and contact support rather than submitting duplicates.</p>
      </BlogArticle>
    </>
  );
}
