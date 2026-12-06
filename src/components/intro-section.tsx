import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";

// Based on the aims recorded in the AGM minutes
const aims = [
  {
    title: "Skill development",
    text: "Helping tourism students build practical, career-ready skills.",
  },
  {
    title: "Professional growth",
    text: "Supporting students as they grow into confident professionals.",
  },
  {
    title: "Industry connection",
    text: "Bridging the gap between university education and the tourism industry.",
  },
  {
    title: "Collaboration",
    text: "Encouraging participation, teamwork and professionalism.",
  },
];

export function IntroSection() {
  return (
    <section className="bg-surface py-20 md:py-28">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="About CETTH"
            title={siteConfig.name}
            description="The official club for tourism students at Sri Lanka Technology Campus."
          />
        </FadeIn>

        <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {aims.map((aim, index) => (
            <FadeIn key={aim.title} delay={index * 0.06}>
              <div className="border-t border-ink/10 pt-5">
                <dt className="text-lg font-semibold">{aim.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink/70">{aim.text}</dd>
              </div>
            </FadeIn>
          ))}
        </dl>

        <FadeIn className="mt-12">
          <ButtonLink href="/about" variant="ghost" className="px-0">
            Learn more about CETTH →
          </ButtonLink>
        </FadeIn>
      </Container>
    </section>
  );
}
