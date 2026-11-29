import { useState } from 'react';
import { useDialog } from '@/hooks/useDialog';
import { useStore } from '@/store/context';
import type { CatalogItem, Character } from '@/types';
import { ALIGNMENT_LABEL, initials, money, race, role } from '@/utils/format';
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
            <Cover item={shown} className='modal__cover' large />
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
                  <Fact value={shown.power} label='Poder total' />
                  <Fact value={ALIGNMENT_LABEL[shown.alignment]} label='Bando' />
                  {shown.race && <Fact value={race(shown.race)} label='Raza' />}
                </>
              )}
            </ul>

            {shown.kind === 'comic' ? (
              <p className='modal__desc'>
                {shown.description ||
                  'Marvel no ha publicado todavía una sinopsis para esta ficha, pero puedes guardarla y descubrirla por tu cuenta.'}
              </p>
            ) : (
              <CharacterDetails character={shown} />
            )}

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

const STATS: { key: keyof Character['powerstats']; label: string }[] = [
  { key: 'intelligence', label: 'Inteligencia' },
  { key: 'strength', label: 'Fuerza' },
  { key: 'speed', label: 'Velocidad' },
  { key: 'durability', label: 'Resistencia' },
  { key: 'power', label: 'Poder' },
  { key: 'combat', label: 'Combate' },
];

function CharacterDetails({ character }: { character: Character }) {
  const bio = [
    { label: 'Nombre real', value: character.fullName },
    { label: 'Primera aparición', value: character.firstAppearance },
    { label: 'Afiliación', value: character.affiliation },
    { label: 'Ocupación', value: character.occupation },
    { label: 'Altura', value: character.height },
  ].filter((row) => row.value);

  return (
    <>
      <div className='modal__block'>
        <h4>Estadísticas</h4>
        <ul className='stats'>
          {STATS.map(({ key, label }) => (
            <li key={key}>
              <span>{label}</span>
              <span className='stats__bar'>
                <span style={{ width: `${character.powerstats[key]}%` }} />
              </span>
              <strong>{character.powerstats[key]}</strong>
            </li>
          ))}
        </ul>
      </div>

      {bio.length > 0 && (
        <div className='modal__block'>
          <h4>Biografía</h4>
          <dl className='bio'>
            {bio.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </>
  );
}
