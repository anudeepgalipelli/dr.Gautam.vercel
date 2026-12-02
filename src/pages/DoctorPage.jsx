import { resolveAsset, useContent } from '../lib/contentContext';
import { CheckIcon, Eyebrow, Reveal } from '../components/Icons';
import { CtaBanner, PageHero } from '../components/Layout';

export function DoctorPage() {
  const { clinic, doctor, images, pages } = useContent();
  const text = pages.doctor;

  return (
    <>
      <PageHero eyebrow={text.eyebrow} title={doctor.name} text={`${doctor.role} · ${doctor.credentials}`} image={text.image} />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="relative self-start lg:sticky lg:top-32">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2.5rem] bg-gradient-to-b from-pine-500 via-pine-700 to-[#0d3b8c]">
              <div aria-hidden="true" className="bg-dots absolute inset-0 opacity-40 mix-blend-overlay" />
              <div aria-hidden="true" className="absolute left-1/2 top-[18%] size-[70%] -translate-x-1/2 rounded-full bg-white/25 blur-3xl" />
              <img src={resolveAsset(images.doctorCutout)} alt={doctor.name} className="absolute bottom-0 left-[-14%] w-[128%] max-w-none" />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <Eyebrow>{text.bioEyebrow}</Eyebrow>
              <div className="mt-5 space-y-5 font-display text-2xl leading-relaxed text-pine-950 md:text-[1.7rem]">
                {doctor.bio.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-12">
              <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-muted">{text.timelineHeading}</h2>
              <ol className="mt-6 space-y-0 border-l-2 border-pine-200">
                {doctor.timeline.map((item, idx) => (
                  <li key={idx} className="relative pb-8 pl-8 last:pb-0">
                    <span className="absolute -left-[9px] top-1.5 size-4 rounded-full border-4 border-sand bg-flame" />
                    <p className="font-display text-xl font-semibold text-pine-950">{item.title}</p>
                    <p className="mt-1 text-muted">{item.text}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.15} className="mt-12 rounded-[2rem] bg-white p-8 ring-1 ring-sand-200">
              <ul className="space-y-4">
                {doctor.points.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-lg font-semibold">
                    <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-pine-100 text-pine-700">
                      <CheckIcon className="size-3.5" />
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
              {clinic.instagram && (
                <a
                  href={clinic.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-block font-bold text-pine-700 underline decoration-2 underline-offset-4 hover:text-flame-600"
                >
                  {text.instagramLink}
                </a>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
