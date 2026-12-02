import { useContent } from '../lib/contentContext';
import { Reveal, SectionPill } from './Icons';

const COMMUNITY_ICONS = {
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z',
  kit: 'M4 8h16v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8Zm5-3h6v3H9V5Zm3 6v6m-3-3h6',
  oxygen: 'M9 3h6M10 3v3a5 5 0 0 0-3 4.6V20a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-9.4A5 5 0 0 0 14 6V3M10 14h4',
  hands: 'M12 20s-7.5-4.5-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.5 12 20 12 20Z',
};

export function CommunitySection() {
  const { community, pages } = useContent();
  const text = pages.community;

  if (!community?.items?.length) return null;

  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <SectionPill>{text.pill}</SectionPill>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-pine-950 md:text-6xl">
            {text.title} <span className="italic text-flame-600">{text.accent}</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{text.text}</p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {community.items.map((item, idx) => (
            <Reveal key={idx} delay={idx * 0.08}>
              <div className="h-full rounded-[1.75rem] bg-pine-50 p-7 ring-1 ring-pine-100">
                <span className="grid size-12 place-items-center rounded-2xl bg-pine-900 text-white">
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={COMMUNITY_ICONS[item.icon] || COMMUNITY_ICONS.hands} />
                  </svg>
                </span>
                {item.figure && <p className="mt-5 font-display text-3xl font-semibold text-flame-600">{item.figure}</p>}
                <h3 className="mt-3 font-display text-xl font-semibold text-pine-950">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {community.quote && (
          <Reveal className="relative mt-14 overflow-hidden rounded-[2rem] bg-pine-950 px-8 py-12 text-center text-white md:px-16">
            <span aria-hidden="true" className="absolute left-6 top-0 font-display text-[9rem] leading-none text-flame/30">
              “
            </span>
            <blockquote className="relative mx-auto max-w-3xl font-display text-2xl leading-relaxed md:text-3xl">{community.quote}</blockquote>
            <p className="relative mt-6 text-sm font-bold uppercase tracking-[0.18em] text-flame">— {community.quoteBy}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
