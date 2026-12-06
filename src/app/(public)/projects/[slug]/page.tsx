import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { getProjectBySlug } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  return { title: project?.title ?? "Project" };
}

async function ProjectDetails({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="py-16 md:py-24">
      <Container className="max-w-3xl">
        <ButtonLink href="/projects" variant="ghost" className="px-0">
          ← All projects
        </ButtonLink>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {project.title}
        </h1>

        {project.coverUrl && (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[var(--radius-card)]">
            <Image
              src={project.coverUrl}
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        {project.description && (
          <p className="mt-10 text-lg leading-relaxed whitespace-pre-line text-ink/80">
            {project.description}
          </p>
        )}
      </Container>
    </article>
  );
}

export default function ProjectDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <article className="py-16 md:py-24" aria-busy="true">
          <Container className="max-w-3xl">
            <p className="text-ink/60">Loading project...</p>
          </Container>
        </article>
      }
    >
      <ProjectDetails params={params} />
    </Suspense>
  );
}
