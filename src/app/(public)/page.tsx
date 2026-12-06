import { Suspense } from "react";
import { Hero } from "@/components/hero";
import { IntroSection } from "@/components/intro-section";
import { CommitteesSection } from "@/components/committees-section";
import { ProjectsSection } from "@/components/projects-section";
import { EventsSection } from "@/components/events-section";
import { ExecutiveSection } from "@/components/executive-section";
import { GalleryPreview } from "@/components/gallery-preview";
import { JoinCTA } from "@/components/join-cta";
import {
  getBoardMembers,
  getCommittees,
  getFeaturedProjects,
  getGalleryPreview,
  getUpcomingEvents,
} from "@/lib/content";

async function HomeSections() {
  const [committees, projects, events, members, photos] = await Promise.all([
    getCommittees(),
    getFeaturedProjects(),
    getUpcomingEvents(),
    getBoardMembers(),
    getGalleryPreview(),
  ]);

  return (
    <>
      <CommitteesSection committees={committees} />
      <ProjectsSection projects={projects} />
      <EventsSection events={events.slice(0, 3)} />
      <ExecutiveSection members={members} />
      <GalleryPreview photos={photos} />
      <JoinCTA />
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroSection />
      <Suspense
        fallback={
          <div
            className="py-16 text-center text-sm text-ink/60"
            role="status"
          >
            Loading club content…
          </div>
        }
      >
        <HomeSections />
      </Suspense>
    </>
  );
}
