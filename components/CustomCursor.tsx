'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (!cursor || !follower) return;
    if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;

    const cursorX = gsap.quickTo(cursor, 'x', { duration: 0.12, ease: 'power2.out' });
    const cursorY = gsap.quickTo(cursor, 'y', { duration: 0.12, ease: 'power2.out' });
    const followerX = gsap.quickTo(follower, 'x', { duration: 0.35, ease: 'power3.out' });
    const followerY = gsap.quickTo(follower, 'y', { duration: 0.35, ease: 'power3.out' });

    const onPointerMove = (event: PointerEvent) => {
      cursorX(event.clientX);
      cursorY(event.clientY);
      followerX(event.clientX);
      followerY(event.clientY);
    };

    const activateHover = () => {
      gsap.to(cursor, { scale: 0.5, duration: 0.24 });
      gsap.to(follower, {
        scale: 1.35,
        borderColor: 'rgba(122, 175, 255, 0.85)',
        backgroundColor: 'rgba(122, 175, 255, 0.14)',
        duration: 0.24,
      });
    };

    const resetHover = () => {
      gsap.to(cursor, { scale: 1, duration: 0.24 });
      gsap.to(follower, {
        scale: 1,
        borderColor: 'rgba(255,255,255,0.3)',
        backgroundColor: 'transparent',
        duration: 0.24,
      });
    };

    const onPointerOver = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('a,button,[role="button"],.cursor-pointer,input,textarea,select')) {
        activateHover();
      }
    };

    const onPointerOut = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('a,button,[role="button"],.cursor-pointer,input,textarea,select')) {
        resetHover();
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver);
    document.addEventListener('pointerout', onPointerOut);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerout', onPointerOut);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="hidden md:block cursor-none">
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference pointer-events-none"
      />
      <div
        ref={followerRef}
        className="fixed top-0 left-0 z-[9998] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 pointer-events-none"
      />
    </div>
  );
}
