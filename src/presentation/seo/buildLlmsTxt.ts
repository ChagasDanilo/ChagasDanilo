import type { PortfolioData } from '@/src/application/use-cases/GetPortfolioDataUseCase';
import type { Project } from '@/src/domain/entities/Project';
import { absoluteUrl, siteConfig } from '@/src/presentation/seo/siteConfig';

const PROJECT_GROUPS: { title: string; category: Project['category'] }[] = [
  { title: 'Produtos próprios', category: 'product' },
  { title: 'Projetos na MoveEdu', category: 'employer' },
  { title: 'Outros projetos', category: 'other' },
];

function formatProject(project: Project): string {
  const links = [
    project.url && `[Site](${project.url})`,
    project.androidUrl && `[Google Play](${project.androidUrl})`,
    project.iosUrl && `[App Store](${project.iosUrl})`,
    project.repoUrl && `[GitHub](${project.repoUrl})`,
  ].filter(Boolean);

  return [
    `### ${project.name}`,
    '',
    project.description,
    '',
    ...(project.note ? [`- Situação: ${project.note}`] : []),
    `- Tecnologias: ${project.techStack.join(', ')}`,
    ...(links.length > 0 ? [`- Links: ${links.join(' · ')}`] : []),
  ].join('\n');
}

/** Renders the portfolio as Markdown following the llms.txt proposal (https://llmstxt.org). */
export function buildLlmsTxt({
  profile,
  projects,
  experiences,
  services,
  certificates,
  education,
}: PortfolioData): string {
  const { github, linkedin, email } = profile.socialLinks;

  const sections = [
    `# ${siteConfig.fullName}`,
    `> ${siteConfig.description}`,
    [
      '## Sobre este site',
      '',
      `${absoluteUrl()} é o portfólio profissional de ${profile.name}. É um site de página única, em português do Brasil, que reúne perfil, serviços, projetos, experiência profissional, formação e contato. Este arquivo traz o mesmo conteúdo em Markdown para consulta por agentes de IA.`,
    ].join('\n'),
    [
      '## Perfil',
      '',
      `- Nome: ${siteConfig.fullName}`,
      `- Cargo: ${profile.title} (${profile.internationalTitle})`,
      `- Foco: ${profile.focus}`,
      `- Empresa atual: ${profile.company}`,
      `- Localização: ${profile.location}`,
      '',
      profile.bio,
    ].join('\n'),
    [
      '## Serviços',
      '',
      ...services.map(
        ({ name, summary, technologies }) => `- ${name}: ${summary} (${technologies.join(', ')})`,
      ),
    ].join('\n'),
    ...PROJECT_GROUPS.map(({ title, category }) =>
      [
        `## ${title}`,
        ...projects.filter((project) => project.category === category).map(formatProject),
      ].join('\n\n'),
    ),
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
      `- [Email](mailto:${email}): ${email}`,
    ].join('\n'),
  ];

  return `${sections.join('\n\n')}\n`;
}
