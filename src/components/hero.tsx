import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { FadeIn } from "@/components/fade-in";
import { HeroIllustration } from "./hero-illustration";

export function Hero() {
  return (
    <section className="overflow-hidden">
      <Container className="grid items-center gap-12 py-20 md:grid-cols-2 md:py-28 lg:py-36">
        <div>
          <FadeIn>
            <p className="text-sm font-medium tracking-wide text-brand uppercase">
              {siteConfig.acronym} · {siteConfig.university}
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
              {siteConfig.hero.headline}
            </h1>
          </FadeIn>
          <FadeIn delay={0.16}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/70">
              {siteConfig.hero.subtext}
            </p>
          </FadeIn>
          <FadeIn delay={0.24} className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/join">Join CETTH</ButtonLink>
            <ButtonLink href="/events" variant="secondary">
              Explore events
            </ButtonLink>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <HeroIllustration />
        </FadeIn>
      </Container>
    </section>
  );
}
