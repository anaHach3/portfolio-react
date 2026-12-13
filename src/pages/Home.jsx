import Button from '../components/Button'
import capaIncolor from '../assets/tela-de-titulo-incolor.jpeg'

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col items-center gap-10">
      <section className="text-center">
        <h1 className="font-script text-8xl">Portfólio</h1>
        <p className="text-gray-700 text-sm mt-2 max-w-sm mx-auto">
          Esse é um ambiente para me conhecer e conhecer os projetos que já trabalhei
        </p>
      </section>

      <section className="w-full flex flex-col md:flex-row items-center justify-center gap-8">
        <div className="flex flex-col items-center gap-4 text-center max-w-sm">
          <p className="text-sm">
            Projeto da I G.U.I.L.D.A. Jam, com o tema “Impressão”, desenvolvido em grupo,
            sendo um dos 3 grupos representando a LAG
          </p>
          <Button href="https://hache-blanc.itch.io/incolor">JOGAR</Button>
        </div>

        <div className="bg-amarelo rounded-xl p-5">
          <h2 className="font-titulo text-3xl mb-2">Premiações</h2>
          <ul className="list-disc list-inside">
            <li>Melhor adequação ao tema</li>
            <li>Melhor visual</li>
          </ul>
        </div>
      </section>

      <section className="w-full">
        <p className="text-vermelho font-titulo uppercase text-sm tracking-wide">
          Projeto em destaque
        </p>
        <h2 className="font-titulo text-4xl mb-3">Incolor</h2>
        <img
          src={capaIncolor}
          alt="Tela de título do jogo Incolor"
          className="w-full rounded-lg"
        />
      </section>
    </div>
  )
}