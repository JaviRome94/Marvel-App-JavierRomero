import React, { useRef } from 'react';
import Cover from './Cover.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { money, compact } from '../utils/format.js';
import { HeartIcon, CartIcon, CheckIcon, BookIcon } from './Icons.jsx';

// Tarjeta con inclinación 3D y brillo holográfico que sigue al cursor.
export default function ComicCard({ item, onOpen, index = 0 }) {
  const ref = useRef(null);
  const { toggleFavorite, isFavorite, addToCart, inCart } = useStore();
  const fav = isFavorite(item.id);
  const isComic = item.kind === 'comic';
  const added = isComic && inCart(item.id);

  const onMove = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${(0.5 - y) * 12}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 14}deg`);
    el.style.setProperty('--px', `${x * 100}%`);
    el.style.setProperty('--py', `${y * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <article
      ref={ref}
      className={`card ${isComic ? '' : 'card--character'}`}
      style={{ '--delay': `${(index % 10) * 45}ms` }}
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
        {isComic && item.year && <span className='card__chip'>{item.year}</span>}
        {!isComic && (
          <span className='card__chip'>
            <BookIcon width={12} height={12} /> {compact(item.comics)} cómics
          </span>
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
        <p className='card__meta'>
          {isComic ? item.series || 'Marvel Comics' : `${item.series} series · ${item.events} eventos`}
        </p>
        {isComic && (
          <div className='card__foot'>
            <span className='price'>{money(item.price)}</span>
            <button type='button' className={`mini-btn ${added ? 'is-done' : ''}`} onClick={() => addToCart(item)}>
              {added ? <CheckIcon width={16} height={16} /> : <CartIcon width={16} height={16} />}
              {added ? 'En carrito' : 'Añadir'}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
