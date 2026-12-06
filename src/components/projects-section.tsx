import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button";
import { EmptyState } from "@/components/empty-state";
import { ProjectCard } from "@/components/project-card";
import { FadeIn } from "@/components/fade-in";
import type { Project } from "@/types/content";

export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section className="bg-surface py-20 md:py-28">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Projects"
            title="Featured activities and projects"
          />
        </FadeIn>

        <div className="mt-14">
          {projects.length === 0 ? (
            <EmptyState
              title="Projects will appear here soon"
              description="Featured CETTH projects and initiatives will be published here."
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {projects.map((project, index) => (
                <FadeIn key={project.id} delay={index * 0.06}>
                  <ProjectCard project={project} />
                </FadeIn>
              ))}
            </div>
          )}
        </div>

        {projects.length > 0 && (
          <FadeIn className="mt-10">
            <ButtonLink href="/projects" variant="ghost" className="px-0">
              All projects →
            </ButtonLink>
          </FadeIn>
        )}
      </Container>
    </section>
  );
}
