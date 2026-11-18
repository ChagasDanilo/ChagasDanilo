type Props = {
  name: string;
};

export function Footer({ name }: Props) {
  return (
    <footer className="border-t border-white/[0.06] py-8 px-6 pb-[max(2rem,env(safe-area-inset-bottom,0px))]">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-400">
        <p className="font-mono tabular-nums">
          © {new Date().getFullYear()} {name}
        </p>
        <p>Construído com Next.js &amp; Clean Architecture</p>
      </div>
    </footer>
  );
}
