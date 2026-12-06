// Minimal multi-track loop player on the Web Audio API.
// Every track with a `url` is decoded once, then all sources start on the same audio clock time,
// so loops at the same BPM stay locked. Mute, solo and volume are applied through per-track gain nodes.

export class MixerEngine {
  constructor({ bpm, bars, beatsPerBar = 4 }) {
    this.loopSeconds = (60 / bpm) * beatsPerBar * bars;
    this.ctx = null;
    this.buffers = new Map();
    this.gains = new Map();
    this.sources = [];
    this.startedAt = 0;
    this.playing = false;
    this.fallbackStart = 0;
  }

  async load(tracks) {
    const withUrl = tracks.filter((t) => t.url);
    if (!withUrl.length) return;
    this.ensureContext();
    await Promise.all(withUrl.map(async (t) => {
      const res = await fetch(t.url);
      const data = await res.arrayBuffer();
      this.buffers.set(t.id, await this.ctx.decodeAudioData(data));
    }));
  }

  ensureContext() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      this.ctx = Ctx ? new Ctx() : null;
    }
    return this.ctx;
  }

  play(tracks, levels) {
    this.stop();
    this.playing = true;
    this.fallbackStart = performance.now();
    if (!this.buffers.size || !this.ensureContext()) return;
    this.ctx.resume();
    const when = this.ctx.currentTime + 0.05;
    this.startedAt = when;
    tracks.forEach((t) => {
      const buf = this.buffers.get(t.id);
      if (!buf) return;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.loopEnd = Math.min(buf.duration, this.loopSeconds);
      const gain = this.ctx.createGain();
      gain.gain.value = levels[t.id] ?? 0;
      src.connect(gain).connect(this.ctx.destination);
      src.start(when);
      this.sources.push(src);
      this.gains.set(t.id, gain);
    });
  }

  stop() {
    this.sources.forEach((s) => { try { s.stop(); } catch { /* already stopped */ } });
    this.sources = [];
    this.gains.clear();
    this.playing = false;
  }

  /** levels: { [trackId]: 0..1 } after mute / solo / volume are applied */
  setLevels(levels) {
    if (!this.ctx) return;
    this.gains.forEach((g, id) => g.gain.setTargetAtTime(levels[id] ?? 0, this.ctx.currentTime, 0.02));
  }

  /** Loop position 0..1, used for the playhead (works with or without audio loaded). */
  position() {
    if (!this.playing) return null;
    const t = this.sources.length && this.ctx
      ? this.ctx.currentTime - this.startedAt
      : (performance.now() - this.fallbackStart) / 1000;
    return ((t % this.loopSeconds) + this.loopSeconds) % this.loopSeconds / this.loopSeconds;
  }

  dispose() {
    this.stop();
    if (this.ctx) this.ctx.close();
  }
}
