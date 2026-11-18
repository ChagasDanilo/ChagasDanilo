export interface SocialLinks {
  github: string;
  linkedin: string;
  email?: string;
}

export interface Profile {
  name: string;
  title: string;
  subtitle: string;
  bio: string;
  avatarUrl: string;
  location: string;
  company: string;
  /** Short production-impact facts shown alongside the hero showcase. */
  highlights: string[];
  socialLinks: SocialLinks;
}
