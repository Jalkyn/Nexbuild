export type Locale = 'en' | 'fr';

export type ProjectCategory = 'ai' | 'robotics' | 'web' | 'data';

export type Project = {
  id: string;
  name: string;
  category: ProjectCategory;
  tags_en: string[];
  tags_fr: string[];
  description_en: string;
  description_fr: string;
  stack: string[];
  github: string | null;
  huggingface?: string | null;
  featured?: boolean;
};

export type TeamMember = {
  id: string;
  name: string;
  role_en: string;
  role_fr: string;
  skills_en: string[];
  skills_fr: string[];
  github?: string;
  linkedin?: string;
  email?: string;
  photo?: string;
  /** CSS object-position value for face-centering, e.g. 'center 20%' */
  photoPosition?: string;
};

export type Client = {
  name: string;
  name_fr: string;
  description_en: string;
  description_fr: string;
  logo: string;
};

export type Award = {
  title_en: string;
  title_fr: string;
  place_en: string;
  place_fr: string;
  year: string;
  event_en: string;
  event_fr: string;
};
