import type { Metadata } from 'next';
import { StaticPortfolioRepository } from '@/src/infrastructure/repositories/StaticPortfolioRepository';
import { GetPortfolioDataUseCase } from '@/src/application/use-cases/GetPortfolioDataUseCase';
import { Header } from '@/src/presentation/components/features/header/Header';
import { HeroSection } from '@/src/presentation/components/features/hero/HeroSection';
import { ServicesSection } from '@/src/presentation/components/features/services/ServicesSection';
import { ProjectsSection } from '@/src/presentation/components/features/projects/ProjectsSection';
import { ExperienceSection } from '@/src/presentation/components/features/experience/ExperienceSection';
import { EducationSection } from '@/src/presentation/components/features/education/EducationSection';
import { ContactSection } from '@/src/presentation/components/features/contact/ContactSection';
import { Footer } from '@/src/presentation/components/features/footer/Footer';
import { buildStructuredData } from '@/src/presentation/seo/buildStructuredData';

// Page-level on purpose: in the layout these would leak into the 404 page.
export const metadata: Metadata = {
  alternates: {
    canonical: '/',
    types: { 'text/plain': [{ url: '/llms.txt', title: 'Versão para agentes de IA' }] },
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
};

export default function Home() {
  const repository = new StaticPortfolioRepository();
  const useCase = new GetPortfolioDataUseCase(repository);
  const data = useCase.execute();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildStructuredData(data)).replace(/</g, '\\u003c'),
        }}
      />
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>
      <Header name={data.profile.name} />
      <main id="main-content" className="flex-1">
        <HeroSection profile={data.profile} />
        <ServicesSection services={data.services} />
        <ProjectsSection projects={data.projects} />
        <ExperienceSection experiences={data.experiences} />
        <EducationSection education={data.education} certificates={data.certificates} />
        <ContactSection profile={data.profile} />
      </main>
      <Footer
        name={data.profile.name}
        jobTitle={data.profile.internationalTitle}
        location={data.profile.location}
      />
    </>
  );
}
