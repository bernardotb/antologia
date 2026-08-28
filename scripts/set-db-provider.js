/**
 * Alterna o provider do banco no prisma/schema.prisma.
 *
 * Uso:
 *   npm run db:use-postgres   → PostgreSQL (Neon/Supabase/produção)
 *   npm run db:use-sqlite     → SQLite (desenvolvimento local, zero config)
 */
const fs = require("fs");
const path = require("path");

const target = process.argv[2];
if (target !== "sqlite" && target !== "postgresql") {
  console.error("Uso: node scripts/set-db-provider.js <sqlite|postgresql>");
  process.exit(1);
}

const schemaPath = path.join(__dirname, "..", "prisma", "schema.prisma");
const schema = fs.readFileSync(schemaPath, "utf8");

// âncora no bloco `datasource db` para não mexer em comentários
const re = /(datasource db\s*\{[\s\S]*?provider\s*=\s*)"(sqlite|postgresql)"/;
if (!re.test(schema)) {
  console.error("Não encontrei o bloco datasource no schema.prisma.");
  process.exit(1);
}

fs.writeFileSync(schemaPath, schema.replace(re, `$1"${target}"`));

// lê de volta o provider REAL (dentro do bloco datasource)
const after = fs
  .readFileSync(schemaPath, "utf8")
  .match(/datasource db\s*\{[\s\S]*?provider\s*=\s*"(\w+)"/)[1];
console.log(`✓ Prisma agora usa: ${after}`);
if (target === "postgresql") {
  console.log("  Lembre-se de definir DATABASE_URL com a connection string do banco.");
  console.log("  E rode: npx prisma generate && npx prisma db push");
} else {
  console.log("  Para desenvolvimento local com arquivo prisma/dev.db.");
}
