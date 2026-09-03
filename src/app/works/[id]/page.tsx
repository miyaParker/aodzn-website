import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CaseStudyView from '../../../components/views/CaseStudyView';
import BrandCaseStudyView from '../../../components/views/BrandCaseStudyView';
import { getHomePage, getProjectBySlug, getProjects, getProjectSlugs, getSiteSettings } from '../../../sanity/lib/fetch';

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = await getProjectBySlug(id);

  if (!project) return {};

  return {
    title: `${project.title} — AODZN`,
    description: project.description,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [project, projects, siteSettings, homePage] = await Promise.all([
    getProjectBySlug(id),
    getProjects(),
    getSiteSettings(),
    getHomePage(),
  ]);

  if (!project) notFound();

  // Projects come back ordered by their CMS `order` field, so "next" just
  // walks to the following entry — wrapping to the first project after the
  // last one, so the case study trail never dead-ends.
  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextProject =
    projects.length > 1 && currentIndex !== -1
      ? projects[(currentIndex + 1) % projects.length]
      : undefined;

  const View = project.type === 'Branding' ? BrandCaseStudyView : CaseStudyView;

  return (
    <View
      project={project}
      nextProject={nextProject}
      siteSettings={siteSettings}
      footerCta={homePage.footerCta}
      contactModalContent={homePage.contactModal}
    />
  );
}
