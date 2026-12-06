export type BoardMember = {
  id: string;
  name: string;
  role: string;
  board: "head" | "vice";
  photoUrl?: string;
};

export type Committee = {
  id: string;
  name: string;
  slug: string;
  leaderName: string;
  leaderPhotoUrl?: string;
  description?: string; // editable by admin later
};

export type CetthEvent = {
  id: string;
  title: string;
  slug: string;
  startsAt: string; // ISO date
  location?: string;
  coverUrl?: string;
  description?: string;
  registrationUrl?: string;
  photos?: string[];
};

export type Project = {
  id: string;
  title: string;
  slug: string;
  coverUrl?: string;
  description?: string;
  isFeatured?: boolean;
};

export type GalleryPhoto = {
  id: string;
  imageUrl: string;
  caption?: string;
};

export type GalleryAlbum = {
  id: string;
  title: string;
  photos: GalleryPhoto[];
};
