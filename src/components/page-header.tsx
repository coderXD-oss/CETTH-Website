import { Container } from "@/components/container";
import { FadeIn } from "@/components/fade-in";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="bg-surface">
      <Container className="py-16 md:py-24">
        <FadeIn>
          {eyebrow && (
            <p className="text-sm font-medium tracking-wide text-brand uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">
              {description}
            </p>
          )}
        </FadeIn>
      </Container>
    </section>
  );
}
