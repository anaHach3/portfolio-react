import { NavLink } from 'react-router-dom'
/* Navlink- link do react router que sabe qual página está ativa
troca de páginas sem recarregar e destaca em que página está */

const links = [
  { to: '/', label: 'Home' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/projetos', label: 'Projetos' },
]

export default function Header() {
  return (
    <header className="font-titulo bg-vermelho text-white flex items-center justify-between px-8 py-5">
      <span className="font-bold text-xl">Portfólio da Ana</span>
      <nav className="flex gap-8">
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
      </nav>
    </header>
  )
}