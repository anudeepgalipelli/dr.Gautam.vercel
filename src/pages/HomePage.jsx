import { Link } from 'react-router-dom';
import { resolveAsset, useContent } from '../lib/contentContext';
import {
  ArrowRightIcon,
  CheckIcon,
  CountUp,
  FaqAccordion,
  HeartbeatDivider,
  Reveal,
  SectionHeading,
  SectionPill,
  Spirograph,
} from '../components/Icons';
import { CtaBanner, ServiceCard } from '../components/Layout';
import { Hero } from '../components/Hero';
import { PracticeNetwork } from '../components/PracticeNetwork';
import { CommunitySection } from '../components/CommunitySection';

const REASON_ICONS = {
  shield: 'M12 3l7 3v5.5c0 4.3-2.9 7.8-7 9.5-4.1-1.7-7-5.2-7-9.5V6l7-3Zm-3 9l2.2 2.2L15.5 10',
  scope: 'M4 20h16M7 20v-3a5 5 0 0 1 5-5h1M10 4l6 3-2.5 5-6-3L10 4Zm6 3l3-1',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0',
  bolt: 'M13 3L5 13.5h6L10 21l8-10.5h-6L13 3Z',
  ear: 'M7 10a5.5 5.5 0 1 1 10.3 2.7c-.9 1.6-2.3 2.1-2.8 3.8-.5 1.9-1.7 3.5-3.8 3.5A3.2 3.2 0 0 1 7.5 17M10 10.5a2.5 2.5 0 1 1 4.2 1.8c-.7.7-1.7.9-1.7 2.2',
  drop: 'M12 3s-6 6.5-6 11a6 6 0 0 0 12 0c0-4.5-6-11-6-11Zm-2.5 11.5A2.5 2.5 0 0 0 12 17',
  heart: 'M12 20s-7.5-4.5-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.5 12 20 12 20Z',
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Zm9.5 3l-4.8-4.8',
  rupee: 'M7 5h10M7 9h10M7 5c4.5 0 6 1.5 6 4s-1.5 4-6 4l7 7',
};

export function HomePage() {
  const { conditions, doctor, facilities, faqs, images, pages, reasons, services, stats, steps, testimonials, tips } = useContent();
  const home = pages.home;

  return (
    <>
      <Hero />

      <section className="relative z-10 -mt-20 px-5 md:px-8">
        <Reveal className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 rounded-[2rem] bg-white px-6 py-9 shadow-[0_30px_80px_-30px_rgba(6,43,45,0.45)] ring-1 ring-sand-200 lg:grid-cols-4 lg:divide-x lg:divide-sand-200">
          {stats.map((stat, idx) => (
            <div key={idx} className="px-4 text-center">
              <p className="font-display text-5xl font-medium text-pine-900 md:text-6xl">
                <CountUp to={stat.value} />
                {stat.suffix}
              </p>
              <p className="mx-auto mt-2 max-w-[13rem] text-xs font-bold uppercase tracking-[0.14em] text-muted">{stat.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <div className="overflow-hidden py-10">
        <div className="marquee flex w-max gap-4 whitespace-nowrap">
          {[...conditions, ...conditions].map((cond, idx) => (
            <span key={idx} className="rounded-full border border-sand-200 bg-white px-5 py-2.5 text-sm font-semibold text-pine-900">
              {cond.name}
            </span>
          ))}
        </div>
      </div>

      <section className="bg-soft relative overflow-hidden pb-20 pt-10 md:pb-28">
        <Spirograph className="-right-48 top-10 size-[38rem]" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading pill={home.servicesPill} title={home.servicesTitle} accent={home.servicesAccent} />
            <Link to="/services" className="group inline-flex shrink-0 items-center gap-2 font-bold text-pine-700">
              {home.servicesLink}
              <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <ServiceCard key={service.slug} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <HeartbeatDivider className="bg-white" />

      <section className="relative overflow-hidden bg-white py-20 md:py-28">
        <Spirograph className="-left-56 bottom-[-10rem] size-[40rem]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2.5rem] bg-gradient-to-b from-pine-500 via-pine-700 to-[#0d3b8c]">
              <div aria-hidden="true" className="bg-dots absolute inset-0 opacity-40 mix-blend-overlay" />
              <div aria-hidden="true" className="absolute left-1/2 top-[18%] size-[70%] -translate-x-1/2 rounded-full bg-white/25 blur-3xl" />
              <img src={resolveAsset(images.doctorCutout)} alt={doctor.name} loading="lazy" className="absolute bottom-0 left-[-14%] w-[128%] max-w-none" />
            </div>

            <div className="float-y absolute -right-3 bottom-36 rounded-2xl bg-white px-5 py-4 shadow-2xl ring-1 ring-sand-200 md:-right-6">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">{home.doctorQualificationsLabel}</p>
              <p className="mt-1 font-display text-lg font-semibold text-pine-950">{doctor.credentials}</p>
            </div>

            <div className="absolute -left-2 bottom-10 rounded-2xl bg-pine-900 px-5 py-4 text-white shadow-2xl md:-left-6">
              <p className="font-display text-lg font-semibold">{doctor.role}</p>
              <p className="text-xs text-pine-200">{home.doctorBadgeNote}</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionPill>{home.doctorPill}</SectionPill>
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-pine-950 md:text-6xl">{doctor.name}</h2>
            <p className="mt-2 text-lg font-semibold text-pine-700">{doctor.role}</p>
            {doctor.bio.map((p, idx) => (
              <p key={idx} className="mt-5 text-lg leading-relaxed text-muted">
                {p}
              </p>
            ))}
            <ul className="mt-8 space-y-3">
              {doctor.points.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-3 font-semibold">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-pine-100 text-pine-700">
                    <CheckIcon className="size-3.5" />
                  </span>
                  {pt}
                </li>
              ))}
            </ul>
            <Link
              to="/doctor"
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-pine-900 px-7 py-4 font-bold text-white transition-colors hover:bg-pine-700"
            >
              {home.doctorButton}
              <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <PracticeNetwork />

      <section className="bg-soft relative overflow-hidden py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading center pill={home.whyPill} title={home.whyTitle} accent={home.whyAccent} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((item, idx) => (
              <Reveal key={idx} delay={(idx % 3) * 0.08}>
                <div className="group h-full rounded-[1.75rem] bg-white p-8 ring-1 ring-sand-200 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-30px_rgba(6,43,45,0.4)]">
                  <span className="grid size-14 place-items-center rounded-2xl bg-pine-50 text-pine-700 transition-colors duration-500 group-hover:bg-flame group-hover:text-white">
                    <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={REASON_ICONS[item.icon] || REASON_ICONS.shield} />
                    </svg>
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-pine-950">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-pine-950 py-20 text-white md:py-28">
        <div aria-hidden="true" className="aurora-b absolute -right-40 -top-40 -z-10 size-[36rem] rounded-full bg-[#0d3b8c]/50 blur-[120px]" />
        <Spirograph tone="light" className="-left-48 top-20 -z-10 size-[36rem]" />
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading light pill={home.visitPill} title={home.visitTitle} accent={home.visitAccent} />
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, idx) => (
              <Reveal
                key={idx}
                as="li"
                delay={idx * 0.1}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-8 backdrop-blur transition-colors duration-500 hover:bg-white/10"
              >
                <span className="font-display text-5xl font-medium text-flame">0{idx + 1}</span>
                <h3 className="mt-6 font-display text-2xl font-semibold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-pine-200">{step.text}</p>
              </Reveal>
            ))}
          </ol>

          <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {facilities.slice(0, 4).map((fac, idx) => (
              <Reveal key={idx} delay={idx * 0.08}>
                <figure className="overflow-hidden rounded-3xl ring-1 ring-white/10">
                  <img src={resolveAsset(fac.image)} alt={fac.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <figcaption className="bg-white/5 px-5 py-4 text-sm font-semibold">{fac.title}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Link to="/facilities" className="group mt-10 inline-flex items-center gap-2 font-bold text-flame hover:text-white">
            {home.visitLink}
            <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-20 md:py-28">
        <Spirograph className="-right-56 -top-32 size-[40rem]" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading center pill={home.conditionsPill} title={home.conditionsTitle} accent={home.conditionsAccent} text={home.conditionsText} />
          <div className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-3">
            {conditions.map((cond, idx) => (
              <Reveal key={idx} delay={(idx % 6) * 0.04}>
                <Link
                  to={`/services/${cond.slug}`}
                  className="inline-block rounded-full border border-sand-200 bg-sand/60 px-5 py-3 font-semibold text-pine-950 transition-all duration-300 hover:-translate-y-0.5 hover:border-pine-900 hover:bg-pine-900 hover:text-white hover:shadow-lg"
                >
                  {cond.name}
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HeartbeatDivider className="bg-white" />

      <section className="bg-soft py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading pill={home.tipsPill} title={home.tipsTitle} accent={home.tipsAccent} />
            <Link to="/patient-guide" className="group inline-flex shrink-0 items-center gap-2 font-bold text-pine-700">
              {home.tipsLink}
              <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {tips.map((tip, idx) => (
              <Reveal key={idx} delay={idx * 0.08}>
                <Link
                  to={`/services/${tip.slug}`}
                  className="group flex h-full flex-col rounded-[1.75rem] bg-white p-7 ring-1 ring-sand-200 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-30px_rgba(6,43,45,0.4)]"
                >
                  <span className="self-start rounded-full bg-pine-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pine-700">
                    {tip.tag}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-pine-950">{tip.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{tip.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-pine-700">
                    {home.tipsCardLink}
                    <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CommunitySection />

      {testimonials?.length > 0 && (
        <section className="relative overflow-hidden bg-pine-950 py-20 text-white md:py-28">
          <div aria-hidden="true" className="aurora-b absolute -left-40 -top-40 size-[36rem] rounded-full bg-pine-700/40 blur-[120px]" />
          <div className="relative mx-auto max-w-7xl px-5 md:px-8">
            <SectionHeading light pill={home.testimonialsPill} title={home.testimonialsTitle} accent={home.testimonialsAccent} text={home.testimonialsText} />
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((item, idx) => (
                <Reveal key={idx} delay={(idx % 3) * 0.08}>
                  <figure className="flex h-full flex-col rounded-[1.75rem] bg-white/[0.06] p-7 ring-1 ring-white/10 backdrop-blur">
                    <p className="text-lg tracking-widest text-flame" aria-label={`${item.rating || 5} out of 5 stars`}>
                      {'★'.repeat(item.rating || 5)}
                    </p>
                    <blockquote className="mt-4 flex-1 leading-relaxed text-pine-100">“{item.text}”</blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-full bg-flame font-bold text-white">{item.name.charAt(0)}</span>
                      <span>
                        <span className="block font-semibold text-white">{item.name}</span>
                        {item.note && <span className="text-sm text-pine-200">{item.note}</span>}
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="relative overflow-hidden bg-white py-20 md:py-28">
        <Spirograph className="-left-56 top-10 size-[40rem]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading pill={home.faqPill} title={home.faqTitle} accent={home.faqAccent} text={home.faqText} />
          <Reveal delay={0.1}>
            <FaqAccordion items={faqs.slice(0, 6)} />
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
