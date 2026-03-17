'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Project } from '@/lib/site-content';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';

gsap.registerPlugin(ScrollTrigger);

type ProjectCaseStudyProps = {
  project: Project;
  previous: Project;
  next: Project;
};

export default function ProjectCaseStudy({ project, previous, next }: ProjectCaseStudyProps) {
  const pageRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.case-reveal',
        { y: 48, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <main ref={pageRef} className="bg-[var(--color-bg)] px-6 pt-30 pb-20 md:px-14 md:pt-36">
      <div className="mx-auto w-full max-w-[1240px]">
        <Link
          href="/#projects"
          className="case-reveal mb-10 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white/75 transition-colors hover:border-white hover:text-white"
        >
          <ArrowLeft size={14} />
          Back to Work
        </Link>

        <header className="case-reveal">
          <p className="text-xs uppercase tracking-[0.18em] text-white/54">
            {project.category} / {project.year}
          </p>
          <h1 className="mt-4 max-w-5xl font-serif text-5xl leading-[0.98] text-white md:text-7xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/74">{project.summary}</p>
        </header>

        <section className="case-reveal mt-10 overflow-hidden rounded-[30px] border border-white/12">
          <div className="relative aspect-[16/9]">
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              sizes="(max-width: 1280px) 100vw, 1240px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/16 to-transparent" />
            <p className="absolute bottom-5 left-5 rounded-full border border-white/24 bg-black/55 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-white/72">
              {project.impact}
            </p>
          </div>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-3">
          <article className="case-reveal rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/55">Challenge</p>
            <p className="mt-4 text-base leading-relaxed text-white/75">{project.challenge}</p>
          </article>
          <article className="case-reveal rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/55">Approach</p>
            <p className="mt-4 text-base leading-relaxed text-white/75">{project.approach}</p>
          </article>
          <article className="case-reveal rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/55">Outcome</p>
            <p className="mt-4 text-base leading-relaxed text-white/75">{project.outcome}</p>
          </article>
        </section>

        <section className="case-reveal mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.18em] text-white/54">Tech Stack</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.14em] text-white/76"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          {project.gallery.map((image, index) => (
            <div key={`${project.slug}-${index}`} className="case-reveal overflow-hidden rounded-2xl border border-white/10">
              <div className="relative aspect-[4/3]">
                <Image
                  src={image}
                  alt={`${project.title} media ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </section>

        <nav className="case-reveal mt-12 grid gap-4 md:grid-cols-2">
          <Link
            href={`/projects/${previous.slug}`}
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:bg-white/[0.06]"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-white/56">Previous</p>
              <p className="mt-2 font-serif text-2xl text-white">{previous.title}</p>
            </div>
            <ArrowLeft className="text-white/55 transition-transform group-hover:-translate-x-1" size={18} />
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-right transition-colors hover:bg-white/[0.06]"
          >
            <ArrowRight className="order-2 text-white/55 transition-transform group-hover:translate-x-1" size={18} />
            <div className="order-1">
              <p className="text-[10px] uppercase tracking-[0.16em] text-white/56">Next</p>
              <p className="mt-2 font-serif text-2xl text-white">{next.title}</p>
            </div>
          </Link>
        </nav>
      </div>
    </main>
  );
}

