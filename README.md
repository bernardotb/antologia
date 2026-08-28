# Antologia — app de estudo de filosofia

Aplicação full-stack para estudar a **Antologia Ilustrada de Filosofia** (Ubaldo Nicola), em português, com **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Prisma**, autenticação, dois modos de leitura, ferramenta de confronto dialético e caderno pessoal de notas (CRUD) com dados persistentes.

> Conta de demonstração: **leitor@demo.com** / **demo1234** — já vem com progresso, favoritos e notas semeadas.

---

## Funcionalidades

### 1. Dois modos de navegação na leitura
- **Modo Linear — `/linha-do-tempo`**: os 200 itens canônicos (1–200) em ordem numérica; a classificação editorial legada não define o corpus do livro.
- **Modo Exploratório — `/questoes`**: matriz interativa com as **30 questões fundamentais** ("Qual é a origem de tudo?", "Existe a verdade?", "O que é a linguagem?", "O que é o amor?", "O que é o corpo humano?"…). Cada questão (`/questoes/[id]`) lista **apenas** os itens que a abordam, prontos para comparação cruzada.

### 2. Página estruturada do item — `/itens/[numero]`
Todo item segue rigorosamente o esquema de dados:
- **Cabeçalho**: número, autor, datas e título (ex.: *Item 14 — Parmênides: O ser é uma esfera bem redonda*);
- **O Problema**: enunciado da questão filosófica subjacente;
- **A Tese**: síntese concisa da posição do pensador;
- **Trecho Selecionado**: fragmento da fonte histórica com citação da obra;
- **Barra lateral de conceitos e glossário**: cartões + *tooltips* inline sobre termos técnicos (*Arché, Lógos, Pánta Rhei, Ápeiron, Ataraxia, Metempsicose, Epoché, Maiêutica…* — 45 conceitos);
- **Referências cruzadas**: links internos com contrapontos, pré-requisitos, itens relacionados e "apontam para cá".

### 3. Modo Confronto — `/confronto`
Selecione uma questão e dois itens/pensadores para comparar **problema e tese lado a lado** (ex.: Heráclito [Item 5] × Parmênides [Item 11]; Epicuro [Item 45] × Sêneca [Item 47]). Há atalhos para duelos clássicos e o estado fica na URL (`?q=&a=&b=`), compartilhável.

### 4. Espaço pessoal do leitor
- **Autenticação**: e-mail/senha (bcrypt + JWT via NextAuth) **e** OAuth (GitHub/Google — basta configurar as variáveis de ambiente; os botões aparecem automaticamente).
- **Painel — `/painel`**: progresso sobre os 200 itens canônicos, notas e marcadores.
- **Notas — `/painel/notas`**: CRUD completo (criar, editar, excluir), etiquetas (#tags), busca, filtros (vinculadas/gerais), vínculo opcional a itens (estilo Zettelkasten) — com **atualizações otimistas** e rollback em erro.
- **Marcadores**: "Favoritos" e "Para refletir" com toggle otimista na página do item.

### 5. Dados de demonstração
Seed completo com: 200 itens canônicos (Tales → Husserl), 25 pensadores editoriais legados, 30 questões, 45 conceitos e 63 referências cruzadas. Problemas, teses e excertos só existem onde já havia conteúdo editorial e seguem `legacy-unverified`.

### 6. UI/UX
Estética editorial/acadêmica (serifa nos títulos, paleta "papel & bordeaux"), **tema claro/escuro**, drawer de navegação responsivo no mobile, **skeletons de carregamento**, estados vazios ilustrados, transições suaves e foco acessível.

---

## Como rodar

```bash
npm install        # instala dependências (roda prisma generate)
npm run setup      # cria o banco (SQLite) e semeia os dados
npm run dev        # http://localhost:3000
```

Login demo: `leitor@demo.com` / `demo1234` — ou crie sua conta em `/cadastrar`.

## Scripts

| Comando | Ação |
|---|---|
| `npm run dev` | servidor de desenvolvimento (porta 3000) |
| `npm run build && npm start` | build de produção |
| `npm run setup` | `prisma db push` + seed |
| `npm run db:seed` | apenas o seed (idempotente) |
| `npm run typecheck` | verificação de tipos |

## Estrutura

```
prisma/
  schema.prisma          # modelos (NextAuth + conteúdo + dados do leitor)
  seed.ts                # semeadura idempotente
  content/               # conteúdo da antologia em TypeScript
    questions.ts         # 30 questões fundamentais
    concepts.ts          # glossário (45 conceitos)
    thinkers.ts          # 25 pensadores
    items-*.ts           # camada editorial legada dos itens 1–63
    crossrefs.ts         # referências cruzadas (contrapontos etc.)
src/
  app/                   # páginas (App Router) + rotas de API
  components/            # AppShell, CompareBoard, NotesManager, skeletons…
  lib/                   # prisma, auth (NextAuth), data, períodos, utils
```

## Trocando para PostgreSQL / Supabase

O projeto roda com SQLite por padrão (zero configuração). Para usar **PostgreSQL ou Supabase**:

1. Em `prisma/schema.prisma`, troque o datasource:
   ```prisma
   datasource db {
     provider = "postgresql"   // era "sqlite"
     url      = env("DATABASE_URL")
   }
   ```
2. Defina no `.env` a `DATABASE_URL` do seu banco (Supabase: *Project Settings → Database → Connection string*, use o pooler da porta 6543 para apps serverless);
3. `npm run setup`.

Nenhuma outra mudança é necessária: todas as consultas usam Prisma.

## OAuth (opcional)

Defina no `.env` e os botões aparecem automaticamente na tela de login:

```
GITHUB_CLIENT_ID=...      GITHUB_CLIENT_SECRET=...
GOOGLE_CLIENT_ID=...      GOOGLE_CLIENT_SECRET=...
```

Em produção, configure também `NEXTAUTH_URL` e um `NEXTAUTH_SECRET` forte (`openssl rand -base64 32`).

---

## Fonte e limite de auditoria

`canonical-items-1-200.ts` é a única fonte programática dos metadados canônicos: número, autor/seção, título e páginas. Ela provém da *Antologia Ilustrada de Filosofia*, de Ubaldo Nicola (Google Drive ID `17u557WvrbUiZkACT5dNm2HcfVeRzBzsT`); o PDF não integra este repositório.

O aplicativo separa esses metadados da camada editorial. Os 63 registros antigos foram preservados como conteúdo editorial legado e não comprovam correspondência semântica com a obra; os itens 64–200 não recebem conteúdo analítico até auditoria própria.
