import { Link, Navigate, useParams } from 'react-router-dom';
import { resolveAsset, useContent } from '../lib/contentContext';
import { ArrowRightIcon, CheckIcon, Eyebrow, Reveal } from '../components/Icons';
import { CtaBanner, PageHero, ServiceCard } from '../components/Layout';

export function ServiceDetailPage() {
  const { pages, services } = useContent();
  const text = pages.services;
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) return <Navigate to="/services" replace />;

  const others = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={text.eyebrow} telugu={service.telugu} title={service.title} text={service.summary} image={service.image} />
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <p className="font-display text-2xl leading-relaxed text-pine-950 md:text-3xl">{service.intro}</p>
            <img src={resolveAsset(service.image)} alt="" loading="lazy" className="mt-10 aspect-[16/10] w-full rounded-[2rem] object-cover" />
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.1} className="rounded-[2rem] bg-white p-8 ring-1 ring-sand-200">
              <Eyebrow>{text.problemsHeading}</Eyebrow>
              <ul className="mt-5 divide-y divide-sand-200">
                {service.items.map((item, idx) => (
                  <li key={idx} className="flex gap-3 py-3.5 text-lg font-medium">
                    <CheckIcon className="mt-1 size-5 shrink-0 text-pine-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2} className="rounded-[2rem] bg-pine-900 p-8 text-white">
              <Eyebrow light>{text.careHeading}</Eyebrow>
              <ul className="mt-5 space-y-4">
                {service.care.map((item, idx) => (
                  <li key={idx} className="flex items-baseline gap-4 text-lg font-medium">
                    <span className="font-display text-flame">{String(idx + 1).padStart(2, '0')}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-display text-3xl font-medium tracking-tight text-pine-950 md:text-5xl">{text.othersHeading}</h2>
            <Link to="/services" className="group inline-flex items-center gap-2 font-bold text-pine-700">
              {text.othersLink}
              <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other, idx) => (
              <ServiceCard key={other.slug} service={other} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
