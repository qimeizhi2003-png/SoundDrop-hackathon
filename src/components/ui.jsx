export function Chip({ on, onClick, children, tight }) {
  return <button type="button" className={`chip${on ? ' on' : ''}${tight ? ' tight' : ''}`} aria-pressed={!!on} onClick={onClick}>{children}</button>;
}

export function Segmented({ options, value, onChange, label }) {
  return (
    <div className="seg" role="radiogroup" aria-label={label}>
      {options.map(([id, name]) => (
        <button key={id} type="button" role="radio" aria-checked={value === id} className={value === id ? 'on' : ''} onClick={() => onChange(id)}>{name}</button>
      ))}
    </div>
  );
}

export function Switch({ on, onClick, label }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className={`switch${on ? ' on' : ''}`} onClick={onClick}><span /></button>;
}

export function Wave({ heights, color, height = 28 }) {
  return (
    <div className="wave" style={{ height }} aria-hidden="true">
      {heights.map((h, i) => <span key={i} style={{ height: h, background: typeof color === 'function' ? color(i) : color }} />)}
    </div>
  );
}

export const waveHeights = (n, seed, max = 24, min = 4) =>
  Array.from({ length: n }, (_, k) => min + Math.round(Math.abs(Math.sin((k + 1) * seed * 0.41) * Math.cos(k * 0.13)) * max));

export function toggleIn(list, v, max) {
  if (list.includes(v)) return list.filter((x) => x !== v);
  const n = [...list, v];
  return max && n.length > max ? n.slice(n.length - max) : n;
}
