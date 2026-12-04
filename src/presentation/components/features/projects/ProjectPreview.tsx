import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Sparkles,
  Wrench,
} from 'lucide-react';

type Props = {
  projectId: string;
};

/**
 * Crisp, flat Desenvolve Tech miniature interface previews tailored to each
 * published product (pure vector/HTML chrome, consistent h-48 stage height,
 * with right-hand clearance for the card's floating external-link icon).
 */
export function ProjectPreview({ projectId }: Props) {
  if (projectId === 'moveedu-conecta') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none isolate relative w-full h-48 bg-navy-700 p-4 flex flex-col justify-between overflow-hidden select-none"
      >
        <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-teal-500/15" />

        {/* Mini App Chrome Bar (right-padded for floating action button) */}
        <div className="relative z-10 flex items-center gap-2 pr-11">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-medium text-teal-300 truncate">
            <Building2 size={12} className="shrink-0" />
            <span>Franquia · Painel</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-200 font-mono text-[9px] shrink-0">
            <span className="size-1.5 rounded-full bg-teal-300" />
            Ao vivo
          </span>
        </div>

        {/* Mini Dashboard Surface */}
        <div className="relative z-10 mt-3 flex-1 rounded-xl bg-navy-900/85 border border-white/15 p-3 flex flex-col justify-between gap-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-1.5">
              <p className="font-mono text-[8px] uppercase text-navy-200">Operação</p>
              <p className="mt-0.5 text-sm font-extrabold text-white tabular-nums">99.2%</p>
            </div>
            <div className="rounded-lg bg-teal-500/15 border border-teal-400/25 px-2.5 py-1.5">
              <p className="font-mono text-[8px] uppercase text-teal-200">Relatórios</p>
              <p className="mt-0.5 text-sm font-extrabold text-teal-300 tabular-nums">24/7</p>
            </div>
          </div>

          <div className="flex items-end gap-1.5 h-8 pt-1">
            {[42, 65, 54, 82, 74, 96, 88].map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t ${
                  i >= 5 ? 'bg-teal-400' : 'bg-navy-400/65'
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'ensina-mais') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none isolate relative w-full h-48 bg-navy-50 p-4 flex flex-col justify-between overflow-hidden select-none"
      >
        <div className="relative z-10 flex items-center gap-2 pr-11">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold text-navy-700 truncate">
            <GraduationCap size={13} className="text-teal-600 shrink-0" />
            <span>Jornada do Aluno</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 font-mono text-[9px] font-semibold shrink-0">
            <Bell size={9} />3 avisos
          </span>
        </div>

        <div className="relative z-10 mt-3 flex-1 rounded-xl bg-white border border-slate-200 p-3 shadow-ds-xs flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold text-slate-900">Frequência &amp; Notas</p>
              <p className="text-[9px] text-slate-500">Semestre atual · Acompanhamento</p>
            </div>
            <span className="font-mono text-xs font-bold text-teal-600 tabular-nums">
              92%
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden my-1">
            <div className="h-full w-[92%] rounded-full bg-teal-500" />
          </div>

          <div className="flex items-center justify-between rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5">
            <span className="inline-flex items-center gap-1.5 text-[9.5px] font-semibold text-navy-700">
              <CheckCircle2 size={11} className="text-teal-600" />
              Comunicado escolar lido
            </span>
            <span className="font-mono text-[8.5px] text-slate-500">Hoje</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'prepara-ia') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none isolate relative w-full h-48 bg-navy-800 p-4 flex flex-col justify-between overflow-hidden select-none"
      >
        <div className="pointer-events-none absolute -left-8 -bottom-10 size-32 rounded-full bg-teal-500/15" />

        <div className="relative z-10 flex items-center gap-2 pr-11">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-medium text-teal-300 truncate">
            <Sparkles size={12} className="shrink-0" />
            <span>Trilha · Prepara IA</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-navy-100 font-mono text-[9px] shrink-0">
            <Award size={9} className="text-teal-300" />
            Certificado
          </span>
        </div>

        <div className="relative z-10 mt-3 flex-1 rounded-xl bg-navy-900/90 border border-white/15 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-white">Módulo 04 · IA Aplicada</span>
            <span className="font-mono text-[10px] font-semibold text-teal-300 tabular-nums">
              78%
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-[78%] rounded-full bg-teal-400" />
          </div>

          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {['Aulas', 'Prática', 'Certif.'].map((step, idx) => (
              <div
                key={step}
                className={`rounded-md px-2 py-1 text-center font-mono text-[8.5px] ${
                  idx < 2
                    ? 'bg-teal-500/20 text-teal-200 border border-teal-400/25'
                    : 'bg-white/[0.06] text-navy-200 border border-white/10'
                }`}
              >
                {step}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'microlins') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none isolate relative w-full h-48 bg-teal-50 p-4 flex flex-col justify-between overflow-hidden select-none"
      >
        <div className="relative z-10 flex items-center gap-2 pr-11">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold text-teal-800 truncate">
            <BookOpen size={12} className="text-teal-600 shrink-0" />
            <span>Portal do Aluno</span>
          </span>
          <span className="px-2 py-0.5 rounded-full bg-navy-600 text-white font-mono text-[9px] shrink-0">
            iOS · Android
          </span>
        </div>

        <div className="relative z-10 mt-3 flex-1 rounded-xl bg-white border border-teal-200/80 p-3 shadow-ds-xs flex flex-col justify-between gap-2">
          {[
            { name: 'Trilha Profissional', pct: 85, bar: 'bg-navy-600' },
            { name: 'Atividades Práticas', pct: 94, bar: 'bg-teal-500' },
            { name: 'Emissão de Certificados', pct: 100, bar: 'bg-navy-600' },
          ].map((row) => (
            <div key={row.name} className="space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-semibold text-slate-900">{row.name}</span>
                <span className="font-mono font-semibold text-teal-700 tabular-nums">
                  {`${row.pct}%`}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full ${row.bar}`}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none isolate relative w-full h-48 bg-navy-600 p-4 flex flex-col justify-between overflow-hidden select-none"
    >
      <div className="pointer-events-none absolute -right-8 -bottom-10 size-32 rounded-full bg-white/[0.06]" />

      <div className="relative z-10 flex items-center gap-2 pr-11">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-medium text-teal-300 truncate">
          <Wrench size={12} className="shrink-0" />
          <span>Ordens de Serviço</span>
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-200 font-mono text-[9px] shrink-0">
          <BarChart3 size={9} />
          Ciclo completo
        </span>
      </div>

      <div className="relative z-10 mt-3 flex-1 rounded-xl bg-white p-3 shadow-ds-xs flex flex-col justify-between gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold text-slate-900">
            <ClipboardList size={12} className="text-navy-600 shrink-0" />
            <span>OS #204 · Manutenção Residencial</span>
          </span>
          <span className="px-2 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-700 font-mono text-[8.5px] font-semibold shrink-0">
            Aprovado
          </span>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5 text-[9.5px]">
          <span className="font-medium text-slate-600">Orçamento sincronizado</span>
          <span className="font-mono font-semibold text-navy-700 tabular-nums">Etapa 2/3</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {['Orçamento', 'Execução', 'Entrega'].map((stage, i) => (
            <div
              key={stage}
              className={`rounded-md px-1.5 py-1 text-center font-mono text-[8.5px] font-medium ${
                i < 2
                  ? 'bg-navy-50 text-navy-700 border border-navy-200'
                  : 'bg-teal-50 text-teal-700 border border-teal-200'
              }`}
            >
              {stage}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
