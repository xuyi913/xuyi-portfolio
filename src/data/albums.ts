export type AlbumId = "internship" | "social" | "portfolio" | "contact";

export interface AlbumCardBlock {
  label: string;
  items?: string[];
}

export interface Album {
  id: AlbumId;
  title: string;
  label: string;
  cover: string;
  cardHeading: string;
  /** Optional italic line under the main card heading */
  cardSubheading?: string;
  cardDescription: string[];
  /** Structured body for cards like Social Media */
  cardBlocks?: AlbumCardBlock[];
  cta: string;
  href: string;
  accent: string;
  /** Hide the small uppercase label above the heading */
  hideCardLabel?: boolean;
}

/** Four story albums for "My Story in Albums" */
export const albums: Album[] = [
  {
    id: "internship",
    title: "Internship",
    label: "INTERNSHIP",
    cover: "/albums/internship-cover.png",
    cardHeading: "Internship",
    hideCardLabel: true,
    cardDescription: [
      "Trip.com — Merchant Operation Intern",
      "NetEase Youdao — Product Operation Intern",
      "Tesla China — Growth & Operations Intern",
      "Tianyuan Zhuyi — Content Operation Intern",
    ],
    cta: "Explore",
    href: "#internship",
    accent: "#F04545",
  },
  {
    id: "social",
    title: "Social Media",
    label: "SOCIAL MEDIA",
    cover: "/albums/social.png",
    cardHeading: "Social Media",
    cardSubheading: "Content & Growth",
    hideCardLabel: true,
    cardDescription: [],
    cardBlocks: [
      {
        label: "Xiaohongshu Account",
        items: [
          "Lifestyle Abroad Account· 1k+ followers",
          "Drinks Account · 1.5k+ followers",
        ],
      },
      {
        label: "AI Content Workflow — ChatGPT · Claude",
      },
    ],
    cta: "View Feed",
    href: "#social-media",
    accent: "#4B8DFF",
  },
  {
    id: "portfolio",
    title: "Portfolio",
    label: "PORTFOLIO",
    cover: "/albums/design.png",
    cardHeading: "Visual Works",
    cardSubheading: "DESIGN PORTFOLIO",
    hideCardLabel: true,
    cardDescription: [
      "01 Information Design",
      "02 Package Design",
      "03 Brand Design",
      "04 Interaction Design",
    ],
    cta: "Open Book",
    href: "#portfolio",
    accent: "#D4A574",
  },
  {
    id: "contact",
    title: "Contact",
    label: "CONTACT",
    cover: "/albums/contact-cover.png",
    cardHeading: "Contact",
    hideCardLabel: true,
    cardDescription: [
      "Email：1943379876@qq.com",
      "Number：+86 18358640982",
      "Resume Download",
    ],
    cta: "Let's Connect",
    href: "#contact",
    accent: "#FF8A3D",
  },
];
