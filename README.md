# Comnt أحياء · تالتة ثانوي (Comnt Biology · Grade 12)

Interactive web app for Egyptian Thanaweya Amma Biology by **Comnt Academy · كومنت أكاديمي**. Explanations in Egyptian Arabic, terms and questions in English. Installable PWA, works offline.

- `index.html` · the app shell (comnt-template). Chapter folders are generated: edit `src/ch<N>-l*.html`, then run `python3 src/build.py`.
- `labs/` · engines and widgets. `auxin-engine.js` drives every seedling drawing; `bio-kit.js` mounts `data-bk="…"` widgets.
- `v1/` · Chapter 1 (Support and Movement): 29 labs, flashcards, exam questions and games, in the first version's layout.
- `comnt/comnt-icons.js` · the Comnt icon library (no emoji anywhere). Edit `tools/icons_src.py`, run `python3 tools/icons_gen.py comnt/comnt-icons.js v1/comnt-nav/comnt-icons.js`.
- `tests/` · `node tests/auxin.test.js` checks the engine against the book; `python3 tests/lesson.py l21 src/ch2-l21.html` screenshots every step on phone and desktop (serve on port 8811).

Bump `?v=` in `index.html` and `V` in `sw.js` when shared files change.

Credits: bone images rendered from BodyParts3D © The Database Center for Life Science (DBCLS), CC BY-SA 2.1 Japan.
