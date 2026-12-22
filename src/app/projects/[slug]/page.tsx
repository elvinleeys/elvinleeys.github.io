import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { profile } from "@/entities/profile";
import { projectDetails, projects } from "@/entities/project";
import { ProjectDetailPage } from "@/views/project-detail";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, name } = await find(params);
  return { title: `${name} | ${profile.nameEn}`, description: projectDetails[slug].tagline };
}

export default async function Page({ params }: Props) {
  return <ProjectDetailPage project={await find(params)} />;
}
