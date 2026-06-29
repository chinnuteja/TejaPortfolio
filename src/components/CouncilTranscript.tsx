import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CouncilTranscript({
  text,
  transcriptKey,
  reducedMotion,
}: {
  text: string;
  transcriptKey: number;
  reducedMotion: boolean;
}) {
  const words = useMemo(() => text.split(' ').filter(Boolean), [text]);
  const total = words.length;

  const [visible, setVisible] = useState(reducedMotion ? total : 0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLSpanElement | null>(null);

  /* ─── Drive the streaming reveal with a single rAF loop ─── */
  useEffect(() => {
    if (reducedMotion) {
      setVisible(total);
      return;
    }

    setVisible(0);
    // Bounded total duration: short briefs read in ~1s, the long ones cap ~2.6s.
    const duration = Math.min(2600, Math.max(1000, total * 34));
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 1.6); // ease-out settle
      setVisible(Math.round(eased * total));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [transcriptKey, reducedMotion, total]);

  /* ─── Keep the streaming head in view (forward-scroll only) ─── */
  useEffect(() => {
    if (reducedMotion) return;
    const container = scrollRef.current;
    const head = headRef.current;
    if (!container || !head) return;

    const target = head.offsetTop + head.offsetHeight - container.clientHeight + 28;
    if (target > container.scrollTop) {
      container.scrollTop = target;
    }
  }, [visible, reducedMotion]);

  const done = visible >= total;
  const progress = total ? Math.min(100, Math.round((visible / total) * 100)) : 100;

  return (
    <div className="mt-5">
      <div className="flex items-center justify-between mb-2.5">
        <p className="text-[10px] uppercase tracking-[0.25em] text-muted/60">
          Project brief
        </p>
        {!reducedMotion && !done && (
          <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.2em] text-muted/55">
            <span className="w-1.5 h-1.5 rounded-full accent-gradient animate-pulse-dot" />
            streaming
          </span>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={transcriptKey}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="relative glass rounded-2xl border border-stroke/60 overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-8 section-bridge-top z-10 pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-8 section-bridge-bottom z-10 pointer-events-none" />

            <div
              ref={scrollRef}
              className="transcript-viewport relative min-h-[150px] max-h-[232px] overflow-y-auto overflow-x-hidden px-5 py-4 md:px-6 md:py-5"
            >
              {reducedMotion ? (
                <p className="brief-stream">{text}</p>
              ) : (
                <p className="brief-stream">
                  {words.map((word, i) => {
                    const isHead = !done && i === visible - 1;
                    return (
                      <span key={i}>
                        <span className={`brief-word ${i < visible ? 'is-visible' : ''}`}>
                          {word}
                        </span>
                        {isHead && (
                          <span ref={headRef} className="brief-cursor" aria-hidden />
                        )}{' '}
                      </span>
                    );
                  })}
                  {!done && visible === 0 && (
                    <span ref={headRef} className="brief-cursor" aria-hidden />
                  )}
                </p>
              )}
            </div>
          </div>

          {!reducedMotion && (
            <div className="mt-2.5 h-[2px] bg-stroke/40 rounded-full overflow-hidden">
              <motion.div
                className="h-full accent-gradient rounded-full origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress / 100 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
