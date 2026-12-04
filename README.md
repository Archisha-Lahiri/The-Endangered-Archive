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
