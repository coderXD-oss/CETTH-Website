import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { EmptyState } from "@/components/empty-state";
import { EventCard } from "@/components/event-card";
import { FadeIn } from "@/components/fade-in";
import { getUpcomingEvents, getPastEvents } from "@/lib/content";

export const metadata: Metadata = { title: "Events & Activities" };

async function EventsContent() {
  const [upcoming, past] = await Promise.all([
    getUpcomingEvents(),
    getPastEvents(),
  ]);

  return (
    <>
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading title="Upcoming" />
          <div className="mt-10">
            {upcoming.length === 0 ? (
              <EmptyState
                title="No upcoming events right now"
                description="New events will be published here as soon as they are announced."
              />
            ) : (
              <div className="grid gap-6 md:grid-cols-3">
                {upcoming.map((event, index) => (
                  <FadeIn key={event.id} delay={(index % 3) * 0.06}>
                    <EventCard event={event} />
                  </FadeIn>
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <Container>
          <SectionHeading title="Past events" />
          <div className="mt-10">
            {past.length === 0 ? (
              <EmptyState title="No past events to show yet" />
            ) : (
              <div className="grid gap-6 md:grid-cols-3">
                {past.map((event, index) => (
                  <FadeIn key={event.id} delay={(index % 3) * 0.06}>
                    <EventCard event={event} />
                  </FadeIn>
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}

export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Events & Activities"
        title="Where learning meets the industry"
      />
      <Suspense
        fallback={
          <section className="py-16 md:py-24" aria-busy="true">
            <Container>
              <EmptyState title="Loading events..." />
            </Container>
          </section>
        }
      >
        <EventsContent />
      </Suspense>
    </>
  );
}
