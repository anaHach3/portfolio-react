import { useEffect, useState } from 'react'
import Card from '../components/Card'
import { buscarProjetos } from '../services/api'

export default function Projetos() {
  const [projetos, setProjetos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    buscarProjetos()
      .then((dados) => setProjetos(dados))
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false))
  }, [])

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end gap-2 sm:gap-6 mb-8">
        <h1 className="font-script text-8xl">Projetos</h1>
        <p className="text-gray-700 pb-4">
          Alguns dos projetos que trabalhei recentemente
        </p>
      </div>

      {carregando && <p>Carregando projetos...</p>}
      {erro && <p className="text-vermelho font-bold">{erro}</p>}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projetos.map((p) => (
          <Card
            key={p.id}
            titulo={p.titulo}
            imagem={p.imagem}
            descricao={p.descricao}
          />
        ))}
      </div>
    </div>
  )
}