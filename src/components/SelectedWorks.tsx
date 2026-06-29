import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects, type Project } from '../data';
import CouncilTranscript from './CouncilTranscript';

gsap.registerPlugin(ScrollTrigger);

function CinematicStage({
  project,
  index,
  total,
  reducedMotion,
  stageRef,
  onDescriptionKey,
}: {
  project: Project;
  index: number;
  total: number;
  reducedMotion: boolean;
  stageRef: React.RefObject<HTMLDivElement | null>;
  onDescriptionKey: number;
}) {
  const indexStr = String(index + 1).padStart(2, '0');
  const totalStr = String(total).padStart(2, '0');
  const hasLink = Boolean(project.liveUrl);

  const transition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const };

  return (
    <div ref={stageRef} className="stage-panel" style={{ perspective: '1200px' }}>
      <div
        className="stage-tilt relative aspect-[16/10] overflow-hidden rounded-2xl border border-stroke bg-surface shadow-xl shadow-black/30"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={
              reducedMotion
                ? false
                : { opacity: 0, scale: 1.04, filter: 'blur(8px)' }
            }
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={
              reducedMotion
                ? undefined
                : { opacity: 0, scale: 1.02, filter: 'blur(4px)' }
            }
            transition={transition}
          >
            <img
              src={project.image}
              alt={project.title}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: project.objectPosition ?? 'top' }}
            />
            <div className="absolute inset-0 halftone-overlay opacity-20 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/85 via-bg/25 to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 z-10">
          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted/80 mb-1.5 tabular-nums">
                {indexStr}/{totalStr}
              </p>
              <h3 className="text-2xl md:text-3xl font-display italic text-text-primary leading-tight">
                {project.title}
              </h3>
              {project.award && (
                <span className="inline-flex mt-2 text-[9px] uppercase tracking-[0.15em] px-2.5 py-0.5 rounded-full border border-stroke/60 bg-surface/70 accent-gradient-text font-medium">
                  {project.award}
                </span>
              )}
            </div>
            <div className="shrink-0">
              {hasLink ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-text-primary flex items-center gap-1.5 hover:opacity-80 transition-opacity whitespace-nowrap"
                >
                  Visit project <span className="text-muted">↗</span>
                </a>
              ) : (
                <span className="text-xs text-muted/70 italic whitespace-nowrap">
                  Case study
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <CouncilTranscript
        text={project.description}
        transcriptKey={onDescriptionKey}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}

function IndexEntry({
  project,
  index,
  isActive,
  onHover,
  onLeave,
  setRef,
}: {
  project: Project;
  index: number;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
  setRef: (el: HTMLElement | null) => void;
}) {
  const indexStr = String(index + 1).padStart(2, '0');
  const hasLink = Boolean(project.liveUrl);

  const content = (
    <>
      <span
        className={`text-xs tabular-nums shrink-0 w-7 pt-1 transition-colors duration-500 ${
          isActive ? 'text-text-primary/80' : 'text-muted/45'
        }`}
      >
        {indexStr}
      </span>
      <div className="flex-1 min-w-0">
        <h3
          className={`text-2xl md:text-3xl lg:text-4xl font-display italic leading-[0.95] tracking-tight transition-all duration-500 ${
            isActive ? 'accent-gradient-text' : 'text-text-primary'
          }`}
        >
          {project.title}
          <span
            className={`block h-px mt-3 accent-gradient origin-left transition-transform duration-500 ${
              isActive ? 'scale-x-100' : 'scale-x-0'
            }`}
            style={{ maxWidth: '120px' }}
          />
        </h3>
        <p className="text-sm text-muted mt-2.5">{project.tagline}</p>
      </div>
    </>
  );

  const rowClasses = `project-index-entry group flex items-start gap-4 md:gap-6 py-9 md:py-12 border-b border-stroke/55 transition-all duration-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
    isActive ? 'opacity-100 lg:translate-x-1.5' : 'opacity-45 hover:opacity-70'
  }`;

  if (hasLink) {
    return (
      <a
        ref={setRef}
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={rowClasses}
        onMouseEnter={onHover}
        onMouseLeave={onLeave}
        onFocus={onHover}
        onBlur={onLeave}
      >
        {content}
      </a>
    );
  }

  return (
    <div
      ref={setRef}
      className={rowClasses}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      tabIndex={0}
      onFocus={onHover}
      onBlur={onLeave}
      role="article"
      aria-label={project.title}
    >
      {content}
    </div>
  );
}

function MobileProjectCard({ project, index }: { project: Project; index: number }) {
  const indexStr = String(index + 1).padStart(2, '0');
  const hasLink = Boolean(project.liveUrl);

  const card = (
    <article className="rounded-3xl border border-stroke bg-surface/30 overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: project.objectPosition ?? 'top' }}
          loading="lazy"
        />
        <div className="absolute inset-0 halftone-overlay opacity-15 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent" />
      </div>

      <div className="p-5">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs text-muted tabular-nums">{indexStr}</span>
          {project.award && (
            <span className="text-[9px] uppercase tracking-[0.15em] px-2 py-0.5 rounded-full border border-stroke/50 accent-gradient-text">
              {project.award}
            </span>
          )}
        </div>
        <h3 className="text-2xl font-display italic text-text-primary mb-1">
          {project.title}
        </h3>
        <p className="text-xs text-muted mb-3">{project.tagline}</p>
        <p className="text-sm text-muted/80 leading-relaxed mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[10px] text-muted bg-bg/50 px-2.5 py-1 rounded-full border border-stroke/50"
            >
              {t}
            </span>
          ))}
        </div>
        {!hasLink && (
          <p className="text-xs text-muted/60 italic mt-4">Case study</p>
        )}
        {hasLink && (
          <p className="text-xs text-text-primary mt-4 flex items-center gap-1">
            Visit project <span className="text-muted">↗</span>
          </p>
        )}
      </div>
    </article>
  );

  if (hasLink) {
    return (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]/50 rounded-3xl"
      >
        {card}
      </a>
    );
  }

  return card;
}

export default function SelectedWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const entryRefs = useRef<(HTMLElement | null)[]>([]);
  const rotateX = useRef<gsap.QuickToFunc | null>(null);
  const rotateY = useRef<gsap.QuickToFunc | null>(null);

  const [scrollIndex, setScrollIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeIndex = hoverIndex ?? scrollIndex;
  const activeProject = projects[activeIndex];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const updateScrollIndex = useCallback(() => {
    const entries = entryRefs.current.filter(Boolean) as HTMLElement[];
    if (!entries.length) return;

    const centerY = window.innerHeight * 0.5;
    let bestIndex = 0;
    let bestDistance = Infinity;

    entries.forEach((el, i) => {
      const rect = el.getBoundingClientRect();
      const entryCenter = rect.top + rect.height / 2;
      const distance = Math.abs(entryCenter - centerY);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = i;
      }
    });

    setScrollIndex(bestIndex);
  }, []);

  useEffect(() => {
    const entries = entryRefs.current.filter(Boolean) as HTMLElement[];
    if (!entries.length) return;

    const observer = new IntersectionObserver(
      () => updateScrollIndex(),
      {
        root: null,
        rootMargin: '-42% 0px -42% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    entries.forEach((el) => observer.observe(el));
    updateScrollIndex();

    return () => observer.disconnect();
  }, [updateScrollIndex]);

  const handleHover = useCallback((index: number) => {
    setHoverIndex(index);
  }, []);

  const handleLeave = useCallback(() => {
    setHoverIndex(null);
  }, []);

  useEffect(() => {
    if (reducedMotion || !layoutRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set('.project-index-entry', { opacity: 0, y: 40 });
      gsap.set('.stage-panel', { opacity: 0, scale: 0.96 });

      ScrollTrigger.batch('.project-index-entry', {
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.07,
              ease: 'power3.out',
              overwrite: true,
              onComplete: () => gsap.set(batch, { clearProps: 'opacity' }),
            }
          ),
        once: true,
        start: 'top 90%',
      });

      gsap.to('.stage-panel', {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stage-panel',
          start: 'top 85%',
          once: true,
        },
      });
    }, layoutRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const tiltEl = stageRef.current?.querySelector('.stage-tilt') as HTMLElement | null;
    if (!tiltEl) return;

    rotateX.current = gsap.quickTo(tiltEl, 'rotateX', {
      duration: 0.55,
      ease: 'power2.out',
    });
    rotateY.current = gsap.quickTo(tiltEl, 'rotateY', {
      duration: 0.55,
      ease: 'power2.out',
    });

    const handleMove = (e: MouseEvent) => {
      const rect = tiltEl.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      rotateY.current?.(x * 8);
      rotateX.current?.(-y * 8);
    };

    const handleLeave = () => {
      rotateX.current?.(0);
      rotateY.current?.(0);
    };

    tiltEl.addEventListener('mousemove', handleMove);
    tiltEl.addEventListener('mouseleave', handleLeave);

    return () => {
      tiltEl.removeEventListener('mousemove', handleMove);
      tiltEl.removeEventListener('mouseleave', handleLeave);
    };
  }, [reducedMotion, activeIndex]);

  return (
    <section id="work" ref={sectionRef} className="bg-bg py-20 md:py-28 lg:py-32">
      <div className="container-layout">
        <motion.div
          className="mb-12 md:mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Selected Work
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-body font-light text-text-primary mb-3">
                Featured{' '}
                <span className="font-display italic">projects</span>
              </h2>
              <p className="text-sm md:text-base text-muted max-w-lg">
                From multi-agent medical AI to real-time physics engines — work
                spanning AI systems, full-stack platforms, and interactive
                experiences.
              </p>
            </div>
            <p className="text-xs text-muted uppercase tracking-[0.2em] shrink-0">
              {String(projects.length).padStart(2, '0')} projects
            </p>
          </div>
        </motion.div>

        {/* Desktop cinematic stage */}
        <div ref={layoutRef} className="hidden lg:grid lg:grid-cols-12 lg:gap-x-14 xl:gap-x-20">
          <div className="lg:col-span-7 sticky self-start" style={{ top: '12vh' }}>
            <CinematicStage
              project={activeProject}
              index={activeIndex}
              total={projects.length}
              reducedMotion={reducedMotion}
              stageRef={stageRef}
              onDescriptionKey={activeIndex}
            />
          </div>

          <div className="lg:col-span-5">
            {projects.map((project, index) => (
              <IndexEntry
                key={project.id}
                project={project}
                index={index}
                isActive={activeIndex === index}
                onHover={() => handleHover(index)}
                onLeave={handleLeave}
                setRef={(el) => {
                  entryRefs.current[index] = el;
                }}
              />
            ))}
          </div>
        </div>

        {/* Mobile cards */}
        <div className="lg:hidden space-y-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.05,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: '-40px' }}
            >
              <MobileProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
