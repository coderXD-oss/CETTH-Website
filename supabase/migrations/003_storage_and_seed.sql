insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'gallery',
  'gallery',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

create policy "Public read gallery files" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'gallery');
create policy "Admin upload gallery files" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'gallery' and (select public.is_admin()));
create policy "Admin update gallery files" on storage.objects
  for update to authenticated
  using (bucket_id = 'gallery' and (select public.is_admin()))
  with check (bucket_id = 'gallery' and (select public.is_admin()));
create policy "Admin delete gallery files" on storage.objects
  for delete to authenticated
  using (bucket_id = 'gallery' and (select public.is_admin()));

insert into public.board_members (name, role, board, sort_order) values
  ('Yasiru Damsara', 'President', 'head', 1),
  ('Sandali De Silva', 'Secretary', 'head', 2),
  ('Hashini Nimasha', 'Treasurer', 'head', 3),
  ('Lokartha Chathurika', 'Chief Editor', 'head', 4),
  ('Madhava', 'Vice President', 'vice', 1),
  ('Samadhi', 'Vice Secretary', 'vice', 2),
  ('Binura', 'Co-Editor', 'vice', 3)
on conflict (board, role) do nothing;

insert into public.committees (name, slug, leader_name, sort_order) values
  ('Membership Coordination', 'membership-coordination', 'Oshadi Senethma', 1),
  ('Events and Programs', 'events-and-programs', 'Thisal Damsith', 2),
  ('Industry Relations', 'industry-relations', 'Chathumini Dassanayaka', 3),
  ('Finance and Sponsorship', 'finance-and-sponsorship', 'Imanthi Mendis', 4),
  ('Skill Development', 'skill-development', 'Minsandi Athukorala', 5),
  ('Designing', 'designing', 'Amandi Nayanathara', 6)
on conflict (slug) do nothing;
