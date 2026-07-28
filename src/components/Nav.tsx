import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Sobre' },
  { to: '/objetivo', label: 'Objetivo' },
  { to: '/metas', label: 'Metas' },
  { to: '/roadmap', label: 'Roadmap' },
  { to: '/soft-skills', label: 'Soft Skills' },
]

export default function Nav() {
  return (
    <nav>
      <div className="wrap">
        <NavLink to="/" className="logo">
          Arlindo Orsini <span>· PDI</span>
        </NavLink>
        <div className="navlinks">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
        <a className="navcta" href="https://aarleyzin.dev" target="_blank" rel="noopener noreferrer">
          Portfólio ↗
        </a>
      </div>
    </nav>
  )
}
