import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <p className="text-sm font-medium tracking-wide text-brand uppercase">
        404
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">
        This page can&apos;t be found
      </h1>
      <div className="mt-8">
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </Container>
  );
}
