"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryAlbum } from "@/types/content";

type OpenPhoto = { album: number; photo: number } | null;

export function GalleryGrid({ albums }: { albums: GalleryAlbum[] }) {
  const [open, setOpen] = useState<OpenPhoto>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    lastTrigger.current?.focus();
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      setOpen((current) => {
        if (!current) return current;
        const photos = albums[current.album].photos;
        return {
          ...current,
          photo: (current.photo + direction + photos.length) % photos.length,
        };
      });
    },
    [albums],
  );

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close, step]);

  const current = open ? albums[open.album].photos[open.photo] : null;

  return (
    <>
      <div className="space-y-16">
        {albums.map((album, albumIndex) => (
          <section key={album.id} aria-labelledby={`album-${album.id}`}>
            <h2
              id={`album-${album.id}`}
              className="text-2xl font-semibold tracking-tight"
            >
              {album.title}
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {album.photos.map((photo, photoIndex) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={(event) => {
                    lastTrigger.current = event.currentTarget;
                    setOpen({ album: albumIndex, photo: photoIndex });
                  }}
                  aria-label={`Open photo: ${photo.caption ?? album.title}`}
                  className="group relative aspect-square overflow-hidden rounded-2xl bg-surface"
                >
                  <Image
                    src={photo.imageUrl}
                    alt={photo.caption ?? `${album.title} photograph`}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      {open && current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4"
          onClick={close}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
          >
            <X size={22} />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
            aria-label="Previous photo"
            className="absolute left-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
          >
            <ChevronLeft size={24} />
          </button>
          <div
            className="relative h-[80vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={current.imageUrl}
              alt={current.caption ?? "CETTH photograph"}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
            aria-label="Next photo"
            className="absolute right-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
          >
            <ChevronRight size={24} />
          </button>
          {current.caption && (
            <p className="absolute bottom-6 px-6 text-center text-sm text-white/80">
              {current.caption}
            </p>
          )}
        </div>
      )}
    </>
  );
}
