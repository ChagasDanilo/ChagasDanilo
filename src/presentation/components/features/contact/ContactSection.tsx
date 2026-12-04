'use client';

import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { GitHubIcon, LinkedInIcon } from '@/src/presentation/components/ui/icons';
import { SectionWrapper } from '@/src/presentation/components/ui/SectionWrapper';
import { SectionTitle } from '@/src/presentation/components/ui/SectionTitle';
import type { Profile } from '@/src/domain/entities/Profile';

type Props = {
  profile: Profile;
};

export function ContactSection({ profile }: Props) {
  const formId = useId();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const email = profile.socialLinks.email ?? 'danilochagas009@gmail.com';

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copyText = async (value: string, onDone: (state: boolean) => void) => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(value);
      onDone(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => onDone(false), 2400);
    } catch {
      // Clipboard may be unavailable; direct links stay accessible.
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const senderName = String(data.get('name') ?? '').trim();
    const senderEmail = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim() || 'Contato via portfólio';
    const message = String(data.get('message') ?? '').trim();

    const bodyText = `Olá Danilo,\n\n${message}\n\nEnviado por ${senderName} (${senderEmail})`;
    setSubmittedPayload(`Assunto: ${subject}\n\n${bodyText}`);

    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <SectionWrapper id="contact" surface="base" spacing="spacious" className="flex-1">
      <div className="rounded-3xl border border-border-base bg-bg-card p-6 sm:p-10 shadow-ds-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Direct contact channels */}
          <div className="lg:col-span-5 min-w-0">
            <SectionTitle
              index="06"
              eyebrow="Contato"
              title="Vamos conversar"
              subtitle="Tem um projeto em mente ou quer trocar uma ideia sobre engenharia? Envie uma mensagem ou fale diretamente pelos canais abaixo."
            />

            <ul className="mt-8 flex flex-col gap-3.5">
              <li className="flex items-center justify-between gap-3 rounded-xl border border-border-base bg-bg-subtle px-4 py-3">
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <span
                    aria-hidden="true"
                    className="size-10 rounded-xl bg-bg-teal-soft border border-border-teal-soft text-fg-teal-soft inline-flex items-center justify-center shrink-0"
                  >
                    <Mail size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-fg-muted">
                      Email
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-fg-base group-hover:text-fg-accent truncate transition-colors">
                      {email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyText(email, setCopiedEmail)}
                  aria-label="Copiar endereço de email"
                  className="inline-flex items-center justify-center size-10 rounded-lg bg-bg-card border border-border-base text-fg-secondary hover:text-fg-accent hover:border-border-teal-soft transition-colors cursor-pointer shrink-0"
                >
                  {copiedEmail ? (
                    <Check size={15} className="text-fg-accent" aria-hidden="true" />
                  ) : (
                    <Copy size={15} aria-hidden="true" />
                  )}
                </button>
              </li>

              <li>
                <a
                  href={profile.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border-base bg-bg-subtle px-4 py-3 hover:border-border-strong transition-colors"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      aria-hidden="true"
                      className="size-10 rounded-xl bg-bg-navy-soft border border-border-navy-soft text-fg-navy-soft inline-flex items-center justify-center shrink-0"
                    >
                      <LinkedInIcon size={16} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-fg-muted">
                        LinkedIn
                      </span>
                      <span className="block text-xs sm:text-sm font-semibold text-fg-base group-hover:text-fg-accent truncate transition-colors">
                        /in/danilo-chagas-amorim
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="text-fg-muted group-hover:text-fg-accent shrink-0 transition-colors"
                  />
                </a>
              </li>

              <li>
                <a
                  href={profile.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border-base bg-bg-subtle px-4 py-3 hover:border-border-strong transition-colors"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      aria-hidden="true"
                      className="size-10 rounded-xl bg-bg-navy-soft border border-border-navy-soft text-fg-navy-soft inline-flex items-center justify-center shrink-0"
                    >
                      <GitHubIcon size={16} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-fg-muted">
                        GitHub
                      </span>
                      <span className="block text-xs sm:text-sm font-semibold text-fg-base group-hover:text-fg-accent truncate transition-colors">
                        /ChagasDanilo
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="text-fg-muted group-hover:text-fg-accent shrink-0 transition-colors"
                  />
                </a>
              </li>

              <li className="flex items-center gap-3 rounded-xl border border-border-base bg-bg-subtle px-4 py-3">
                <span
                  aria-hidden="true"
                  className="size-10 rounded-xl bg-bg-teal-soft border border-border-teal-soft text-fg-teal-soft inline-flex items-center justify-center shrink-0"
                >
                  <MapPin size={16} />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-fg-muted">
                    Localização
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-fg-base">
                    {`${profile.location} · Trabalho remoto`}
                  </p>
                </div>
              </li>
            </ul>

            <span className="sr-only" aria-live="polite">
              {copiedEmail ? 'Endereço de email copiado para a área de transferência.' : ''}
            </span>
          </div>

          {/* Right column: Accessible Quick Message Composer Form */}
          <div className="lg:col-span-7 min-w-0">
            <form
              onSubmit={handleSubmit}
              aria-labelledby={`${formId}-heading`}
              className="rounded-2xl border border-border-base bg-bg-subtle p-5 sm:p-7 space-y-5"
            >
              <h3 id={`${formId}-heading`} className="sr-only">
                Enviar mensagem direta por email
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor={`${formId}-name`}
                    className="text-xs font-semibold text-fg-base"
                  >
                    Seu nome <span aria-hidden="true" className="text-fg-accent">*</span>
                  </label>
                  <input
                    id={`${formId}-name`}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="Como prefere ser chamado"
                    className="min-h-[48px] w-full rounded-xl border border-border-strong bg-bg-card px-4 py-2.5 text-base text-fg-base placeholder:text-fg-muted transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor={`${formId}-email`}
                    className="text-xs font-semibold text-fg-base"
                  >
                    Seu email <span aria-hidden="true" className="text-fg-accent">*</span>
                  </label>
                  <input
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    placeholder="voce@empresa.com"
                    className="min-h-[48px] w-full rounded-xl border border-border-strong bg-bg-card px-4 py-2.5 text-base text-fg-base placeholder:text-fg-muted transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor={`${formId}-subject`}
                  className="text-xs font-semibold text-fg-base"
                >
                  Assunto <span aria-hidden="true" className="text-fg-accent">*</span>
                </label>
                <input
                  id={`${formId}-subject`}
                  name="subject"
                  type="text"
                  required
                  enterKeyHint="next"
                  placeholder="Projeto mobile, consultoria ou oportunidade"
                  className="min-h-[48px] w-full rounded-xl border border-border-strong bg-bg-card px-4 py-2.5 text-base text-fg-base placeholder:text-fg-muted transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor={`${formId}-message`}
                  className="text-xs font-semibold text-fg-base"
                >
                  Sua mensagem <span aria-hidden="true" className="text-fg-accent">*</span>
                </label>
                <textarea
                  id={`${formId}-message`}
                  name="message"
                  rows={4}
                  required
                  placeholder="Conte um pouco sobre o desafio, prazo ou ideia..."
                  className="min-h-[124px] w-full resize-y rounded-xl border border-border-strong bg-bg-card px-4 py-3 text-base text-fg-base placeholder:text-fg-muted transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-bg-primary text-white text-sm font-semibold hover:bg-bg-primary-hover transition-colors duration-200 shadow-ds-brand cursor-pointer"
              >
                <span>Enviar Mensagem</span>
                <Send size={15} aria-hidden="true" />
              </button>

              {submittedPayload && (
                <div
                  role="status"
                  className="rounded-xl border border-border-teal-soft bg-bg-teal-soft px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-fg-teal-soft"
                >
                  <p className="font-medium">
                    Seu aplicativo de email foi aberto com a mensagem preenchida.
                  </p>
                  <button
                    type="button"
                    onClick={() => copyText(submittedPayload, setCopiedMessage)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-card border border-border-teal-soft text-fg-base font-semibold hover:opacity-90 cursor-pointer"
                  >
                    {copiedMessage ? (
                      <>
                        <Check size={13} className="text-fg-accent" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        <span>Copiar texto</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
