import { Link } from 'react-router-dom';
import { useContent } from '../lib/contentContext';
import { FaqAccordion, HeartbeatDivider, Reveal, SectionPill, Spirograph } from '../components/Icons';
import { CtaBanner, PageHero } from '../components/Layout';

export function PatientGuidePage() {
  const { faqs, pages, tips } = useContent();
  const text = pages.guide;

  return (
    <>
      <PageHero eyebrow={text.eyebrow} title={text.title} text={text.text} image={text.image} />

      <section className="bg-soft relative overflow-hidden py-20 md:py-28">
        <Spirograph className="-right-56 top-0 size-[40rem]" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionPill>{text.tipsPill}</SectionPill>
            <h2 className="mt-5 max-w-2xl font-display text-4xl font-medium tracking-tight text-pine-950 md:text-5xl">{text.tipsTitle}</h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {tips.map((tip, idx) => (
              <Reveal key={idx} delay={(idx % 2) * 0.08}>
                <article className="h-full rounded-[1.75rem] bg-white p-8 ring-1 ring-sand-200">
                  <span className="rounded-full bg-pine-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pine-700">{tip.tag}</span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-pine-950">{tip.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted">{tip.text}</p>
                  <Link
                    to={`/services/${tip.slug}`}
                    className="mt-6 inline-block font-bold text-pine-700 underline decoration-2 underline-offset-4 hover:text-flame-600"
                  >
                    {text.tipLink}
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HeartbeatDivider className="bg-white" />

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Reveal className="text-center">
            <SectionPill>{text.faqPill}</SectionPill>
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-pine-950 md:text-5xl">{text.faqTitle}</h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
