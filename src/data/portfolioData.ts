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

export const PROFILE_INFO = {
  firstName: "Alex",
  lastName: "Walker",
  fullName: "Alex Walker",
  avatar: "/img/avatars/1024x1024_a01.webp",
  specializationLines: ["UI/UX designer", "and frontend developer"],
  location: "Odesa, Ukraine",
  locationHref: "https://maps.app.goo.gl/xMJXTEUeHkv6kYRQ6",
  phone: "+1 212-708-9400",
  phoneHref: "tel:+12127089400",
  aboutEmail: "hello@yourdomain.com",
  contactEmail: "hello@alexwalker.com",
  mailtoHref: "mailto:example@example.com?subject=Message%20from%20your%20site",
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "portfolio", label: "Portfolio", href: "#portfolio" },
  { id: "about", label: "About Me", href: "#about" },
  { id: "resume", label: "Resume", href: "#resume" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { id: "dribbble", label: "Dribbble", href: "https://dribbble.com/" },
  { id: "behance", label: "Behance", href: "https://www.behance.net/" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  { id: "twitch", label: "Twitch", href: "https://www.twitch.tv/" },
  { id: "pinterest", label: "Pinterest", href: "https://www.pinterest.com/" },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "isometric-house",
    title: "Isometric House",
    thumb: "/img/works/800_w01-thumb.webp",
    fullImage: "/img/works/1400x1400_w01.webp",
    tags: ["Illustrations", "3D Render"],
    opposite: true,
    description:
      "Mauris porttitor lobortis ligula, quis molestie lorem scelerisque eu. Morbi aliquam enim odio.",
  },
  {
    id: "dashboard-template",
    title: "Dashboard Template",
    thumb: "/img/works/800_w02-thumb.webp",
    fullImage: "/img/works/800_w02-thumb.webp",
    tags: ["UI Design", "Figma"],
    opposite: false,
    description:
      "Mauris porttitor lobortis ligula, quis molestie lorem scelerisque eu. Morbi aliquam enim odio, a mollis ipsum tristique eu.",
  },
  {
    id: "notification-icon",
    title: "Notification Icon",
    thumb: "/img/works/800_w03-thumb.webp",
    fullImage: "/img/works/800_w03-thumb.webp",
    tags: ["Illustrations", "3D Render"],
    opposite: false,
    description:
      "Mauris porttitor lobortis ligula, quis molestie lorem scelerisque eu. Morbi aliquam enim odio, a mollis ipsum tristique eu.",
  },
  {
    id: "smart-penguin",
    title: "Smart Penguin",
    thumb: "/img/works/800_w04-thumb.webp",
    fullImage: "/img/works/800_w04-thumb.webp",
    tags: ["Illustrations", "AI Experiment"],
    opposite: true,
    description:
      "Mauris porttitor lobortis ligula, quis molestie lorem scelerisque eu. Morbi aliquam enim odio, a mollis ipsum tristique eu.",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  { number: "40+", label: "Happy clients" },
  { number: "2+", label: "Years of experience" },
  { number: "50+", label: "Projects done" },
];

export const SERVICES: ServiceItem[] = [
  {
    titleLines: ["Frontend", "development"],
    tags: ["UI/UX Design", "Design to Code"],
    description: "I work with HTML/CSS, Framer and WordPress.",
    image: "/img/services/1200x900_s01.webp",
  },
  {
    titleLines: ["Digital art and graphic design"],
    tags: ["Illustrations", "AI Experiments"],
    description:
      "I use Adobe Photoshop, Fresco and Blender to create illustrations and 3D renders for my clients and stocks.",
    image: "/img/services/1200x900_s02.webp",
  },
  {
    titleLines: ["SEO/Digital marketing solutions"],
    tags: ["Social Media", "Analytics"],
    description:
      "Social media content plans, media monitoring, email and text messaging and search engine optimization.",
    image: "/img/services/1200x900_s03.webp",
  },
  {
    titleLines: ["Brand", "identity"],
    tags: ["Logo Design", "Style Guides"],
    description:
      "I help my clients to develop a personality and brand voice, design the brand look and logo.",
    image: "/img/services/1200x900_s04.webp",
  },
];

export const EDUCATION_ITEMS: TimelineItem[] = [
  {
    date: "2020 - 2021",
    title: "Drawing Concentration",
    sourcePrefix: "Course by",
    sourceName: "New York Academy of Art",
    sourceHref: "#0",
    description:
      "Intensive drawing courses that present the fundamental principles of drawing.",
  },
  {
    date: "2021 - 2023",
    title: "UI/UX Design Specialization",
    sourcePrefix: "Course by",
    sourceName: "California Institute of Arts",
    sourceHref: "#0",
    description:
      "Research, design, and prototype effective, visually-driven websites and apps.",
  },
  {
    date: "2025",
    title: "UI/UX Designer",
    sourcePrefix: "Course by",
    sourceName: "Coursera",
    sourceHref: "#0",
    description:
      "This cource is about how to complete the design process from beginning to end.",
  },
];

export const EXPERIENCE_ITEMS: TimelineItem[] = [
  {
    date: "2020 - 2021",
    title: "Illustrator",
    sourcePrefix: "in the",
    sourceName: "Creative Mind",
    sourceSuffix: "agency",
    sourceHref: "#0",
    description:
      "I created original images for a range of digital and printed products.",
  },
  {
    date: "2021 - 2023",
    title: "Graphic Designer",
    sourcePrefix: "in the",
    sourceName: "Moon Light",
    sourceSuffix: "agency",
    sourceHref: "#0",
    description:
      "My job was to create adverts, branding, signage and other media products.",
  },
  {
    date: "2023 - now",
    title: "UI/UX Designer",
    sourcePrefix: "in the",
    sourceName: "Moon Light",
    sourceSuffix: "agency",
    sourceHref: "#0",
    description:
      "I am actively involved in creating user interfaces for mobile apps and websites.",
  },
];

export const TOOLS: ToolItem[] = [
  { name: "Photoshop", icon: "/img/icons/icon-photoshop.svg" },
  { name: "Figma", icon: "/img/icons/icon-figma.svg" },
  { name: "Illustrator", icon: "/img/icons/icon-illustrator.svg" },
  { name: "Sketch", icon: "/img/icons/icon-scketch.svg" },
  { name: "Blender", icon: "/img/icons/icon-blender.svg" },
  { name: "HTML5", icon: "/img/icons/icon-html.svg" },
  { name: "CSS3", icon: "/img/icons/icon-css.svg" },
  { name: "Notion", icon: "/img/icons/icon-notion.svg" },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Alex Tomato",
    positionPrefix: "Brand Manager in",
    company: "Instant Design",
    companyHref: "#0",
    avatar: "/img/avatars/400x400_t01.webp",
    rating: 5,
    quote:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud. Dolore magna aliquam.",
    projectHref: "#0",
  },
  {
    name: "Jenny Pineapple",
    positionPrefix: "SEO in",
    company: "Creative People",
    companyHref: "#0",
    avatar: "/img/avatars/400x400_t02.webp",
    rating: 5,
    quote:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud. Dolore magna aliquam.",
    projectHref: "#0",
  },
];
