import Link from "next/link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button";
import { FadeIn } from "@/components/fade-in";
import type { Committee } from "@/types/content";

export function CommitteesSection({
  committees,
}: {
  committees: Committee[];
}) {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Committees"
            title="Six committees. One club."
          />
        </FadeIn>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {committees.map((committee, index) => (
            <li key={committee.id} className="bg-white">
              <FadeIn delay={(index % 3) * 0.06}>
                <Link
                  href={`/committees#${committee.slug}`}
                  className="group block h-full p-7 transition-colors duration-300 hover:bg-brand-light"
                >
                  <span className="text-sm font-medium text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold">
                    {committee.name}
                  </h3>
                  <p className="mt-2 text-sm text-ink/60">
                    Led by {committee.leaderName}
                  </p>
                </Link>
              </FadeIn>
            </li>
          ))}
        </ul>

        <FadeIn className="mt-10">
          <ButtonLink href="/committees" variant="ghost" className="px-0">
            View all committees →
          </ButtonLink>
        </FadeIn>
      </Container>
    </section>
  );
}
