import Image from 'next/image';

type Props = {
  size?: number;
  className?: string;
};

/**
 * Desenvolve Tech circular tree brand mark (mirrors the site favicon).
 */
export function BrandMark({ size = 32, className = '' }: Props) {
  return (
    <span
      className={`brand-mark-ring inline-flex shrink-0 items-center justify-center rounded-full ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src="/favicon.png"
        alt=""
        width={size}
        height={size}
        aria-hidden="true"
        className="w-full h-full rounded-full object-contain"
        priority
      />
    </span>
  );
}
