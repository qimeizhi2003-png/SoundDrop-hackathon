// Globe pins: [name, x, y, signature preview, subtitle]. x/y are positions on the 540px stylised globe.
export const COUNTRIES = {
  cn: { name: 'China', x: 396, y: 198, preview: 'Guzheng glissando', sub: 'East Asia · traditional' },
  gb: { name: 'United Kingdom', x: 232, y: 122, preview: 'UK garage drums', sub: 'Northern Europe · contemporary' },
  ng: { name: 'Nigeria', x: 250, y: 295, preview: 'Afrobeats groove', sub: 'West Africa · contemporary' },
  jp: { name: 'Japan', x: 470, y: 160, preview: 'Taiko hits', sub: 'East Asia · traditional' },
  br: { name: 'Brazil', x: 120, y: 368, preview: 'Bossa nova guitar', sub: 'South America · classic' },
  jm: { name: 'Jamaica', x: 70, y: 262, preview: 'Dancehall riddim', sub: 'Caribbean · contemporary' },
};

// Community packs dropped on the globe (hollow nodes).
export const PACK_NODES = [[350, 230], [300, 160], [200, 330], [430, 250]];

// Sounds are described on six dimensions. A country is an entry point, not the only label.
export const DIMENSIONS = ['Region', 'Instrument', 'Genre', 'Rhythm', 'Texture', 'Era'];

export const SOUNDS = [
  { id: 's1', country: 'cn', name: 'Guzheng glissando', Region: 'China', Instrument: 'Guzheng', Genre: 'Guofeng', Rhythm: 'Free', Texture: 'Organic', Era: 'Traditional' },
  { id: 's2', country: 'cn', name: 'Erhu over half-time 808', Region: 'China', Instrument: 'Erhu', Genre: 'Trap', Rhythm: 'Half-time', Texture: 'Warm', Era: 'Contemporary' },
  { id: 's3', country: 'cn', name: 'Tanggu and gong', Region: 'China', Instrument: 'Tanggu', Genre: 'Guofeng', Rhythm: 'Syncopated', Texture: 'Metallic', Era: 'Traditional' },
  { id: 's4', country: 'gb', name: 'UK garage drums', Region: 'UK', Instrument: 'Drum kit', Genre: 'Garage', Rhythm: 'Syncopated', Texture: 'Crisp', Era: 'Contemporary' },
  { id: 's5', country: 'gb', name: 'Rolling DnB break', Region: 'UK', Instrument: 'Breakbeat', Genre: 'Drum & bass', Rhythm: 'Breakbeat', Texture: 'Gritty', Era: 'Contemporary' },
  { id: 's6', country: 'ng', name: 'Talking drum phrase', Region: 'West Africa', Instrument: 'Talking drum', Genre: 'Highlife', Rhythm: 'Syncopated', Texture: 'Organic', Era: 'Traditional' },
  { id: 's7', country: 'ng', name: 'Afrobeats log drum', Region: 'West Africa', Instrument: 'Log drum', Genre: 'Afrobeats', Rhythm: 'Syncopated', Texture: 'Warm', Era: 'Contemporary' },
  { id: 's8', country: 'jp', name: 'Taiko ensemble', Region: 'Japan', Instrument: 'Taiko', Genre: 'Matsuri', Rhythm: 'Free', Texture: 'Organic', Era: 'Traditional' },
];
