import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { EmptyState } from "@/components/empty-state";
import { ProjectCard } from "@/components/project-card";
import { FadeIn } from "@/components/fade-in";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHeader eyebrow="Projects" title="Initiatives led by CETTH" />
      <section className="py-16 md:py-24">
        <Container>
          {projects.length === 0 ? (
            <EmptyState
              title="Projects will appear here soon"
              description="CETTH projects and initiatives will be published here."
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {projects.map((project, index) => (
                <FadeIn key={project.id} delay={(index % 3) * 0.06}>
                  <ProjectCard project={project} />
                </FadeIn>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
