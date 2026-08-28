/**
 * Build usado pela Vercel e localmente.
 *
 * Na Vercel (VERCEL=1), o Prisma precisa usar PostgreSQL (banco em nuvem) —
 * este script troca o provider do schema de "sqlite" para "postgresql" e
 * regenera o cliente antes do next build. Localmente, nada é alterado.
 */
const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const schemaPath = path.join(__dirname, "..", "prisma", "schema.prisma");
const onVercel = process.env.VERCEL === "1" || !!process.env.VERCEL_ENV;

function run(cmd) {
  execSync(cmd, { stdio: "inherit", cwd: path.join(__dirname, "..") });
}

if (onVercel) {
  const schema = fs.readFileSync(schemaPath, "utf8");
  const re = /(datasource db\s*\{[\s\S]*?provider\s*=\s*)"(sqlite|postgresql)"/;
  if (re.test(schema)) {
    fs.writeFileSync(schemaPath, schema.replace(re, '$1"postgresql"'));
    console.log("> Ambiente Vercel detectado: alternando Prisma para PostgreSQL…");
    run("npx prisma generate");
  }
}

run("npx next build");
