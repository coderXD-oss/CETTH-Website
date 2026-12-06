import type {
  BoardMember,
  Committee,
  CetthEvent,
  Project,
  GalleryAlbum,
  GalleryPhoto,
} from "@/types/content";

// Source: CETTH AGM, 4 December 2026
export const boardMembers: BoardMember[] = [
  { id: "h1", name: "Yasiru Damsara", role: "President", board: "head" },
  { id: "h2", name: "Sandali De Silva", role: "Secretary", board: "head" },
  { id: "h3", name: "Hashini Nimasha", role: "Treasurer", board: "head" },
  { id: "h4", name: "Lokartha Chathurika", role: "Chief Editor", board: "head" },
  { id: "v1", name: "Madhava", role: "Vice President", board: "vice" },
  { id: "v2", name: "Samadhi", role: "Vice Secretary", board: "vice" },
  { id: "v3", name: "Binura", role: "Co-Editor", board: "vice" },
];

export const committees: Committee[] = [
  {
    id: "c1",
    name: "Membership Coordination",
    slug: "membership-coordination",
    leaderName: "Oshadi Senethma",
  },
  {
    id: "c2",
    name: "Events and Programs",
    slug: "events-and-programs",
    leaderName: "Thisal Damsith",
  },
  {
    id: "c3",
    name: "Industry Relations",
    slug: "industry-relations",
    leaderName: "Chathumini Dassanayaka",
  },
  {
    id: "c4",
    name: "Finance and Sponsorship",
    slug: "finance-and-sponsorship",
    leaderName: "Imanthi Mendis",
  },
  {
    id: "c5",
    name: "Skill Development",
    slug: "skill-development",
    leaderName: "Minsandi Athukorala",
  },
  {
    id: "c6",
    name: "Designing",
    slug: "designing",
    leaderName: "Amandi Nayanathara",
  },
];

// Intentionally empty: no events, projects or photos until real data is provided
export const upcomingEvents: CetthEvent[] = [];
export const featuredProjects: Project[] = [];
export const galleryPreview: GalleryPhoto[] = [];
export const galleryAlbums: GalleryAlbum[] = [];

export const allEvents: CetthEvent[] = [];
export const allProjects: Project[] = [];
