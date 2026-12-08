// As classes ficam escritas por completo em um objeto (e não montadas com `bg-${cor}-500`)
// para que o Tailwind consiga encontrá-las ao escanear o código e gerar o CSS.
const variantes = {
  primary: 'bg-zinc-100 text-zinc-900 hover:bg-white',
  secondary: 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700',
  success: 'bg-emerald-600 text-white hover:bg-emerald-500',
  danger: 'bg-red-600 text-white hover:bg-red-500',
  outline: 'border border-zinc-700 text-zinc-200 hover:border-zinc-500 hover:text-white',
}

const tamanhos = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-9 px-4 text-sm',
  lg: 'h-11 px-5 text-base',
}

function Button({ variant = 'primary', size = 'md', className = '', children, ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors
        focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950
        disabled:pointer-events-none disabled:opacity-40
        ${variantes[variant]} ${tamanhos[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
