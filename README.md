# The Endangered Archive

An interactive museum of the world's endangered and extinct languages: explore them by continent, hear their words, and add what you know.

Built with React and Vite.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Where things live

- `src/data/languages.js`: the language collection. Add a language by adding an object here.
- `src/pages/`: Home, Explore, Continent, Language, Community and History pages.
- `src/components/`: the layout, map, flip cards, word cards and the "Add a language" form.
- `src/lib/store.js`: saves visitor additions, comments, guestbook notes and history in the browser (localStorage).

## Notes

- "Hear it" uses the browser's built-in voice, which only approximates pronunciation. Real recordings of speakers would be better.
- Visitor contributions are saved only in that visitor's browser. To share them between all visitors, connect a database such as Supabase in `src/lib/store.js`.
- Keep secrets in `.env.local`, which git ignores. Vite only exposes variables that start with `VITE_`.

## Supabase keep-alive

The GitHub Actions workflow at `.github/workflows/supabase-keepalive.yml` reads one row every two days. Supabase says Free projects with too little database activity over a 7-day period may pause; this periodic query is best-effort and does not guarantee the project stays active. See [Supabase's project pausing guide](https://supabase.com/docs/guides/platform/free-project-pausing).

In the Supabase SQL Editor, run this once to create the read-only endpoint the workflow calls:

```sql
create table if not exists public.keep_alive (
  id integer primary key,
  pinged_at timestamptz not null default now()
);

insert into public.keep_alive (id)
values (1)
on conflict (id) do nothing;

alter table public.keep_alive enable row level security;
grant select on public.keep_alive to anon;

drop policy if exists "keep_alive_read" on public.keep_alive;
create policy "keep_alive_read"
  on public.keep_alive
  for select
  to anon
  using (true);
```

Then, in the GitHub repository, open **Settings → Secrets and variables → Actions** and add:

- `SUPABASE_URL`: the project URL from Supabase Project Settings → API.
- `SUPABASE_ANON_KEY`: the project's anon/publishable key from the same page. This key is intended for client use; the table grants it read-only access to the single keep-alive row.

These belong in GitHub Actions secrets for this workflow. They are not Supabase dashboard environment variables. `.env.local` currently has blank `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` values; this app does not currently use Supabase in its frontend, and visitor contributions remain in browser `localStorage`.

Run **Actions → Supabase keep-alive → Run workflow** once and confirm the job succeeds. Missing secrets now fail the workflow instead of silently passing. GitHub may disable scheduled workflows in inactive repositories, so check that Actions remains enabled.
