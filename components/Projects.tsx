'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '@/lib/site-content';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.project-card');

      cards.forEach((card) => {
        const image = card.querySelector('.project-image');

        gsap.fromTo(
          card,
          { y: 62, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
            },
          }
        );

        if (image) {
          gsap.fromTo(
            image,
            { yPercent: -6, scale: 1.08 },
            {
              yPercent: 6,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="projects" ref={sectionRef} className="bg-[var(--color-surface)] px-6 py-24 md:px-14 md:py-32">
      <div className="mx-auto w-full max-w-[1240px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-white/52">Selected Work</p>
            <h2 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.02] text-white md:text-6xl">
              Product-scale AI systems designed to perform in the wild.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/66 md:text-right">
            Each case study is shaped around measurable outcomes, architectural decisions, and the user-facing quality of the final experience.
          </p>
        </div>

        <div className="mt-14 grid gap-8">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="project-card group overflow-hidden rounded-[30px] border border-white/12 bg-[linear-gradient(120deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))]"
            >
              <Link href={`/projects/${project.slug}`} className="block cursor-pointer">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={project.heroImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1240px"
                    className="project-image object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/26 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/66">
                      <span>{project.category}</span>
                      <span className="inline-block h-1 w-1 rounded-full bg-white/38" />
                      <span>{project.year}</span>
                    </div>
                    <h3 className="mt-4 font-serif text-3xl leading-tight text-white md:text-5xl">{project.title}</h3>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/72 md:text-base">{project.summary}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 border-t border-white/8 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-8">
                  <p className="text-sm leading-relaxed text-white/72">{project.impact}</p>
                  <span className="inline-flex w-fit rounded-full border border-white/22 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white transition-all group-hover:border-white group-hover:bg-white group-hover:text-black">
                    View Case Study
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
