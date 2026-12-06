// Mock API. No Stability AI calls yet.
// Later: replace each function body with fetch('/api/...') to the FastAPI backend.
import { COUNTRIES, SOUNDS } from '../data/explore.js';
import { PACK, TRACKS, FILES } from '../data/mixer.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function getCountries() {
  return COUNTRIES;
}

export async function getSounds() {
  return SOUNDS;
}

/** @param {{sounds:string[], blend:number, rhythm:string, kit:string[], bpm:number, key:string, story:string[], engine:'draft'|'final'}} req */
export async function createPack(req) {
  await wait(600);
  return { id: 'demo-westlake', request: req, pack: PACK, tracks: TRACKS, files: FILES };
}

export async function relayPack(packId, countryId) {
  await wait(600);
  return { id: `${packId}-${countryId}`, status: 'queued' };
}
