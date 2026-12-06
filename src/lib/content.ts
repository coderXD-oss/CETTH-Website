import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import {
  allEvents,
  allProjects,
  boardMembers as seedBoardMembers,
  committees as seedCommittees,
  featuredProjects,
  galleryAlbums as seedGalleryAlbums,
  galleryPreview,
} from "@/data/content";
import { createPublicSupabaseClient } from "@/lib/supabase/public";
import type {
  BoardMember,
  CetthEvent,
  Committee,
  GalleryAlbum,
  GalleryPhoto,
  Project,
} from "@/types/content";

function throwQueryError(resource: string, message: string): never {
  throw new Error(`Failed to load ${resource} from Supabase: ${message}`);
}

export async function getBoardMembers(): Promise<BoardMember[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-content");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return seedBoardMembers;

  const { data, error } = await supabase
    .from("board_members")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) throwQueryError("board members", error.message);

  return data.map((member) => ({
    id: member.id,
    name: member.name,
    role: member.role,
    board: member.board,
    photoUrl: member.photo_url ?? undefined,
  }));
}

export async function getCommittees(): Promise<Committee[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-content");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return seedCommittees;

  const { data, error } = await supabase
    .from("committees")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) throwQueryError("committees", error.message);

  return data.map((committee) => ({
    id: committee.id,
    name: committee.name,
    slug: committee.slug,
    leaderName: committee.leader_name,
    leaderPhotoUrl: committee.leader_photo_url ?? undefined,
    description: committee.description ?? undefined,
  }));
}

export async function getUpcomingEvents(): Promise<CetthEvent[]> {
  await connection();
  const now = new Date().toISOString();
  const supabase = createPublicSupabaseClient();

  if (!supabase) {
    return allEvents
      .filter((event) => new Date(event.startsAt).getTime() >= Date.parse(now))
      .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  }

  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("is_published", true)
    .gte("starts_at", now)
    .order("starts_at", { ascending: true });

  if (error) throwQueryError("upcoming events", error.message);

  return data.map((event) => mapEvent(event));
}

export async function getPastEvents(): Promise<CetthEvent[]> {
  await connection();
  const now = new Date().toISOString();
  const supabase = createPublicSupabaseClient();

  if (!supabase) {
    return allEvents
      .filter((event) => new Date(event.startsAt).getTime() < Date.parse(now))
      .sort((a, b) => Date.parse(b.startsAt) - Date.parse(a.startsAt));
  }

  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("is_published", true)
    .lt("starts_at", now)
    .order("starts_at", { ascending: false });

  if (error) throwQueryError("past events", error.message);

  return data.map((event) => mapEvent(event));
}

export async function getEventBySlug(
  slug: string,
): Promise<CetthEvent | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-content");

  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return allEvents.find((event) => event.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("is_published", true)
    .eq("slug", slug)
    .maybeSingle();

  if (error) throwQueryError("event", error.message);

  if (!data) return null;

  const photos = await getEventPhotoUrls(supabase, data.id);
  return mapEvent(data, photos);
}

export async function isEventUpcoming(event: CetthEvent): Promise<boolean> {
  await connection();
  return Date.parse(event.startsAt) >= Date.now();
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-content");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return allProjects.length > 0 ? allProjects : featuredProjects;

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error) throwQueryError("projects", error.message);

  return data.map(mapProject);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-content");

  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    const projects =
      allProjects.length > 0 ? allProjects : featuredProjects;
    return projects.slice(0, 3);
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(3);

  if (error) throwQueryError("featured projects", error.message);

  return data.map(mapProject);
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-content");

  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    const projects =
      allProjects.length > 0 ? allProjects : featuredProjects;
    return projects.find((project) => project.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("is_published", true)
    .eq("slug", slug)
    .maybeSingle();

  if (error) throwQueryError("project", error.message);

  return data ? mapProject(data) : null;
}

export async function getGalleryAlbums(): Promise<GalleryAlbum[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-content");

  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return seedGalleryAlbums.filter((album) => album.photos.length > 0);
  }

  const [{ data: albumRows, error: albumsError }, { data: photoRows, error: photosError }] =
    await Promise.all([
      supabase
        .from("gallery_albums")
        .select("*")
        .order("created_at", { ascending: true }),
      supabase
        .from("gallery_photos")
        .select("*")
        .order("sort_order", { ascending: true }),
    ]);

  if (albumsError) throwQueryError("gallery albums", albumsError.message);
  if (photosError) throwQueryError("gallery photos", photosError.message);

  const photosByAlbum = new Map<string, GalleryPhoto[]>();
  for (const photo of photoRows) {
    const photos = photosByAlbum.get(photo.album_id) ?? [];
    photos.push({
      id: photo.id,
      imageUrl: photo.image_url,
      caption: photo.caption ?? undefined,
    });
    photosByAlbum.set(photo.album_id, photos);
  }

  return albumRows
    .map((album) => ({
      id: album.id,
      title: album.title,
      photos: photosByAlbum.get(album.id) ?? [],
    }))
    .filter((album) => album.photos.length > 0);
}

export async function getGalleryPreview(): Promise<GalleryPhoto[]> {
  const supabase = createPublicSupabaseClient();
  const albums = await getGalleryAlbums();
  if (albums.length === 0) return supabase ? [] : galleryPreview;
  return albums.flatMap((album) => album.photos).slice(0, 8);
}

async function getEventPhotoUrls(
  supabase: NonNullable<ReturnType<typeof createPublicSupabaseClient>>,
  eventId: string,
): Promise<string[]> {
  const { data: albums, error: albumsError } = await supabase
    .from("gallery_albums")
    .select("id")
    .eq("event_id", eventId);

  if (albumsError) throwQueryError("event photo albums", albumsError.message);
  if (albums.length === 0) return [];

  const { data: photos, error: photosError } = await supabase
    .from("gallery_photos")
    .select("image_url")
    .in(
      "album_id",
      albums.map((album) => album.id),
    )
    .order("sort_order", { ascending: true });

  if (photosError) throwQueryError("event photos", photosError.message);

  return photos.map((photo) => photo.image_url);
}

function mapEvent(row: {
  id: string;
  title: string;
  slug: string;
  starts_at: string;
  location: string | null;
  cover_url: string | null;
  description: string | null;
  registration_url: string | null;
}, photos: string[] = []): CetthEvent {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    startsAt: row.starts_at,
    location: row.location ?? undefined,
    coverUrl: row.cover_url ?? undefined,
    description: row.description ?? undefined,
    registrationUrl: row.registration_url ?? undefined,
    photos,
  };
}

function mapProject(row: {
  id: string;
  title: string;
  slug: string;
  cover_url: string | null;
  description: string | null;
  is_featured: boolean;
}): Project {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    coverUrl: row.cover_url ?? undefined,
    description: row.description ?? undefined,
    isFeatured: row.is_featured,
  };
}
