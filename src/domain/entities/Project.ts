/** product: created by Danilo. employer: led at MoveEdu. other: client, team and open source work. */
export type ProjectCategory = 'product' | 'employer' | 'other';

export interface Project {
  id: string;
  name: string;
  description: string;
  category: ProjectCategory;
  /** Short context such as "Em desenvolvimento". */
  note?: string;
  techStack: string[];
  url?: string;
  repoUrl?: string;
  androidUrl?: string;
  iosUrl?: string;
}
