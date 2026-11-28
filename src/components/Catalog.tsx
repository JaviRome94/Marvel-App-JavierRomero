import { Suspense, use, useState, useTransition } from 'react';
import { getCatalogPage, PAGE_SIZE } from '@/api/marvel';
import type { CatalogItem, CatalogKind } from '@/types';
import { ComicCard, GridSkeleton, SkeletonCard } from './ComicCard';
import { BookIcon, MaskIcon, SearchIcon } from './Icons';

type SortKey = 'relevance' | 'title' | 'newest' | 'oldest' | 'cheap' | 'popular';

const SORTS: Record<
  SortKey,
  { label: string; only?: CatalogKind; compare?: (a: CatalogItem, b: CatalogItem) => number }
> = {
  relevance: { label: 'Relevancia' },
  title: { label: 'Título A–Z', compare: (a, b) => a.title.localeCompare(b.title) },
  newest: { label: 'Más recientes', only: 'comic', compare: (a, b) => year(b) - year(a) },
  oldest: { label: 'Más antiguos', only: 'comic', compare: (a, b) => (year(a) || 9999) - (year(b) || 9999) },
  cheap: { label: 'Precio: menor', only: 'comic', compare: (a, b) => price(a) - price(b) },
  popular: { label: 'Más apariciones', only: 'character', compare: (a, b) => appearances(b) - appearances(a) },
};

const year = (i: CatalogItem) => (i.kind === 'comic' ? (i.year ?? 0) : 0);
const price = (i: CatalogItem) => (i.kind === 'comic' ? i.price : 0);
const appearances = (i: CatalogItem) => (i.kind === 'character' ? i.comics : 0);

type CatalogProps = { search: string; onClearSearch: () => void; onOpen: (item: CatalogItem) => void };

export function Catalog({ search, onClearSearch, onOpen }: CatalogProps) {
  const [kind, setKind] = useState<CatalogKind>('comic');
  const [sort, setSort] = useState<SortKey>('relevance');

  const switchKind = (next: CatalogKind) => {
    setKind(next);
    setSort('relevance');
  };

  const sortOptions = (Object.keys(SORTS) as SortKey[]).filter((k) => !SORTS[k].only || SORTS[k].only === kind);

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
          <label className='select'>
            <span className='sr-only'>Ordenar por</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              {sortOptions.map((k) => (
                <option key={k} value={k}>
                  {SORTS[k].label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* La key reinicia la paginación y muestra el skeleton al cambiar de pestaña o búsqueda. */}
        <Suspense key={`${kind}:${search}`} fallback={<GridSkeleton />}>
          <CatalogResults kind={kind} search={search} sort={sort} onOpen={onOpen} onClearSearch={onClearSearch} />
        </Suspense>
      </div>
    </section>
  );
}

type ResultsProps = { kind: CatalogKind; search: string; sort: SortKey } & Omit<CatalogProps, 'search'>;

function CatalogResults({ kind, search, sort, onOpen, onClearSearch }: ResultsProps) {
  const [pageCount, setPageCount] = useState(1);
  const [isPending, startTransition] = useTransition();

  // `use()` puede llamarse dentro de un bucle: cada página es una promesa en caché.
  const pages = Array.from({ length: pageCount }, (_, i) => use(getCatalogPage(kind, search, i * PAGE_SIZE)));
  const first = pages[0]!;
  const items = [...new Map(pages.flatMap((p) => p.items).map((i) => [i.id, i])).values()];
  const compare = SORTS[sort].compare;
  const sorted = compare ? items.toSorted(compare) : items;
  const hasMore = pageCount * PAGE_SIZE < first.total;

  // La transición mantiene visible la lista actual mientras llega la siguiente página.
  const loadMore = () => startTransition(() => setPageCount((n) => n + 1));

  return (
    <>
      <div className='results-bar'>
        <span>{first.total.toLocaleString('es')} resultados</span>
        <span
          className={`status status--${first.source}`}
          title={
            first.source === 'api'
              ? 'Datos en vivo desde la API de Marvel'
              : 'La API de Marvel no respondió: mostrando el catálogo local'
          }
        >
          <span className='status__dot' /> {first.source === 'api' ? 'API de Marvel en vivo' : 'Catálogo offline'}
        </span>
      </div>

      {sorted.length === 0 ? (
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
      ) : (
        <div className='grid'>
          {sorted.map((item, i) => (
            <ComicCard key={item.id} item={item} onOpen={onOpen} index={i} />
          ))}
          {isPending && Array.from({ length: 5 }, (_, i) => <SkeletonCard key={`more-${i}`} />)}
        </div>
      )}

      {hasMore && (
        <div className='catalog__more'>
          <button type='button' className='btn btn--ghost' onClick={loadMore} disabled={isPending}>
            {isPending ? 'Cargando…' : 'Cargar más'}
          </button>
        </div>
      )}
    </>
  );
}
