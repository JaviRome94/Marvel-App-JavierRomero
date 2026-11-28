import React, { useMemo, useState } from 'react';
import ComicCard from './ComicCard.jsx';
import SkeletonCard from './SkeletonCard.jsx';
import useCatalog from '../hooks/useCatalog.js';
import { BookIcon, MaskIcon, SearchIcon } from './Icons.jsx';

const SORTS = {
  relevance: { label: 'Relevancia', fn: null },
  title: { label: 'Título A–Z', fn: (a, b) => a.title.localeCompare(b.title) },
  newest: { label: 'Más recientes', fn: (a, b) => (b.year || 0) - (a.year || 0), comicOnly: true },
  oldest: { label: 'Más antiguos', fn: (a, b) => (a.year || 9999) - (b.year || 9999), comicOnly: true },
  cheap: { label: 'Precio: menor', fn: (a, b) => a.price - b.price, comicOnly: true },
  popular: { label: 'Más apariciones', fn: (a, b) => b.comics - a.comics, charOnly: true },
};

export default function Catalog({ search, onClearSearch, onOpen }) {
  const [kind, setKind] = useState('comic');
  const [sort, setSort] = useState('relevance');
  const { items, total, loading, loadingMore, hasMore, loadMore, source } = useCatalog(kind, search);

  const sorted = useMemo(() => {
    const s = SORTS[sort];
    return s && s.fn ? [...items].sort(s.fn) : items;
  }, [items, sort]);

  const switchKind = (k) => {
    setKind(k);
    setSort('relevance');
  };

  const sortOptions = Object.entries(SORTS).filter(([, s]) => (kind === 'comic' ? !s.charOnly : !s.comicOnly));

  return (
    <section id='catalogo' className='section catalog'>
      <div className='container'>
        <div className='section__head'>
          <div>
            <p className='eyebrow eyebrow--red'>Catálogo</p>
            <h2 className='section__title'>
              {search ? (
                <>
                  Resultados para <em>«{search}»</em>
                </>
              ) : (
                <>
                  Explora la <em>colección</em>
                </>
              )}
            </h2>
          </div>
          {source && (
            <span
              className={`status status--${source}`}
              title={
                source === 'api'
                  ? 'Datos en vivo desde la API de Marvel'
                  : 'La API de Marvel no respondió: mostrando el catálogo local'
              }
            >
              <span className='status__dot' /> {source === 'api' ? 'API de Marvel en vivo' : 'Catálogo offline'}
            </span>
          )}
        </div>

        <div className='toolbar'>
          <div className='seg seg--lg' role='tablist' aria-label='Tipo de contenido'>
            <button
              type='button'
              role='tab'
              aria-selected={kind === 'comic'}
              className={kind === 'comic' ? 'is-active' : ''}
              onClick={() => switchKind('comic')}
            >
              <BookIcon width={16} height={16} /> Cómics
            </button>
            <button
              type='button'
              role='tab'
              aria-selected={kind === 'character'}
              className={kind === 'character' ? 'is-active' : ''}
              onClick={() => switchKind('character')}
            >
              <MaskIcon width={16} height={16} /> Personajes
            </button>
          </div>
          <div className='toolbar__right'>
            {!loading && <span className='toolbar__count'>{total.toLocaleString('es')} resultados</span>}
            <label className='select'>
              <span className='sr-only'>Ordenar por</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                {sortOptions.map(([k, s]) => (
                  <option key={k} value={k}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {loading && (
          <div className='grid'>
            {Array.from({ length: 10 }, (_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {!loading && sorted.length === 0 && (
          <div className='empty empty--wide'>
            <span className='empty__icon'>
              <SearchIcon width={30} height={30} />
            </span>
            <h3>Ningún héroe responde a esa llamada</h3>
            <p>Prueba con otro nombre, por ejemplo «Spider», «Avengers» o «X-Men».</p>
            <button type='button' className='btn btn--ghost' onClick={onClearSearch}>
              Limpiar búsqueda
            </button>
          </div>
        )}

        {!loading && sorted.length > 0 && (
          <div className='grid'>
            {sorted.map((item, i) => (
              <ComicCard key={item.id} item={item} onOpen={onOpen} index={i} />
            ))}
            {loadingMore && Array.from({ length: 5 }, (_, i) => <SkeletonCard key={`more-${i}`} />)}
          </div>
        )}

        {!loading && hasMore && (
          <div className='catalog__more'>
            <button type='button' className='btn btn--ghost' onClick={loadMore} disabled={loadingMore}>
              {loadingMore ? 'Cargando…' : 'Cargar más'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
