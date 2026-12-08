import { useId } from 'react'

function Input({ label, error, helper, className = '', ...props }) {
  const id = useId()

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs text-zinc-400">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`h-9 rounded-md border bg-zinc-900 px-3 text-sm text-zinc-100 outline-none transition
          placeholder:text-zinc-600
          ${error ? 'border-red-500 focus:border-red-400' : 'border-zinc-800 focus:border-zinc-500'}`}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error
        ? <span className="text-xs text-red-400">{error}</span>
        : helper && <span className="text-xs text-zinc-500">{helper}</span>}
    </div>
  )
}

export default Input
