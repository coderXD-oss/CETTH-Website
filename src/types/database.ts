type Table<
  Row extends Record<string, unknown>,
  RequiredInsert extends keyof Row,
> = {
  Row: Row;
  Insert: Pick<Row, RequiredInsert> & Partial<Omit<Row, RequiredInsert>>;
  Update: Partial<Row>;
  Relationships: [];
};

type Timestamped = { id: string; created_at: string };

type BoardMemberRow = Timestamped & {
  name: string;
  role: string;
  board: "head" | "vice";
  photo_url: string | null;
  sort_order: number;
};

type CommitteeRow = Timestamped & {
  name: string;
  slug: string;
  leader_name: string;
  leader_photo_url: string | null;
  description: string | null;
  sort_order: number;
};

type ProjectRow = Timestamped & {
  title: string;
  slug: string;
  description: string | null;
  cover_url: string | null;
  is_featured: boolean;
  is_published: boolean;
};

type EventRow = Timestamped & {
  title: string;
  slug: string;
  description: string | null;
  starts_at: string;
  location: string | null;
  cover_url: string | null;
  registration_url: string | null;
  project_id: string | null;
  is_published: boolean;
};

type AnnouncementRow = Timestamped & {
  title: string;
  body: string | null;
  is_published: boolean;
  published_at: string;
};

type GalleryAlbumRow = Timestamped & {
  title: string;
  event_id: string | null;
};

type GalleryPhotoRow = Timestamped & {
  album_id: string;
  image_url: string;
  storage_path: string | null;
  caption: string | null;
  sort_order: number;
};

type MembershipApplicationRow = Timestamped & {
  full_name: string;
  student_id: string;
  email: string;
  phone: string;
  programme: string;
  academic_year: "1st year" | "2nd year" | "3rd year" | "4th year";
  preferred_committee: string | null;
  status: "new" | "reviewed" | "accepted" | "declined";
};

type ContactMessageRow = Timestamped & {
  name: string;
  email: string;
  message: string;
  is_read: boolean;
};

type AdminRow = { user_id: string; created_at: string };

export type Database = {
  public: {
    Tables: {
      admins: Table<AdminRow, "user_id">;
      board_members: Table<BoardMemberRow, "name" | "role" | "board">;
      committees: Table<CommitteeRow, "name" | "slug" | "leader_name">;
      projects: Table<ProjectRow, "title" | "slug">;
      events: Table<EventRow, "title" | "slug" | "starts_at">;
      announcements: Table<AnnouncementRow, "title">;
      gallery_albums: Table<GalleryAlbumRow, "title">;
      gallery_photos: Table<
        GalleryPhotoRow,
        "album_id" | "image_url"
      >;
      membership_applications: Table<
        MembershipApplicationRow,
        | "full_name"
        | "student_id"
        | "email"
        | "phone"
        | "programme"
        | "academic_year"
      >;
      contact_messages: Table<
        ContactMessageRow,
        "name" | "email" | "message"
      >;
    };
    Views: { [_ in never]: never };
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
