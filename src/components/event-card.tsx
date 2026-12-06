import Image from "next/image";
import Link from "next/link";
import type { CetthEvent } from "@/types/content";

export function EventCard({ event }: { event: CetthEvent }) {
  const date = new Date(event.startsAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Link
      href={`/events/${event.slug}`}
      className="group block overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-ink/5 transition-shadow duration-300 hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] bg-brand-light">
        {event.coverUrl && (
          <Image
            src={event.coverUrl}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <div className="p-5">
        <p className="text-sm font-medium text-brand">{date}</p>
        <h3 className="mt-1 text-lg font-semibold">{event.title}</h3>
        {event.location && (
          <p className="mt-1 text-sm text-ink/60">{event.location}</p>
        )}
      </div>
    </Link>
  );
}
