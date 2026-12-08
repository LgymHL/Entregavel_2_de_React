const cores = {
  blue: 'bg-sky-500/10 text-sky-300 ring-sky-500/20',
  green: 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/20',
  red: 'bg-red-500/10 text-red-300 ring-red-500/20',
  yellow: 'bg-amber-500/10 text-amber-300 ring-amber-500/20',
  gray: 'bg-zinc-500/10 text-zinc-300 ring-zinc-500/20',
}

function Badge({ color = 'gray', children }) {
  return (
    <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${cores[color]}`}>
      {children}
    </span>
  )
}

export default Badge
