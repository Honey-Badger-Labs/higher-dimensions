# Higher Dimensions

A psychedelic, scientifically grounded climb from a single point to the eleven dimensions of M-theory. One particle body travels through twelve stages: a point, Lineland, Flatland (with a Sphere passing through), space, the tesseract, spacetime with its worldlines and moving "now", curved spacetime shaking out gravitational waves, the popular idea of a fifth dimension of branching timelines, Kaluza–Klein's curled-up dimension, a Calabi–Yau slice, M-theory's branes, and back home to the moving present. It follows Einstein's relativity and Edwin Abbott's *Flatland* (1884), and it says at every step which ideas are established physics, which are mathematics, which are speculative and which are metaphor.

## Run it

```sh
npm run serve        # then open http://localhost:8000
npm test             # checks the Atlas
```

Jump to a stage with a hash: `#plane`, `#tesseract`, `#spacetime`, `#calabi-yau`, `#spotlight`, or `#t750` for stage 7.5. Space plays and pauses, M turns sound on and off, the arrow keys step, and dragging turns the view.

## How it is built

- **`index.html`** is the whole renderer: one WebGL2 particle system, no build step, no dependencies. Each stage is a shape function in the vertex shader. A **morph** moves each particle from one shape to the next; a **zoom** dives into a point of one scene while the next grows out of it (into the curled-up dimension, then into one point of it to find six more).
- **The counter** (top left) and **the ladder** (right, on wide screens) show how many dimensions each picture of the world uses: space, plus time where it applies.
- **`audio.js`** is the soundtrack: one live-generated voice per stage (Web Audio, no audio files), crossfaded by the journey. Each new dimension adds harmonics.
- **`data/stages.json`** is the Dimensions Atlas: title, label, dimension count, note, three detail panels, what is drawn how, sources, camera, voice and transition. The page reads all its text from here.
- **`data/sources.json`** lists every source, with the claim it supports.
- **`tests/atlas.test.mjs`** fails the build if a stage is missing, unsourced, mislabelled, out of step with the renderer, if the counter does not add up, or if a speculative or metaphorical stage fails to say so.

## The scientific contract

Every stage is labelled **Established physics**, **Mathematics**, **Speculative** or **Metaphor**. See [docs/science-policy.md](docs/science-policy.md), including how the page corrects some popular claims about a fifth dimension. The show is made with AI (Claude).

## Companion

[Quantum Verse](https://github.com/Honey-Badger-Labs/quantum-verse) dives through scale down to the Planck length, where this journey's extra dimensions are thought to hide.

## Film

`tools/film.mjs` records the journey to an MP4 with its soundtrack, frame by frame, so nothing is dropped however slow the machine. Run the **Film** workflow from the Actions tab and download the result from the run's Artifacts (a full film takes a few hours), or run it locally: see the notes at the top of the file (needs Chrome and ffmpeg; no web server). `--from` and `--to` film part of the journey, which is handy for checking one move.

## Licence

The code (`index.html`, `audio.js`, `tests/`, `.github/`, `package.json`) is free for noncommercial use under the [PolyForm Noncommercial License 1.0.0](LICENSE); commercial use needs a licence from the copyright holder (open an issue to ask). The content (the Atlas text, docs, the name and media made from the experience) is all rights reserved; see [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
