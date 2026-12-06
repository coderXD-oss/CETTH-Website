import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { MemberAvatar } from "@/components/member-avatar";
import { FadeIn } from "@/components/fade-in";
import { getCommittees } from "@/lib/content";

export const metadata: Metadata = { title: "Committees" };

export default async function CommitteesPage() {
  const committees = await getCommittees();

  return (
    <>
      <PageHeader
        eyebrow="Committees"
        title="Six committees. One club."
        description="Each committee is led by a member of the CETTH team."
      />

      <section className="py-12 md:py-20">
        <Container>
          <ul className="divide-y divide-ink/10">
            {committees.map((committee, index) => (
              <li
                key={committee.id}
                id={committee.slug}
                className="scroll-mt-24 py-10"
              >
                <FadeIn>
                  <div className="grid items-start gap-6 md:grid-cols-[auto_1fr_auto] md:gap-10">
                    <span className="text-sm font-medium text-brand">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h2 className="text-2xl font-semibold tracking-tight">
                        {committee.name}
                      </h2>
                      {committee.description && (
                        <p className="mt-3 max-w-xl leading-relaxed text-ink/70">
                          {committee.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-4 md:w-64">
                      <MemberAvatar
                        name={committee.leaderName}
                        photoUrl={committee.leaderPhotoUrl}
                        className="size-16 shrink-0 rounded-full"
                      />
                      <div>
                        <p className="text-xs text-ink/50 uppercase">Leader</p>
                        <p className="font-medium">{committee.leaderName}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
