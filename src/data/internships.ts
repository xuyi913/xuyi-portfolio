export type Internship = {
  id: string;
  company: string;
  companyZh: string;
  logoColor: string;
  logoText: string;
  /** Optional image logo; falls back to logoColor + logoText */
  logoSrc?: string;
  role: string;
  roleShort: string;
  period: string;
  responsibilities: string[];
  achievements: string[];
  projects?: string[];
  reflection: string;
  skills: string[];
};

/** Internship timeline — newest first */
export const internships: Internship[] = [
  {
    id: "tripcom",
    company: "Trip.com",
    companyZh: "携程",
    logoColor: "#2f6fd9",
    logoText: "携程",
    logoSrc: "/logos/trip.png",
    role: "Merchant Operation Intern",
    roleShort: "Merchant Ops Intern",
    period: "2025.05 – 2025.09",
    responsibilities: [
      "Maintained merchant relationships across 700+ hotels in the Lianyungang region, Jiangsu, handling booking settlement and resource listing.",
      "Delivered tiered operation strategies for merchants based on regional demand fluctuation, conversion rate, and product competitiveness.",
      "Led outreach for 30+ potential partner hotels, completing initial negotiations, information collection, and onboarding.",
    ],
    achievements: [
      "Drove the highest single-month regional hotel sales to ¥9W+ through 100+ pricing negotiations with merchants.",
      "Kept the regional price-disadvantage rate below 20% monthly average by monitoring competitor pricing and room availability.",
      "Increased room-night volume by designing loss-leader rooms and bundled packages for high-potential hotels.",
    ],
    reflection:
      "Learned how B2B resource development and data-informed pricing strategy work together to sustain merchant growth on a large travel platform.",
    skills: [
      "Merchant Operations",
      "B2B Negotiation",
      "Pricing Strategy",
      "Data Analysis",
    ],
  },
  {
    id: "netease",
    company: "NetEase Youdao",
    companyZh: "网易有道",
    logoColor: "#e0473a",
    logoText: "有道",
    logoSrc: "/logos/youdao.png",
    role: "Product Operation Intern",
    roleShort: "Product Ops Intern",
    period: "2024.07",
    responsibilities: [
      "Conducted competitive analysis on leading wellness course products (兴趣岛, 红松, 千尺) to identify new product opportunities.",
      "Optimized course detail-page layout and visual design based on competitor benchmarking.",
      "Managed content marketing and push-notification campaigns to drive user reach.",
    ],
    achievements: [
      "Reached 3,000+ users weekly through content marketing and targeted push strategies.",
      "Increased product homepage reach rate by 3% through improved WeChat channel touchpoints.",
      "Supported live-stream data analysis to identify and retain core users across channels.",
    ],
    reflection:
      "Learned how competitive research, content design, and data monitoring combine to inform product iteration decisions.",
    skills: [
      "Competitive Analysis",
      "Content Marketing",
      "Data-Driven Iteration",
    ],
  },
  {
    id: "tesla",
    company: "Tesla China",
    companyZh: "特斯拉中国",
    logoColor: "#cc0000",
    logoText: "TESLA",
    logoSrc: "/logos/tesla.png",
    role: "Growth & Operations Intern",
    roleShort: "Growth Ops Intern",
    period: "2024.03 – 2024.05",
    responsibilities: [
      "Executed 20+ campaigns, including the Cybertruck off-road China tour, regional auto shows, and store openings.",
      "Planned and ran 5 offline owner activities for customer retention and referral-driven acquisition.",
      "Produced online promotional materials (posters, copy, SMS) aligned with sales campaigns.",
      "Resolved 10+ customer complaints, coordinating with the support team.",
    ],
    achievements: [
      "Achieved the highest single-day event results at 60+ test drives, 10+ visits.",
      "Generated 500+ test-drive leads and 50+ UGC check-ins across 5 owner activities.",
      "Drove 10,000+ online leads through campaign promotion; grew official livestream leads from 0 to 10.",
    ],
    reflection:
      "Learned to coordinate online and offline resources simultaneously, and saw firsthand how referral-driven growth compounds through owner communities.",
    skills: [
      "Event Execution",
      "Growth Marketing",
      "Cross-team Coordination",
      "Customer Service",
    ],
  },
  {
    id: "tianyuan",
    company: "Tianyuan Zhuyi",
    companyZh: "田园主义",
    logoColor: "#98D12E",
    logoText: "田园",
    logoSrc: "/logos/tianyuan.png",
    role: "Content Operation Intern",
    roleShort: "Content Ops Intern",
    period: "2023.08 – 2023.11",
    responsibilities: [
      "Planned 10+ replicable community activities across 50+ community groups.",
      "Ran content pipelines for Xiaohongshu and Douyin accounts, from topic selection to scripting and shooting.",
      "Set posting strategy for peak-traffic windows to sustain community engagement.",
    ],
    achievements: [
      "Drove ¥300K+ GMV conversion by optimizing the WeChat mini-program storefront and activity design.",
      "Produced 50+ short-video scripts and 30+ image-text notes, lifting conversion rates on select videos by 50%+.",
      "Posted 200+ engagement replies during high-traffic periods to sustain community activity.",
    ],
    reflection:
      "Learned how community operations and content production reinforce each other — content drives community growth, and community feedback shapes better content.",
    skills: [
      "Community Operations",
      "Content Planning",
      "Social Media Management",
    ],
  },
];
