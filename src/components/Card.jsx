export default function Card({ titulo, imagem, descricao }) {
  return (
    <article className="bg-amarelo rounded-xl p-4 flex flex-col gap-3">
      <img
        src={imagem}
        alt={titulo}
        className="w-full aspect-video object-cover rounded-md"
      />
      <h2 className="font-titulo text-2xl">{titulo}</h2>
      <p className="text-sm flex-1">{descricao}</p>
      <span className="self-end text-xs font-bold hover:underline">
        Ver mais...
      </span>
    </article>
  )
}