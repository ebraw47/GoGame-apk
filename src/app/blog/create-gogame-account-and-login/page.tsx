import type { Metadata } from 'next';
import Link from 'next/link';
import BlogArticle, { Callout, Figure } from '@/components/BlogArticle';
import BlogPostSchema from '@/components/BlogPostSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import DownloadButton from '@/components/DownloadButton';
import HowToSchema from '@/components/HowToSchema';
import { BRAND_NAME, SITE_URL } from '@/lib/constants';

const SLUG = 'create-gogame-account-and-login';
const PAGE_URL = `${SITE_URL}/blog/${SLUG}`;
const TITLE = 'How to Create a GoGame Account & Login with OTP (Pakistan)';
const DESCRIPTION =
  'Register on GoGame with your Pakistani +92 number and OTP, set a strong password, log in safely and fix common login problems. Step-by-step guide for 2026.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'GoGame register',
    'GoGame login',
    'GoGame account Pakistan',
    'GoGame OTP not received',
    'Go Game sign up',
    'GoGame forgot password',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    type: 'article',
    images: [{ url: `${SITE_URL}/feature/screenshots/register.webp`, alt: 'GoGame register screen' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const steps = [
  {
    name: 'Open GoGame and tap Register',
    text: 'Launch the installed GoGame app and choose Register (Sign up) on the welcome screen.',
  },
  {
    name: 'Enter your Pakistani mobile number',
    text: 'Select +92 and type your number without the leading zero, for example 3XXXXXXXXX.',
  },
  {
    name: 'Request and enter the OTP',
    text: 'Tap Get Code, wait for the SMS and type the verification code. Never share this code with anyone.',
  },
  {
    name: 'Set a strong password',
    text: 'Create a unique password of 8 or more characters mixing letters and numbers. Do not reuse your JazzCash or EasyPaisa PIN.',
  },
  {
    name: 'Add an invite code if you have one (optional)',
    text: 'If a friend referred you, enter their invite code before confirming. You cannot always add it later.',
  },
  {
    name: 'Confirm and log in',
    text: 'Tap Register, then log in with your number and password. Check the Message Center for your welcome notice.',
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
        image={`${SITE_URL}/feature/screenshots/register.webp`}
        omitBreadcrumb
      />
      <HowToSchema
        name="How to create a GoGame account and log in"
        description={DESCRIPTION}
        url={PAGE_URL}
        totalTime="PT3M"
        image={`${SITE_URL}/feature/screenshots/register.webp`}
        steps={steps}
      />
      <BlogArticle
        title="How to Create a GoGame Account and Login"
        subtitle="Register with your +92 number and OTP in about three minutes, and learn how to fix the login errors Pakistani players run into."
        heroImage="/feature/screenshots/register.webp"
        heroAlt="GoGame registration screen with +92 phone number and OTP"
        readTime="6 min read"
        published="November 2026"
        related={[
          { href: '/blog/how-to-download-install-gogame-apk-pakistan', label: 'Download & install GoGame APK' },
          { href: '/blog/gogame-welcome-bonus-guide', label: 'Welcome bonus guide' },
          { href: '/deposit-money-in-gogame', label: 'Deposit money in GoGame' },
          { href: '/blog/how-to-use-gogame-app-pakistan-guide', label: 'Beginner usage guide' },
          { href: '/download-gogame', label: 'Download GoGame' },
          { href: '/contact-us', label: 'Contact us' },
        ]}
      >
        <p>
          Creating a {BRAND_NAME} account is quick, but small mistakes (a wrong number format, an expired
          OTP, a weak password) cause most of the &ldquo;I can&rsquo;t log in&rdquo; complaints. This guide
          shows the full register-and-login flow and explains how to protect the account you build, because
          your account will later hold real PKR balance.
        </p>
        <p>
          You need the app first. If you have not installed it yet, follow the{' '}
          <Link href="/blog/how-to-download-install-gogame-apk-pakistan">APK install guide</Link> or visit the{' '}
          <Link href="/download-gogame">download page</Link>.
        </p>

        <div className="my-8">
          <DownloadButton label="DOWNLOAD & REGISTER" />
        </div>

        <h2>What you need before registering</h2>
        <ul>
          <li>A Pakistani SIM (Jazz, Zong, Telenor, Ufone or SCOM) that can receive SMS.</li>
          <li>The official GoGame app installed on your Android phone.</li>
          <li>You must be 18 years or older.</li>
          <li>One account per person. Duplicate accounts can be restricted.</li>
        </ul>

        <h2>Step-by-step: register with phone and OTP</h2>
        <ol>
          <li><strong>Open the app</strong> and tap <em>Register</em>.</li>
          <li>
            <strong>Enter your number.</strong> Choose the +92 country code and type your number{' '}
            <em>without</em> the leading zero (for example, 3XX XXXXXXX instead of 03XX XXXXXXX).
          </li>
          <li>
            <strong>Tap Get Code</strong> and wait for the SMS. It normally arrives within 30&ndash;60 seconds.
          </li>
          <li><strong>Type the OTP</strong> into the verification box.</li>
          <li>
            <strong>Create a password.</strong> Use 8+ characters with letters and numbers. A password manager
            or a note kept somewhere safe is better than reusing an old password.
          </li>
          <li>
            <strong>Enter an invite code (optional).</strong> If a friend referred you, add their code now. See
            the referral section in our <Link href="/blog/gogame-welcome-bonus-guide">bonus guide</Link>.
          </li>
          <li><strong>Confirm.</strong> Your account is created and you are logged in.</li>
        </ol>

        <Figure
          src="/feature/screenshots/register.webp"
          alt="GoGame register page: phone number, verification code and password fields"
          caption="Register with phone number, OTP and password."
        />

        <h2>How to log in to GoGame</h2>
        <ol>
          <li>Open the app and choose <em>Login</em>.</li>
          <li>Enter the same +92 number you registered with.</li>
          <li>Enter your password and tap Login.</li>
          <li>Wait for the lobby to load. You should see your balance and game list.</li>
        </ol>
        <Figure
          src="/feature/screenshots/login.webp"
          alt="GoGame login screen with phone number and password"
          caption="The login screen."
        />

        <Callout title="Never share your OTP, PIN or password" tone="warning">
          <p>
            GoGame staff, agents and support will <strong>never</strong> ask for your OTP, your password or
            your JazzCash/EasyPaisa PIN. If someone does, it is a scam. Do not click &ldquo;verification&rdquo;
            links sent on WhatsApp either.
          </p>
        </Callout>

        <h2>Fixing common login and register problems</h2>
        <h3>OTP not received</h3>
        <ul>
          <li>Confirm the number format (+92 and no leading zero).</li>
          <li>Check that your SIM has signal and is not blocking promotional SMS (DND).</li>
          <li>Wait at least a minute before pressing Get Code again.</li>
          <li>Try Wi-Fi or mobile data, whichever you did not use first.</li>
          <li>Restart the phone and retry.</li>
        </ul>
        <h3>&ldquo;Wrong password&rdquo; or &ldquo;account does not exist&rdquo;</h3>
        <p>
          Double-check the number you used at registration; many people own two SIMs. Check for accidental
          spaces in the password, and make sure caps lock is off.
        </p>
        <h3>Forgot password</h3>
        <p>
          Use the <em>Forgot password</em> option on the login screen and verify with an OTP sent to the
          registered number. If you no longer have that SIM, email{' '}
          <Link href="/contact-us">Contact Us</Link> with your username/number and a description
          of recent activity; do not send your password.
        </p>
        <h3>Stuck on loading screen</h3>
        <p>
          Switch networks, force-close the app, clear cache and reopen. If the problem continues, update to the
          latest official build from the <Link href="/download-gogame">download page</Link>.
        </p>

        <h2>Secure your account after registering</h2>
        <ul>
          <li>Use a unique password and change it if you ever log in on a shared device.</li>
          <li>Log out on devices that are not yours.</li>
          <li>Make sure the payout number you use matches your own JazzCash or EasyPaisa account.</li>
          <li>Keep the Message Center in mind for official notices and support replies.</li>
          <li>Set a personal deposit limit before you start playing.</li>
        </ul>

        <h2>After you register: next steps</h2>
        <p>
          Collect your welcome rewards, learn the lobby, and when you are ready follow the{' '}
          <Link href="/deposit-money-in-gogame">deposit guide</Link>. Read the{' '}
          <Link href="/blog/gogame-welcome-bonus-guide">welcome bonus guide</Link> first so you understand any
          wagering conditions.
        </p>

        <h2>FAQ</h2>
        <h3>Can I register without a phone number?</h3>
        <p>The standard flow uses a phone number with OTP verification, which also helps recover your account.</p>
        <h3>Can I use a foreign number?</h3>
        <p>This guide is for Pakistani users on +92 numbers. Other regions may not be supported.</p>
        <h3>Is registration free?</h3>
        <p>Yes. You pay nothing to create an account, and anyone asking for a &ldquo;registration fee&rdquo; is not official.</p>
        <h3>Is there an age limit?</h3>
        <p>Yes. {BRAND_NAME} is strictly 18+.</p>
      </BlogArticle>
    </>
  );
}
