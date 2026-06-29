import { motion } from 'framer-motion';
import { achievements } from '../data';

export default function HackathonWin() {
  const achievement = achievements[0];

  return (
    <section className="bg-bg py-16 md:py-24 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Achievement
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-body font-light text-text-primary">
            Hackathon{' '}
            <span className="font-display italic">spotlight</span>
          </h2>
        </motion.div>

        {/* Achievement Card */}
        <motion.div
          className="relative rounded-3xl border border-stroke overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: '-50px' }}
        >
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#4E85BF]/10 via-surface to-[#89AACC]/5" />
          <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#4E85BF]/5 blur-[100px]" />

          <div className="relative p-8 md:p-12 lg:p-16">
            <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16">
              {/* Left side — Trophy & Title */}
              <div className="flex-1">
                <div className="inline-flex items-center gap-3 mb-6">
                  <span className="text-5xl md:text-6xl">🏆</span>
                  <span className="text-xs text-muted uppercase tracking-[0.3em] bg-stroke/30 px-4 py-2 rounded-full">
                    {achievement.year}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-display italic text-text-primary mb-3">
                  {achievement.title}
                </h3>
                <p className="text-lg md:text-xl text-muted mb-4">
                  {achievement.event}
                </p>
                <p className="text-sm md:text-base text-muted/80 max-w-lg leading-relaxed">
                  {achievement.description}
                </p>
              </div>

              {/* Right side — Stats / Visual */}
              <div className="lg:w-[280px] shrink-0">
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
                  <div className="bg-bg/50 border border-stroke rounded-2xl p-5">
                    <p className="text-3xl md:text-4xl font-display text-text-primary mb-1">
                      1st
                    </p>
                    <p className="text-xs text-muted uppercase tracking-wider">
                      Place
                    </p>
                  </div>
                  <div className="bg-bg/50 border border-stroke rounded-2xl p-5">
                    <p className="text-3xl md:text-4xl font-display text-text-primary mb-1">
                      🌍
                    </p>
                    <p className="text-xs text-muted uppercase tracking-wider">
                      World Wide
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
