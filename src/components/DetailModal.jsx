import React, { useEffect, useRef } from 'react';
import Cover from './Cover.jsx';
import { useStore } from '../context/StoreContext.jsx';
import useLockBody from '../hooks/useLockBody.js';
import { money, role, compact } from '../utils/format.js';
import { CloseIcon, HeartIcon, CartIcon, ExternalIcon, BookIcon } from './Icons.jsx';

export default function DetailModal({ item, onClose }) {
  const { toggleFavorite, isFavorite, addToCart } = useStore();
  const dialogRef = useRef(null);
  useLockBody(Boolean(item), onClose);

  useEffect(() => {
    if (item && dialogRef.current) dialogRef.current.focus();
  }, [item]);

  if (!item) return null;
  const fav = isFavorite(item.id);
  const isComic = item.kind === 'comic';

  return (
    <div className='modal' role='presentation' onClick={onClose}>
      <div
        className='modal__dialog'
        role='dialog'
        aria-modal='true'
        aria-label={item.title}
        tabIndex={-1}
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
      >
        <button type='button' className='round-btn modal__close' onClick={onClose} aria-label='Cerrar'>
          <CloseIcon />
        </button>

        <div className='modal__art'>
          <div className='modal__art-bg'>
            <Cover item={item} />
          </div>
          <Cover item={item} className='modal__cover' />
        </div>

        <div className='modal__info'>
          <span className='tag'>{isComic ? 'Cómic' : 'Personaje'}</span>
          <h2 className='modal__title'>{item.title}</h2>
          {isComic && item.series && <p className='modal__series'>{item.series}</p>}

          <ul className='facts'>
            {isComic ? (
              <>
                {item.year && (
                  <li>
                    <strong>{item.year}</strong>
                    <span>Publicación</span>
                  </li>
                )}
                {item.pages && (
                  <li>
                    <strong>{item.pages}</strong>
                    <span>Páginas</span>
                  </li>
                )}
                {item.issue && (
                  <li>
                    <strong>#{item.issue}</strong>
                    <span>Número</span>
                  </li>
                )}
              </>
            ) : (
              <>
                <li>
                  <strong>{compact(item.comics)}</strong>
                  <span>Cómics</span>
                </li>
                <li>
                  <strong>{compact(item.series)}</strong>
                  <span>Series</span>
                </li>
                <li>
                  <strong>{compact(item.events)}</strong>
                  <span>Eventos</span>
                </li>
              </>
            )}
          </ul>

          <p className='modal__desc'>
            {item.description ||
              'Marvel no ha publicado todavía una sinopsis para esta ficha, pero puedes guardarla y descubrirla por tu cuenta.'}
          </p>

          {isComic && item.creators.length > 0 && (
            <div className='modal__block'>
              <h4>Creadores</h4>
              <ul className='creators'>
                {item.creators.map((c) => (
                  <li key={`${c.name}-${c.role}`}>
                    <span className='avatar'>
                      {c.name
                        .split(' ')
                        .map((w) => w[0])
                        .slice(0, 2)
                        .join('')}
                    </span>
                    <span>
                      <strong>{c.name}</strong>
                      <small>{role(c.role)}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {isComic && item.characters.length > 0 && (
            <div className='modal__block'>
              <h4>Aparecen</h4>
              <div className='chips'>
                {item.characters.map((c) => (
                  <span className='chip' key={c}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className='modal__actions'>
            {isComic && (
              <button type='button' className='btn btn--primary' onClick={() => addToCart(item)}>
                <CartIcon width={18} height={18} /> Añadir · {money(item.price)}
              </button>
            )}
            <button
              type='button'
              className={`btn btn--ghost ${fav ? 'is-active' : ''}`}
              onClick={() => toggleFavorite(item)}
            >
              <HeartIcon filled={fav} width={18} height={18} /> {fav ? 'En favoritos' : 'Guardar'}
            </button>
            {item.url && (
              <a className='btn btn--link' href={item.url} target='_blank' rel='noreferrer'>
                {isComic ? <ExternalIcon width={16} height={16} /> : <BookIcon width={16} height={16} />} marvel.com
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
