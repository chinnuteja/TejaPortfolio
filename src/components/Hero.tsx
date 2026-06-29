import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Hls from 'hls.js';

const roles = ['AI Engineer', 'Full Stack Developer', 'Builder', 'Problem Solver'];
const HLS_SOURCE =
  'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8';

function getArticle(word: string) {
  return ['A', 'E', 'I', 'O', 'U'].includes(word[0].toUpperCase()) ? 'An' : 'A';
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  /* ─── HLS Video ─── */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({ enableWorker: true, lowLatencyMode: true });
      hls.loadSource(HLS_SOURCE);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.playbackRate = 2.0;
        video.play().catch(() => {});
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = HLS_SOURCE;
      video.addEventListener('loadedmetadata', () => {
        video.playbackRate = 2.0;
        video.play().catch(() => {});
      });
    }

    return () => {
      hls?.destroy();
    };
  }, []);

  /* ─── Cycling roles every 2s ─── */
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  /* ─── GSAP Entrance Timeline ─── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.name-reveal',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.1 }
      );

      tl.fromTo(
        '.blur-in',
        { opacity: 0, filter: 'blur(10px)', y: 20 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          duration: 0.9,
          stagger: 0.08,
        },
        0.35
      );

      tl.fromTo(
        '.scroll-indicator',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.7 },
        1.1
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2"
        />
        {/* Base dark overlay */}
        <div className="absolute inset-0 bg-black/45" />
        {/* Top gradient for navbar legibility */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-bg/80 via-bg/30 to-transparent" />
        {/* Subtle vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 45%, transparent 0%, rgba(0,0,0,0.35) 100%)',
          }}
        />
      </div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-t from-bg via-bg/60 to-transparent z-[5] pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pb-16 md:pb-20">
        <p className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-5 md:mb-7">
          Collection &apos;26
        </p>

        <h1 className="name-reveal text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.92] tracking-tight text-text-primary mb-5 md:mb-7">
          Gudavalli Teja
        </h1>

        {/* Role line — fixed width via invisible widest word to prevent layout shift */}
        <p className="blur-in text-base md:text-lg text-muted mb-4 md:mb-5">
          {getArticle(roles[roleIndex])}{' '}
          <span className="relative inline-grid text-center align-bottom">
            {/* Invisible sizer — widest role sets column width */}
            <span
              className="invisible col-start-1 row-start-1 font-display italic text-text-primary whitespace-nowrap"
              aria-hidden="true"
            >
              Full Stack Developer
            </span>
            {roles.map((role, i) => (
              <span
                key={role}
                className={`col-start-1 row-start-1 font-display italic text-text-primary whitespace-nowrap transition-opacity duration-300 ${
                  i === roleIndex ? 'opacity-100 animate-role-fade-in' : 'opacity-0'
                }`}
                aria-hidden={i !== roleIndex}
              >
                {role}
              </span>
            ))}
          </span>{' '}
          based in Hyderabad.
        </p>

        <p className="blur-in text-sm md:text-base text-muted/90 max-w-xl mx-auto mb-8 md:mb-10 leading-relaxed">
          Building intelligent systems and crafting seamless digital experiences
          <span className="hidden md:inline">
            <br />
          </span>{' '}
          — from AI-powered backends to polished user interfaces.
        </p>

        <div className="blur-in hero-cta-group">
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative hero-btn-solid"
          >
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            <span className="relative z-10">See Works</span>
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative hero-btn-outline"
          >
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            <span className="relative z-10 bg-bg/80 backdrop-blur-sm rounded-full px-[30px] py-[13px] -mx-[30px] -my-[13px]">
              Reach out...
            </span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator — separate from blur-in to avoid duplicate ghosting */}
      <div
        className="scroll-indicator absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5 pointer-events-none opacity-0"
        aria-hidden="true"
      >
        <span className="text-[10px] md:text-xs text-muted uppercase tracking-[0.2em]">
          Scroll
        </span>
        <div className="relative w-px h-8 md:h-10 bg-stroke overflow-hidden">
          <div className="absolute w-full h-3 accent-gradient animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
