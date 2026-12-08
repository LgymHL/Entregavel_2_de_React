import { IconeAlerta, IconeCirculoCheck, IconeCirculoX, IconeFechar } from './Icones.jsx'

// Desafio: as cores de fundo, borda e texto mudam de acordo com a prop "variant"
const estilos = {
  success: { caixa: 'border-emerald-900 bg-emerald-950/40 text-emerald-300', Icone: IconeCirculoCheck, titulo: 'Sucesso' },
  error: { caixa: 'border-red-900 bg-red-950/40 text-red-300', Icone: IconeCirculoX, titulo: 'Erro' },
  warning: { caixa: 'border-amber-900 bg-amber-950/40 text-amber-300', Icone: IconeAlerta, titulo: 'Atenção' },
}

function Alert({ variant = 'success', title, children, onClose }) {
  const { caixa, Icone, titulo } = estilos[variant]

  return (
    <div role="alert" className={`flex items-start gap-3 rounded-lg border px-4 py-3 ${caixa}`}>
      <Icone className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="flex-1 text-sm">
        <p className="font-medium">{title ?? titulo}</p>
        {children && <p className="mt-0.5 opacity-80">{children}</p>}
      </div>
      {onClose && (
        <button onClick={onClose} className="opacity-60 hover:opacity-100" aria-label="Fechar alerta">
          <IconeFechar />
        </button>
      )}
    </div>
  )
}

export default Alert
