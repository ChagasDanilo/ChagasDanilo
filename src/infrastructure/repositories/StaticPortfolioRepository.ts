import type { IPortfolioRepository } from '@/src/domain/repositories/IPortfolioRepository';
import type { Profile } from '@/src/domain/entities/Profile';
import type { Project } from '@/src/domain/entities/Project';
import type { Experience } from '@/src/domain/entities/Experience';
import type { Skill } from '@/src/domain/entities/Skill';
import type { Certificate } from '@/src/domain/entities/Certificate';
import type { Education } from '@/src/domain/entities/Education';

export class StaticPortfolioRepository implements IPortfolioRepository {
  getProfile(): Profile {
    return {
      name: 'Danilo Chagas',
      title: 'Senior Software Engineer',
      subtitle: 'Mobile, Full Stack & AI Engineering',
      bio: `Engenheiro de Software Sênior com quase 9 anos de trajetória no desenvolvimento de sistemas, especializado em Mobile, Full Stack e Engenharia de IA. Construo produtos com agentes, RAG e MCP e potencializo entregas com fluxos AI-first.
        Minha base técnica foi construída no desenvolvimento de sistemas ERP de missão crítica e alta confiabilidade.
        Hoje, conduzo a liderança técnica e o ciclo completo de engenharia de software, atuando desde o alinhamento estratégico com produto até a arquitetura de APIs BFF, esteiras automatizadas de CI/CD, observabilidade e ecossistemas de desenvolvimento de e com IA (agentes autônomos, servidores MCP, pipelines RAG, Second Brain, Skills e Agent Harness).`,
      avatarUrl: 'https://avatars.githubusercontent.com/u/38306914?v=4',
      location: 'Brasil',
      company: 'MoveEdu',
      highlights: [
        'Dezenas de milhares de usuários',
        '99%+ crash-free',
        'Release: dias → horas',
      ],
      socialLinks: {
        github: 'https://github.com/ChagasDanilo',
        linkedin: 'https://www.linkedin.com/in/danilo-chagas-amorim/',
        email: 'danilochagas009@gmail.com',
      },
    };
  }

  getProjects(): Project[] {
    return [
      {
        id: 'moveedu-conecta',
        name: 'MoveEdu Conecta',
        description: 'App de gestão para franqueados da rede MoveEdu, com comunicação, relatórios e controle operacional da franquia.',
        techStack: ['React Native', 'Expo', 'TypeScript', 'NestJS'],
        androidUrl: 'https://play.google.com/store/apps/details?id=com.moveedu.moveapp',
        iosUrl: 'https://apps.apple.com/us/app/moveedu-conecta/id6746497211',
        featured: true,
      },
      {
        id: 'ensina-mais',
        name: 'Ensina Mais',
        description: 'Plataforma mobile educacional da MoveEdu para responsáveis acompanharem a jornada do aluno e receberem comunicados.',
        techStack: ['React Native', 'Expo', 'TypeScript'],
        androidUrl: 'https://play.google.com/store/apps/details?id=com.moveedu.appensinapais',
        iosUrl: 'https://apps.apple.com/br/app/ensina-mais/id6737055451',
        featured: true,
      },
      {
        id: 'prepara-ia',
        name: 'Prepara IA',
        description: 'App oficial da rede Prepara IA para alunos, com acesso a cursos, trilhas de aprendizado, emissão de certificados e acompanhamento acadêmico.',
        techStack: ['React Native', 'Expo', 'TypeScript', 'AI/ML'],
        androidUrl: 'https://play.google.com/store/apps/details?id=com.moveedu.prepara',
        iosUrl: 'https://apps.apple.com/us/app/prepara-ia/id6502964269',
        featured: true,
      },
      {
        id: 'microlins',
        name: 'Microlins',
        description: 'App oficial da rede Microlins para alunos, com acesso a cursos, trilhas de aprendizado, emissão de certificados e acompanhamento acadêmico.',
        techStack: ['React Native', 'Expo', 'TypeScript'],
        androidUrl: 'https://play.google.com/store/apps/details?id=com.moveedu.microlins',
        iosUrl: 'https://apps.apple.com/us/app/microlins/id6503015878',
        featured: true,
      },
      {
        id: 'moveedu-analytics',
        name: 'MoveEdu Analytics',
        description: 'Plataforma web interna de analytics para acompanhamento de acessos, fluxos e ciclo de vida do usuário em apps mobile da MoveEdu.',
        techStack: ['React', 'TypeScript', 'NestJS', 'Google Analytics'],
        featured: true,
      },
      {
        id: 'servelar',
        name: 'ServeLar',
        description: 'App de gestão de serviços para a rede ServeLar, com controle de ordens de serviço, orçamentos e acompanhamento do ciclo de vida do serviço.',
        techStack: ['React Native', 'Expo', 'TypeScript', 'NestJS', 'PostgreSQL'],
        featured: true,
        url: 'https://servelar.club',
        androidUrl: 'https://play.google.com/store/apps/details?id=com.servelarclub.servelar',
      },
      {
        id: 'sniff',
        name: 'Sniff',
        description: 'Projeto TypeScript com foco em qualidade de código e boas práticas de engenharia.',
        techStack: ['TypeScript'],
        url: 'https://github.com/ChagasDanilo/sniff',
        repoUrl: 'https://github.com/ChagasDanilo/sniff',
        featured: true,
      },
      {
        id: 'aciau',
        name: 'ACIAU',
        description: 'Projeto React Native para Associação Comercial, Industrial e Agropecuária de Uruaçu',
        techStack: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL'],
        featured: false,
      },
      {
        id: 'acaic',
        name: 'ACAIC',
        description: 'Projeto React Native para Associação Comercial, Industrial e Agropecuária de Cristalina',
        techStack: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL'],
        featured: false,
      },
      {
        id: 'portfolio',
        name: 'Portfólio',
        description: 'Este portfólio, construído com Next.js 16, Clean Architecture, Framer Motion e Tailwind CSS v4.',
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
        url: 'https://danilochagas.com',
        repoUrl: 'https://github.com/ChagasDanilo',
        featured: true,
      },
    ];
  }

  getExperiences(): Experience[] {
    return [
      {
        id: 'moveedu',
        company: 'MoveEdu',
        role: 'Senior Mobile & Full Stack Engineer',
        period: 'jan 2023 - presente',
        description: [
          'Liderança e Escala Mobile: Responsável de ponta a ponta pela arquitetura, evolução e publicação de 4 aplicativos estratégicos da rede, atendendo dezenas de milhares de alunos e gestores de franquias em todo o país.',
          'Engenharia de Backend (BFF): Desenvolvimento de serviços e APIs BFF em Node.js e NestJS sob os princípios de Clean Architecture e SOLID, desacoplando o consumo das aplicações mobile e garantindo segurança, escalabilidade e manutenibilidade.',
          'DevOps e Automação: Arquitetura do pipeline de integração e entrega contínua com EAS Workflows para App Store e Google Play, acelerando o ciclo de entrega de novas funcionalidades de dias para poucas horas.',
          'Qualidade de Software: Estruturação da malha de testes unitários e de integração com Jest e React Testing Library, aliada a testes ponta a ponta com Maestro integrados ao CI/CD, blindando fluxos críticos transacionais e de autenticação contra regressões.',
          'Observabilidade e Confiabilidade: Condução do monitoramento de estabilidade e telemetria em tempo real com Sentry, Crashlytics e Google Analytics, mantendo a taxa de sessões livres de falhas (crash-free) consistentemente acima de 99% em produção.',
          'Processos de Engenharia: Introdução da prática de Spec-Driven Development na equipe, padronizando contratos técnicos antes da codificação e eliminando gargalos de comunicação entre produto e engenharia.',
          'Engenharia de & com IA: Arquitetura de fluxos AI-first com Agent Harness, Skills reutilizáveis, subagentes, servidores MCP, bases de conhecimento (Second Brain) e pipelines RAG, acelerando o ciclo de engenharia com alto rigor técnico.',
        ],
        techStack: [
          'React Native',
          'Expo',
          'Expo Router',
          'TypeScript',
          'Node.js',
          'NestJS',
          'AI Agents',
          'MCP',
          'RAG',
          'Agent Harness',
          'EAS Workflows',
          'Jest',
          'Maestro',
          'Sentry',
          'Crashlytics',
        ],
        current: true,
      },
      {
        id: 'freelance',
        company: 'Autônomo',
        role: 'Consultor e Engenheiro de Software Full Stack & Mobile',
        period: 'mar 2020 - jan 2023',
        description: [
          'Atuação no ciclo completo de engenharia de software para múltiplos clientes, conduzindo desde a descoberta de produto e levantamento de requisitos com stakeholders até a arquitetura, desenvolvimento Full Stack e publicação nas lojas de aplicativos.',
          'Gestão de Benefícios Pet: Desenvolvimento completo de aplicativo com autenticação segura, motor de recorrência e pagamentos para assinaturas, catálogo de solicitação de serviços e monitoramento ativo de estabilidade em produção.',
          'Integração com Equipamento Médico: Construção de interface de controle e comunicação direta com hardware de exames oftalmológicos, implementando protocolos rigorosos de segurança e integridade no tráfego de dados sensíveis de saúde.',
          'Sistema de Ordem de Serviços: Arquitetura mobile offline-first com sincronização inteligente e banco de dados local, permitindo a operação contínua e geração de orçamentos em campo mesmo em áreas sem conectividade.',
          'Plataforma para Associações Comerciais: Arquitetura e desenvolvimento Full Stack (aplicativo mobile e API RESTful) integrando associações, lojistas e consumidores finais em um ecossistema digital único.',
        ],
        techStack: [
          'React Native',
          'TypeScript',
          'Node.js',
          'APIs RESTful',
          'PostgreSQL',
          'Offline-First',
          'BLE/Hardware',
        ],
        current: false,
      },
      {
        id: 'foco',
        company: 'Foco Sistemas e Consultoria',
        role: 'Full Stack Developer',
        period: 'dez 2017 - mar 2020',
        description: [
          'Engenharia, evolução e sustentação de sistemas ERP de missão crítica para ambientes desktop e mobile utilizando Delphi e banco de dados relacional Sybase.',
          'Otimização de rotinas complexas de negócio e consultas de banco de dados, elevando a performance e a escalabilidade das aplicações em ambientes de produção com alto volume transacional.',
          'Diagnóstico avançado e resolução de incidentes críticos em sistemas legados, assegurando alta disponibilidade e integridade de dados nas operações financeiras e gerenciais dos clientes.',
        ],
        techStack: ['Delphi', 'Sybase', 'SQL Server', 'PostgreSQL'],
        current: false,
      },
    ];
  }

  getSkills(): Skill[] {
    return [
      { name: 'Agentes de IA', level: 'expert', category: 'ai' },
      { name: 'MCP (Model Context Protocol)', level: 'expert', category: 'ai' },
      { name: 'Agent Harness', level: 'expert', category: 'ai' },
      { name: 'Skills & Subagentes', level: 'expert', category: 'ai' },
      { name: 'Context Engineering', level: 'expert', category: 'ai' },
      { name: 'Spec-Driven AI Workflows', level: 'expert', category: 'ai' },
      { name: 'RAG (Retrieval-Augmented Generation)', level: 'advanced', category: 'ai' },
      { name: 'Second Brain & Knowledge Base', level: 'advanced', category: 'ai' },
      { name: 'Tool Calling & Orquestração', level: 'advanced', category: 'ai' },
      { name: 'Prompt Engineering & Evals', level: 'advanced', category: 'ai' },
      { name: 'LLMs (Claude, Gemini, OpenAI)', level: 'advanced', category: 'ai' },

      { name: 'React Native', level: 'expert', category: 'mobile' },
      { name: 'Expo', level: 'expert', category: 'mobile' },
      { name: 'Expo Router', level: 'expert', category: 'mobile' },
      { name: 'TypeScript', level: 'expert', category: 'mobile' },

      { name: 'React', level: 'advanced', category: 'frontend' },
      { name: 'Next.js', level: 'advanced', category: 'frontend' },
      { name: 'Tailwind CSS', level: 'advanced', category: 'frontend' },

      { name: 'Node.js', level: 'expert', category: 'backend' },
      { name: 'NestJS', level: 'advanced', category: 'backend' },
      { name: 'Fastify', level: 'advanced', category: 'backend' },
      { name: 'APIs RESTful', level: 'advanced', category: 'backend' },
      { name: 'SQL e NoSQL', level: 'advanced', category: 'backend' },
      { name: 'PostgreSQL', level: 'advanced', category: 'backend' },
      { name: 'MySQL', level: 'advanced', category: 'backend' },

      { name: 'Clean Architecture', level: 'advanced', category: 'architecture' },
      { name: 'SOLID', level: 'advanced', category: 'architecture' },
      { name: 'Arquitetura Offline-First', level: 'advanced', category: 'architecture' },
      { name: 'Architecture Design', level: 'advanced', category: 'architecture' },
      { name: 'MVVM', level: 'advanced', category: 'architecture' },
      { name: 'Spec-Driven Development', level: 'advanced', category: 'architecture' },
      { name: 'TDD', level: 'advanced', category: 'architecture' },

      { name: 'AWS', level: 'advanced', category: 'cloud' },
      { name: 'GCP', level: 'advanced', category: 'cloud' },
      { name: 'Firebase', level: 'advanced', category: 'cloud' },
      { name: 'Supabase', level: 'advanced', category: 'cloud' },
      { name: 'Vercel', level: 'advanced', category: 'cloud' },
      { name: 'Digital Ocean', level: 'advanced', category: 'cloud' },

      { name: 'Jest / React Testing Library', level: 'advanced', category: 'tools' },
      { name: 'Maestro', level: 'advanced', category: 'tools' },
      { name: 'Vitest', level: 'advanced', category: 'tools' },
      { name: 'Sentry', level: 'advanced', category: 'tools' },
      { name: 'Crashlytics', level: 'advanced', category: 'tools' },
      { name: 'Google Analytics', level: 'advanced', category: 'tools' },
      { name: 'Git', level: 'advanced', category: 'tools' },
      { name: 'Google Play', level: 'advanced', category: 'tools' },
      { name: 'App Store', level: 'advanced', category: 'tools' },

      { name: 'EAS Workflows', level: 'advanced', category: 'cicd' },
      { name: 'GitHub Actions', level: 'advanced', category: 'cicd' },
      { name: 'CI/CD', level: 'advanced', category: 'cicd' },

      { name: 'Delphi', level: 'advanced', category: 'legacy' },
      { name: 'Sybase', level: 'advanced', category: 'legacy' },
    ];
  }

  getCertificates(): Certificate[] {
    return [
      { id: '1', name: 'Expo e React Native', issuer: 'Coffstack', year: 2026 },
      { id: '2', name: 'Profissional TypeScript', issuer: 'Coffstack', year: 2026 },
      { id: '3', name: 'Profissional React Native', issuer: 'Coffstack', year: 2026 },
      { id: '4', name: 'Especialização em Navegação com Expo Router', issuer: 'Rocketseat', year: 2025 },
      { id: '5', name: 'Clean Code', issuer: 'Rocketseat', year: 2023 },
    ];
  }

  getEducation(): Education[] {
    return [
      {
        id: 'bsi',
        name: 'Bacharelado em Sistemas de Informação',
        institution: 'Universidade Cruzeiro do Sul',
        period: '2024 - ago 2026',
        current: false,
      },
      {
        id: 'ifg',
        name: 'Curso Técnico Integrado em Informática',
        institution: 'Instituto Federal de Goiás (IFG)',
        period: 'jan 2014 - dez 2018',
        current: false,
      },
    ];
  }
}
