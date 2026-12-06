import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button";
import { MemberCard } from "@/components/member-card";
import { FadeIn } from "@/components/fade-in";
import type { BoardMember } from "@/types/content";

export function ExecutiveSection({ members }: { members: BoardMember[] }) {
  const head = members.filter((member) => member.board === "head");

  return (
    <section className="bg-surface py-20 md:py-28">
      <Container>
        <FadeIn>
          <SectionHeading eyebrow="Our Team" title="Meet the Head Board" />
        </FadeIn>

        <div className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4">
          {head.map((member, index) => (
            <FadeIn key={member.id} delay={index * 0.06}>
              <MemberCard
                name={member.name}
                role={member.role}
                photoUrl={member.photoUrl}
              />
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-10">
          <ButtonLink href="/team" variant="ghost" className="px-0">
            Meet the full team →
          </ButtonLink>
        </FadeIn>
      </Container>
    </section>
  );
}
