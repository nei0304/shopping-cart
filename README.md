# Shopping Cart App

Exemplo de aplicacao de carrinho de compras com frontend em React + Vite e backend mockado com JSON Server + JSON Server Auth.

O projeto esta separado em duas partes:

- `frontend`: interface da aplicacao (React, TypeScript, Vite)
- `backend`: API local para produtos e autenticacao

## Visao Geral

Esta aplicacao simula um fluxo comum de e-commerce:

- cadastro e login de usuario
- listagem de produtos
- busca e ordenacao de produtos por preco
- adicao e remocao de itens no carrinho

## Tecnologias

### Frontend

- React
- TypeScript
- Vite
- Axios
- React Router
- Tailwind CSS

### Backend

- JSON Server
- JSON Server Auth
- CORS

## Pre-requisitos

- Node.js 18+ (recomendado)
- npm 9+ (recomendado)

## Estrutura

```text
shopping-cart/
  package.json
  backend/
  frontend/
```

## Como rodar o projeto (backend + frontend)

### Opcao recomendada (um unico comando na raiz)

Na raiz do projeto:

```bash
npm install
npm run install:all
npm run dev
```

Esse fluxo inicia backend e frontend ao mesmo tempo no mesmo terminal.

Para encerrar ambos rapidamente:

```bash
npm run stop
```

### Opcao producao local (build + preview + backend)

Na raiz do projeto:

```bash
npm install
npm run install:all
npm run start:prod
```

Esse fluxo:

- gera o build do frontend
- sobe o backend em modo `start`
- sobe o frontend em `preview` na porta `4173`

Acesse:

- frontend: `http://localhost:4173`
- backend: `http://localhost:3001`

### Opcao manual (dois terminais)

Use dois terminais, um para cada parte.

### 1. Rodar o backend

```bash
cd backend
npm install
npm run dev
```

Backend ativo em:

- `http://localhost:3001`

Observacoes:

- O backend usa o arquivo `backend/db.json` como base de dados.
- A porta padrao e `3001` (configurada em `backend/server.js`).

### 2. Rodar o frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend ativo em:

- `http://localhost:5173` (porta padrao do Vite)

A URL da API esta configurada em `frontend/.env`:

```env
VITE_API=http://localhost:3001/
```

## Endpoints principais usados no frontend

- `POST /users` para cadastro
- `POST /login` para autenticacao
- `GET /products` para listar produtos
- `GET /products?name_like=...` para busca por nome
- `GET /products?_sort=price&_order=asc|desc` para ordenacao por preco

## Scripts uteis

### Raiz (`package.json`)

- `npm run dev`: sobe backend + frontend juntos com `concurrently`
- `npm run install:all`: instala dependencias de `backend` e `frontend`
- `npm run build`: executa build do frontend
- `npm run preview`: sobe o frontend em preview (`http://localhost:4173`)
- `npm run start`: sobe backend (`start`) + frontend (`preview`) juntos
- `npm run start:prod`: executa build e depois sobe backend + frontend em modo local de producao
- `npm run stop`: encerra os servicos pelas portas `3001`, `4173` e `5173`
- `npm run lint`: executa lint do frontend

### Backend (`backend/package.json`)

- `npm run dev`: sobe servidor com nodemon
- `npm start`: sobe servidor com node

### Frontend (`frontend/package.json`)

- `npm run dev`: inicia ambiente de desenvolvimento
- `npm run build`: gera build de producao
- `npm run preview`: testa build localmente
- `npm run lint`: roda lint

## Solucao de problemas

### Erro de CORS ou falha de requisicao

- Verifique se o backend esta rodando em `http://localhost:3001`.
- Confirme se `VITE_API` em `frontend/.env` aponta para a mesma URL do backend.

### Porta em uso

- Altere a porta do backend via variavel de ambiente `PORT`.
- Exemplo (Windows PowerShell):

```powershell
$env:PORT=3002
npm run dev
```

Depois, ajuste tambem `VITE_API` no frontend para a nova porta.

## Observacao

Este repositorio e um exemplo educacional de arquitetura frontend + backend para estudo de autenticacao, consumo de API e gerenciamento de carrinho de compras.
