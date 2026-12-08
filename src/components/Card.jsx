// Card da semana anterior, refatorado para usar classes do Tailwind
function Card({ titulo, descricao, Icone, rodape, children }) {
  return (
    <article className="flex flex-col rounded-lg border border-zinc-800 bg-zinc-900/50 p-5 transition-colors hover:border-zinc-700">
      {Icone && <Icone className="h-5 w-5 text-zinc-400" />}
      <h3 className="mt-4 font-medium">{titulo}</h3>
      {descricao && <p className="mt-1 text-sm text-zinc-400">{descricao}</p>}
      {children && <div className="mt-4">{children}</div>}
      {rodape && <div className="mt-auto pt-5">{rodape}</div>}
    </article>
  )
}

export default Card
