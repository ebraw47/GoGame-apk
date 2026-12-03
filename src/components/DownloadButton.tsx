import Link from 'next/link';
import { BRAND_NAME, DOWNLOAD_APP_URL } from '@/lib/constants';

type DownloadButtonProps = {
  label?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
};

const sizeClasses = {
  sm: 'px-5 py-2.5 text-xs gap-2',
  md: 'px-6 py-3 text-sm sm:px-8 sm:py-3.5 sm:text-base gap-2.5',
  lg: 'px-7 py-3.5 text-sm sm:px-10 sm:py-4 sm:text-lg md:px-12 md:py-5 md:text-xl gap-3',
};

const svgSizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-4 h-4 sm:w-5 sm:h-5',
  lg: 'w-5 h-5 sm:w-6 sm:h-6',
};

const isExternal = /^https?:\/\//i.test(DOWNLOAD_APP_URL);

const classNameFor = (size: keyof typeof sizeClasses, className: string) =>
  `download-btn inline-flex w-fit max-w-full items-center justify-center font-extrabold uppercase tracking-[0.14em] text-[#03140c] ${sizeClasses[size]} ${className}`;

export default function DownloadButton({
  label = 'DOWNLOAD NOW',
  className = '',
  size = 'md',
}: DownloadButtonProps) {
  const content = (
    <>
      <svg
        className={`download-icon flex-shrink-0 ${svgSizeClasses[size]}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
        />
      </svg>
      <span>{label}</span>
    </>
  );

  if (isExternal) {
    return (
      <a
        href={DOWNLOAD_APP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Download ${BRAND_NAME} APK for Android`}
        className={classNameFor(size, className)}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={DOWNLOAD_APP_URL}
      aria-label={`Download ${BRAND_NAME} APK for Android`}
      className={classNameFor(size, className)}
    >
      {content}
    </Link>
  );
}
