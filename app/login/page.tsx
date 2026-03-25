"use client";

import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const handleGoogleLogin = async () => {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  return (
    <div className="flex min-h-full flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-orange-50">
      <div className="w-full max-w-md space-y-8 px-6">
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-600 text-3xl text-white shadow-lg">
            🛡️
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900">
            MedeSafe
          </h1>
          <p className="mt-2 text-lg text-zinc-500">
            Your safety guide to Medellín
          </p>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-xl ring-1 ring-zinc-100">
          <div className="space-y-4">
            <div className="space-y-2 text-center">
              <h2 className="text-xl font-semibold text-zinc-900">
                Welcome, traveler!
              </h2>
              <p className="text-sm text-zinc-500">
                Discover safe and fun places in Medellín. Sign in to save
                favorites and write reviews.
              </p>
            </div>

            <button
              onClick={handleGoogleLogin}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-zinc-700 shadow-sm ring-1 ring-zinc-300 transition-all hover:bg-zinc-50 hover:shadow-md active:scale-[0.98]"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Sign in with Google
            </button>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 text-sm text-zinc-500">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                🗺️
              </span>
              <span>Interactive safety map with color-coded zones</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-500">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                📍
              </span>
              <span>Curated places: restaurants, bars, parks & more</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-500">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                ⭐
              </span>
              <span>Read and write reviews from fellow travelers</span>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-zinc-400">
          Made with ❤️ for tourists exploring Medellín safely
        </p>
      </div>
    </div>
  );
}
