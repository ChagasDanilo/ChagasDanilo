import type { PortfolioData } from '@/src/application/use-cases/GetPortfolioDataUseCase';
import { absoluteUrl, siteConfig } from '@/src/presentation/seo/siteConfig';

const PERSON_ID = absoluteUrl('/#person');
const WEBSITE_ID = absoluteUrl('/#website');
const PAGE_ID = absoluteUrl('/#profile-page');

/**
 * schema.org graph describing the site, the profile page and its owner.
 *
 * Projects are typed as CreativeWork instead of MobileApplication on purpose:
 * Google flags app types without price and rating as invalid items, and those
 * values are owned by the stores, not by this portfolio.
 */
export function buildStructuredData({
  profile,
  projects,
  services,
  certificates,
  education,
}: PortfolioData) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: absoluteUrl(),
        name: siteConfig.name,
        alternateName: siteConfig.fullName,
        description: siteConfig.description,
        inLanguage: siteConfig.language,
        publisher: { '@id': PERSON_ID },
      },
      {
        '@type': 'ProfilePage',
        '@id': PAGE_ID,
        url: absoluteUrl(),
        name: siteConfig.title,
        description: siteConfig.description,
        inLanguage: siteConfig.language,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: profile.name,
        alternateName: siteConfig.fullName,
        url: absoluteUrl(),
        image: absoluteUrl(profile.avatarPath),
        jobTitle: [profile.title, profile.internationalTitle],
        description: profile.bio,
        homeLocation: { '@type': 'Place', name: profile.location },
        worksFor: { '@type': 'Organization', name: profile.company },
        sameAs: [profile.socialLinks.linkedin, profile.socialLinks.github],
        knowsAbout: [...new Set(services.flatMap((service) => service.technologies))],
        alumniOf: education.map((item) => ({
          '@type': 'EducationalOrganization',
          name: item.institution,
        })),
        hasCredential: certificates.map((certificate) => ({
          '@type': 'EducationalOccupationalCredential',
          name: certificate.name,
          credentialCategory: 'certificate',
          recognizedBy: { '@type': 'Organization', name: certificate.issuer },
        })),
      },
      ...projects.map((project) => {
        const [url, ...sameAs] = [project.url, project.androidUrl, project.iosUrl].filter(
          (link): link is string => Boolean(link),
        );

        return {
          '@type': 'CreativeWork',
          '@id': absoluteUrl(`/#project-${project.id}`),
          name: project.name,
          description: project.description,
          keywords: project.techStack.join(', '),
          [project.category === 'product' ? 'creator' : 'contributor']: { '@id': PERSON_ID },
          ...(url && { url }),
          ...(sameAs.length > 0 && { sameAs }),
        };
      }),
    ],
  };
}
