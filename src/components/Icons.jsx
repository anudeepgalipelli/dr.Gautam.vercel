import { useEffect, useRef, useState } from 'react';
import { animate, AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';

export const EASE = [0.16, 1, 0.3, 1];

const baseSvgProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
  'aria-hidden': true,
};

export const PhoneIcon = (props) => (
  <svg {...baseSvgProps} {...props}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);

export const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8.9-.3.2-.5 0a6.5 6.5 0 0 1-1.9-1.2 7.2 7.2 0 0 1-1.3-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.4a.5.5 0 0 0 0-.4c0-.1-.5-1.3-.7-1.8s-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2 4.7 4.7 0 0 0 1 2.5 10.8 10.8 0 0 0 4.1 3.6c.6.3 1 .4 1.4.5a3.3 3.3 0 0 0 1.5.1 2.5 2.5 0 0 0 1.6-1.1 2 2 0 0 0 .1-1.1c0-.1-.2-.2-.4-.3Z" />
  </svg>
);

export const MapPinIcon = (props) => (
  <svg {...baseSvgProps} {...props}>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export const ClockIcon = (props) => (
  <svg {...baseSvgProps} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const CheckIcon = (props) => (
  <svg {...baseSvgProps} strokeWidth={2.2} {...props}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const ArrowRightIcon = (props) => (
  <svg {...baseSvgProps} {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const MenuIcon = (props) => (
  <svg {...baseSvgProps} {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = (props) => (
  <svg {...baseSvgProps} {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const ChevronIcon = ({ flip, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    className={`size-6 ${flip ? 'rotate-180' : ''}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M15 6l-6 6 6 6" />
  </svg>
);

export const ServiceIcons = {
  'diabetes-thyroid': (props) => (
    <svg {...baseSvgProps} {...props}>
      <path d="M12 3s-6 6.5-6 11a6 6 0 0 0 12 0c0-4.5-6-11-6-11Z" />
      <path d="M9.5 14.5A2.5 2.5 0 0 0 12 17" />
    </svg>
  ),
  'bp-lifestyle': (props) => (
    <svg {...baseSvgProps} {...props}>
      <path d="M12 20s-7.5-4.5-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.5 12 20 12 20Z" />
      <path d="M6.5 12.5h3l1.3-2.5 2 4.5 1.3-2h3.4" />
    </svg>
  ),
  'asthma-copd': (props) => (
    <svg {...baseSvgProps} {...props}>
      <path d="M12 3v8M12 11l-2.5 2M12 11l2.5 2" />
      <path d="M8.5 7C5.5 7 4 12.5 4 16.5 4 18.5 5 20 6.8 20 8.8 20 10 18.8 10 16.5V12" />
      <path d="M15.5 7c3 0 4.5 5.5 4.5 9.5 0 2-1 3.5-2.8 3.5-2 0-3.2-1.2-3.2-3.5V12" />
    </svg>
  ),
  'fever-infection': (props) => (
    <svg {...baseSvgProps} {...props}>
      <path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0Z" />
      <path d="M12 17.5V10" />
    </svg>
  ),
  'complex-care': (props) => (
    <svg {...baseSvgProps} {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M20 20l-4.8-4.8M10.5 7.8v5.4M7.8 10.5h5.4" />
    </svg>
  ),
  'geriatric-care': (props) => (
    <svg {...baseSvgProps} {...props}>
      <circle cx="10" cy="4.5" r="1.8" />
      <path d="M10 7.5v5.5l-2.5 7M10 13l3 7M10 9l3.5 2" />
      <path d="M13.5 11h2v9" />
    </svg>
  ),
};

export function Spirograph({ className = '', tone = 'dark' }) {
  const stroke = tone === 'light' ? 'rgba(255,255,255,0.14)' : 'rgba(17,105,107,0.16)';
  const angles = Array.from({ length: 18 }, (_, i) => i * 20);
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className={`spin-slower pointer-events-none absolute ${className}`}
      fill="none"
      stroke={stroke}
      strokeWidth="1"
    >
      {[40, 75, 110, 145, 180].map((r, i) => (
        <circle key={r} cx="200" cy="200" r={r} strokeDasharray={i % 2 ? '2 7' : undefined} />
      ))}
      {angles.map((deg) => (
        <ellipse key={deg} cx="200" cy="105" rx="26" ry="95" transform={`rotate(${deg} 200 200)`} />
      ))}
    </svg>
  );
}

export function HeartbeatDivider({ className = '', color = '#1f9a94' }) {
  const d =
    'M0 30 H180 l14 -6 l12 12 l10 -26 l12 44 l12 -38 l10 20 l12 -6 H420 l16 -4 l12 10 l10 -34 l14 58 l12 -46 l12 22 l10 -6 H760 l14 -6 l12 12 l10 -26 l12 44 l12 -38 l10 20 l12 -6 H1080 l16 -4 l12 10 l10 -30 l14 52 l12 -40 l12 18 l10 -6 H1440';
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" className={`pointer-events-none h-12 w-full ${className}`} fill="none">
      <motion.path
        d={d}
        stroke={color}
        strokeOpacity="0.35"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.4, ease: 'easeInOut' }}
      />
      <path d={d} pathLength="240" className="dash-flow" stroke="#f47b20" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function CountUp({ to, duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduced = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setVal(to);
      return;
    }
    const ctrl = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => ctrl.stop();
  }, [inView, to, duration, reduced]);

  return <span ref={ref}>{val}</span>;
}

export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

export function SectionPill({ children, light = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] ${
        light ? 'bg-white/10 text-pine-100 ring-1 ring-white/15' : 'bg-pine-100 text-pine-700'
      }`}
    >
      <span className="size-1.5 rounded-full bg-flame" />
      {children}
    </span>
  );
}

export function Eyebrow({ children, light = false }) {
  return (
    <p className={`text-sm font-bold uppercase tracking-[0.18em] ${light ? 'text-flame' : 'text-flame-600'}`}>
      {children}
    </p>
  );
}

export function SectionHeading({ pill, title, accent, text, light = false, center = false }) {
  return (
    <Reveal className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <SectionPill light={light}>{pill}</SectionPill>
      <h2 className={`mt-5 font-display text-4xl font-medium tracking-tight md:text-6xl ${light ? 'text-white' : 'text-pine-950'}`}>
        {title} {accent && <span className="italic text-flame-600">{accent}</span>}
      </h2>
      {text && <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-pine-200' : 'text-muted'}`}>{text}</p>}
    </Reveal>
  );
}

export function FaqAccordion({ items }) {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className={`overflow-hidden rounded-2xl bg-white ring-1 transition-shadow duration-300 ${
              isOpen ? 'shadow-[0_20px_50px_-25px_rgba(6,43,45,0.35)] ring-pine-200' : 'ring-sand-200'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-semibold text-pine-950"
            >
              {item.q}
              <span
                className={`grid size-8 shrink-0 place-items-center rounded-full text-xl leading-none transition-all duration-300 ${
                  isOpen ? 'rotate-45 bg-flame text-white' : 'bg-pine-50 text-pine-700'
                }`}
              >
                +
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <p className="px-6 pb-6 leading-relaxed text-muted">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
