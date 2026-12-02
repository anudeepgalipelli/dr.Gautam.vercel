import { useState } from 'react';
import { resolveAsset, useContent } from '../lib/contentContext';
import { Eyebrow, Reveal } from '../components/Icons';
import { CtaBanner, PageHero } from '../components/Layout';

export function FacilitiesPage() {
  const { clinic, facilities, pages } = useContent();
  const text = pages.facilities;
  const [playing, setPlaying] = useState(false);

  return (
    <>
      <PageHero eyebrow={text.eyebrow} title={text.title} text={text.text} image={text.image} />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal className="max-w-2xl">
            <Eyebrow>{text.sectionEyebrow}</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-pine-950 md:text-5xl">{text.sectionTitle}</h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((item, idx) => (
              <Reveal key={idx} delay={(idx % 3) * 0.08}>
                <figure className="group h-full overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-sand-200">
                  <div className="overflow-hidden">
                    <img
                      src={resolveAsset(item.image)}
                      alt={item.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-7">
                    <h3 className="font-display text-2xl font-semibold text-pine-950">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {clinic.youtubeId && (
        <section className="bg-pine-950 py-20 text-white md:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.4fr_1fr]">
            <Reveal className="relative aspect-video overflow-hidden rounded-[2rem] bg-black ring-1 ring-white/10">
              {playing ? (
                <iframe
                  className="absolute inset-0 size-full"
                  src={`https://www.youtube-nocookie.com/embed/${clinic.youtubeId}?autoplay=1&rel=0`}
                  title={`${clinic.name} ${clinic.suffix} – clinic video`}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 size-full" aria-label="Play the clinic video">
                  <img src={resolveAsset(text.videoImage)} alt="" loading="lazy" className="size-full object-cover opacity-70 transition-opacity group-hover:opacity-90" />
                  <span className="absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-flame shadow-2xl transition-transform duration-300 group-hover:scale-110">
                    <span className="ring-pulse absolute inset-0 rounded-full border-2 border-flame" />
                    <svg viewBox="0 0 24 24" className="ml-1 size-9 fill-white" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </button>
              )}
            </Reveal>

            <Reveal delay={0.1}>
              <Eyebrow light>{text.videoEyebrow}</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-medium tracking-tight md:text-5xl">{text.videoTitle}</h2>
              <p className="mt-5 text-lg leading-relaxed text-pine-200">{text.videoText}</p>
              {clinic.youtubeChannel && (
                <a
                  href={clinic.youtubeChannel}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-block font-bold text-flame underline decoration-2 underline-offset-4 hover:text-white"
                >
                  {text.videoLink}
                </a>
              )}
            </Reveal>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  );
}
