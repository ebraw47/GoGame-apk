import { NextResponse } from 'next/server';

const baseUrl = 'https://gogame-apk.net';

const blogSlugs = [
  'gogame-app-review-2026',
  'how-to-download-install-gogame-apk-pakistan',
  'create-gogame-account-and-login',
  'gogame-deposit-jazzcash-easypaisa-guide',
  'gogame-withdraw-money-guide',
  'gogame-welcome-bonus-guide',
  'is-gogame-safe-legal-pakistan',
  'how-to-use-gogame-app-pakistan-guide',
];

export async function GET() {
  type PageType = {
    url: string;
    lastMod: string;
    changeFreq: string;
    priority: number;
    images?: Array<{ loc: string; title: string; caption: string }>;
  };

  const now = new Date().toISOString();

  const mainPages: PageType[] = [
    {
      url: '/',
      lastMod: now,
      changeFreq: 'daily',
      priority: 1.0,
      images: [
        {
          loc: '/gogame-hero-logo.webp',
          title: 'GoGame Logo',
          caption: 'GoGame APK download guide for Pakistan',
        },
        {
          loc: '/feature/og-image.webp',
          title: 'GoGame Social Preview',
          caption: 'GoGame APK official guide social preview',
        },
      ],
    },
    {
      url: '/download-gogame',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/gogame-hero-logo.webp',
          title: 'Download GoGame APK',
          caption: 'Official GoGame APK install guide for Android',
        },
      ],
    },
    {
      url: '/deposit-money-in-gogame',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/gogame-hero-logo.webp',
          title: 'GoGame Deposit Guide',
          caption: 'Deposit money in GoGame with JazzCash or EasyPaisa',
        },
      ],
    },
    {
      url: '/withdraw-money-from-gogame',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/gogame-hero-logo.webp',
          title: 'GoGame Withdraw Guide',
          caption: 'Withdraw money from GoGame to JazzCash or EasyPaisa',
        },
      ],
    },
    {
      url: '/gogame-for-pc',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/gogame-hero-logo.webp',
          title: 'GoGame for PC',
          caption: 'Play GoGame on PC using an Android emulator',
        },
      ],
    },
    {
      url: '/about-us',
      lastMod: now,
      changeFreq: 'monthly',
      priority: 0.7,
      images: [
        {
          loc: '/gogame-hero-logo.webp',
          title: 'About GoGame',
          caption: 'About the GoGame guide site',
        },
      ],
    },
    {
      url: '/blog',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.8,
      images: [
        {
          loc: '/feature/og-image.webp',
          title: 'GoGame Blog',
          caption: 'Guides and tutorials for GoGame',
        },
      ],
    },
    {
      url: '/contact-us',
      lastMod: now,
      changeFreq: 'monthly',
      priority: 0.7,
      images: [
        {
          loc: '/gogame-hero-logo.webp',
          title: 'GoGame Support',
          caption: 'Contact GoGame support',
        },
      ],
    },
    { url: '/privacy', lastMod: now, changeFreq: 'yearly', priority: 0.6 },
    { url: '/disclaimer', lastMod: now, changeFreq: 'yearly', priority: 0.6 },
  ];

  const blogPosts: PageType[] = blogSlugs.map((slug) => ({
    url: `/blog/${slug}`,
    lastMod: now,
    changeFreq: 'monthly',
    priority: 0.8,
  }));

  const allPages = [...mainPages, ...blogPosts];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  ${allPages
    .map(
      (page) => `
  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${page.lastMod}</lastmod>
    <changefreq>${page.changeFreq}</changefreq>
    <priority>${page.priority}</priority>
    <mobile:mobile/>
    ${
      page.images
        ?.map(
          (img) => `
    <image:image>
      <image:loc>${baseUrl}${img.loc}</image:loc>
      <image:title>${img.title}</image:title>
      <image:caption>${img.caption}</image:caption>
    </image:image>`
        )
        .join('') || ''
    }
  </url>`
    )
    .join('')}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
