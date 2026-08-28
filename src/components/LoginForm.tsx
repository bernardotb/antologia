"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { IconQuote, IconAlert, IconSparkles } from "@/components/icons";

export function LoginForm({
  oauthEnabled,
}: {
  oauthEnabled: { github: boolean; google: boolean };
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSignIn(e: string, p: string) {
    setError(null);
    setLoading(true);
    const res = await signIn("credentials", {
      email: e,
      password: p,
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError("E-mail ou senha inválidos. Verifique e tente novamente.");
      return;
    }
    router.push("/painel");
    router.refresh();
  }

  return (
    <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2 lg:items-center">
      {/* Painel editorial */}
      <section className="hidden flex-col gap-5 rounded-2xl border border-stone-200/80 bg-gradient-to-br from-claret-50 to-paper p-8 dark:border-stone-800 dark:from-claret-950/40 dark:to-night lg:flex">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-claret-700 dark:text-claret-400">
          Antologia Ilustrada de Filosofia
        </p>
        <IconQuote className="h-8 w-8 text-claret-400" />
        <blockquote className="font-serif text-2xl italic leading-relaxed text-stone-800 dark:text-stone-200">
          “A vida sem exame não vale a pena ser vivida.”
        </blockquote>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-400">
          Sócrates · Item 24
        </p>
        <p className="mt-2 text-sm leading-relaxed text-stone-500 dark:text-stone-400">
          Entre para acompanhar seu progresso, guardar favoritos e anexar notas
          aos 200 itens da antologia.
        </p>
      </section>

      {/* Formulário */}
      <section className="card p-8">
        <h1 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-50">
          Entrar
        </h1>
        <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
          Acesse seu espaço de leitura e estudo.
        </p>

        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            handleSignIn(email, password);
          }}
        >
          <div>
            <label htmlFor="email" className="label-caps">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="input mt-1.5"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@exemplo.com"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="label-caps">
              Senha
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              className="input mt-1.5"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <p className="flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300">
              <IconAlert className="h-4 w-4 shrink-0" /> {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Entrando…" : "Entrar"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => handleSignIn("leitor@demo.com", "demo1234")}
          disabled={loading}
          className="btn-secondary mt-3 w-full !border-claret-300 !text-claret-700 dark:!border-claret-600 dark:!text-claret-300"
        >
          <IconSparkles className="h-4 w-4" /> Entrar com a conta demo
        </button>

        {(oauthEnabled.github || oauthEnabled.google) && (
          <>
            <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-widest text-stone-400">
              <span className="h-px flex-1 bg-stone-200 dark:bg-stone-700" />
              ou continue com
              <span className="h-px flex-1 bg-stone-200 dark:bg-stone-700" />
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {oauthEnabled.github && (
                <button
                  type="button"
                  onClick={() => signIn("github", { callbackUrl: "/painel" })}
                  className="btn-secondary"
                >
                  GitHub
                </button>
              )}
              {oauthEnabled.google && (
                <button
                  type="button"
                  onClick={() => signIn("google", { callbackUrl: "/painel" })}
                  className="btn-secondary"
                >
                  Google
                </button>
              )}
            </div>
          </>
        )}

        <p className="mt-6 text-center text-sm text-stone-500 dark:text-stone-400">
          Não tem conta?{" "}
          <Link href="/cadastrar" className="link-accent">
            Criar conta grátis
          </Link>
        </p>
      </section>
    </div>
  );
}
