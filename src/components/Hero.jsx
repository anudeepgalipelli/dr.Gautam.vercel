import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { resolveAsset, useContent } from '../lib/contentContext';
import { ArrowRightIcon, CheckIcon, ClockIcon, EASE, PhoneIcon, ServiceIcons, Spirograph } from './Icons';

const STORY_MS = 4200;
const PULSE_PATH = 'L4 0 L6 -2 L8 0 L10 0 L11 2 L13 -14 L15 6 L16 0 L19 0 L22 -4 L25 0';

function buildEcgPath(y, start, end) {
  let d = `M${start} ${y}`;
  for (let x = start; x + 25 <= end; x += 31) {
    d += ` ${PULSE_PATH.replace(/L(-?[\d.]+) (-?[\d.]+)/g, (_, dx, dy) => `L${x + Number(dx)} ${y + Number(dy)}`)} L${x + 31} ${y}`;
  }
  return d;
}

function EcgTrace({ y = 78 }) {
  return (
    <motion.path
      d={buildEcgPath(y, 0, 100)}
      fill="none"
      stroke="#ffd27a"
      strokeLinecap="round"
      filter="url(#story-glow)"
      strokeWidth={0.8}
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: [0, 1, 1], opacity: [0.95, 0.95, 0] }}
      transition={{ duration: 3, ease: 'easeInOut', times: [0, 0.75, 1], delay: 0.4, repeat: Infinity, repeatDelay: 0.2 }}
    />
  );
}

const SCENE_OVERLAYS = [
  { Overlay: () => <EcgTrace y={66} />, origin: '55% 60%' },
  { Overlay: () => <EcgTrace y={66} />, origin: '60% 45%' },
  { Overlay: () => <EcgTrace y={66} />, origin: '45% 45%' },
  { Overlay: () => <EcgTrace y={66} />, origin: '45% 40%' },
];

function HeroStoryCircle({ scenes }) {
  const list = scenes.length ? scenes : [{ image: '', caption: '' }];
  const [idx, setIdx] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || list.length < 2) return;
    const timer = setInterval(() => setIdx((i) => (i + 1) % list.length), STORY_MS);
    return () => clearInterval(timer);
  }, [reduced, list.length]);

  const active = idx % list.length;
  const { image, caption } = list[active];
  const { Overlay, origin } = SCENE_OVERLAYS[active] || { Overlay: () => null, origin: '50% 50%' };

  return (
    <div
      role="img"
      aria-label={`Photographs: ${list.map((s) => s.caption).join(', ')}`}
      className="relative mx-auto aspect-square w-[76%] rounded-full bg-gradient-to-b from-pine-500 to-[#0d3b8c] p-1.5 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.75)] ring-4 ring-white/85"
    >
      <div className="relative size-full overflow-hidden rounded-full bg-pine-950">
        <AnimatePresence>
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
          >
            <motion.img
              src={resolveAsset(image)}
              alt=""
              className="size-full object-cover"
              style={{ transformOrigin: origin }}
              initial={{ scale: 1.02 }}
              animate={{ scale: reduced ? 1.02 : 1.16 }}
              transition={{ duration: 5.4, ease: 'linear' }}
            />
            <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full">
              <defs>
                <filter id="story-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="0.7" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {!reduced && <Overlay />}
            </svg>
          </motion.div>
        </AnimatePresence>

        <div aria-hidden="true" className="absolute inset-0 rounded-full shadow-[inset_0_0_60px_rgba(6,43,45,0.55)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-pine-950 via-pine-950/75 to-transparent" />

        <div className="absolute inset-x-0 bottom-[9%] text-center">
          <div className="h-8 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={active}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="font-display text-xl font-semibold text-white md:text-2xl"
              >
                {caption}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="mt-3 flex justify-center gap-1.5">
            {list.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 overflow-hidden rounded-full transition-all duration-500 ${i === active ? 'w-8 bg-white/30' : 'w-1.5 bg-white/40'}`}
              >
                {i === active && !reduced && (
                  <motion.span
                    key={active}
                    className="block h-full rounded-full bg-[#ffc04d]"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: STORY_MS / 1000, ease: 'linear' }}
                  />
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const FLOATING_BADGES = [
  ['diabetes-thyroid', 'left-[1%] top-[10%]', '0s'],
  ['asthma-copd', 'right-[1%] top-[46%]', '1.2s'],
  ['bp-lifestyle', 'left-[-3%] top-[48%]', '2.1s'],
  ['complex-care', 'left-[14%] top-[-7%]', '0.6s'],
];

function HeroWaveCanvas({ still }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let rafId;
    let w = 0;
    let h = 0;
    const waves = [
      { amp: 0.3, freq: 1.6, speed: 0.55, color: 'rgba(242,165,22,0.95)', width: 2.2 },
      { amp: 0.22, freq: 2.4, speed: -0.4, color: 'rgba(29,143,179,0.8)', width: 1.6 },
      { amp: 0.16, freq: 3.4, speed: 0.8, color: 'rgba(191,224,236,0.45)', width: 1.2 },
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (ms) => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const wave of waves) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const p = x / w;
          const env = Math.sin(p * Math.PI) ** 1.5;
          const y = h / 2 + Math.sin(p * Math.PI * 2 * wave.freq + t * wave.speed * 2) * Math.sin(p * 9 + t * wave.speed) * wave.amp * h * env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = wave.width;
        ctx.stroke();
      }
      if (!still) {
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    draw(1200);
    if (!still) rafId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [still]);

  return <canvas ref={ref} aria-hidden="true" className="h-24 w-full md:h-32" />;
}

function RotatingWord({ words }) {
  const [idx, setIdx] = useState(0);
  const reduced = useReducedMotion();
  const list = words.length ? words : [''];
  const longest = list.reduce((a, b) => (b.length > a.length ? b : a), '');

  useEffect(() => {
    if (reduced || list.length < 2) return;
    const timer = setInterval(() => setIdx((i) => (i + 1) % list.length), 2400);
    return () => clearInterval(timer);
  }, [reduced, list.length]);

  return (
    <span className="relative inline-flex h-[1.12em] overflow-hidden align-bottom">
      <span className="invisible">{longest}.</span>
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={idx}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="absolute left-0 top-0 bg-gradient-to-r from-flame to-[#ffc38a] bg-clip-text italic text-transparent"
        >
          {list[idx % list.length]}.
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function RevealLine({ children, delay }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span className="block" initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ duration: 1, ease: EASE, delay }}>
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const { clinic, doctor, pages } = useContent();
  const hero = pages.hero;
  const [introBefore, introAfter = ''] = hero.intro.split('{doctor}');
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 18 });

  const circleX = useTransform(smoothX, (v) => v * -14);
  const circleY = useTransform(smoothY, (v) => v * -14);
  const hoursX = useTransform(smoothX, (v) => v * -34);
  const hoursY = useTransform(smoothY, (v) => v * -34);
  const iconsX = useTransform(smoothX, (v) => v * 44);
  const iconsY = useTransform(smoothY, (v) => v * 44);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const leftY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const leftOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  const handleMouseMove = (e) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  });

  return (
    <section ref={sectionRef} onMouseMove={handleMouseMove} className="relative isolate overflow-hidden bg-pine-950 text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="aurora-a absolute -left-[10%] -top-[20%] size-[46rem] rounded-full bg-pine-700/50 blur-[120px]" />
        <div className="aurora-b absolute -right-[12%] top-[10%] size-[40rem] rounded-full bg-[#0d3b8c]/50 blur-[130px]" />
        <div className="aurora-a absolute bottom-[-30%] left-[30%] size-[34rem] rounded-full bg-flame/15 blur-[130px]" />
        <div className="hero-grid absolute inset-0" />
        <Spirograph tone="light" className="-left-40 bottom-[-12rem] size-[34rem]" />
        <Spirograph tone="light" className="-right-32 -top-40 size-[30rem]" />
      </div>

      <div className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-14 px-5 pb-56 pt-32 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pb-60 lg:pt-32">
        <motion.div style={reduced ? undefined : { y: leftY, opacity: leftOpacity }}>
          <motion.p
            {...fadeUp(0.1)}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[13px] font-semibold tracking-wide text-pine-100 backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-flame opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-flame" />
            </span>
            {hero.badge}
          </motion.p>

          <h1 className="mt-7 font-display text-[2.9rem] font-medium leading-[1.02] tracking-[-0.02em] sm:text-7xl xl:text-[5.4rem]">
            <RevealLine delay={0.2}>{hero.line1}</RevealLine>
            <RevealLine delay={0.32}>{hero.line2}</RevealLine>
            <RevealLine delay={0.44}>
              <RotatingWord words={hero.rotatingWords} />
            </RevealLine>
          </h1>

          <motion.p {...fadeUp(0.75)} className="mt-7 max-w-xl text-lg leading-relaxed text-pine-100/85">
            {introBefore}
            {hero.intro.includes('{doctor}') && <span className="font-semibold text-white">{doctor.name}</span>}
            {introAfter}
          </motion.p>

          <motion.div {...fadeUp(0.9)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-flame px-8 py-4 text-base font-bold text-white shadow-[0_18px_50px_-12px_rgba(242,165,22,0.7)] transition-transform duration-300 hover:scale-[1.03]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">{hero.bookButton}</span>
              <ArrowRightIcon className="relative size-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={clinic.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-8 py-4 text-base font-bold text-white backdrop-blur transition-colors hover:bg-white hover:text-pine-950"
            >
              <PhoneIcon className="size-5" />
              {clinic.phoneDisplay}
            </a>
          </motion.div>

          <motion.ul {...fadeUp(1.05)} className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-pine-100/90">
            {hero.trust.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-flame text-white">
                  <CheckIcon className="size-3" />
                </span>
                {item}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div style={reduced ? undefined : { y: rightY }} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
            {[0, 1.6, 3.2].map((delay) => (
              <span key={delay} style={{ animationDelay: `${delay}s` }} className="ring-pulse absolute aspect-square w-full rounded-full border border-pine-200/40" />
            ))}
          </div>

          <motion.div
            style={{ x: circleX, y: circleY }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
          >
            <HeroStoryCircle scenes={hero.storyScenes} />
          </motion.div>

          <motion.div aria-hidden="true" style={{ x: iconsX, y: iconsY }} className="absolute inset-0">
            {FLOATING_BADGES.map(([key, pos, delay], idx) => {
              const Icon = ServiceIcons[key];
              return (
                <motion.span
                  key={key}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 1.2 + idx * 0.12 }}
                  className={`absolute ${pos}`}
                >
                  <span style={{ animationDelay: delay }} className="float-y grid size-12 place-items-center rounded-2xl border border-white/20 bg-white/10 text-pine-100 backdrop-blur-md">
                    <Icon className="size-6" />
                  </span>
                </motion.span>
              );
            })}
          </motion.div>

          <motion.div style={{ x: hoursX, y: hoursY }} className="absolute -right-1 -top-8 sm:-right-2 lg:-top-6">
            <motion.div
              initial={{ opacity: 0, y: -30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 1.3 }}
              className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-pine-950 shadow-2xl"
            >
              <span className="grid size-10 place-items-center rounded-full bg-pine-100 text-pine-700">
                <ClockIcon className="size-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-muted">{hero.hoursDays}</span>
                <span className="block font-bold">{hero.hoursTime}</span>
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 1.5 }}
            className="absolute -bottom-8 right-0 hidden size-32 place-items-center sm:grid"
          >
            <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0" aria-hidden="true">
              <defs>
                <path id="hero-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text className="fill-white text-[10.5px] font-bold uppercase tracking-[0.2em]">
                <textPath href="#hero-circle" textLength="282">
                  {hero.badgeRing}
                </textPath>
              </text>
            </svg>
            <span className="grid size-14 place-items-center rounded-full bg-flame font-display text-lg font-semibold">{hero.badgeCenter}</span>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute inset-x-0 bottom-24"
        initial={{ opacity: 0, scaleX: 0.6 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.6 }}
      >
        <HeroWaveCanvas still={reduced} />
      </motion.div>
    </section>
  );
}
