import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-bg)] px-6">
      <div className="max-w-xl rounded-3xl border border-white/12 bg-white/[0.03] p-10 text-center">
        <p className="text-xs uppercase tracking-[0.22em] text-white/55">404</p>
        <h1 className="mt-4 font-serif text-4xl text-white md:text-5xl">This page does not exist</h1>
        <p className="mt-4 text-sm leading-relaxed text-white/68">
          The link may be outdated, or the project route is no longer available.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-black"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
