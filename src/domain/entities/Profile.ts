export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}

export interface Profile {
  name: string;
  title: string;
  /** English job title, the term many recruiters search for. */
  internationalTitle: string;
  focus: string;
  bio: string;
  avatarPath: string;
  location: string;
  company: string;
  socialLinks: SocialLinks;
}
