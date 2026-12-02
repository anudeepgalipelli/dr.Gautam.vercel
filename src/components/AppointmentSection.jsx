import { useState } from 'react';
import { API_BASE, resolveAsset, useContent } from '../lib/contentContext';
import { CheckIcon, PhoneIcon, WhatsAppIcon } from './Icons';

const inputClass =
  'mt-2 w-full rounded-xl border border-sand-200 bg-white px-4 py-3.5 text-base text-ink placeholder:text-muted/60 focus:border-pine-500 focus:outline-none focus:ring-2 focus:ring-pine-200';

export function AppointmentSection() {
  const { clinic, pages } = useContent();
  const copy = pages.appointment;
  const concerns = copy.concerns.length ? copy.concerns : ['General consultation'];

  const [form, setForm] = useState({ name: '', phone: '', concern: concerns[0], date: '', website: '' });
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  const today = new Date().toLocaleDateString('en-CA');

  const whatsappUrl = () => {
    const msg = [
      copy.whatsappGreeting,
      `Name: ${form.name.trim()}`,
      `Mobile: ${form.phone.trim()}`,
      `Concern: ${form.concern}`,
      form.date && `Preferred date: ${form.date}`,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(msg)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const digits = form.phone.replace(/\D/g, '').slice(-10);
    if (!form.name.trim()) return setError('Please enter the patient’s name.');
    if (digits.length < 10) return setError('Please enter a 10-digit mobile number.');

    setError('');
    setStatus('sending');

    let res;
    try {
      res = await fetch(`${API_BASE}/api/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    } catch {
      return setStatus('offline');
    }

    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok) return setStatus('sent');
    if (data?.error) {
      setError(data.error);
      return setStatus('idle');
    }
    setStatus('offline');
  };

  const reset = () => {
    setForm({ name: '', phone: '', concern: concerns[0], date: '', website: '' });
    setStatus('idle');
  };

  if (status === 'sent' || status === 'offline') {
    const isSent = status === 'sent';
    return (
      <section id="appointment" className="bg-pine-50 py-20 md:py-28">
        <div className="mx-auto max-w-2xl px-5 text-center md:px-8">
          <span className={`mx-auto grid size-16 place-items-center rounded-full text-white ${isSent ? 'bg-pine-700' : 'bg-flame'}`}>
            {isSent ? <CheckIcon className="size-8" /> : clinic.whatsapp ? <WhatsAppIcon className="size-8" /> : <PhoneIcon className="size-8" />}
          </span>
          <h2 className="mt-6 font-display text-4xl font-semibold tracking-tight text-pine-950">
            {isSent ? copy.successTitle : copy.offlineTitle}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{isSent ? copy.successText : copy.offlineText}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {clinic.whatsapp && (
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1fa855] px-6 py-4 font-bold text-white hover:bg-[#178a45]"
              >
                <WhatsAppIcon className="size-5" />
                {isSent ? copy.whatsappAlso : copy.submitButtonWhatsapp}
              </a>
            )}
            <a
              href={clinic.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-pine-900 px-6 py-4 font-bold text-white hover:bg-pine-700"
            >
              <PhoneIcon className="size-5" /> {clinic.phoneDisplay}
            </a>
          </div>
          <button type="button" onClick={reset} className="mt-6 text-sm font-bold text-pine-700 underline underline-offset-4">
            {copy.anotherButton}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="appointment" className="bg-pine-50 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-flame-600">{copy.eyebrow}</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-pine-950 md:text-5xl">{copy.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{copy.text}</p>
          <a
            href={clinic.phoneHref}
            className="mt-8 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-pine-100 transition-shadow hover:shadow-md"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-pine-900 text-white">
              <PhoneIcon className="size-6" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-muted">{copy.phoneLabel}</span>
              <span className="block font-display text-3xl font-semibold text-pine-950">{clinic.phoneDisplay}</span>
            </span>
          </a>
          {clinic.bookingUrl && (
            <a
              href={clinic.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-flame px-6 py-3 font-bold text-white hover:bg-flame-600"
            >
              {copy.bookOnlineButton}
            </a>
          )}
          <img src={resolveAsset(copy.image)} alt="Doctor consultation" loading="lazy" className="mt-6 hidden aspect-[16/9] w-full rounded-2xl object-cover lg:block" />
        </div>

        <form onSubmit={handleSubmit} noValidate className="relative rounded-3xl bg-white p-6 shadow-xl shadow-pine-950/5 ring-1 ring-pine-100 sm:p-9">
          <label className="block text-sm font-bold">
            Patient name
            <input className={inputClass} value={form.name} onChange={update('name')} autoComplete="name" placeholder="Full name" />
          </label>
          <label className="mt-5 block text-sm font-bold">
            Mobile number
            <input
              className={inputClass}
              value={form.phone}
              onChange={update('phone')}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="10-digit mobile number"
            />
          </label>
          <label className="mt-5 block text-sm font-bold">
            What is the visit for?
            <select className={inputClass} value={form.concern} onChange={update('concern')}>
              {concerns.map((c, idx) => (
                <option key={idx}>{c}</option>
              ))}
            </select>
          </label>
          <label className="mt-5 block text-sm font-bold">
            Preferred date <span className="font-medium text-muted">(optional)</span>
            <input className={inputClass} value={form.date} onChange={update('date')} type="date" min={today} />
          </label>

          <input
            type="text"
            name="website"
            value={form.website}
            onChange={update('website')}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] size-px opacity-0"
          />

          {error && (
            <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-full bg-flame px-6 py-4 text-base font-bold text-white transition-colors hover:bg-flame-600 disabled:opacity-60"
          >
            {status === 'sending' ? copy.sendingButton : copy.submitButton}
          </button>
          <p className="mt-4 text-center text-sm text-muted">{copy.note}</p>
        </form>
      </div>
    </section>
  );
}
