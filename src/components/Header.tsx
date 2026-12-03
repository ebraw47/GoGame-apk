'use client';

import Image from 'next/image';
import Link from 'next/link';
import MobileNavigation from './MobileNavigation';
import { BRAND_NAME, HEADER_LOGO_PATH, SITE_DOMAIN } from '@/lib/constants';

export default function Header() {
  return (
    <header className="bg-primary py-3 px-4 md:px-8 sticky top-0 z-30 border-b border-gray-800">
      <div className="container mx-auto flex justify-between items-center">
        <Link
          href="/"
          className="shrink-0 flex items-center"
          aria-label={`${BRAND_NAME} — ${SITE_DOMAIN}`}
        >
          <Image
            src={HEADER_LOGO_PATH}
            alt={BRAND_NAME}
            width={190}
            height={73}
            className="h-8 md:h-10 w-auto"
            priority
            unoptimized
          />
        </Link>

        <nav className="hidden md:flex space-x-8">
          <Link href="/" className="text-white hover:text-accent font-medium transition-colors">
            Home
          </Link>
          <Link href="/download-gogame" className="text-white hover:text-accent font-medium transition-colors">
            Download
          </Link>
          <Link href="/deposit-money-in-gogame" className="text-white hover:text-accent font-medium transition-colors">
            Deposit
          </Link>
          <Link href="/withdraw-money-from-gogame" className="text-white hover:text-accent font-medium transition-colors">
            Withdraw
          </Link>
          <Link href="/gogame-for-pc" className="text-white hover:text-accent font-medium transition-colors">
            PC Version
          </Link>
          <Link href="/about-us" className="text-white hover:text-accent font-medium transition-colors">
            About Us
          </Link>
          <Link href="/blog" className="text-white hover:text-accent font-medium transition-colors">
            Blog
          </Link>
          <Link href="/contact-us" className="text-white hover:text-accent font-medium transition-colors">
            Contact Us
          </Link>
        </nav>

        <MobileNavigation />
      </div>
    </header>
  );
}
