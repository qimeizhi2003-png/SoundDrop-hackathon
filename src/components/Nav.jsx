import { NavLink, Link } from 'react-router-dom';

export default function Nav() {
  const cls = ({ isActive }) => (isActive ? 'active' : '');
  return (
    <nav className="nav">
      <div className="wrap">
        <Link to="/" className="brand">SoundDrop</Link>
        <div className="nav-links">
          <NavLink to="/" end className={cls}>Explore</NavLink>
          <NavLink to="/relay" className={cls}>Relays</NavLink>
          <NavLink to="/mix" className={cls}>My packs</NavLink>
        </div>
        <a href="#signin" className="nav-sign" onClick={(e) => e.preventDefault()}>Sign in</a>
      </div>
    </nav>
  );
}
