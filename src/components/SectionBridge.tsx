import { useEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionBridgeProps {
  children: ReactNode;
  fadeTop?: boolean;
  fadeBottom?: boolean;
  chapterDivider?: boolean;
  className?: string;
}

export default function SectionBridge({
  children,
  fadeTop = false,
  fadeBottom = false,
  chapterDivider = false,
  className = '',
}: SectionBridgeProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content,
        reducedMotion ? { opacity: 0 } : { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: reducedMotion ? 0.5 : 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 85%',
            once: true,
          },
        }
      );

      if (chapterDivider && dividerRef.current && !reducedMotion) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: dividerRef.current,
            start: 'top 90%',
            once: true,
          },
        });
        tl.to(dividerRef.current.querySelectorAll('.chapter-line'), {
          scaleX: 1,
          duration: 0.9,
          ease: 'power3.out',
        }).to(
          dividerRef.current.querySelector('.chapter-dot'),
          { scale: 1, duration: 0.5, ease: 'back.out(2)' },
          '-=0.5'
        );
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, [reducedMotion, chapterDivider]);

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      {fadeTop && (
        <div
          className="section-bridge-top absolute inset-x-0 top-0 h-10 pointer-events-none z-[2]"
          aria-hidden
        />
      )}

      {chapterDivider && (
        <div
          ref={dividerRef}
          className="flex items-center justify-center gap-3 pt-8 pb-3 relative z-[3]"
        >
          <div
            className="chapter-line w-28 md:w-32 h-px accent-gradient origin-right"
            style={{ transform: 'scaleX(0)' }}
            aria-hidden
          />
          <span
            className="chapter-dot w-1 h-1 rotate-45 accent-gradient shrink-0"
            style={{ transform: 'rotate(45deg) scale(0)' }}
            aria-hidden
          />
          <div
            className="chapter-line w-28 md:w-32 h-px accent-gradient origin-left"
            style={{ transform: 'scaleX(0)' }}
            aria-hidden
          />
        </div>
      )}

      <div ref={contentRef}>{children}</div>

      {fadeBottom && (
        <div
          className="section-bridge-bottom absolute inset-x-0 bottom-0 h-10 pointer-events-none z-[2]"
          aria-hidden
        />
      )}
    </div>
  );
}
