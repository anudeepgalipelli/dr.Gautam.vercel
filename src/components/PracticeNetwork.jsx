import { useEffect, useState } from 'react';
import { useContent } from '../lib/contentContext';
import { ArrowRightIcon, ClockIcon, MapPinIcon, Reveal, SectionPill, Spirograph } from './Icons';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getKolkataNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type)?.value;
  return {
    day: DAYS.indexOf(get('weekday')),
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  };
}

const toMinutes = (hhmm) => {
  const [h, m] = String(hhmm).split(':').map(Number);
  return h * 60 + (m || 0);
};

function formatTime12(hhmm) {
  const total = toMinutes(hhmm);
  const h = Math.floor(total / 60);
  const m = total % 60;
  const ampm = h >= 12 ? 'PM' : 'AM';
  return `${((h + 11) % 12) + 1}${m ? `:${String(m).padStart(2, '0')}` : ''} ${ampm}`;
}

function parseDays(daysStr = 'Mon – Sat') {
  const findDay = (s) => DAYS.findIndex((d) => s.trim().toLowerCase().startsWith(d.toLowerCase()));
  const result = new Set();
  for (const part of String(daysStr).split(',')) {
    const [startStr, endStr] = part.split(/\s*(?:–|-|to)\s*/);
    const start = findDay(startStr || '');
    const end = endStr ? findDay(endStr) : start;
    if (start < 0 || end < 0) continue;
    for (let d = start; ; d = (d + 1) % 7) {
      result.add(d);
      if (d === end) break;
    }
  }
  return [...result];
}

const normalizeSlots = (slots = []) => slots.filter((s) => s?.from && s?.to).map((s) => [s.from, s.to]);

function getOpenStatus(loc, now = getKolkataNow()) {
  const activeDays = parseDays(loc.days);
  const ranges = normalizeSlots(loc.slots).map(([from, to]) => [toMinutes(from), toMinutes(to), from]);
  if (!ranges.length) return null;

  if (activeDays.includes(now.day)) {
    for (const [start, end] of ranges) {
      if (now.minutes >= start && now.minutes < end) {
        const until = formatTime12(`${Math.floor(end / 60)}:${end % 60}`);
        return end - now.minutes <= 30 ? { open: true, label: `Closing soon · until ${until}` } : { open: true, label: `Open now · until ${until}` };
      }
    }
    const nextToday = ranges.find(([start]) => start > now.minutes);
    if (nextToday) {
      return { open: false, label: `Opens today at ${formatTime12(nextToday[2])}` };
    }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = (now.day + offset) % 7;
    if (activeDays.includes(nextDay)) {
      return { open: false, label: `Opens ${offset === 1 ? 'tomorrow' : DAYS[nextDay]} at ${formatTime12(ranges[0][2])}` };
    }
  }
  return null;
}

function OpenBadge({ location, now, light = false }) {
  const status = getOpenStatus(location, now);
  if (!status) return null;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${
        status.open ? 'bg-emerald-100 text-emerald-800' : light ? 'bg-white/10 text-pine-100' : 'bg-sand-200/70 text-ink/70'
      }`}
    >
      <span className="relative flex size-2">
        {status.open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />}
        <span className={`relative inline-flex size-2 rounded-full ${status.open ? 'bg-emerald-500' : 'bg-current opacity-50'}`} />
      </span>
      {status.label}
    </span>
  );
}

const formatSlots = (slots) => slots.map(([from, to]) => `${formatTime12(from)} – ${formatTime12(to)}`).join(' & ');

export function PracticeNetwork() {
  const { network, pages } = useContent();
  const text = pages.network;
  const [now, setNow] = useState(getKolkataNow);

  useEffect(() => {
    const timer = setInterval(() => setNow(getKolkataNow()), 60000);
    return () => clearInterval(timer);
  }, []);

  if (!network?.current?.length) return null;

  return (
    <section className="relative overflow-hidden bg-sand py-20 md:py-28">
      <Spirograph className="-right-56 top-0 size-[40rem]" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <SectionPill>{text.pill}</SectionPill>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-pine-950 md:text-6xl">
            {text.title} <span className="italic text-flame-600">{text.accent}</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{text.text}</p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {network.current.map((loc, idx) => (
            <Reveal key={idx} delay={idx * 0.08}>
              <article className="flex h-full flex-col rounded-[1.75rem] bg-white p-7 ring-1 ring-sand-200">
                <OpenBadge location={loc} now={now} />
                <h3 className="mt-5 font-display text-2xl font-semibold text-pine-950">{loc.name}</h3>
                <p className="mt-1 flex items-center gap-2 text-muted">
                  <MapPinIcon className="size-4 text-flame-600" /> {loc.area}
                </p>
                <p className="mt-5 flex flex-1 items-start gap-2 text-[15px] leading-relaxed text-ink/85">
                  <ClockIcon className="mt-0.5 size-4 shrink-0 text-flame-600" />
                  <span>
                    {loc.days} · {formatSlots(normalizeSlots(loc.slots))}
                  </span>
                </p>
                {loc.mapLink && (
                  <a
                    href={loc.mapLink}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-6 inline-flex items-center gap-2 self-start rounded-full bg-pine-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-pine-700"
                  >
                    {text.directions}
                    <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-4 text-sm text-muted">{text.note}</p>

        {network.previous?.length > 0 && (
          <Reveal className="mt-14 rounded-[1.75rem] border border-sand-200 bg-white/60 p-7 md:p-9">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-flame-600">{text.previousHeading}</p>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
              {network.previous.map((hosp, idx) => (
                <li key={idx} className="text-[15px] leading-snug">
                  <span className="block font-semibold text-pine-950">{hosp.name}</span>
                  <span className="text-sm text-muted">{hosp.area}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}
