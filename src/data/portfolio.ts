import type {
  AchievementItem,
  NavItem,
  PortfolioItem,
  ProfileInfo,
  SocialLink,
  TestimonialItem,
  TimelineItem,
  ToolCategory,
} from "@/types/portfolio";

export const PROFILE_INFO: ProfileInfo = {
  firstName: "Al Zahra",
  lastName: "Ramadhani",
  fullName: "Al Zahra Ramadhani",
  avatar: "/img/avatars/zahra-profile.jpg",
  specializationLines: ["Web and Mobile", "Developer"],
  location: "Malang, Indonesia",
  locationHref: "https://maps.google.com/?q=Malang,+Indonesia",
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
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/al-zahra-ramadhani/",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/jjahrav/",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@sliceofzra",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/alzahraramadhani",
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "frontend-development",
    title: "Frontend development",
    titleLines: ["Frontend", "development"],
    tags: ["UI/UX Design", "Design to Code"],
    description: "I work with HTML/CSS, Framer and WordPress.",
    image: "/img/services/1200x900_s01.webp",
  },
  {
    id: "digital-art-graphic-design",
    title: "Digital art and graphic design",
    titleLines: ["Digital art and graphic design"],
    tags: ["Illustrations", "AI Experiments"],
    description:
      "I use Adobe Photoshop, Fresco and Blender to create illustrations and 3D renders for my clients and stocks.",
    image: "/img/services/1200x900_s02.webp",
  },
  {
    id: "seo-digital-marketing",
    title: "SEO/Digital marketing solutions",
    titleLines: ["SEO/Digital marketing solutions"],
    tags: ["Social Media", "Analytics"],
    description:
      "Social media content plans, media monitoring, email and text messaging and search engine optimization.",
    image: "/img/services/1200x900_s03.webp",
  },
  {
    id: "brand-identity",
    title: "Brand identity",
    titleLines: ["Brand", "identity"],
    tags: ["Logo Design", "Style Guides"],
    description:
      "I help my clients to develop a personality and brand voice, design the brand look and logo.",
    image: "/img/services/1200x900_s04.webp",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  { number: "40+", label: "Happy clients" },
  { number: "2+", label: "Years of experience" },
  { number: "50+", label: "Projects done" },
];

export const EDUCATION_ITEMS: TimelineItem[] = [
  {
    date: "2025 - Present",
    title: "Universitas Negeri Malang",
    subtitle: "Informatics Engineering",
    badge: "Undergraduate",
    description:
      "Pursuing an undergraduate degree in Informatics Engineering with a focus on software engineering, web, and mobile application development.",
  },
  {
    date: "2022 - 2025",
    title: "SMKN 1 Bandung Tulungagung",
    subtitle: "Computer and Network Engineering",
    badge: "Vocational High School",
    description:
      "Completed vocational studies in Computer and Network Engineering, building strong foundations in computer systems, networking, and IT infrastructure.",
  },
];

export const EXPERIENCE_ITEMS: TimelineItem[] = [
  {
    date: "2023 - now",
    title: "UI/UX Designer",
    sourcePrefix: "in the",
    sourceName: "Moon Light",
    sourceSuffix: "agency",
    sourceHref: "#0",
    badge: "Current",
    tags: ["Figma", "Mobile UI", "Web Design"],
    description:
      "I am actively involved in creating user interfaces for mobile apps and websites.",
    images: [
      {
        src: "/img/works/800_w02-thumb.webp",
        alt: "Certificate Preview Placeholder",
        caption: "Certificate",
      },
      {
        src: "/img/services/1200x900_s01.webp",
        alt: "Activity Documentation Placeholder",
        caption: "Activity Documentation",
      },
    ],
  },
  {
    date: "2021 - 2023",
    title: "Graphic Designer",
    sourcePrefix: "in the",
    sourceName: "Moon Light",
    sourceSuffix: "agency",
    sourceHref: "#0",
    badge: "Full-time",
    tags: ["Branding", "Photoshop", "Illustrator"],
    description:
      "My job was to create adverts, branding, signage and other media products.",
  },
  {
    date: "2020 - 2021",
    title: "Illustrator",
    sourcePrefix: "in the",
    sourceName: "Creative Mind",
    sourceSuffix: "agency",
    sourceHref: "#0",
    badge: "Part Time",
    description:
      "I created original images for a range of digital and printed products.",
  },
];

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    items: [
      { name: "React", icon: "/img/icons/icon-react.svg" },
      { name: "Next.js", icon: "/img/icons/icon-nextjs.svg", invertOnDark: true },
      { name: "TypeScript", icon: "/img/icons/icon-typescript.svg" },
      { name: "Tailwind", icon: "/img/icons/icon-tailwindcss.svg" },
      {
        name: "Motion",
        icon: "/img/icons/icon-framermotion.svg",
        invertOnDark: true,
      },
      { name: "JavaScript", icon: "/img/icons/icon-javascript.svg" },
      { name: "HTML5", icon: "/img/icons/icon-html.svg" },
      { name: "CSS3", icon: "/img/icons/icon-css.svg" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    items: [
      { name: "Node.js", icon: "/img/icons/icon-nodejs.svg" },
      {
        name: "Express",
        icon: "/img/icons/icon-express.svg",
        invertOnDark: true,
      },
      { name: "PostgreSQL", icon: "/img/icons/icon-postgresql.svg" },
      { name: "MongoDB", icon: "/img/icons/icon-mongodb.svg" },
      { name: "REST", icon: "/img/icons/icon-restapi.svg" },
      { name: "Prisma", icon: "/img/icons/icon-prisma.svg", invertOnDark: true },
      { name: "Supabase", icon: "/img/icons/icon-supabase.svg" },
    ],
  },
  {
    id: "mobile-tools",
    title: "Mobile & Tools",
    items: [
      { name: "Flutter", icon: "/img/icons/icon-flutter.svg" },
      { name: "Firebase", icon: "/img/icons/icon-firebase.svg" },
      { name: "Git", icon: "/img/icons/icon-git.svg" },
      { name: "Docker", icon: "/img/icons/icon-docker.svg" },
      { name: "Linux", icon: "/img/icons/icon-linux.svg" },
      { name: "Figma", icon: "/img/icons/icon-figma.svg" },
      { name: "Postman", icon: "/img/icons/icon-postman.svg" },
    ],
  },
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
