# Entregável 2 – Design System com Tailwind

Biblioteca de componentes reutilizáveis (**Button, Badge, Input, Card e Alert**) estilizados com **Tailwind CSS** e controlados por props.

## Estrutura

```
src/
├── App.jsx            # Vitrine com todos os componentes e suas variações
├── main.jsx           # importa o index.css com as diretivas do Tailwind
├── index.css          # @tailwind base / components / utilities
└── components/
    ├── Button.jsx     # props: variant (primary, secondary, success, danger, outline) e size (sm, md, lg)
    ├── Badge.jsx      # prop: color (blue, green, red, yellow, gray)
    ├── Input.jsx      # props: label, helper, error (borda vermelha + mensagem)
    ├── Card.jsx       # Card da semana 1 refatorado com Tailwind
    └── Alert.jsx      # desafio: variant success | error | warning
```

## O que foi feito

- **Parte 1 – Exercício guiado:** Tailwind CSS instalado e configurado no projeto Vite (`tailwind.config.js` + `postcss.config.js`). A diretiva `content` aponta para `./index.html` e `./src/**/*.{js,jsx,ts,tsx}`, e o `index.css` com as diretivas é importado no `main.jsx`.
- **Parte 2 – Mini projeto:** componentes `Button`, `Badge` e `Input` com variações via props (ex.: `<Button variant="danger">`). O `Card` da semana anterior foi refatorado para Tailwind.
- **Parte 3 – Desafio:** componente `Alert` com as variantes `success`, `error` e `warning`, mudando cor de fundo, borda e texto dinamicamente.

> As classes de cada variante ficam escritas por completo em um objeto (`{ primary: 'bg-blue-600 ...' }`). Montar classes com template literal como `` `bg-${cor}-500` `` não funciona de forma confiável, porque o Tailwind só gera o CSS das classes que ele encontra escritas literalmente no código.

## Como rodar

```bash
npm install
npm run dev
```

## Parte 4 – Reflexão

**Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?**

**Vantagens**

- **Estilo junto do componente:** o visual fica no próprio JSX, então o componente é autocontido; não é preciso alternar entre arquivos `.jsx` e `.css` nem inventar nomes de classe.
- **Sem conflitos de nomes/cascata:** classes utilitárias não "vazam" para outros componentes, diferente de um `.card` global que pode ser sobrescrito sem querer.
- **Consistência (design tokens):** espaçamentos, cores e tamanhos seguem a escala do tema, o que naturalmente forma um design system.
- **Variações por props ficam simples:** basta mapear a prop para um conjunto de classes (`variantes[variant]`).
- **CSS final pequeno:** o Tailwind gera apenas as classes usadas; o arquivo não cresce conforme o projeto cresce.
- **Responsividade e estados prontos:** `md:`, `hover:`, `focus:`, `disabled:` direto na classe.

**Desvantagens**

- **JSX mais poluído:** listas longas de classes deixam o markup difícil de ler.
- **Curva de aprendizado:** é preciso memorizar a nomenclatura das utilidades.
- **Classes dinâmicas exigem cuidado:** nomes montados em tempo de execução não são detectados pelo Tailwind.
- **Repetição:** se o mesmo conjunto de classes aparece em vários lugares, é preciso extrair um componente (ou usar `@apply`), senão a manutenção piora.
- **Dependência de ferramenta de build:** precisa de PostCSS/configuração, diferente de um CSS puro.

Na componentização com React, as vantagens costumam pesar mais, porque a própria criação de componentes resolve o problema da repetição: o "estilo" passa a ser reutilizado através do componente (`<Button variant="primary" />`), e não da classe CSS.
