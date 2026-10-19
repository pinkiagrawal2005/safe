import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-black/[.08] dark:border-white/[.145]">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-zinc-600 sm:flex-row sm:px-6 lg:px-8 dark:text-zinc-400">
        <p>© {new Date().getFullYear()} MockInterview AI. Built for interview practice.</p>
        <nav className="flex items-center gap-4">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <Link href="/dashboard" className="transition-colors hover:text-foreground">
            Dashboard
          </Link>
        </nav>
      </div>
    </footer>
  );
}
