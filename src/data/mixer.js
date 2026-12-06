// Pack Mixer tracks. clips are [startStep, lengthInSteps] over a 4-bar loop of 16 steps.
// Add a `url` (e.g. '/samples/CN_guzheng_132bpm_Dmaj.wav') to make a track audible.
export const PACK = { title: 'West Lake at dawn', bpm: 132, key: 'D major', bars: 4, origin: 'China × United Kingdom' };

export const TRACKS = [
  { id: 'tanggu', name: 'Tanggu', kind: 'Drums · China', vol: 85, clips: [[0, 1], [4, 1], [8, 1], [12, 1], [14, 1]], url: null },
  { id: 'kit', name: 'Garage kit', kind: 'Drums · UK', vol: 80, clips: [[0, 16]], url: null },
  { id: 'bass', name: '808 slide', kind: 'Bass', vol: 75, clips: [[0, 3], [4, 3], [8, 3], [12, 4]], url: null },
  { id: 'guzheng', name: 'Guzheng', kind: 'Melody · China', vol: 90, clips: [[0, 8], [8, 8]], url: null },
  { id: 'pipa', name: 'Pipa', kind: 'Melody · China', vol: 65, clips: [[6, 2], [14, 2]], url: null },
  { id: 'water', name: 'Water ambience', kind: 'Texture · your photo', vol: 45, clips: [[0, 16]], url: null },
];

export const FILES = [
  ['Tanggu hit', 'One-shot', 'CN_tanggu_hit.wav'],
  ['Gong swell', 'One-shot', 'CN_gong_swell.wav'],
  ['Garage kit loop', 'Drum loop · 4 bars', 'GB_garage_kit_132bpm.wav'],
  ['808 slide', 'Bass loop · 4 bars', 'GB_808_slide_132bpm_Dmaj.wav'],
  ['Guzheng glissando', 'Melodic loop', 'CN_guzheng_132bpm_Dmaj.wav'],
  ['Pipa tremolo', 'Melodic loop', 'CN_pipa_132bpm_Dmaj.wav'],
  ['Water ambience', 'Scene texture', 'SCENE_westlake_water.wav'],
  ['Willow rustle', 'Foley one-shot', 'SCENE_willow_rustle.wav'],
  ['Misty pad', 'Atmosphere', 'SCENE_mist_pad_Dmaj.wav'],
];
