import type { IPortfolioRepository } from '@/src/domain/repositories/IPortfolioRepository';
import type { Profile } from '@/src/domain/entities/Profile';
import type { Project } from '@/src/domain/entities/Project';
import type { Experience } from '@/src/domain/entities/Experience';
import type { Service } from '@/src/domain/entities/Service';
import type { Certificate } from '@/src/domain/entities/Certificate';
import type { Education } from '@/src/domain/entities/Education';

export class StaticPortfolioRepository implements IPortfolioRepository {
  getProfile(): Profile {
    return {
      name: 'Danilo Chagas',
      title: 'Engenheiro de Software Sênior',
      internationalTitle: 'Senior Software Engineer',
      focus: 'Mobile, Full Stack e IA',
      bio: 'Crio aplicativos do zero à loja, com a API e a web por trás deles. São 9 anos de experiência. Hoje lidero o mobile da MoveEdu: 4 apps, dezenas de milhares de usuários e 99%+ crash-free.',
      avatarPath: '/danilo-chagas.png',
      location: 'Goiás, Brasil',
      company: 'MoveEdu',
      socialLinks: {
        github: 'https://github.com/ChagasDanilo',
        linkedin: 'https://www.linkedin.com/in/danilo-chagas-amorim/',
        email: 'danilochagas009@gmail.com',
      },
    };
  }

  getServices(): Service[] {
    return [
      {
        id: 'mobile',
        name: 'Aplicativos',
        summary: 'Apps para iPhone e Android, da primeira tela à publicação nas lojas.',
        technologies: ['React Native', 'Expo', 'Expo Router', 'TypeScript', 'Offline-first', 'App Store', 'Google Play'],
      },
      {
        id: 'backend',
        name: 'APIs e back-end',
        summary: 'Regras de negócio, dados e integrações que sustentam o produto.',
        technologies: ['Node.js', 'NestJS', 'Fastify', 'APIs REST', 'BFF', 'PostgreSQL', 'MySQL', 'Redis', 'Clean Architecture', 'SOLID'],
      },
      {
        id: 'web',
        name: 'Sites e sistemas web',
        summary: 'Sites rápidos, painéis administrativos e sistemas internos.',
        technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      },
      {
        id: 'ai',
        name: 'Engenharia de IA',
        summary: 'IA dentro do produto e no dia a dia do time de desenvolvimento.',
        technologies: ['Agentes de IA', 'MCP', 'RAG', 'Agent Harness', 'Context Engineering', 'Prompt Engineering', 'Evals', 'Claude', 'Gemini', 'OpenAI'],
      },
      {
        id: 'delivery',
        name: 'Qualidade e entrega',
        summary: 'Testes, publicação automática e monitoramento em produção.',
        technologies: ['CI/CD', 'EAS Workflows', 'GitHub Actions', 'Jest', 'Vitest', 'Maestro', 'TDD', 'Sentry', 'Crashlytics', 'AWS', 'GCP', 'Firebase', 'Supabase', 'Vercel'],
      },
    ];
  }

  getProjects(): Project[] {
    return [
      {
        id: 'eolo',
        name: 'Eolo',
        description: 'Gestão para técnicos e empresas de climatização: orçamentos, ordens de serviço, PMOC e financeiro, mesmo sem sinal.',
        category: 'product',
        techStack: ['React Native', 'Expo', 'Offline-first', 'Fastify', 'PostgreSQL', 'Redis', 'Next.js'],
        url: 'https://eolo.club',
        androidUrl: 'https://play.google.com/store/apps/details?id=com.desenvolvetech.eolo',
        iosUrl: 'https://apps.apple.com/app/id6850761335',
      },
      {
        id: 'servelar',
        name: 'ServeLar',
        description: 'Marketplace que conecta moradores a diaristas, eletricistas, encanadores e outros profissionais da região.',
        category: 'product',
        techStack: ['React Native', 'Expo', 'Fastify', 'PostGIS', 'Redis', 'Next.js'],
        url: 'https://servelar.club',
        androidUrl: 'https://play.google.com/store/apps/details?id=com.servelarclub.servelar',
        iosUrl: 'https://apps.apple.com/br/app/servelar/id6848246166',
      },
      {
        id: 'orbiclub',
        name: 'OrbiClub',
        description: 'Cartão fidelidade digital por NFC ou QR Code, com selos e cashback, sem o cliente baixar aplicativo.',
        category: 'product',
        techStack: ['Next.js', 'Fastify', 'PostgreSQL', 'NFC', 'Apple Wallet', 'Google Wallet'],
        url: 'https://orbiclub.app',
      },
      {
        id: 'moveedu-conecta',
        name: 'MoveEdu Conecta',
        description: 'Gestão, comunicação e relatórios para franqueados.',
        category: 'employer',
        techStack: ['React Native', 'Expo', 'TypeScript', 'NestJS'],
        androidUrl: 'https://play.google.com/store/apps/details?id=com.moveedu.moveapp',
        iosUrl: 'https://apps.apple.com/br/app/moveedu-conecta/id6746497211',
      },
      {
        id: 'ensina-mais',
        name: 'Ensina Mais',
        description: 'Responsáveis acompanham o aluno e recebem comunicados.',
        category: 'employer',
        techStack: ['React Native', 'Expo', 'TypeScript'],
        androidUrl: 'https://play.google.com/store/apps/details?id=com.moveedu.appensinapais',
        iosUrl: 'https://apps.apple.com/br/app/ensina-mais/id6737055451',
      },
      {
        id: 'prepara-ia',
        name: 'Prepara IA',
        description: 'Cursos, trilhas e certificados para alunos da rede.',
        category: 'employer',
        techStack: ['React Native', 'Expo', 'TypeScript', 'AI/ML'],
        androidUrl: 'https://play.google.com/store/apps/details?id=com.moveedu.prepara',
        iosUrl: 'https://apps.apple.com/br/app/prepara-ia/id6502964269',
      },
      {
        id: 'microlins',
        name: 'Microlins',
        description: 'Cursos, trilhas e certificados para alunos da rede.',
        category: 'employer',
        techStack: ['React Native', 'Expo', 'TypeScript'],
        androidUrl: 'https://play.google.com/store/apps/details?id=com.moveedu.microlins',
        iosUrl: 'https://apps.apple.com/br/app/microlins/id6503015878',
      },
      {
        id: 'moveedu-analytics',
        name: 'MoveEdu Analytics',
        description: 'Plataforma web interna que mede o uso dos apps.',
        category: 'employer',
        note: 'Uso interno',
        techStack: ['React', 'TypeScript', 'NestJS', 'Google Analytics'],
      },
      {
        id: 'agil',
        name: 'Ágil',
        description: 'Site de uma empresa de financiamento de veículos e consignado.',
        category: 'other',
        note: 'Cliente',
        techStack: ['Next.js'],
        url: 'https://agilfinance.com.br',
      },
      {
        id: 'petly',
        name: 'Petly',
        description: 'App de benefícios corporativos para a saúde de pets, feito em equipe.',
        category: 'other',
        note: 'Em desenvolvimento',
        techStack: ['React Native', 'Expo', 'Fastify', 'PostgreSQL', 'Next.js'],
      },
      {
        id: 'sniff',
        name: 'Sniff',
        description: 'Projeto aberto em TypeScript com foco em qualidade de código.',
        category: 'other',
        techStack: ['TypeScript'],
        repoUrl: 'https://github.com/ChagasDanilo/sniff',
      },
      {
        id: 'portfolio',
        name: 'Portfólio',
        description: 'Este site, feito com Next.js e Clean Architecture.',
        category: 'other',
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        repoUrl: 'https://github.com/ChagasDanilo/ChagasDanilo',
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
          'Responsável técnico de ponta a ponta por 4 apps da rede, da arquitetura à publicação, com dezenas de milhares de alunos e gestores ativos.',
          'Desenvolvo microsserviços e APIs BFF em Node.js e NestJS, com Clean Architecture e SOLID.',
          'Arquitetei o CI/CD com EAS Workflows para App Store e Google Play, que reduziu os releases de dias para horas.',
          'Mantenho o crash-free acima de 99% com testes automatizados, E2E e monitoramento em tempo real.',
          'Introduzi Spec-Driven Development e fluxos com agentes de IA, MCP e RAG.',
        ],
        techStack: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'NestJS', 'Clean Architecture', 'IA', 'MCP', 'RAG', 'EAS Workflows', 'Jest', 'React Testing Library', 'Maestro', 'Sentry', 'Crashlytics', 'Google Analytics'],
        current: true,
      },
      {
        id: 'freelance',
        company: 'Autônomo',
        role: 'Consultor e Engenheiro de Software Full Stack & Mobile',
        period: 'mar 2020 - jan 2023',
        description: [
          'Conduzi projetos completos, da descoberta de produto com stakeholders à publicação nas lojas.',
          'App de benefícios pet com autenticação segura, pagamentos recorrentes e monitoramento.',
          'Interface de controle para equipamento médico oftalmológico, com tráfego seguro de dados sensíveis de saúde.',
          'Sistema de ordens de serviço offline-first, com banco de dados local e sincronização.',
          'Plataforma full stack para associações comerciais, com app e API REST.',
        ],
        techStack: ['React Native', 'TypeScript', 'Node.js', 'APIs REST', 'Offline-first', 'PostgreSQL', 'BLE'],
        current: false,
      },
      {
        id: 'foco',
        company: 'Foco Sistemas e Consultoria',
        role: 'Full Stack Developer',
        period: 'dez 2017 - mar 2020',
        description: [
          'Evolução e sustentação de sistemas ERP de missão crítica, para desktop e mobile, em Delphi e Sybase.',
          'Otimização de rotinas complexas e de consultas com alto volume transacional.',
          'Resolução de incidentes críticos em sistemas legados.',
        ],
        techStack: ['Delphi', 'Sybase', 'SQL Server', 'PostgreSQL'],
        current: false,
      },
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
