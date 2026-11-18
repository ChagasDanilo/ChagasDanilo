import { useId } from 'react';

type Props = {
  size?: number;
  className?: string;
};

/**
 * "DC" monogram used as the site's brand mark. Mirrors `app/icon.svg`
 * (favicon / apple-icon) so the tab icon and the navbar match.
 */
export function BrandMark({ size = 28, className }: Props) {
  const id = useId();
  const bgId = `${id}-bg`;
  const accentId = `${id}-accent`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#231a3d" />
          <stop offset="1" stopColor="#0b0a0f" />
        </linearGradient>
        <linearGradient id={accentId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c4b5fd" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${bgId})`} />
      <rect
        x=".75"
        y=".75"
        width="62.5"
        height="62.5"
        rx="14.25"
        fill="none"
        stroke="#fff"
        strokeOpacity=".1"
        strokeWidth="1.5"
      />
      <g fill="none" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.5 20.5H15.5A11.5 11.5 0 0 1 15.5 43.5H10.5Z" stroke="#fff" />
        <path d="M53.5 24A11.5 11.5 0 1 0 53.5 40" stroke={`url(#${accentId})`} />
      </g>
    </svg>
  );
}
