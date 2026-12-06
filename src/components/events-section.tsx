import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button";
import { EmptyState } from "@/components/empty-state";
import { EventCard } from "@/components/event-card";
import { FadeIn } from "@/components/fade-in";
import type { CetthEvent } from "@/types/content";

export function EventsSection({ events }: { events: CetthEvent[] }) {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <FadeIn>
          <SectionHeading eyebrow="Events" title="Upcoming events" />
        </FadeIn>

        <div className="mt-14">
          {events.length === 0 ? (
            <EmptyState
              title="No upcoming events right now"
              description="Check back soon, or follow CETTH on social media for the latest updates."
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {events.map((event, index) => (
                <FadeIn key={event.id} delay={index * 0.06}>
                  <EventCard event={event} />
                </FadeIn>
              ))}
            </div>
          )}
        </div>

        <FadeIn className="mt-10">
          <ButtonLink href="/events" variant="ghost" className="px-0">
            All events →
          </ButtonLink>
        </FadeIn>
      </Container>
    </section>
  );
}
