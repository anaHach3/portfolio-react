import foto from '../assets/fotinha-nana.jpg'
import godot from '../assets/godot.png'
import aseprite from '../assets/aseprite.png'
import krita from '../assets/krita.png'
import clipstudio from '../assets/clipstudio.png'
import libresprite from '../assets/libresprite.png'
import figma from '../assets/figma.png'

const habilidades = [
  { nome: 'Godot', img: godot },
  { nome: 'Aseprite', img: aseprite, pixel: true },
  { nome: 'Krita', img: krita },
  { nome: 'Clip Studio Paint', img: clipstudio },
  { nome: 'LibreSprite', img: libresprite, pixel: true },
  { nome: 'Figma', img: figma },
]

export default function Sobre() {
  return (
    <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-start">
      <div className="flex-1 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row gap-8 items-start">
          <div className="relative shrink-0">
            <img
              src={foto}
              alt="Foto de Ana Clara"
              className="w-48 aspect-[3/4] object-cover"
            />
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="absolute -bottom-4 -right-4 w-12 text-amarelo"
            >
              <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" />
            </svg>
          </div>

          <div>
            <h1 className="font-script text-8xl">Sobre mim</h1>
            <p className="text-gray-700 mt-3">
              Sou estudante do primeiro período de análise e desenvolvimento de
              sistemas. Atualmente sou diretora de arte e design e vice diretora
              científica da LAG (Liga Acadêmica de Games). Sou ilustradora a 6
              anos, e trabalho com ilustração digital a 3 anos. O foco dos meus
              trabalhos têm sido especialmente para o mercado de jogos.
            </p>
          </div>
        </div>

        <div>
          <h2 className="font-titulo text-2xl mb-2">Contato:</h2>
          <ul className="flex flex-col gap-1 text-sm">
            <li>
              <a href="mailto:ana.clara.machado.g27@gmail.com" className="underline hover:text-vermelho">
                ana.clara.machado.g27@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/ana-clara-machado-guimar%C3%A3es-a556963a9"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-vermelho"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://github.com/anaHach3"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-vermelho"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <section className="bg-amarelo rounded-xl p-6 w-full md:w-72">
        <h2 className="font-titulo text-3xl text-center mb-4">Habilidades</h2>
        <ul className="grid grid-cols-3 gap-4">
          {habilidades.map((h) => (
            <li key={h.nome} className="flex justify-center">
              <img
                src={h.img}
                alt={h.nome}
                title={h.nome}
                className={`w-14 h-14 object-contain ${h.pixel ? '[image-rendering:pixelated]' : ''}`}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}