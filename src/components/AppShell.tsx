"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useTheme } from "next-themes";
import {
  IconMenu,
  IconX,
  IconSun,
  IconMoon,
  IconTimeline,
  IconGrid,
  IconColumns,
  IconHome,
  IconPen,
  IconBookmark,
  IconLogout,
  IconBookOpen,
} from "@/components/icons";
import { cn, initials } from "@/lib/utils";

const NAV = [
  {
    section: "Leitura",
    items: [
      { href: "/linha-do-tempo", label: "Linha do tempo", icon: IconTimeline },
      { href: "/questoes", label: "30 questões", icon: IconGrid },
      { href: "/confronto", label: "Modo confronto", icon: IconColumns },
    ],
  },
  {
    section: "Meu espaço",
    items: [
      { href: "/painel", label: "Painel de leitura", icon: IconHome },
      { href: "/painel/notas", label: "Minhas notas", icon: IconPen },
      { href: "/painel/favoritos", label: "Favoritos", icon: IconBookmark },
    ],
  },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 px-2 py-1">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-claret-700 text-white shadow-card dark:bg-claret-600">
        <IconBookOpen className="h-5 w-5" />
      </span>
      <span className="leading-tight">
        <span className="block font-serif text-[17px] font-semibold text-stone-900 dark:text-stone-100">
          Antologia
        </span>
        <span className="block text-[11px] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
          Filosofia
        </span>
      </span>
    </Link>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <button
      type="button"
      aria-label="Alternar tema claro/escuro"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 text-stone-600 transition hover:border-claret-300 hover:text-claret-700 dark:border-stone-700 dark:text-stone-300 dark:hover:border-claret-500 dark:hover:text-claret-300"
    >
      {mounted ? (
        resolvedTheme === "dark" ? (
          <IconSun className="h-[18px] w-[18px]" />
        ) : (
          <IconMoon className="h-[18px] w-[18px]" />
        )
      ) : (
        <span className="h-[18px] w-[18px]" />
      )}
    </button>
  );
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-4">
      {NAV.map((group) => (
        <div key={group.section}>
          <p className="label-caps px-3 pb-2">{group.section}</p>
          <ul className="flex flex-col gap-0.5">
            {group.items.map(({ href, label, icon: Icon }) => {
              const active =
                pathname === href ||
                (href !== "/" && pathname.startsWith(href + "/"));
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition",
                      active
                        ? "bg-claret-700/10 text-claret-800 dark:bg-claret-500/15 dark:text-claret-300"
                        : "text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800/60 dark:hover:text-stone-100",
                    )}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <div className="mt-auto px-3 text-xs leading-relaxed text-stone-400 dark:text-stone-500">
        Dados de demonstração baseados em{" "}
        <em className="font-serif">Antologia Ilustrada de Filosofia</em>, de
        Ubaldo Nicola.
      </div>
    </nav>
  );
}

function UserBlock() {
  const { data: session, status } = useSession();
  if (status === "loading") {
    return <div className="mx-3 mb-3 h-14 animate-pulse rounded-lg bg-stone-100 dark:bg-stone-800/60" />;
  }
  if (!session?.user) {
    return (
      <div className="flex items-center gap-2 border-t border-stone-200 p-3 dark:border-stone-800">
        <Link href="/entrar" className="btn-primary flex-1">
          Entrar
        </Link>
        <Link href="/cadastrar" className="btn-secondary flex-1">
          Criar conta
        </Link>
      </div>
    );
  }
  return (
    <div className="border-t border-stone-200 p-3 dark:border-stone-800">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-claret-700 text-xs font-bold text-white dark:bg-claret-600">
          {initials(session.user.name || session.user.email)}
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-sm font-semibold text-stone-800 dark:text-stone-100">
            {session.user.name || "Leitor"}
          </span>
          <span className="block truncate text-xs text-stone-500 dark:text-stone-400">
            {session.user.email}
          </span>
        </span>
        <button
          type="button"
          title="Sair"
          aria-label="Sair da conta"
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-stone-500 transition hover:bg-red-50 hover:text-red-600 dark:text-stone-400 dark:hover:bg-red-950/40 dark:hover:text-red-400"
        >
          <IconLogout className="h-[18px] w-[18px]" />
        </button>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="min-h-screen">
      {/* Sidebar fixa (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-stone-200 bg-[#FBF9F4] dark:border-stone-800 dark:bg-[#14110F] lg:flex">
        <div className="flex h-16 items-center border-b border-stone-200 px-4 dark:border-stone-800">
          <Logo />
        </div>
        <NavLinks />
        <UserBlock />
      </aside>

      {/* Topbar (mobile) */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-stone-200 bg-paper/90 px-4 backdrop-blur dark:border-stone-800 dark:bg-night/90 lg:hidden">
        <button
          type="button"
          aria-label="Abrir menu"
          onClick={() => setOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 text-stone-600 dark:border-stone-700 dark:text-stone-300"
        >
          <IconMenu className="h-5 w-5" />
        </button>
        <Logo />
        <ThemeToggle />
      </header>

      {/* Drawer (mobile) */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-stone-950/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <aside className="animate-fade-up absolute inset-y-0 left-0 flex w-72 max-w-[85%] flex-col border-r border-stone-200 bg-[#FBF9F4] shadow-lift dark:border-stone-800 dark:bg-[#14110F]">
            <div className="flex h-16 items-center justify-between border-b border-stone-200 px-4 dark:border-stone-800">
              <Logo />
              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 text-stone-600 dark:border-stone-700 dark:text-stone-300"
              >
                <IconX className="h-5 w-5" />
              </button>
            </div>
            <NavLinks onNavigate={() => setOpen(false)} />
            <UserBlock />
          </aside>
        </div>
      )}

      {/* Conteúdo */}
      <div className="lg:pl-64">
        <div className="fixed right-4 top-4 z-30 hidden lg:block">
          <ThemeToggle />
        </div>
        <main className="mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-6 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}
