import { useContent } from '../lib/contentContext';
import { PageHero } from '../components/Layout';

export function CreditsPage() {
  const { credits, pages } = useContent();
  const text = pages.credits;

  return (
    <>
      <PageHero eyebrow={text.eyebrow} title={text.title} text={text.text} />
      <section className="py-20">
        <ul className="mx-auto max-w-3xl divide-y divide-sand-200 px-5 md:px-8">
          {credits.map((item, idx) => (
            <li key={idx} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
              <span>
                <span className="font-semibold">{item.subject}</span>
                <span className="block text-sm text-muted">{item.author}</span>
              </span>
              <a href={item.url} target="_blank" rel="noreferrer" className="shrink-0 text-sm font-bold text-pine-700 underline underline-offset-4">
                {item.license} · source
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
