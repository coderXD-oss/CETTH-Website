create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.board_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  board text not null check (board in ('head', 'vice')),
  photo_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  unique (board, role)
);

create table public.committees (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  leader_name text not null,
  leader_photo_url text,
  description text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  cover_url text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  starts_at timestamptz not null,
  location text,
  cover_url text,
  registration_url text,
  project_id uuid references public.projects (id) on delete set null,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text,
  is_published boolean not null default false,
  published_at timestamptz not null default now()
);

create table public.gallery_albums (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_id uuid references public.events (id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  album_id uuid not null references public.gallery_albums (id) on delete cascade,
  image_url text not null,
  storage_path text,
  caption text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table public.membership_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  student_id text not null check (char_length(student_id) between 3 and 30),
  email text not null check (char_length(email) between 5 and 200),
  phone text not null check (char_length(phone) between 7 and 20),
  programme text not null check (char_length(programme) between 2 and 150),
  academic_year text not null
    check (academic_year in ('1st year', '2nd year', '3rd year', '4th year')),
  preferred_committee text check (char_length(preferred_committee) <= 100),
  status text not null default 'new'
    check (status in ('new', 'reviewed', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 5 and 200),
  message text not null check (char_length(message) between 10 and 2000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
