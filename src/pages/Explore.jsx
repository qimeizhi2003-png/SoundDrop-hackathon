import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Stepper from '../components/Stepper.jsx';
import { Chip, Wave, toggleIn } from '../components/ui.jsx';
import { Play, Pause, Check } from '../components/Icons.jsx';
import { COUNTRIES, PACK_NODES, DIMENSIONS, SOUNDS } from '../data/explore.js';

const tipWave = Array.from({ length: 12 }, (_, k) => 4 + Math.round(Math.abs(Math.sin(k * 1.3)) * 14));

export default function Explore({ fusion, setFusion }) {
  const [hover, setHover] = useState('cn');
  const [dim, setDim] = useState('Instrument');
  const [val, setVal] = useState('');
  const picked = fusion.countries;
  const sel = fusion.sounds;

  const values = useMemo(() => [...new Set(SOUNDS.map((s) => s[dim]))], [dim]);
  const list = val ? SOUNDS.filter((s) => s[dim] === val) : SOUNDS.filter((s) => picked.includes(s.country));

  const togglePick = (id) => { setFusion({ ...fusion, countries: toggleIn(picked, id, 2) }); setVal(''); };
  const toggleSound = (id) => setFusion({ ...fusion, sounds: toggleIn(sel, id, 2) });

  const h = COUNTRIES[hover];
  const fuseText = picked.map((id) => COUNTRIES[id].name).join(' × ');

  return (
    <>
      <header className="wrap stack g12" style={{ paddingTop: 48 }}>
        <span className="eyebrow">An interactive sound explorer</span>
        <h1 className="h1">Hover to listen. Pick two to fuse.</h1>
      </header>

      <main className="wrap" style={{ paddingTop: 32, paddingBottom: 96, display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'stretch' }}>
        <section className="globe-card" style={{ flex: '999 1 600px', minWidth: 0 }}>
          <div className="globe">
            <div className="globe-sphere" />
            <svg width="540" height="540" viewBox="0 0 540 540" style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
              <g fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="1">
                <ellipse cx="270" cy="270" rx="180" ry="269" /><ellipse cx="270" cy="270" rx="90" ry="269" /><line x1="270" y1="1" x2="270" y2="539" />
                <ellipse cx="270" cy="270" rx="269" ry="90" /><ellipse cx="270" cy="270" rx="269" ry="180" /><line x1="1" y1="270" x2="539" y2="270" />
              </g>
              <path d="M396 198 Q 330 90 232 122" fill="none" stroke="#0071E3" strokeWidth="2" strokeDasharray="4 6" />
              <path d="M232 122 Q 210 220 250 295" fill="none" stroke="#0071E3" strokeWidth="2" strokeDasharray="4 6" />
            </svg>

            {PACK_NODES.map(([x, y], i) => (
              <span key={i} className="pack-node" style={{ left: x, top: y }} title={`Community pack ${i + 1}`} />
            ))}

            {Object.entries(COUNTRIES).map(([id, c]) => {
              const on = picked.includes(id);
              return (
                <button key={id} type="button" className={`pin${on ? ' on' : ''}`} style={{ left: c.x, top: c.y }}
                  aria-label={`${on ? 'Deselect' : 'Select'} ${c.name}`} aria-pressed={on}
                  onClick={() => togglePick(id)} onMouseEnter={() => setHover(id)} onFocus={() => setHover(id)}>
                  <span className="pin-dot" /><span className="pin-label">{c.name}</span>
                </button>
              );
            })}

            <div className="tip" style={{ left: Math.min(h.x + 18, 330), top: h.y + 22 }} aria-live="polite">
              <span className="icon-btn" style={{ width: 28, height: 28, background: '#1D1D1F', color: '#fff' }}><Pause /></span>
              <span className="stack" style={{ gap: 2, minWidth: 0 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{h.preview}</span>
                <span className="small muted">{h.name} · {h.sub}</span>
              </span>
              <span style={{ width: 56 }}><Wave heights={tipWave} color="#0071E3" height={20} /></span>
            </div>
          </div>

          <div className="legend">
            <span className="row" style={{ gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: 99, background: '#1D1D1F' }} />Sound</span>
            <span className="row" style={{ gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: 99, border: '2px solid #86868B' }} />Community pack</span>
            <span className="row" style={{ gap: 6 }}><span style={{ width: 18, borderTop: '2px dashed #0071E3' }} />Relay route</span>
          </div>

          <div className="fuse-bar">
            <span style={{ fontSize: 15 }}>
              <span className="muted">Fusing </span>
              <span style={{ fontWeight: 600 }}>{fuseText || 'nothing yet. Tap a country.'}</span>
            </span>
            <Link to="/make" className="btn-primary sm">Make it yours</Link>
          </div>
        </section>

        <aside className="card stack g32" style={{ flex: '1 1 380px', maxWidth: 440, minWidth: 0 }}>
          <div className="stack g12">
            <Stepper step={1} />
            <span className="eyebrow">Step 1 of 5</span>
            <h2 className="h2">Explore a sound</h2>
            <p className="body2">A country is where you start, not a label. Browse by any dimension.</p>
          </div>

          <div className="stack g12">
            <span className="label">Browse by</span>
            <div className="wrap-row">
              {DIMENSIONS.map((d) => <Chip key={d} tight on={dim === d} onClick={() => { setDim(d); setVal(''); }}>{d}</Chip>)}
            </div>
            <div className="wrap-row" style={{ paddingTop: 4 }}>
              {values.map((v) => (
                <button key={v} type="button" className={`pill-val${val === v ? ' on' : ''}`} aria-pressed={val === v}
                  onClick={() => setVal(val === v ? '' : v)}>{v}</button>
              ))}
            </div>
          </div>

          <div className="stack g12">
            <div className="row between" style={{ alignItems: 'baseline' }}>
              <span className="label">Sounds</span>
              <span className="small muted">{list.length} found · pick up to two</span>
            </div>
            {list.map((s) => {
              const on = sel.includes(s.id);
              return (
                <div key={s.id} className={`opt${on ? ' on' : ''}`}>
                  <button type="button" className="icon-btn md" aria-label={`Preview ${s.name}`}><Play /></button>
                  <button type="button" onClick={() => toggleSound(s.id)} aria-pressed={on}
                    style={{ flex: 1, minWidth: 0, background: 'transparent', border: 0, padding: 0, textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span style={{ fontSize: 15, fontWeight: 600, color: '#1D1D1F' }}>{s.name}</span>
                    <span className="small muted">{[s.Region, s.Instrument, s.Genre, s.Rhythm, s.Texture, s.Era].join(' · ')}</span>
                  </button>
                  <span className={`check${on ? ' on' : ''}`}><Check /></span>
                </div>
              );
            })}
          </div>
        </aside>
      </main>
    </>
  );
}
