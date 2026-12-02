import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { nav, social } from '../data/site';
import Img from './Img';
import { SocialIcons } from './Social';

// Like the original site: the logo bar scrolls away and the blue menu bar sticks to the top.
// On phones the logo bar (with the ☰ button) stays at the top instead.
export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="site-header">
        <div className="topbar container">
          <NavLink to="/" className="logo" aria-label="City International School home">
            <Img src="images/logo.png" alt="City International School – Excellence in all things" eager width="190" height="101" />
          </NavLink>
          <div className="follow">
            <span>Follow Us Now</span>
            <SocialIcons links={social} />
          </div>
          <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
      <nav className={`mainnav ${open ? 'open' : ''}`} aria-label="Main">
        <ul className="container">
          {nav.map((item) => (
            <li key={item.label}>
              {item.to ? (
                <NavLink to={item.to} end={item.to === '/'}>{item.label}</NavLink>
              ) : (
                <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
