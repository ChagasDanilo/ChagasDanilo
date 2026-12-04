export type SkillLevel = 'expert' | 'advanced' | 'intermediate';

export interface Skill {
  name: string;
  level: SkillLevel;
  category:
    | 'ai'
    | 'mobile'
    | 'frontend'
    | 'backend'
    | 'tools'
    | 'architecture'
    | 'legacy'
    | 'cloud'
    | 'cicd';
}
