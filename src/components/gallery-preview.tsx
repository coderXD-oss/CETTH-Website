import Image from "next/image";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button";
import { EmptyState } from "@/components/empty-state";
import { FadeIn } from "@/components/fade-in";
import type { GalleryPhoto } from "@/types/content";

export function GalleryPreview({ photos }: { photos: GalleryPhoto[] }) {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <FadeIn>
          <SectionHeading eyebrow="Gallery" title="Moments from CETTH" />
        </FadeIn>

        <div className="mt-14">
          {photos.length === 0 ? (
            <EmptyState
              title="Photos coming soon"
              description="Event and activity photographs will be shared here."
            />
          ) : (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {photos.slice(0, 8).map((photo, index) => (
                <FadeIn key={photo.id} delay={(index % 4) * 0.05}>
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-surface">
                    <Image
                      src={photo.imageUrl}
                      alt={photo.caption ?? "CETTH event photograph"}
                      fill
                      sizes="(min-width: 768px) 25vw, 50vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </FadeIn>
              ))}
            </div>
          )}
        </div>

        <FadeIn className="mt-10">
          <ButtonLink href="/gallery" variant="ghost" className="px-0">
            Open gallery →
          </ButtonLink>
        </FadeIn>
      </Container>
    </section>
  );
}
