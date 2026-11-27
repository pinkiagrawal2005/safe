
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";

const navLinks = [{ href: "/dashboard", label: "Dashboard" }];

type User = {
  userId?: number;
  user_id?: number;
  name?: string | null;
  email?: string | null;
  role?: string;
};

export function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await fetch("/api/auth/profile", {
          cache: "no-store",
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      });
    } finally {
      setUser(null);
      router.replace("/login");
      router.refresh();
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-black/[.08] bg-background/80 backdrop-blur dark:border-white/[.145]">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-xs font-bold text-brand-foreground">
            MI
          </span>
          <span>MockInterview AI</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-foreground dark:text-zinc-400"
            >
              {link.label}
            </Link>
          ))}

          {!loading && (
            user ? (
              <>
                <span className="hidden max-w-40 truncate px-2 text-sm text-zinc-600 sm:inline dark:text-zinc-400">
                  {user.name || user.email}
                </span>

                <button
                  type="button"
                  onClick={handleLogout}
                  className={buttonVariants({ size: "sm" })}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-foreground dark:text-zinc-400"
                >
                  Log in
                </Link>

                <Link
                  href="/signup"
                  className={buttonVariants({ size: "sm" })}
                >
                  Sign up
                </Link>
              </>
            )
          )}
        </nav>
      </div>
    </header>
  );
}
