import { SiteNav } from "@/components/SiteNav";
import { Hero } from "@/components/sections/Hero";
import { AboutMe } from "@/components/sections/AboutMe";
import { StoryAlbums } from "@/components/sections/StoryAlbums";
import { InternshipSection } from "@/components/sections/InternshipSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { SocialSection } from "@/components/sections/SocialSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { GetInTouchSection } from "@/components/sections/GetInTouchSection";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main className="relative bg-[#090909]">
        <Hero />
        <AboutMe />
        <StoryAlbums />
        <InternshipSection />
        <WorkflowSection />
        <SocialSection />
        <PortfolioSection />
        <GetInTouchSection />
      </main>
    </>
  );
}
