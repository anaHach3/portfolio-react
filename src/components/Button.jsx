export default function Button({ href, children }) {
  const estilo =
    'bg-amarelo text-white font-titulo px-10 py-2 rounded-lg text-center hover:brightness-90 transition'

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={estilo}>
        {children}
      </a>
    )
  }
  return <button className={estilo}>{children}</button>
}