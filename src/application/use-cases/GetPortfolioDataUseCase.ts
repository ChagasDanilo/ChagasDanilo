import type { IPortfolioRepository } from '@/src/domain/repositories/IPortfolioRepository';
import type { Profile } from '@/src/domain/entities/Profile';
import type { Project } from '@/src/domain/entities/Project';
import type { Experience } from '@/src/domain/entities/Experience';
import type { Service } from '@/src/domain/entities/Service';
import type { Certificate } from '@/src/domain/entities/Certificate';
import type { Education } from '@/src/domain/entities/Education';

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  experiences: Experience[];
  services: Service[];
  certificates: Certificate[];
  education: Education[];
}

export class GetPortfolioDataUseCase {
  constructor(private readonly repository: IPortfolioRepository) {}

  execute(): PortfolioData {
    return {
      profile: this.repository.getProfile(),
      projects: this.repository.getProjects(),
      experiences: this.repository.getExperiences(),
      services: this.repository.getServices(),
      certificates: this.repository.getCertificates(),
      education: this.repository.getEducation(),
    };
  }
}
