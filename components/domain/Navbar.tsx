"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export type NavbarUser = {
  full_name: string | null;
  avatar_url: string | null;
  email: string | null;
};

const navItems = [
  { href: "/", label: "Map" },
  { href: "/places", label: "Places" },
  { href: "/favorites", label: "Favorites" },
  { href: "/my-reviews", label: "My Reviews" },
] as const;

function linkActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function avatarInitials(user: NavbarUser) {
  const name = user.full_name?.trim();
  if (name) {
    const parts = name.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0]![0]!}${parts[1]![0]!}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }
  const mail = user.email?.trim();
  if (mail) return mail.slice(0, 2).toUpperCase();
  return "?";
}

function NavbarAvatar({
  avatarUrl,
  initials,
  size,
  className = "",
}: {
  avatarUrl: string | null;
  initials: string;
  size: 32 | 40;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);
  const showImg = Boolean(avatarUrl) && !imgError;
  const dim = size === 32 ? "h-8 w-8" : "h-10 w-10";
  const textSize = size === 32 ? "text-xs" : "text-sm";

  if (!showImg) {
    return (
      <span
        className={`flex ${dim} items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-800 ${textSize} ${className}`}
      >
        {initials}
      </span>
    );
  }

  return (
    <Image
      src={avatarUrl!}
      alt=""
      width={size}
      height={size}
      unoptimized
      className={`${dim} rounded-full object-cover ${className}`}
      onError={() => setImgError(true)}
    />
  );
}

export function Navbar({ user }: { user: NavbarUser }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handlePointerDown(e: PointerEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [menuOpen]);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    setMenuOpen(false);
    setMobileOpen(false);
    router.refresh();
  }

  return (
    <header className="fixed top-0 z-50 w-full border-b border-zinc-200 bg-white shadow-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-lg font-semibold text-zinc-900"
        >
          <span className="text-xl" aria-hidden>
            🛡️
          </span>
          <span className="text-emerald-600">MedeSafe</span>
        </Link>

        <nav
          className="hidden flex-1 items-center justify-center gap-1 md:flex"
          aria-label="Main"
        >
          {navItems.map(({ href, label }) => {
            const active = linkActive(href, pathname);
            return (
              <Link
                key={href}
                href={href}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-emerald-600 text-white"
                    : "text-zinc-700 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="relative hidden md:block" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full ring-2 ring-emerald-600/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              aria-expanded={menuOpen}
              aria-haspopup="menu"
            >
              <NavbarAvatar
                key={user.avatar_url ?? ""}
                avatarUrl={user.avatar_url}
                initials={avatarInitials(user)}
                size={32}
              />
            </button>
            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 min-w-[10rem] rounded-lg border border-zinc-200 bg-white py-1 shadow-lg"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => void handleSignOut()}
                  className="block w-full px-4 py-2 text-left text-sm text-zinc-800 hover:bg-emerald-50 hover:text-emerald-800"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-800 hover:bg-emerald-50 hover:text-emerald-700 md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label="Open menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden" id="mobile-nav">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col border-l border-zinc-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3">
              <span className="text-sm font-semibold text-emerald-600">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100"
                aria-label="Close"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col gap-1 p-4" aria-label="Mobile">
              {navItems.map(({ href, label }) => {
                const active = linkActive(href, pathname);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-3 text-sm font-medium ${
                      active
                        ? "bg-emerald-600 text-white"
                        : "text-zinc-800 hover:bg-emerald-50 hover:text-emerald-800"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-auto border-t border-zinc-100 p-4">
              <div className="mb-3 flex items-center gap-3">
                <NavbarAvatar
                  key={user.avatar_url ?? ""}
                  avatarUrl={user.avatar_url}
                  initials={avatarInitials(user)}
                  size={40}
                  className="ring-2 ring-emerald-600/30"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-zinc-900">
                    {user.full_name || user.email || "Account"}
                  </p>
                  {user.email && (
                    <p className="truncate text-xs text-zinc-500">
                      {user.email}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="w-full rounded-lg bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
