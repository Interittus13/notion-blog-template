export type TPostStatus = "Private" | "Public";

export type TPost = {
  id: string;
  date: { start_date: string };
  slug: string;
  tags?: string[];
  category?: string[];
  summary?: string;
  title: string;
  author?: string;
  status: TPostStatus[];
  createdTime: string;
  thumbnail?: string;
  /** Original remote URL — server-side only (cover proxy + blur generation). */
  thumbnailSource?: string;
  coverBlur?: {
    blurLight?: string;
    blurDark?: string;
  };
};

export type TPosts = TPost[];

export interface SocialLink {
  url: string;
  icon: string;
  name?: string;
}

export interface SkillGroup {
  title: string;
  items: Skill[];
}

export interface MeOverview {
  specialty: string;
  specialtyTags: string[];
  footnote: string;
  rolePrimary: string;
  roleSecondary: string;
}

export interface MeConfig {
  site: string;
  name: string;
  nickname: string;
  image: string;
  email: string;
  bio: string;
  social: SocialLink[];
  overview: MeOverview;
  skills: SkillGroup[];
  education: Education[];
  intro: {
    line1: string;
    highlight: string;
    line2: string;
  };
  titles: Record<string, string>;
  roles: string[];
  projects: {
    employee: Project[];
    freelancer: Project[];
    openSource: Project[];
    other: Project[];
  };
}

export interface Skill {
  name: string;
  icon: string;
  color: string;
}

export interface Education {
  name: string;
  degree: string;
  color: string;
  time: string;
}

export interface Project {
  name: string;
  description: string;
  link: string;
  live_url?: string;
  image?: string;
  logo: { light: string; dark: string };
  tip?: string;
  tags?: string[];
  spotlight?: boolean;
  category?: string;
}
