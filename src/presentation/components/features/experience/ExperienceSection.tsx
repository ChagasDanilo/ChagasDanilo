'use client';

import { motion } from 'framer-motion';
import { ChevronRight, Layers, LayoutList } from 'lucide-react';
import { useRef, useState, type KeyboardEvent } from 'react';
import { Badge } from '@/src/presentation/components/ui/Badge';
import { SectionWrapper } from '@/src/presentation/components/ui/SectionWrapper';
import { SectionTitle } from '@/src/presentation/components/ui/SectionTitle';
import type { Experience } from '@/src/domain/entities/Experience';

const EASE_DS = [0.4, 0, 0.2, 1] as const;

type Props = {
  experiences: Experience[];
};

type ParsedLine = {
  label?: string;
  body: string;
};

function parseDescriptionLines(lines: string[]): {
  intro: string[];
  structured: ParsedLine[];
  plain: string[];
} {
  const intro: string[] = [];
  const structured: ParsedLine[] = [];
  const plain: string[] = [];

  for (const line of lines) {
    const colonIndex = line.indexOf(':');
    const hasPrefix = colonIndex > 0 && colonIndex < 45;

    if (hasPrefix) {
      structured.push({
        label: line.slice(0, colonIndex).trim(),
        body: line.slice(colonIndex + 1).trim(),
      });
    } else if (structured.length === 0) {
      intro.push(line);
    } else {
      plain.push(line);
    }
  }

  if (structured.length === 0) {
    return { intro: [], structured: [], plain: lines };
  }

  return { intro, structured, plain };
}

function ExperienceDossierCard({
  exp,
  index,
  prominent = false,
}: {
  exp: Experience;
  index: number;
  prominent?: boolean;
}) {
  const { intro, structured, plain } = parseDescriptionLines(exp.description);
  const isCurrent = Boolean(exp.current);
  const useNavyHeader = prominent || isCurrent;

  return (
    <article className="rounded-2xl border border-border-base bg-bg-card shadow-ds-md overflow-hidden">
      {/* Dossier Header Band */}
      <header
        className={`relative overflow-hidden px-6 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          useNavyHeader
            ? 'surface-navy bg-navy-600 text-white'
            : 'bg-bg-subtle border-b border-border-base'
        }`}
      >
        {useNavyHeader && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 w-44 h-44 rounded-full bg-white/[0.05]"
          />
        )}

        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <span
              className={`font-mono text-xs font-medium tabular-nums ${
                useNavyHeader ? 'text-teal-300' : 'text-fg-accent'
              }`}
            >
              {`Capítulo ${String(index + 1).padStart(2, '0')}`}
            </span>
            {isCurrent && (
              <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-teal-500/20 text-teal-200 border border-teal-400/30">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-teal-300" />
                <span>Atual</span>
              </span>
            )}
          </div>

          <h3
            className={`text-lg sm:text-xl font-extrabold tracking-[-0.02em] leading-snug ${
              useNavyHeader ? 'text-white' : 'text-fg-base'
            }`}
          >
            {exp.role}
          </h3>
          <p
            className={`mt-1 text-sm font-semibold ${
              useNavyHeader ? 'text-navy-100' : 'text-fg-accent'
            }`}
          >
            {exp.company}
          </p>
        </div>

        <span
          className={`relative z-10 self-start sm:self-center shrink-0 font-mono text-xs font-medium tabular-nums px-3 py-1.5 rounded-lg ${
            useNavyHeader
              ? 'bg-white/10 text-white border border-white/15'
              : 'bg-bg-card text-fg-secondary border border-border-base'
          }`}
        >
          {exp.period}
        </span>
      </header>

      {/* Dossier Body */}
      <div className="p-6">
        {intro.length > 0 && (
          <div className="space-y-3 mb-5 max-w-[66ch]">
            {intro.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm sm:text-[15px] text-fg-secondary leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>
        )}

        {structured.length > 0 && (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {structured.map((item, itemIdx) => {
              const spanFullRow =
                structured.length % 2 === 1 && itemIdx === structured.length - 1;
              return (
                <li
                  key={item.label}
                  className={`${
                    spanFullRow ? 'sm:col-span-2' : ''
                  } rounded-xl border border-border-base bg-bg-subtle p-4 flex flex-col gap-2`}
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[11px] font-medium text-fg-accent tabular-nums shrink-0">
                      {String(itemIdx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-xs font-bold uppercase tracking-[0.04em] text-fg-base">
                      {item.label}
                    </p>
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-fg-secondary leading-relaxed">
                    {item.body}
                  </p>
                </li>
              );
            })}
          </ul>
        )}

        {plain.length > 0 && (
          <ol className="divide-y divide-border-subtle border-y border-border-subtle">
            {plain.map((line, lineIdx) => (
              <li
                key={line}
                className="py-4 flex items-start gap-3.5 text-sm sm:text-[15px] text-fg-secondary leading-relaxed"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-xs font-medium text-fg-accent tabular-nums mt-1 shrink-0"
                >
                  {String(lineIdx + 1).padStart(2, '0')}
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        )}

        <ul
          className="mt-6 pt-4 border-t border-border-subtle flex flex-wrap gap-1.5"
          aria-label={`Tecnologias utilizadas em ${exp.company}`}
        >
          {exp.techStack.map((tech) => (
            <li
              key={tech}
              className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-md bg-bg-subtle border border-border-base text-fg-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function ExperienceSection({ experiences }: Props) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = experiences.length;
    if (count === 0) return;

    let nextIndex: number | null = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <SectionWrapper id="experience" surface="base" spacing="default">
      {/* Top editorial split header with interactive/full toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <SectionTitle
          index="04"
          eyebrow="Experiência"
          title="Trajetória profissional"
          subtitle="De sistemas ERP de missão crítica à liderança técnica de ecossistemas mobile e backend em escala."
        />

        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          aria-pressed={showAll}
          className="self-start md:self-auto inline-flex items-center gap-2 min-h-[var(--target-size)] px-4 py-2 rounded-xl bg-bg-card border border-border-base text-xs font-semibold text-fg-base hover:border-fg-accent hover:text-fg-accent shadow-ds-xs transition-colors duration-200 cursor-pointer shrink-0"
        >
          {showAll ? (
            <>
              <Layers size={14} aria-hidden="true" />
              <span>Modo dossiê interativo</span>
            </>
          ) : (
            <>
              <LayoutList size={14} aria-hidden="true" />
              <span>{`Expandir todas (${experiences.length})`}</span>
            </>
          )}
        </button>
      </div>

      {showAll ? (
        <div className="flex flex-col gap-6">
          {experiences.map((exp, idx) => (
            <ExperienceDossierCard key={exp.id} exp={exp} index={idx} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left selector rail */}
          <div
            role="tablist"
            aria-label="Empresas e capítulos da trajetória"
            className="lg:col-span-4 min-w-0 flex flex-col gap-2.5"
          >
            {experiences.map((exp, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={exp.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`exp-tab-${exp.id}`}
                  aria-selected={isSelected}
                  aria-controls={`exp-panel-${exp.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`group relative w-full text-start rounded-xl p-4 sm:p-5 border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-bg-card border-border-strong border-l-4 border-l-teal-500 shadow-ds-md'
                      : 'bg-bg-subtle border-border-base hover:bg-bg-card hover:border-border-strong'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`font-mono text-[11px] font-medium tabular-nums ${
                        isSelected ? 'text-fg-accent' : 'text-fg-muted'
                      }`}
                    >
                      {`${String(idx + 1).padStart(2, '0')} · ${exp.period}`}
                    </span>
                    {exp.current && (
                      <Badge variant="teal" size="sm" dot>
                        Atual
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p
                        className={`text-[15px] font-bold tracking-[-0.01em] truncate ${
                          isSelected ? 'text-fg-base' : 'text-fg-secondary'
                        }`}
                      >
                        {exp.company}
                      </p>
                      <p className="mt-0.5 text-xs text-fg-muted line-clamp-1">
                        {exp.role}
                      </p>
                    </div>
                    <ChevronRight
                      size={16}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'text-fg-accent translate-x-0.5'
                          : 'text-fg-muted group-hover:text-fg-base'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right active dossier panel */}
          <div className="lg:col-span-8 min-w-0">
            {/* Inactive panels stay in the HTML so crawlers can index every experience */}
            {experiences.map((exp, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <motion.div
                  key={exp.id}
                  role="tabpanel"
                  id={`exp-panel-${exp.id}`}
                  aria-labelledby={`exp-tab-${exp.id}`}
                  hidden={!isSelected}
                  initial={false}
                  animate={isSelected ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                  transition={{ duration: isSelected ? 0.18 : 0, ease: EASE_DS }}
                >
                  <ExperienceDossierCard exp={exp} index={idx} prominent />
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
