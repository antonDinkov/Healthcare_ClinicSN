import { NavLink, Outlet } from 'react-router-dom'
import { ClinicIcon, ClockIcon, LocationIcon, PhoneIcon } from './Icons'

const navigation = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/news', label: 'News' },
  { to: '/about', label: 'About' },
  { to: '/contacts', label: 'Contacts' },
]

function Layout() {
  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="site-header">
        <NavLink to="/" className="brand" aria-label="Healthcare Clinic home">
          <span className="brand-mark">
            <ClinicIcon aria-hidden="true" />
          </span>
          <span>
            <strong>Healthcare Clinic</strong>
            <small>Care that moves with your day</small>
          </span>
        </NavLink>

        <nav className="site-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-pulse" aria-label="Clinic contact highlights">
          <span>
            <PhoneIcon aria-hidden="true" />
            <strong>(555) 018-2026</strong>
          </span>
          <span>
            <ClockIcon aria-hidden="true" />
            <strong>Open daily 8am - 8pm</strong>
          </span>
          <span>
            <LocationIcon aria-hidden="true" />
            <strong>Downtown wellness center</strong>
          </span>
        </div>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>Healthcare Clinic provides coordinated primary care, specialty visits, and community health updates.</p>
      </footer>
    </div>
  )
}

export default Layout
