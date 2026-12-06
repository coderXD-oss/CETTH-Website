# CETTH Website

Next.js app for the Club of Excellence in Travel, Tourism and Hospitality at
Sri Lanka Technology Campus.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Connect Supabase

1. In the Supabase Dashboard, run the files in `supabase/migrations/` in order
   using **SQL Editor**: `001_tables.sql`, `002_security.sql`, then
   `003_storage_and_seed.sql`.
2. Copy `.env.example` to `.env.local` and add the project URL and anon or
   publishable key from **Project Settings → API**.
3. Use only the anon/publishable key in this app. Never use a `service_role` or
   secret key in client code, server code, chat, or committed files.
4. Restart the dev server after changing `.env.local`.

The public pages read content through Supabase RLS. Valid membership and contact
submissions use the public key and narrowly scoped insert policies; only users
listed in `public.admins` can read or manage submissions and content. Without
Supabase environment variables, public content uses local seed data and
submissions report that online submissions are not configured.

After creating the admin user in **Authentication → Users**, add that user's
UUID to `public.admins` using the SQL Editor. Disable public sign-ups so only
dashboard-created accounts can authenticate.

The temporary database check is available at `/api/db-check` while configuring
the project. Remove `src/app/api/db-check/route.ts` after confirming the
connection.

## Checks

```bash
npm run lint
npm run build
```
