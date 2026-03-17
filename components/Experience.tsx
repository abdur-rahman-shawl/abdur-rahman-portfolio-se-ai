'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experiences, skillClusters } from '@/lib/site-content';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.experience-reveal',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="experience" ref={sectionRef} className="bg-[var(--color-bg)] px-6 py-24 md:px-14 md:py-32">
      <div className="mx-auto w-full max-w-[1240px]">
        <p className="experience-reveal text-xs uppercase tracking-[0.22em] text-white/52">Experience and Capability</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            {experiences.map((experience) => (
              <article
                key={`${experience.company}-${experience.role}`}
                className="experience-reveal rounded-3xl border border-white/12 bg-[linear-gradient(140deg,rgba(255,255,255,0.06),rgba(255,255,255,0.015))] p-7 md:p-9"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-white/55">{experience.period}</p>
                <h3 className="mt-3 font-serif text-3xl leading-tight text-white md:text-4xl">{experience.role}</h3>
                <p className="mt-2 text-lg text-[var(--color-accent-soft)]">{experience.company}</p>
                <p className="mt-1 text-sm text-white/55">{experience.location}</p>
                <p className="mt-6 text-base leading-relaxed text-white/74">{experience.summary}</p>
                <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-white/68">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {skillClusters.map((cluster) => (
              <article
                key={cluster.title}
                className="experience-reveal rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <h4 className="font-serif text-2xl leading-tight text-white">{cluster.title}</h4>
                <ul className="mt-5 space-y-2 text-sm leading-relaxed text-white/68">
                  {cluster.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
