import { NavLink } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'

const links = [
  { to: '/', label: 'Home' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/projetos', label: 'Projetos' },
]

export default function Header() {
  const { tema, alternarTema } = useTheme()

  return (
    <header className="font-titulo bg-vermelho text-white flex items-center justify-between px-8 py-5">
      <span className="font-bold text-xl">Portfólio da Ana</span>
      <nav className="flex items-center gap-8">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end
            className={({ isActive }) =>
              isActive ? 'font-bold underline' : 'hover:underline'
            }
          >
            {l.label}
          </NavLink>
        ))}

        <button
          onClick={alternarTema}
          aria-label="Alternar tema"
          className="text-xl cursor-pointer"
        >
          {tema === 'claro' ? '🌙' : '☀️'}
        </button>
      </nav>
    </header>
  )
}