import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Stepper from '../components/Stepper.jsx';
import { Play, Pause, Download, Reroll } from '../components/Icons.jsx';
import { PACK, TRACKS, FILES } from '../data/mixer.js';
import { MixerEngine } from '../audio/mixerEngine.js';
import { toggleIn } from '../components/ui.jsx';

export default function Mixer() {
  const [playing, setPlaying] = useState(false);
  const [mute, setMute] = useState([]);
  const [solo, setSolo] = useState([]);
  const [vol, setVol] = useState(() => Object.fromEntries(TRACKS.map((t) => [t.id, t.vol])));
  const [pos, setPos] = useState(0.37);
  const engine = useRef(null);

  const isOn = (id) => (solo.length ? solo.includes(id) : !mute.includes(id));
  const levels = useMemo(() => Object.fromEntries(TRACKS.map((t) => [t.id, isOn(t.id) ? vol[t.id] / 100 : 0])), [mute, solo, vol]);
  const active = TRACKS.filter((t) => isOn(t.id)).length;

  useEffect(() => {
    engine.current = new MixerEngine({ bpm: PACK.bpm, bars: PACK.bars });
    engine.current.load(TRACKS).catch(() => {});
    return () => engine.current.dispose();
  }, []);

  useEffect(() => { engine.current?.setLevels(levels); }, [levels]);

  useEffect(() => {
    if (!playing) return undefined;
    let raf;
    const tick = () => { const p = engine.current.position(); if (p !== null) setPos(p); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  function togglePlay() {
    if (playing) { engine.current.stop(); setPlaying(false); }
    else { engine.current.play(TRACKS, levels); setPlaying(true); }
  }

  return (
    <>
      <header className="wrap stack g16" style={{ paddingTop: 48 }}>
        <Link to="/make" style={{ fontSize: 15 }}>‹ Adjust the pack</Link>
        <Stepper step={4} />
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
          <div className="stack g12" style={{ minWidth: 0 }}>
            <span className="eyebrow">Step 4 of 5 · {PACK.origin}</span>
            <h1 className="h1">{PACK.title}</h1>
            <span style={{ fontSize: 17 }} className="muted">{PACK.bpm} BPM · {PACK.key} · {FILES.length} samples · Stable Audio 3 Small, 6.8 s</span>
          </div>
          <div className="row g12" style={{ flexWrap: 'wrap' }}>
            <Link to="/relay" className="btn-secondary">Drop or relay</Link>
            <button type="button" className="btn-primary"><Download size={18} />Download pack (.zip)</button>
          </div>
        </div>
      </header>

      <main className="wrap stack g40" style={{ paddingTop: 40, paddingBottom: 96 }}>
        <section className="card-sm mixer stack" style={{ gap: 20 }}>
          <div className="row" style={{ gap: 20, minWidth: 900 }}>
            <button type="button" className="icon-btn lg" onClick={togglePlay} aria-label={playing ? 'Pause mixer' : 'Play mixer'}>
              {playing ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <div className="stack" style={{ flex: 1, gap: 2 }}>
              <h2 className="h2-sm">Pack Mixer</h2>
              <span style={{ fontSize: 13 }} className="muted">Hear the samples together before you download. Mute, solo and balance them.</span>
            </div>
            <span style={{ fontSize: 13 }} className="muted">{active} / {TRACKS.length} tracks active · {PACK.bars}-bar loop</span>
          </div>

          <div className="mix-row small" style={{ color: '#86868B' }}>
            <span /><span />
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${PACK.bars}, minmax(0, 1fr))` }}>
              {Array.from({ length: PACK.bars }, (_, i) => <span key={i}>Bar {i + 1}</span>)}
            </div>
            <span>Volume</span>
          </div>

          {TRACKS.map((t) => {
            const on = isOn(t.id);
            return (
              <div key={t.id} className="mix-row track">
                <div className="stack" style={{ gap: 2, minWidth: 0 }}>
                  <span style={{ fontSize: 15, fontWeight: 600, color: on ? '#1D1D1F' : '#AEAEB2' }}>{t.name}</span>
                  <span className="small" style={{ color: '#86868B' }}>{t.kind}</span>
                </div>
                <div className="row" style={{ gap: 6 }}>
                  <button type="button" className={`ms${mute.includes(t.id) ? ' mute' : ''}`} aria-pressed={mute.includes(t.id)} aria-label={`Mute ${t.name}`} onClick={() => setMute(toggleIn(mute, t.id))}>M</button>
                  <button type="button" className={`ms${solo.includes(t.id) ? ' solo' : ''}`} aria-pressed={solo.includes(t.id)} aria-label={`Solo ${t.name}`} onClick={() => setSolo(toggleIn(solo, t.id))}>S</button>
                </div>
                <div className="lane">
                  {[25, 50, 75].map((x) => <span key={x} className="bar" style={{ left: `${x}%` }} />)}
                  {t.clips.map(([s, l], i) => (
                    <span key={i} className="clip" style={{
                      left: `calc(${(s / 16) * 100}% + 2px)`, width: `calc(${(l / 16) * 100}% - 4px)`,
                      background: on ? `rgba(0,113,227,${0.25 + vol[t.id] / 160})` : '#E5E5EA',
                    }} />
                  ))}
                  <span className="playhead" style={{ left: `${pos * 100}%` }} />
                </div>
                <div className="row" style={{ gap: 10 }}>
                  <input type="range" min="0" max="100" value={vol[t.id]} style={{ flex: 1 }} aria-label={`Volume of ${t.name}`}
                    onChange={(e) => setVol({ ...vol, [t.id]: Number(e.target.value) })} />
                  <span style={{ width: 40, textAlign: 'right', fontSize: 13 }} className="muted">{vol[t.id]}%</span>
                </div>
              </div>
            );
          })}
        </section>

        <section className="stack g12">
          <div className="row between" style={{ alignItems: 'baseline' }}>
            <h2 className="h2-sm">Samples in this pack</h2>
            <span style={{ fontSize: 13 }} className="muted">WAV · 48 kHz · named with BPM and key</span>
          </div>
          <div style={{ background: '#fff', borderRadius: 20, padding: '4px 20px' }}>
            {FILES.map(([name, kind, file]) => (
              <div key={file} className="file-row">
                <button type="button" className="icon-btn" aria-label={`Play ${name}`}><Play /></button>
                <span style={{ flex: '1 1 200px', fontSize: 15, fontWeight: 600, minWidth: 0 }}>{name}</span>
                <span style={{ flex: '0 0 120px', fontSize: 13 }} className="muted">{kind}</span>
                <span className="mono" style={{ flex: '1 1 280px', fontSize: 12, color: '#86868B', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file}</span>
                <button type="button" className="icon-btn" aria-label={`Re-roll ${name}`}><Reroll /></button>
                <button type="button" className="icon-btn" aria-label={`Download ${name}`}><Download /></button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
