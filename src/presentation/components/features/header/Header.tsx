import { ThemeToggle } from '@/src/presentation/components/ui/ThemeToggle';

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#contato', label: 'Contato' },
] as const;

export function Header({ name }: { name: string }) {
  return (
    <header className="z-50 border-b border-border-base bg-bg-base pt-[env(safe-area-inset-top,0px)] md:sticky md:top-0">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-8 px-5 py-2.5 sm:px-8">
        <a
          href="#top"
          className="inline-flex min-h-[var(--target-size)] items-center text-lg font-extrabold tracking-[-0.02em] text-fg-brand"
        >
          {name}
        </a>
        <nav
          aria-label="Principal"
          className="order-last -mx-1 basis-full md:order-none md:mx-0 md:ml-auto md:basis-auto"
        >
          <ul className="flex justify-between md:gap-8">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex min-h-[var(--target-size)] items-center px-1 text-sm font-semibold text-fg-secondary transition-colors duration-200 hover:text-fg-accent"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
