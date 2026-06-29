import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experiences } from '../data';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const spineFillRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const fill = spineFillRef.current;
    const timeline = timelineRef.current;
    if (!fill || !timeline) return;

    if (reducedMotion) {
      if (headerRef.current) gsap.set(headerRef.current, { opacity: 1, y: 0 });
      fill.style.transform = 'scaleY(1)';
      nodeRefs.current.forEach((n) => n?.classList.add('is-lit'));
      cardRefs.current.forEach((c) => {
        if (c) { c.style.opacity = '1'; c.style.transform = 'none'; }
      });
      return;
    }

    const ctx = gsap.context(() => {
      /* Animate header */
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: headerRef.current, start: 'top 85%', once: true },
          }
        );
      }

      /* Set initial card state */
      cardRefs.current.forEach((c) => {
        if (c) gsap.set(c, { opacity: 0, y: 28 });
      });

      /* Spine scrub */
      gsap.to(fill, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 72%',
          end: 'bottom 58%',
          scrub: 0.7,
        },
      });

      /* Batch reveal cards */
      ScrollTrigger.batch(cardRefs.current.filter(Boolean) as HTMLElement[], {
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            overwrite: true,
          }),
        once: true,
        start: 'top 82%',
      });

      /* Node lights */
      nodeRefs.current.forEach((node) => {
        if (!node) return;
        ScrollTrigger.create({
          trigger: node,
          start: 'top 75%',
          once: true,
          onEnter: () => node.classList.add('is-lit'),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="experience" ref={sectionRef} className="bg-bg py-20 md:py-28 lg:py-32">
      <div className="container-layout">

        {/* ─── Header ─── */}
        <div ref={headerRef} className="mb-16 md:mb-20 lg:mb-24" style={{ opacity: 0 }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Experience</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-body font-light text-text-primary mb-3">
                Where I've{' '}
                <span className="font-display italic">worked</span>
              </h2>
              <p className="text-sm md:text-base text-muted max-w-md">
                Roles and environments that shaped how I build — from fast-moving startups
                to production AI systems.
              </p>
            </div>
            <p className="text-xs text-muted uppercase tracking-[0.2em] shrink-0">
              {String(experiences.length).padStart(2, '0')} roles
            </p>
          </div>
        </div>

        {/* ─── Timeline ─── */}
        <div ref={timelineRef} className="relative">

          {/* Spine track */}
          <div
            className="timeline-spine absolute left-[7px] md:left-[9px] top-3 bottom-3"
            aria-hidden
          >
            <div ref={spineFillRef} className="timeline-spine-fill" />
          </div>

          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className="relative pl-14 md:pl-20"
                ref={(el) => { cardRefs.current[index] = el; }}
              >
                {/* Node on spine — aligned to the role title baseline */}
                <div
                  className="absolute left-0 top-[1.1rem]"
                  aria-hidden
                >
                  <div
                    ref={(el) => { nodeRefs.current[index] = el; }}
                    className={`timeline-node${reducedMotion ? ' is-lit' : ''}`}
                  />
                  {exp.current && !reducedMotion && (
                    <div
                      className="absolute inset-0 rounded-sm accent-gradient animate-pulse-dot opacity-35"
                      style={{ transform: 'rotate(45deg)' }}
                    />
                  )}
                </div>

                {/* Card */}
                <div className={`group rounded-3xl bg-surface border p-8 md:p-10 lg:p-12 hover:-translate-y-1 transition-all duration-300 hover:bg-surface relative overflow-hidden ${
                  exp.type === 'hackathon' 
                    ? 'border-yellow-500/30 hover:border-yellow-500/60 hover:shadow-[0_0_30px_rgba(234,179,8,0.1)]'
                    : 'border-stroke/70 hover:border-[#89AACC]/40 hover:shadow-2xl hover:shadow-[#89AACC]/5'
                }`}>
                  {/* Row 1: index + badges */}
                  <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
                    <span className="text-[10px] uppercase tracking-[0.28em] text-muted/45 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-2 flex-wrap">
                      {exp.current && (
                        <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full border border-stroke/60 bg-bg/60 accent-gradient-text font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-dot" />
                          Now
                        </span>
                      )}
                      {exp.type === 'hackathon' && (
                        <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full border border-yellow-500/40 bg-yellow-500/10 text-yellow-500 font-medium">
                          🏆 Hackathon Win
                        </span>
                      )}
                      <span className="text-[10px] text-muted/70 bg-bg/60 border border-stroke/50 px-3 py-1 rounded-full tabular-nums">
                        {exp.duration}
                      </span>
                    </div>
                  </div>

                  {/* Row 2: Role title */}
                  <h3 className="text-[1.6rem] md:text-[2rem] lg:text-[2.25rem] font-display italic text-text-primary leading-[1.08] tracking-tight mb-2.5">
                    {exp.role}
                  </h3>

                  {/* Row 3: Company + location */}
                  <div className="flex items-center gap-2 text-sm text-muted mb-5">
                    <span>{exp.company}</span>
                    {exp.location && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-stroke/80 shrink-0" />
                        <span className="text-muted/55 text-xs">{exp.location}</span>
                      </>
                    )}
                  </div>

                  {/* Hairline divider */}
                  <div className="h-px bg-stroke/45 mb-5" />

                  {/* Row 4: Description */}
                  <div className="mb-6 max-w-2xl">
                    <p className="text-sm md:text-[0.9375rem] text-muted/80 leading-[1.8]">
                      {exp.description}
                    </p>
                    {exp.link && (
                      <a href={exp.link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-3 text-sm text-text-primary hover:text-[#89AACC] transition-colors underline underline-offset-4 decoration-stroke/50 hover:decoration-[#89AACC]/50">
                        {exp.link.label}
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5.5 3.5h7v7M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </a>
                    )}
                  </div>

                  {/* Row 5: Tech chips */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] text-muted/70 bg-bg/50 px-3 py-1.5 rounded-full border border-stroke/50 transition-colors duration-300 group-hover:border-stroke"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
