import { clsx } from 'clsx';
import './GenloomLogo.css';

/**
 * The Genloom logo, linking home. Set its size with font-size; it takes the
 * surrounding text color. Static copies: src/assets/genloom-logo*.svg (README)
 * and public/favicon.svg (mark only).
 */
export function GenloomLogo({ className }: { className?: string }) {
  return (
    <a className={clsx('genloom-wordmark', className)} href="#" aria-label="Genloom home">
      <svg viewBox="-1 1.5 34 34" fill="none" aria-hidden="true">
        <path
          d="M8 5v14a8 8 0 0 0 16 0V5M3 10v9a13 13 0 0 0 26 0v-9M13 5v14a3 3 0 0 0 6 0V5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span>genloom</span>
    </a>
  );
}
