import { Hero } from "@/components/hero";
import { IntroSection } from "@/components/intro-section";
import { CommitteesSection } from "@/components/committees-section";
import { ProjectsSection } from "@/components/projects-section";
import { EventsSection } from "@/components/events-section";
import { ExecutiveSection } from "@/components/executive-section";
import { GalleryPreview } from "@/components/gallery-preview";
import { JoinCTA } from "@/components/join-cta";
import {
  boardMembers,
  committees,
  featuredProjects,
  upcomingEvents,
  galleryPreview,
} from "@/data/content";

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroSection />
      <CommitteesSection committees={committees} />
      <ProjectsSection projects={featuredProjects} />
      <EventsSection events={upcomingEvents} />
      <ExecutiveSection members={boardMembers} />
      <GalleryPreview photos={galleryPreview} />
      <JoinCTA />
    </>
  );
}
