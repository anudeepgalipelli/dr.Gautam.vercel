import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../lib/contentContext';
import { Reveal } from '../components/Icons';
import { CtaBanner, PageHero } from '../components/Layout';

const IDRS_QUESTIONS = [
  {
    key: 'age',
    label: 'Age',
    options: [
      ['Under 35 years', 0],
      ['35 – 49 years', 20],
      ['50 years or above', 30],
    ],
  },
  {
    key: 'waist',
    label: 'Waist (measured at the navel)',
    options: [
      ['Women under 80 cm · Men under 90 cm', 0],
      ['Women 80 – 89 cm · Men 90 – 99 cm', 10],
      ['Women 90 cm or more · Men 100 cm or more', 20],
    ],
  },
  {
    key: 'activity',
    label: 'Physical activity',
    options: [
      ['Regular vigorous exercise or strenuous work', 0],
      ['Regular moderate exercise or moderate work', 10],
      ['Mild exercise or light activity', 20],
      ['No exercise, sitting most of the day', 30],
    ],
  },
  {
    key: 'family',
    label: 'Family history of diabetes',
    options: [
      ['Neither parent has diabetes', 0],
      ['One parent has diabetes', 10],
      ['Both parents have diabetes', 20],
    ],
  },
];

function getIdrsResult(score) {
  if (score >= 60) {
    return {
      tone: 'bg-red-50 text-red-900 ring-red-200',
      bar: 'bg-red-500',
      title: 'High risk',
      text: 'A score of 60 or more means a high chance of having or developing diabetes. Please get a fasting sugar and HbA1c test and consult a doctor soon.',
    };
  }
  if (score >= 30) {
    return {
      tone: 'bg-amber-50 text-amber-900 ring-amber-200',
      bar: 'bg-amber-500',
      title: 'Moderate risk',
      text: 'A score of 30 to 50 means a moderate risk. A blood sugar test is worth doing, along with more activity and a closer watch on your waist.',
    };
  }
  return {
    tone: 'bg-emerald-50 text-emerald-900 ring-emerald-200',
    bar: 'bg-emerald-500',
    title: 'Low risk',
    text: 'A score under 30 means a low risk. Keep active and recheck every few years, or sooner if things change.',
  };
}

function DiabetesRiskCalculator() {
  const [answers, setAnswers] = useState({});
  const complete = IDRS_QUESTIONS.every((q) => answers[q.key] !== undefined);
  const score = IDRS_QUESTIONS.reduce((sum, q) => sum + (answers[q.key] ?? 0), 0);
  const result = getIdrsResult(score);

  return (
    <div className="rounded-[2rem] bg-white p-7 ring-1 ring-sand-200 md:p-10">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-flame-600">Diabetes</p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-pine-950 md:text-4xl">Indian Diabetes Risk Score</h2>
      <p className="mt-3 leading-relaxed text-muted">Four quick questions, developed for Indian adults by the Madras Diabetes Research Foundation.</p>

      <div className="mt-8 space-y-7">
        {IDRS_QUESTIONS.map((q) => (
          <fieldset key={q.key}>
            <legend className="font-semibold text-pine-950">{q.label}</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {q.options.map(([label, pts]) => {
                const selected = answers[q.key] === pts;
                return (
                  <label
                    key={label}
                    className={`flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-[15px] ring-1 transition-colors ${
                      selected ? 'bg-pine-900 text-white ring-pine-900' : 'bg-sand/60 ring-sand-200 hover:ring-pine-500'
                    }`}
                  >
                    <input
                      type="radio"
                      name={q.key}
                      className="sr-only"
                      checked={selected}
                      onChange={() => setAnswers((prev) => ({ ...prev, [q.key]: pts }))}
                    />
                    <span className={`size-4 shrink-0 rounded-full border-2 ${selected ? 'border-flame bg-flame' : 'border-pine-200'}`} />
                    {label}
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div aria-live="polite" className="mt-8">
        {complete ? (
          <div className={`rounded-2xl p-6 ring-1 ${result.tone}`}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-display text-2xl font-semibold">{result.title}</p>
              <p className="font-display text-3xl font-semibold">
                {score}
                <span className="text-base font-normal opacity-70"> / 100</span>
              </p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-black/10">
              <div className={`h-full rounded-full transition-all duration-700 ${result.bar}`} style={{ width: `${score}%` }} />
            </div>
            <p className="mt-4 leading-relaxed">{result.text}</p>
          </div>
        ) : (
          <p className="rounded-2xl bg-sand/60 p-5 text-muted ring-1 ring-sand-200">Answer all four questions to see your score.</p>
        )}
      </div>
    </div>
  );
}

function getBmiResult(bmi) {
  if (bmi < 18.5) {
    return {
      label: 'Underweight',
      tone: 'text-sky-700',
      text: 'Below the healthy range. Poor appetite or weight loss can have a medical cause worth checking.',
    };
  }
  if (bmi < 23) {
    return {
      label: 'Healthy weight',
      tone: 'text-emerald-700',
      text: 'Within the healthy range for Indian adults. Keep it there with regular activity and balanced meals.',
    };
  }
  if (bmi < 25) {
    return {
      label: 'Overweight',
      tone: 'text-amber-700',
      text: 'Above the healthy range for Indian adults, who develop diabetes and BP at lower weights than Western cut-offs suggest.',
    };
  }
  return {
    label: 'Obese',
    tone: 'text-red-700',
    text: 'In the obese range for Indian adults. This raises the risk of diabetes, BP, fatty liver and heart disease, so a check-up is worthwhile.',
  };
}

const inputStyle =
  'mt-2 w-full rounded-2xl border border-sand-200 bg-sand/40 px-4 py-3 text-lg outline-none focus:border-pine-500 focus:ring-2 focus:ring-pine-200';

function BmiCalculator() {
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');

  const h = Number(heightCm) / 100;
  const w = Number(weightKg);
  const bmi = h > 0.9 && h < 2.5 && w > 20 && w < 300 ? w / (h * h) : null;
  const info = bmi && getBmiResult(bmi);
  const markerPct = bmi ? Math.min(100, Math.max(0, ((bmi - 15) / 20) * 100)) : 0;

  return (
    <div className="rounded-[2rem] bg-white p-7 ring-1 ring-sand-200 md:p-10">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-flame-600">Weight</p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-pine-950 md:text-4xl">BMI calculator</h2>
      <p className="mt-3 leading-relaxed text-muted">Uses the cut-offs recommended for Indian adults.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="block font-semibold text-pine-950">
          Height (cm)
          <input
            type="number"
            inputMode="decimal"
            min="90"
            max="250"
            placeholder="e.g. 165"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            className={inputStyle}
          />
        </label>
        <label className="block font-semibold text-pine-950">
          Weight (kg)
          <input
            type="number"
            inputMode="decimal"
            min="20"
            max="300"
            placeholder="e.g. 68"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            className={inputStyle}
          />
        </label>
      </div>

      <div aria-live="polite" className="mt-8">
        <div className="relative h-3 rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 via-45% to-red-500">
          {bmi && (
            <span
              className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-pine-950 shadow-lg transition-all duration-500"
              style={{ left: `${markerPct}%` }}
            />
          )}
        </div>
        <div className="mt-2 flex justify-between text-xs font-semibold text-muted">
          <span>15</span>
          <span>18.5</span>
          <span>23</span>
          <span>25</span>
          <span>35+</span>
        </div>

        {bmi ? (
          <div className="mt-6">
            <p className="font-display text-5xl font-semibold text-pine-950">{bmi.toFixed(1)}</p>
            <p className={`mt-1 text-lg font-bold ${info.tone}`}>{info.label}</p>
            <p className="mt-3 leading-relaxed text-muted">{info.text}</p>
          </div>
        ) : (
          <p className="mt-6 text-muted">Enter your height and weight to see your BMI.</p>
        )}
      </div>
    </div>
  );
}

export function HealthToolsPage() {
  const text = useContent().pages.tools;

  return (
    <>
      <PageHero eyebrow={text.eyebrow} title={text.title} text={text.text} image={text.image} />

      <section className="bg-sand py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-6 px-5 md:px-8 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <DiabetesRiskCalculator />
          </Reveal>
          <Reveal delay={0.1}>
            <BmiCalculator />
            <p className="mt-6 rounded-2xl bg-white/70 p-5 text-sm leading-relaxed text-muted ring-1 ring-sand-200">
              {text.disclaimer}{' '}
              <Link to="/contact" className="font-bold text-pine-700 underline underline-offset-4">
                {text.bookLink}
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
