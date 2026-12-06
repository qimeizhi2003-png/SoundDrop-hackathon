# SoundDrop · A sound atlas for producers

Front-end for SoundDrop v3 ("Sound Explorer"), exported from the design prototype.
React 18 + Vite 5 + React Router. No Stability AI integration yet: all data comes from `src/data/` through a mock API in `src/api/mock.js`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

Requires Node 18 or newer.

## The five-step flow

| Route | Screen | Step |
|---|---|---|
| `#/` | Explore: hover a country to preview its sound, pick two to fuse, browse sounds by six dimensions | 1 |
| `#/make` | Make it yours (blend, rhythm, pack contents, tempo, key, advanced settings) and Add your story (photo and mood as editable sound parameters) | 2 and 3 |
| `#/mix` | Pack Mixer (play, mute, solo, volume over a 4-bar loop) and the sample file list | 4 |
| `#/relay` | World Relay: legs across countries, kept vs new layers, sound lineage with forks, publish | 5 |

The app uses a hash router, so the `dist/` folder works on any static host (Vercel, Netlify, GitHub Pages, or FastAPI `StaticFiles`) with no rewrite rules.

## Project structure

```
src/
  main.jsx, App.jsx        entry and routes; the globe fusion is shared state in App
  styles.css               design tokens and all component styles
  components/              Nav, Stepper, Chip, Segmented, Switch, Wave, icons
  pages/                   Explore, Shape, Mixer, Relay
  data/                    demo content for each screen (edit here)
  audio/mixerEngine.js     Web Audio loop player used by the Pack Mixer
  api/mock.js              mock API; replace with real fetch calls later
public/samples/            drop demo WAVs here
```

## Design rules (keep these when adding screens)

- Font: SF Pro on Apple devices, Inter elsewhere. Headlines use tight tracking (-0.035em).
- Colours: `#F5F5F7` background, white cards, `#1D1D1F` text, `#6E6E73` secondary text. Blue `#0071E3` is only for selection.
- Heights: chip 36, field 44, option card 64–72, primary button 48.
- Spacing: 12 inside a group, 32 between groups. Card radius 28 / 20 / 14.

## Making the mixer audible

The mixer plays real audio as soon as tracks have files:

1. Put WAVs in `public/samples/` (same BPM, loop length = 4 bars).
2. Set each track's `url` in `src/data/mixer.js`, e.g. `url: '/samples/CN_guzheng_132bpm_Dmaj.wav'`.

Without files, the playhead still runs at the pack's tempo so the interaction can be demoed.

## Connecting the backend later

1. Uncomment the proxy in `vite.config.js` so `/api` goes to FastAPI on port 8000.
2. Replace the bodies in `src/api/mock.js` with `fetch('/api/...')`. `createPack(req)` already receives every setting from the Make it yours screen.
3. Map the response into the shapes used in `src/data/mixer.js` (`TRACKS`, `FILES`).

The globe is a stylised SVG placeholder. To use the real 3D globe, swap the `.globe` block in `pages/Explore.jsx` for `react-globe.gl` and keep the pin, tooltip and fusion logic.
# SoundDrop-hackathon
