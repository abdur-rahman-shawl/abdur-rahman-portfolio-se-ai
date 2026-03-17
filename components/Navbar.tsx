'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { profile } from '@/lib/site-content';

const items = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
];

function smoothScrollTo(target: string | number) {
  const lenis = (window as any).lenis as { scrollTo: (value: string | number) => void } | undefined;
  if (lenis) {
    lenis.scrollTo(target);
    return;
  }

  if (target === '#home' || target === 0) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (typeof target !== 'string') {
    return;
  }

  const element = document.querySelector(target);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!navRef.current) return;

    gsap.fromTo(
      navRef.current,
      { y: -28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.1 }
    );
  }, []);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, target: string) => {
    event.preventDefault();

    if (pathname !== '/') {
      router.push(target === '#home' ? '/' : `/${target}`);
      return;
    }

    smoothScrollTo(target === '#home' ? 0 : target);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-5">
      <nav
        ref={navRef}
        className={`pointer-events-auto flex w-full max-w-[1060px] items-center justify-between rounded-full border px-3 py-2.5 transition-all duration-500 md:px-4 ${
          isScrolled
            ? 'border-white/15 bg-black/65 shadow-[0_16px_55px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl'
            : 'border-white/8 bg-black/25 backdrop-blur-md'
        }`}
      >
        <Link
          href="/"
          onClick={(event) => handleNavClick(event, '#home')}
          className="cursor-pointer rounded-full border border-white/10 px-3 py-1.5 text-sm font-medium tracking-[0.18em] text-white/90 transition-colors hover:border-white/25 hover:text-white"
        >
          AR
        </Link>

        <div className="hidden items-center gap-1.5 md:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={`/${item.href}`}
              onClick={(event) => handleNavClick(event, item.href)}
              className="cursor-pointer rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/65 transition-all hover:bg-white/8 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href={`mailto:${profile.email}`}
          className="cursor-pointer rounded-full border border-white/20 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-black transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-18px_rgba(255,255,255,0.9)]"
        >
          Let&apos;s Talk
        </Link>
      </nav>
    </header>
  );
}
