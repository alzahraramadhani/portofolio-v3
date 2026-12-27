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
  id: "dribbble" | "behance" | "instagram" | "twitch" | "pinterest";
  label: string;
  href: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  thumb: string;
  fullImage: string;
  tags: string[];
  opposite: boolean;
  description: string;
}

export interface AchievementItem {
  number: string;
  label: string;
}

export interface ServiceItem {
  titleLines: string[];
  tags: string[];
  description: string;
  image: string;
}

export interface TimelineItem {
  date: string;
  title: string;
  sourcePrefix: string;
  sourceName: string;
  sourceSuffix?: string;
  sourceHref: string;
  description: string;
}

export interface ToolItem {
  name: string;
  icon: string;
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
