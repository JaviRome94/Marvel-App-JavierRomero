import { useState } from 'react';
import { useDialog } from '@/hooks/useDialog';
import { useStore } from '@/store/context';
import type { CatalogItem } from '@/types';
import { compact, initials, money, role } from '@/utils/format';
import { Cover } from './Cover';
import { BookIcon, CartIcon, CloseIcon, ExternalIcon, HeartIcon } from './Icons';

type DetailModalProps = { item: CatalogItem | null; onClose: () => void };

/** Ficha de detalle sobre un <dialog> nativo (foco, Escape y capa superior gratis). */
export function DetailModal({ item, onClose }: DetailModalProps) {
  const { toggleFavorite, isFavorite, addToCart } = useStore();
  const { ref, onBackdropClick } = useDialog(item !== null, onClose);

  // Conserva el último elemento para que la animación de salida tenga contenido.
  // (Patrón recomendado por React: ajustar estado durante el render.)
  const [last, setLast] = useState(item);
  if (item && item !== last) setLast(item);
  const shown = item ?? last;

  return (
    <dialog ref={ref} className='modal' onClick={onBackdropClick} aria-label={shown?.title}>
      {shown && (
        <div className='modal__dialog'>
          <button type='button' className='round-btn modal__close' onClick={onClose} aria-label='Cerrar' autoFocus>
            <CloseIcon />
          </button>

          <div className='modal__art'>
            <div className='modal__art-bg'>
              <Cover item={shown} />
            </div>
            <Cover item={shown} className='modal__cover' />
          </div>

          <div className='modal__info'>
            <span className='tag'>{shown.kind === 'comic' ? 'Cómic' : 'Personaje'}</span>
            <h2 className='modal__title'>{shown.title}</h2>
            {shown.kind === 'comic' && shown.series && <p className='modal__series'>{shown.series}</p>}

            <ul className='facts'>
              {shown.kind === 'comic' ? (
                <>
                  {shown.year && <Fact value={shown.year} label='Publicación' />}
                  {shown.pages && <Fact value={shown.pages} label='Páginas' />}
                  {shown.issue && <Fact value={`#${shown.issue}`} label='Número' />}
                </>
              ) : (
                <>
                  <Fact value={compact(shown.comics)} label='Cómics' />
                  <Fact value={compact(shown.series)} label='Series' />
                  <Fact value={compact(shown.events)} label='Eventos' />
                </>
              )}
            </ul>

            <p className='modal__desc'>
              {shown.description ||
                'Marvel no ha publicado todavía una sinopsis para esta ficha, pero puedes guardarla y descubrirla por tu cuenta.'}
            </p>

            {shown.kind === 'comic' && shown.creators.length > 0 && (
              <div className='modal__block'>
                <h4>Creadores</h4>
                <ul className='creators'>
                  {shown.creators.map((c) => (
                    <li key={`${c.name}-${c.role}`}>
                      <span className='avatar'>{initials(c.name)}</span>
                      <span>
                        <strong>{c.name}</strong>
                        <small>{role(c.role)}</small>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {shown.kind === 'comic' && shown.characters.length > 0 && (
              <div className='modal__block'>
                <h4>Aparecen</h4>
                <div className='chips'>
                  {shown.characters.map((c) => (
                    <span className='chip' key={c}>
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className='modal__actions'>
              {shown.kind === 'comic' && (
                <button type='button' className='btn btn--primary' onClick={() => addToCart(shown)}>
                  <CartIcon width={18} height={18} /> Añadir · {money(shown.price)}
                </button>
              )}
              <button
                type='button'
                className={`btn btn--ghost ${isFavorite(shown.id) ? 'is-active' : ''}`}
                onClick={() => toggleFavorite(shown)}
              >
                <HeartIcon filled={isFavorite(shown.id)} width={18} height={18} />
                {isFavorite(shown.id) ? 'En favoritos' : 'Guardar'}
              </button>
              {shown.url && (
                <a className='btn btn--link' href={shown.url} target='_blank' rel='noreferrer'>
                  {shown.kind === 'comic' ? (
                    <ExternalIcon width={16} height={16} />
                  ) : (
                    <BookIcon width={16} height={16} />
                  )}
                  marvel.com
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

function Fact({ value, label }: { value: string | number; label: string }) {
  return (
    <li>
      <strong>{value}</strong>
      <span>{label}</span>
    </li>
  );
}
