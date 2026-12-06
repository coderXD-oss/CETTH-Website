import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { FadeIn } from "@/components/fade-in";

export function JoinCTA() {
  return (
    <section className="px-5 pb-20 sm:px-8 md:pb-28">
      <FadeIn>
        <Container className="rounded-[2rem] bg-brand-light px-8 py-16 text-center md:py-24">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            Ready to go beyond the classroom?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-ink/70">
            Join CETTH and grow your skills alongside fellow tourism students.
          </p>
          <div className="mt-8">
            <ButtonLink href="/join">Join CETTH</ButtonLink>
          </div>
        </Container>
      </FadeIn>
    </section>
  );
}
