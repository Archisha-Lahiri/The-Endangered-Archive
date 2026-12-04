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

## Keeping Supabase awake

Free Supabase projects pause after 7 days without activity. `.github/workflows/supabase-keepalive.yml` reads one row every 3 days to prevent that.

1. In the Supabase SQL editor, run:

   ```sql
   create table if not exists public.keep_alive (id int primary key, pinged_at timestamptz default now());
   insert into public.keep_alive (id) values (1) on conflict do nothing;
   alter table public.keep_alive enable row level security;
   create policy "anyone can read keep_alive" on public.keep_alive for select using (true);
   ```

2. On GitHub, open **Settings → Secrets and variables → Actions** and add `SUPABASE_URL` and `SUPABASE_ANON_KEY` (Supabase: **Project Settings → API**).
3. Open the **Actions** tab, choose **Supabase keep-alive**, click **Run workflow**, and check that it succeeds.

GitHub turns off scheduled workflows in a repo with no commits for 60 days. If that happens, re-enable it from the Actions tab.
