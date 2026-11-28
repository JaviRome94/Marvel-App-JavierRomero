import { use, useEffect, useState, type CSSProperties } from 'react';
import { getCatalogPage } from '@/api/marvel';
import { useStore } from '@/store/context';
import type { CatalogItem, Comic } from '@/types';
import { money } from '@/utils/format';
import { Cover } from './Cover';
import { ArrowLeft, ArrowRight, CartIcon, HeartIcon } from './Icons';

const INTERVAL = 6000;
const pad = (n: number) => String(n).padStart(2, '0');

export function SpotlightSkeleton() {
  return <section id='destacados' className='spotlight spotlight--loading' aria-busy='true' />;
}

/** Carrusel de cómics destacados. Suspende con `use()` hasta tener los datos. */
export function Spotlight({ onOpen }: { onOpen: (item: CatalogItem) => void }) {
  const page = use(getCatalogPage('comic', ''));
  const comics = page.items.filter((i): i is Comic => i.kind === 'comic');
  // Primero los que tienen sinopsis: lucen mejor en grande.
  const slides = [...comics.filter((c) => c.description), ...comics.filter((c) => !c.description)].slice(0, 6);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { addToCart, toggleFavorite, isFavorite } = useStore();

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearTimeout(t);
  }, [index, paused, slides.length]);

  const current = slides[index];
  if (!current) return null;

  const go = (delta: number) => setIndex((i) => (i + delta + slides.length) % slides.length);
  const fav = isFavorite(current.id);

  return (
    <section
      id='destacados'
      className='spotlight'
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription='carrusel'
    >
      <div className='spotlight__bg' key={`bg-${current.id}`}>
        <Cover item={current} />
      </div>

      <div className='container spotlight__inner'>
        <div className='spotlight__text' key={`t-${current.id}`}>
          <span className='tag'>
            Destacado · {pad(index + 1)}/{pad(slides.length)}
          </span>
          <h2 className='spotlight__title'>{current.title}</h2>
          {current.series && (
            <p className='spotlight__series'>
              {current.series}
              {current.year ? ` · ${current.year}` : ''}
            </p>
          )}
          <p className='spotlight__desc'>
            {current.description ||
              'Una historia imprescindible del universo Marvel. Abre la ficha para ver creadores, páginas y personajes.'}
          </p>
          <div className='spotlight__actions'>
            <button type='button' className='btn btn--primary' onClick={() => addToCart(current)}>
              <CartIcon width={18} height={18} /> Añadir · {money(current.price)}
            </button>
            <button
              type='button'
              className={`btn btn--ghost ${fav ? 'is-active' : ''}`}
              onClick={() => toggleFavorite(current)}
            >
              <HeartIcon filled={fav} width={18} height={18} /> {fav ? 'En favoritos' : 'Favorito'}
            </button>
            <button type='button' className='btn btn--link' onClick={() => onOpen(current)}>
              Ver ficha <ArrowRight width={16} height={16} />
            </button>
          </div>
          <div className='spotlight__progress'>
            {slides.map((s, i) => (
              <button
                type='button'
                key={s.id}
                className={`spotlight__dot ${i === index ? 'is-active' : ''} ${paused ? 'is-paused' : ''}`}
                onClick={() => setIndex(i)}
                aria-label={`Ir al destacado ${i + 1}`}
                style={{ '--dur': `${INTERVAL}ms` } as CSSProperties}
              >
                <span />
              </button>
            ))}
          </div>
        </div>

        <div className='spotlight__stage'>
          {slides.map((s, i) => {
            const offset = (i - index + slides.length) % slides.length;
            const pos = offset > slides.length / 2 ? offset - slides.length : offset;
            return (
              <button
                type='button'
                key={s.id}
                className='spotlight__card'
                style={{ '--pos': pos, '--abs': Math.abs(pos) } as CSSProperties}
                data-active={pos === 0}
                onClick={() => (pos === 0 ? onOpen(s) : setIndex(i))}
                aria-label={s.title}
                tabIndex={Math.abs(pos) > 1 ? -1 : 0}
              >
                <Cover item={s} />
              </button>
            );
          })}
          <button type='button' className='round-btn spotlight__prev' onClick={() => go(-1)} aria-label='Anterior'>
            <ArrowLeft />
          </button>
          <button type='button' className='round-btn spotlight__next' onClick={() => go(1)} aria-label='Siguiente'>
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
