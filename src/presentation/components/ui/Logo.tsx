import { BrandMark } from '@/src/presentation/components/ui/BrandMark';

type Props = {
  showSubmark?: boolean;
  className?: string;
};

/**
 * Brand wordmark following Desenvolve Tech typographic grammar:
 * ExtraBold primary name paired with Light wide-tracked uppercase submark.
 */
export function Logo({ showSubmark = true, className = '' }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BrandMark size={32} />
      <span className="flex flex-col leading-none">
        <span className="font-extrabold tracking-[-0.02em] text-[15px] text-fg-brand">
          Danilo Chagas
          <span className="text-fg-accent" aria-hidden="true">
            .
          </span>
        </span>
        {showSubmark && (
          <span className="mt-1 font-light uppercase tracking-[0.2em] text-[9px] text-fg-muted">
            Engenharia
          </span>
        )}
      </span>
    </span>
  );
}
