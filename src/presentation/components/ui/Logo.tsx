import { BrandMark } from '@/src/presentation/components/ui/BrandMark';

type Props = {
  className?: string;
};

export function Logo({ className }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ''}`}>
      <BrandMark size={28} className="shrink-0" />
      <span className="font-semibold tracking-tight text-white text-[15px]">
        Danilo Chagas
      </span>
    </span>
  );
}
