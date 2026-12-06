create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admins
    where user_id = (select auth.uid())
  );
$$;

alter table public.admins enable row level security;
alter table public.board_members enable row level security;
alter table public.committees enable row level security;
alter table public.projects enable row level security;
alter table public.events enable row level security;
alter table public.announcements enable row level security;
alter table public.gallery_albums enable row level security;
alter table public.gallery_photos enable row level security;
alter table public.membership_applications enable row level security;
alter table public.contact_messages enable row level security;

grant usage on schema public to anon, authenticated;

grant select on
  public.board_members,
  public.committees,
  public.projects,
  public.events,
  public.announcements,
  public.gallery_albums,
  public.gallery_photos
  to anon, authenticated;

grant insert on public.membership_applications, public.contact_messages
  to anon, authenticated;

grant select on public.admins to authenticated;

grant select, insert, update, delete on
  public.board_members,
  public.committees,
  public.projects,
  public.events,
  public.announcements,
  public.gallery_albums,
  public.gallery_photos,
  public.membership_applications,
  public.contact_messages
  to authenticated;

create policy "Read own admin row" on public.admins
  for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Public read" on public.board_members
  for select to anon, authenticated using (true);
create policy "Public read" on public.committees
  for select to anon, authenticated using (true);
create policy "Public read" on public.gallery_albums
  for select to anon, authenticated using (true);
create policy "Public read" on public.gallery_photos
  for select to anon, authenticated using (true);

create policy "Public read published" on public.projects
  for select to anon, authenticated using (is_published = true);
create policy "Public read published" on public.events
  for select to anon, authenticated using (is_published = true);
create policy "Public read published" on public.announcements
  for select to anon, authenticated using (is_published = true);

create policy "Admin manage" on public.board_members
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));
create policy "Admin manage" on public.committees
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));
create policy "Admin manage" on public.projects
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));
create policy "Admin manage" on public.events
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));
create policy "Admin manage" on public.announcements
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));
create policy "Admin manage" on public.gallery_albums
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));
create policy "Admin manage" on public.gallery_photos
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Anyone can apply" on public.membership_applications
  for insert to anon, authenticated
  with check (status = 'new');
create policy "Admin manage" on public.membership_applications
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Anyone can send a message" on public.contact_messages
  for insert to anon, authenticated
  with check (is_read = false);
create policy "Admin manage" on public.contact_messages
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));
