import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'

const links = [['Matches', '/matches'], ['Tournaments', '/tournaments'], ['Teams', '/teams'], ['Players', '/players']] as const

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header>
      <div className="announcement">
        <span>● v4.6</span>
        GullyCricket 4.6: tap ? on any screen and the app shows you where to tap
        <a href="#whats-new">See what’s new →</a>
      </div>

      <div className="topbar">
        <div className="container topbar-inner">
          <Logo />

          <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
            <NavLink to="/" end onClick={() => setOpen(false)}>
              Features⌄
            </NavLink>

            {links.slice(0, 2).map(([label, path]) => (
              <NavLink to={path} key={path} onClick={() => setOpen(false)}>
                {label}
                {label === 'Tournaments' ? '⌄' : ''}
              </NavLink>
            ))}

            <NavLink to="/teams" onClick={() => setOpen(false)}>
              Company⌄
            </NavLink>
          </nav>

          <div className="nav-actions">
            <Link className="browser-link" to="/matches">
              Score in browser
            </Link>

            <Link className="button button-primary register-button" to="/register">
              ⇩ &nbsp;Download
            </Link>

            <button
              className="menu-button"
              aria-label="Toggle menu"
              onClick={() => setOpen(!open)}
            >
              ☰
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
