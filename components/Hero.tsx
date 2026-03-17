'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile, stats } from '@/lib/site-content';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';

gsap.registerPlugin(ScrollTrigger);

const LatentSpace = dynamic(() => import('@/components/LatentSpace'), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[radial-gradient(circle_at_center,rgba(94,128,255,0.2),transparent_56%)]" />,
});

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

      timeline
        .fromTo('.hero-kicker', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 })
        .fromTo(
          '.hero-line',
          { y: 120, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.05, stagger: 0.14, ease: 'power4.out' },
          '-=0.35'
        )
        .fromTo('.hero-subtitle', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, '-=0.5')
        .fromTo('.hero-cta', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.1 }, '-=0.42')
        .fromTo(
          '.hero-stat',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
          '-=0.35'
        );

      gsap.to('.hero-content', {
        yPercent: 30,
        opacity: 0.28,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-bg-layer', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-[radial-gradient(circle_at_20%_25%,rgba(85,132,255,0.26),transparent_43%),radial-gradient(circle_at_80%_10%,rgba(149,109,255,0.18),transparent_34%),#040406] px-6 pt-32 pb-14 md:px-14"
    >
      <div className="hero-bg-layer absolute inset-0 -z-20">
        {!videoFailed ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover opacity-30"
            onError={() => setVideoFailed(true)}
          >
            <source src="/hero-bg-video.mp4" type="video/mp4" />
          </video>
        ) : (
          <LatentSpace />
        )}
      </div>

      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(3,3,8,0.76)_72%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />

      <div className="hero-content mx-auto grid w-full max-w-[1240px] gap-12 lg:grid-cols-[minmax(0,1fr)_350px] lg:items-end">
        <div>
          <p className="hero-kicker mb-6 inline-flex rounded-full border border-white/16 bg-black/45 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/68 backdrop-blur-sm">
            Building AI products users trust
          </p>

          <h1 className="font-serif text-[16.5vw] uppercase leading-[0.82] tracking-[-0.02em] text-white sm:text-[15vw] md:text-[12vw] lg:text-[7.5vw]">
            <span className="block overflow-hidden">
              <span className="hero-line block">Abdur</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line block">Rahman</span>
            </span>
          </h1>

          <p className="hero-subtitle mt-7 max-w-2xl text-balance text-base leading-relaxed text-white/76 md:text-lg">
            {profile.role}. {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href="#projects"
              className="hero-cta cursor-pointer rounded-full border border-white/18 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.17em] text-black transition-all hover:-translate-y-0.5"
            >
              Explore Projects
            </Link>
            <Link
              href={`mailto:${profile.email}`}
              className="hero-cta cursor-pointer rounded-full border border-white/24 bg-white/5 px-6 py-3 text-xs font-semibold uppercase tracking-[0.17em] text-white transition-colors hover:bg-white/12"
            >
              Start a Conversation
            </Link>
          </div>
        </div>

        <aside className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="hero-stat rounded-2xl border border-white/12 bg-white/[0.03] p-5 backdrop-blur-xl"
            >
              <p className="font-serif text-3xl leading-none text-white md:text-4xl">{stat.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/62">{stat.label}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/66">{stat.note}</p>
            </article>
          ))}
        </aside>
      </div>
    </section>
  );
}
