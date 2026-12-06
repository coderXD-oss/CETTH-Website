import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { EmptyState } from "@/components/empty-state";
import { GalleryGrid } from "@/components/gallery-grid";
import { getGalleryAlbums } from "@/lib/content";

export const metadata: Metadata = { title: "Gallery" };

export default async function GalleryPage() {
  const albums = await getGalleryAlbums();

  return (
    <>
      <PageHeader eyebrow="Gallery" title="Moments from CETTH" />
      <section className="py-16 md:py-24">
        <Container>
          {albums.length === 0 ? (
            <EmptyState
              title="Photos coming soon"
              description="Event and activity photographs will be shared here."
            />
          ) : (
            <GalleryGrid albums={albums} />
          )}
        </Container>
      </section>
    </>
  );
}
