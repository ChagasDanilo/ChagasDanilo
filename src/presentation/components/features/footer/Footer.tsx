import { ArrowUp } from 'lucide-react';
import { Logo } from '@/src/presentation/components/ui/Logo';

type Props = {
  name: string;
};

const FOOTER_LINKS = [
  { href: '#about', label: 'Sobre' },
  { href: '#skills', label: 'Stack' },
  { href: '#projects', label: 'Projetos' },
  { href: '#experience', label: 'Experiência' },
  { href: '#contact', label: 'Contato' },
] as const;

export function Footer({ name }: Props) {
  return (
    <footer className="bg-bg-subtle text-fg-secondary border-t border-border-base pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom,0px))] px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-7 border-b border-border-subtle">
          <a
            href="#top"
            aria-label={`${name}, voltar ao início`}
            className="inline-flex items-center self-start min-h-[var(--target-size)] rounded-lg hover:opacity-90 transition-opacity"
          >
            <Logo />
          </a>

          <nav aria-label="Rodapé" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex items-center min-h-[var(--target-size)] text-xs font-medium text-fg-secondary hover:text-fg-base transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#top"
              aria-label="Voltar ao topo da página"
              className="inline-flex items-center justify-center size-10 rounded-xl bg-bg-card border border-border-base text-fg-base hover:border-fg-accent hover:text-fg-accent shadow-ds-xs transition-colors"
            >
              <ArrowUp size={15} aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-fg-muted">
          <p className="font-mono tabular-nums">
            {`© ${new Date().getFullYear()} ${name}. Todos os direitos reservados.`}
          </p>
          <p>Next.js · Clean Architecture · Desenvolve Tech Design System</p>
        </div>
      </div>
    </footer>
  );
}
