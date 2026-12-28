import type { PortfolioData } from '@/src/application/use-cases/GetPortfolioDataUseCase';
import type { Project } from '@/src/domain/entities/Project';
import type { Skill } from '@/src/domain/entities/Skill';
import { absoluteUrl, siteConfig } from '@/src/presentation/seo/siteConfig';

const SKILL_CATEGORY_LABELS: Record<Skill['category'], string> = {
  ai: 'Engenharia de IA',
  mobile: 'Mobile',
  frontend: 'Front-end',
  backend: 'Back-end',
  architecture: 'Arquitetura e práticas',
  cloud: 'Cloud e plataformas',
  tools: 'Testes, telemetria e lojas',
  cicd: 'CI/CD e deploy',
  legacy: 'Base ERP e legado',
};

function formatProject(project: Project): string {
  const links = [
    project.url && project.url !== project.repoUrl && `[Site](${project.url})`,
    project.androidUrl && `[Google Play](${project.androidUrl})`,
    project.iosUrl && `[App Store](${project.iosUrl})`,
    project.repoUrl && `[GitHub](${project.repoUrl})`,
  ].filter(Boolean);

  return [
    `### ${project.name}`,
    '',
    project.description,
    '',
    `- Tecnologias: ${project.techStack.join(', ')}`,
    ...(links.length > 0 ? [`- Links: ${links.join(' · ')}`] : []),
  ].join('\n');
}

/** Renders the portfolio as Markdown following the llms.txt proposal (https://llmstxt.org). */
export function buildLlmsTxt({
  profile,
  projects,
  experiences,
  skills,
  certificates,
  education,
}: PortfolioData): string {
  const bio = profile.bio
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const skillLines = Object.entries(SKILL_CATEGORY_LABELS).map(([category, label]) => {
    const names = skills.filter((skill) => skill.category === category).map((skill) => skill.name);
    return `- ${label}: ${names.join(', ')}`;
  });

  const { github, linkedin, email } = profile.socialLinks;

  const sections = [
    `# ${siteConfig.fullName}`,
    `> ${siteConfig.description}`,
    [
      '## Sobre este site',
      '',
      `${absoluteUrl()} é o portfólio profissional de ${profile.name}. É um site de página única, em português do Brasil, que reúne perfil, competências, projetos e aplicativos publicados, experiência profissional, formação e contato. Este arquivo traz o mesmo conteúdo em Markdown para consulta por agentes de IA.`,
    ].join('\n'),
    [
      '## Perfil',
      '',
      `- Nome: ${siteConfig.fullName}`,
      `- Cargo: ${profile.title} (${profile.subtitle})`,
      `- Empresa atual: ${profile.company}`,
      `- Localização: ${profile.location}`,
      `- Destaques: ${profile.highlights.join('; ')}`,
      '',
      bio.join('\n\n'),
    ].join('\n'),
    ['## Competências', '', ...skillLines].join('\n'),
    ['## Projetos e aplicativos', ...projects.map(formatProject)].join('\n\n'),
    [
      '## Experiência profissional',
      ...experiences.map((experience) =>
        [
          `### ${experience.role} · ${experience.company}`,
          '',
          `Período: ${experience.period}`,
          '',
          ...experience.description.map((line) => `- ${line}`),
          `- Tecnologias: ${experience.techStack.join(', ')}`,
        ].join('\n'),
      ),
    ].join('\n\n'),
    [
      '## Formação e certificados',
      '',
      ...education.map((item) => `- ${item.name}, ${item.institution} (${item.period})`),
      ...certificates.map((item) => `- Certificado: ${item.name}, ${item.issuer} (${item.year})`),
    ].join('\n'),
    [
      '## Links e contato',
      '',
      `- [Portfólio](${absoluteUrl()}): página principal`,
      `- [LinkedIn](${linkedin}): perfil profissional`,
      `- [GitHub](${github}): código aberto`,
      ...(email ? [`- [Email](mailto:${email}): ${email}`] : []),
    ].join('\n'),
  ];

  return `${sections.join('\n\n')}\n`;
}
