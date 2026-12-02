import { Link } from 'react-router-dom';
import { PageHero } from '../components/Layout';

export function NotFoundPage() {
  return (
    <>
      <PageHero eyebrow="Page not found" title="This page doesn’t exist." />
      <section className="px-5 py-20 text-center">
        <Link to="/" className="rounded-full bg-pine-900 px-8 py-4 font-bold text-white hover:bg-pine-700">
          Back to home
        </Link>
      </section>
    </>
  );
}
