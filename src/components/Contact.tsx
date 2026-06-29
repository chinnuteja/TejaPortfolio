import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import Hls from 'hls.js';
import { socialLinks } from '../data';

const HLS_SOURCE = 'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8';

export default function Contact() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // HLS Video Setup (flipped vertically)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });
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
      if (hls) {
        hls.destroy();
      }
    };
  }, []);

  // GSAP Marquee
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -50,
          duration: 40,
          ease: 'none',
          repeat: -1,
        });
      }
    });
    return () => ctx.revert();
  }, []);

  const socialItems = [
    { name: 'GitHub', url: socialLinks.github, icon: '⟁' },
    { name: 'LinkedIn', url: socialLinks.linkedin, icon: '◈' },
    { name: 'Gmail', url: socialLinks.email, icon: '✦' },
  ];

  return (
    <section
      id="contact"
      className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden"
    >
      {/* ─── Background HLS Video (flipped vertically) ─── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1]"
        />
        {/* Heavier overlay for readability */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Top fade from previous section */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-bg to-transparent z-[1]" />

      {/* ─── Marquee ─── */}
      <div className="relative z-10 overflow-hidden py-8 md:py-12 mb-12 md:mb-16">
        <div ref={marqueeRef} className="flex whitespace-nowrap">
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="text-6xl md:text-8xl lg:text-9xl font-display italic mx-4"
              style={{
                WebkitTextStroke: '1px hsla(0, 0%, 100%, 0.15)',
                WebkitTextFillColor: 'transparent',
              }}
            >
              BUILDING THE FUTURE •{' '}
            </span>
          ))}
        </div>
      </div>

      {/* ─── CTA ─── */}
      <div className="relative z-10 container-layout text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true }}
        >
          <p className="text-xs text-muted uppercase tracking-[0.3em] mb-6">
            Get in Touch
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-display italic text-text-primary mb-8">
            Let's build something
            <br />
            <span className="accent-gradient-text">extraordinary</span>
          </h2>

          {/* Email button */}
          <a
            href={socialLinks.email}
            className="group relative inline-flex items-center gap-3 rounded-full text-base md:text-lg px-8 py-4 border border-stroke/50 text-text-primary hover:border-transparent transition-all duration-300 hover:scale-105 mb-16"
          >
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            <span className="relative flex items-center gap-3 bg-bg/80 backdrop-blur-md rounded-full px-8 py-4">
              Say Hello
              <span className="text-muted group-hover:text-text-primary transition-colors">
                ↗
              </span>
            </span>
          </a>
        </motion.div>

        {/* ─── Footer Bar ─── */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Social links */}
            <div className="flex items-center gap-6">
              {socialItems.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted hover:text-text-primary transition-colors duration-200 flex items-center gap-2"
                >
                  <span className="text-xs">{social.icon}</span>
                  {social.name}
                </a>
              ))}
            </div>

            {/* Availability */}
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="text-xs text-muted">
                Available for projects
              </span>
            </div>

            {/* Copyright */}
            <p className="text-xs text-muted/60">
              © {new Date().getFullYear()} Gudavalli Teja
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
