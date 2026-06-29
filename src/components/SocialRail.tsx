import { socialLinks } from '../data';

const items = [
/*
  {
    key: 'resume',
    label: 'Resume',
    href: socialLinks.resume,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <rect x="2.5" y="1.5" width="9" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M5 5.5h6M5 8h6M5 10.5h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  */
  {
    key: 'github',
    label: 'GitHub',
    href: socialLinks.github,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M8 0.5C3.86 0.5 0.5 3.86 0.5 8c0 3.31 2.15 6.12 5.12 7.11.37.07.51-.16.51-.36v-1.26c-2.08.45-2.52-.99-2.52-.99-.34-.87-.84-1.1-.84-1.1-.68-.47.05-.46.05-.46.75.05 1.15.77 1.15.77.67 1.14 1.75.81 2.18.62.07-.48.26-.81.47-1-1.66-.19-3.4-.83-3.4-3.7 0-.82.29-1.49.77-2.01-.08-.19-.33-.95.07-1.98 0 0 .63-.2 2.06.77a7.18 7.18 0 013.74 0c1.43-.97 2.06-.77 2.06-.77.4 1.03.15 1.79.07 1.98.48.52.77 1.19.77 2.01 0 2.88-1.75 3.51-3.42 3.7.27.23.51.69.51 1.39v2.06c0 .2.13.43.51.36A7.51 7.51 0 0015.5 8c0-4.14-3.36-7.5-7.5-7.5z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    href: socialLinks.linkedin,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <rect x="0.75" y="0.75" width="14.5" height="14.5" rx="2.25" stroke="currentColor" strokeWidth="1.2" />
        <path d="M4 6.5v5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="4" cy="4.5" r="0.85" fill="currentColor" />
        <path d="M7.5 11.5V9a1.5 1.5 0 013 0v2.5M7.5 8v-.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    key: 'email',
    label: 'Gmail',
    href: socialLinks.email,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <rect x="1" y="3.5" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M1.5 4.5L8 9l6.5-4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function SocialRail() {
  return (
    <>
      {/* ── Desktop: fixed left vertical rail ── */}
      <aside
        className="fixed left-4 xl:left-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-0"
        aria-label="Social links"
      >
        {/* Top accent line */}
        <div className="w-px h-10 accent-gradient opacity-60 mb-4" />

        <div className="flex flex-col gap-5">
          {items.map(({ key, label, href, icon }) => (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-0 cursor-pointer"
              aria-label={label}
            >
              {/* Icon */}
              <span
                className="relative z-10 flex items-center justify-center w-8 h-8 rounded-lg text-muted/50 transition-all duration-300 group-hover:text-text-primary group-hover:drop-shadow-[0_0_8px_rgba(137,170,204,0.7)]"
              >
                {icon}
              </span>

              {/* Label slides out to the right */}
              <span
                className="absolute left-10 whitespace-nowrap text-[10px] uppercase tracking-[0.22em] font-medium text-muted/0 group-hover:text-muted/90 transition-all duration-300 translate-x-[-6px] group-hover:translate-x-0 pointer-events-none select-none"
              >
                {label}
              </span>
            </a>
          ))}
        </div>

        {/* Bottom accent line */}
        <div className="w-px h-10 accent-gradient opacity-60 mt-4" />
      </aside>

      {/* ── Mobile: fixed bottom glass pill ── */}
      <nav
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 xl:hidden flex items-center gap-1 px-4 py-2.5 rounded-full glass border border-stroke/60 shadow-lg shadow-black/30"
        aria-label="Social links"
      >
        {items.map(({ key, label, href, icon }) => (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-9 h-9 rounded-lg text-muted/60 hover:text-text-primary transition-colors duration-200"
            aria-label={label}
          >
            {icon}
          </a>
        ))}
      </nav>
    </>
  );
}
