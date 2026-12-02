import { useContent } from '../lib/contentContext';
import { ArrowRightIcon, ClockIcon, MapPinIcon } from './Icons';

export function LocationSection() {
  const { clinic, pages } = useContent();

  return (
    <section id="location" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-flame-600">{pages.location.eyebrow}</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-tight text-pine-950 md:text-5xl">{pages.location.title}</h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.5fr]">
          <div className="space-y-5">
            <div className="rounded-3xl border border-sand-200 bg-sand/60 p-7">
              <h3 className="flex items-center gap-2.5 font-display text-xl font-semibold text-pine-950">
                <MapPinIcon className="size-5 text-flame-600" /> Address
              </h3>
              <address className="mt-4 not-italic leading-relaxed text-ink/90">
                {clinic.addressLines.map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </address>
              {clinic.email && (
                <a href={`mailto:${clinic.email}`} className="mt-4 block font-semibold text-pine-700 hover:text-flame-600">
                  {clinic.email}
                </a>
              )}
              <p className="mt-4 font-telugu text-sm leading-relaxed text-muted">{clinic.teluguAddress}</p>
              <a
                href={clinic.mapLink}
                target="_blank"
                rel="noreferrer"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-pine-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-pine-700"
              >
                {pages.location.directionsButton}
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <div className="rounded-3xl border border-sand-200 bg-sand/60 p-7">
              <h3 className="flex items-center gap-2.5 font-display text-xl font-semibold text-pine-950">
                <ClockIcon className="size-5 text-flame-600" /> Timings
              </h3>
              <dl className="mt-4 divide-y divide-sand-200">
                {clinic.hours.map((row, idx) => (
                  <div key={idx} className="flex justify-between gap-4 py-3">
                    <dt className="font-semibold">{row.days}</dt>
                    <dd className="text-right text-muted">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {clinic.otherLocations?.length > 0 && (
              <div className="rounded-3xl border border-sand-200 bg-sand/60 p-7">
                <h3 className="flex items-center gap-2.5 font-display text-xl font-semibold text-pine-950">
                  <MapPinIcon className="size-5 text-flame-600" /> {pages.location.otherHeading}
                </h3>
                <ul className="mt-4 divide-y divide-sand-200">
                  {clinic.otherLocations.map((loc, idx) => (
                    <li key={idx} className="flex items-center justify-between gap-4 py-3">
                      <span>
                        <span className="block font-semibold">{loc.name}</span>
                        <span className="text-sm text-muted">{loc.area}</span>
                      </span>
                      {loc.mapLink && (
                        <a
                          href={loc.mapLink}
                          target="_blank"
                          rel="noreferrer"
                          className="shrink-0 text-sm font-bold text-pine-700 underline underline-offset-4 hover:text-flame-600"
                        >
                          Map
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-muted">{pages.location.otherNote}</p>
              </div>
            )}
          </div>

          <div className="min-h-[24rem] overflow-hidden rounded-3xl border border-sand-200 bg-sand">
            <iframe
              title={`Map showing ${clinic.name} ${clinic.suffix}`}
              src={clinic.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full min-h-[24rem] border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
