import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { resolveAsset, useContent } from '../lib/contentContext';
import { ChevronIcon, CloseIcon } from '../components/Icons';
import { CtaBanner, PageHero } from '../components/Layout';

function LightboxModal({ items, index, onClose, onMove }) {
  const item = items[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onMove(-1);
      if (e.key === 'ArrowRight') onMove(1);
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onMove]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.title || 'Photograph'}
      className="fixed inset-0 z-[60] flex flex-col bg-pine-950/95 p-4 backdrop-blur md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 text-white">
        <p className="text-sm font-semibold text-pine-200">
          {index + 1} / {items.length}
        </p>
        <button type="button" onClick={onClose} aria-label="Close" className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20">
          <CloseIcon className="size-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center py-4" onClick={(e) => e.stopPropagation()}>
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onMove(-1)}
            aria-label="Previous photograph"
            className="absolute left-0 z-10 grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:-left-2"
          >
            <ChevronIcon />
          </button>
        )}

        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={resolveAsset(item.image)}
            alt={item.title}
            className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
          />
        </AnimatePresence>

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onMove(1)}
            aria-label="Next photograph"
            className="absolute right-0 z-10 grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:-right-2"
          >
            <ChevronIcon flip />
          </button>
        )}
      </div>

      {(item.title || item.category) && (
        <p className="text-center text-white" onClick={(e) => e.stopPropagation()}>
          <span className="font-display text-xl font-semibold">{item.title}</span>
          {item.category && <span className="ml-3 text-sm text-pine-200">{item.category}</span>}
        </p>
      )}
    </motion.div>
  );
}

export function GalleryPage() {
  const { gallery, pages } = useContent();
  const text = pages.gallery;
  const [filter, setFilter] = useState('');
  const [activeIdx, setActiveIdx] = useState(-1);

  const items = gallery.map((g, idx) => ({ ...g, idx })).filter((g) => g.image);
  const categories = [...new Set(items.map((g) => g.category).filter(Boolean))];
  const filtered = filter ? items.filter((g) => g.category === filter) : items;

  return (
    <>
      <PageHero eyebrow={text.eyebrow} title={text.title} text={text.text} image={text.image} />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          {categories.length > 1 && (
            <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter photographs">
              {['', ...categories].map((cat) => (
                <button
                  key={cat || 'all'}
                  type="button"
                  onClick={() => setFilter(cat)}
                  aria-pressed={filter === cat}
                  className={`rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                    filter === cat ? 'bg-pine-900 text-white' : 'bg-white text-pine-900 ring-1 ring-sand-200 hover:ring-pine-500'
                  }`}
                >
                  {cat || text.allLabel}
                </button>
              ))}
            </div>
          )}

          <motion.div layout className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            <AnimatePresence>
              {filtered.map((item, idx) => (
                <motion.button
                  key={item.idx}
                  layout
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.5, delay: Math.min(idx, 8) * 0.04 }}
                  className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-[1.5rem] bg-white text-left ring-1 ring-sand-200"
                >
                  <img src={resolveAsset(item.image)} alt={item.title} loading="lazy" className="w-full transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                  {item.title && (
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine-950/85 to-transparent px-5 pb-4 pt-12 font-semibold text-white opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
                      {item.title}
                    </span>
                  )}
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {activeIdx >= 0 && filtered[activeIdx] && (
          <LightboxModal
            items={filtered}
            index={activeIdx}
            onClose={() => setActiveIdx(-1)}
            onMove={(delta) => setActiveIdx((i) => (i + delta + filtered.length) % filtered.length)}
          />
        )}
      </AnimatePresence>

      <CtaBanner />
    </>
  );
}
