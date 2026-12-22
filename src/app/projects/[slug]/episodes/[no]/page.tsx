import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { episodes } from "@/entities/episode";
import { profile } from "@/entities/profile";
import { projects } from "@/entities/project";
import { EpisodeDetailPage } from "@/views/episode-detail";

type Props = { params: Promise<{ slug: string; no: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  projects.flatMap(({ slug }) => episodes[slug].map((_, i) => ({ slug, no: String(i + 1) })));

const find = async (params: Props["params"]) => {
  const { slug, no } = await params;
  const project = projects.find((p) => p.slug === slug) ?? notFound();
  const episode = episodes[slug][Number(no) - 1] ?? notFound();
  return { project, episode, no: Number(no) };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project, episode } = await find(params);
  return { title: `${episode.title} | ${project.name} | ${profile.nameEn}`, description: episode.summary };
}

export default async function Page({ params }: Props) {
  const { project, no } = await find(params);
  return <EpisodeDetailPage project={project} episodes={episodes[project.slug]} no={no} />;
}
