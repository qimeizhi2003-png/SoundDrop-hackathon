import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Stepper from '../components/Stepper.jsx';
import { Chip, Segmented, Switch, toggleIn } from '../components/ui.jsx';
import { Chevron } from '../components/Icons.jsx';
import { SOUNDS } from '../data/explore.js';
import { RHYTHMS, KIT, ENGINES, ENGINE_NOTES, STORY_MAP } from '../data/shape.js';
import { createPack } from '../api/mock.js';

export default function Shape({ fusion }) {
  const navigate = useNavigate();
  const chosen = fusion.sounds.map((id) => SOUNDS.find((s) => s.id === id)).filter(Boolean);
  const [a, b] = [chosen[0], chosen[1]];
  const [blend, setBlend] = useState(45);
  const [rhythm, setRhythm] = useState('Syncopated');
  const [kit, setKit] = useState(['Drum one-shots', 'Melodic loops', 'Scene textures']);
  const [bpm, setBpm] = useState('132');
  const [key, setKey] = useState('D major');
  const [adv, setAdv] = useState(false);
  const [engine, setEngine] = useState('draft');
  const [bars, setBars] = useState('4');
  const [seed, setSeed] = useState('random');
  const [off, setOff] = useState([]);
  const [busy, setBusy] = useState(false);

  const title = chosen.length ? chosen.map((s) => s.name).join(' × ') : 'Pick a sound to start';

  async function generate() {
    setBusy(true);
    await createPack({ sounds: fusion.sounds, blend, rhythm, kit, bpm: Number(bpm), key, bars: Number(bars), seed, engine,
      story: STORY_MAP.filter((m) => !off.includes(m.from)).map((m) => m.from) });
    navigate('/mix');
  }

  return (
    <>
      <header className="wrap stack g16" style={{ paddingTop: 48 }}>
        <Link to="/" style={{ fontSize: 15 }}>‹ Back to explore</Link>
        <Stepper step={3} />
        <h1 className="h1-sm">{title}</h1>
      </header>

      <main className="wrap" style={{ paddingTop: 32, paddingBottom: 96, display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
        <section className="card stack g32" style={{ flex: '1 1 520px', minWidth: 0 }}>
          <div className="stack" style={{ gap: 8 }}>
            <span className="eyebrow">Step 2 of 5</span>
            <h2 className="h2">Make it yours</h2>
          </div>

          {a && b && (
            <div className="stack g12">
              <span className="label">Blend</span>
              <div className="row between" style={{ fontSize: 13, color: '#6E6E73' }}>
                <span>{a.Instrument} {100 - blend}%</span><span>{b.Genre} {blend}%</span>
              </div>
              <input type="range" min="0" max="100" value={blend} onChange={(e) => setBlend(Number(e.target.value))} aria-label="Blend between the two sounds" />
            </div>
          )}

          <div className="stack g12">
            <span className="label">Rhythm</span>
            <div className="wrap-row">{RHYTHMS.map((r) => <Chip key={r} on={rhythm === r} onClick={() => setRhythm(r)}>{r}</Chip>)}</div>
          </div>

          <div className="stack g12">
            <span className="label">What goes in your pack</span>
            <div className="wrap-row">{KIT.map((k) => <Chip key={k} on={kit.includes(k)} onClick={() => setKit(toggleIn(kit, k))}>{k}</Chip>)}</div>
          </div>

          <div className="grid2">
            <label className="field-label">Tempo
              <select className="field" value={bpm} onChange={(e) => setBpm(e.target.value)}>
                {['90', '110', '122', '132', '140', '174'].map((v) => <option key={v} value={v}>{v} BPM</option>)}
              </select>
            </label>
            <label className="field-label">Key
              <select className="field" value={key} onChange={(e) => setKey(e.target.value)}>
                {['D major', 'B minor', 'A minor', 'F minor', 'E major'].map((v) => <option key={v}>{v}</option>)}
              </select>
            </label>
          </div>

          <div className="stack g12" style={{ borderTop: '1px solid #E5E5EA', paddingTop: 20 }}>
            <button type="button" onClick={() => setAdv(!adv)} aria-expanded={adv}
              style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'transparent', border: 0, padding: 0, fontSize: 15, color: '#1D1D1F' }}>
              <span>Advanced settings</span>
              <span style={{ display: 'flex', color: '#6E6E73', transform: `rotate(${adv ? 180 : 0}deg)`, transition: 'transform .2s' }}><Chevron /></span>
            </button>
            {adv && (
              <div className="stack g12">
                <span className="label">Engine</span>
                <Segmented options={ENGINES} value={engine} onChange={setEngine} label="Engine" />
                <span className="small muted">{ENGINE_NOTES[engine]}</span>
                <div className="grid2">
                  <label className="field-label">Loop length
                    <select className="field" value={bars} onChange={(e) => setBars(e.target.value)}><option value="4">4 bars</option><option value="8">8 bars</option></select>
                  </label>
                  <label className="field-label">Seed
                    <select className="field" value={seed} onChange={(e) => setSeed(e.target.value)}><option value="random">Random</option><option value="4217">Fixed · 4217</option></select>
                  </label>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="card stack g32" style={{ flex: '1 1 520px', minWidth: 0 }}>
          <div className="stack" style={{ gap: 8 }}>
            <span className="eyebrow">Step 3 of 5 · optional</span>
            <h2 className="h2">Add your story</h2>
            <p className="body2">Your photo and mood become sound parameters you can see, switch off and edit. Nothing is hidden inside the model.</p>
          </div>

          <div className="row g16">
            <div style={{ width: 120, height: 90, borderRadius: 14, background: 'linear-gradient(170deg, #DCE6EE 0%, #AFC3CF 45%, #6F8A80 100%)', flex: 'none' }} role="img" aria-label="Your photo: West Lake at dawn" />
            <div className="stack" style={{ gap: 8, minWidth: 0 }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>West Lake at dawn</span>
              <span style={{ fontSize: 13 }} className="muted">Seen in your photo: water, mist, willow, dawn</span>
              <div className="row g12">
                <label style={{ fontSize: 13, color: '#0066CC', cursor: 'pointer' }}>Replace photo<input type="file" accept="image/*" hidden /></label>
                <label style={{ fontSize: 13, color: '#0066CC', cursor: 'pointer' }}>Add your own loop<input type="file" accept="audio/*" hidden /></label>
              </div>
            </div>
          </div>

          <div className="stack g12">
            <div className="map-row" style={{ borderTop: 0, minHeight: 0, fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', color: '#6E6E73' }}>
              <span>FROM</span><span /><span>BECOMES</span><span style={{ textAlign: 'right' }}>USE</span>
            </div>
            {STORY_MAP.map((m) => {
              const on = !off.includes(m.from);
              return (
                <div key={m.from} className="map-row">
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{m.from}</span>
                  <span style={{ color: '#86868B' }} aria-hidden="true">→</span>
                  <span className="stack" style={{ gap: 2, minWidth: 0 }}>
                    <span style={{ fontSize: 15, color: on ? '#1D1D1F' : '#AEAEB2', textDecoration: on ? 'none' : 'line-through' }}>{m.to}</span>
                    <span className="small" style={{ color: '#86868B' }}>{m.how}</span>
                  </span>
                  <Switch on={on} label={`Use ${m.from}`} onClick={() => setOff(toggleIn(off, m.from))} />
                </div>
              );
            })}
          </div>

          <div className="stack g12">
            <button type="button" className="btn-primary block" onClick={generate} disabled={busy}>{busy ? 'Generating…' : 'Generate my pack'}</button>
            <span className="small muted" style={{ textAlign: 'center' }}>Original audio generated with Stable Audio 3. Royalty-free.</span>
          </div>
        </section>
      </main>
    </>
  );
}
