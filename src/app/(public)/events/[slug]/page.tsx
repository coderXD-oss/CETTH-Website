import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarDays, MapPin } from "lucide-react";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { getEventBySlug, isEventUpcoming } from "@/lib/content";
import { formatDate } from "@/lib/format-date";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  return { title: event?.title ?? "Event" };
}

async function EventDetails({ params }: Props) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const isUpcoming = await isEventUpcoming(event);

  return (
    <article className="py-16 md:py-24">
      <Container className="max-w-3xl">
        <ButtonLink href="/events" variant="ghost" className="px-0">
          ← All events
        </ButtonLink>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {event.title}
        </h1>

        <ul className="mt-6 space-y-2 text-ink/70">
          <li className="flex items-center gap-2">
            <CalendarDays size={18} className="text-brand" />
            {formatDate(event.startsAt)}
          </li>
          {event.location && (
            <li className="flex items-center gap-2">
              <MapPin size={18} className="text-brand" />
              {event.location}
            </li>
          )}
        </ul>

        {event.coverUrl && (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[var(--radius-card)]">
            <Image
              src={event.coverUrl}
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        {event.description && (
          <p className="mt-10 text-lg leading-relaxed whitespace-pre-line text-ink/80">
            {event.description}
          </p>
        )}

        {isUpcoming && event.registrationUrl && (
          <div className="mt-10">
            <a
              href={event.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-ink"
            >
              Register for this event
            </a>
          </div>
        )}

        {event.photos && event.photos.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl font-semibold">Photos</h2>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {event.photos.map((src) => (
                <div
                  key={src}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface"
                >
                  <Image
                    src={src}
                    alt={`${event.title} photograph`}
                    fill
                    sizes="(min-width: 768px) 384px, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </article>
  );
}

export default function EventDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <article className="py-16 md:py-24" aria-busy="true">
          <Container className="max-w-3xl">
            <p className="text-ink/60">Loading event...</p>
          </Container>
        </article>
      }
    >
      <EventDetails params={params} />
    </Suspense>
  );
}
