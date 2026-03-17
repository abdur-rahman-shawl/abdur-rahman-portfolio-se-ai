import { profile } from '@/lib/site-content';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[var(--color-bg)] px-6 py-10 md:px-14">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
        <p className="uppercase tracking-[0.16em]">{new Date().getFullYear()} {profile.name}</p>
        <p className="max-w-xl text-sm leading-relaxed text-white/52">
          Built with Next.js, TypeScript, and motion-first frontend engineering for premium AI product storytelling.
        </p>
        <div className="flex flex-wrap gap-4">
          {profile.socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="uppercase tracking-[0.15em] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
