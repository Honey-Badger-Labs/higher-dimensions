# Working on Higher Dimensions

- Owner: Jakes. He gives taste notes; Claude does the build. Keep replies short: what changed, how to check it, what you need from him.
- No build step and no dependencies. `index.html` must keep working when opened from any static host.
- Facts live in `data/stages.json` and `data/sources.json`, never hard-coded in the page. Run `npm test` before every commit.
- Follow `docs/science-policy.md`: label every stage, cite a real source you have read, and say in `drawn` what is procedural or exaggerated. Several sources have not yet been read (see the policy); read them before relying on them.
- `SHAPE_COUNT` in `index.html` must equal the number of stages and the number of branches in `shape()`; the test checks all three.
- Shader: `main()` evaluates at most two shapes per particle (`shape(uSA)`, `shape(uSB)`). A zoom is two passes of one shape each. Never add a third `shape()` call.
- A zoom's `depth` is in e-folds of scale; its `aim` is a point in the leaving stage's scene where the next one grows.
- `dims` drives the counter and ladder; the test checks that the label adds up to space plus time.
- Labels: `observed` (established physics), `math`, `spec` (speculative), `art` (metaphor). Never present string theory, extra dimensions or a branching fifth dimension as established.
- The tesseract is a 4D rotation then perspective projection; the Calabi–Yau follows Hanson (1994) for the Fermat quintic (n = 5, 25 patches). Keep both mathematically exact.
- Sound: one voice per stage from its `voice` record in the Atlas (`audio.js`). Modulate amplitude only, never filter frequencies at audio rate; schedule bells ahead of the audio clock.
- To look at a stage, serve the folder (`npm run serve`) and screenshot `index.html?time=7#<id>` in headless Chrome with SwiftShader (`?time` freezes the animation clock); `file://` cannot load the Atlas.
- Film: `tools/film.mjs` renders the journey frame by frame on a virtual clock and the soundtrack offline (`tools/film-audio.html`, via `SND.attach` and `SND.fade`), then joins them; it serves the folder to Chrome itself. The `Film` workflow runs it on GitHub and keeps the MP4 as a run artifact. Check a move with a short part-film (`--from 1 --to 2 --width 640 --height 360 --fps 15`).
- Also published as a claude.ai artifact (https://claude.ai/artifact/4jfnXs4haF3JHGT7C78aGz). Republish `index.html` (without its doctype, html, head and body tags, which the host adds) with `audio.js` and `data/*.json` together. It is private (owner only).

## Commits

- Do not add Claude session links (`Claude-Session:` lines) to commit messages or PRs. Owner's request.
