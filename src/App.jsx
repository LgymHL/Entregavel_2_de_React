import { useState } from 'react'
import Button from './components/Button.jsx'
import Badge from './components/Badge.jsx'
import Input from './components/Input.jsx'
import Card from './components/Card.jsx'
import Alert from './components/Alert.jsx'
import { IconeCodigo, IconeMais, IconePaleta, IconeBlocos } from './components/Icones.jsx'

function Secao({ titulo, children }) {
  return (
    <section className="grid gap-4 border-t border-zinc-800 pt-8 md:grid-cols-[160px_1fr] md:gap-8">
      <h2 className="text-sm text-zinc-500">{titulo}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

function App() {
  const [alertaVisivel, setAlertaVisivel] = useState(true)

  return (
    <div className="min-h-screen">
      <header className="mx-auto max-w-5xl px-5 pb-10 pt-16">
        <h1 className="text-2xl font-semibold tracking-tight">Design System</h1>
        <p className="mt-1 text-sm text-zinc-400">Componentes reutilizáveis com Tailwind CSS, controlados por props.</p>
      </header>

      <main className="mx-auto max-w-5xl space-y-10 px-5 pb-16">
        <Secao titulo="Button">
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="success">Success</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="outline">Outline</Button>
            <Button disabled>Desabilitado</Button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant="secondary">Pequeno</Button>
            <Button size="md" variant="secondary">Médio</Button>
            <Button size="lg" variant="secondary"><IconeMais /> Grande</Button>
          </div>
        </Secao>

        <Secao titulo="Badge">
          <div className="flex flex-wrap gap-2">
            <Badge color="blue">Novo</Badge>
            <Badge color="green">Ativo</Badge>
            <Badge color="red">Esgotado</Badge>
            <Badge color="yellow">Pendente</Badge>
            <Badge color="gray">Rascunho</Badge>
          </div>
        </Secao>

        <Secao titulo="Input">
          <div className="grid gap-4 md:grid-cols-3">
            <Input label="Nome" placeholder="Digite seu nome" helper="Como aparece no certificado" />
            <Input label="E-mail" type="email" placeholder="voce@exemplo.com" />
            <Input label="Senha" type="password" placeholder="••••••" error="Mínimo de 6 caracteres" />
          </div>
        </Secao>

        <Secao titulo="Card">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card Icone={IconeCodigo} titulo="JSX" descricao="Sintaxe que mistura HTML e JavaScript." rodape={<Badge color="green">Concluído</Badge>} />
            <Card Icone={IconePaleta} titulo="Tailwind CSS" descricao="Estilização utilitária direto no className." rodape={<Badge color="yellow">Em andamento</Badge>} />
            <Card Icone={IconeBlocos} titulo="Hooks" descricao="useState, useEffect e muito mais." rodape={<Button variant="outline" size="sm">Começar</Button>} />
          </div>
        </Secao>

        <Secao titulo="Alert">
          <div className="space-y-2">
            <Alert variant="success">Seu cadastro foi realizado.</Alert>
            <Alert variant="error">Não foi possível salvar. Tente novamente.</Alert>
            {alertaVisivel && (
              <Alert variant="warning" title="Sessão expirando" onClose={() => setAlertaVisivel(false)}>
                Sua sessão expira em 5 minutos.
              </Alert>
            )}
          </div>
        </Secao>
      </main>

      <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-500">
        Entregável 2 · Desenvolvimento de Interfaces Dinâmicas e Reativas
      </footer>
    </div>
  )
}

export default App
