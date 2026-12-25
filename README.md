# Powder Rush

[Play in a browser](https://leemark.github.io/powder-rush/) · [Start on Big Air](https://leemark.github.io/powder-rush/#big-air)

Powder Rush is a downhill snowboarding game with forgiving landings, rails, wall hits and midair tricks. The four trails range from a mellow daytime park to a nighttime expert run. Big Air has 16 oversize jumps down the middle, so you can work on a trick without steering between obstacles.

## Your first combo

1. Choose **Big Air** using the trail arrows or open **Trick Book** and choose **Ride Big Air**.
2. Hold **B** as you leave the first purple ramp. The board comes off your feet and orbits you.
3. Hold **Z** to spin and **V** to flip forward at the same time. Tap **Space** near the top for extra hang time.
4. Release the trick keys as you land. Press **Y** to replay the jump in slow motion, then **Esc** to keep riding.

## Controls

| Key | Action |
| --- | --- |
| Enter | Drop in |
| ← → or A D | Carve or switch between trails in the menu |
| ↑ ↓ or W S | Tuck for speed or brake |
| Space | Ollie, pop off a rail or load up a ramp for extra height |
| Space in the air | Get one extra boost per jump |
| Z or J | Spin. Steer left for the opposite direction |
| X or K | Backflip |
| V or I | Frontflip |
| C or L | Grab. Hold a direction to change the grab |
| B or O | Cycle through wild tricks |
| 1–8 | Do a specific wild trick. Tap several to queue them |
| T | Open the animated Trick Book |
| Y | Replay the last trick, or the best trick from the results screen |
| P or Esc | Pause or resume |
| R | Restart the run |
| F / M | Toggle full screen / sound |

Touchscreens get buttons for carving, jumps, spins, grabs, flips in both directions and Wild. Tap for one move or hold to repeat. Release a trick key after landing to use it again on the next jump.

### Tricks

Combine **Z + X** for a cork or **Z + V** for a misty. Hold left during those combinations for a rodeo or McTwist. Tap **X** then **V** during one jump for a rewind flip. Layer a grab or a loose-board special on top of a rotation.

| Number | Special | Number | Special |
| --- | --- | --- | --- |
| 1 | Barrel roll | 5 | Superman |
| 2 | Kickflip | 6 | Handstand |
| 3 | Helicopter | 7 | Rocket ride |
| 4 | Orbit | 8 | Vortex |

Mix tricks, hit rings, collect bolts and slide onto rails to fill the Rush meter. Rush doubles your points and gives a burst of speed. Land consecutive tricks to keep the multiplier alive. Riding into an obstacle breaks the chain, then the game puts you back on your feet.

### Rail tricks

Enter a rail to start sliding automatically. **X** presses the tail down, **V** presses the nose and **C** grabs the board. Press **Z** for a rail spin or **B** for a handplant. Try **Z + B**, then tap **Space** halfway along to finish upside down in the air. An upward-curving rail adds lift to your pop. Your rail moves and air tricks count toward the same combo.

### Replays and saved scores

Use the replay timeline or the arrow keys to scrub. **Space** pauses playback, **C** changes camera, and **S** changes speed. The most recent successful trick and the highest-scoring one stay in memory for the current run. Each replay uses the original simulated positions and board angles. No video is recorded.

Personal bests and preferences are stored in your browser when local storage is available. There is no sign-in, tracking or game server.

## Run locally

Use a current version of Node.js (22 or newer) with npm.

```sh
npm ci
npm run build
npm start
```

Open [localhost:3000/powder-rush/](http://localhost:3000/powder-rush/). Run the build again after editing source files. It produces both a static site in `dist/site/` and a single self-contained `dist/Powder-Rush.html` for offline play.

```sh
npm test
npx playwright install chromium
npm run test:browser
```

The browser tests use a local Chromium installation when available. Set `CHROME_PATH` to choose another Chromium executable. They cover keyboard and touch input, previews, replay controls, older saved scores and offline startup.

## How it works

- `src/course.js` defines the four downhill routes and the shared collision surfaces.
- `src/ride.js` runs the fixed 120 Hz downhill simulation. `src/tricks.js` advances independent spin, flip, grab and special animations.
- `src/world.js`, `src/scenery.js`, `src/rider.js` and `src/effects.js` render the 3D course. `src/software.js` provides a CPU renderer for machines without accelerated WebGL.
- `src/guide.js` reuses the rider in the Trick Book. `src/replay.js` records short pose sequences and controls playback.
- `tools/build.mjs` bundles the game, local artwork, original soundtrack and typefaces. Three.js and the Fontsource packages have license notices in the built site’s `licenses.txt` and the standalone HTML.

## GitHub Pages

The `main` branch holds the source. GitHub Pages serves the root of `gh-pages`. To publish an update, run both test suites, copy the contents of `dist/site/` including `.nojekyll` into a separate checkout of `gh-pages`, commit the build there and push that branch. All asset references are relative so the game works under the repository subpath.
