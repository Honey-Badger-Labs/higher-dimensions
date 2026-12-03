# Science policy

Higher Dimensions is allowed to be beautiful and strange. It is not allowed to mislead. Its subject mixes established physics, pure mathematics, untested theory and metaphor, so every stage says which one it is.

## Labels

| Label | Use it when | Example |
|---|---|---|
| Established physics | Measured and tested | Spacetime; its curvature; gravitational waves |
| Mathematics | True as mathematics, with no claim about our world | The tesseract; Flatland's plane |
| Speculative | A serious theory that experiments have not confirmed | Curled-up dimensions, string theory, M-theory |
| Metaphor | A picture to think with, not a claim of physics | A fifth dimension of branching timelines; the spotlight of now |

## Rules

- Every stage cites at least one source in `data/sources.json`, and every source says which claim it supports.
- Every stage has a `drawn` line saying what is projected, exaggerated or a metaphor.
- Speculative stages say plainly that they are untested; metaphor stages say plainly that they are metaphors. `tests/atlas.test.mjs` checks both.
- The counter adds up: the label on screen equals space plus time, and relativity, superstrings and M-theory come to 4, 10 and 11.
- Physics' fourth dimension is time. A fourth direction of space is shown as mathematics, and the page says no such direction has been seen.

## Corrections to popular claims

The brief this project grew from contained ideas that are popular but not physics. The page handles them like this:

- **"A 5th dimension lets you see all possible timelines."** This is shown as a metaphor (Stage 7). The Many-Worlds interpretation does have branching, but its branches live in the quantum state, not along an extra direction of space, and it makes the same predictions as other interpretations.
- **"Seeing all of time at once starts at the 4th dimension."** This is the block-universe reading of relativity. It is presented as one reading that many physicists hold, and still argued (Stage 5).
- **"Extra dimensions curled at the Planck scale dictate particle masses."** In string theory the shape of the extra dimensions helps decide the particles and forces, but the theory is untested and allows a vast number of shapes (Stage 9). The page does not claim a size for the extra dimensions.

## Known simplifications

- One direction of space is dropped in the spacetime scenes so time can be drawn upward. Worldlines and the light cone are illustrative.
- The curvature well is an embedding picture on one slice of space; "down" is not a real direction, and gravitational-wave heights are hugely exaggerated.
- The tesseract and the 5-cell are perspective projections from 4D. The 4D ball is shown as a column of its 3D slices, side by side, not as it would look.
- The Calabi–Yau is a 2D slice of a six-dimensional space (the Fermat quintic), projected into 3D by Hanson's method. Its slow turn rotates hidden directions into view.
- The branes, strings and loops in the M-theory stage are illustrative; ten dimensions of space are drawn in three.
- The tube in the curled-dimension stage is hugely wider than any real extra dimension could be.

## Sources still to read

The sources were chosen from well-known references, but the build environment could not open the web, so the pages themselves have not been read. Before this goes public, open each link in `data/sources.json` and confirm it says what its `supports` line claims. Flag anything that does not as `CHECK:` in the pull request.
