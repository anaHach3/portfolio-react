# Portfólio - Ana Clara Machado Guimarães

Portfólio feito em React para apresentar meus projetos.

## Tecnologias
- React (Vite)
- Tailwind CSS
- React Router

## Como rodar
npm install
npm run dev

## Estrutura de pastas
- `components/`: peças reutilizáveis (Header, Footer, Card, Button)
- `pages/`: as páginas (Home, Sobre, Projetos)
- `services/`: busca de dados (api.js)
- `contexts/`: tema claro/escuro
- `hooks/`: hook useTheme

## Reflexão
**Qual a importância de separar as páginas (pages) dos componentes reutilizáveis (components) e da lógica de API (services) em um projeto React que está crescendo?**

Separar o projeto em pastas deixa cada coisa no seu lugar. Os componentes (components) são as peças reutilizáveis, como o Header, o Footer e o Card. Escreve eles uma vez e pode ser usado em vários lugares, e se eu mudar o Card, todos os projetos mudam juntos. As páginas (pages) só montam a tela juntando essas peças. A lógica de API (services) fica separada, então a página não precisa saber de onde vêm os dados: se um dia o projetos.json virar uma API de verdade, só preciso mudar o api.js. Se estivesse tudo misturado, o código ficaria repetido e difícil de achar, e qualquer conserto poderia quebrar outra parte. Conforme o projeto cresce, essa organização facilita encontrar, corrigir e reaproveitar o código.
