import type { Episode } from "@/entities/episode";
import type { Project } from "@/entities/project";
import { ScrollReveal } from "@/features/scroll-reveal";
import { EpisodeBody } from "@/widgets/episode-body";
import { EpisodeChapters } from "@/widgets/episode-chapters";
import { EpisodeNav } from "@/widgets/episode-nav";
import { EpisodePlayer } from "@/widgets/episode-player";
import { PageHeader } from "@/widgets/page-header";
import { SiteFooter } from "@/widgets/site-footer";

export function EpisodeDetailPage({ project, episodes, no }: { project: Project; episodes: Episode[]; no: number }) {
  const { slug, name } = project;
  const episode = episodes[no - 1];
  return (
    <>
      <PageHeader backHref={`/projects/${slug}/#episodes`} prefix={name} backLabel="에피소드 목록">
        <span className="text-[14px] whitespace-nowrap text-muted">
          <span className="max-md:hidden">{name} · </span>
          <strong className="text-ink">{no}화</strong> / {episodes.length}화
        </span>
      </PageHeader>
      <main data-project={slug}>
        <EpisodePlayer title={episode.title} video={episode.video} />
        <EpisodeChapters />
        <div className="mx-auto flex max-w-[1008px] flex-col gap-[72px] px-[24px] py-[72px] max-md:gap-[56px] max-md:px-[20px] max-md:py-[56px]">
          <EpisodeBody episode={episode} no={no} />
          <EpisodeNav slug={slug} episodes={episodes} no={no} />
        </div>
      </main>
      <SiteFooter />
      <ScrollReveal bottomMargin="-12%" />
    </>
  );
}
