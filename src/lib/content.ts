import { connection } from "next/server";
import {
  boardMembers,
  committees,
  allEvents,
  allProjects,
  galleryAlbums,
} from "@/data/content";
import type {
  BoardMember,
  Committee,
  CetthEvent,
  Project,
  GalleryAlbum,
} from "@/types/content";

// Phase 3: replace the bodies of these functions with Supabase queries.

export async function getBoardMembers(): Promise<BoardMember[]> {
  return boardMembers;
}

export async function getCommittees(): Promise<Committee[]> {
  return committees;
}

export async function getUpcomingEvents(): Promise<CetthEvent[]> {
  await connection();
  const now = Date.now();
  return allEvents
    .filter((event) => new Date(event.startsAt).getTime() >= now)
    .sort(
      (a, b) =>
        new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
    );
}

export async function getPastEvents(): Promise<CetthEvent[]> {
  await connection();
  const now = Date.now();
  return allEvents
    .filter((event) => new Date(event.startsAt).getTime() < now)
    .sort(
      (a, b) =>
        new Date(b.startsAt).getTime() - new Date(a.startsAt).getTime(),
    );
}

export async function getEventBySlug(
  slug: string,
): Promise<CetthEvent | null> {
  return allEvents.find((event) => event.slug === slug) ?? null;
}

export async function isEventUpcoming(event: CetthEvent): Promise<boolean> {
  await connection();
  return new Date(event.startsAt).getTime() >= Date.now();
}

export async function getProjects(): Promise<Project[]> {
  return allProjects;
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | null> {
  return allProjects.find((project) => project.slug === slug) ?? null;
}

export async function getGalleryAlbums(): Promise<GalleryAlbum[]> {
  return galleryAlbums.filter((album) => album.photos.length > 0);
}
