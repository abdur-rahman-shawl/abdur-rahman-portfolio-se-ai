'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile } from '@/lib/site-content';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 46, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="about" ref={sectionRef} className="bg-[var(--color-surface)] px-6 py-24 md:px-14 md:py-32">
      <div className="mx-auto grid w-full max-w-[1240px] gap-12 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-16">
        <div className="about-reveal relative overflow-hidden rounded-[28px] border border-white/10 bg-black/30">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_12%,rgba(130,140,255,0.3),transparent_42%)]" />
          <Image
            src="/profile-photo-1.png"
            alt="Portrait of Abdur Rahman"
            width={840}
            height={1120}
            className="h-full w-full object-cover mix-blend-lighten"
            priority={false}
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="about-reveal mb-5 text-xs uppercase tracking-[0.22em] text-white/55">About</p>
          <h2 className="about-reveal max-w-3xl font-serif text-4xl leading-[1.05] text-white md:text-6xl">
            Engineering AI experiences that feel advanced, reliable, and deeply human.
          </h2>
          <p className="about-reveal mt-7 max-w-3xl text-pretty text-lg leading-relaxed text-white/72">
            {profile.name} is a GenAI-focused software engineer who translates complex model pipelines into resilient product systems. The focus is always clear: model intelligence should convert into business impact through elegant interfaces, disciplined architecture, and measurable outcomes.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <article className="about-reveal rounded-2xl border border-white/12 bg-white/[0.02] p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-white/56">Location</p>
              <p className="mt-2 text-xl font-medium text-white/90">{profile.location}</p>
            </article>
            <article className="about-reveal rounded-2xl border border-white/12 bg-white/[0.02] p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-white/56">Collaboration</p>
              <p className="mt-2 text-xl font-medium text-white/90">Product, Platform, and AI R&D teams</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
