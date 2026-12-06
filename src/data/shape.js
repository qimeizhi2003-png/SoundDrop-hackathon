export const RHYTHMS = ['Syncopated', 'Half-time', 'Breakbeat', 'Free'];
export const KIT = ['Drum one-shots', 'Melodic loops', 'Bass loops', 'Scene textures', 'Vocal textures'];
export const ENGINES = [['draft', 'Draft · on device'], ['final', 'Final · studio quality']];
export const ENGINE_NOTES = {
  draft: 'Stable Audio 3 Small runs locally. Results in seconds.',
  final: 'Stable Audio 3 Large via the Stability API. About 30 seconds.',
};

// Photo and mood become visible, editable sound parameters.
export const STORY_MAP = [
  { from: 'Water', to: 'Water ambience', how: 'Scene texture · 12 s · SA3 Small SFX' },
  { from: 'Mist', to: 'Soft atmospheric pad', how: 'Long reverb on the guzheng loop' },
  { from: 'Willow', to: 'Organic rustling texture', how: 'Foley one-shots · SA3 Small SFX' },
  { from: 'Dawn', to: 'Bright, slow-attack tone', how: 'Brighter EQ, softer transients' },
  { from: 'Restless', to: 'Tension and rhythmic variation', how: 'Busier hats, ghost notes on the garage kit' },
];
