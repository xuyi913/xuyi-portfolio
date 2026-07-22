/** Design portfolio flipbook — pages rendered from Freemover Portfolio.pdf */

/** PDF spread size in points: 1684 × 595 → rendered 1600 × 566 */
export const PORTFOLIO_PAGE_ASPECT = 1600 / 566;

export const portfolioPdfUrl = "/portfolio/xu-yi-portfolio.pdf";

export type PortfolioBookPage = {
  id: string;
  index: number;
  src: string;
  alt: string;
};

/** Pages 1–20 of the portfolio PDF (open-book landscape spreads) */
export const portfolioBookPages: PortfolioBookPage[] = Array.from(
  { length: 20 },
  (_, i) => {
    const n = i + 1;
    const pad = String(n).padStart(2, "0");
    return {
      id: `page-${pad}`,
      index: n,
      src: `/portfolio/pages/${pad}.jpg`,
      alt: `Portfolio page ${n}`,
    };
  },
);
