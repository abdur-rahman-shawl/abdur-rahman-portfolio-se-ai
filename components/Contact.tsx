'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile } from '@/lib/site-content';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [statusText, setStatusText] = useState('');

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.82,
          ease: 'power3.out',
          stagger: 0.09,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    if (!name || !email || !message) {
      setStatusText('Please fill out all fields before sending.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatusText('Your email app is opening with the drafted message.');
    event.currentTarget.reset();
  };

  return (
    <section id="contact" ref={sectionRef} className="relative overflow-hidden bg-[var(--color-bg)] px-6 py-24 md:px-14 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(98,123,255,0.25),transparent_32%),radial-gradient(circle_at_20%_75%,rgba(95,214,255,0.12),transparent_30%)]" />

      <div className="relative mx-auto grid w-full max-w-[1240px] gap-10 rounded-[34px] border border-white/12 bg-[linear-gradient(130deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] p-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:p-12">
        <div>
          <p className="contact-reveal text-xs uppercase tracking-[0.22em] text-white/55">Contact</p>
          <h2 className="contact-reveal mt-4 max-w-lg font-serif text-4xl leading-[1.04] text-white md:text-6xl">
            Let&apos;s craft the next intelligent product story.
          </h2>
          <p className="contact-reveal mt-6 max-w-xl text-base leading-relaxed text-white/72">
            I work with teams building ambitious AI products that need strong architecture, refined execution, and premium user-facing delivery.
          </p>

          <div className="contact-reveal mt-8 flex flex-wrap gap-3">
            {profile.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/22 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white/74 transition-colors hover:bg-white hover:text-black"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <form className="contact-reveal grid gap-4" onSubmit={handleSubmit} noValidate>
          <label className="grid gap-2 text-xs uppercase tracking-[0.16em] text-white/56">
            Name
            <input
              name="name"
              type="text"
              autoComplete="name"
              required
              className="rounded-xl border border-white/20 bg-black/35 px-4 py-3 text-sm tracking-normal text-white outline-none transition-colors placeholder:text-white/35 focus:border-[var(--color-accent)]"
              placeholder="Your name"
            />
          </label>

          <label className="grid gap-2 text-xs uppercase tracking-[0.16em] text-white/56">
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              className="rounded-xl border border-white/20 bg-black/35 px-4 py-3 text-sm tracking-normal text-white outline-none transition-colors placeholder:text-white/35 focus:border-[var(--color-accent)]"
              placeholder="you@company.com"
            />
          </label>

          <label className="grid gap-2 text-xs uppercase tracking-[0.16em] text-white/56">
            Message
            <textarea
              name="message"
              rows={6}
              required
              className="rounded-xl border border-white/20 bg-black/35 px-4 py-3 text-sm tracking-normal text-white outline-none transition-colors placeholder:text-white/35 focus:border-[var(--color-accent)]"
              placeholder="What are you building, and what kind of support do you need?"
            />
          </label>

          <button
            type="submit"
            className="mt-2 inline-flex w-fit cursor-pointer rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-black transition-transform hover:-translate-y-0.5"
          >
            Send Inquiry
          </button>

          <p className="min-h-6 text-sm text-white/65" aria-live="polite">
            {statusText}
          </p>
        </form>
      </div>
    </section>
  );
}
