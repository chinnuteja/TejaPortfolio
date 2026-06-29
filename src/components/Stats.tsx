import { motion } from 'framer-motion';
import { projects } from '../data';

const stats = [
  {
    value: String(projects.length).padStart(2, '0'),
    label: 'Projects shipped',
  },
  {
    value: '1st',
    label: 'JackHacks x Nvidia',
  },
  {
    value: 'AI · Full-Stack',
    label: 'Since 2024',
    compact: true,
  },
];

export default function Stats() {
  return (
    <section className="bg-bg py-20 md:py-28">
      <div className="container-layout">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="relative group text-center p-8 md:p-10 rounded-3xl bg-surface/30 border border-stroke hover:border-stroke transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: '-50px' }}
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#4E85BF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                <p
                  className={`font-display text-text-primary mb-3 ${
                    stat.compact
                      ? 'text-3xl md:text-4xl lg:text-5xl'
                      : 'text-5xl md:text-6xl lg:text-7xl'
                  }`}
                >
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm text-muted uppercase tracking-[0.2em]">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
