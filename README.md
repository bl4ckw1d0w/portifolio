# Portifolio

Portfolio profissional de Luana Cordeiro, desenvolvido com Next.js, React, TypeScript e Tailwind CSS.

O site apresenta experiencia em NOC, ciberseguranca, desenvolvimento em Golang, AWS, projetos, certificacoes, idiomas e canais de contato.

## Tecnologias

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Como executar

Instale as dependencias:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse em:

```text
http://localhost:3000
```

## Scripts

- `npm run dev`: inicia o ambiente de desenvolvimento
- `npm run build`: gera a build de producao
- `npm run start`: executa a aplicacao em modo producao
- `npm run lint`: executa o ESLint

## Estrutura

```text
app/                  Rotas, layout e estilos globais
components/           Componentes da interface
lib/                  Dados do portfolio
public/               Imagens e arquivos publicos
```

## Personalizacao

Os dados principais do portfolio ficam em `lib/portfolio-data.ts`, incluindo perfil, experiencias, habilidades, projetos, idiomas e contatos.
