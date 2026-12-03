/**
 * GoGame brand & site constants
 * Used across download buttons, metadata, and schemas
 *
 * Note: Do not store official game operator contact channels
 * (WhatsApp / Telegram / third-party download hosts) here.
 */
export const BRAND_NAME = 'GoGame';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gogame-apk.net';
export const SITE_DOMAIN = 'gogame-apk.net';
/** Guide-site support only (this website) — not the game operator */
export const SUPPORT_EMAIL = 'support@gogame-apk.net';

/** Official GoGame Facebook page */
export const FACEBOOK_URL = 'https://www.facebook.com/share/1WGh99dzr9/';

/** Official GoGame LinkedIn profile */
export const LINKEDIN_URL = 'https://www.linkedin.com/in/gogame-pk-0861b1454/';

/**
 * Official GoGame APK download / referral link.
 * All DownloadButton CTAs use this URL.
 */
export const DOWNLOAD_APP_URL = 'https://download.gogamevip.com/?id=333499067';

export const APP_VERSION = 'Latest 2026';
export const APP_SIZE = '~10MB';
export const APP_OS = 'Android 5.0+';
export const LOGO_PATH = '/gogame-hero-logo.webp';
export const HEADER_LOGO_PATH = '/gogame-header-logo-v3.webp';
/** Homepage hero / footer: GO gold, GAME green */
export const HOME_LOGO_PATH = '/gogame-home-logo.webp';
export const FOOTER_LOGO_PATH = '/gogame-footer-logo.webp';
