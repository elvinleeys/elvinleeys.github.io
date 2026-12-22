import { ScrollReveal } from "@/features/scroll-reveal";
import { Awards } from "@/widgets/awards";
import { Contact } from "@/widgets/contact";
import { Experience } from "@/widgets/experience";
import { HeroBrain } from "@/widgets/hero-brain";
import { ProjectCarousel } from "@/widgets/project-carousel";
import { SiteFooter } from "@/widgets/site-footer";
import { SiteHeader } from "@/widgets/site-header";

export function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroBrain />
        <section
          id="projects"
          tabIndex={-1}
          className="flex scroll-mt-[64px] flex-col gap-[128px] bg-[radial-gradient(ellipse_55%_45%_at_85%_0%,var(--ambient),transparent_70%)] px-[56px] pt-[128px] pb-[64px] outline-none max-md:gap-[88px] max-md:px-[20px] max-md:pt-[88px] max-md:pb-[44px]"
        >
          <ProjectCarousel />
          <Awards />
        </section>
        <Experience />
        <Contact />
      </main>
      <SiteFooter />
      <ScrollReveal bottomMargin="-22%" />
    </>
  );
}
