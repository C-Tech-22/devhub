import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/videos', label: 'Videos' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/blog', label: 'Blog' },
  { to: '/admin', label: 'Admin' },
];

export function Navbar() {
  return (
    <nav className="navbar glass">
      <div style={{ fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>ClevTech DevHub</div>
      <div className="navbar-links">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
