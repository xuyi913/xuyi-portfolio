export const siteMeta = {
  title: "My Playlist · Lumi Xu",
  brand: "My Playlist",
  name: "Lumi Xu",
  roles: ["Content Operations", "AI Workflow", "Visual Storytelling"],
  slogan: "Building meaningful content with creativity, data and AI.",
  availability: ["Open to Internship", "Open to Full-time Opportunities"],
};

export const socialLinks = [
  {
    label: "Xiaohongshu",
    value: "rednote: 268369150",
    href: "https://www.xiaohongshu.com",
  },
  {
    label: "Instagram",
    value: "inst: lu.mi94",
    href: "https://instagram.com/lu.mi94",
  },
  { label: "Email", value: "Email", href: "mailto:lumi.xu@example.com" },
  { label: "Resume", value: "Resume", href: "/resume.pdf", download: "Xu-Yi-Resume.pdf" },
  { label: "LinkedIn", value: "LinkedIn", href: "https://linkedin.com" },
];

export const educationTimeline = [
  {
    year: "2026",
    title: "Italy Exchange",
    detail: "Free University of Bozen-Bolzano",
    hover: "strong" as const,
  },
  {
    year: "2024–2027",
    title: "Master",
    detail:
      "M.Des · Visual Communication and Media Design · Nanjing Forestry University",
    hover: "soft" as const,
  },
  {
    year: "2020–2024",
    title: "Bachelor",
    detail: "B.A. · Visual Communication Design · Zhejiang Gongshang University",
    hover: "soft" as const,
  },
];

export const whoAmIIntro =
  "A visual communication student passionate about content, technology and storytelling.";

export const workflowSteps = [
  {
    id: "discover",
    title: "Discover",
    summary:
      "Find valuable ideas from daily observations, comments, trends and user conversations.",
    tools: ["Xiaohongshu", "ChatGPT", "Notion"],
    case: "Collect fragmented ideas from comments, saved posts, travel experiences and daily observations.",
    outcome: "A structured topic pool with clear content opportunities.",
  },
  {
    id: "research",
    title: "Research",
    summary:
      "Use AI to organize information, compare perspectives, identify gaps and validate ideas.",
    tools: ["ChatGPT", "Claude"],
    case: "Compare viewpoints, summarize information and identify missing angles.",
    outcome: "Research brief with stronger storytelling direction.",
  },
  {
    id: "structure",
    title: "Structure",
    summary:
      "Build the content framework, narrative logic and storytelling before writing.",
    tools: ["ChatGPT", "Notion"],
    case: "Design hook, storytelling flow and content structure.",
    outcome: "Complete content outline before writing.",
  },
  {
    id: "create",
    title: "Create",
    summary:
      "Generate scripts, visuals and editing assets with AI, then refine everything manually.",
    tools: ["ChatGPT", "CapCut", "Photoshop", "Figma"],
    case: "Generate scripts, visuals and edit drafts, then refine manually.",
    outcome: "High-quality publish-ready content.",
  },
  {
    id: "optimize",
    title: "Optimize",
    summary:
      "Analyze performance data, summarize insights and continuously improve future content.",
    tools: ["Xiaohongshu Analytics", "Excel", "Notion"],
    case: "Review CTR, saves, comments and engagement after publishing.",
    outcome: "Insights that improve the next content cycle.",
  },
];

export const aiTools = [
  {
    name: "ChatGPT",
    scene: "Draft hooks, scripts and multilingual variants, then refine tone by hand.",
  },
  {
    name: "Claude",
    scene: "Long-form reasoning, critique loops and structured research briefs.",
  },
  {
    name: "Midjourney",
    scene: "Moodboards and concept visuals that guide creative direction.",
  },
  {
    name: "CapCut",
    scene: "Short-form edits, captions and pacing before manual polish.",
  },
  {
    name: "即梦AI",
    scene: "Chinese-market visual generation for social-first creative tests.",
  },
  {
    name: "Figma",
    scene: "Content templates, covers and visual systems for campaigns.",
  },
  {
    name: "Photoshop",
    scene: "Key visuals, retouching and final asset refinement.",
  },
  {
    name: "Illustrator",
    scene: "Identity marks, icons and vector graphics for brand stories.",
  },
  {
    name: "Excel",
    scene: "Performance tracking, CTR/save analysis and content dashboards.",
  },
  {
    name: "Notion",
    scene: "Topic pools, outlines, calendars and workflow documentation.",
  },
];

export const humanCards = [
  {
    title: "Explorer",
    points: ["Exchange Student", "20+ Countries", "Cross-cultural Thinking"],
  },
  {
    title: "Creative Thinker",
    points: ["Visual Storytelling", "Design Thinking", "Creativity"],
  },
  {
    title: "AI Native",
    points: ["AI Workflow", "Automation", "Efficiency"],
  },
  {
    title: "Growth Mindset",
    points: ["Curiosity", "Fast Learner", "Problem Solving"],
  },
];

export const personalValues = [
  "Curiosity",
  "Empathy",
  "Creativity",
  "Consistency",
  "Open-minded",
];

/** Lifestyle moments for the About Me mosaic */
export const lifestyleMoments = [
  {
    src: "/lifestyle/mountains.png",
    index: "01",
    label: "Explorer",
    notes: ["Learning from people, not just places"],
    span: "tall" as const,
    objectPosition: "center center",
    opens: "explorer" as const,
  },
  {
    src: "/lifestyle/salt-pool.png",
    index: "02",
    label: "Open-minded",
    notes: ["Cross-cultural collaboration"],
    span: "normal" as const,
    objectPosition: "center 58%",
  },
  {
    src: "/lifestyle/boat-wave.png",
    index: "03",
    label: "Energy",
    notes: ["Always creating. Always learning"],
    span: "normal" as const,
    objectPosition: "center 40%",
  },
  {
    src: "/lifestyle/climbing.png",
    index: "04",
    label: "Growth Mindset",
    notes: ["Feedback drives growth."],
    span: "tall" as const,
    objectPosition: "center center",
  },
  {
    src: "/lifestyle/sharks.png",
    index: "05",
    label: "Courage",
    notes: ["Trying before knowing"],
    span: "normal" as const,
    objectPosition: "center center",
  },
  {
    src: "/lifestyle/fishing.png",
    index: "06",
    label: "Curiosity",
    notes: ["Questions create better content"],
    span: "normal" as const,
    objectPosition: "center center",
  },
];

export const explorerPopup = {
  title: "Explorer",
  statNumber: "20+",
  statLabel: "Countries",
  countries: [
    "Italy",
    "Germany",
    "Austria",
    "Norway",
    "Sweden",
    "Czech Republic",
    "Hungary",
  ],
  quote:
    "Studying abroad taught me to see design from different cultures.",
};

export const countries = [
  {
    name: "Italy",
    period: "2026",
    note: "Exchange life, design culture, and slow city rhythms.",
    accent: "#D06A63",
  },
  {
    name: "Germany",
    period: "2025–2026",
    note: "Design museums and precise visual systems.",
    accent: "#C4A574",
  },
  {
    name: "Austria",
    period: "2025",
    note: "Classical halls and editorial aesthetics.",
    accent: "#D4B48A",
  },
  {
    name: "Czech Republic",
    period: "2025",
    note: "Old-town textures and street storytelling.",
    accent: "#8B9BB4",
  },
  {
    name: "Hungary",
    period: "2025",
    note: "Thermal baths, color, and night city frames.",
    accent: "#E67A2E",
  },
  {
    name: "Sweden",
    period: "2024–2025",
    note: "Nordic minimalism and lifestyle content.",
    accent: "#2AA8B8",
  },
  {
    name: "Norway",
    period: "2024–2025",
    note: "Landscape light and travel narrative.",
    accent: "#6B7FA3",
  },
];

// Re-export for convenience — canonical data lives in ./internships
export { internships } from "./internships";

/** Compact header stats for Social Media section */
export const socialStats = [
  { label: "Followers", value: "1k+" },
  { label: "Likes", value: "68k+" },
  { label: "Views", value: "100k+" },
];

export const socialBio = [
  "Growing, learning, and creating in my 20s.",
  "Lifestyle · Travel · Exchange Diary",
];

export type SocialFeedColumn = {
  id: string;
  image: string;
  caption: string;
  likes: number;
  overlayTitle?: string;
  href: string;
};

/** Xiaohongshu profile — all feed cards link here */
export const socialProfileUrl =
  "https://www.xiaohongshu.com/user/profile/5a10f65a11be1023d0acc681";

/** Xiaohongshu feed wall — all single tall cards */
export const socialFeed: SocialFeedColumn[] = [
  {
    id: "design-class",
    image: "/social/design-class.jpg",
    caption: "意大利大学的设计课堂在讨论什么？",
    likes: 45,
    href: socialProfileUrl,
  },
  {
    id: "italian-coffee",
    image: "/social/italian-coffee.jpg",
    caption: "像意大利人一样喝一天咖啡☕️",
    likes: 390,
    href: socialProfileUrl,
  },
  {
    id: "duolingo-market",
    image: "/social/duolingo-market.jpg",
    caption: "🇮🇹去意大利菜市场 检验多邻国成果！",
    likes: 91,
    href: socialProfileUrl,
  },
  {
    id: "chinese-dinner",
    image: "/social/chinese-dinner.jpg",
    caption: "中国留子的待客之道❤️‍🔥",
    likes: 42,
    href: socialProfileUrl,
  },
  {
    id: "group-project",
    image: "/social/group-project.jpg",
    caption: "和意大利人🇮🇹做小组作业有多难？",
    likes: 44,
    href: socialProfileUrl,
  },
  {
    id: "south-italy",
    image: "/social/south-italy.jpg",
    caption: "一个人游南意🇮🇹阿马尔菲海岸拉完了",
    likes: 597,
    href: socialProfileUrl,
  },
];

/** @deprecated Prefer socialStats / socialFeed — kept for any leftover imports */
export const socialAnalytics = [
  { label: "Followers", value: "1k+" },
  { label: "Likes", value: "68k+" },
  { label: "Views", value: "100k+" },
];

export const socialPosts = [
  { id: 1, title: "Lifestyle Abroad", metric: "2.1k likes", tone: "#2AA8B8", href: "https://www.xiaohongshu.com" },
  { id: 2, title: "City Night Walk", metric: "1.4k saves", tone: "#6B7FA3", href: "https://www.xiaohongshu.com" },
  { id: 3, title: "Drinks Aesthetics", metric: "3.2k views", tone: "#E67A2E", href: "https://www.xiaohongshu.com" },
  { id: 4, title: "AI Content Workflow", metric: "980 likes", tone: "#D06A63", href: "https://www.xiaohongshu.com" },
  { id: 5, title: "Exchange Diary", metric: "1.1k saves", tone: "#C5A076", href: "https://www.xiaohongshu.com" },
  { id: 6, title: "Visual Notes", metric: "2.8k views", tone: "#8B9BB4", href: "https://www.xiaohongshu.com" },
];

/** @deprecated Prefer portfolioBookPages from ./portfolio */
export const portfolioPages = [
  { id: "cover", title: "Portfolio", subtitle: "Lumi Xu · Visual Works" },
  { id: "brand", title: "Brand", subtitle: "Identity systems & brand worlds" },
  { id: "poster", title: "Poster", subtitle: "Editorial posters & key visuals" },
  { id: "packaging", title: "Packaging", subtitle: "Form, material, and story" },
  { id: "ui", title: "UI", subtitle: "Product interfaces & flows" },
  { id: "interactive", title: "Interactive", subtitle: "Experience-led design" },
  { id: "ai", title: "AI Projects", subtitle: "Generative visuals & workflows" },
  { id: "resume", title: "Resume", subtitle: "Download the full CV" },
];

export {
  portfolioBookPages,
  portfolioPdfUrl,
  PORTFOLIO_PAGE_ASPECT,
} from "./portfolio";

export const contactSkills = [
  "AI",
  "Content",
  "Growth",
  "Design",
  "Strategy",
  "Analytics",
];

export const contactLinks = [
  { label: "Email", value: "lumi.xu@example.com", href: "mailto:lumi.xu@example.com" },
  { label: "LinkedIn", value: "linkedin.com/in/lumi-xu", href: "https://linkedin.com" },
  { label: "Xiaohongshu", value: "@Lumi", href: "https://www.xiaohongshu.com" },
  { label: "WeChat", value: "Available on request", href: "#" },
];
