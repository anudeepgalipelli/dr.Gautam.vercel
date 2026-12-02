import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { resolveAsset, useContent } from '../lib/contentContext';
import {
  ArrowRightIcon,
  CloseIcon,
  EASE,
  MenuIcon,
  PhoneIcon,
  ServiceIcons,
  WhatsAppIcon,
} from './Icons';

function useNavItems() {
  const { nav } = useContent().pages;
  return [
    { to: '/', label: nav.home, end: true },
    { to: '/services', label: nav.services },
    { to: '/facilities', label: nav.facilities },
    { to: '/gallery', label: nav.gallery },
    { to: '/doctor', label: nav.doctor },
    { to: '/patient-guide', label: nav.guide },
    { to: '/health-tools', label: nav.tools },
    { to: '/contact', label: nav.contact },
  ];
}

const fabBase = 'size-12 place-items-center rounded-full text-white shadow-lg transition-transform duration-300 hover:scale-110';

function FloatingActions() {
  const { clinic } = useContent();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-5">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="grid size-10 place-items-center rounded-full bg-white text-pine-900 shadow-lg ring-1 ring-sand-200"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {clinic.youtubeChannel && (
        <a href={clinic.youtubeChannel} target="_blank" rel="noreferrer" aria-label="YouTube" className={`${fabBase} hidden bg-[#e62117] sm:grid`}>
          <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
            <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3Z" />
          </svg>
        </a>
      )}

      {clinic.instagram && (
        <a
          href={clinic.instagram}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className={`${fabBase} grid bg-gradient-to-tr from-[#f9a13b] via-[#e1306c] to-[#7b3fc4]`}
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.3" cy="6.7" r="0.8" fill="currentColor" />
          </svg>
        </a>
      )}

      {clinic.whatsapp && (
        <a href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={`${fabBase} relative grid bg-[#1fa855]`}>
          <span className="ring-pulse absolute inset-0 rounded-full border-2 border-[#1fa855]" />
          <WhatsAppIcon className="size-6" />
        </a>
      )}

      <a href={clinic.phoneHref} aria-label={`Call ${clinic.phoneDisplay}`} className={`${fabBase} ${clinic.whatsapp ? 'hidden sm:grid' : 'grid'} bg-flame`}>
        <PhoneIcon className="size-5" />
      </a>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const { clinic, images, pages } = useContent();
  const items = useNavItems();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="mx-auto max-w-7xl rounded-[1.75rem] border border-white/60 bg-white/[0.97] shadow-[0_10px_40px_-12px_rgba(6,43,45,0.35)] backdrop-blur-xl"
      >
        <div className="flex items-center justify-between gap-4 py-2 pl-4 pr-2 md:pl-6">
          <Link to="/" aria-label={`${clinic.name} ${clinic.suffix} – home`}>
            <img src={resolveAsset(images.logo)} alt="" width="720" height="170" className="h-12 w-auto md:h-14" />
          </Link>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
                    isActive ? 'bg-pine-100 text-pine-900' : 'text-ink/75 hover:text-pine-700'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={clinic.phoneHref}
              className="hidden items-center gap-2 rounded-full bg-pine-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-pine-700 sm:flex"
            >
              <PhoneIcon className="size-4" />
              {clinic.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-11 place-items-center rounded-full bg-pine-50 text-pine-900 xl:hidden"
            >
              {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav onClick={() => setOpen(false)} className="border-t border-sand-200 px-4 pb-4 xl:hidden" aria-label="Mobile">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `block border-b border-sand-200 py-3.5 text-base font-semibold ${isActive ? 'text-pine-700' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" className="mt-4 block rounded-full bg-flame px-5 py-3 text-center font-bold text-white">
              {pages.nav.bookButton}
            </Link>
            <a href={clinic.phoneHref} className="mt-2 flex items-center justify-center gap-2 rounded-full bg-pine-900 px-5 py-3 font-bold text-white">
              <PhoneIcon className="size-4" /> Call {clinic.phoneDisplay}
            </a>
          </nav>
        )}
      </motion.div>
    </header>
  );
}

function Footer() {
  const { clinic, images, pages, services } = useContent();
  const items = useNavItems();

  return (
    <footer className="bg-pine-950 pb-12 pt-16 text-pine-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:px-8">
        <div>
          <span className="inline-block rounded-2xl bg-white px-4 py-3">
            <img src={resolveAsset(images.logo)} alt={`${clinic.name} ${clinic.suffix}`} className="h-12 w-auto" />
          </span>
          <p className="mt-5 max-w-xs font-telugu text-sm leading-relaxed">{clinic.teluguTagline}</p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-white">Services</p>
          <ul className="mt-3 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-white">Clinic</p>
          <ul className="mt-3 space-y-2 text-sm">
            {items.slice(1).map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/credits" className="hover:text-white">
                {pages.credits.eyebrow}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-white">Visit</p>
          <p className="mt-3 text-sm leading-relaxed">{pages.footer.visitAddress}</p>
          <p className="mt-2 text-sm">{pages.footer.visitHours}</p>
          <a href={clinic.phoneHref} className="mt-3 block text-lg font-bold text-white hover:text-flame">
            {clinic.phoneDisplay}
          </a>
          {clinic.email && (
            <a href={`mailto:${clinic.email}`} className="mt-1 block text-sm hover:text-white">
              {clinic.email}
            </a>
          )}
          <div className="mt-2 flex gap-5 text-sm font-semibold">
            {clinic.youtubeChannel && (
              <a href={clinic.youtubeChannel} target="_blank" rel="noreferrer" className="hover:text-white">
                YouTube
              </a>
            )}
            {clinic.instagram && (
              <a href={clinic.instagram} target="_blank" rel="noreferrer" className="hover:text-white">
                Instagram
              </a>
            )}
          </div>
        </div>
      </div>

      <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-5 pt-6 text-xs md:px-8">{pages.footer.note}</p>
    </footer>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export function Layout() {
  const { pathname } = useLocation();
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Navbar />
      <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
        <Outlet />
      </motion.main>
      <Footer />
      <FloatingActions />
    </MotionConfig>
  );
}

export function PageHero({ eyebrow, title, text, image, telugu }) {
  return (
    <section className="relative isolate overflow-hidden bg-pine-950 text-white">
      {image && (
        <div className="absolute inset-y-0 right-0 -z-10 w-full overflow-hidden opacity-40 lg:w-[60%] lg:opacity-100">
          <motion.img
            src={resolveAsset(image)}
            alt=""
            initial={{ scale: 1.15, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.6, ease: EASE }}
            className="size-full object-cover"
          />
        </div>
      )}
      <div className="absolute inset-0 -z-10 bg-pine-950/40 lg:bg-transparent lg:bg-gradient-to-r lg:from-pine-950 lg:from-40% lg:via-pine-950/70 lg:via-55% lg:to-pine-950/0" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-pine-950/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-40 md:px-8 md:pb-28 md:pt-52">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.15 }} className="max-w-3xl">
          <div className="flex items-center gap-4">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-flame">{eyebrow}</p>
            {telugu && <span className="font-telugu text-sm font-bold text-pine-200">{telugu}</span>}
          </div>
          <h1 className="mt-4 font-display text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl">{title}</h1>
          {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pine-100/85">{text}</p>}
        </motion.div>
      </div>
    </section>
  );
}

export function ServiceCard({ service, index = 0 }) {
  const Icon = ServiceIcons[service.icon] || ServiceIcons[service.slug] || ServiceIcons['complex-care'];
  const { pages } = useContent();

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: EASE, delay: (index % 3) * 0.08 }}
    >
      <Link
        to={`/services/${service.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-sand-200 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-25px_rgba(6,43,45,0.35)]"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={resolveAsset(service.image)}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-pine-950/70 to-transparent" />
          <span className="absolute bottom-4 left-5 grid size-12 place-items-center rounded-2xl bg-white text-pine-900">
            <Icon className="size-6" />
          </span>
          <span className="absolute bottom-5 right-5 font-telugu text-sm font-bold text-white">{service.telugu}</span>
        </div>
        <div className="flex flex-1 flex-col p-7">
          <h3 className="font-display text-2xl font-semibold text-pine-950">{service.title}</h3>
          <p className="mt-2 flex-1 leading-relaxed text-muted">{service.summary}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-pine-700">
            {pages.services.cardLink}
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function CtaBanner() {
  const { clinic, pages } = useContent();
  const cta = pages.callToAction;

  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, ease: EASE }}
        className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-pine-900 px-7 py-16 text-white md:px-16 md:py-20"
      >
        <div aria-hidden="true" className="aurora-a absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-flame/30 blur-[100px]" />
        <div aria-hidden="true" className="aurora-b absolute -bottom-32 -left-16 -z-10 size-96 rounded-full bg-pine-500/40 blur-[100px]" />
        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-4xl font-medium leading-tight tracking-tight md:text-6xl">{cta.title}</h2>
            <p className="mt-5 max-w-xl text-lg text-pine-100/85">{cta.text}</p>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <a
              href={clinic.phoneHref}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-bold text-pine-950 transition-transform hover:scale-[1.03]"
            >
              <PhoneIcon className="size-5" />
              {clinic.phoneDisplay}
            </a>
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-flame px-8 py-4 text-lg font-bold text-white transition-transform hover:scale-[1.03]"
            >
              {cta.button}
              <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
