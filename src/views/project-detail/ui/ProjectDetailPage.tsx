import { episodes } from "@/entities/episode";
import { architectures, projectDetails, type Project } from "@/entities/project";
import { ScrollReveal } from "@/features/scroll-reveal";
import { ArchDiagram } from "@/widgets/arch-diagram";
import { EpisodeList } from "@/widgets/episode-list";
import { PageHeader } from "@/widgets/page-header";
import { ProjectHero } from "@/widgets/project-hero";
import { ProjectNav } from "@/widgets/project-nav";
import { ProjectOverview } from "@/widgets/project-overview";
import { ProjectResults } from "@/widgets/project-results";
import { ProjectScreens } from "@/widgets/project-screens";
import { RoleTable } from "@/widgets/role-table";
import { SectionTabs } from "@/widgets/section-tabs";
import { SiteFooter } from "@/widgets/site-footer";
import { TechStack } from "@/widgets/tech-stack";

export function ProjectDetailPage({ project }: { project: Project }) {
  const { slug, name, video } = project;
  const detail = projectDetails[slug];
  // 목록에 필요한 값만 브라우저로 보낸다
  const list = episodes[slug].map(({ title, summary, measured, thumbnail }) => ({
    title,
    summary,
    measured,
    thumbnail,
  }));
  return (
    <>
      <PageHeader backHref="/#projects" backLabel="프로젝트 목록" />
      <main>
        <ProjectHero project={project} detail={detail} />
        <SectionTabs />
        <div className="mx-auto max-w-[1200px] px-[56px] pb-[72px] max-md:px-[20px]">
          <ProjectOverview overview={detail.overview} />
          <ProjectScreens
            name={name}
            video={video}
            shape={detail.screenShape}
            screens={detail.screens}
            demoCaption={detail.demoCaption}
          />
          <RoleTable role={detail.role} />
          <TechStack stack={detail.stack} note={detail.stackNote}>
            <ArchDiagram architecture={architectures[slug]} />
          </TechStack>
          <EpisodeList slug={slug} episodes={list} />
          <ProjectResults metrics={detail.metrics} retrospective={detail.retrospective} />
        </div>
        <ProjectNav slug={slug} />
      </main>
      <SiteFooter />
      <ScrollReveal bottomMargin="-12%" />
    </>
  );
}
