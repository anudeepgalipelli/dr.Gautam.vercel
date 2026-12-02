import { useContent } from '../lib/contentContext';
import { CtaBanner, PageHero, ServiceCard } from '../components/Layout';

export function ServicesPage() {
  const { pages, services } = useContent();
  const text = pages.services;

  return (
    <>
      <PageHero eyebrow={text.eyebrow} title={text.title} text={text.text} image={text.image} />
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
          {services.map((service, idx) => (
            <ServiceCard key={service.slug} service={service} index={idx} />
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
