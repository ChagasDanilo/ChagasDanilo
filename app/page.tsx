import { StaticPortfolioRepository } from '@/src/infrastructure/repositories/StaticPortfolioRepository';
import { GetPortfolioDataUseCase } from '@/src/application/use-cases/GetPortfolioDataUseCase';
import { Navbar } from '@/src/presentation/components/features/navbar/Navbar';
import { HeroSection } from '@/src/presentation/components/features/hero/HeroSection';
import { AboutSection } from '@/src/presentation/components/features/about/AboutSection';
import { SkillsSection } from '@/src/presentation/components/features/skills/SkillsSection';
import { ProjectsSection } from '@/src/presentation/components/features/projects/ProjectsSection';
import { ExperienceSection } from '@/src/presentation/components/features/experience/ExperienceSection';
import { CertificatesSection } from '@/src/presentation/components/features/certificates/CertificatesSection';
import { ContactSection } from '@/src/presentation/components/features/contact/ContactSection';
import { Footer } from '@/src/presentation/components/features/footer/Footer';

export default function Home() {
  const repository = new StaticPortfolioRepository();
  const useCase = new GetPortfolioDataUseCase(repository);
  const data = useCase.execute();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>
      <Navbar />
      <main id="main-content" className="flex-1 flex flex-col">
        <HeroSection profile={data.profile} projects={data.projects} />
        <AboutSection profile={data.profile} />
        <SkillsSection skills={data.skills} />
        <ProjectsSection projects={data.projects} />
        <ExperienceSection experiences={data.experiences} />
        <CertificatesSection certificates={data.certificates} education={data.education} />
        <ContactSection profile={data.profile} />
      </main>
      <Footer name={data.profile.name} />
    </>
  );
}
