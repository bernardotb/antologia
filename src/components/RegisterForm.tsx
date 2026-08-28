"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { IconAlert, IconBookOpen } from "@/components/icons";

export function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Não foi possível criar a conta.");
        return;
      }
      const login = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      if (login?.error) {
        setError("Conta criada! Faça login para continuar.");
        router.push("/entrar");
        return;
      }
      router.push("/painel");
      router.refresh();
    } catch {
      setError("Erro de conexão. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <section className="card p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-claret-700 text-white dark:bg-claret-600">
          <IconBookOpen className="h-5 w-5" />
        </span>
        <h1 className="mt-4 font-serif text-2xl font-bold text-stone-900 dark:text-stone-50">
          Criar conta
        </h1>
        <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
          Leve menos de um minuto — e seu caderno de filosofia fica pronto.
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="label-caps">
              Nome
            </label>
            <input
              id="name"
              className="input mt-1.5"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Como devemos te chamar?"
              required
              minLength={2}
              autoComplete="name"
            />
          </div>
          <div>
            <label htmlFor="email" className="label-caps">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              className="input mt-1.5"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@exemplo.com"
              required
              autoComplete="email"
            />
          </div>
          <div>
            <label htmlFor="password" className="label-caps">
              Senha
            </label>
            <input
              id="password"
              type="password"
              className="input mt-1.5"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="mínimo de 8 caracteres"
              required
              minLength={8}
              autoComplete="new-password"
            />
          </div>

          {error && (
            <p className="flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300">
              <IconAlert className="h-4 w-4 shrink-0" /> {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Criando conta…" : "Criar conta"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-stone-500 dark:text-stone-400">
          Já tem conta?{" "}
          <Link href="/entrar" className="link-accent">
            Entrar
          </Link>
        </p>
      </section>
    </div>
  );
}
