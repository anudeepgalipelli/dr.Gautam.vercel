import { useContent } from '../lib/contentContext';
import { PageHero } from '../components/Layout';
import { AppointmentSection } from '../components/AppointmentSection';
import { LocationSection } from '../components/LocationSection';

export function ContactPage() {
  const text = useContent().pages.contact;
  return (
    <>
      <PageHero eyebrow={text.eyebrow} title={text.title} text={text.text} image={text.image} />
      <AppointmentSection />
      <LocationSection />
    </>
  );
}
