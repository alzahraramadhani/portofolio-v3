export type ThemeMode = "light" | "dark";

export type NavSectionId =
  | "home"
  | "portfolio"
  | "about"
  | "resume"
  | "contact";

export interface NavItem {
  id: NavSectionId;
  label: string;
  href: string;
}

export interface SocialLink {
  id: "linkedin" | "instagram" | "tiktok" | "github";
  label: string;
  href: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  titleLines?: string[];
  image: string;
  fullImage?: string;
  tags: string[];
  description: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface AchievementItem {
  number: string;
  label: string;
}

export interface TimelineImage {
  src: string;
  alt: string;
  caption?: string;
  fit?: "cover" | "contain";
}

export interface TimelineItem {
  date: string;
  title: string;
  subtitle?: string;
  sourcePrefix?: string;
  sourceName?: string;
  sourceSuffix?: string;
  sourceHref?: string;
  description?: string;
  badge?: string;
  tags?: string[];
  images?: TimelineImage[];
}

export type ToolCategoryId = "frontend" | "backend" | "mobile-tools";

export interface ToolItem {
  name: string;
  icon: string;
  invertOnDark?: boolean;
}

export interface ToolCategory {
  id: ToolCategoryId;
  title: string;
  items: ToolItem[];
}

export interface TestimonialItem {
  name: string;
  positionPrefix: string;
  company: string;
  companyHref: string;
  avatar: string;
  rating: number;
  quote: string;
  projectHref: string;
}

export interface ProfileInfo {
  firstName: string;
  lastName: string;
  fullName: string;
  avatar: string;
  specializationLines: string[];
  location: string;
  locationHref: string;
  phone: string;
  phoneHref: string;
  aboutEmail: string;
  contactEmail: string;
  mailtoHref: string;
}

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubPinnedRepo {
  name: string;
  description: string;
  url: string;
  language: string | null;
  languageColor: string;
  stars: number;
  forks: number;
  visibility: "Public" | "Private";
}

export interface GitHubActivityData {
  username: string;
  totalContributions: number;
  contributions: GitHubContributionDay[];
  pinnedRepos: GitHubPinnedRepo[];
  syncedAt: string;
  source: "graphql" | "public";
}
