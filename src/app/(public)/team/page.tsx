import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { MemberCard } from "@/components/member-card";
import { FadeIn } from "@/components/fade-in";
import { getBoardMembers, getCommittees } from "@/lib/content";

export const metadata: Metadata = { title: "Our Team" };

export default async function TeamPage() {
  const [members, committees] = await Promise.all([
    getBoardMembers(),
    getCommittees(),
  ]);
  const head = members.filter((member) => member.board === "head");
  const vice = members.filter((member) => member.board === "vice");

  return (
    <>
      <PageHeader
        eyebrow="Our Team"
        title="The people behind CETTH"
        description="Elected at the Annual General Meeting held on 4 December 2026."
      />

      <section className="py-20 md:py-28">
        <Container>
          <FadeIn>
            <SectionHeading title="Head Board" />
          </FadeIn>
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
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
        </Container>
      </section>

      <section className="bg-surface py-20 md:py-28">
        <Container>
          <FadeIn>
            <SectionHeading title="Vice Board" />
          </FadeIn>
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
            {vice.map((member, index) => (
              <FadeIn key={member.id} delay={index * 0.06}>
                <MemberCard
                  name={member.name}
                  role={member.role}
                  photoUrl={member.photoUrl}
                />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <FadeIn>
            <SectionHeading title="Committee Leaders" />
          </FadeIn>
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
            {committees.map((committee, index) => (
              <FadeIn key={committee.id} delay={(index % 6) * 0.05}>
                <MemberCard
                  name={committee.leaderName}
                  role={`${committee.name} Leader`}
                  photoUrl={committee.leaderPhotoUrl}
                />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
