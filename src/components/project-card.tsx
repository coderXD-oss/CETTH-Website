import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/content";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-ink/5 transition-shadow duration-300 hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] bg-brand-light">
        {project.coverUrl && (
          <Image
            src={project.coverUrl}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        {project.description && (
          <p className="mt-2 line-clamp-2 text-sm text-ink/70">
            {project.description}
          </p>
        )}
      </div>
    </Link>
  );
}
