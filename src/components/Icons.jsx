const s = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' };
export const Play = ({ size = 12 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>;
export const Pause = ({ size = 12 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>;
export const Check = () => <svg width="12" height="12" viewBox="0 0 24 24" {...s} strokeWidth="3" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>;
export const Download = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" {...s} strokeWidth="2" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>;
export const Reroll = () => <svg width="14" height="14" viewBox="0 0 24 24" {...s} strokeWidth="2" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" /></svg>;
export const Chevron = () => <svg width="14" height="14" viewBox="0 0 24 24" {...s} strokeWidth="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>;
export const Lock = () => <svg width="16" height="16" viewBox="0 0 24 24" {...s} stroke="#6E6E73" strokeWidth="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>;
export const Plus = () => <svg width="10" height="10" viewBox="0 0 24 24" {...s} strokeWidth="3" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>;
