import { useRef, type CSSProperties, type MouseEvent } from 'react';
import { useStore } from '@/store/context';
import type { CatalogItem } from '@/types';
import { ALIGNMENT_LABEL, money } from '@/utils/format';
import { Cover } from './Cover';
import { BoltIcon, CartIcon, CheckIcon, HeartIcon } from './Icons';

type ComicCardProps = { item: CatalogItem; onOpen: (item: CatalogItem) => void; index?: number };

/** Tarjeta con inclinación 3D y brillo holográfico que sigue al cursor. */
export function ComicCard({ item, onOpen, index = 0 }: ComicCardProps) {
  const ref = useRef<HTMLElement>(null);
  const { toggleFavorite, isFavorite, addToCart, inCart } = useStore();
  const fav = isFavorite(item.id);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${(0.5 - y) * 12}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 14}deg`);
    el.style.setProperty('--px', `${x * 100}%`);
    el.style.setProperty('--py', `${y * 100}%`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty('--rx', '0deg');
    ref.current?.style.setProperty('--ry', '0deg');
  };

  return (
    <article
      ref={ref}
      className={`card ${item.kind === 'character' ? 'card--character' : ''}`}
      style={{ '--delay': `${(index % 10) * 45}ms` } as CSSProperties}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <button
        type='button'
        className='card__media'
        onClick={() => onOpen(item)}
        aria-label={`Ver detalles de ${item.title}`}
      >
        <Cover item={item} bare />
        <span className='card__shine' />
        {item.kind === 'comic' && item.year && <span className='card__chip'>{item.year}</span>}
        {item.kind === 'character' && (
          <span className={`card__chip card__chip--${item.alignment}`}>{ALIGNMENT_LABEL[item.alignment]}</span>
        )}
        <span className='card__peek'>Ver ficha</span>
      </button>

      <button
        type='button'
        className={`card__fav ${fav ? 'is-active' : ''}`}
        onClick={() => toggleFavorite(item)}
        aria-label={fav ? 'Quitar de favoritos' : 'Añadir a favoritos'}
        aria-pressed={fav}
      >
        <HeartIcon filled={fav} width={18} height={18} />
      </button>

      <div className='card__body'>
        <h3 className='card__title' title={item.title}>
          {item.title}
        </h3>
        {item.kind === 'comic' ? (
          <>
            <p className='card__meta'>{item.series || 'Marvel Comics'}</p>
            <div className='card__foot'>
              <span className='price'>{money(item.price)}</span>
              <button
                type='button'
                className={`mini-btn ${inCart(item.id) ? 'is-done' : ''}`}
                onClick={() => addToCart(item)}
              >
                {inCart(item.id) ? <CheckIcon width={16} height={16} /> : <CartIcon width={16} height={16} />}
                {inCart(item.id) ? 'En carrito' : 'Añadir'}
              </button>
            </div>
          </>
        ) : (
          <>
            <p className='card__meta'>{item.fullName || 'Marvel Comics'}</p>
            <div className='power' title={`Poder total: ${item.power} de 100`}>
              <BoltIcon width={14} height={14} />
              <span className='power__bar'>
                <span style={{ width: `${item.power}%` }} />
              </span>
              <strong>{item.power}</strong>
            </div>
          </>
        )}
      </div>
    </article>
  );
}

export function SkeletonCard() {
  return (
    <div className='card card--skeleton' aria-hidden>
      <div className='skeleton skeleton--media' />
      <div className='card__body'>
        <div className='skeleton skeleton--line' />
        <div className='skeleton skeleton--line skeleton--short' />
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div className='grid' aria-busy='true'>
      {Array.from({ length: count }, (_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
