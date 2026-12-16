import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative min-h-[85vh] overflow-hidden bg-[color:var(--background,_#fafaf9)] reveal-up reveal-on-scroll">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1416879595882-3373a0488b85?w=1800&q=80&auto=format&fit=crop)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[color:color-mix(in_srgb,var(--background,_#fafaf9)_80%,transparent)] via-[color:color-mix(in_srgb,var(--background,_#fafaf9)_92%,transparent)] to-[color:var(--background,_#fafaf9)]" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-3xl flex-col items-center justify-center px-6 py-20 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[color:var(--accent)]">404</p>
        <h1 className="mt-5 font-[family-name:var(--display-font,_inherit)] text-4xl font-medium tracking-tight text-[color:var(--primary)] text-balance md:text-6xl">
          This page wandered off the path
        </h1>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-[color:color-mix(in_srgb,var(--foreground)_70%,transparent)] text-pretty">
          The link may be outdated or mistyped. Head back to the homepage or pick a destination below.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex min-h-[48px] items-center justify-center rounded-full bg-[color:var(--accent)] px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent)] duration-300 ease-out-expo hover:-translate-y-0.5"
        >
          Back to home
        </Link>
        <div className="mt-14 w-full max-w-md text-left">
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-[color:color-mix(in_srgb,var(--foreground)_50%,transparent)]">
            Popular pages
          </p>
          <ul className="grid gap-2">
            <li>
              <Link
                href="/"
                className="group flex min-h-[44px] items-center justify-between rounded-xl border border-[color:color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[color:color-mix(in_srgb,var(--surface,_#fff)_60%,transparent)] px-4 py-3 text-sm font-medium text-[color:var(--primary)] transition hover:border-[color:color-mix(in_srgb,var(--accent)_40%,transparent)] hover:bg-[color:color-mix(in_srgb,var(--accent)_5%,transparent)] duration-300 ease-out-expo hover:-translate-y-0.5"
              >
                <span>Home</span>
                <span className="text-[color:var(--accent)] transition group-hover:translate-x-0.5" aria-hidden="true">→</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
