import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { JoinForm } from "@/components/join-form";
import { getCommittees } from "@/lib/content";

export const metadata: Metadata = { title: "Join CETTH" };

export default async function JoinPage() {
  const committees = await getCommittees();

  return (
    <>
      <PageHeader
        eyebrow="Join CETTH"
        title="Become a member"
        description="Fill in the form below to apply for CETTH membership."
      />
      <section className="py-16 md:py-24">
        <Container className="max-w-2xl">
          <JoinForm committeeNames={committees.map((committee) => committee.name)} />
        </Container>
      </section>
    </>
  );
}
