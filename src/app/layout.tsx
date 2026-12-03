import type { Metadata, Viewport } from "next";
import { Poppins, Syne } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DeferredStyles from "@/components/DeferredStyles";
import ScrollToTopWrapper from "@/components/ScrollToTopWrapper";
import WebVitalsTracker from "@/components/WebVitalsTracker";
import { BRAND_NAME, FACEBOOK_URL, LINKEDIN_URL, LOGO_PATH, SITE_URL, SUPPORT_EMAIL } from "@/lib/constants";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
  variable: "--font-display",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#050805",
  viewportFit: "cover",
  interactiveWidget: "resizes-visual",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "GoGame APK Download Pakistan | Official GoGame APK Guide 2026",
    template: "%s | GoGame"
  },
  description: "GoGame APK 2026 — Download GoGame APK on gogame-apk.net. Virtual casino, live games, sports betting, JazzCash & EasyPaisa. Play responsibly 18+.",
  keywords: [
    "GoGame",
    "GoGame APK",
    "GoGame download",
    "GoGame Pakistan",
    "Go Game",
    "GoGame JazzCash",
    "GoGame EasyPaisa",
    "GoGame 2026",
    "gogame-apk.net"
  ],
  authors: [{ name: "GoGame Team" }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
      { url: LOGO_PATH, type: 'image/webp', sizes: '512x512' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  verification: {
    google: "8a7c21f6e90a89ef",
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "GoGame APK Download Pakistan | Official GoGame APK Guide 2026",
    description: "Download GoGame APK on gogame-apk.net. Virtual casino slots, live games, online betting & sports. JazzCash & EasyPaisa deposit/withdraw. Safe 18+ guide for Pakistan.",
    url: SITE_URL,
    siteName: BRAND_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/feature/og-image.webp`,
        width: 512,
        height: 512,
        alt: "GoGame APK - Official Guide Pakistan",
      },
      {
        url: `${SITE_URL}/feature/og-image-square.webp`,
        width: 512,
        height: 512,
        alt: "GoGame APK - Official Guide Pakistan",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GoGame APK Download Pakistan | Official GoGame APK Guide 2026",
    description: "Download GoGame APK on gogame-apk.net. Virtual casino, live games, sports betting, JazzCash & EasyPaisa. Play responsibly 18+.",
    images: [
      {
        url: `${SITE_URL}/feature/twitter-card.webp`,
        width: 512,
        height: 512,
        alt: "GoGame APK - Official Guide Pakistan",
      }
    ],
  },
  applicationName: BRAND_NAME,
  category: "Gaming",
  classification: "Real-Money Gaming Platform Pakistan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${syne.variable}`} suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />
        <meta name="geo.region" content="PK" />
        <meta name="geo.placename" content="Pakistan" />
        <link rel="icon" href="/favicon.svg?v=logo9" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico?v=logo9" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=logo9" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=logo9" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=logo9" sizes="180x180" />
        <link rel="shortcut icon" href="/favicon.ico?v=logo9" />

        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        
        <Script id="deferred-manifest" strategy="lazyOnload">
          {`(function(){var l=document.createElement('link');l.rel='manifest';l.href='/manifest.json';document.head.appendChild(l);})();`}
        </Script>
        {typeof process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID === 'string' &&
         process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID &&
         !/^G-XXXXXXXXXX$/i.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}', {
                  page_path: window.location.pathname,
                  send_page_view: false,
                  transport_type: 'beacon'
                });
              `}
            </Script>
          </>
        )}
      </head>
      <body
        className={`${poppins.className} antialiased bg-primary text-white min-h-screen flex flex-col`}
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 10%, rgba(168, 230, 58, 0.07) 0%, transparent 42%), radial-gradient(circle at 85% 0%, rgba(20, 80, 30, 0.18) 0%, transparent 45%)",
          backgroundAttachment: "fixed",
          minHeight: "100vh",
          backgroundColor: "#050805",
        }}
        suppressHydrationWarning
      >
        <div className="stars-bg fixed inset-0 z-0 opacity-20"></div>
        <Header />
        <main className="flex-grow relative z-10">
        {children}
        </main>
        <DeferredStyles />
        <Footer />
        <ScrollToTopWrapper />
        <WebVitalsTracker />
        
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              "name": BRAND_NAME,
              "url": SITE_URL,
              "logo": {
                "@type": "ImageObject",
                "url": `${SITE_URL}${LOGO_PATH}`,
                "width": 512,
                "height": 512
              },
              "description": "GoGame is Pakistan's real-money gaming APK with slots, cards, check-in rewards, VIP tasks, and JazzCash & EasyPaisa deposits and withdrawals.",
              "sameAs": [FACEBOOK_URL, LINKEDIN_URL],
              "areaServed": { "@type": "Country", "name": "Pakistan", "alternateName": "PK" },
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "Customer Support",
                "email": SUPPORT_EMAIL,
                "url": `${SITE_URL}/contact-us`,
                "areaServed": "PK",
                "availableLanguage": ["English", "Urdu"]
              }
            })
          }}
        />
      </body>
    </html>
  );
}
