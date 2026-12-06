import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button";
import { FadeIn } from "@/components/fade-in";

export const metadata: Metadata = { title: "About" };

const pillars = [
  {
    title: "Student development",
    text: "CETTH facilitates skill development among tourism students.",
  },
  {
    title: "Industry connection",
    text: "The club works to bridge the gap between university education and the tourism industry.",
  },
  {
    title: "Professional growth",
    text: "CETTH supports students' professional growth as they prepare for their careers.",
  },
  {
    title: "Participation and professionalism",
    text: "The club encourages participation, collaboration and professionalism among its members.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About CETTH"
        title={siteConfig.name}
        description={`The official club for tourism students at ${siteConfig.university}.`}
      />

      <section className="py-20 md:py-28">
        <Container>
          <FadeIn>
            <SectionHeading eyebrow="Purpose" title="What CETTH is here to do" />
          </FadeIn>
          <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {pillars.map((pillar, index) => (
              <FadeIn key={pillar.title} delay={(index % 2) * 0.06}>
                <div className="border-t border-ink/10 pt-5">
                  <dt className="text-xl font-semibold">{pillar.title}</dt>
                  <dd className="mt-2 leading-relaxed text-ink/70">
                    {pillar.text}
                  </dd>
                </div>
              </FadeIn>
            ))}
          </dl>
        </Container>
      </section>

      <section className="px-5 pb-20 sm:px-8 md:pb-28">
        <Container className="rounded-[2rem] bg-brand-light px-8 py-14 text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Be part of it
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/join">Join CETTH</ButtonLink>
            <ButtonLink href="/team" variant="secondary">
              Meet the team
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
