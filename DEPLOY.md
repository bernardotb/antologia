# Como publicar o Antologia (guia passo a passo)

Este app é **Next.js + Prisma**, então a publicação "de verdade" tem 3 peças:

| Peça | O que é | Custo |
|---|---|---|
| **GitHub** | guarda o código-fonte (versionamento) | grátis |
| **Vercel** | hospeda e roda o app (criada pelos mesmos devs do Next.js) | grátis (plano Hobby) |
| **Neon** ou **Supabase** | banco PostgreSQL na nuvem | grátis |

> ⚠️ **Por que não dá para ir direto com o banco atual?** Em desenvolvimento usamos SQLite (um arquivo). Na Vercel, o sistema de arquivos é efêmero — todo deploy apagaria os dados dos usuários. A solução é um Postgres gratuito na nuvem, e **a troca é automática**: o script `scripts/build.js` detecta o ambiente da Vercel e alterna o Prisma para PostgreSQL sozinho. Você não edita nada no código.

## Passo 0 — Baixar o projeto

Baixe o **`antologia-filosofia.zip`** disponível no workspace (botão de download), extraia no seu computador e abra a pasta no terminal. Todos os comandos abaixo partem dela (`cd antologia-filosofia` ou o nome que você deu à pasta).

## Passo 1 — Subir o código para o GitHub

```bash
cd antologia-filosofia   # a pasta do projeto no seu computador
git init
git add .
git commit -m "Antologia: app de estudo de filosofia"
```

1. Crie um repositório vazio em [github.com/new](https://github.com/new) (pode ser **Private**).
2. Siga as instruções que o GitHub mostra ("push an existing repository"):

```bash
git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git
git branch -M main
git push -u origin main
```

✅ O `.gitignore` já protege `.env`, `node_modules` e o banco local — nenhum segredo sobe.

## Passo 2 — Criar o banco PostgreSQL grátis (Neon)

1. Acesse [neon.com](https://neon.com) → crie conta → **New project** (escolha a região mais próxima, ex.: `aws-sa-east-1`).
2. No dashboard, copie a **connection string** (botão "Connect"). Ela parece com:
   ```
   postgresql://usuario:senha@ep-xxx-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require
   ```
3. Guarde as duas variantes (o Neon mostra ambas):
   - **Pooler** (porta `6543`) → para a Vercel (produção)
   - **Direct** (porta `5432`) → para rodar o setup do seu computador

*(Alternativa: Supabase — Project Settings → Database → Connection string. O resto é igual.)*

## Passo 3 — Criar as tabelas e semear o banco (uma única vez)

O deploy na Vercel troca o Prisma para PostgreSQL **sozinho** — mas as tabelas e o conteúdo (63 itens, conta demo…) precisam ser criados uma vez, a partir do seu computador:

```bash
npm install
npm run db:use-postgres        # alterna o Prisma para PostgreSQL
```

No arquivo `.env` (crie copiando o `.env.example`), coloque a connection string **direct** (porta 5432) do Neon como `DATABASE_URL`. Depois:

```bash
npm run setup                  # cria as tabelas e semeia tudo (idempotente)
npm run db:use-sqlite          # opcional: voltar ao modo local com SQLite
```

> 💡 Se preferir não voltar ao SQLite, mantenha o `.env` com a URL do Neon e o provider em postgres — o app funciona normalmente apontando para o banco na nuvem.

## Passo 4 — Publicar na Vercel

1. Acesse [vercel.com](https://vercel.com) → entre **com o GitHub**.
2. **Add New → Project** → selecione o repositório → a Vercel detecta Next.js sozinha (não mexa em nada).
3. Antes do primeiro deploy, abra **Environment Variables** e adicione:

   | Nome | Valor |
   |---|---|
   | `DATABASE_URL` | connection string **pooler** (porta 6543) do Neon |
   | `NEXTAUTH_SECRET` | gere com `openssl rand -base64 32` |
   | `NEXTAUTH_URL` | `https://SEU-PROJETO.vercel.app` (o domínio que a Vercel der) |

4. **Deploy** 🚀 — em ~1 minuto você terá um link permanente tipo `https://antologia.vercel.app`.

**Teste:** abra o link, entre com `leitor@demo.com` / `demo1234` (a conta demo foi semeada no Passo 3) e crie uma nota. Se ela continuar lá depois de recarregar, o banco está funcionando.

## Passo 5 (opcional) — Login com GitHub/Google

1. GitHub: [github.com/settings/developers](https://github.com/settings/developers) → **OAuth Apps → New** → callback: `https://SEU-PROJETO.vercel.app/api/auth/callback/github`
2. Google: [console.cloud.google.com](https://console.cloud.google.com/apis/credentials) → criar OAuth Client → callback: `https://SEU-PROJETO.vercel.app/api/auth/callback/google`
3. Cole as chaves como `GITHUB_CLIENT_ID/SECRET` e/ou `GOOGLE_CLIENT_ID/SECRET` nas env vars da Vercel e faça **redeploy**. Os botões aparecem sozinhos na tela de login.

## Passo 6 (opcional) — Domínio próprio

Na Vercel: **Settings → Domains** → adicione `meudominio.com.br` e aponte o DNS conforme as instruções. Depois atualize `NEXTAUTH_URL` e os callbacks do OAuth para o novo domínio.

---

## Alternativas

- **Railway / Render** (com disco persistente): permitem manter SQLite, mas o plano grátis é mais limitado e a configuração mais chata. Só vale a pena se você quiser evitar o Neon.
- **VPS (Hetzner/Contabo + Dokploy):** controle total, ~US$ 5/mês, exige mais manutenção. Para projetos maiores.
- **Deixar só no preview daqui (Arena):** o link funciona para mostrar a alguém *agora*, mas o sandbox **hiberna** e pode ser desligado — não é um endereço permanente nem confiável para usuários reais. Use apenas para testes.

## Manutenção rotineira

- Mudou algo no código? `git push` → a Vercel faz o deploy sozinha.
- Mudou o `schema.prisma`? rode `npm run db:use-postgres`, coloque a URL de produção no `.env` local e rode `npx prisma db push`.
- Quer rodar o seed de novo (é seguro, é idempotente)? `npm run db:seed`.
